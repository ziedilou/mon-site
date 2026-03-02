import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import { useGeneratedImage } from '../hooks/useGeneratedImage';

interface HeroProps {
  scrollProgress?: number;
}

export function Hero({ scrollProgress = 1 }: HeroProps) {
  const { imageUrl, loading } = useGeneratedImage(
    "A modern vector illustration in flat UX design style of a patient talking on a smartphone, clean lines, healthcare app context, soft pastel colors, minimal background, professional web design style.",
    "hero-image"
  );

  // Calculate internal animation progress
  // Image appears earlier (from 0.1 to 0.6)
  const imageProgress = Math.max(0, Math.min(1, (scrollProgress - 0.1) / 0.5));
  // Text appears slightly later (from 0.3 to 0.8)
  const textProgress = Math.max(0, Math.min(1, (scrollProgress - 0.3) / 0.5));
  // Chat mockup appears last (from 0.5 to 1.0)
  const chatProgress = Math.max(0, Math.min(1, (scrollProgress - 0.5) / 0.5));

  return (
    <div className="py-12 px-0 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Column: Text Content */}
        <motion.div 
          className="flex flex-col text-left max-w-2xl"
          style={{
            opacity: textProgress,
            x: -20 * (1 - textProgress),
          }}
        >
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-brand leading-[1.1] mb-8">
            The help healthcare teams were missing.
          </h1>
          <p className="text-xl md:text-2xl text-brand/60 leading-relaxed mb-12">
            Safiyr takes on the routine tasks, so your team can focus on what only humans can do. Intake done. Calls answered. Follow-ups handled. You get more capacity with the same team.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a
              href="https://calendar.google.com/calendar/appointments/schedules/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-2 bg-brand text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-brand-light transition-all hover:scale-105 w-full sm:w-auto"
            >
              Book a demo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#how"
              className="group flex items-center justify-center gap-2 bg-gray-100 text-brand px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-200 transition-all w-full sm:w-auto"
            >
              <Play className="w-5 h-5 fill-brand" />
              How it works
            </a>
          </div>
        </motion.div>

        {/* Right Column: Image + Chat Mockup */}
        <motion.div 
          className="relative"
          style={{
            opacity: imageProgress,
            x: 20 * (1 - imageProgress),
            scale: 0.95 + 0.05 * imageProgress,
          }}
        >
          {/* Professional AI-like Image of patient on phone */}
          <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] relative ring-1 ring-gray-900/5 bg-gray-100 flex items-center justify-center">
            {loading ? (
              <div className="animate-pulse flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-gray-300 border-t-brand rounded-full animate-spin" />
                <span className="text-brand/60 font-medium">Generating illustration...</span>
              </div>
            ) : imageUrl ? (
              <img 
                src={imageUrl} 
                alt="Patient talking on the phone illustration" 
                className="w-full h-full object-cover"
              />
            ) : null}
          </div>

          {/* Chat Interface Mockup Overlapping */}
          <motion.div 
            className="absolute -bottom-10 -left-10 right-10 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden z-10 hidden md:block"
            style={{
              opacity: chatProgress,
              y: 40 * (1 - chatProgress),
            }}
          >
            <div className="bg-gray-50 border-b border-gray-100 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold text-lg">
                  M
                </div>
                <div>
                  <div className="font-semibold text-brand">Max</div>
                  <div className="text-xs text-brand/60">Dr. Johnssons clinic</div>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
            </div>
            <div className="p-6 flex flex-col gap-4 bg-gray-50/50">
              <div className="flex gap-4 max-w-[85%]">
                <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex-shrink-0 flex items-center justify-center font-semibold text-sm mt-1">
                  M
                </div>
                <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 text-brand/90 text-sm">
                  I'm Max from Dr. Johnssons clinic. I'll help you prepare for your appointment today. What's the main reason for your visit today?
                </div>
              </div>
              <div className="flex gap-4 max-w-[85%] self-end flex-row-reverse">
                <div className="w-8 h-8 bg-gray-200 text-brand/70 rounded-full flex-shrink-0 flex items-center justify-center font-semibold text-sm mt-1">
                  P
                </div>
                <div className="bg-brand text-white p-4 rounded-2xl rounded-tr-none shadow-sm text-sm">
                  I've been having headaches for about two weeks now. They're getting worse.
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
