
import { motion } from "motion/react";
import { MessageCircle, Phone } from "lucide-react";
import { phone_number, whatsapp_number } from "./secret";

const CallToAction = () => {
  return (
    <div className="fixed bottom-5 left-0 z-50 flex w-full items-center justify-between px-5 md:hidden pointer-events-none">

      <WhatsappBtn />

      <CallBtn />

    </div>
  );
};

export default CallToAction;

// WHATSAPP BUTTON
const WhatsappBtn = () => {
  return (
    <motion.a
      href={`https://wa.me/${whatsapp_number}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="pointer-events-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-[#25D366] to-[#128C4A] text-white shadow-[0_5px_20px_rgba(37,211,102,0.35)]"
      animate={{
        y: [0, -3, 0],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      whileTap={{ scale: 0.88 }}
      whileHover={{ scale: 1.1 }}
    >
      <MessageCircle size={32} strokeWidth={2.5} />
    </motion.a>
  );
};

// CALL BUTTON
const CallBtn = () => {
  return (
    <motion.a
      href={`tel:${phone_number}`}
      aria-label="Call now"
      className="pointer-events-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#F1CE7C]/40 bg-gradient-to-br from-[#D9A64D] to-[#A86B24] text-[#24030D] shadow-[0_5px_20px_rgba(217,166,77,0.35)]"
      animate={{
        y: [0, -3, 0],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 0.3,
      }}
      whileTap={{ scale: 0.88 }}
      whileHover={{ scale: 1.1 }}
    >
      <Phone size={32} strokeWidth={2.5} />
    </motion.a>
  );
};
