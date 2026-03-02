import { useRef, useEffect } from 'react';

export function VideoScroll() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Ensure video is muted for autoplay compliance
    video.muted = true;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(err => {
              console.log("Video play failed, retrying...", err);
              // Retry once if it fails
              setTimeout(() => video.play().catch(() => {}), 100);
            });
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(err => console.log("Video play failed:", err));
    }
  };

  return (
    <section className="py-24 bg-white flex flex-col items-center justify-center px-6">
      <div className="max-w-5xl w-full mb-8 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-brand mb-4">Experience Safiyr in action</h2>
        <p className="text-brand/60 max-w-2xl mx-auto">Watch how our AI agents handle complex patient interactions with empathy and precision.</p>
      </div>
      
      <div 
        className="max-w-5xl w-full aspect-video relative rounded-[2rem] overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,55,84,0.15)] border border-slate-100 cursor-pointer group transition-all duration-700 hover:shadow-[0_50px_100px_-20px_rgba(0,55,84,0.2)]"
        onMouseEnter={handleMouseEnter}
      >
        <video
          ref={videoRef}
          src="/videos/video.mp4"
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          onCanPlay={() => {
            if (videoRef.current) videoRef.current.play().catch(() => {});
          }}
        />
        
        {/* Professional Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand/40 via-transparent to-brand/10 pointer-events-none opacity-60 group-hover:opacity-40 transition-opacity duration-700" />
        
        {/* Status Badge */}
        <div className="absolute top-6 left-6 flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full pointer-events-none">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[10px] font-bold text-white uppercase tracking-widest">Live Demo</span>
        </div>

        {/* Play Indicator (Subtle) */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center">
            <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1" />
          </div>
        </div>
      </div>
    </section>
  );
}
