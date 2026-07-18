import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 z-10 relative">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative">
              <img 
                src="/assets/gallery-5.jpg" 
                alt="Swirly Experience" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-10 left-10 right-10 text-white">
                <p className="font-display font-bold text-2xl leading-tight">
                  "Every swirl tells a story of passion and quality."
                </p>
              </div>
            </div>
            
            {/* Floating badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-8 top-20 bg-card rounded-2xl p-4 shadow-xl border border-border"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-2xl">
                  ✨
                </div>
                <div>
                  <p className="font-bold font-display leading-none">Premium</p>
                  <p className="text-sm text-muted-foreground">Ingredients</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-block">
              <span className="px-4 py-1.5 rounded-full bg-primary/15 text-primary text-sm font-bold tracking-wide uppercase">
                Our Story
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-display font-black text-foreground">
              Swirly believes every swirl brings happiness.
            </h2>
            
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                We serve premium soft serve crafted with quality ingredients and delicious toppings, making every visit memorable. What started as a small dream to redefine the ice cream experience in Pakistan has grown into a beloved boutique destination.
              </p>
              <p>
                From our crispy wafer cones to our rich, velvety chocolate fudge, every element is carefully selected. We don't just serve ice cream; we serve moments of joy, perfectly swirled and beautifully presented.
              </p>
            </div>
            
            <div className="pt-4">
              <Button 
                size="lg" 
                className="bg-foreground text-background hover:bg-foreground/90 rounded-full h-14 px-8 text-lg font-bold"
              >
                Join our Journey
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
