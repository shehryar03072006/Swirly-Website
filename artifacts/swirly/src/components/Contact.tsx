import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { SiInstagram, SiFacebook, SiWhatsapp } from "react-icons/si";

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-card relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-8"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-black text-foreground mb-4">
                Visit Us
              </h2>
              <p className="text-muted-foreground text-lg">
                Come experience the magic in person. We'd love to serve you!
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 text-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Location</h4>
                  <p className="text-muted-foreground mt-1">
                    123 Dessert Boulevard, Phase 4<br />
                    Lahore, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 text-primary">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Business Hours</h4>
                  <p className="text-muted-foreground mt-1">
                    Mon–Sun: 12:00 PM – 11:00 PM
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 text-primary">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Contact</h4>
                  <p className="text-muted-foreground mt-1">
                    <a href="tel:03037257773" className="hover:text-primary transition-colors">0303 7257773</a>
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex gap-4">
              <a 
                href="https://wa.me/923037257773" 
                target="_blank" 
                rel="noreferrer"
                className="w-12 h-12 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-white rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
              >
                <SiWhatsapp className="w-5 h-5" />
              </a>
              <a 
                href="https://www.instagram.com/swirly.pk/" 
                target="_blank" 
                rel="noreferrer"
                className="w-12 h-12 bg-[#E1306C]/10 text-[#E1306C] hover:bg-gradient-to-tr hover:from-[#fd5949] hover:to-[#d6249f] hover:text-white rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
              >
                <SiInstagram className="w-5 h-5" />
              </a>
              <a 
                href="https://www.facebook.com/people/Swirly/61590129387961/" 
                target="_blank" 
                rel="noreferrer"
                className="w-12 h-12 bg-[#1877F2]/10 text-[#1877F2] hover:bg-[#1877F2] hover:text-white rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
              >
                <SiFacebook className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="bg-muted/50 rounded-3xl overflow-hidden border border-border shadow-inner min-h-[400px] flex items-center justify-center relative"
          >
            {/* TODO: replace with Google Maps embed URL */}
            <div className="text-center p-8">
              <MapPin className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
              <p className="text-muted-foreground font-medium">Interactive Map Integration</p>
              <p className="text-sm text-muted-foreground/70">123 Dessert Boulevard, Lahore</p>
            </div>
            
            {/* Visual placeholder for map */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
