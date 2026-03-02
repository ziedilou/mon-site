import { FadeIn } from './FadeIn';
import { ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-brand text-white pt-32 pb-12 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="mb-32">
          <h2 className="text-5xl md:text-8xl font-semibold tracking-tight leading-[1.1] max-w-5xl mb-12">
            Because healthcare is already stressful enough.
          </h2>
          <p className="text-2xl text-white/60 max-w-2xl mb-12">
            Create breathing room for your team, without hiring more people to do boring admin work.
          </p>
          <a
            href="https://calendar.google.com/calendar/appointments/schedules/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-brand px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-200 transition-all hover:scale-105"
          >
            Book a demo
            <ArrowRight className="w-5 h-5" />
          </a>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12 pt-12 border-t border-white/20">
          <div className="flex items-center">
            <span className="font-serif font-semibold text-4xl tracking-tight">safiyr<sup className="text-sm font-sans ml-0.5">TM</sup></span>
          </div>

          <div className="grid grid-cols-2 gap-8 text-white/60">
            <div className="flex flex-col gap-4">
              <a href="#" className="hover:text-white transition-colors">Home</a>
              <a href="#problem" className="hover:text-white transition-colors">Problem</a>
              <a href="#solution" className="hover:text-white transition-colors">Solution</a>
              <a href="#agents" className="hover:text-white transition-colors">Agents</a>
            </div>
            <div className="flex flex-col gap-4">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
