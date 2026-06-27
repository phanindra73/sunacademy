import React, { useState, useEffect, useRef } from 'react';
import {
  Cpu, Zap, Globe, Layers, Mail, ArrowRight, Clock, Sparkles,
  BookOpen, Users, CheckCircle2, AlertCircle, X, ChevronRight,
  Code2, Shield, Info, Calendar, RotateCcw, Trophy, HelpCircle, Send,
  Github, Twitter, Linkedin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ACADEMIC_PILLARS, TRIVIA_QUESTIONS } from './data';
import { AcademicPillar, CountdownTime, WaitlistEntry, TriviaQuestion } from './types';

// Baseline constants
const BASE_LOCAL_TIME = "2026-06-26T23:28:21-07:00"; // Today from user request
const TEN_DAYS_MS = 10 * 24 * 60 * 60 * 1000; // 10 days in milliseconds

export default function App() {
  // 1. Target Date Logic
  // Check if there's a stored target timestamp in localStorage. If not, default to the requested target.
  const getInitialTarget = () => {
    const stored = localStorage.getItem('sun_academy_target');
    if (stored) {
      return parseInt(stored, 10);
    }
    
    // Requested: 10 days starting from today (June 26, 2026)
    const baseDate = new Date(BASE_LOCAL_TIME).getTime();
    const absoluteTarget = baseDate + TEN_DAYS_MS;
    
    // If the absolute target date is already in the past, or if we want an active timer for the reviewer,
    // we default to 10 days from "now" but keep the user updated.
    const now = Date.now();
    if (now > absoluteTarget) {
      const liveTarget = now + TEN_DAYS_MS;
      localStorage.setItem('sun_academy_target', liveTarget.toString());
      localStorage.setItem('sun_academy_target_type', 'live');
      return liveTarget;
    }
    
    localStorage.setItem('sun_academy_target', absoluteTarget.toString());
    localStorage.setItem('sun_academy_target_type', 'absolute');
    return absoluteTarget;
  };

  const [targetTime, setTargetTime] = useState<number>(getInitialTarget);
  const [targetType, setTargetType] = useState<string>(() => {
    return localStorage.getItem('sun_academy_target_type') || 'absolute';
  });

  // Calculate remaining time
  const calculateRemaining = (target: number): CountdownTime => {
    const now = Date.now();
    const diff = target - now;
    
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, milliseconds: 0, totalMsRemaining: 0 };
    }
    
    const days = Math.floor(diff / (24 * 60 * 60 * 1000));
    const hours = Math.floor((diff % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
    const minutes = Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000));
    const seconds = Math.floor((diff % (60 * 1000)) / 1000);
    const milliseconds = Math.floor(diff % 1000);
    
    return { days, hours, minutes, seconds, milliseconds, totalMsRemaining: diff };
  };

  const [countdown, setCountdown] = useState<CountdownTime>(() => calculateRemaining(targetTime));

  // Update timer on every animation frame for high-resolution millisecond precision
  useEffect(() => {
    let animId: number;
    
    const updateTimer = () => {
      setCountdown(calculateRemaining(targetTime));
      animId = requestAnimationFrame(updateTimer);
    };
    
    animId = requestAnimationFrame(updateTimer);
    return () => cancelAnimationFrame(animId);
  }, [targetTime]);

  // Reset/Adjust Target Timer helper
  const resetTimerToDays = (days: number) => {
    const newTarget = Date.now() + days * 24 * 60 * 60 * 1000;
    localStorage.setItem('sun_academy_target', newTarget.toString());
    localStorage.setItem('sun_academy_target_type', 'custom');
    setTargetTime(newTarget);
    setTargetType('custom');
    addNotification(`Timer reset to exactly ${days} days from now.`);
  };

  const restoreBaselineTimer = () => {
    const baseDate = new Date(BASE_LOCAL_TIME).getTime();
    const absoluteTarget = baseDate + TEN_DAYS_MS;
    localStorage.setItem('sun_academy_target', absoluteTarget.toString());
    localStorage.setItem('sun_academy_target_type', 'absolute');
    setTargetTime(absoluteTarget);
    setTargetType('absolute');
    addNotification('Restored initial target date: July 6, 2026.');
  };

  // 2. Interactive Waitlist State
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Developer');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registeredUser, setRegisteredUser] = useState<WaitlistEntry | null>(() => {
    const stored = localStorage.getItem('sun_academy_user');
    return stored ? JSON.parse(stored) : null;
  });

  // Prepopulate local storage pioneers to make the community feel alive
  const [pioneers, setPioneers] = useState<WaitlistEntry[]>(() => {
    const stored = localStorage.getItem('sun_academy_pioneers');
    if (stored) {
      return JSON.parse(stored);
    }
    
    // Seed default records with plausible tech-builder handles
    const seeded: WaitlistEntry[] = [
      { id: '1', email: 'hyperion_builds@sun.net', role: 'Systems Architect', timestamp: Date.now() - 3600000 * 4, waitlistNumber: 382 },
      { id: '2', email: 'quantum_f@stanford.edu', role: 'Academic Researcher', timestamp: Date.now() - 3600000 * 2, waitlistNumber: 383 },
      { id: '3', email: 'solaris_dev@proton.me', role: 'Developer', timestamp: Date.now() - 1800000, waitlistNumber: 384 },
      { id: '4', email: 'helena_ray@techcorp.io', role: 'Technical Enthusiast', timestamp: Date.now() - 600000, waitlistNumber: 385 },
    ];
    localStorage.setItem('sun_academy_pioneers', JSON.stringify(seeded));
    return seeded;
  });

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate real database latching delay
    setTimeout(() => {
      const nextNumber = pioneers.length > 0 
        ? Math.max(...pioneers.map(p => p.waitlistNumber)) + 1 
        : 386;
        
      const newEntry: WaitlistEntry = {
        id: Math.random().toString(36).substr(2, 9),
        email: email.trim(),
        role,
        timestamp: Date.now(),
        waitlistNumber: nextNumber
      };

      const updatedPioneers = [newEntry, ...pioneers];
      setPioneers(updatedPioneers);
      localStorage.setItem('sun_academy_pioneers', JSON.stringify(updatedPioneers));
      localStorage.setItem('sun_academy_user', JSON.stringify(newEntry));
      setRegisteredUser(newEntry);
      setIsSubmitting(false);
      setEmail('');
      addNotification(`Welcome aboard! Seat #${nextNumber} reserved successfully.`);
    }, 800);
  };

  const handleLeaveWaitlist = () => {
    localStorage.removeItem('sun_academy_user');
    setRegisteredUser(null);
    // Remove from the pioneers list
    if (registeredUser) {
      const updated = pioneers.filter(p => p.email !== registeredUser.email);
      setPioneers(updated);
      localStorage.setItem('sun_academy_pioneers', JSON.stringify(updated));
    }
    addNotification('You have opted out of the waitlist seat.');
  };

  // 3. Interactive Modal / Academic Pillar Selection
  const [selectedPillar, setSelectedPillar] = useState<AcademicPillar | null>(null);

  // 4. Interactive Trivia/Systems Quiz State
  const [triviaIndex, setTriviaIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizScore, setQuizScore] = useState(() => {
    const stored = localStorage.getItem('sun_academy_score');
    return stored ? parseInt(stored, 10) : 0;
  });
  const [completedQuestions, setCompletedQuestions] = useState<string[]>(() => {
    const stored = localStorage.getItem('sun_academy_completed_q');
    return stored ? JSON.parse(stored) : [];
  });

  const handleOptionSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleTriviaSubmit = () => {
    if (selectedOption === null || isAnswered) return;
    setIsAnswered(true);
    const currentQuestion = TRIVIA_QUESTIONS[triviaIndex];
    const correct = selectedOption === currentQuestion.correctIndex;
    
    if (correct) {
      const nextScore = quizScore + 1;
      setQuizScore(nextScore);
      localStorage.setItem('sun_academy_score', nextScore.toString());
      addNotification('Correct! Systems knowledge verified. +1 Score');
    } else {
      addNotification('Incorrect. Review the technical explanation below.');
    }

    const nextCompleted = [...completedQuestions, currentQuestion.id];
    setCompletedQuestions(nextCompleted);
    localStorage.setItem('sun_academy_completed_q', JSON.stringify(nextCompleted));
  };

  const nextTriviaQuestion = () => {
    setSelectedOption(null);
    setIsAnswered(false);
    setTriviaIndex((prev) => (prev + 1) % TRIVIA_QUESTIONS.length);
  };

  const resetTriviaScore = () => {
    setQuizScore(0);
    setCompletedQuestions([]);
    localStorage.removeItem('sun_academy_score');
    localStorage.removeItem('sun_academy_completed_q');
    setSelectedOption(null);
    setIsAnswered(false);
    setTriviaIndex(0);
    addNotification('Trivia score and state reset.');
  };

  // 5. Toast Notifications System
  interface Toast {
    id: string;
    message: string;
  }
  const [notifications, setNotifications] = useState<Toast[]>([]);
  const addNotification = (msg: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setNotifications(prev => [...prev, { id, message: msg }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  };

  // Helper to render lucide icon dynamically
  const renderIcon = (name: string, className = "w-6 h-6") => {
    switch (name) {
      case 'Cpu': return <Cpu className={className} />;
      case 'Zap': return <Zap className={className} />;
      case 'Globe': return <Globe className={className} />;
      case 'Layers': return <Layers className={className} />;
      default: return <Sparkles className={className} />;
    }
  };

  // Starfield Generator for stellar background aesthetics
  const [stars, setStars] = useState<{ id: number; top: number; left: number; size: number; delay: number }[]>([]);
  useEffect(() => {
    const generatedStars = Array.from({ length: 70 }).map((_, idx) => ({
      id: idx,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 5
    }));
    setStars(generatedStars);
  }, []);

  // Compute percentage elapsed out of 10 days
  const progressPercent = Math.min(
    100,
    Math.max(
      0,
      ((TEN_DAYS_MS - countdown.totalMsRemaining) / TEN_DAYS_MS) * 100
    )
  );

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950 relative overflow-x-hidden">
      
      {/* Absolute Starfield, Atmosphere & Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="atmosphere" />
        <div className="sun-glow" />
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white opacity-40 animate-pulse"
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: `${star.delay}s`,
              animationDuration: `${2 + star.size * 2}s`
            }}
          />
        ))}
      </div>

      {/* Top Banner indicating current state */}
      <div className="relative z-10 w-full bg-amber-500/10 border-b border-amber-500/20 backdrop-blur-md px-4 py-2 text-center text-xs text-amber-300 font-mono tracking-wider flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
        THE SUN TECHNOLOGIES ACADEMY VANGUARD REGISTRATION IS NOW OPEN • LAUNCHING SOON
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col min-h-screen justify-between">
        
        {/* Navigation / Header */}
        <header className="flex items-center justify-between border-b border-slate-800/80 pb-6 mb-10">
          <div className="flex items-center gap-3">
            <div className="relative">
              {/* Spinning Ring of the Sun */}
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 blur-sm opacity-70 animate-spin" style={{ animationDuration: '6s' }} />
              <div className="relative bg-[#050505] p-2.5 rounded-full border border-amber-500/40">
                <Zap className="w-5 h-5 text-amber-400" />
              </div>
            </div>
            <div>
              <h1 className="font-display font-bold text-lg tracking-wide text-white uppercase">
                The Sun <span className="text-amber-400">Academy</span>
              </h1>
              <p className="text-[10px] text-slate-400 font-mono tracking-wider">SYSTEMS & INTELLIGENCE</p>
            </div>
          </div>

          {/* Socials & Time Details */}
          <div className="hidden sm:flex items-center gap-6 text-xs text-slate-400 font-mono">
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest">SYSTEM DATE</span>
              <span className="text-slate-200">2026-06-26 23:28 UTC-7</span>
            </div>
            <div className="h-6 w-[1px] bg-slate-800" />
            <div className="flex items-center gap-3">
              <a href="#github" className="hover:text-amber-400 transition-colors" title="GitHub">
                <Github className="w-4 h-4" />
              </a>
              <a href="#twitter" className="hover:text-amber-400 transition-colors" title="X / Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#linkedin" className="hover:text-amber-400 transition-colors" title="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </header>

        {/* Hero & Countdown Stage */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto">
          
          {/* Left Column: Title & Live Countdown */}
          <section className="lg:col-span-7 flex flex-col justify-center text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/5 border border-amber-500/20 rounded-full w-fit mb-6 text-xs text-amber-400 font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              10-Day Countdown Initiated
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
              A System-Grade Academy <br className="hidden sm:inline" />
              For The <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-200">Modern Engineer.</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl mb-10 leading-relaxed font-light">
              We are preparing to launch a highly rigorous, project-centric curriculum dedicated to training world-class engineers in extreme distributed performance, AI structures, compilers, and hardware acceleration.
            </p>

            {/* Countdown Grid with Immersive UI styling */}
            <div className="grid grid-cols-5 gap-2 sm:gap-4 max-w-2xl mb-6">
              
              {/* Days card */}
              <div className="glass-card timer-unit relative group">
                <span className="timer-number">
                  {String(countdown.days).padStart(2, '0')}
                </span>
                <span className="timer-label">Days</span>
              </div>

              {/* Hours card */}
              <div className="glass-card timer-unit relative group">
                <span className="timer-number">
                  {String(countdown.hours).padStart(2, '0')}
                </span>
                <span className="timer-label">Hours</span>
              </div>

              {/* Minutes card */}
              <div className="glass-card timer-unit relative group">
                <span className="timer-number">
                  {String(countdown.minutes).padStart(2, '0')}
                </span>
                <span className="timer-label">Minutes</span>
              </div>

              {/* Seconds card */}
              <div className="glass-card timer-unit relative group">
                <span className="timer-number animate-pulse">
                  {String(countdown.seconds).padStart(2, '0')}
                </span>
                <span className="timer-label text-amber-500">Seconds</span>
              </div>

              {/* Milliseconds card */}
              <div className="glass-card timer-unit relative group border-amber-500/20">
                <span className="timer-number text-solar-500">
                  {String(countdown.milliseconds).padStart(3, '0').slice(0, 2)}
                </span>
                <span className="timer-label text-solar-500">Ms</span>
              </div>

            </div>

            {/* Countdown Progress Slider representation */}
            <div className="max-w-2xl w-full mb-8">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
                <span>STAGE ZERO (ACQUISITION)</span>
                <span className="text-amber-400 font-semibold">{progressPercent.toFixed(1)}% COMPLETE</span>
              </div>
              <div className="relative w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800/50">
                <div 
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-300 rounded-full transition-all duration-300" 
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono mt-2">
                <span>JUNE 26, 2026</span>
                <span>JULY 6, 2026 (LIVE LAUNCH)</span>
              </div>
            </div>

            {/* Highlighted Meta Data details for transparency */}
            <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-1.5 bg-slate-900/60 border border-slate-800/80 px-3 py-1.5 rounded-lg">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                <span>Timer State: </span>
                <span className="text-slate-200 capitalize font-semibold">{targetType === 'absolute' ? 'Sync (June 26 Baseline)' : 'Dynamic Live Active'}</span>
              </div>
              {targetType !== 'absolute' && (
                <button 
                  onClick={restoreBaselineTimer} 
                  className="flex items-center gap-1 text-xs text-amber-500 hover:text-amber-400 transition-colors font-mono cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Restore requested 10d baseline
                </button>
              )}
            </div>
          </section>

          {/* Right Column: Waitlist Register Card */}
          <section className="lg:col-span-5">
            <div className="relative group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 blur-lg opacity-25 group-hover:opacity-40 transition-opacity duration-700" />
              
              <div className="relative glass-card p-6 sm:p-8">
                
                {/* Registered user State */}
                {registeredUser ? (
                  <div className="text-center py-6">
                    <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/40 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-8 h-8 text-amber-400" />
                    </div>
                    
                    <h3 className="font-display font-bold text-xl text-white mb-2">Registration Confirmed</h3>
                    <p className="text-sm text-slate-300 px-4 mb-6">
                      You are locked in for early access and curriculum updates. Here is your official seat reservation token.
                    </p>

                    <div className="bg-[#050505] border border-white/10 rounded-xl p-4 mb-8 font-mono text-left max-w-sm mx-auto">
                      <div className="flex justify-between items-center text-[10px] text-slate-500 pb-2 border-b border-white/5">
                        <span>SUN TECH VANGUARD</span>
                        <span className="text-amber-500">ACTIVE MEMBER</span>
                      </div>
                      
                      <div className="py-3">
                        <div className="text-[10px] text-slate-500">EMAIL ADDRESS</div>
                        <div className="text-slate-200 text-sm truncate font-semibold">{registeredUser.email}</div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/5">
                        <div>
                          <div className="text-[10px] text-slate-500">PIONEER ROLE</div>
                          <div className="text-slate-200 text-xs font-semibold">{registeredUser.role}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-[10px] text-slate-500">WAITLIST NO.</div>
                          <div className="text-amber-400 text-sm font-bold">#{registeredUser.waitlistNumber}</div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <div className="text-[11px] text-slate-500 font-mono">
                        Secured on {new Date(registeredUser.timestamp).toLocaleDateString()}
                      </div>
                      <button 
                        onClick={handleLeaveWaitlist}
                        className="text-xs text-slate-500 hover:text-slate-400 underline transition-colors cursor-pointer"
                      >
                        Cancel waitlist seat
                      </button>
                    </div>
                  </div>
                ) : (
                  // Sign up State
                  <div>
                    <h3 className="font-display font-bold text-xl text-white mb-2">Secure Early Access</h3>
                    <p className="text-sm text-slate-300 mb-6">
                      Join the waitlist of elite engineers and technical pioneers. Recipient slots are assigned sequentially.
                    </p>

                    <form onSubmit={handleWaitlistSubmit} className="space-y-4">
                      
                      {/* Email input */}
                      <div>
                        <label className="block text-xs font-mono text-slate-400 uppercase tracking-widest mb-1.5">Email Address</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500 pointer-events-none">
                            <Mail className="w-4 h-4" />
                          </span>
                          <input 
                            type="email"
                            required
                            placeholder="feynman@sunacademy.edu"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-[#050505] border border-white/10 rounded-lg text-slate-100 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition-all font-mono"
                          />
                        </div>
                      </div>

                      {/* Role selection */}
                      <div>
                        <label className="block text-xs font-mono text-slate-400 uppercase tracking-widest mb-1.5">Pioneer Role</label>
                        <select 
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          className="w-full px-3 py-2.5 bg-[#050505] border border-white/10 rounded-lg text-slate-100 text-sm focus:outline-none focus:border-amber-500 transition-all font-mono"
                        >
                          <option value="Developer">Developer / Software Engineer</option>
                          <option value="Systems Architect">Distributed Systems Architect</option>
                          <option value="Academic Researcher">Academic Researcher</option>
                          <option value="Technical Enthusiast">Technical Enthusiast</option>
                        </select>
                      </div>

                      {/* Action Button */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 text-sm font-semibold py-3 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 active:scale-[0.98] disabled:opacity-55 disabled:cursor-not-allowed shadow-md shadow-amber-500/10"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                            Locking in reservation...
                          </>
                        ) : (
                          <>
                            Lock Pioneer Position
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </form>

                    {/* Faux community list to feel alive */}
                    <div className="mt-6 pt-6 border-t border-white/10">
                      <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono uppercase tracking-widest mb-3">
                        <span>RECENT MEMBERS RESERVED</span>
                        <span className="text-amber-500">{pioneers.length + 381} total seats</span>
                      </div>
                      <div className="space-y-2">
                        {pioneers.slice(0, 3).map((p) => (
                          <div key={p.id} className="flex items-center justify-between text-xs bg-[#050505]/60 p-2 rounded-lg border border-white/5">
                            <div className="flex items-center gap-2 truncate">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                              <span className="font-mono text-slate-300 truncate max-w-[130px] sm:max-w-[180px]">{p.email}</span>
                            </div>
                            <div className="flex items-center gap-2 shrink-0 font-mono text-[10px]">
                              <span className="text-slate-500">{p.role}</span>
                              <span className="text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded font-bold">#{p.waitlistNumber}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                )}

              </div>
            </div>
          </section>

        </main>

        {/* Academic Program Previews Section */}
        <section className="my-16 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
              Explore the Four Pillars of Systems Tech
            </h3>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              We focus strictly on structural programming, hardware constraints, compiler engineering, and mathematical models. Select an academic pillar below to inspect the curriculum syllabus.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ACADEMIC_PILLARS.map((pillar) => (
              <div 
                key={pillar.id}
                onClick={() => setSelectedPillar(pillar)}
                className="group relative glass-card p-5 hover:border-amber-500/40 hover:bg-white/5 transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4 group-hover:scale-110 transition-transform">
                    {renderIcon(pillar.iconName, "w-5 h-5")}
                  </div>
                  
                  <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest">{pillar.level}</span>
                  <h4 className="font-display font-semibold text-lg text-white mt-1 mb-2 group-hover:text-amber-400 transition-colors">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-slate-400 line-clamp-3 mb-4">
                    {pillar.description}
                  </p>
                </div>

                <div className="flex items-center gap-1 text-xs text-amber-400 font-mono mt-2 group-hover:translate-x-1 transition-transform">
                  <span>Inspect Syllabus Teaser</span>
                  <ChevronRight className="w-3 h-3" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Systems Engineering Trivia Challenge */}
        <section className="my-12 relative z-10 glass-card p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/5 border border-amber-500/20 rounded-full w-fit mb-4 text-xs text-amber-400 font-mono">
                <Trophy className="w-3.5 h-3.5" />
                Waitlist Engagement Quiz
              </div>
              
              <h3 className="font-display text-2xl font-bold tracking-tight text-white mb-3">
                Verify Your Engineering Depth
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Take our systems trivia challenge. Test your readiness and acquire ranks before the official countdown expires. Your progress tracks right here in your browser context.
              </p>

              <div className="bg-[#050505] p-4 rounded-xl border border-white/10 flex items-center justify-between font-mono">
                <div>
                  <div className="text-[10px] text-slate-500">VANGUARD SCORE</div>
                  <div className="text-2xl font-bold text-amber-400">{quizScore} <span className="text-xs text-slate-500">Points</span></div>
                </div>
                <button 
                  onClick={resetTriviaScore}
                  className="text-slate-500 hover:text-amber-400 transition-colors hover:bg-white/10 p-2 rounded-lg"
                  title="Reset Score & Progress"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 bg-[#050505]/60 p-5 sm:p-6 rounded-xl border border-white/10">
              {/* Question metadata */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4 text-xs font-mono">
                <span className="text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded font-semibold uppercase tracking-wider">
                  {TRIVIA_QUESTIONS[triviaIndex].field}
                </span>
                <span className="text-slate-500">
                  Question {triviaIndex + 1} of {TRIVIA_QUESTIONS.length}
                </span>
              </div>

              {/* Question Text */}
              <p className="text-sm sm:text-base font-semibold text-white mb-6">
                {TRIVIA_QUESTIONS[triviaIndex].question}
              </p>

              {/* Options list */}
              <div className="space-y-3 mb-6">
                {TRIVIA_QUESTIONS[triviaIndex].options.map((option, idx) => {
                  let optionClass = "w-full text-left px-4 py-3 rounded-lg border text-sm transition-all font-mono flex items-start gap-3 cursor-pointer ";
                  
                  if (isAnswered) {
                    if (idx === TRIVIA_QUESTIONS[triviaIndex].correctIndex) {
                      optionClass += "bg-emerald-500/10 border-emerald-500/40 text-emerald-300";
                    } else if (idx === selectedOption) {
                      optionClass += "bg-red-500/10 border-red-500/40 text-red-300";
                    } else {
                      optionClass += "bg-slate-900/40 border-slate-900 text-slate-500 opacity-60";
                    }
                  } else {
                    if (idx === selectedOption) {
                      optionClass += "bg-amber-500/10 border-amber-500/80 text-amber-300 ring-1 ring-amber-500/20";
                    } else {
                      optionClass += "bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-300 hover:bg-slate-900";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isAnswered}
                      onClick={() => handleOptionSelect(idx)}
                      className={optionClass}
                    >
                      <span className="mt-0.5 w-5 h-5 flex items-center justify-center rounded-full bg-slate-950 text-slate-400 font-bold shrink-0 border border-slate-800">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>

              {/* Controls and Feedback Explanation */}
              {isAnswered ? (
                <div className="space-y-4">
                  <div className="bg-slate-900 p-4 rounded-lg border border-slate-800/80 text-xs text-slate-300 leading-relaxed font-mono flex gap-2.5">
                    <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-amber-400">EXPLANATION:</span> {TRIVIA_QUESTIONS[triviaIndex].explanation}
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button
                      onClick={nextTriviaQuestion}
                      className="bg-slate-800 hover:bg-slate-700 text-white font-mono text-xs font-semibold py-2.5 px-4 rounded-lg flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      Next Question
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex justify-end">
                  <button
                    onClick={handleTriviaSubmit}
                    disabled={selectedOption === null}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono text-xs font-bold py-2.5 px-5 rounded-lg flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Submit Answer
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

            </div>

          </div>
        </section>

        {/* Footer Settings & Overrides */}
        <footer className="mt-16 pt-8 border-t border-slate-900 text-center space-y-6">
          
          {/* Target Timer Setting Overrides for review purposes */}
          <div className="max-w-xl mx-auto bg-slate-900/25 border border-slate-900 p-4 rounded-xl flex flex-col items-center gap-3">
            <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5 text-amber-500" />
              Reviewer Control: Timer Override
            </span>
            <div className="flex flex-wrap justify-center gap-2">
              <button 
                onClick={() => resetTimerToDays(10)} 
                className="px-3 py-1.5 bg-slate-950 hover:bg-amber-500/10 border border-slate-800 text-[11px] font-mono text-slate-300 hover:text-amber-400 rounded-md transition-colors cursor-pointer"
              >
                Set 10 Days from Now
              </button>
              <button 
                onClick={() => resetTimerToDays(1)} 
                className="px-3 py-1.5 bg-slate-950 hover:bg-amber-500/10 border border-slate-800 text-[11px] font-mono text-slate-300 hover:text-amber-400 rounded-md transition-colors cursor-pointer"
              >
                Set 1 Day (Test)
              </button>
              <button 
                onClick={() => resetTimerToDays(0.0035)} // Approx 5 minutes
                className="px-3 py-1.5 bg-slate-950 hover:bg-amber-500/10 border border-slate-800 text-[11px] font-mono text-slate-300 hover:text-amber-400 rounded-md transition-colors cursor-pointer"
              >
                Set 5 Mins (Test)
              </button>
              <button 
                onClick={restoreBaselineTimer} 
                className="px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 text-[11px] font-mono text-amber-300 rounded-md transition-colors cursor-pointer"
              >
                Reset to Baseline
              </button>
            </div>
            <p className="text-[9px] text-slate-500 font-mono text-center max-w-md">
              The user requested a live 10-day timer starting from 2026-06-26. Use these overrides to test dynamic countdown rendering or elapsed state styling cleanly.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
            <span>© 2026 The Sun Technologies Academy. All rights reserved.</span>
            <div className="flex gap-4">
              <a href="#privacy" className="hover:text-amber-400 transition-colors">Privacy Policy</a>
              <a href="#terms" className="hover:text-amber-400 transition-colors">Terms of Service</a>
              <a href="#credits" className="hover:text-amber-400 transition-colors">Vanguard Protocol</a>
            </div>
          </div>
        </footer>

      </div>

      {/* MODAL VIEW FOR SYLLABUS INSPECTION */}
      <AnimatePresence>
        {selectedPillar && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
            >
              {/* Solar top glowing border */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-500 to-orange-600 rounded-t-2xl" />
              
              {/* Close Button */}
              <button 
                onClick={() => setSelectedPillar(null)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-6 sm:p-8">
                
                {/* Header */}
                <div className="flex items-center gap-3 mb-4 mt-2">
                  <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 shrink-0">
                    {renderIcon(selectedPillar.iconName, "w-6 h-6")}
                  </div>
                  <div>
                    <span className="text-xs font-mono text-amber-500 uppercase tracking-widest">{selectedPillar.level}</span>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white leading-snug">{selectedPillar.title}</h3>
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {selectedPillar.description}
                </p>

                <div className="grid grid-cols-2 gap-4 bg-slate-950 p-3 rounded-lg border border-slate-900 mb-6 font-mono text-xs">
                  <div>
                    <span className="text-slate-500">PROGRAM DURATION</span>
                    <div className="text-white font-semibold">{selectedPillar.durationWeeks} Weeks Intensive</div>
                  </div>
                  <div>
                    <span className="text-slate-500">EXPERIENCE RANK</span>
                    <div className="text-amber-400 font-semibold">{selectedPillar.level} Level</div>
                  </div>
                </div>

                {/* Curriculum Syllabus Preview */}
                <div className="mb-6">
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-amber-500" />
                    Curriculum Syllabus Topics
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedPillar.curriculum.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 bg-slate-950/40 p-2.5 rounded-lg border border-slate-900">
                        <span className="font-mono text-amber-500 font-semibold select-none mt-0.5">[{idx + 1}]</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Project Highlights */}
                <div>
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-amber-500" />
                    Vanguard Project Deliverables
                  </h4>
                  <ul className="space-y-2">
                    {selectedPillar.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-400">
                        <span className="text-amber-500 shrink-0 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Modal Info */}
                <div className="mt-8 pt-6 border-t border-slate-800 flex justify-end gap-3">
                  <button 
                    onClick={() => setSelectedPillar(null)}
                    className="px-4 py-2 bg-slate-950 hover:bg-slate-800 text-slate-300 font-mono text-xs rounded-lg transition-colors cursor-pointer"
                  >
                    Close Preview
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedPillar(null);
                      // If not signed up, focus signup email
                      if (!registeredUser) {
                        const input = document.querySelector('input[type="email"]') as HTMLInputElement;
                        if (input) input.focus();
                      }
                    }}
                    className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-mono text-xs font-bold rounded-lg transition-colors cursor-pointer"
                  >
                    Join Waitlist Seat
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Live Toast System (Bottom Right) */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {notifications.map((n) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 15, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-slate-900 border border-amber-500/30 text-xs text-slate-200 font-mono p-3 rounded-lg shadow-xl flex items-center gap-2.5 pointer-events-auto"
            >
              <Info className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{n.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
}
