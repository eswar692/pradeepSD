
import { Play, Sparkles } from "lucide-react";

const AstrologyVideo = () => {
  return (
    <section className="">
      <div className="bg-indigo-200 p-2">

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
        <div className=" ">

          <video
            className=" w-full object-contain"
            controls
            playsInline
            preload="metadata"
            poster=""
          >
            <source
              src="https://pub-02c0705016db460f9cc2b2d959ce2051.r2.dev/Tamil%20video%404.mp4"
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
