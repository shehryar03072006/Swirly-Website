import { useState } from "react";
import { ShoppingBag, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WishlistButton } from "./WishlistButton";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";
import { QuickViewModal } from "./QuickViewModal";

type Product = {
  id: string;
  category: string;
  name: string;
  price: number;
  description: string;
  popular: boolean;
};

// Map IDs to specific image styles or categories for variety
const getProductImage = (product: Product) => {
  if (product.category === 'cones') return '/assets/gallery-1.jpg';
  if (product.category === 'sundaes') return '/assets/gallery-2.jpg';
  if (product.name.includes('Oreo')) return '/assets/gallery-3.jpg';
  if (product.name.includes('Sprinkle')) return '/assets/gallery-4.jpg';
  return '/assets/gallery-5.jpg'; // fallback
};

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({ id: product.id, name: product.name, price: product.price, category: product.category });
    toast({
      title: "Added to cart!",
      description: `${product.name} has been added.`,
      duration: 2000,
    });
  };

  const imgSrc = getProductImage(product);

  return (
    <>
      <div 
        className="group relative bg-card rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col h-full"
        onClick={() => setQuickViewOpen(true)}
      >
        {product.popular && (
          <div className="absolute top-4 left-4 z-10 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
            Popular
          </div>
        )}
        
        <div className="absolute top-4 right-4 z-10">
          <WishlistButton productId={product.id} />
        </div>

        <div className="relative aspect-square overflow-hidden bg-muted/30 p-6 flex items-center justify-center">
          <img 
            src={imgSrc} 
            alt={product.name} 
            className="w-full h-full object-cover rounded-2xl transform group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
          {/* Overlay actions */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            <Button 
              size="icon" 
              variant="secondary" 
              className="rounded-full bg-white text-foreground hover:bg-primary hover:text-white"
              onClick={(e) => {
                e.stopPropagation();
                setQuickViewOpen(true);
              }}
            >
              <Eye className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="p-5 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2 gap-2">
            <h3 className="font-display font-bold text-lg text-foreground leading-tight">
              {product.name}
            </h3>
            <span className="font-bold text-primary whitespace-nowrap">
              Rs. {product.price}
            </span>
          </div>
          
          <p className="text-sm text-muted-foreground mb-6 flex-grow">
            {product.description}
          </p>

          <Button 
            className="w-full rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold transition-transform active:scale-95"
            onClick={handleAddToCart}
          >
            <ShoppingBag className="mr-2 h-4 w-4" />
            Add to Cart
          </Button>
        </div>
      </div>

      <QuickViewModal 
        product={product} 
        isOpen={quickViewOpen} 
        onClose={() => setQuickViewOpen(false)} 
        imgSrc={imgSrc}
      />
    </>
  );
}
