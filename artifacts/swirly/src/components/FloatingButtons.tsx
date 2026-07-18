import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { SiWhatsapp, SiInstagram, SiFacebook } from "react-icons/si";
import { useState, useEffect } from "react";

export function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 items-end pointer-events-none">
      <div className="flex flex-col gap-3 pointer-events-auto">
        <a 
          href="https://www.facebook.com/people/Swirly/61590129387961/" 
          target="_blank" 
          rel="noreferrer"
          className="w-12 h-12 bg-[#1877F2] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
          aria-label="Facebook"
        >
          <SiFacebook className="w-5 h-5" />
        </a>
        <a 
          href="https://www.instagram.com/swirly.pk/" 
          target="_blank" 
          rel="noreferrer"
          className="w-12 h-12 bg-gradient-to-tr from-[#fd5949] to-[#d6249f] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
          aria-label="Instagram"
        >
          <SiInstagram className="w-5 h-5" />
        </a>
        <a 
          href="https://wa.me/923037257773" 
          target="_blank" 
          rel="noreferrer"
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
          aria-label="WhatsApp"
        >
          <SiWhatsapp className="w-7 h-7" />
        </a>
      </div>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            onClick={scrollToTop}
            className="w-12 h-12 bg-foreground text-background rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform mt-2 pointer-events-auto"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
