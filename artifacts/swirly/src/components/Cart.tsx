import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export function Cart() {
  const { items, removeFromCart, updateQuantity, isCartOpen, setIsCartOpen, cartTotal, cartCount } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    type: "pickup",
    address: "",
    notes: ""
  });

  const handleCheckout = () => {
    if (items.length === 0) return;
    setIsCheckingOut(true);
  };

  const generateOrderText = () => {
    let text = `🍦 *New Order - Swirly*\n\n`;
    text += `*Customer:* ${formData.name}\n`;
    text += `*Phone:* ${formData.phone}\n`;
    text += `*Type:* ${formData.type.charAt(0).toUpperCase() + formData.type.slice(1)}\n`;
    if (formData.type === 'delivery') {
      text += `*Address:* ${formData.address}\n`;
    }
    text += `\n*Order:*\n`;
    items.forEach(item => {
      text += `${item.quantity} × ${item.name} - Rs.${item.price * item.quantity}\n`;
    });
    text += `\n*Total: Rs.${cartTotal}*\n`;
    if (formData.notes) {
      text += `\n📝 Special Notes: ${formData.notes}\n`;
    }
    return encodeURIComponent(text);
  };

  const handleWhatsApp = () => {
    const text = generateOrderText();
    window.open(`https://wa.me/923037257773?text=${text}`, '_blank');
  };

  const handleInstagram = () => {
    window.open(`https://www.instagram.com/swirly.pk/`, '_blank');
  };

  const handleFacebook = () => {
    window.open(`https://www.facebook.com/people/Swirly/61590129387961/`, '_blank');
  };

  const isValid = formData.name && formData.phone && (formData.type === 'pickup' || formData.address);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-[100dvh] w-full max-w-md bg-background shadow-2xl z-[101] flex flex-col border-l border-border"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-center justify-between bg-card/50 backdrop-blur-md">
              <h2 className="text-2xl font-display font-bold flex items-center gap-2">
                <ShoppingBag className="h-6 w-6 text-primary" />
                {isCheckingOut ? "Checkout" : "Your Cart"}
              </h2>
              <Button variant="ghost" size="icon" onClick={() => setIsCartOpen(false)} className="rounded-full">
                <X className="h-6 w-6" />
              </Button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-muted-foreground gap-4">
                  <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center text-4xl mb-4">
                    🛒
                  </div>
                  <p className="text-lg font-medium">Your cart is empty</p>
                  <Button variant="outline" onClick={() => setIsCartOpen(false)} className="rounded-full">
                    Start Ordering
                  </Button>
                </div>
              ) : isCheckingOut ? (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  className="space-y-6"
                >
                  <div className="space-y-4">
                    <h3 className="font-bold text-lg border-b pb-2">Your Details</h3>
                    <div className="space-y-2">
                      <Label htmlFor="name">Name *</Label>
                      <Input 
                        id="name" 
                        value={formData.name} 
                        onChange={(e) => setFormData({...formData, name: e.target.value})} 
                        placeholder="Ali" 
                        className="rounded-xl bg-muted/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input 
                        id="phone" 
                        type="tel" 
                        value={formData.phone} 
                        onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                        placeholder="03XXXXXXXXX" 
                        className="rounded-xl bg-muted/50"
                      />
                    </div>
                    
                    <div className="space-y-3 pt-2">
                      <Label>Order Type</Label>
                      <RadioGroup 
                        value={formData.type} 
                        onValueChange={(v) => setFormData({...formData, type: v})}
                        className="flex gap-4"
                      >
                        <div className="flex items-center space-x-2 border rounded-xl p-3 flex-1 bg-card hover:bg-muted/50 cursor-pointer">
                          <RadioGroupItem value="pickup" id="pickup" />
                          <Label htmlFor="pickup" className="cursor-pointer">Pickup</Label>
                        </div>
                        <div className="flex items-center space-x-2 border rounded-xl p-3 flex-1 bg-card hover:bg-muted/50 cursor-pointer">
                          <RadioGroupItem value="delivery" id="delivery" />
                          <Label htmlFor="delivery" className="cursor-pointer">Delivery</Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {formData.type === 'delivery' && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="space-y-2">
                        <Label htmlFor="address">Delivery Address *</Label>
                        <Textarea 
                          id="address" 
                          value={formData.address} 
                          onChange={(e) => setFormData({...formData, address: e.target.value})} 
                          placeholder="House, Street, Area..."
                          className="rounded-xl bg-muted/50 resize-none"
                        />
                      </motion.div>
                    )}

                    <div className="space-y-2 pt-2">
                      <Label htmlFor="notes">Special Instructions (Optional)</Label>
                      <Textarea 
                        id="notes" 
                        value={formData.notes} 
                        onChange={(e) => setFormData({...formData, notes: e.target.value})} 
                        placeholder="Extra tissue, extra sauce..."
                        className="rounded-xl bg-muted/50 resize-none"
                      />
                    </div>
                  </div>

                  <div className="bg-muted/30 p-4 rounded-2xl border border-border">
                    <h3 className="font-bold mb-2">Order Summary</h3>
                    <div className="space-y-1 text-sm mb-3">
                      {items.map(item => (
                        <div key={item.id} className="flex justify-between text-muted-foreground">
                          <span>{item.quantity} × {item.name}</span>
                          <span>Rs. {item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between font-bold text-lg border-t pt-2">
                      <span>Total</span>
                      <span className="text-primary">Rs. {cartTotal}</span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <motion.div 
                      key={item.id} 
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="flex gap-4 bg-card p-4 rounded-2xl border border-border shadow-sm group"
                    >
                      <div className="w-20 h-20 bg-muted/50 rounded-xl overflow-hidden flex-shrink-0">
                        <img 
                          src={item.category === 'cones' ? '/assets/gallery-1.jpg' : item.category === 'sundaes' ? '/assets/gallery-2.jpg' : '/assets/gallery-5.jpg'} 
                          alt={item.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold font-display leading-tight">{item.name}</h4>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <span className="font-bold text-primary">Rs. {item.price}</span>
                          <div className="flex items-center gap-2 bg-muted rounded-full p-1 border border-border">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="h-6 w-6 flex items-center justify-center hover:bg-background rounded-full transition-colors"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-4 text-center text-sm font-semibold">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="h-6 w-6 flex items-center justify-center hover:bg-background rounded-full transition-colors"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-border bg-card/50 backdrop-blur-md">
                {!isCheckingOut ? (
                  <>
                    <div className="flex justify-between items-center mb-4 text-lg font-bold">
                      <span>Subtotal</span>
                      <span className="text-2xl text-primary font-display">Rs. {cartTotal}</span>
                    </div>
                    <Button 
                      className="w-full h-14 rounded-full text-lg font-bold bg-primary hover:bg-primary/90 text-white shadow-lg transition-transform active:scale-[0.98]"
                      onClick={handleCheckout}
                    >
                      Checkout ({cartCount} items)
                    </Button>
                  </>
                ) : (
                  <div className="space-y-3">
                    <Button 
                      className="w-full h-14 rounded-full text-lg font-bold bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg"
                      onClick={handleWhatsApp}
                      disabled={!isValid}
                    >
                      Send Order via WhatsApp
                    </Button>
                    <div className="grid grid-cols-2 gap-3">
                      <Button 
                        variant="outline"
                        className="h-12 rounded-full border-border bg-card hover:bg-muted text-foreground"
                        onClick={handleInstagram}
                        disabled={!isValid}
                      >
                        Instagram DM
                      </Button>
                      <Button 
                        variant="outline"
                        className="h-12 rounded-full border-border bg-card hover:bg-muted text-foreground"
                        onClick={handleFacebook}
                        disabled={!isValid}
                      >
                        Facebook Msg
                      </Button>
                    </div>
                    <Button 
                      variant="ghost" 
                      className="w-full h-12 rounded-full"
                      onClick={() => setIsCheckingOut(false)}
                    >
                      Back to Cart
                    </Button>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
