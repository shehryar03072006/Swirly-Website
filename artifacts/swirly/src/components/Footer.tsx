import { Link } from "wouter";
import { SiWhatsapp, SiInstagram, SiFacebook } from "react-icons/si";

export function Footer() {
  const scrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-background pt-20 pb-10 border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <img src="/assets/logo.png" alt="Swirly Logo" className="h-10 w-10 object-contain drop-shadow-sm" />
              <span className="font-display font-bold text-2xl text-foreground tracking-tight">Swirly</span>
            </div>
            <p className="text-muted-foreground max-w-sm mb-6">
              Premium soft serve crafted with love. Experience happiness in every swirl at our modern dessert boutique.
            </p>
            <div className="flex gap-4">
              <a href="https://wa.me/923037257773" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-[#25D366] transition-colors">
                <SiWhatsapp className="w-6 h-6" />
                <span className="sr-only">WhatsApp</span>
              </a>
              <a href="https://www.instagram.com/swirly.pk/" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-[#E1306C] transition-colors">
                <SiInstagram className="w-6 h-6" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="https://www.facebook.com/people/Swirly/61590129387961/" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-[#1877F2] transition-colors">
                <SiFacebook className="w-6 h-6" />
                <span className="sr-only">Facebook</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold font-display text-lg mb-6 text-foreground">Quick Links</h4>
            <ul className="space-y-4">
              <li><button onClick={() => scrollTo('#home')} className="text-muted-foreground hover:text-primary transition-colors">Home</button></li>
              <li><button onClick={() => scrollTo('#menu')} className="text-muted-foreground hover:text-primary transition-colors">Menu</button></li>
              <li><button onClick={() => scrollTo('#gallery')} className="text-muted-foreground hover:text-primary transition-colors">Gallery</button></li>
              <li><button onClick={() => scrollTo('#about')} className="text-muted-foreground hover:text-primary transition-colors">About Us</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold font-display text-lg mb-6 text-foreground">Opening Hours</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex justify-between">
                <span>Mon - Thu</span>
                <span>12:00 PM - 11:00 PM</span>
              </li>
              <li className="flex justify-between text-primary font-medium">
                <span>Fri - Sun</span>
                <span>12:00 PM - 12:00 AM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Swirly. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
