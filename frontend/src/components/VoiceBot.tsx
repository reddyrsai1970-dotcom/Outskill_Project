'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Mic, MicOff, Volume2, VolumeX, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface VoiceBotProps {
  onInput: (text: string) => void;
  isProcessing?: boolean;
}

export default function VoiceBot({ onInput, isProcessing }: VoiceBotProps) {
  const { t, i18n } = useTranslation();
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState('');

  // Speech Recognition Setup
  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const instance = new SpeechRecognition();
        instance.continuous = false;
        instance.interimResults = true;
        instance.lang = i18n.language;

        instance.onresult = (event: any) => {
          const current = event.resultIndex;
          const transcriptValue = event.results[current][0].transcript;
          setTranscript(transcriptValue);
        };

        instance.onend = () => {
          setIsListening(false);
          if (transcript) {
            onInput(transcript);
            setTranscript('');
          }
        };

        instance.onerror = (event: any) => {
          console.error('Speech recognition error', event.error);
          setError(event.error);
          setIsListening(false);
        };

        setRecognition(instance);
      } else {
        setError('Speech recognition not supported in this browser.');
      }
    }
  }, [i18n.language, onInput]);

  const toggleListening = () => {
    if (isListening) {
      recognition?.stop();
    } else {
      setError('');
      setTranscript('');
      recognition?.start();
      setIsListening(true);
    }
  };

  const speak = useCallback((text: string) => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = i18n.language;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  }, [i18n.language]);

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-white dark:bg-zinc-900 rounded-3xl shadow-xl border border-stage1/20 transition-all">
      <div className="relative">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleListening}
          className={`w-20 h-20 rounded-full flex items-center justify-center transition-colors ${
            isListening ? 'bg-red-500 shadow-lg shadow-red-200' : 'bg-stage1 shadow-lg shadow-stage1/20'
          }`}
        >
          {isListening ? <MicOff className="text-white w-8 h-8" /> : <Mic className="text-white w-8 h-8" />}
          
          {isListening && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.5, opacity: 0 }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="absolute inset-0 bg-red-400 rounded-full -z-10"
            />
          )}
        </motion.button>
      </div>

      <div className="text-center">
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          {isListening ? t('stage1.listening', 'Listening...') : t('stage1.voice_hint')}
        </p>
        <AnimatePresence>
          {transcript && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-2 text-lg font-semibold text-stage1 italic"
            >
              "{transcript}"
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {error && (
        <p className="text-xs text-red-500 font-medium">{error}</p>
      )}

      <div className="flex gap-2">
        <button
          onClick={() => speak(t('stage1.welcome'))}
          className="p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          title="Bot Voice"
        >
          {isSpeaking ? <Volume2 className="text-stage1 w-5 h-5" /> : <VolumeX className="text-zinc-400 w-5 h-5" />}
        </button>
        <button className="p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors" title="Chat Mode">
          <MessageSquare className="text-zinc-400 w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
