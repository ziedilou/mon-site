import { FadeIn } from './FadeIn';
import { ArrowRight } from 'lucide-react';

const agents = [
  { name: 'Follow-up agent', cta: 'Try Lisa' },
  { name: 'Scribe agent', cta: 'Try Jimmy' },
  { name: 'Intake agent', cta: 'Try Max' },
  { name: 'Reception agent', cta: 'Try Sara' },
  { name: 'Custom agent', cta: 'Try now' },
];

export function Agents() {
  return (
    <section id="agents" className="py-32 px-6 md:px-12 lg:px-24 bg-brand text-white">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <h2 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.1] max-w-4xl mb-24">
            You don't need everything on day one. Add AI agents as your team needs them.
          </h2>
        </FadeIn>

        <div className="flex flex-col">
          {agents.map((agent, index) => (
            <FadeIn key={agent.name} delay={index * 0.1}>
              <a
                href="https://calendar.google.com/calendar/appointments/schedules/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col md:flex-row md:items-center justify-between py-12 border-t border-white/20 hover:bg-white/5 transition-colors px-6 -mx-6 rounded-2xl"
              >
                <h3 className="text-4xl md:text-5xl font-medium tracking-tight mb-4 md:mb-0">
                  {agent.name}
                </h3>
                <div className="flex items-center gap-4 text-xl text-white/60 group-hover:text-white transition-colors">
                  {agent.cta}
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-brand transition-all">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
