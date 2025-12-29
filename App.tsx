
import React, { useState, useCallback, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Float } from '@react-three/drei';
import ParticleSystem from './components/ParticleSystem';
import HandTracker from './components/HandTracker';
import { TemplateType, GestureState } from './types';
import { 
  Heart, 
  Flame, 
  Flower2, 
  CircleDot, 
  Zap, 
  Camera, 
  CameraOff,
  Move3d,
  RotateCcw
} from 'lucide-react';

const App: React.FC = () => {
  const [template, setTemplate] = useState<TemplateType>('saturn');
  const [color, setColor] = useState('#00f2ff');
  const [gesture, setGesture] = useState<GestureState>({
    expansion: 0.5,
    scale: 1,
    rotation: 0,
    positionX: 0,
    positionY: 0,
    isClosed: false,
    handsDetected: false
  });
  const [isTracking, setIsTracking] = useState(false);

  const handleGestureUpdate = useCallback((newState: GestureState) => {
    setGesture(newState);
  }, []);

  const templates: { id: TemplateType; icon: React.ReactNode; label: string }[] = [
    { id: 'hearts', icon: <Heart className="w-5 h-5" />, label: 'Hearts' },
    { id: 'flowers', icon: <Flower2 className="w-5 h-5" />, label: 'Flowers' },
    { id: 'fire', icon: <Flame className="w-5 h-5" />, label: 'Fire' },
    { id: 'saturn', icon: <CircleDot className="w-5 h-5" />, label: 'Saturn' },
    { id: 'fireworks', icon: <Zap className="w-5 h-5" />, label: 'Burst' },
  ];

  const colors = [
    '#00f2ff', // Cyan
    '#ff0055', // Pink
    '#ffaa00', // Orange
    '#a200ff', // Purple
    '#00ff6a', // Green
    '#ffffff', // White
  ];

  return (
    <div className="w-full h-full relative bg-slate-950">
      {/* 3D Scene */}
      <div className="absolute inset-0">
        <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
          <color attach="background" args={['#010409']} />
          <ambientLight intensity={0.5} />
          
          <Suspense fallback={null}>
            <Stars radius={100} depth={50} count={7000} factor={4} saturation={0} fade speed={1} />
            <ParticleSystem template={template} color={color} gesture={gesture} />
          </Suspense>
          
          <OrbitControls enablePan={false} enableZoom={true} minDistance={5} maxDistance={40} />
        </Canvas>
      </div>

      {/* Overlay UI */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-8">
        {/* Top Header */}
        <div className="flex justify-between items-start pointer-events-auto">
          <div className="bg-black/20 backdrop-blur-md p-4 rounded-2xl border border-white/5">
            <h1 className="text-4xl font-black tracking-tighter text-white uppercase italic leading-none">
              Nebula<span className="text-cyan-400">Hands</span>
            </h1>
            <div className="flex items-center gap-2 mt-2">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <p className="text-white/40 text-[10px] font-bold tracking-[0.3em] uppercase">
                v2.0 Real-time Spatial Control
              </p>
            </div>
          </div>
          
          <div className="flex flex-col gap-2 items-end">
            <button
              onClick={() => setIsTracking(!isTracking)}
              className={`flex items-center gap-3 px-6 py-3 rounded-full border transition-all duration-300 font-bold uppercase tracking-wider text-xs ${
                isTracking 
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.2)]' 
                  : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
              }`}
            >
              {isTracking ? <Camera className="w-4 h-4" /> : <CameraOff className="w-4 h-4" />}
              {isTracking ? 'Tracking Active' : 'Start Hand Link'}
            </button>
            
            {isTracking && (
              <div className="bg-black/40 backdrop-blur-md p-3 rounded-xl border border-white/10 flex flex-col gap-2 min-w-[160px]">
                <div className="flex justify-between items-center text-[10px] text-white/40 uppercase font-bold">
                  <span className="flex items-center gap-1"><RotateCcw className="w-3 h-3"/> Rotation</span>
                  <span className="text-cyan-400">{Math.round(gesture.rotation)}°</span>
                </div>
                <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-400 transition-all" style={{ width: `${(gesture.rotation / 360) * 100}%` }} />
                </div>
                <div className="flex justify-between items-center text-[10px] text-white/40 uppercase font-bold mt-1">
                  <span className="flex items-center gap-1"><Move3d className="w-3 h-3"/> Position</span>
                  <span className="text-cyan-400">{gesture.positionX.toFixed(1)}, {gesture.positionY.toFixed(1)}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="flex flex-col gap-6 items-center">
          <div className="bg-black/60 backdrop-blur-3xl border border-white/10 p-2 rounded-3xl flex gap-2 pointer-events-auto shadow-2xl">
            {templates.map((t) => (
              <button
                key={t.id}
                onClick={() => setTemplate(t.id)}
                className={`flex flex-col items-center justify-center w-20 h-20 rounded-2xl transition-all duration-300 gap-2 group ${
                  template === t.id 
                    ? 'bg-white/10 text-cyan-400 border border-white/10' 
                    : 'text-white/40 hover:text-white/80 hover:bg-white/5'
                }`}
              >
                <div className={`transition-transform duration-300 ${template === t.id ? 'scale-110 drop-shadow-[0_0_8px_currentColor]' : 'group-hover:scale-105'}`}>
                  {t.icon}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-tighter">{t.label}</span>
              </button>
            ))}
            
            <div className="w-px h-12 bg-white/10 self-center mx-3" />
            
            <div className="flex flex-wrap gap-2 w-28 p-2 items-center justify-center">
              {colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`w-7 h-7 rounded-full border-2 transition-all duration-300 ${
                    color === c ? 'border-white scale-110 shadow-[0_0_15px_currentColor]' : 'border-transparent opacity-40 hover:opacity-100 hover:scale-105'
                  }`}
                  style={{ backgroundColor: c, color: c }}
                />
              ))}
            </div>
          </div>

          {/* Detailed Status */}
          {isTracking && (
            <div className="bg-white/5 backdrop-blur-md border border-white/10 px-6 py-3 rounded-full flex items-center gap-4 transition-all">
              <div className="flex gap-1 items-end h-4 w-12">
                {[...Array(5)].map((_, i) => (
                  <div 
                    key={i}
                    className="flex-1 bg-cyan-400 rounded-full transition-all duration-300" 
                    style={{ height: `${Math.random() * 100}%`, opacity: gesture.handsDetected ? 1 : 0.2 }} 
                  />
                ))}
              </div>
              <div className="h-4 w-px bg-white/10" />
              <span className="text-[10px] font-bold text-white uppercase tracking-[0.2em]">
                {gesture.isClosed ? 'System Contracted' : 'Nebula Expanded'}
              </span>
              <div className={`w-2 h-2 rounded-full ${gesture.handsDetected ? 'bg-green-400 shadow-[0_0_8px_#4ade80]' : 'bg-red-500'}`} />
            </div>
          )}
        </div>
      </div>

      <HandTracker onGestureUpdate={handleGestureUpdate} isActive={isTracking} />

      {/* Intro Guide */}
      {!isTracking && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none group">
          <div className="relative">
             <div className="absolute inset-0 bg-cyan-500/20 blur-[100px] rounded-full" />
             <p className="relative text-white/40 text-xs font-black uppercase tracking-[0.8em] animate-pulse">
               Initialize Spatial Tracking
             </p>
          </div>
          <div className="w-px h-24 bg-gradient-to-b from-transparent via-white/20 to-transparent mx-auto mt-8" />
        </div>
      )}
    </div>
  );
};

export default App;
