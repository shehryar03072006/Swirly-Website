import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";

const galleryImages = [
  { id: 1, src: "/assets/gallery-1.jpg", alt: "Soft Serve Cone on Turquoise", span: "col-span-1 row-span-2" },
  { id: 2, src: "/assets/gallery-2.jpg", alt: "Chocolate Sundae on Pink", span: "col-span-1 row-span-1" },
  { id: 3, src: "/assets/gallery-3.jpg", alt: "Oreo Soft Serve", span: "col-span-1 row-span-1" },
  { id: 4, src: "/assets/gallery-4.jpg", alt: "Sprinkles Cup", span: "col-span-1 row-span-2" },
  { id: 5, src: "/assets/gallery-5.jpg", alt: "Ice Cream against split background", span: "col-span-1 row-span-1" },
  { id: 6, src: "/assets/gallery-6.jpg", alt: "Caramel Sundae on Marble", span: "col-span-2 row-span-1" },
];

export function Gallery() {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-20 md:py-32 bg-accent/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display font-black text-foreground mb-4">
            A Feast for the Eyes
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our instagram-worthy creations are almost too beautiful to eat. Almost.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[250px]">
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-3xl overflow-hidden group cursor-pointer ${img.span || ""}`}
              onClick={() => setSelectedImg(img.src)}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-12 h-12 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white">
                  <ZoomIn className="w-6 h-6" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 bg-black/90 z-[200] flex items-center justify-center p-4"
          >
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute top-6 right-6 text-white hover:bg-white/20 rounded-full"
              onClick={() => setSelectedImg(null)}
            >
              <X className="w-8 h-8" />
            </Button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImg}
              alt="Gallery Zoom"
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
