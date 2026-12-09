
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
  ArrowUpRight,
} from "lucide-react";

import { motion , type Variants} from "framer-motion";

import {
  phone_number,
  whatsapp_number,
  business_name,
} from "../Genaral/secret";

const services = [
  { id:"love",
    name: "Love Problems",
    short: "Love & Relationships",
    desc: "Are you facing difficulties in your love life or relationship? Do misunderstandings, family opposition, or communication gaps create distance between you and your loved one? Pandith Tulsidas offers traditional astrology guidance for people experiencing love and relationship challenges. Whether you are facing one-sided love, breakup situations, family objections to love marriage, or relationship conflicts, you can seek personal guidance based on your concerns. Every relationship has its own challenges, and understanding the situation is an important first step. Get guidance to find clarity, improve communication, and make thoughtful decisions about your future. Pandith Tulsidas provides individual attention and confidential consultations to help you understand your relationship concerns. Take the first step towards clarity and a better understanding of your love life.",
    img: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=85",
    number: "01",
    
  },
  {
     id:"marriage",
    
    name: "Marriage Issues",
    short: "Marriage Guidance",
    desc: "Are you facing challenges in your married life? Are frequent misunderstandings, family disputes, lack of communication, or relationship conflicts affecting your marriage? Pandith Tulsidas offers traditional astrology guidance for individuals experiencing marriage and family relationship difficulties. Whether you are facing delays in marriage, disagreements between husband and wife, family opposition, compatibility concerns, or separation-related challenges, you can seek personal guidance based on your situation. Every marriage goes through different phases, and understanding the root of a problem is an important step towards finding clarity. Get guidance to make thoughtful decisions and work towards a peaceful married life. Pandith Tulsidas provides individual attention and confidential consultations for your personal concerns. Take a positive step towards understanding your marriage and building a better future.",
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
    number: "02",
  },
  { id:"court",
    name: "Court Cases",
    short: "Legal Matters",
    desc: "Are you facing difficulties due to ongoing court cases or legal disputes? Are property disputes, family matters, financial disagreements, or other legal issues causing stress and uncertainty in your life? Pandith Tulsidas offers traditional astrology guidance to individuals experiencing challenges related to court cases and legal matters. Whether you are dealing with pending cases, property disputes, family court matters, or prolonged legal conflicts, you can approach Pandith Tulsidas for personalized spiritual guidance. He will help you understand your situation through traditional astrological practices and guide you towards a positive outlook. If you are worried about delays, uncertainty, or repeated obstacles in your legal matters, seek personal consultation and guidance. Pandith Tulsidas is here to listen to your concerns and provide traditional spiritual support. Take a step towards clarity and peace of mind.",
    img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=85",
    number: "03",
  },
  { 
    id:"finance",
    name: "Finance Problems",
    short: "Financial Guidance",
    desc: "Are you facing financial difficulties, debts, business losses, or unexpected money-related problems? Are financial struggles affecting your peace of mind and family life? Pandith Tulsidas offers traditional astrology guidance for individuals experiencing financial challenges. Whether you are dealing with increasing debts, business setbacks, financial instability, loan-related stress, or difficulties in managing money, you can seek personalized spiritual guidance based on your concerns. Through traditional astrological practices, Pandith Tulsidas helps you understand your situation and find clarity about possible ways forward. If financial obstacles are creating uncertainty in your life, seek personal consultation and guidance. Every financial situation is different, and making informed decisions is important. Take a positive step towards financial clarity, confidence, and peace of mind.",
    img: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=900&q=85",
    number: "04",
  },
  {
  
    name: "Education Guidance",
    short: "Education & Studies",
    desc: "Are you facing difficulties in your education or struggling to achieve your academic goals? Are poor concentration, lack of confidence, examination stress, or repeated setbacks affecting your studies? Pandith Tulsidas offers traditional astrology guidance for students experiencing educational challenges. Whether you are facing difficulties in remembering lessons, focusing on studies, choosing the right career path, or preparing for important examinations, you can seek personalized spiritual guidance. If educational obstacles are creating stress and uncertainty about your future, Pandith Tulsidas provides individual attention and traditional astrological guidance based on your concerns. Understanding your challenges and staying focused on your goals are important steps towards progress. Take a positive step towards building confidence, improving your approach to studies, and working towards a brighter future.",
    img: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=900&q=85",
    number: "05",
  },
  {
    name: "Career Growth",
    short: "Career Guidance",
    desc: "Are you facing obstacles in your career or struggling to achieve professional success? Are you experiencing delays in promotions, job opportunities, workplace challenges, or business growth? Pandith Tulsidas offers traditional astrology guidance for individuals seeking clarity and direction in their professional lives. Whether you are searching for a new job, facing career setbacks, experiencing workplace conflicts, planning a career change, or hoping to advance professionally, you can seek personalized spiritual guidance based on your concerns. Through traditional astrological practices, Pandith Tulsidas helps you understand your career-related concerns and explore a positive path forward. Get guidance to build confidence, overcome uncertainty, and make thoughtful career decisions. Take a positive step towards a brighter professional future with Pandith Tulsidas.",
    img: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85",
    number: "06",
  },
  {
    id:"future",
    name: "Future Predictions",
    short: "Horoscope Reading",
    desc: "Are you curious about what the future holds for you? Do you want clarity about your career, marriage, relationships, finances, family life, and personal growth? Pandith Tulsidas offers traditional astrology consultations to help you understand different aspects of your life through astrological guidance. Whether you are facing uncertainty about important decisions, wondering about upcoming opportunities, or looking for direction during challenging times, you can seek personalized future predictions based on your concerns. Traditional astrology can offer insights into planetary positions, horoscope details, and possible life trends. Get guidance to better understand potential opportunities and challenges ahead. Pandith Tulsidas provides individual attention and confidential consultations to help you approach your future with greater confidence and clarity. Take a step towards understanding your life journey and planning your future thoughtfully.",
    img: "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&w=900&q=85",
    number: "07",
  },
];

const fadeUp:Variants = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeLeft:Variants = {
  hidden: { opacity: 0, x: -65 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeRight:Variants = {
  hidden: { opacity: 0, x: 65 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeDown: Variants= {
  hidden: { opacity: 0, y: -40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const viewportSettings = {
  once: true,
  amount: 0.15,
};

export default function Services() {
  return (
    <main className="relative overflow-hidden bg-[#100A14] text-[#FFF1D2]">

      {/* BACKGROUND DECORATIONS */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#D09A39 1px, transparent 1px), linear-gradient(90deg, #D09A39 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[550px] w-[550px] rounded-full bg-[#642442]/25 blur-[130px]" />

      <div className="pointer-events-none absolute left-[-12%] top-[35%] h-[500px] w-[500px] rounded-full bg-[#54263C]/20 blur-[130px]" />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden px-5 pb-24 pt-20 md:px-8 md:pb-32 md:pt-28">

        <div className="pointer-events-none absolute -bottom-40 right-0 h-[450px] w-[450px] rounded-full bg-[#8B493D]/10 blur-[120px]" />

        <div className="relative z-10 mx-auto grid max-w-[1250px] items-center gap-16 lg:grid-cols-2 lg:gap-20">

          {/* HERO CONTENT */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            className="text-center lg:text-left"
          >

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D09A39]/30 bg-[#38202D]/70 px-5 py-3 shadow-lg shadow-black/20">
              <Sparkles className="h-4 w-4 text-[#E8BD68]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#E8BD68]">
                Our Services
              </span>
            </div>

            <h1 className="montserrat text-4xl font-extrabold leading-[1.2] tracking-tight text-[#FFF1D2] sm:text-5xl md:text-6xl">
              Traditional
              <span className="mt-2 block bg-gradient-to-r from-[#E8BD68] via-[#D09A39] to-[#A96A32] bg-clip-text text-transparent">
                Guidance For Life
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-[#D3C1B5] md:text-base lg:mx-0">
              Explore personalized astrology and spiritual guidance for
              relationships, marriage, career, family, business and
              important life decisions.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">

              <motion.a
                href={`https://wa.me/${whatsapp_number}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A96A32] via-[#D09A39] to-[#E8BD68] px-8 py-4 text-sm font-extrabold text-[#1A1014] shadow-xl shadow-[#D09A39]/20 transition-shadow hover:shadow-[#D09A39]/40"
              >
                <MessageCircle className="h-4 w-4" />
                Get Consultation
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>

              <motion.a
                href={`tel:${phone_number}`}
                whileHover={{ y: -5, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D09A39]/40 bg-[#38202D]/70 px-8 py-4 text-sm font-bold text-[#E8BD68] transition-all hover:border-[#E8BD68] hover:bg-[#54263C]"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </motion.a>

            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-5 text-[10px] font-semibold uppercase tracking-wider text-[#CDB9A7] lg:justify-start">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#D09A39]" />
                Personal Guidance
              </span>

              <span className="hidden h-4 w-px bg-[#D09A39]/30 sm:block" />

              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#D09A39]" />
                Private Consultation
              </span>
            </div>

          </motion.div>

          {/* HERO IMAGE */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            className="relative mx-auto w-full max-w-[520px]"
          >

            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#D09A39]/15 blur-[70px]" />

            <div className="absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#8B493D]/20 blur-[80px]" />

            <motion.div
              whileHover={{ scale: 1.025 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-[32px] border border-[#D09A39]/35 bg-[#241522] p-2 shadow-[0_30px_90px_rgba(0,0,0,0.45)]"
            >
              <div className="relative overflow-hidden rounded-[25px]">
                <img
                  src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1100&q=85"
                  alt="Peaceful spiritual guidance"
                  className="h-[340px] w-full object-cover sm:h-[440px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#100A14]/95 via-[#100A14]/10 to-transparent" />

                <div className="absolute bottom-8 left-7 right-7">
                  <div className="mb-3 flex items-center gap-2 text-[#E8BD68]">
                    <Sparkles className="h-4 w-4" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                      {business_name}
                    </span>
                  </div>

                  <h2 className="montserrat text-2xl font-bold leading-snug text-[#FFF1D2] sm:text-3xl">
                    Find Clarity In Your Journey
                  </h2>
                </div>
              </div>
            </motion.div>

            {/* FLOATING CARD */}
            <motion.div
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportSettings}
              transition={{ delay: 0.45, duration: 0.8 }}
              animate={{ y: [0, -8, 0] }}
              className="absolute -bottom-8 left-4 flex items-center gap-4 rounded-2xl border border-[#D09A39]/35 bg-gradient-to-br from-[#38202D] to-[#1A101B] p-4 shadow-2xl shadow-black/40 sm:-left-8"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D09A39]/30 bg-[#54263C]">
                <Star className="h-5 w-5 fill-[#E8BD68] text-[#E8BD68]" />
              </div>

              <div>
                <p className="text-sm font-extrabold text-[#FFF1D2]">
                  Personal Attention
                </p>
                <p className="mt-1 text-[10px] text-[#CDB9A7]">
                  Guidance For Your Concerns
                </p>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="relative border-y border-[#D09A39]/10 bg-gradient-to-b from-[#160D16] via-[#21101D] to-[#100A14] px-5 py-24 md:px-8 md:py-32">

        <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-[#642442]/15 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-[1250px]">

          {/* SECTION HEADING */}
          <motion.div
            variants={fadeDown}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            className="mx-auto mb-16 max-w-2xl text-center"
          >

            <div className="mb-5 inline-flex items-center gap-3 text-[#D09A39]">
              <span className="h-px w-9 bg-[#D09A39]/50" />
              <Sparkles className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em]">
                Areas Of Guidance
              </span>
              <Sparkles className="h-4 w-4" />
              <span className="h-px w-9 bg-[#D09A39]/50" />
            </div>

            <h2 className="montserrat text-3xl font-extrabold text-[#FFF1D2] md:text-5xl">
              How Can We Help You?
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#CDB9A7]">
              Discover our range of traditional astrology and spiritual
              guidance services for different aspects of life.
            </p>

            <div className="mx-auto mt-7 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#8B493D] via-[#E8BD68] to-[#A96A32]" />

          </motion.div>

          {/* SERVICE CARDS */}
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {services.map((service, index) => (
              <motion.article
                id={service.id}
                key={service.name}
                initial={{
                  opacity: 0,
                  y: 55,
                  x: index % 2 === 0 ? -20 : 20,
                  scale: 0.96,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  x: 0,
                  scale: 1,
                }}
                viewport={viewportSettings}
                transition={{
                  duration: 0.7,
                  delay: (index % 3) * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
                className="group relative overflow-hidden rounded-[26px] border border-[#D09A39]/20 bg-gradient-to-br from-[#38202D] via-[#241522] to-[#160D16] shadow-[0_15px_45px_rgba(0,0,0,0.25)] transition-all duration-500 hover:border-[#D09A39]/60 hover:shadow-[0_25px_60px_rgba(0,0,0,0.4)]"
              >

                {/* CARD GLOW */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#D09A39]/0 blur-[80px] transition-all duration-700 group-hover:bg-[#D09A39]/15" />

                {/* IMAGE */}
                <div className="relative h-[245px] overflow-hidden">

                  <motion.img
                    src={service.img}
                    alt={service.name}
                    loading="lazy"
                    whileHover={{ scale: 1.09 }}
                    transition={{ duration: 0.7 }}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#100A14] via-[#100A14]/20 to-transparent" />

                  {/* NUMBER */}
                  <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#E8BD68]/40 bg-[#21101D]/90 shadow-lg backdrop-blur-md">
                    <span className="text-xs font-extrabold text-[#E8BD68]">
                      {service.number}
                    </span>
                  </div>

                  {/* IMAGE TITLE */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#E8BD68]">
                      {service.short}
                    </p>

                    <h3 className="montserrat text-2xl font-extrabold text-[#FFF1D2]">
                      {service.name}
                    </h3>
                  </div>

                  {/* HOVER ICON */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#E8BD68]/40 bg-[#21101D]/90 text-[#E8BD68] shadow-lg"
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </motion.div>

                </div>

                {/* CARD CONTENT */}
                <div className="relative p-6">

                  <p className="min-h-[84px] text-[13px] leading-7 text-[#D3C1B5]">
                    {service.desc}
                  </p>

                  <div className="my-5 h-px bg-gradient-to-r from-transparent via-[#D09A39]/35 to-transparent" />

                  <div className="mb-5 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#D09A39]" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#E8BD68]">
                      Personalized Consultation
                    </span>
                  </div>

                  {/* BUTTONS */}
                  <div className="grid grid-cols-2 gap-3">

                    <motion.a
                      href={`tel:${phone_number}`}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#A96A32] to-[#D09A39] py-3.5 text-xs font-extrabold text-[#1A1014] shadow-lg shadow-[#D09A39]/10 transition-all hover:shadow-[#D09A39]/30"
                    >
                      <Phone className="h-4 w-4" />
                      Call Now
                    </motion.a>

                    <motion.a
                      href={`https://wa.me/${whatsapp_number}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center justify-center gap-2 rounded-xl border border-[#D09A39]/35 bg-[#38202D] py-3.5 text-xs font-bold text-[#E8BD68] transition-all hover:border-[#E8BD68] hover:bg-[#54263C]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </motion.a>

                  </div>
                </div>

              </motion.article>
            ))}

          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="relative overflow-hidden px-5 py-24 md:px-8 md:py-32">

        <div className="absolute inset-0 bg-gradient-to-br from-[#21101D] via-[#38202D] to-[#160D16]" />

        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#D09A39]/10 blur-[110px]" />

        <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[#642442]/25 blur-[110px]" />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          className="relative z-10 mx-auto max-w-4xl text-center"
        >

          <motion.div
            whileHover={{ rotate: 12, scale: 1.1 }}
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D09A39]/40 bg-gradient-to-br from-[#54263C] to-[#21101D] shadow-xl shadow-black/30"
          >
            <Sparkles className="h-7 w-7 text-[#E8BD68]" />
          </motion.div>

          <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.25em] text-[#E8BD68]">
            {business_name}
          </p>

          <h2 className="montserrat mt-4 text-3xl font-extrabold leading-tight text-[#FFF1D2] md:text-5xl">
            Let's Talk About Your Concerns
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#D3C1B5]">
            Connect with us for a private consultation and personalized
            traditional guidance.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">

            <motion.a
              href={`tel:${phone_number}`}
              whileHover={{ y: -5, scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A96A32] via-[#D09A39] to-[#E8BD68] px-9 py-4 text-sm font-extrabold text-[#1A1014] shadow-xl shadow-[#D09A39]/20"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </motion.a>

            <motion.a
              href={`https://wa.me/${whatsapp_number}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -5, scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D09A39]/40 bg-[#38202D]/80 px-9 py-4 text-sm font-bold text-[#E8BD68] transition-all hover:border-[#E8BD68] hover:bg-[#54263C]"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
              <ArrowRight className="h-4 w-4" />
            </motion.a>

          </div>

        </motion.div>
      </section>

    </main>
  );
}
