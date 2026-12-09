
import { Play, Sparkles } from "lucide-react";

const AstrologyVideo = () => {
  return (
    <section className="bg-[#faf8f3] px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-6 text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[2px] text-[#a17a38]">
            <Sparkles size={14} />
            Pandith Thulsidas
          </span>

          <h2 className="mt-2 text-2xl font-extrabold text-[#291911] sm:text-3xl">
            A Message From Guruji
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#76675a]">
            Discover our traditional astrology guidance and
            personal consultation services.
          </p>
        </div>

        {/* Video */}
        <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-[#c9a45b]/30 bg-black shadow-xl">

          <video
            className="aspect-video w-full object-contain"
            controls
            playsInline
            preload="metadata"
            poster=""
          >
            <source
              src="https://pub-695715cd3d404ee7b030c57b3b33e027.r2.dev/video%403.mp4"
              type=""
              
            />
            Your browser does not support video playback.
          </video>

        </div>

        {/* Bottom Description */}
        <p className="mt-4 text-center text-xs text-[#89745f]">
          <Play size={12} className="mr-1 inline text-[#a17a38]" />
          Watch our introduction and learn more about our services.
        </p>

      </div>
    </section>
  );
};

export default AstrologyVideo;
