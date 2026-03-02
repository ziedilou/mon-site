import { FadeIn } from './FadeIn';

export function Problem() {
  return (
    <section id="problem" className="py-32 px-6 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-start">
        <FadeIn className="flex-1" direction="right">
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-brand leading-[1.1]">
            The real pressure isn't the care. It's everything around it.
          </h2>
        </FadeIn>
        
        <FadeIn className="flex-1 flex flex-col gap-8" delay={0.2} direction="left">
          <p className="text-xl md:text-2xl text-brand/70 leading-relaxed">
            The day breaks under intake, calls, symptom logs, and coordination long before the clinical work starts.
          </p>
          <div className="h-px w-full bg-gray-200" />
          <p className="text-xl md:text-2xl text-brand/70 leading-relaxed">
            More demand from hospitals. Tighter budgets. Fewer people to handle all that.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
