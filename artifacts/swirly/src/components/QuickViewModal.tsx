import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";
import { WishlistButton } from "./WishlistButton";

type Product = {
  id: string;
  category: string;
  name: string;
  price: number;
  description: string;
  popular: boolean;
  image: string;
};

export function QuickViewModal({ 
  product, 
  isOpen, 
  onClose,
  imgSrc
}: { 
  product: Product; 
  isOpen: boolean; 
  onClose: () => void;
  imgSrc: string;
}) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addToCart(
      { id: product.id, name: product.name, price: product.price, category: product.category },
      quantity
    );
    toast({
      title: "Added to cart!",
      description: `${quantity} × ${product.name} added.`,
      duration: 2000,
    });
    onClose();
    setQuantity(1); // Reset for next time
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden bg-card border-none rounded-[2rem]">
        <DialogTitle className="sr-only">{product.name}</DialogTitle>
        <DialogDescription className="sr-only">{product.description}</DialogDescription>
        
        <div className="grid md:grid-cols-2">
          {/* Image Side */}
          <div className="relative aspect-square md:aspect-auto bg-muted/20 p-8 flex items-center justify-center">
            <img 
              src={imgSrc} 
              alt={product.name} 
              className="w-full h-full object-cover rounded-2xl shadow-xl"
            />
            {product.popular && (
              <div className="absolute top-6 left-6 z-10 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                Popular
              </div>
            )}
            <div className="absolute top-6 right-6 z-10">
              <WishlistButton productId={product.id} className="bg-white/90" />
            </div>
          </div>

          {/* Details Side */}
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <div className="uppercase text-xs font-bold text-primary tracking-wider mb-2">
              {product.category}
            </div>
            
            <h2 className="text-3xl md:text-4xl font-display font-black text-foreground mb-4">
              {product.name}
            </h2>
            
            <div className="text-2xl font-bold text-foreground mb-6">
              Rs. {product.price}
            </div>
            
            <p className="text-muted-foreground leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="mt-auto space-y-6">
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-foreground/80">Quantity:</span>
                <div className="flex items-center bg-muted/50 rounded-full border border-border p-1">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 rounded-full"
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-8 text-center font-semibold">{quantity}</span>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 rounded-full"
                    onClick={() => setQuantity(q => q + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex gap-4">
                <Button 
                  className="flex-1 rounded-full h-14 bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all"
                  onClick={handleAddToCart}
                >
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Add to Cart — Rs. {product.price * quantity}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
