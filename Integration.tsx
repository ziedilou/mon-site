import { FadeIn } from './FadeIn';
import { useGeneratedImage } from '../hooks/useGeneratedImage';

export function Integration() {
  const { imageUrl, loading } = useGeneratedImage(
    "A modern vector illustration in flat UX design style of a healthcare worker providing care to a patient, clean lines, medical context, soft pastel colors, minimal background, professional web design style.",
    "integration-image"
  );

  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn direction="right">
            <h2 className="text-5xl md:text-7xl font-semibold tracking-tight text-brand leading-[1.1] mb-8">
              Designed to fit the way you already work.
            </h2>
            <p className="text-2xl text-brand/70 leading-relaxed">
              Safiyr doesn't replace staff. It takes on the repeat work around care. And your team can get back to what they came into healthcare for.
            </p>
          </FadeIn>
          
          <FadeIn direction="left" delay={0.2} className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl aspect-square relative ring-1 ring-gray-900/5 bg-gray-100 flex items-center justify-center">
              {loading ? (
                <div className="animate-pulse flex flex-col items-center gap-4">
                  <div className="w-12 h-12 border-4 border-gray-300 border-t-brand rounded-full animate-spin" />
                  <span className="text-brand/60 font-medium">Generating illustration...</span>
                </div>
              ) : imageUrl ? (
                <img 
                  src={imageUrl} 
                  alt="Healthcare worker providing care illustration" 
                  className="w-full h-full object-cover"
                />
              ) : null}
            </div>
            
            {/* Floating stat card */}
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold text-xl">
                  +
                </div>
                <div>
                  <div className="text-3xl font-bold text-brand">40%</div>
                  <div className="text-sm text-brand/60 font-medium">More time for care</div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
