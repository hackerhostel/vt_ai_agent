import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { Mic, MicOff, Phone, PhoneOff, BarChart2, Activity } from 'lucide-react';
import { useJobs } from '../contexts/JobsContext';
import { useCompany } from '../contexts/CompanyContext';
import { bookTransportJobTool } from '../services/geminiTools';
import { base64ToUint8Array, arrayBufferToBase64, decodeAudioData, convertFloat32To16kHzPCM } from '../services/audioUtils';
import { ToolCallArgs } from '../types';

const VoiceAgent: React.FC = () => {
  const { addJob } = useJobs();
  const { systemInstruction } = useCompany();
  const [connected, setConnected] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [status, setStatus] = useState<'disconnected' | 'connecting' | 'connected' | 'error'>('disconnected');

  // Audio Context Refs
  const inputAudioContext = useRef<AudioContext | null>(null);
  const outputAudioContext = useRef<AudioContext | null>(null);
  const inputSource = useRef<MediaStreamAudioSourceNode | null>(null);
  const processor = useRef<ScriptProcessorNode | null>(null);
  const outputNode = useRef<GainNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  
  // Gemini Session Refs
  const sessionPromise = useRef<Promise<any> | null>(null); 
  const activeSession = useRef<any>(null);
  const isSessionActive = useRef<boolean>(false);
  
  // Playback State
  const nextStartTime = useRef<number>(0);
  const audioSources = useRef<Set<AudioBufferSourceNode>>(new Set());

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const connect = async () => {
    setStatus('connecting');
    try {
      const apiKey = process.env.API_KEY;
      if (!apiKey) {
        console.error("API_KEY is missing in process.env");
        setStatus('error');
        return;
      }

      const ai = new GoogleGenAI({ apiKey });

      // 1. Setup Audio Contexts
      inputAudioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      try {
        await inputAudioContext.current.resume();
      } catch (e) {
        console.warn("Failed to resume input audio context:", e);
      }

      outputAudioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      
      outputNode.current = outputAudioContext.current.createGain();
      outputNode.current.connect(outputAudioContext.current.destination);

      // 2. Get Microphone Stream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      // 3. Connect to Gemini Live
      const config = {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
          },
          systemInstruction: { parts: [{ text: systemInstruction }] },
          tools: [{ functionDeclarations: [bookTransportJobTool] }],
        };

      sessionPromise.current = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        config: config,
        callbacks: {
          onopen: () => {
            console.log('Gemini Live Connection Opened');
            setStatus('connected');
            setConnected(true);
            isSessionActive.current = true;
            
            // Start streaming audio
            if (inputAudioContext.current && streamRef.current) {
                const ctx = inputAudioContext.current;
                const source = ctx.createMediaStreamSource(streamRef.current);
                inputSource.current = source;
                
                // Use 4096 buffer size
                const processorNode = ctx.createScriptProcessor(4096, 1, 1);
                processor.current = processorNode;
                
                processorNode.onaudioprocess = (e) => {
                    if (!isSessionActive.current || !activeSession.current) return;

                    const inputData = e.inputBuffer.getChannelData(0);
                    
                    // Downsample to 16kHz for bandwidth efficiency and stability
                    const pcm16Data = convertFloat32To16kHzPCM(inputData, ctx.sampleRate);
                    const base64Data = arrayBufferToBase64(pcm16Data.buffer);

                    try {
                         activeSession.current.sendRealtimeInput({
                            media: {
                                mimeType: 'audio/pcm;rate=16000',
                                data: base64Data
                            }
                         });
                    } catch (err) {
                        console.error("Error sending input:", err);
                    }
                };
                
                source.connect(processorNode);
                processorNode.connect(ctx.destination);
            }
            
            // Send an empty message to trigger the model's turn (Greeting)
            // This is a workaround as sometimes the model waits for audio
             setTimeout(() => {
                if (activeSession.current) {
                    activeSession.current.sendRealtimeInput({
                        media: {
                            mimeType: 'audio/pcm;rate=16000',
                            data: "" // Empty data trigger
                        }
                    });
                }
             }, 100);
          },
          onmessage: async (message: LiveServerMessage) => {
            try {
                // Handle Audio Output
                const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
                if (base64Audio && outputAudioContext.current && outputNode.current) {
                    const ctx = outputAudioContext.current;
                    nextStartTime.current = Math.max(nextStartTime.current, ctx.currentTime);
                    
                    const audioBuffer = await decodeAudioData(
                        base64ToUint8Array(base64Audio),
                        ctx,
                        24000
                    );
                    
                    const source = ctx.createBufferSource();
                    source.buffer = audioBuffer;
                    source.connect(outputNode.current);
                    
                    source.addEventListener('ended', () => {
                        audioSources.current.delete(source);
                    });
                    
                    source.start(nextStartTime.current);
                    nextStartTime.current += audioBuffer.duration;
                    audioSources.current.add(source);
                }

                // Handle Interruption
                if (message.serverContent?.interrupted) {
                    audioSources.current.forEach(source => source.stop());
                    audioSources.current.clear();
                    nextStartTime.current = 0;
                }

                // Handle Function Calls
                if (message.toolCall) {
                    for (const fc of message.toolCall.functionCalls) {
                        if (fc.name === 'bookTransportJob') {
                            console.log(`System: Booking job for ${fc.args['clientName']}...`);
                            const args = fc.args as unknown as ToolCallArgs;
                            const newId = addJob(args);
                            
                            if (activeSession.current) {
                                activeSession.current.sendToolResponse({
                                    functionResponses: [{
                                        id: fc.id,
                                        name: fc.name,
                                        response: { result: `Success. Job booked with ID ${newId}. Confirm details to user.` }
                                    }]
                                });
                            }
                        }
                    }
                }
            } catch (error) {
                console.error("Error processing message:", error);
            }
          },
          onclose: (event) => {
            console.log('Gemini Live Connection Closed', event);
            isSessionActive.current = false;
            activeSession.current = null;
            setStatus('disconnected');
            setConnected(false);
          },
          onerror: (e) => {
            console.error('Gemini Live Error', e);
            if (status !== 'connected') {
                setStatus('error');
            }
          }
        }
      });
      
      const session = await sessionPromise.current;
      activeSession.current = session;
      
    } catch (err) {
      console.error("Connection failed", err);
      setStatus('error');
    }
  };

  const disconnect = () => {
    isSessionActive.current = false;
    activeSession.current = null;
    
    // Stop tracks
    if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
    }
    
    // Disconnect audio nodes
    if (processor.current && inputAudioContext.current) {
        processor.current.disconnect();
        inputSource.current?.disconnect();
        if (inputAudioContext.current.state !== 'closed') {
             inputAudioContext.current.close();
        }
    }
    if (outputAudioContext.current) {
        if (outputAudioContext.current.state !== 'closed') {
             outputAudioContext.current.close();
        }
    }
    
    // Close session
    if (sessionPromise.current) {
        sessionPromise.current.then((session: any) => session.close()).catch(() => {});
        sessionPromise.current = null;
    }
    
    setConnected(false);
    setStatus('disconnected');
  };

  const toggleMute = () => {
    if (streamRef.current) {
        streamRef.current.getAudioTracks().forEach(track => {
            track.enabled = !track.enabled;
        });
        setIsMuted(!isMuted);
    }
  };

  return (
    <div className="min-h-[calc(100vh-140px)] w-full flex flex-col items-center justify-center p-4">
       
       {/* Visualizer & Controls Container */}
       <div className="w-full max-w-3xl bg-slate-900 rounded-3xl relative overflow-hidden flex flex-col items-center justify-center shadow-2xl py-12 px-4 sm:px-8">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900/30 to-slate-900 pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col items-center gap-8 w-full">
             {/* Status Indicator */}
             <div className={`px-5 py-2 rounded-full text-sm font-semibold border flex items-center gap-2.5 transition-all
                ${status === 'connected' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 
                  status === 'connecting' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' :
                  status === 'error' ? 'bg-red-500/10 border-red-500/20 text-red-400' :
                  'bg-slate-700/50 border-slate-600 text-slate-400'}`}>
                <div className={`w-2.5 h-2.5 rounded-full ${status === 'connected' ? 'bg-emerald-400 animate-pulse' : status === 'connecting' ? 'bg-amber-400 animate-bounce' : status === 'error' ? 'bg-red-400' : 'bg-slate-500'}`}></div>
                {status === 'connected' ? 'Live Session Active' : status === 'connecting' ? 'Connecting...' : status === 'error' ? 'Connection Error' : 'Ready to Connect'}
             </div>

             {/* Visualizer Placeholder */}
             <div className="relative my-4">
                {status === 'connected' && (
                    <>
                        <div className="absolute inset-0 rounded-full border-2 border-blue-500/30 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
                        <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] delay-75"></div>
                    </>
                )}
                <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full border-4 border-slate-700/50 flex items-center justify-center bg-slate-800/50 backdrop-blur-sm z-10 relative shadow-xl">
                    <div className="text-white opacity-90 transition-all duration-500 transform">
                        {status === 'connected' ? 
                            <Activity size={80} className="text-blue-400 animate-[pulse_2s_ease-in-out_infinite]" /> : 
                            <BarChart2 size={80} className="text-slate-500" />
                        }
                    </div>
                </div>
             </div>

             {/* Controls */}
             <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-2 w-full">
                {!connected ? (
                    <button 
                        onClick={connect}
                        disabled={status === 'connecting'}
                        className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-full font-bold text-lg sm:text-xl transition-all shadow-lg hover:shadow-blue-500/40 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95"
                    >
                        <Phone size={24} /> Start Call
                    </button>
                ) : (
                    <>
                        <button 
                            onClick={toggleMute}
                            className={`p-4 sm:p-5 rounded-full transition-all shadow-lg ${isMuted ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30 ring-1 ring-red-500/50' : 'bg-slate-700 text-white hover:bg-slate-600 ring-1 ring-slate-600'}`}
                            title={isMuted ? "Unmute" : "Mute"}
                        >
                            {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
                        </button>
                        <button 
                            onClick={disconnect}
                            className="flex items-center gap-3 px-6 py-4 bg-red-600 hover:bg-red-500 text-white rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-red-500/40 transform hover:scale-105 active:scale-95"
                        >
                            <PhoneOff size={24} /> End
                        </button>
                    </>
                )}
             </div>
          </div>
       </div>

    </div>
  );
};

export default VoiceAgent;