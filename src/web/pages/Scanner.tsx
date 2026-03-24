import { useRef, useState, useEffect, useCallback } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Camera, Upload, RotateCcw, ScanFace, CheckCircle2 } from 'lucide-react';
import { FaceOverlay } from '../components/FaceOverlay';

type ScanStep = 'preview' | 'captured' | 'error';

export function Scanner() {
  const [, navigate] = useLocation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<ScanStep>('preview');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [hasCamera, setHasCamera] = useState(true);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');

  const startCamera = useCallback(async () => {
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode, width: { ideal: 720 }, height: { ideal: 960 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setHasCamera(true);
      setStep('preview');
    } catch {
      setHasCamera(false);
      setStep('error');
    }
  }, [facingMode]);

  useEffect(() => {
    startCamera();
    return () => {
      streamRef.current?.getTracks().forEach(t => t.stop());
    };
  }, [startCamera]);

  const capture = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const v = videoRef.current;
    const c = canvasRef.current;
    c.width = v.videoWidth || 720;
    c.height = v.videoHeight || 960;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    if (facingMode === 'user') {
      ctx.translate(c.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(v, 0, 0);
    const dataUrl = c.toDataURL('image/jpeg', 0.85);
    setCapturedImage(dataUrl);
    streamRef.current?.getTracks().forEach(t => t.stop());
    setStep('captured');
  };

  const retake = () => {
    setCapturedImage(null);
    startCamera();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const result = ev.target?.result as string;
      setCapturedImage(result);
      streamRef.current?.getTracks().forEach(t => t.stop());
      setStep('captured');
    };
    reader.readAsDataURL(file);
  };

  const handleUsePhoto = () => {
    if (!capturedImage) return;
    sessionStorage.setItem('visio_scanner_photo', capturedImage);
    navigate('/clientes/novo');
  };

  const flipCamera = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#1A1A1B' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-6 pb-4 z-10">
        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
          <p className="text-xs font-manrope font-semibold tracking-widest" style={{ color: '#C9A84C' }}>SCANNER BIOMÉTRICO</p>
          <h1 className="text-xl font-display font-bold text-white">Mapeamento Facial</h1>
        </motion.div>
        <button
          onClick={() => { streamRef.current?.getTracks().forEach(t => t.stop()); navigate('/'); }}
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.06)', border: '0.5px solid rgba(201,168,76,0.3)' }}
        >
          <X size={16} style={{ color: '#E2E2E2' }} />
        </button>
      </div>

      {/* Camera / Photo area */}
      <div className="flex-1 flex flex-col items-center px-4 gap-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative w-full rounded-2xl overflow-hidden"
          style={{
            aspectRatio: '3/4',
            maxHeight: '55vh',
            border: '0.5px solid rgba(201,168,76,0.4)',
            background: '#0a0a0b',
          }}
        >
          <AnimatePresence mode="wait">
            {step === 'preview' && (
              <motion.video
                key="video"
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
                style={{ transform: facingMode === 'user' ? 'scaleX(-1)' : 'none' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            )}
            {step === 'captured' && capturedImage && (
              <motion.img
                key="captured"
                src={capturedImage}
                alt="Captura"
                className="w-full h-full object-cover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            )}
            {step === 'error' && (
              <motion.div
                key="error"
                className="w-full h-full flex flex-col items-center justify-center gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: 'rgba(201,168,76,0.1)', border: '0.5px solid rgba(201,168,76,0.3)' }}>
                  <ScanFace size={26} style={{ color: '#C9A84C' }} />
                </div>
                <p className="text-sm font-manrope text-center px-6" style={{ color: '#E2E2E2' }}>
                  Câmera não disponível. Use o upload de foto abaixo.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Overlay apenas no preview */}
          {step === 'preview' && <FaceOverlay />}

          {/* Pós-captura overlay */}
          {step === 'captured' && (
            <div
              className="absolute bottom-4 left-4 right-4 flex items-center justify-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-3 py-1.5 rounded-full text-xs font-manrope font-semibold tracking-wider flex items-center gap-1.5"
                style={{ background: 'rgba(20,27,45,0.9)', color: '#C9A84C', border: '0.5px solid rgba(201,168,76,0.5)' }}
              >
                <CheckCircle2 size={12} /> BIOMETRIA CAPTURADA
              </motion.div>
            </div>
          )}
        </motion.div>

        {/* Canvas oculto para captura */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Controles */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="w-full flex flex-col gap-3 pb-24"
        >
          {step === 'preview' && (
            <div className="flex items-center justify-center gap-6">
              {/* Upload */}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.06)', border: '0.5px solid rgba(201,168,76,0.3)' }}
              >
                <Upload size={18} style={{ color: '#E2E2E2' }} />
              </button>

              {/* Captura principal */}
              <motion.button
                onClick={capture}
                whileTap={{ scale: 0.92 }}
                animate={{
                  boxShadow: [
                    '0 0 0 0 rgba(201,168,76,0)',
                    '0 0 0 8px rgba(201,168,76,0.2)',
                    '0 0 0 0 rgba(201,168,76,0)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-18 h-18 rounded-full flex items-center justify-center"
                style={{
                  width: 72,
                  height: 72,
                  background: 'linear-gradient(135deg, #C9A84C, #E8C96A)',
                  border: '3px solid rgba(255,255,255,0.2)',
                }}
              >
                <Camera size={28} style={{ color: '#1A1A1B' }} />
              </motion.button>

              {/* Flip câmera */}
              <button
                onClick={flipCamera}
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(255,255,255,0.06)', border: '0.5px solid rgba(201,168,76,0.3)' }}
              >
                <RotateCcw size={18} style={{ color: '#E2E2E2' }} />
              </button>
            </div>
          )}

          {step === 'captured' && (
            <div className="flex gap-3">
              <button
                onClick={retake}
                className="btn-navy flex-1 py-3 text-sm font-manrope font-semibold flex items-center justify-center gap-2"
              >
                <RotateCcw size={16} /> Refazer
              </button>
              <button
                onClick={handleUsePhoto}
                className="btn-gold flex-1 py-3 text-sm font-manrope font-bold flex items-center justify-center gap-2"
              >
                Usar Foto →
              </button>
            </div>
          )}

          {step === 'error' && (
            <button
              onClick={() => fileInputRef.current?.click()}
              className="btn-gold w-full py-3 text-sm font-manrope font-bold flex items-center justify-center gap-2"
            >
              <Upload size={16} /> Fazer Upload de Foto
            </button>
          )}
        </motion.div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileUpload}
      />
    </div>
  );
}
