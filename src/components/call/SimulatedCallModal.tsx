import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  PhoneOff, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  User, 
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

interface SimulatedCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  callerName: string;
  callerRole: string;
  phoneNumber: string;
  avatar?: string;
}

export const SimulatedCallModal: React.FC<SimulatedCallModalProps> = ({
  isOpen,
  onClose,
  callerName,
  callerRole,
  phoneNumber,
  avatar,
}) => {
  const [callStatus, setCallStatus] = useState<'dialing' | 'ringing' | 'connected'>('dialing');
  const [seconds, setSeconds] = useState<number>(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(false);

  // Call state progression
  useEffect(() => {
    if (!isOpen) {
      setCallStatus('dialing');
      setSeconds(0);
      setIsMuted(false);
      setIsSpeaker(false);
      return;
    }

    const t1 = setTimeout(() => {
      setCallStatus('ringing');
    }, 1200);

    const t2 = setTimeout(() => {
      setCallStatus('connected');
    }, 2800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [isOpen]);

  // Duration timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isOpen && callStatus === 'connected') {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isOpen, callStatus]);

  if (!isOpen) return null;

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-gradient-to-b from-slate-900 to-slate-950 text-white rounded-3xl max-w-sm w-full p-8 border border-slate-800 shadow-2xl flex flex-col items-center justify-between min-h-[480px] animate-in zoom-in-95 duration-150 relative">
        {/* Top Info */}
        <div className="text-center space-y-1">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold tracking-wider text-emerald-400 uppercase bg-emerald-950/60 border border-emerald-800/60 px-3 py-1 rounded-full">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            KabadiConnect Secure Call
          </span>
          <p className="text-xs text-slate-400 mt-2">
            {callStatus === 'dialing' && 'Connecting to carrier network...'}
            {callStatus === 'ringing' && 'Ringing...'}
            {callStatus === 'connected' && `Call in progress (${formatTime(seconds)})`}
          </p>
        </div>

        {/* Avatar and Caller info */}
        <div className="flex flex-col items-center space-y-4 my-6">
          <div className="relative">
            {callStatus !== 'connected' && (
              <div className="absolute inset-0 rounded-full border-2 border-emerald-500/40 animate-ping"></div>
            )}
            <img
              src={avatar || 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80'}
              alt={callerName}
              className="w-24 h-24 rounded-full object-cover border-4 border-emerald-500/30 shadow-2xl relative z-10"
            />
          </div>

          <div className="text-center">
            <h3 className="text-xl font-bold text-white font-['Outfit']">{callerName}</h3>
            <p className="text-xs text-emerald-300 font-medium">{callerRole}</p>
            <p className="text-xs text-slate-400 font-mono mt-0.5">{phoneNumber}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="w-full space-y-6">
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`p-3.5 rounded-full transition ${
                isMuted ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setIsSpeaker(!isSpeaker)}
              className={`p-3.5 rounded-full transition ${
                isSpeaker ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
              title={isSpeaker ? 'Speaker Off' : 'Speaker On'}
            >
              {isSpeaker ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>

            <a
              href={`tel:${phoneNumber.replace(/\s+/g, '')}`}
              className="p-3.5 rounded-full bg-slate-800 text-slate-200 hover:bg-slate-700 transition"
              title="Launch Phone Dialer"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>

          {/* End Call Button */}
          <button
            onClick={onClose}
            className="w-full py-3.5 bg-rose-600 hover:bg-rose-700 active:scale-98 text-white rounded-2xl font-bold text-sm shadow-lg shadow-rose-950/40 flex items-center justify-center gap-2 transition"
          >
            <PhoneOff className="w-4 h-4" />
            <span>End Call</span>
          </button>
        </div>
      </div>
    </div>
  );
};
