import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const scrollToMenu = () => {
    const element = document.querySelector("#menu");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      window.scrollTo({
        top: elementRect - bodyRect - offset,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="home" className="relative min-h-[90vh] md:min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background decoration elements */}
      <div className="absolute top-20 -left-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 -right-20 w-80 h-80 bg-secondary/20 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 md:px-6 z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-6 text-center md:text-left pt-12 md:pt-0"
          >
            <div className="inline-block mx-auto md:mx-0 w-fit">
              <span className="px-4 py-1.5 rounded-full bg-secondary/15 text-secondary text-sm font-bold tracking-wide uppercase">
                Premium Dessert Boutique
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-black leading-tight text-foreground">
              Happiness in <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Every Swirl
              </span> 🍦
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto md:mx-0 font-medium">
              Fresh, creamy, premium soft serve made with love. Experience the most instagrammable desserts in town.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mt-4">
              <Button 
                size="lg" 
                onClick={scrollToMenu}
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full h-14 px-8 text-lg font-bold shadow-lg hover:shadow-xl transition-all"
              >
                Order Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={scrollToMenu}
                className="rounded-full h-14 px-8 text-lg font-bold border-2"
              >
                Explore Menu
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.4, type: "spring" }}
            className="relative mx-auto md:ml-auto w-full max-w-md lg:max-w-lg"
          >
            {/* Main Hero Image */}
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/5] transform -rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent z-10 mix-blend-overlay" />
              <img 
                src="/assets/gallery-1.jpg" 
                alt="Swirly Soft Serve Cone" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -15, 0] }} 
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-8 -left-8 bg-card p-4 rounded-2xl shadow-xl z-20 border border-border"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">⭐</span>
                <div>
                  <p className="font-bold text-sm">Top Rated</p>
                  <p className="text-xs text-muted-foreground">Premium Quality</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 15, 0] }} 
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-12 -right-8 w-24 h-24 rounded-full bg-secondary/20 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-lg z-20"
            >
              <img src="/assets/logo.png" alt="Swirly" className="w-16 h-16 object-contain" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
