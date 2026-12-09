
import {
  ArrowRight,
  Heart,
  Sparkles,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";

import { Link } from "react-router-dom";
import { motion } from "motion/react";

import {
  business_name,
  person_name,
  phone_number,
} from "./secret";

const religions = [
  {
    name: "Hindu",
    subtitle: "Traditional Astrology",
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=700&q=85",
    position: "top-0 left-0",
  },
  {
    name: "Muslim",
    subtitle: "Personal Guidance",
    image:
      "https://images.unsplash.com/photo-1519817650390-64a93db51149?w=700&q=85",
    position: "top-0 right-0",
  },
  {
    name: "Christian",
    subtitle: "Personal Guidance",
    image:
      "https://images.unsplash.com/photo-1438032005730-c779502df39b?w=700&q=85",
    position: "bottom-0 left-0",
  },
  {
    name: "All Communities",
    subtitle: "Respect & Understanding",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=700&q=85",
    position: "bottom-0 right-0",
  },
];

const trustPoints = [
  {
    icon: ShieldCheck,
    text: "Personal Consultation",
  },
  {
    icon: Heart,
    text: "Relationship Guidance",
  },
  {
    icon: Sparkles,
    text: "Traditional Wisdom",
  },
];

const AllReligion = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#faf8f3] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-28">

      {/* BACKGROUND */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#d2aa55]/10 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-[#8b1e1e]/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

        {/* LEFT CONTENT */}

        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="order-2 text-center lg:order-1 lg:text-left"
        >

          {/* LABEL */}

          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#c9a45b]/30 bg-white/80 px-4 py-2 shadow-sm">

            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#291911]">
              <Sparkles size={15} className="text-[#e8c575]" />
            </span>

            <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#99702d] sm:text-xs">
              Spiritual Guidance For Everyone
            </span>

          </div>

          {/* HEADING */}

          <h1 className="font-['Montserrat'] text-4xl font-extrabold leading-[1.12] tracking-tight text-[#291911] sm:text-5xl md:text-6xl">

            Guidance Beyond

            <span className="mt-1 block bg-gradient-to-r from-[#8b1e1e] via-[#a33b27] to-[#bd8b3b] bg-clip-text text-transparent">
              Boundaries.
            </span>

          </h1>

          {/* DIVIDER */}

          <div className="my-7 flex items-center justify-center gap-3 lg:justify-start">
            <span className="h-[2px] w-16 bg-[#c9a45b]" />
            <Star size={13} className="fill-[#c9a45b] text-[#c9a45b]" />
            <span className="h-[2px] w-8 bg-[#c9a45b]/40" />
          </div>

          {/* RELIGION TAGS */}

          <div className="mb-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start">

            {["Hindu", "Muslim", "Christian", "All Communities"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#d9c6a6] bg-white px-4 py-2 text-xs font-semibold text-[#654a32] shadow-sm transition-all hover:border-[#a77b36] hover:bg-[#f8f0df] sm:text-sm"
                >
                  {item}
                </span>
              )
            )}

          </div>

          {/* NAME */}

          <h2 className="font-['Montserrat'] text-2xl font-extrabold text-[#291911] sm:text-3xl">
            {person_name}
          </h2>

          <p className="mt-2 text-xs font-bold tracking-[2px] text-[#a17a38]">
            TRADITIONAL ASTROLOGY GUIDANCE
          </p>

          {/* DESCRIPTION */}

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#66584d] sm:text-base lg:mx-0 lg:text-lg">
            Every individual deserves to be heard and respected.
            <span className="font-bold text-[#8b1e1e]">
              {" "}{person_name}
            </span>
            {" "}offers personal astrology consultations and thoughtful
            guidance for love, relationships, marriage, family,
            career, business and life's challenges.
          </p>

          {/* TRUST POINTS */}

          <div className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-4 lg:justify-start">

            {trustPoints.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.text}
                  className="flex items-center gap-2 text-xs font-semibold text-[#66584d] sm:text-sm"
                >
                  <Icon size={17} className="shrink-0 text-[#a77b2e]" />
                  {item.text}
                </div>
              );
            })}

          </div>

          {/* BUTTONS */}

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">

            <a
              href={`tel:${phone_number}`}
              className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#8b1e1e] to-[#671414] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-red-950/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Phone size={19} />
              Talk to Guruji
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </a>

            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-[#c9a45b] bg-white px-7 py-4 text-sm font-bold text-[#76531e] transition-all hover:-translate-y-1 hover:bg-[#f5eddd]"
            >
              Explore Services
              <ArrowRight size={18} />
            </Link>

          </div>

        </motion.div>

        {/* RIGHT IMAGE COMPOSITION */}

        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="order-1 flex min-w-0 justify-center lg:order-2 lg:justify-end"
        >

          <div className="relative w-full max-w-[560px]">

            {/* Decorative background */}

            <div className="absolute inset-[5%] rounded-full border border-[#c9a45b]/25" />

            <div className="absolute inset-[12%] rounded-full border border-dashed border-[#c9a45b]/30" />

            <div className="absolute inset-1/4 rounded-full bg-[#d0a54d]/15 blur-[70px]" />

            {/* IMAGE GRID */}

            <div className="relative grid grid-cols-2 gap-3 p-3 sm:gap-5 sm:p-6">

              {religions.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                  }}
                  className={`group relative aspect-[4/5] min-w-0 overflow-hidden rounded-2xl border-[3px] border-white shadow-xl sm:rounded-3xl ${
                    index === 1 || index === 2
                      ? "translate-y-3 sm:translate-y-5"
                      : ""
                  }`}
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Overlay */}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#1c100c]/90 via-transparent to-transparent" />

                  {/* Content */}

                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">

                    <p className="text-[9px] font-bold uppercase tracking-[1.5px] text-[#f2d48d] sm:text-[10px]">
                      Personal Guidance
                    </p>

                    <h3 className="mt-1 break-words text-sm font-extrabold text-white sm:text-xl">
                      {item.name}
                    </h3>

                    <p className="mt-1 hidden text-xs text-white/75 sm:block">
                      {item.subtitle}
                    </p>

                  </div>

                </motion.div>
              ))}

            </div>

            {/* TRUST BADGE */}

            <div className="relative mx-auto mt-4 flex w-fit items-center gap-3 rounded-2xl border border-[#c9a45b]/40 bg-[#21130e] px-5 py-3 shadow-xl sm:absolute sm:-bottom-2 sm:left-1/2 sm:mt-0 sm:-translate-x-1/2">

              <ShieldCheck className="shrink-0 text-[#e3bd68]" size={24} />

              <div>
                <p className="text-[9px] font-bold uppercase tracking-[2px] text-[#c9a45b]">
                  Trusted Guidance
                </p>
                <p className="text-sm font-bold text-white">
                  For Every Individual
                </p>
              </div>

            </div>

          </div>

        </motion.div>

      </div>

      {/* BOTTOM BRAND STRIP */}

      <div className="relative z-10 mx-auto mt-20 max-w-[1400px]">

        <div className="h-px bg-gradient-to-r from-transparent via-[#c9a45b]/50 to-transparent" />

        <div className="flex flex-col items-center justify-center gap-2 pt-7 text-center sm:flex-row sm:gap-3">

          <Sparkles size={16} className="text-[#bd9340]" />

          <p className="text-xs leading-6 text-[#76675a] sm:text-sm">
            {business_name}
            <span className="mx-2 text-[#b69452]">•</span>
            Traditional guidance with respect for every individual
          </p>

        </div>

      </div>

    </section>
  );
};

export default AllReligion;
