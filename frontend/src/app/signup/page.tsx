'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { 
  Mail, 
  Phone, 
  ArrowRight, 
  ChevronLeft, 
  ShieldCheck, 
  Fingerprint, 
  Smartphone,
  CheckCircle2,
  Lock,
  Loader2,
  Globe
} from 'lucide-react';

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState<'method' | 'otp'>('method');
  const [method, setMethod] = useState<'email' | 'phone'>('email');
  const [inputValue, setInputValue] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [showDemoOtp, setShowDemoOtp] = useState(false);

  const generateRandomOtp = () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    return code;
  };

  const handleSendOtp = () => {
    if (!inputValue) return;
    setLoading(true);
    setTimeout(() => {
      const code = generateRandomOtp();
      setLoading(false);
      setStep('otp');
      setShowDemoOtp(true);
      // In a real app, this would be sent via SMS/Email
      console.log("DEMO OTP:", code);
    }, 1500);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerify = () => {
    const enteredOtp = otp.join('');
    if (enteredOtp === generatedOtp) {
      setLoading(true);
      setTimeout(() => {
        router.push('/stage1');
      }, 1000);
    } else {
      alert("Invalid OTP! For demo, use: " + generatedOtp);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -right-[10%] w-[40rem] h-[40rem] bg-stage1/5 rounded-full blur-[120px]" />
        <div className="absolute -bottom-[10%] -left-[10%] w-[30rem] h-[30rem] bg-blue-500/5 rounded-full blur-[100px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] shadow-2xl border border-zinc-100 dark:border-zinc-800 p-8 md:p-10 space-y-8">
          
          <header className="text-center space-y-2">
            <motion.div 
              initial={{ scale: 0 }} 
              animate={{ scale: 1 }} 
              className="w-16 h-16 bg-stage1 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-stage1/20 mb-4"
            >
              <Globe className="text-white w-8 h-8" />
            </motion.div>
            <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white uppercase transition-all">
              {step === 'method' ? 'Join Yatra AI' : 'Verification'}
            </h1>
            <p className="text-zinc-500 font-bold text-xs uppercase tracking-[0.2em] opacity-60">
              {step === 'method' ? 'Step 01: Identification' : 'Step 02: OTP Auth'}
            </p>
          </header>

          <AnimatePresence mode="wait">
            {step === 'method' ? (
              <motion.div 
                key="method"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                {/* Social Login Buttons */}
                <div className="grid grid-cols-3 gap-3">
                  <SocialButton icon="/google.svg" label="Google" />
                  <SocialButton icon="/apple.svg" label="Apple" />
                  <SocialButton icon="/fb.svg" label="Meta" />
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center"><span className="w-full border-t dark:border-zinc-800" /></div>
                  <div className="relative flex justify-center text-[10px] uppercase font-black tracking-widest"><span className="bg-white dark:bg-zinc-900 px-4 text-zinc-400">or use traditional</span></div>
                </div>

                <div className="space-y-4">
                  <div className="flex bg-zinc-50 dark:bg-zinc-800 p-1.5 rounded-2xl border border-zinc-100 dark:border-zinc-700">
                    <button 
                      onClick={() => setMethod('email')}
                      className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${method === 'email' ? 'bg-white dark:bg-zinc-700 text-stage1 shadow-sm' : 'text-zinc-400'}`}
                    >
                      Email
                    </button>
                    <button 
                      onClick={() => setMethod('phone')}
                      className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${method === 'phone' ? 'bg-white dark:bg-zinc-700 text-stage1 shadow-sm' : 'text-zinc-400'}`}
                    >
                      Phone
                    </button>
                  </div>

                  <div className="relative group">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-stage1 transition-colors">
                      {method === 'email' ? <Mail className="w-5 h-5" /> : <Phone className="w-5 h-5" />}
                    </div>
                    <input 
                      type={method === 'email' ? 'email' : 'tel'} 
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder={method === 'email' ? 'your@email.com' : '+91 98765 43210'}
                      className="w-full bg-zinc-50 dark:bg-zinc-800 py-5 pl-14 pr-6 rounded-[1.5rem] font-bold text-sm border-2 border-transparent focus:border-stage1 transition-all focus:bg-white dark:focus:bg-zinc-900 shadow-inner"
                    />
                  </div>

                  <button 
                    disabled={!inputValue || loading}
                    onClick={handleSendOtp}
                    className="w-full bg-stage1 text-white py-5 rounded-[1.5rem] text-lg font-black shadow-xl shadow-stage1/30 flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100"
                  >
                    {loading ? <Loader2 className="animate-spin" /> : <>Continue <ArrowRight className="w-5 h-5" /></>}
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="otp"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="text-center space-y-2">
                  <p className="text-zinc-500 font-bold text-xs uppercase tracking-wider">Verification code sent to</p>
                  <p className="font-black text-stage1">{inputValue}</p>
                </div>

                <div className="flex justify-between gap-2">
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      id={`otp-${idx}`}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      className="w-full aspect-square bg-zinc-50 dark:bg-zinc-800 text-center text-xl font-black rounded-2xl border-2 border-transparent focus:border-stage1 focus:bg-white dark:focus:bg-zinc-900 transition-all"
                    />
                  ))}
                </div>

                <button 
                  onClick={handleVerify}
                  disabled={otp.some(d => !d) || loading}
                  className="w-full bg-stage1 text-white py-5 rounded-[1.5rem] text-lg font-black shadow-xl shadow-stage1/30 flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  {loading ? <Loader2 className="animate-spin" /> : <>Verify & Secure <ShieldCheck className="w-5 h-5" /></>}
                </button>

                <div className="text-center">
                  <button 
                    onClick={() => setStep('method')}
                    className="text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-stage1 flex items-center justify-center gap-2 mx-auto"
                  >
                    <ChevronLeft className="w-3 h-3" /> Change Credentials
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Demo OTP Notification */}
        <AnimatePresence>
          {showDemoOtp && (
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="mt-6 bg-zinc-900 text-white p-4 rounded-2xl border border-white/10 flex items-center justify-between shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="bg-stage1 p-1.5 rounded-lg"><Smartphone className="w-4 h-4 text-white" /></div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-wider text-zinc-500">Demo SMS Notification</p>
                  <p className="font-bold text-sm">Your Yatra AI OTP: <span className="text-stage1 font-black">{generatedOtp}</span></p>
                </div>
              </div>
              <button onClick={() => setShowDemoOtp(false)} className="p-1 hover:bg-white/10 rounded-lg"><CheckCircle2 className="w-4 h-4 text-stage1" /></button>
            </motion.div>
          )}
        </AnimatePresence>

        <footer className="mt-8 flex items-center justify-center gap-6 opacity-30">
          <div className="flex items-center gap-2"><Lock className="w-3 h-3" /><span className="text-[8px] font-black uppercase tracking-widest">SSL Encrypted</span></div>
          <div className="flex items-center gap-2"><Fingerprint className="w-3 h-3" /><span className="text-[8px] font-black uppercase tracking-widest">Secure Handshake</span></div>
        </footer>
      </motion.div>
    </div>
  );
}

function SocialButton({ icon, label }: { icon: string, label: string }) {
  // Simulating brand logos with text for the demo
  const icons: any = {
    Google: <div className="text-red-500 font-black">G</div>,
    Apple: <div className="text-black dark:text-white font-black">A</div>,
    Meta: <div className="text-blue-600 font-black">M</div>
  };

  return (
    <button className="flex flex-col items-center justify-center p-4 bg-white dark:bg-zinc-800 rounded-2xl border border-zinc-100 dark:border-zinc-700 hover:border-stage1 hover:shadow-lg transition-all group scale-100 hover:scale-105 active:scale-95">
      <div className="w-8 h-8 rounded-full bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center mb-1 group-hover:bg-stage1/10 transition-colors">
        {icons[label]}
      </div>
      <span className="text-[8px] font-black uppercase tracking-widest text-zinc-400 group-hover:text-stage1">{label}</span>
    </button>
  );
}
