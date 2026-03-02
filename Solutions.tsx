import { FadeIn } from './FadeIn';
import { ClipboardList, PhoneCall } from 'lucide-react';
import { useGeneratedImage } from '../hooks/useGeneratedImage';

export function Solutions() {
  const { imageUrl: intakeImage, loading: intakeLoading } = useGeneratedImage(
    "A modern vector illustration in flat UX design style of a hospital reception desk with a digital tablet, clean lines, healthcare context, soft pastel colors, minimal background, professional web design style.",
    "intake-image"
  );

  const { imageUrl: accessImage, loading: accessLoading } = useGeneratedImage(
    "A modern vector illustration in flat UX design style of a patient using a smartphone for healthcare access, clean lines, soft pastel colors, minimal background, professional web design style.",
    "access-image"
  );

  return (
    <section id="solution" className="py-32 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col gap-24">
        <FadeIn>
          <h2 className="text-5xl md:text-7xl font-semibold tracking-tight text-brand leading-[1.1] max-w-4xl">
            Start where the pressure is highest.
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12">
          <FadeIn delay={0.1} className="bg-gray-50 rounded-3xl border border-gray-100 group hover:bg-gray-100 transition-colors overflow-hidden flex flex-col">
            <div className="h-64 w-full relative overflow-hidden bg-gray-100 flex items-center justify-center">
              {intakeLoading ? (
                <div className="animate-pulse flex flex-col items-center gap-4">
                  <div className="w-8 h-8 border-4 border-gray-300 border-t-brand rounded-full animate-spin" />
                </div>
              ) : intakeImage ? (
                <img 
                  src={intakeImage} 
                  alt="Hospital reception illustration" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              ) : null}
            </div>
            <div className="p-12 pt-8 flex-1">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-8 group-hover:scale-110 transition-transform">
                <ClipboardList className="w-8 h-8 text-brand" />
              </div>
              <h3 className="text-3xl font-semibold mb-6">Patient intake.</h3>
              <p className="text-xl text-brand/70 leading-relaxed">
                Safiyr asks and log in the basics before the patient arrives. Clinicians walk in prepared. Visits feel smoother for everyone.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="bg-gray-50 rounded-3xl border border-gray-100 group hover:bg-gray-100 transition-colors overflow-hidden flex flex-col">
            <div className="h-64 w-full relative overflow-hidden bg-gray-100 flex items-center justify-center">
              {accessLoading ? (
                <div className="animate-pulse flex flex-col items-center gap-4">
                  <div className="w-8 h-8 border-4 border-gray-300 border-t-brand rounded-full animate-spin" />
                </div>
              ) : accessImage ? (
                <img 
                  src={accessImage} 
                  alt="Patient on phone illustration" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              ) : null}
            </div>
            <div className="p-12 pt-8 flex-1">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-8 group-hover:scale-110 transition-transform">
                <PhoneCall className="w-8 h-8 text-brand" />
              </div>
              <h3 className="text-3xl font-semibold mb-6">Patient access.</h3>
              <p className="text-xl text-brand/70 leading-relaxed">
                Safiyr picks up the calls your team cannot. It helps with bookings and routine questions. Patients get answers. Instantly and in their native language.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
