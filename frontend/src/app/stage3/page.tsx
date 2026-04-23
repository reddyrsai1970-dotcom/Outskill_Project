'use client';

import React, { useMemo, useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { jsPDF } from 'jspdf';
import { useTranslation } from 'react-i18next';
import { 
  CheckCircle2, 
  Share2, 
  Download, 
  Calendar, 
  MapPin, 
  Clock, 
  Plane, 
  Train, 
  Bus, 
  Car,
  ChevronRight,
  ArrowRightLeft,
  Navigation2,
  Receipt,
  ShieldCheck,
  Palmtree,
  Mountain,
  Briefcase,
  Loader2,
  ReceiptIndianRupee,
  Activity,
  ShoppingBag,
  UtensilsCrossed,
  Map as MapIcon
} from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { generateDetailedItinerary } from '@/lib/itinerary';

function Stage3Content() {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  
  const destination = searchParams.get('dest') || 'India';
  const origin = searchParams.get('from') || 'Origin';
  const budget = searchParams.get('budget') || 'moderate';
  const diet = searchParams.get('diet') || 'Vegetarian';
  const travelers = useMemo(() => {
    try {
      return JSON.parse(searchParams.get('travelers') || '{}');
    } catch {
      return { seniors: 0, males: 1, females: 0, children: 0 };
    }
  }, [searchParams]);

  const totalTravs: number = Object.values(travelers).reduce((a: any, b: any) => a + b, 0) as number;
  const style = searchParams.get('style') || 'Relaxed';
  const startDate = useMemo(() => {
    const d = searchParams.get('date');
    return d ? new Date(d) : new Date();
  }, [searchParams]);

  const { days, totalExpenses } = useMemo(() => 
    generateDetailedItinerary({ origin, destination, budget, diet, style, travelers, startDate }),
    [origin, destination, budget, diet, style, travelers, startDate]
  );

  const itinerary = days;

  const generatePDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text(`Yatra AI: ${destination} Itinerary`, 20, 20);
    doc.setFontSize(14);
    doc.text(`Origin: ${origin}`, 20, 30);
    doc.text(`Travelers: ${totalTravs} | Budget: ${budget} | Diet: ${diet}`, 20, 40);
    doc.line(20, 45, 190, 45);

    let y = 55;
    itinerary.forEach((day: any) => {
      doc.setFontSize(16);
      doc.text(`Day ${day.day}: ${day.title}`, 20, y);
      doc.setFontSize(12);
      doc.text(day.activity, 20, y + 7);
      doc.setFontSize(10);
      doc.text(day.details, 20, y + 14);
      y += 25;
    });

    y += 10;
    doc.setFontSize(14);
    doc.text(`Estimated Total: ${totalPrice}`, 20, y);

    doc.save(`Yatra_AI_${destination}_Plan.pdf`);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `My Trip to ${destination}`,
          text: `Check out my personalized Yatra AI itinerary to ${destination}!`,
          url: window.location.href,
        });
      } catch (err) { console.log('Share failed', err); }
    }
  };

  // Dynamic Pricing Logic
  const totalPrice = useMemo(() => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(totalExpenses.total);
  }, [totalExpenses]);

  return (
    <div className="min-h-screen bg-stage3-light dark:bg-zinc-950 p-3 md:p-6 flex flex-col gap-6">
      <div className="max-w-5xl mx-auto w-full space-y-8">
        <header className="text-center space-y-4 pt-4">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-14 h-14 bg-stage1 rounded-full flex items-center justify-center mx-auto shadow-xl shadow-stage1/20">
            <CheckCircle2 className="w-7 h-7 text-white" />
          </motion.div>
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-black tracking-tight uppercase leading-none">{destination} Ready!</h1>
            <p className="text-zinc-500 font-bold uppercase tracking-widest text-[8px] opacity-60">Bespoke Journey for {totalTravs} Travelers</p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white dark:bg-zinc-900 p-5 md:p-8 rounded-[2rem] shadow-lg border border-stage3/10 space-y-8">
               <h3 className="text-lg font-black italic flex items-center gap-3">
                  <Calendar className="text-stage3 w-5 h-5" /> Itinerary
               </h3>
               <div className="space-y-10 relative">
                  <div className="absolute left-[15px] top-2 bottom-2 w-1 bg-zinc-100 dark:bg-zinc-800 rounded-full" />
                  {itinerary.map((step, idx) => (
                    <motion.div key={idx} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.05 }} className="relative pl-10 group">
                      <div className={`absolute left-0 top-0 w-8 h-8 rounded-xl bg-white dark:bg-zinc-800 shadow-md border-2 border-zinc-50 dark:border-zinc-700 flex items-center justify-center z-10 group-hover:scale-105 transition-transform`}>
                        <step.icon className={`${step.color} w-4 h-4`} />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-widest bg-zinc-100 dark:bg-zinc-800 ${step.color}`}>Day {step.day}</span>
                          <h4 className="text-base font-black tracking-tight">{step.title}</h4>
                        </div>
                        <p className="text-sm font-black text-zinc-800 dark:text-zinc-200">{step.activity}</p>
                        {step.transit && (
                           <div className="flex flex-col gap-1 p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-100 dark:border-zinc-800 mb-2">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  {step.transit.mode === 'Flight' && <Plane className="w-3 h-3 text-blue-500" />}
                                  {step.transit.mode === 'Train' && <Train className="w-3 h-3 text-amber-500" />}
                                  {step.transit.mode === 'Bus' && <Bus className="w-3 h-3 text-green-500" />}
                                  <span className="text-[10px] font-black uppercase tracking-tight">{step.transit.type}</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-zinc-500">
                                  <Clock className="w-2.5 h-2.5" />
                                  <span className="text-[9px] font-bold">{step.transit.time}</span>
                                </div>
                              </div>
                              {step.transit.halts && step.transit.halts.length > 0 && (
                                <div className="flex items-start gap-2 mt-1.5 pt-1.5 border-t border-zinc-100 dark:border-zinc-800">
                                  <MapIcon className="w-2.5 h-2.5 text-zinc-400 mt-0.5" />
                                  <div className="flex flex-wrap gap-1">
                                    <span className="text-[7px] font-black uppercase text-zinc-400 mt-0.5">Halts:</span>
                                    {step.transit.halts.map((h, hi) => (
                                      <span key={hi} className="text-[8px] font-bold bg-zinc-200 dark:bg-zinc-700 px-1.5 py-0.5 rounded-md">{h}</span>
                                    ))}
                                  </div>
                                </div>
                              )}
                           </div>
                        )}
                        <p className="text-xs font-bold text-zinc-500 leading-relaxed italic opacity-80">{step.details}</p>

                        {(step.restaurants || step.shopping) && (
                           <div className="grid grid-cols-2 gap-2 mt-3">
                              {step.restaurants && (
                                <div className="p-2 bg-zinc-50 dark:bg-zinc-800 rounded-xl border border-zinc-100 dark:border-zinc-700">
                                   <div className="flex items-center gap-1.5 mb-1.5">
                                      <UtensilsCrossed className="w-2.5 h-2.5 text-orange-500" />
                                      <span className="text-[7px] font-black uppercase text-zinc-400 tracking-widest">Top Dining</span>
                                   </div>
                                   <div className="flex flex-col gap-1">
                                      {step.restaurants.map((r, ri) => (
                                        <span key={ri} className="text-[9px] font-bold truncate">{r}</span>
                                      ))}
                                   </div>
                                </div>
                              )}
                              {step.shopping && (
                                <div className="p-2 bg-zinc-50 dark:bg-zinc-800 rounded-xl border border-zinc-100 dark:border-zinc-700">
                                   <div className="flex items-center gap-1.5 mb-1.5">
                                      <ShoppingBag className="w-2.5 h-2.5 text-purple-500" />
                                      <span className="text-[7px] font-black uppercase text-zinc-400 tracking-widest">Shopping</span>
                                   </div>
                                   <div className="flex flex-col gap-1">
                                      {step.shopping.map((s, si) => (
                                        <span key={si} className="text-[9px] font-bold truncate">{s}</span>
                                      ))}
                                   </div>
                                </div>
                              )}
                           </div>
                         )}
                        {step.hotel && (
                           <div className="mt-3 p-3 bg-stage2/5 dark:bg-stage2/10 rounded-xl border border-stage2/10 flex items-start gap-3">
                              <div className="p-2 bg-white dark:bg-zinc-800 rounded-lg shadow-sm">
                                <Palmtree className="w-4 h-4 text-stage2" />
                              </div>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-[8px] font-black uppercase text-stage2 tracking-widest">Confirmed Stay</span>
                                  <span className="text-[8px] font-bold text-zinc-400">• {step.hotel.nights} Nights</span>
                                </div>
                                <h5 className="text-xs font-black">{step.hotel.name}</h5>
                                <p className="text-[9px] font-bold text-stage2 uppercase tracking-tight">{step.hotel.roomType}</p>
                                <div className="flex items-center gap-4 text-[9px] font-bold text-zinc-500">
                                   <span>In: {step.hotel.checkIn}</span>
                                   <ArrowRightLeft className="w-2.5 h-2.5 opacity-30" />
                                   <span>Out: {step.hotel.checkOut}</span>
                                </div>
                              </div>
                           </div>
                         )}
                        <div className="flex items-center gap-2 pt-1">
                           <div className="px-2 py-0.5 bg-zinc-50 dark:bg-zinc-800 rounded-md text-[7px] font-black uppercase text-zinc-400">Est. Day Expense: ₹{Math.round(step.expense).toLocaleString()}</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
               </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-zinc-900 text-white p-6 rounded-[2rem] shadow-xl space-y-8 sticky top-6 overflow-hidden">
               <div className="absolute top-0 right-0 w-20 h-20 bg-stage3/5 rounded-full blur-xl" />
               <div className="space-y-4 relative">
                  <div className="flex items-center gap-2 text-stage3">
                    <Receipt className="w-5 h-5" />
                    <h4 className="text-lg font-black italic">Booking</h4>
                  </div>
                  <div className="space-y-2.5 pt-4 border-t border-white/5">
                    <SummaryItem label="Travelers" value={totalTravs.toString()} />
                    <SummaryItem label="Travel (Round Trip)" value={`₹${totalExpenses.travel.toLocaleString()}`} />
                    <SummaryItem label="Stay Est." value={`₹${totalExpenses.stay.toLocaleString()}`} />
                    <SummaryItem label="Food & Local" value={`₹${(totalExpenses.food).toLocaleString()}`} />
                    <SummaryItem label="Preferences" value={diet} />
                    <SummaryItem label="Budget" value={budget} />
                  </div>
               </div>
               <div className="space-y-2 pt-6 border-t border-white/5 text-right">
                  <span className="text-[8px] opacity-40 font-black uppercase tracking-widest">Est. Total Package</span>
                  <p className="text-3xl font-black text-stage3 leading-none">{totalPrice}*</p>
                  <p className="text-[6px] opacity-30 font-bold uppercase tracking-widest">*Real-time dynamic pricing</p>
               </div>
               <div className="grid grid-cols-2 gap-2">
                  <button onClick={generatePDF} className="flex-1 bg-white/5 hover:bg-white/10 py-3 rounded-xl flex flex-col items-center gap-2 transition-all border border-white/5">
                    <Download className="w-4 h-4 text-stage3" />
                    <span className="text-[8px] font-black uppercase tracking-widest">Extract</span>
                  </button>
                  <button onClick={handleShare} className="flex-1 bg-white/5 hover:bg-white/10 py-3 rounded-xl flex flex-col items-center gap-2 transition-all border border-white/5">
                    <Share2 className="w-4 h-4 text-stage3" />
                    <span className="text-[8px] font-black uppercase tracking-widest">Forward</span>
                  </button>
               </div>
               <button className="w-full bg-stage3 text-black py-4 rounded-2xl text-lg font-black shadow-lg shadow-stage3/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-2">
                  Confirm Trip <ChevronRight className="w-5 h-5" />
               </button>
            </div>
            <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800 flex items-center justify-between group cursor-pointer shadow-sm">
               <div className="flex items-center gap-3">
                 <div className="p-2 bg-blue-50 dark:bg-blue-900/10 rounded-lg">
                   <ShieldCheck className="text-blue-500 w-4 h-4" />
                 </div>
                 <div>
                   <p className="font-black text-xs">Protection</p>
                   <p className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest">Coverage Active</p>
                 </div>
               </div>
               <ChevronRight className="text-zinc-200 w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between items-center text-xs">
      <span className="opacity-40 font-bold uppercase text-[8px] tracking-widest">{label}</span>
      <span className="font-black uppercase tracking-widest text-[9px]">{value}</span>
    </div>
  );
}

export default function Stage3Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-950 flex items-center justify-center"><Loader2 className="animate-spin text-stage1 w-10 h-10" /></div>}>
      <Stage3Content />
    </Suspense>
  );
}
