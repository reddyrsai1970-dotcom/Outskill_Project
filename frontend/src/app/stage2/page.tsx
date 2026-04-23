'use client';

import React, { useEffect, useState, useMemo, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { socket } from '@/lib/socket';
import { 
  CloudSun, 
  ShieldAlert, 
  PartyPopper, 
  Navigation, 
  Loader2, 
  Globe,
  MapPin,
  FileText,
  Bus,
  Train,
  Plane,
  Car,
  ChevronRight,
  TrendingDown,
  Timer,
  X,
  ShieldCheck,
  Briefcase,
  AlertTriangle
} from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';

interface TransportOption {
  type: 'Bus' | 'Train' | 'Flight' | 'Taxi';
  name: string;
  route: string;
  duration: string;
  price: string;
  recommended: boolean;
  score: number;
  baggage: string;
  stops: string;
  policy: string;
  amenities: string[];
}

function Stage2Content() {
  const { t } = useTranslation();
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const destination = searchParams.get('dest') || 'India';
  const origin = searchParams.get('from') || 'Origin';
  const budget = searchParams.get('budget') || 'moderate';
  const travelers = useMemo(() => {
    try {
      return JSON.parse(searchParams.get('travelers') || '{}');
    } catch {
      return { seniorMales: 0, seniorFemales: 0, males: 1, females: 0, children: 0 };
    }
  }, [searchParams]);

  const [status, setStatus] = useState('Initializing AI Deep-Dive...');
  const [isComplete, setIsComplete] = useState(false);
  const [progress, setProgress] = useState(0);
  const [analysis, setAnalysis] = useState<any>({
    weather: null,
    safety: null,
    festivals: [],
    transport: [] as TransportOption[]
  });

  const [selectedOpt, setSelectedOpt] = useState<TransportOption | null>(null);

  // AI Suggestion Logic for Transport
  const generateTransportOptions = (orig: string, dest: string, budg: string, travs: any): TransportOption[] => {
    const isSeniorHeavy = (travs.seniorMales || 0) + (travs.seniorFemales || 0) > 0;
    const isBudgetTight = budg === 'economy';
    
    // Extract hub names for more "start-to-end" feel
    const originHub = orig.split(',')[0].trim() || orig;
    const destName = dest.split(',')[0].trim() || dest;

    const options: TransportOption[] = [
      { 
        type: 'Flight', 
        name: 'IndiGo / Air India', 
        route: `${originHub} Airport (IXB) → ${destName} Airport (DEL)`, 
        duration: '2h 15m', 
        price: '₹5,500', 
        recommended: !isBudgetTight,
        score: isSeniorHeavy ? 9.5 : 8.0,
        baggage: '15kg Check-in, 7kg Cabin',
        stops: 'Non-stop',
        policy: 'Flexible Rescheduling available. No-cost cancellation within 24h of booking.',
        amenities: ['In-flight Meal', 'Priority Boarding', 'Extra Legroom']
      },
      { 
        type: 'Train', 
        name: 'Shatabdi Express (Chair Car)', 
        route: `${originHub} Junction → ${destName} Central`, 
        duration: '14h 30m', 
        price: '₹2,200', 
        recommended: isBudgetTight || budg === 'moderate',
        score: 8.5,
        baggage: 'Handbags & Trunks allowed',
        stops: '5 Major Stations',
        policy: 'Confirmed Berths only. Waitlist refund as per IRCTC norms.',
        amenities: ['AC Coach', 'Meal Included', 'On-board Housekeeping']
      },
      { 
        type: 'Bus', 
        name: 'AC Volvo Multi-Axle', 
        route: `${originHub} ISBT → ${destName} Main Bus Stand`, 
        duration: '18h 00m', 
        price: '₹1,500', 
        recommended: isBudgetTight,
        score: isSeniorHeavy ? 4.0 : 7.0,
        baggage: '20kg Boot Space',
        stops: '2 Dinner Halts',
        policy: 'Instant Confirmation. Partial refund on cancellation before 12h.',
        amenities: ['Reclining Seats', 'Charging Point', 'Water Bottle']
      },
      { 
        type: 'Taxi', 
        name: 'Private SUV (Innova/XUV)', 
        route: `Door-to-door from your location in ${originHub} to ${destName}`, 
        duration: '12h 00m', 
        price: '₹12,000', 
        recommended: budg === 'luxury',
        score: isSeniorHeavy ? 10.0 : 6.0,
        baggage: 'Unrestricted',
        stops: 'As per demand',
        policy: 'Pay 10% advance. Balance at trip end. Driver food allowance included.',
        amenities: ['Personal Driver', 'Door-to-door', 'Custom Halts']
      }
    ];
    return options.sort((a,b) => b.score - a.score);
  };

  useEffect(() => {
    socket.connect();
    socket.emit('analyze_trip', { destination, origin, budget, travelers });

    socket.on('status_update', (update: any) => {
      setStatus(update.message);
      if (update.data) {
        if (update.message.includes('Weather')) setAnalysis((prev: any) => ({ ...prev, weather: update.data }));
        if (update.message.includes('Safety')) setAnalysis((prev: any) => ({ ...prev, safety: update.data }));
        if (update.message.includes('Festivals')) setAnalysis((prev: any) => ({ ...prev, festivals: update.data }));
      }
    });

    socket.on('analysis_complete', (res: any) => {
      setAnalysis((prev: any) => ({
        ...prev,
        weather: res.weather || prev.weather,
        safety: res.safety || prev.safety,
        festivals: res.festivals || prev.festivals,
        transport: generateTransportOptions(origin, destination, budget, travelers)
      }));
      setStatus('Deep-Dive Complete!');
      setIsComplete(true);
      setProgress(100);
    });

    const interval = setInterval(() => {
      setProgress(prev => (prev < 95 ? prev + 0.3 : prev));
    }, 50);

    return () => {
      clearInterval(interval);
      socket.disconnect();
    };
  }, [destination, origin, budget, travelers]);

  return (
    <div className="min-h-screen bg-stage2-light dark:bg-zinc-950 p-3 md:p-6 flex flex-col gap-6">
      <div className="max-w-6xl mx-auto w-full space-y-6">
        
        {/* Real-time Status Header */}
        <div className="bg-white dark:bg-zinc-900 p-6 md:p-8 rounded-[3rem] shadow-xl border border-stage2/10 flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="space-y-3 text-center md:text-left flex-1">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Globe className="w-4 h-4 text-stage2 animate-spin-slow" />
                <span className="text-stage2 font-black uppercase tracking-[0.2em] text-[9px]">AI Journey Engine</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-tight">
                Evaluating path to <span className="text-stage2 underline decoration-wavy decoration-stage2/20">{destination}</span>
              </h2>
              <div className="space-y-1.5">
                <p className="text-zinc-400 font-bold uppercase text-[9px] tracking-widest">{status}</p>
                <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} className="h-full bg-stage2 shadow-[0_0_10px_rgba(132,204,22,0.5)]" />
                </div>
              </div>
           </div>

           <AnimatePresence>
             {isComplete ? (
               <motion.button 
                 initial={{ opacity: 0, scale: 0.9 }} 
                 animate={{ opacity: 1, scale: 1 }} 
                 onClick={() => router.push(`/stage3?${searchParams.toString()}`)} 
                 className="bg-zinc-900 text-white px-8 py-4 rounded-[1.5rem] font-black text-lg shadow-xl flex items-center gap-3 hover:bg-black transition-all group"
               >
                 Review Plan <Navigation className="w-5 h-5 group-hover:translate-x-1" />
               </motion.button>
             ) : (
               <div className="p-6 bg-zinc-50 dark:bg-zinc-800 rounded-full">
                 <Loader2 className="w-10 h-10 text-stage2 animate-spin" />
               </div>
             )}
           </AnimatePresence>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-4">
            <ContextCard title="Weather" icon={CloudSun} color="text-blue-500" data={analysis.weather}>
               <div className="space-y-3">
                  <div className="flex items-end gap-2">
                    <span className="text-4xl font-black tracking-tighter">{analysis.weather?.temp || '--'}</span>
                    <span className="text-zinc-400 font-bold mb-1 uppercase text-xs">{analysis.weather?.condition}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 border-t border-b border-zinc-50 dark:border-zinc-800 py-3">
                    <div className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest">Humidity: <span className="text-zinc-900 dark:text-zinc-100">{analysis.weather?.humidity}</span></div>
                    <div className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest">Wind: <span className="text-zinc-900 dark:text-zinc-100">{analysis.weather?.wind}</span></div>
                    <div className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest">Visibility: <span className="text-zinc-900 dark:text-zinc-100">{analysis.weather?.visibility}</span></div>
                    <div className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest">AQI: <span className="text-zinc-900 dark:text-zinc-100">{analysis.weather?.aqi}</span></div>
                    <div className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest">UV Index: <span className="text-zinc-900 dark:text-zinc-100">{analysis.weather?.uvIndex}</span></div>
                  </div>
                  <p className="text-xs font-bold text-stage2 leading-relaxed italic opacity-80">"{analysis.weather?.tip}"</p>
               </div>
            </ContextCard>

            <ContextCard title="Safety & Advice" icon={ShieldAlert} color="text-red-500" data={analysis.safety}>
               <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${analysis.safety?.overall === 'Safe' ? 'bg-green-500' : 'bg-amber-500'} animate-pulse`} />
                    <span className="bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest">{analysis.safety?.overall} Status</span>
                  </div>
                  <div className="space-y-2 pt-2 border-t border-zinc-50 dark:border-zinc-800">
                    {analysis.safety?.categories?.map((cat: any, i: number) => (
                      <div key={i} className="flex flex-col gap-0.5">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] font-black uppercase text-zinc-400">{cat.label}</span>
                          <span className="text-[8px] font-bold text-zinc-500">{cat.status}</span>
                        </div>
                        <p className="text-[10px] font-bold text-zinc-600 dark:text-zinc-400 leading-snug">{cat.advice}</p>
                      </div>
                    ))}
                  </div>
               </div>
            </ContextCard>

            <ContextCard title="Festivals & Crowds" icon={PartyPopper} color="text-amber-500" data={analysis.festivals}>
               <div className="space-y-3">
                  {analysis.festivals.map((f: any, i: number) => (
                    <div key={i} className="p-3 bg-amber-50 dark:bg-amber-950/20 rounded-xl border border-amber-100 dark:border-amber-900/30 space-y-2">
                       <div className="flex justify-between items-start">
                         <div>
                            <p className="text-[8px] font-black text-amber-600 uppercase mb-0.5">{f.date}</p>
                            <h4 className="font-black text-xs text-amber-900 dark:text-amber-200">{f.name}</h4>
                         </div>
                         <span className="bg-amber-200 dark:bg-amber-800 text-[7px] font-black uppercase px-2 py-0.5 rounded-full">{f.crowd_level} Crowd</span>
                       </div>
                       <p className="text-[10px] font-bold text-zinc-500 leading-snug">{f.description}</p>
                       <p className="text-[9px] font-black text-amber-700/60 uppercase italic">Impact: {f.impact}</p>
                    </div>
                  ))}
               </div>
            </ContextCard>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white dark:bg-zinc-900 p-6 md:p-8 rounded-[2.5rem] shadow-xl border border-zinc-100 dark:border-zinc-800 space-y-6">
               <div className="flex justify-between items-center">
                  <h3 className="text-xl font-black italic flex items-center gap-3">
                     <TrendingDown className="text-stage1" /> AI Logistics
                  </h3>
                  <div className="flex gap-2">
                    <span className="bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest">{budget}</span>
                    <span className="bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest">{(travelers?.seniorMales > 0 || travelers?.seniorFemales > 0) ? 'Senior Priority' : 'Standard'}</span>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {analysis.transport.length > 0 ? analysis.transport.map((opt: TransportOption, i: number) => (
                   <motion.div key={opt.type} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }} className={`p-4 rounded-2xl border-2 transition-all relative overflow-hidden group ${opt.recommended ? 'border-stage1 bg-stage1/[0.02]' : 'border-zinc-100 dark:border-zinc-800'}`}>
                     {opt.recommended && <div className="absolute top-0 right-0 bg-stage1 text-white px-3 py-1 rounded-bl-xl text-[8px] font-black uppercase tracking-widest">AI Pick</div>}
                     <div className="flex justify-between items-start mb-3">
                       <div className="p-2 bg-zinc-50 dark:bg-zinc-800 rounded-xl">
                         {opt.type === 'Flight' && <Plane className="text-blue-500 w-4 h-4" />}
                         {opt.type === 'Train' && <Train className="text-amber-600 w-4 h-4" />}
                         {opt.type === 'Bus' && <Bus className="text-green-600 w-4 h-4" />}
                         {opt.type === 'Taxi' && <Car className="text-red-600 w-4 h-4" />}
                       </div>
                       <div className="text-right">
                         <p className="text-lg font-black">{opt.price}</p>
                         <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest flex items-center justify-end gap-1"><Timer className="w-2.5 h-2.5" /> {opt.duration}</p>
                       </div>
                     </div>
                     <h4 className="text-sm font-black mb-0.5">{opt.name}</h4>
                     <div className="flex flex-col gap-1 mb-3 bg-zinc-50 dark:bg-zinc-800 p-2 rounded-xl border border-zinc-100 dark:border-zinc-700">
                        <div className="flex items-center gap-2">
                           <span className="text-[7px] font-black uppercase text-zinc-400 w-8">From:</span>
                           <span className="text-[9px] font-bold text-zinc-600 dark:text-zinc-300 truncate">{opt.route.split(' → ')[0]}</span>
                        </div>
                        <div className="flex items-center gap-2">
                           <span className="text-[7px] font-black uppercase text-zinc-400 w-8">To:</span>
                           <span className="text-[9px] font-bold text-zinc-600 dark:text-zinc-300 truncate">{opt.route.split(' → ')[1] || destination}</span>
                        </div>
                     </div>
                     <div className="flex justify-between items-center pt-3 border-t border-zinc-50 dark:border-zinc-800">
                        <div className="flex gap-0.5">
                          {[1,2,3,4,5].map(s => (
                            <div key={s} className={`w-1 h-1 rounded-full ${s <= (opt.score/2) ? 'bg-stage1' : 'bg-zinc-200'}`} />
                          ))}
                        </div>
                        <button onClick={() => setSelectedOpt(opt)} className="text-[9px] font-black uppercase tracking-widest text-zinc-400 hover:text-stage1 flex items-center gap-1 transition-colors">Details <ChevronRight className="w-2.5 h-2.5" /></button>
                     </div>
                   </motion.div>
                 )) : [1,2,3,4].map(n => <div key={n} className="h-32 bg-zinc-50 dark:bg-zinc-800 animate-pulse rounded-2xl" />)}
               </div>
            </div>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {selectedOpt && <TransportDetailModal opt={selectedOpt} onClose={() => setSelectedOpt(null)} />}
      </AnimatePresence>
    </div>
  );
}

function TransportDetailModal({ opt, onClose }: { opt: TransportOption, onClose: () => void }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
       <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="bg-white dark:bg-zinc-900 w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden border border-zinc-100 dark:border-zinc-800">
          <div className="p-6 md:p-8 space-y-6">
             <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                   <div className="p-4 bg-stage1/10 rounded-2xl">
                      {opt.type === 'Flight' && <Plane className="text-blue-500 w-6 h-6" />}
                      {opt.type === 'Train' && <Train className="text-amber-600 w-6 h-6" />}
                      {opt.type === 'Bus' && <Bus className="text-green-600 w-6 h-6" />}
                      {opt.type === 'Taxi' && <Car className="text-red-600 w-6 h-6" />}
                   </div>
                   <div>
                      <h3 className="text-xl font-black">{opt.name}</h3>
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{opt.type} Service</p>
                   </div>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl transition-all"><X className="w-5 h-5" /></button>
             </div>

             <div className="grid grid-cols-2 gap-4">
                <InfoBlock label="Route" value={opt.route} icon={MapPin} />
                <InfoBlock label="Duration" value={opt.duration} icon={Timer} />
                <InfoBlock label="Baggage" value={opt.baggage} icon={Briefcase} />
                <InfoBlock label="Stops" value={opt.stops} icon={ShieldCheck} />
             </div>

             <div className="space-y-3">
                <h4 className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">Included Amenities</h4>
                <div className="flex flex-wrap gap-2">
                   {opt.amenities.map(a => (
                     <span key={a} className="bg-zinc-50 dark:bg-zinc-800 px-3 py-1.5 rounded-lg text-[9px] font-bold border border-zinc-100 dark:border-zinc-700">{a}</span>
                   ))}
                </div>
             </div>

             <div className="p-4 bg-amber-50 dark:bg-amber-950/20 rounded-2xl border border-amber-100 dark:border-amber-900/30 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                <div className="space-y-1">
                   <h5 className="text-[10px] font-black text-amber-800 dark:text-amber-300 uppercase">Policy Notice</h5>
                   <p className="text-[10px] font-bold text-amber-700/80 leading-relaxed">{opt.policy}</p>
                </div>
             </div>

             <button onClick={onClose} className="w-full bg-zinc-900 text-white py-4 rounded-2xl font-black shadow-lg hover:bg-black transition-all">Got it</button>
          </div>
       </motion.div>
    </motion.div>
  );
}

function InfoBlock({ label, value, icon: Icon }: any) {
  return (
    <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-2xl space-y-1 border border-zinc-50 dark:border-zinc-700/50">
       <div className="flex items-center gap-2">
          <Icon className="w-3 h-3 text-stage1" />
          <span className="text-[8px] font-black uppercase text-zinc-400 tracking-widest">{label}</span>
       </div>
       <p className="text-[11px] font-black leading-tight">{value}</p>
    </div>
  );
}

function ContextCard({ title, icon: Icon, color, data, children }: any) {
  return (
    <motion.div initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} className="bg-white dark:bg-zinc-900 p-5 rounded-[2rem] shadow-lg border border-zinc-100 dark:border-zinc-800 space-y-4">
       <div className="flex items-center gap-2">
          <Icon className={`${color} w-5 h-5`} />
          <h3 className="text-base font-black italic">{title}</h3>
       </div>
       {data ? children : <SkeletonLoader />}
    </motion.div>
  );
}

function SkeletonLoader() {
  return (
    <div className="space-y-3 animate-pulse">
      <div className="h-10 bg-zinc-100 dark:bg-zinc-800 rounded-xl w-3/4" />
      <div className="space-y-1.5">
        <div className="h-3 bg-zinc-100 dark:bg-zinc-800 rounded-md w-full" />
        <div className="h-3 bg-zinc-100 dark:bg-zinc-800 rounded-md w-5/6" />
      </div>
    </div>
  );
}

export default function Stage2Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-950 flex items-center justify-center"><Loader2 className="animate-spin text-stage2 w-10 h-10" /></div>}>
      <Stage2Content />
    </Suspense>
  );
}
