'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import VoiceBot from '@/components/VoiceBot';
import { 
  Calendar as CalendarIcon, 
  Users, 
  Wallet, 
  MapPin, 
  CheckCircle2, 
  Languages, 
  Plus, 
  Minus, 
  Zap, 
  Info,
  ChevronRight,
  PlaneTakeoff,
  ArrowRight,
  Baby,
  PersonStanding,
  UserRound,
  Utensils,
  Compass
} from 'lucide-react';
import { DayPicker, DateRange } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { format } from 'date-fns';
import { suggestions, HolidayType } from '@/lib/suggestions';
import { indiaLocations } from '@/lib/india-locations';
import { useRouter } from 'next/navigation';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'ta', name: 'தமிழ்' },
  { code: 'mr', name: 'मराठी' },
  { code: 'kn', name: 'ಕನ್ನಡ' },
  { code: 'bn', name: 'বাংলা' },
];

const dietaryOptions = ['Vegetarian', 'Non-Veg', 'Jain', 'Vegan', 'Halal'];
const travelStyles = ['Relaxed', 'Active', 'Shopping', 'Culture'];

export default function Stage1Page() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    originState: '',
    originDistrict: '',
    originTown: '',
    destination: '',
    budget: 'moderate',
    dateRange: undefined as DateRange | undefined,
    holidayType: null as HolidayType | null,
    travelers: {
      seniorMales: 0,
      seniorFemales: 0,
      males: 1,
      females: 0,
      children: 0
    },
    diet: 'Vegetarian',
    travelStyle: 'Relaxed'
  });

  const [showOrigin, setShowOrigin] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);

  // Cascading Selection Logic
  const selectedState = useMemo(() => 
    indiaLocations.find(s => s.name === formData.originState), 
    [formData.originState]
  );
  
  const selectedDistrict = useMemo(() => 
    selectedState?.districts.find(d => d.name === formData.originDistrict),
    [selectedState, formData.originDistrict]
  );

  const updateTravelerCount = (category: keyof typeof formData.travelers, delta: number) => {
    setFormData(prev => ({
      ...prev,
      travelers: {
        ...prev.travelers,
        [category]: Math.max(0, prev.travelers[category] + delta)
      }
    }));
  };

  const totalTravelers = useMemo(() => 
    Object.values(formData.travelers).reduce((a, b) => a + b, 0),
    [formData.travelers]
  );

  // Quick Start Handler
  const handleQuickStart = (dest: string) => {
    setFormData(prev => ({ ...prev, destination: dest }));
    const originStr = formData.originTown || formData.originDistrict || formData.originState || 'Your Location';
    const dateStr = formData.dateRange?.from?.toISOString() || '';
    router.push(`/stage2?dest=${encodeURIComponent(dest)}&from=${encodeURIComponent(originStr)}&budget=${formData.budget}&travelers=${JSON.stringify(formData.travelers)}&diet=${formData.diet}&style=${formData.travelStyle}&date=${dateStr}`);
  };

  const handleManualSubmit = () => {
    if (formData.destination) {
      const originStr = formData.originTown || formData.originDistrict || formData.originState || 'Your Location';
      const dateStr = formData.dateRange?.from?.toISOString() || '';
      router.push(`/stage2?dest=${encodeURIComponent(formData.destination)}&from=${encodeURIComponent(originStr)}&budget=${formData.budget}&travelers=${JSON.stringify(formData.travelers)}&diet=${formData.diet}&style=${formData.travelStyle}&date=${dateStr}`);
    } else {
      router.push('/stage2');
    }
  };

  const currentSuggestions = useMemo(() => {
    const lang = i18n.language || 'en';
    const type = formData.holidayType;
    if (type) setShowOrigin(true);
    if (!type) return [];
    return (suggestions[lang] || suggestions['en'])[type] || [];
  }, [i18n.language, formData.holidayType]);

  return (
    <div className="min-h-screen bg-stage1-light dark:bg-zinc-950 p-3 md:p-6 flex flex-col gap-6">
      <header className="flex flex-col md:flex-row justify-between items-center gap-4 max-w-6xl mx-auto w-full">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-2xl font-black text-stage1 uppercase tracking-tighter">Yatra AI</h1>
          <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{t('common.tagline')}</p>
        </motion.div>

        <div className="flex items-center gap-4">
          <div className="bg-white dark:bg-zinc-900 px-3 py-1.5 rounded-xl shadow-sm border border-stage1/10 flex items-center gap-2">
            <Languages className="w-4 h-4 text-stage1" />
            <select value={i18n.language} onChange={(e) => i18n.changeLanguage(e.target.value)} className="bg-transparent border-none text-[10px] font-bold focus:ring-0 cursor-pointer">
              {languages.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
            </select>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white dark:bg-zinc-900 p-6 md:p-8 rounded-[2.5rem] shadow-xl border border-stage1/5 space-y-8">
            <AnimatePresence>
              {showOrigin && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden">
                  <StepSection title="Origin" icon={PlaneTakeoff}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-6">
                        <SelectBox label="State" value={formData.originState} onChange={(val: string) => setFormData({ ...formData, originState: val, originDistrict: '', originTown: '' })} options={indiaLocations.map(s => s.name)} />
                        <SelectBox label="District" value={formData.originDistrict} onChange={(val: string) => setFormData({ ...formData, originDistrict: val, originTown: '' })} options={selectedState?.districts.map(d => d.name) || []} disabled={!formData.originState} />
                        <SelectBox label="Town/Village" value={formData.originTown} onChange={(val: string) => setFormData({ ...formData, originTown: val })} options={selectedDistrict?.towns || []} disabled={!formData.originDistrict} />
                    </div>
                  </StepSection>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                 <StepSection title="Theme" icon={Compass}>
                    <div className="grid grid-cols-2 gap-2">
                      {(['mountains', 'beaches', 'pilgrimage', 'adventure'] as HolidayType[]).map((type) => (
                        <TabButton key={type} active={formData.holidayType === type} onClick={() => setFormData({ ...formData, holidayType: type })}>{t(`stage1.${type}`)}</TabButton>
                      ))}
                    </div>
                 </StepSection>

                 <StepSection title="Travel Dates" icon={CalendarIcon}>
                    <div className="p-1 bg-zinc-100 dark:bg-zinc-800 rounded-[2rem]">
                      <div onClick={() => setShowCalendar(!showCalendar)} className="p-5 bg-white dark:bg-zinc-900 rounded-[1.8rem] shadow-sm cursor-pointer flex items-center justify-between group border-2 border-transparent hover:border-stage1 transition-all">
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-stage1/10 rounded-xl">
                            <CalendarIcon className="text-stage1 w-5 h-5" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[10px] font-black uppercase text-zinc-400 tracking-widest">Start & End Date</span>
                            <span className="font-black text-sm">
                              {formData.dateRange?.from ? (
                                `${format(formData.dateRange.from, 'PP')} - ${formData.dateRange.to ? format(formData.dateRange.to, 'PP') : '...'}`
                              ) : 'Not Selected'}
                            </span>
                          </div>
                        </div>
                        <div className="bg-zinc-50 dark:bg-zinc-800 p-2 rounded-full group-hover:bg-stage1 group-hover:text-white transition-colors">
                          <ChevronRight className={`w-4 h-4 transition-transform ${showCalendar ? 'rotate-90' : ''}`} />
                        </div>
                      </div>
                    </div>
                    <AnimatePresence>
                      {showCalendar && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="bg-white dark:bg-zinc-800 rounded-[2rem] p-4 mt-2 shadow-xl border border-zinc-100 dark:border-zinc-700 overflow-hidden scale-95 origin-top">
                          <DayPicker mode="range" selected={formData.dateRange} onSelect={(r) => setFormData({ ...formData, dateRange: r })} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                 </StepSection>

                 <StepSection title="Profile" icon={Utensils}>
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1.5">
                        {dietaryOptions.map(d => (
                           <Chip key={d} active={formData.diet === d} onClick={() => setFormData({...formData, diet: d})}>{d}</Chip>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-1.5 border-t pt-3 dark:border-zinc-800">
                        {travelStyles.map(s => (
                           <Chip key={s} active={formData.travelStyle === s} onClick={() => setFormData({...formData, travelStyle: s})}>{s}</Chip>
                        ))}
                      </div>
                    </div>
                 </StepSection>
              </div>

              <div className="space-y-6">
                 <StepSection title={`Travelers (${totalTravelers})`} icon={Users}>
                    <div className="space-y-2">
                       <div className="grid grid-cols-2 gap-2">
                         <Counter label="Senior Male" desc="60+ yrs" icon={PersonStanding} count={formData.travelers.seniorMales} onDelta={(d: number) => updateTravelerCount('seniorMales', d)} />
                         <Counter label="Senior Female" desc="60+ yrs" icon={PersonStanding} count={formData.travelers.seniorFemales} onDelta={(d: number) => updateTravelerCount('seniorFemales', d)} />
                       </div>
                       <div className="grid grid-cols-2 gap-2">
                         <Counter label="Adult Male" desc="18+ yrs" icon={UserRound} count={formData.travelers.males} onDelta={(d: number) => updateTravelerCount('males', d)} />
                         <Counter label="Adult Female" desc="18+ yrs" icon={UserRound} count={formData.travelers.females} onDelta={(d: number) => updateTravelerCount('females', d)} />
                       </div>
                       <Counter label="Children" desc="Kid (Under 12 yrs)" icon={Baby} count={formData.travelers.children} onDelta={(d: number) => updateTravelerCount('children', d)} />
                    </div>
                 </StepSection>

                 <StepSection title="Budget" icon={Wallet}>
                    <div className="grid grid-cols-3 gap-2">
                       {['economy', 'moderate', 'luxury'].map(b => (
                         <button key={b} onClick={() => setFormData({...formData, budget: b})} className={`py-2 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all border-2 ${formData.budget === b ? 'bg-stage1 text-white border-stage1' : 'bg-transparent text-zinc-400 border-zinc-100 dark:border-zinc-800 hover:border-stage1/30'}`}>{b}</button>
                       ))}
                    </div>
                 </StepSection>
              </div>
            </div>

            <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800 flex flex-col gap-3">
               <div className="flex justify-between items-center">
                  <h4 className="text-[10px] font-black uppercase text-zinc-400 italic">Target Destination</h4>
                  <VoiceBot onInput={(txt) => setFormData(f => ({...f, destination: txt}))} />
               </div>
               <input type="text" value={formData.destination} onChange={(e) => setFormData({...formData, destination: e.target.value})} placeholder="Search specific places..." className="w-full bg-zinc-50 dark:bg-zinc-800 p-4 rounded-[1.5rem] font-bold text-lg border-2 border-transparent focus:border-stage1 transition-all shadow-inner" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4">
           <div className="bg-zinc-900 dark:bg-zinc-800 p-6 rounded-[2.5rem] text-white space-y-6 sticky top-6 shadow-2xl overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-stage1/5 rounded-full blur-2xl" />
              <div className="flex items-center gap-3 relative">
                <div className="p-2.5 bg-stage1 rounded-xl shadow-lg shadow-stage1/20">
                  <Zap className="fill-white text-white w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-lg font-black italic">Smart Picks</h2>
                  <p className="text-zinc-500 font-bold text-[8px] uppercase tracking-widest leading-none mt-1">AI Curated</p>
                </div>
              </div>

              <div className="space-y-3 overflow-y-auto max-h-[350px] pr-1 custom-scrollbar">
                {formData.holidayType ? (
                  currentSuggestions.map((s, i) => (
                    <motion.div key={s.id} initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} onClick={() => handleQuickStart(s.name)} className="group p-4 bg-zinc-800/40 rounded-[1.5rem] border border-zinc-800 hover:border-stage1 cursor-pointer transition-all hover:bg-zinc-900">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="text-sm font-black text-stage1">{s.name}</h4>
                        <CheckCircle2 className="w-4 h-4 text-stage1 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <p className="text-zinc-500 font-bold text-[9px] leading-relaxed uppercase tracking-wider">{s.pitch}</p>
                    </motion.div>
                  ))
                ) : (
                  <div className="py-12 flex flex-col items-center justify-center text-center space-y-4 opacity-40">
                    <Compass className="w-12 h-12 text-zinc-600 animate-pulse" />
                    <p className="text-[10px] font-black uppercase tracking-widest leading-loose">Select a travel theme<br/>to unlock smart picks</p>
                  </div>
                )}
              </div>

              <button onClick={handleManualSubmit} className="w-full bg-stage1 text-white py-5 rounded-[1.5rem] text-lg font-black shadow-xl shadow-stage1/30 flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all relative z-10">
                Generate <ArrowRight className="w-5 h-5" />
              </button>
           </div>
        </div>
      </main>
    </div>
  );
}

function StepSection({ title, icon: Icon, children }: any) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-stage1/5 rounded-lg"><Icon className="text-stage1 w-4 h-4 flex-shrink-0" /></div>
        <h3 className="text-sm font-black uppercase tracking-tight">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function SelectBox({ label, value, onChange, options, disabled }: any) {
  return (
    <div className="space-y-1.5">
      <label className="text-[8px] font-black uppercase text-zinc-400 tracking-widest px-1">{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)} disabled={disabled} className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-2xl px-4 py-3 font-bold text-xs focus:ring-4 focus:ring-stage1/5 disabled:opacity-40 transition-all cursor-pointer">
        <option value="">Choose...</option>
        {options?.map((o: string) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

function Counter({ label, desc, icon: Icon, count, onDelta }: any) {
  return (
    <div className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-800 rounded-[1.5rem] border border-zinc-100 dark:border-zinc-700">
      <div className="flex items-center gap-3">
        {Icon && <div className="p-2 bg-white dark:bg-zinc-900 rounded-lg shadow-sm"><Icon className="w-4 h-4 text-stage1" /></div>}
        <div className="flex flex-col">
          <span className="font-bold text-xs">{label}</span>
          {desc && <span className="text-[8px] uppercase font-bold text-zinc-400 tracking-widest leading-none">{desc}</span>}
        </div>
      </div>
      <div className="flex items-center gap-3 pr-1">
        <button onClick={() => onDelta(-1)} className="p-1.5 text-zinc-700 dark:text-zinc-200 bg-zinc-200 dark:bg-zinc-700 shadow-sm border border-zinc-300 dark:border-zinc-600 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg transition-all"><Minus className="w-4 h-4"/></button>
        <span className="text-sm font-black text-stage1 min-w-[15px] text-center">{count}</span>
        <button onClick={() => onDelta(1)} className="p-1.5 text-zinc-700 dark:text-zinc-200 bg-zinc-200 dark:bg-zinc-700 shadow-sm border border-zinc-300 dark:border-zinc-600 hover:bg-stage1/20 rounded-lg transition-all"><Plus className="w-4 h-4"/></button>
      </div>
    </div>
  );
}

function Chip({ children, active, onClick }: any) {
  return (
    <button onClick={onClick} className={`px-3 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all border-2 ${active ? 'bg-stage1 text-white border-stage1' : 'bg-transparent text-zinc-400 border-zinc-100 dark:border-zinc-800 hover:border-stage1/30'}`}>{children}</button>
  );
}

function TabButton({ children, active, onClick }: any) {
  return (
    <button onClick={onClick} className={`px-4 py-3 rounded-2xl border-2 font-black text-[10px] uppercase tracking-wider transition-all ${active ? 'border-stage1 bg-stage1 text-white shadow-lg shadow-stage1/10' : 'border-zinc-50 bg-zinc-50 dark:bg-zinc-800 text-zinc-400 hover:border-stage1/30'}`}>{children}</button>
  );
}
