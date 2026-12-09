
import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  PhoneCall,
  Star,
  ShieldCheck,
} from "lucide-react";

import { services } from "./ServiceData";

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();

  const service = services.find(
    (item) => item.slug === slug
  );

  if (!service) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#24030D] via-[#1B050B] to-[#16040C] text-[#FFF4E5]">

      {/* GLOBAL BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-br from-[#24030D] via-[#1E0710] to-[#16040C]" />

        <div className="absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-[#570B22]/25 blur-[150px]" />

        <div className="absolute -right-40 top-[35%] h-[550px] w-[550px] rounded-full bg-[#24030D]/50 blur-[150px]" />

        <div className="absolute bottom-0 left-[20%] h-[500px] w-[500px] rounded-full bg-[#570B22]/20 blur-[150px]" />

      </div>

      {/* HERO SECTION */}
      <section className="relative border-b border-[#D9A64E]/20">

        <div className="absolute inset-0 bg-gradient-to-br from-[#24030D]/95 via-[#350817]/90 to-[#16040C]/95" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:px-10 lg:grid-cols-2 lg:py-28">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#E6B95F]/30 bg-gradient-to-r from-[#570B22]/60 to-[#16040C]/80 px-5 py-3 shadow-[0_0_35px_rgba(218,165,75,0.10)]">

              <Sparkles size={17} className="text-[#F4CA76]" />

              <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#F4CA76]">
                Explore Our Services
              </span>

            </div>

            <h1 className="mb-7 bg-gradient-to-r from-[#FFF1C9] via-[#F2C36E] to-[#D69A43] bg-clip-text text-5xl font-extrabold leading-tight tracking-tight text-transparent md:text-7xl">
              {service.title}
            </h1>

            <h2 className="mb-6 max-w-xl text-xl font-semibold leading-relaxed text-[#F7D89B] md:text-2xl">
              {service.subtitle}
            </h2>

            <p className="mb-10 max-w-xl text-base leading-8 text-[#F3DDE1] md:text-lg">
              {service.description}
            </p>

            <div className="flex flex-wrap gap-4">

              <a
                href="#consultation"
                className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#C78A32] via-[#F0C66F] to-[#C58A36] px-8 py-4 font-bold text-[#24030D] shadow-[0_10px_35px_rgba(210,157,65,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_45px_rgba(240,190,100,0.4)]"
              >
                Get Consultation

                <ArrowRight
                  size={20}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-xl border border-[#E8C178]/40 bg-gradient-to-r from-[#24030D] to-[#16040C] px-8 py-4 font-semibold text-[#FFE8BB] transition hover:border-[#F1C36B] hover:from-[#570B22] hover:to-[#24030D]"
              >
                <PhoneCall size={19} />
                Contact Us
              </Link>

            </div>

            {/* TRUST ELEMENTS */}
            <div className="mt-12 flex flex-wrap gap-7">

              <div className="flex items-center gap-2">
                <ShieldCheck className="text-[#E8B85D]" size={21} />

                <span className="text-sm text-[#F5DCE0]">
                  Personal Consultation
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Star
                  className="fill-[#E8B85D] text-[#E8B85D]"
                  size={19}
                />

                <span className="text-sm text-[#F5DCE0]">
                  Traditional Astrology
                </span>
              </div>

            </div>

          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 45, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="relative mx-auto w-full max-w-[560px]"
          >

            <div className="absolute -inset-3 rounded-[30px] bg-gradient-to-br from-[#D69A43]/40 via-[#570B22]/40 to-[#16040C]/70 blur-xl" />

            <div className="relative overflow-hidden rounded-[25px] border border-[#D9A64E]/40 bg-gradient-to-br from-[#24030D] to-[#16040C] p-2 shadow-[0_25px_80px_rgba(0,0,0,0.65)]">

              <img
                src={service.image}
                alt={service.title}
                className="h-[350px] w-full rounded-[19px] object-cover md:h-[490px]"
              />

              <div className="absolute inset-x-2 bottom-2 rounded-b-[19px] bg-gradient-to-t from-[#16040C] via-[#24030D]/80 to-transparent p-8 pt-24">

                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#F2C879]">
                  Traditional Astrology
                </p>

                <h3 className="mt-2 text-2xl font-bold text-white md:text-3xl">
                  {service.title}
                </h3>

              </div>

            </div>

          </motion.div>

        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="relative bg-gradient-to-b from-[#16040C] via-[#24030D] to-[#16040C] px-6 py-24 md:px-10">

        <div className="relative mx-auto max-w-7xl">

          <div className="mb-16 text-center">

            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-[0.3em] text-[#E9B75E]">
              ✦ Our Expertise ✦
            </span>

            <h2 className="text-3xl font-extrabold text-[#FFF0D5] md:text-5xl">
              How We Can Guide You
            </h2>

            <div className="mx-auto mt-6 h-1 w-28 rounded-full bg-gradient-to-r from-transparent via-[#E7B75F] to-transparent" />

          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {service.features.map((feature, index) => (

              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                className="group relative overflow-hidden rounded-2xl border border-[#DDAE60]/20 bg-gradient-to-br from-[#350817] via-[#24030D] to-[#16040C] p-7 shadow-[0_12px_35px_rgba(0,0,0,0.35)] transition-all duration-500 hover:-translate-y-2 hover:border-[#EBC274]/70 hover:shadow-[0_20px_50px_rgba(190,119,49,0.17)]"
              >

                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#DFAE55]/10 blur-3xl transition-all group-hover:bg-[#DFAE55]/25" />

                <div className="relative flex items-start gap-5">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E9BF70]/30 bg-gradient-to-br from-[#570B22] to-[#16040C] shadow-lg">

                    <CheckCircle2
                      className="text-[#F1C875]"
                      size={25}
                    />

                  </div>

                  <h3 className="pt-2 text-lg font-semibold leading-relaxed text-[#FFF0E2] transition-colors group-hover:text-[#F3CE86]">
                    {feature}
                  </h3>

                </div>

              </motion.div>

            ))}

          </div>

        </div>
      </section>

      {/* CONSULTATION SECTION */}
      <section
        id="consultation"
        className="relative overflow-hidden bg-gradient-to-br from-[#24030D] via-[#350817] to-[#16040C] px-6 py-24"
      >

        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#570B22]/30 blur-[110px]" />

        <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#24030D]/60 blur-[110px]" />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-[30px] border border-[#E6BC71]/30 bg-gradient-to-br from-[#350817] via-[#24030D] to-[#16040C] px-7 py-16 text-center shadow-[0_25px_80px_rgba(0,0,0,0.55)] md:px-16"
        >

          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#F0C36F] to-transparent" />

          <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#F0C36F]/40 bg-gradient-to-br from-[#570B22] to-[#16040C]">

            <Sparkles
              className="text-[#F4CE83]"
              size={32}
            />

          </div>

          <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-[#EFC778]">
            Personal Guidance
          </p>

          <h2 className="mb-6 text-3xl font-extrabold leading-tight text-[#FFF0D4] md:text-5xl">
            Need Personalized Guidance?
          </h2>

          <p className="mx-auto mb-10 max-w-2xl text-base leading-8 text-[#EBD4D9] md:text-lg">
            Contact us to discuss your concerns and explore traditional astrological guidance.
          </p>

          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#C68B35] via-[#F3CE80] to-[#D39A45] px-9 py-5 font-bold text-[#24030D] shadow-[0_10px_40px_rgba(220,165,75,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_50px_rgba(240,195,110,0.4)]"
          >

            <PhoneCall size={21} />

            Contact Now

            <ArrowRight
              size={20}
              className="transition-transform group-hover:translate-x-1"
            />

          </Link>

        </motion.div>
      </section>

    </main>
  );
}
