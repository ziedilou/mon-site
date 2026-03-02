import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, FileCheck, Apple, HeartPulse, Pill, Users, Brain, AlertTriangle, ArrowUpRight, ShieldAlert, Mic, FileText, Globe, Volume2, Database, Cpu, Zap, Link as LinkIcon } from 'lucide-react';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

gsap.registerPlugin(ScrollTrigger);

const inputItems = [
  { id: 'bilingual', label: 'Bilingual Switch', icon: Globe },
  { id: 'isolation', label: 'Background Isolation', icon: Volume2 },
  { id: 'slurred', label: 'Slurred Speech', icon: Activity },
  { id: 'ehr_in', label: 'EHR Extraction', icon: Database },
];

const outputItems = [
  { id: 'hd_voice', label: 'HD Voice Quality', icon: Volume2 },
  { id: 'empathetic', label: 'Custom Empathetic Voice', icon: HeartPulse },
  { id: 'clinical_doc', label: 'Clinical Documentation', icon: FileText },
  { id: 'ehr_out', label: 'EHR/CRM Seamless Write-back', icon: Database },
];

const coreNodes = [
  { id: 'nutrition', label: 'Nutrition', icon: Apple, energy: 95, status: 'completed' as const, date: 'Live' },
  { id: 'vitals', label: 'Vitals', icon: HeartPulse, energy: 98, status: 'completed' as const, date: 'Live' },
  { id: 'medication', label: 'Medication', icon: Pill, energy: 92, status: 'completed' as const, date: 'Live' },
  { id: 'sdoh', label: 'SDOH', icon: Users, energy: 88, status: 'in-progress' as const, date: 'Beta' },
  { id: 'mci', label: 'MCI', icon: Brain, energy: 85, status: 'in-progress' as const, date: 'Beta' },
  { id: 'overdose', label: 'Overdose', icon: AlertTriangle, energy: 94, status: 'completed' as const, date: 'Live' },
  { id: 'escalations', label: 'Escalations', icon: ArrowUpRight, energy: 96, status: 'completed' as const, date: 'Live' },
  { id: 'allergies', label: 'Allergies', icon: ShieldAlert, energy: 90, status: 'completed' as const, date: 'Live' },
];

const GlassFilter = () => (
  <svg style={{ display: "none" }}>
    <filter id="glass-distortion" x="0%" y="0%" width="100%" height="100%" filterUnits="objectBoundingBox">
      <feTurbulence type="fractalNoise" baseFrequency="0.002 0.002" numOctaves="2" seed="17" result="turbulence" />
      <feComponentTransfer in="turbulence" result="mapped">
        <feFuncR type="gamma" amplitude="1" exponent="5" offset="0" />
        <feFuncG type="gamma" amplitude="1" exponent="5" offset="0" />
        <feFuncB type="gamma" amplitude="1" exponent="5" offset="0" />
      </feComponentTransfer>
      <feGaussianBlur in="turbulence" stdDeviation="3" result="softMap" />
      <feSpecularLighting in="softMap" surfaceScale="5" specularConstant="1" specularExponent="100" lightingColor="white" result="specLight">
        <fePointLight x="-200" y="-200" z="300" />
      </feSpecularLighting>
      <feComposite in="specLight" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="litImage" />
      <feDisplacementMap in="SourceGraphic" in2="softMap" scale="20" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </svg>
);

export function Safety() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [activeNode, setActiveNode] = useState<number | null>(null);
  
  // Refs for animation targets
  const inputPoleRef = useRef<HTMLDivElement>(null);
  const inputIconsRef = useRef<HTMLDivElement[]>([]);
  const inputTextRef = useRef<HTMLDivElement[]>([]);
  
  const coreRef = useRef<HTMLDivElement>(null);
  const coreIconRef = useRef<HTMLDivElement>(null);
  const satellitesRef = useRef<HTMLDivElement[]>([]);
  const satelliteIconsRef = useRef<HTMLDivElement[]>([]);
  const satelliteTextsRef = useRef<HTMLDivElement[]>([]);
  
  const outputPoleRef = useRef<HTMLDivElement>(null);
  const outputIconsRef = useRef<HTMLDivElement[]>([]);
  const outputTextRef = useRef<HTMLDivElement[]>([]);
  
  const path1DesktopRef = useRef<SVGPathElement>(null);
  const path2DesktopRef = useRef<SVGPathElement>(null);
  const path1MobileRef = useRef<SVGPathElement>(null);
  const path2MobileRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set([inputPoleRef.current, coreRef.current, outputPoleRef.current], { opacity: 0.2 });
      gsap.set([...inputIconsRef.current, ...outputIconsRef.current], { scale: 0.8, opacity: 0 });
      gsap.set([...inputTextRef.current, ...outputTextRef.current], { opacity: 0, y: 20 });
      
      gsap.set(satellitesRef.current, { scale: 0.8, opacity: 0 }); 
      gsap.set(satelliteIconsRef.current, { opacity: 0, scale: 0.8 });
      gsap.set(satelliteTextsRef.current, { opacity: 0, y: 15 });
      
      gsap.set([path1DesktopRef.current, path2DesktopRef.current, path1MobileRef.current, path2MobileRef.current], { 
        strokeDashoffset: 1 
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
          pin: pinRef.current,
          anticipatePin: 1,
        }
      });

      // Phase 1: Input
      tl.to(inputPoleRef.current, { opacity: 1, duration: 2, ease: "power2.inOut" }, 0)
        .to(inputIconsRef.current, { scale: 1, opacity: 1, duration: 2.5, ease: "expo.out", stagger: 0.15 }, 0.5)
        .to(inputTextRef.current, { opacity: 1, y: 0, duration: 2.5, ease: "expo.out", stagger: 0.15 }, 0.5)
        .to([path1DesktopRef.current, path1MobileRef.current], { strokeDashoffset: 0, duration: 4, ease: "power2.inOut" }, 1.5);

      // Phase 2: Core
      tl.to(coreRef.current, { opacity: 1, duration: 2, ease: "power2.inOut" }, 4.5)
        .to(coreIconRef.current, { color: "#003754", duration: 2, ease: "power2.out" }, 4.5)
        .to(satellitesRef.current, {
          scale: 1,
          opacity: 1,
          duration: 3,
          stagger: { each: 0.15, from: "random" },
          ease: "expo.out"
        }, 5)
        .to(satelliteIconsRef.current, {
          opacity: 1,
          scale: 1,
          duration: 2.5,
          stagger: { each: 0.15, from: "random" },
          ease: "expo.out"
        }, 5.2)
        .to(satelliteTextsRef.current, {
          opacity: 1,
          y: 0,
          duration: 2.5,
          stagger: { each: 0.15, from: "random" },
          ease: "expo.out"
        }, 5.4);

      // Phase 3: Output
      tl.to([path2DesktopRef.current, path2MobileRef.current], { strokeDashoffset: 0, duration: 4, ease: "power2.inOut" }, 8)
        .to(outputPoleRef.current, { opacity: 1, duration: 2, ease: "power2.inOut" }, 10)
        .to(outputIconsRef.current, { scale: 1, opacity: 1, duration: 2.5, ease: "expo.out", stagger: 0.15 }, 10.5)
        .to(outputTextRef.current, { opacity: 1, y: 0, duration: 2.5, ease: "expo.out", stagger: 0.15 }, 10.5);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="h-[400vh] bg-white relative">
      <GlassFilter />
      <div ref={pinRef} className="h-screen w-full flex flex-col justify-center items-center overflow-hidden relative">
        
        {/* SVG Connections - Desktop */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 hidden md:block" preserveAspectRatio="none">
          <defs>
            <filter id="glow-scroll">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          <path d="M 16.6% 50% C 33% 50%, 33% 50%, 50% 50%" fill="none" stroke="rgba(0, 55, 84, 0.05)" strokeWidth="2" />
          <path d="M 50% 50% C 66% 50%, 66% 50%, 83.3% 50%" fill="none" stroke="rgba(0, 55, 84, 0.05)" strokeWidth="2" />
          
          <path 
            ref={path1DesktopRef}
            d="M 16.6% 50% C 33% 50%, 33% 50%, 50% 50%" 
            fill="none" 
            stroke="#003754" 
            strokeWidth="4"
            filter="url(#glow-scroll)"
            pathLength="1"
            strokeDasharray="1"
            className="will-change-[stroke-dashoffset]"
          />
          <path 
            ref={path2DesktopRef}
            d="M 50% 50% C 66% 50%, 66% 50%, 83.3% 50%" 
            fill="none" 
            stroke="#003754" 
            strokeWidth="4"
            filter="url(#glow-scroll)"
            pathLength="1"
            strokeDasharray="1"
            className="will-change-[stroke-dashoffset]"
          />
        </svg>

        {/* SVG Connections - Mobile */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 md:hidden" preserveAspectRatio="none">
          <path d="M 50% 16.6% L 50% 50%" fill="none" stroke="rgba(0, 55, 84, 0.05)" strokeWidth="2" />
          <path d="M 50% 50% L 50% 83.3%" fill="none" stroke="rgba(0, 55, 84, 0.05)" strokeWidth="2" />
          
          <path 
            ref={path1MobileRef}
            d="M 50% 16.6% L 50% 50%" 
            fill="none" 
            stroke="#003754" 
            strokeWidth="4"
            pathLength="1"
            strokeDasharray="1"
            className="will-change-[stroke-dashoffset]"
          />
          <path 
            ref={path2MobileRef}
            d="M 50% 50% L 50% 83.3%" 
            fill="none" 
            stroke="#003754" 
            strokeWidth="4"
            pathLength="1"
            strokeDasharray="1"
            className="will-change-[stroke-dashoffset]"
          />
        </svg>

        <div className="max-w-7xl mx-auto w-full relative z-10 -mt-20 md:-mt-32">
          <div className="flex flex-col md:flex-row items-center justify-between gap-16 md:gap-0">
            
            {/* Left Pole: Acquisition */}
            <div ref={inputPoleRef} className="flex flex-col items-center w-full md:w-1/3 relative z-20 will-change-[opacity]">
              <div className="flex flex-col items-center">
                <h3 className="text-brand/40 font-medium tracking-[0.2em] text-[10px] mb-4 md:mb-8 uppercase">Input: Clinical Speech</h3>
                <div className="w-20 h-20 md:w-24 md:h-24 bg-slate-50/50 border border-slate-100 rounded-full flex items-center justify-center relative">
                   <div className="absolute inset-0 rounded-full bg-brand/5 animate-ping-custom" />
                   <Mic className="w-8 h-8 md:w-10 md:h-10 text-brand/60 relative z-10" strokeWidth={0.75} />
                </div>
              </div>
              
              <div className="flex flex-col gap-4 md:gap-6 items-center md:items-start mt-8 md:mt-12 relative z-20">
                {inputItems.map((item, i) => (
                  <div key={item.id} className="relative flex items-center gap-4 flex-col md:flex-row">
                    <div 
                      ref={el => inputIconsRef.current[i] = el!}
                      className="w-10 h-10 md:w-12 md:h-12 bg-slate-50 rounded-full flex items-center justify-center text-brand hidden md:flex will-change-[transform,opacity] shadow-sm"
                    >
                      <item.icon size={20} strokeWidth={1} />
                    </div>
                    <span 
                      ref={el => inputTextRef.current[i] = el!}
                      className="text-sm md:text-base font-light text-brand whitespace-nowrap will-change-[transform,opacity]"
                    >
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Central Pole: Intelligence */}
            <div ref={coreRef} className="flex flex-col items-center w-full md:w-1/3 relative z-30 will-change-[opacity]">
              <h3 className="text-brand/50 font-medium tracking-widest text-xs mb-8 md:mb-12 absolute -top-24 md:-top-32 uppercase z-0">
                Primary AI Core
              </h3>
              
              <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center mt-12 md:mt-16">
                {/* Core Icon with Glass Effect */}
                <div 
                  ref={coreIconRef}
                  className="relative z-40 flex items-center justify-center text-brand/40 transition-colors duration-1000 bg-white/40 backdrop-blur-md rounded-full p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50"
                  style={{ filter: "url(#glass-distortion)" }}
                >
                  <Cpu className="w-16 h-16 md:w-24 md:h-24" strokeWidth={0.75} />
                  <div className="absolute inset-0 rounded-full border border-brand/5 animate-pulse-custom" />
                </div>

                {/* 8 Nodes */}
                <div className="absolute inset-0 pointer-events-none z-30">
                  {coreNodes.map((node, i) => {
                    const angle = (i * Math.PI * 2) / 8 - Math.PI / 2;
                    const radius = typeof window !== 'undefined' && window.innerWidth < 768 ? 130 : 180;
                    const x = Math.cos(angle) * radius;
                    const y = Math.sin(angle) * radius;
                    const isTopHalf = y < -20;

                    return (
                      <div
                        key={node.id}
                        className="absolute top-1/2 left-1/2 flex flex-col items-center justify-center pointer-events-auto"
                        style={{ 
                          transform: `translate(${x}px, ${y}px)`,
                          marginLeft: '-2.5rem', 
                          marginTop: '-2.5rem' 
                        }}
                        onMouseEnter={() => setActiveNode(i)}
                        onMouseLeave={() => setActiveNode(null)}
                      >
                        <motion.div 
                          ref={el => satellitesRef.current[i] = el!}
                          whileHover={{ scale: 1.05 }}
                          className="w-14 h-14 md:w-16 md:h-16 bg-white/40 backdrop-blur-md rounded-full shadow-[0_4px_20px_rgb(0,0,0,0.03)] flex items-center justify-center relative will-change-[transform,opacity] z-10 border border-white/60 overflow-hidden group"
                          style={{ filter: "url(#glass-distortion)" }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
                          <div ref={el => satelliteIconsRef.current[i] = el!} className="absolute inset-0 flex items-center justify-center will-change-[transform,opacity]">
                            <node.icon size={20} className="text-brand/60 group-hover:text-brand transition-colors duration-300" strokeWidth={0.75} />
                          </div>
                        </motion.div>
                        
                        <div 
                          ref={el => satelliteTextsRef.current[i] = el!}
                          className={`absolute ${isTopHalf ? 'bottom-full mb-2' : 'top-full mt-2'} text-[10px] md:text-xs font-medium tracking-wide text-brand/60 whitespace-nowrap uppercase will-change-[transform,opacity] z-20`}
                        >
                          {node.label}
                        </div>

                        {/* Hover Card */}
                        <AnimatePresence>
                          {activeNode === i && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.95, y: isTopHalf ? -5 : 5 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.95, y: isTopHalf ? -5 : 5 }}
                              className={`absolute ${isTopHalf ? 'bottom-full mb-12' : 'top-full mt-12'} z-50 w-56`}
                            >
                              <Card className="bg-white/80 backdrop-blur-2xl border-white/40 shadow-xl overflow-hidden rounded-xl">
                                <CardHeader className="p-3 pb-1">
                                  <div className="flex justify-between items-center mb-1">
                                    <Badge variant="outline" className="text-[8px] h-4 px-1.5 font-medium border-brand/10 text-brand/60 uppercase">
                                      {node.status}
                                    </Badge>
                                    <span className="text-[8px] font-mono text-brand/30">{node.date}</span>
                                  </div>
                                  <CardTitle className="text-xs font-semibold text-brand/80">{node.label}</CardTitle>
                                </CardHeader>
                                <CardContent className="p-3 pt-1 text-[10px] text-brand/60">
                                  <div className="mt-2 pt-2 border-t border-brand/5">
                                    <div className="flex justify-between items-center mb-1.5">
                                      <span className="flex items-center gap-1 opacity-60"><Zap size={8} /> Accuracy</span>
                                      <span className="font-mono text-brand/80">{node.energy}%</span>
                                    </div>
                                    <div className="w-full h-0.5 bg-brand/5 rounded-full overflow-hidden">
                                      <motion.div 
                                        initial={{ width: 0 }}
                                        animate={{ width: `${node.energy}%` }}
                                        className="h-full bg-brand/40" 
                                      />
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Pole: Restitution */}
            <div ref={outputPoleRef} className="flex flex-col items-center w-full md:w-1/3 relative z-20 will-change-[opacity]">
              <div className="flex flex-col items-center">
                <h3 className="text-brand/40 font-medium tracking-[0.2em] text-[10px] mb-4 md:mb-8 uppercase">Output: Structured Data</h3>
                <div className="w-20 h-20 md:w-24 md:h-24 bg-slate-50/50 border border-slate-100 rounded-full flex items-center justify-center gap-2 relative">
                  <div className="absolute inset-0 rounded-full bg-brand/5 animate-pulse-custom" />
                  <FileCheck className="w-6 h-6 md:w-8 md:h-8 text-brand/60 relative z-10" strokeWidth={0.75} />
                  <Volume2 className="w-4 h-4 md:w-5 md:h-5 text-brand/20 relative z-10" strokeWidth={0.75} />
                </div>
              </div>
              
              <div className="flex flex-col gap-4 md:gap-6 items-center md:items-end mt-8 md:mt-12 relative z-20">
                {outputItems.map((item, i) => (
                  <div key={item.id} className="relative flex items-center gap-4 flex-col md:flex-row-reverse">
                    <div 
                      ref={el => outputIconsRef.current[i] = el!}
                      className="w-10 h-10 md:w-12 md:h-12 bg-slate-50 rounded-full flex items-center justify-center text-brand hidden md:flex will-change-[transform,opacity] shadow-sm"
                    >
                      <item.icon size={20} strokeWidth={1} />
                    </div>
                    <span 
                      ref={el => outputTextRef.current[i] = el!}
                      className="text-sm md:text-base font-light text-brand whitespace-nowrap will-change-[transform,opacity]"
                    >
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
