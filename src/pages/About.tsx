
import {
  Award,
  BookOpen,
  Heart,
  Sparkles,
  ShieldCheck,
  ArrowDown,
} from "lucide-react";

import { motion , type Variants } from "framer-motion";

import {
  business_name,
  person_name,
} from "../Genaral/secret";

const viewportSettings = {
  once: true,
  amount: 0.15,
};

// const fadeUp:Variants = {
//   hidden: { opacity: 0, y: 40 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.75, ease: "easeOut" },
//   },
// };

const fadeLeft:Variants = {
  hidden: { opacity: 0, x: -55 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.85, ease: "easeOut" },
  },
};

const fadeRight:Variants = {
  hidden: { opacity: 0, x: 55 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.85, ease: "easeOut" },
  },
};

const fadeDown:Variants = {
  hidden: { opacity: 0, y: -35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function About() {
  return (
    <main className="relative overflow-hidden bg-[#100A14] text-[#FFF1D2]">

      {/* BACKGROUND */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#D09A39 1px, transparent 1px), linear-gradient(90deg, #D09A39 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#642442]/25 blur-[130px]" />

      <div className="pointer-events-none absolute -left-40 top-[650px] h-[450px] w-[450px] rounded-full bg-[#8B493D]/15 blur-[120px]" />

      <div className="pointer-events-none absolute right-1/3 top-[1100px] h-72 w-72 rounded-full bg-[#D09A39]/10 blur-[100px]" />

      {/* HERO */}
      <section className="relative px-5 pb-20 pt-20 md:px-8 md:pb-28 md:pt-28">

        <div className="mx-auto max-w-[1250px]">

          {/* INTRO */}
          <motion.div
            variants={fadeDown}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            className="mx-auto mb-16 max-w-3xl text-center md:mb-20"
          >

            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#D09A39]" />

              <Sparkles className="h-4 w-4 text-[#E8BD68]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8BD68]">
                About Us
              </span>

              <Sparkles className="h-4 w-4 text-[#E8BD68]" />

              <span className="h-px w-10 bg-[#D09A39]" />
            </div>

            <h1 className="montserrat text-3xl font-extrabold leading-[1.2] tracking-tight text-[#FFF1D2] sm:text-4xl md:text-5xl lg:text-6xl">
              Tradition, Experience
              <span className="mt-2 block bg-gradient-to-r from-[#E8BD68] via-[#D09A39] to-[#A96A32] bg-clip-text text-transparent">
                & Spiritual Guidance
              </span>
            </h1>

            <div className="my-7 flex items-center justify-center gap-3">
              <span className="h-px w-14 bg-[#D09A39]/60 md:w-20" />
              <span className="h-2 w-2 rotate-45 bg-[#E8BD68]" />
              <span className="h-px w-14 bg-[#D09A39]/60 md:w-20" />
            </div>

            <p className="open-sans text-sm leading-8 text-[#D3C1B5] md:text-base">
              Learn more about{" "}
              <span className="font-bold text-[#E8BD68]">
                {person_name}
              </span>{" "}
              and the traditional approach behind{" "}
              <span className="font-bold text-[#E8BD68]">
                {business_name}
              </span>.
            </p>

          </motion.div>

          {/* MAIN CONTENT */}
          <div className="grid items-stretch gap-8 lg:grid-cols-[0.85fr_1.15fr]">

            {/* PROFILE CARD */}
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
              className="group relative overflow-hidden rounded-[32px] border border-[#D09A39]/25 bg-gradient-to-br from-[#38202D] via-[#241522] to-[#130D16] p-5 shadow-[0_25px_70px_rgba(0,0,0,0.35)] sm:p-7"
            >

              <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#D09A39]/10 blur-[80px]" />

              <div className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-[#8B493D]/15 blur-[80px]" />

              <div className="relative">

                {/* PROFILE HEADER */}
                <div className="mb-7 flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#E8BD68]">
                      The Guide
                    </p>
                    <div className="mt-2 h-px w-9 bg-[#D09A39]" />
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D09A39]/30 bg-[#D09A39]/10">
                    <Sparkles className="h-4 w-4 text-[#E8BD68]" />
                  </div>
                </div>

                {/* PROFILE IMAGE */}
                <div className="relative mx-auto max-w-[420px]">

                  <div className="absolute -inset-2 rounded-[30px] border border-[#D09A39]/30" />
                  <div className="absolute -inset-5 rounded-[36px] border border-[#D09A39]/10" />

                  <motion.div
                    whileHover={{ scale: 1.025 }}
                    transition={{ duration: 0.5 }}
                    className="relative overflow-hidden rounded-[26px] border border-[#D09A39]/25"
                  >
                    <img
                      src="https://i.pinimg.com/736x/a3/5c/03/a35c032154b6c4b476049fdda73ee6a8.jpg"
                      alt={person_name}
                      className="h-[380px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] sm:h-[440px]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#100A14] via-[#100A14]/15 to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                      <div className="mb-3 flex items-center gap-2">
                        <span className="h-px w-7 bg-[#E8BD68]" />

                        <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#E8BD68]">
                          Astrology & Spiritual Guidance
                        </p>
                      </div>

                      <h2 className="montserrat text-2xl font-extrabold text-[#FFF1D2] sm:text-3xl">
                        {person_name}
                      </h2>
                    </div>
                  </motion.div>
                </div>

                {/* PROFILE STATS */}
                <div className="mt-9 grid grid-cols-2 gap-4">

                  <motion.div
                    whileHover={{ y: -5 }}
                    className="rounded-2xl border border-[#D09A39]/20 bg-[#100A14]/50 p-4 text-center transition-colors hover:border-[#D09A39]/50"
                  >
                    <Award className="mx-auto h-5 w-5 text-[#E8BD68]" />

                    <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#B9A38A]">
                      Experience
                    </p>

                    <p className="mt-1 text-sm font-bold text-[#FFF1D2]">
                      Traditional
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -5 }}
                    className="rounded-2xl border border-[#D09A39]/20 bg-[#100A14]/50 p-4 text-center transition-colors hover:border-[#D09A39]/50"
                  >
                    <Heart className="mx-auto h-5 w-5 text-[#E8BD68]" />

                    <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#B9A38A]">
                      Approach
                    </p>

                    <p className="mt-1 text-sm font-bold text-[#FFF1D2]">
                      Personal
                    </p>
                  </motion.div>

                </div>

                {/* TRUST LINE */}
                <div className="mt-6 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.15em] text-[#B9A38A]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#E8BD68]" />
                  Private • Personal • Traditional
                </div>

              </div>
            </motion.div>

            {/* STORY CARD */}
            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
              className="relative overflow-hidden rounded-[32px] border border-[#D09A39]/25 bg-gradient-to-br from-[#38202D] via-[#241522] to-[#160D16] p-7 shadow-[0_20px_60px_rgba(0,0,0,0.3)] md:p-10 lg:p-12"
            >

              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#D09A39]/10 blur-[70px]" />

              <div className="relative">

                {/* LABEL */}
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D09A39]/30 bg-[#D09A39]/10 px-4 py-2">
                  <BookOpen className="h-3.5 w-3.5 text-[#E8BD68]" />

                  <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#E8BD68]">
                    Our Story
                  </span>
                </div>

                {/* HEADING */}
                <h2 className="montserrat mt-7 text-3xl font-extrabold leading-tight text-[#FFF1D2] md:text-4xl">
                  About{" "}
                  <span className="bg-gradient-to-r from-[#E8BD68] to-[#D09A39] bg-clip-text text-transparent">
                    {person_name}
                  </span>
                </h2>

                <div className="mt-6 flex items-center gap-2">
                  <span className="h-[2px] w-12 bg-[#D09A39]" />
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#E8BD68]" />
                </div>

               

{/* EXPANDED ABOUT STORY */}

<div className="mt-8 space-y-7 open-sans text-sm leading-8 text-[#D3C1B5] md:text-[15px] md:leading-9">

  {/* INTRODUCTION */}
  <div>
    <h3 className="mb-3 text-xl font-bold text-[#FFF1D2] md:text-2xl">
      A Journey Into Traditional Astrology
    </h3>

    <p>
      <span className="font-bold text-[#E8BD68]">
        {person_name}
      </span>{" "}
      is dedicated to traditional astrology consultation and
      spiritual guidance, offering individuals an opportunity
      to explore important questions and concerns in their
      personal lives. Astrology has long been a part of
      traditional knowledge and cultural practices, providing
      people with a framework through which they explore
      planetary influences, personal experiences and different
      stages of life.
    </p>

    <p className="mt-4">
      Through{" "}
      <span className="font-bold text-[#E8BD68]">
        {business_name}
      </span>
      , the focus is on combining traditional astrological
      perspectives with personal attention, thoughtful
      communication and an understanding of individual
      circumstances. Every person has a different journey,
      different expectations and different challenges.
      Therefore, every consultation deserves an attentive
      and respectful approach.
    </p>
  </div>

  {/* OUR PHILOSOPHY */}
  <div className="border-l-2 border-[#D09A39]/50 pl-5">
    <h3 className="mb-3 text-lg font-bold text-[#E8BD68] md:text-xl">
      Our Philosophy & Approach
    </h3>

    <p>
      We believe that meaningful guidance begins with listening.
      Understanding a person's concerns, personal background
      and expectations is an important part of every consultation.
      Rather than treating every situation in the same way,
      our approach emphasizes individual attention and
      traditional perspectives relevant to each person's
      circumstances.
    </p>

    <p className="mt-4">
      Our philosophy is built around respect, patience,
      confidentiality and clear communication. People should
      feel comfortable discussing their concerns and asking
      questions without fear of judgment. We aim to provide
      a welcoming consultation experience where individuals
      can explore their concerns and consider their options
      with greater understanding.
    </p>
  </div>

  {/* LOVE & RELATIONSHIP */}
  <div>
    <h3 className="mb-3 text-lg font-bold text-[#E8BD68] md:text-xl">
      Love, Relationships & Emotional Concerns
    </h3>

    <p>
      Relationships are an important part of human life.
      Love, trust, emotional connection and mutual understanding
      help create meaningful relationships, but misunderstandings,
      communication difficulties and changing circumstances
      can sometimes create challenges between partners.
    </p>

    <p className="mt-4">
      Individuals experiencing relationship confusion, separation,
      emotional distance, compatibility concerns or difficulties
      with their partners may seek personal astrology consultation.
      Through traditional astrological perspectives, we help
      individuals explore relationship-related questions,
      understand their circumstances and reflect on possible
      ways forward.
    </p>

    <p className="mt-4">
      Our consultations also address concerns relating to past
      relationships, new relationships, love marriage and
      relationship compatibility. Every situation is different,
      and our approach is to understand each concern with
      sensitivity, care and respect.
    </p>
  </div>

  {/* MARRIAGE */}
  <div>
    <h3 className="mb-3 text-lg font-bold text-[#E8BD68] md:text-xl">
      Marriage Compatibility & Family Life
    </h3>

    <p>
      Marriage represents an important commitment involving
      understanding, responsibility, trust and cooperation.
      Couples may experience different challenges throughout
      their married lives, including disagreements, family
      interference, communication gaps, compatibility concerns
      and emotional misunderstandings.
    </p>

    <p className="mt-4">
      Traditional astrology consultation can offer perspectives
      on marriage compatibility, horoscope matching, marital
      concerns and important relationship decisions. Individuals
      seeking guidance before marriage or during difficult
      periods of married life can discuss their circumstances
      through a personal consultation.
    </p>

    <p className="mt-4">
      We also understand that family relationships can be
      complicated. Our approach is to listen carefully,
      understand different perspectives and offer thoughtful
      guidance while encouraging mutual respect and healthy
      communication.
    </p>
  </div>

  {/* FAMILY */}
  <div>
    <h3 className="mb-3 text-lg font-bold text-[#E8BD68] md:text-xl">
      Family Relationships & Personal Matters
    </h3>

    <p>
      Family is an important foundation in many people's lives.
      Differences in opinions, financial responsibilities,
      misunderstandings and generational differences can
      sometimes affect relationships between family members.
      These circumstances may create emotional pressure
      and uncertainty.
    </p>

    <p className="mt-4">
      Through individual consultation, people can discuss
      family-related concerns, relationship difficulties,
      household disagreements and other personal matters.
      Our objective is to understand the situation and provide
      traditional perspectives in a supportive and respectful
      environment.
    </p>
  </div>

  {/* CAREER */}
  <div>
    <h3 className="mb-3 text-lg font-bold text-[#E8BD68] md:text-xl">
      Career, Business & Financial Guidance
    </h3>

    <p>
      Professional life brings different responsibilities,
      decisions and expectations. Individuals may experience
      uncertainty regarding career opportunities, employment,
      business development, financial planning and professional
      growth.
    </p>

    <p className="mt-4">
      Traditional astrology consultation offers another
      perspective for people who wish to explore career-related
      and business-related questions. Discussions may include
      professional changes, business decisions, financial
      concerns, workplace challenges and future aspirations.
    </p>

    <p className="mt-4">
      We believe that personal decisions should be approached
      thoughtfully. Astrology consultation can be considered
      alongside practical planning, informed decision-making
      and professional advice where appropriate.
    </p>
  </div>

  {/* SPIRITUAL */}
  <div>
    <h3 className="mb-3 text-lg font-bold text-[#E8BD68] md:text-xl">
      Spiritual Knowledge & Traditional Practices
    </h3>

    <p>
      Spirituality and traditional practices have an important
      place in many cultures. People often explore spiritual
      knowledge as a way of connecting with their traditions,
      reflecting on their lives and finding personal peace.
    </p>

    <p className="mt-4">
      Depending on individual interests and beliefs,
      consultations may include discussions about traditional
      prayers, pujas, mantras, Vastu principles, spiritual
      practices and related cultural traditions.
    </p>

    <p className="mt-4">
      Every person's beliefs and spiritual preferences deserve
      respect. Our approach is to provide guidance in a way
      that considers individual values, traditions and
      personal comfort.
    </p>
  </div>

  {/* ALL RELIGIONS */}
  <div className="rounded-2xl border border-[#D09A39]/20 bg-[#100A14]/50 p-5 sm:p-7">
    <h3 className="mb-4 text-lg font-bold text-[#E8BD68] md:text-xl">
      Guidance With Respect For Every Community
    </h3>

    <p>
      We welcome people from Hindu, Muslim, Christian and
      all other communities. We understand that people come
      from different cultural backgrounds and hold different
      personal beliefs and traditions.
    </p>

    <p className="mt-4">
      Every individual deserves to be treated with dignity,
      understanding and equal respect. Our consultation
      approach is based on listening to personal concerns,
      understanding individual expectations and maintaining
      a welcoming environment for everyone.
    </p>

    <p className="mt-4">
      We believe that respect and understanding should always
      come before differences in background, culture or
      personal beliefs.
    </p>
  </div>

  {/* PERSONAL CONSULTATION */}
  <div>
    <h3 className="mb-3 text-lg font-bold text-[#E8BD68] md:text-xl">
      Personal Attention & Confidential Consultation
    </h3>

    <p>
      Every consultation is an opportunity to understand
      an individual's concerns in greater detail. We recognize
      that personal matters can sometimes be difficult to
      discuss, which is why a respectful and comfortable
      communication experience is important.
    </p>

    <p className="mt-4">
      Our approach emphasizes listening, understanding
      individual circumstances and discussing relevant
      traditional astrological perspectives. We value
      confidentiality and aim to handle personal discussions
      with sensitivity and discretion.
    </p>
  </div>

  {/* OUR COMMITMENT */}
  <div className="border-t border-[#D09A39]/20 pt-7">
    <h3 className="mb-3 text-xl font-bold text-[#FFF1D2] md:text-2xl">
      Our Commitment To Every Individual
    </h3>

    <p>
      At{" "}
      <span className="font-bold text-[#E8BD68]">
        {business_name}
      </span>
      , our purpose is to make traditional astrology
      consultation accessible to people seeking personal
      guidance and spiritual perspectives. We value every
      conversation and believe that each individual deserves
      attention, understanding and a respectful approach.
    </p>

    <p className="mt-4">
      Whether your concerns relate to love, marriage,
      relationships, family, career, business or spirituality,
      we welcome the opportunity to understand your situation
      and discuss traditional perspectives that may help
      you reflect on your circumstances.
    </p>

    <p className="mt-4">
      Our commitment is rooted in traditional knowledge,
      meaningful communication, personal attention and
      respect for every individual. We believe that guidance
      should encourage understanding, thoughtful decisions
      and a positive approach towards life's challenges.
    </p>
  </div>

</div>



                {/* BOTTOM QUOTE */}
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportSettings}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="mt-10 border-t border-[#D09A39]/20 pt-7"
                >
                  <div className="flex items-start gap-3">
                    <Sparkles className="mt-1 h-4 w-4 shrink-0 text-[#E8BD68]" />

                    <p className="text-xs italic leading-7 text-[#CDB9A7]">
                      A thoughtful approach rooted in traditional wisdom,
                      personal attention and respectful guidance.
                    </p>
                  </div>
                </motion.div>

              </div>
            </motion.div>

          </div>

          {/* SCROLL INDICATOR */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportSettings}
            transition={{ duration: 0.7 }}
            className="mt-16 flex flex-col items-center gap-3 text-[#B9A38A]"
          >
            <span className="text-[9px] font-semibold uppercase tracking-[0.25em]">
              Discover More
            </span>

            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ArrowDown className="h-4 w-4 text-[#E8BD68]" />
            </motion.div>
          </motion.div>

        </div>
      </section>

    </main>
  );
}
