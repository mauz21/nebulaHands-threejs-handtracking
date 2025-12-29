
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { GeminiHandTracker } from '../services/geminiService';
import { GestureState } from '../types';
import { Camera, CameraOff, Loader2 } from 'lucide-react';

interface HandTrackerProps {
  onGestureUpdate: (state: GestureState) => void;
  isActive: boolean;
}

const HandTracker: React.FC<HandTrackerProps> = ({ onGestureUpdate, isActive }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const trackerRef = useRef<GeminiHandTracker | null>(null);

  useEffect(() => {
    trackerRef.current = new GeminiHandTracker();
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480, frameRate: 15 } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setError(null);
    } catch (err) {
      console.error("Camera access error:", err);
      setError("Please allow camera access to use hand tracking.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  useEffect(() => {
    if (isActive) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [isActive]);

  const captureAndAnalyze = useCallback(async () => {
    if (!isActive || isProcessing || !videoRef.current || !canvasRef.current || !trackerRef.current) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (video.readyState !== video.HAVE_ENOUGH_DATA) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const base64Image = canvas.toDataURL('image/jpeg', 0.6).split(',')[1];

    setIsProcessing(true);
    const result = await trackerRef.current.analyzeFrame(base64Image);
    if (result) {
      onGestureUpdate(result);
    }
    setIsProcessing(false);
  }, [isActive, isProcessing, onGestureUpdate]);

  useEffect(() => {
    let interval: number;
    if (isActive) {
      // Analyze every 500ms for balance between reactivity and API limits
      interval = window.setInterval(captureAndAnalyze, 600);
    }
    return () => clearInterval(interval);
  }, [isActive, captureAndAnalyze]);

  return (
    <div className="fixed bottom-6 right-6 z-20">
      <div className="relative group">
        <div className={`w-48 h-36 bg-black/40 backdrop-blur-md rounded-xl overflow-hidden border border-white/10 transition-all duration-500 ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'}`}>
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            muted 
            className="w-full h-full object-cover grayscale brightness-125 contrast-125"
          />
          <canvas ref={canvasRef} width="320" height="240" className="hidden" />
          
          <div className="absolute top-2 right-2 flex gap-1">
            {isProcessing && <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />}
            <div className={`w-2 h-2 rounded-full ${isProcessing ? 'bg-cyan-400 shadow-[0_0_8px_cyan]' : 'bg-gray-600'}`} />
          </div>
          
          {error && (
            <div className="absolute inset-0 flex items-center justify-center p-4 bg-black/80 text-xs text-red-400 text-center">
              {error}
            </div>
          )}
        </div>
        
        {!isActive && (
          <div className="absolute inset-0 flex items-center justify-center text-white/40 text-xs uppercase tracking-widest pointer-events-none">
            Tracking Off
          </div>
        )}
      </div>
    </div>
  );
};

export default HandTracker;
