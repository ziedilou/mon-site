import { FadeIn } from './FadeIn';

export function Timeline() {
  const steps = [
    {
      title: 'Before the visit.',
      description: 'Safiyr asks the key questions: symptoms, history, medications. Patients answer in their own language. Clinicians walk in prepared. Front desks skip the morning intake rush.',
    },
    {
      title: 'During the day.',
      description: 'Safiyr handles routine calls, simple questions, and scheduling. Patients get answers faster. Staff stay focused on the people in front of them.',
    },
    {
      title: 'After the visit.',
      description: 'Safiyr checks in on recovery, medication, and follow-ups. It flags anything that needs attention. Care continues without gaps.',
    },
  ];

  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 bg-white">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <h2 className="text-5xl md:text-7xl font-semibold tracking-tight text-brand leading-[1.1] max-w-4xl mb-24">
            From start to finish.<br />
            <span className="text-brand/50">A calmer, more predictable day.</span>
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-gray-200 z-0" />

          {steps.map((step, index) => (
            <FadeIn key={step.title} delay={index * 0.2} className="relative z-10">
              <div className="w-16 h-16 bg-brand text-white rounded-full flex items-center justify-center text-2xl font-semibold mb-8 border-4 border-white shadow-sm">
                {index + 1}
              </div>
              <h3 className="text-3xl font-semibold mb-6">{step.title}</h3>
              <p className="text-xl text-brand/70 leading-relaxed">
                {step.description}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
