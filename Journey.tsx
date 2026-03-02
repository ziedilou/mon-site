import { FadeIn } from './FadeIn';

export function Journey() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <h2 className="text-5xl md:text-7xl font-semibold tracking-tight text-brand leading-[1.1] max-w-4xl mb-24">
            From start to finish.<br />A calmer, more predictable day.
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-12">
          <FadeIn delay={0.1}>
            <div className="h-1 w-full bg-brand mb-8 rounded-full" />
            <h3 className="text-2xl font-semibold mb-4">Before the visit.</h3>
            <p className="text-lg text-brand/70 leading-relaxed">
              Safiyr asks the key questions: symptoms, history, medications. Patients answer in their own language. Clinicians walk in prepared. Front desks skip the morning intake rush.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="h-1 w-full bg-gray-200 mb-8 rounded-full" />
            <h3 className="text-2xl font-semibold mb-4">During the day.</h3>
            <p className="text-lg text-brand/70 leading-relaxed">
              Safiyr handles routine calls, simple questions, and scheduling. Patients get answers faster. Staff stay focused on the people in front of them.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="h-1 w-full bg-gray-200 mb-8 rounded-full" />
            <h3 className="text-2xl font-semibold mb-4">After the visit.</h3>
            <p className="text-lg text-brand/70 leading-relaxed">
              Safiyr checks in on recovery, medication, and follow-ups. It flags anything that needs attention. Care continues without gaps.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
