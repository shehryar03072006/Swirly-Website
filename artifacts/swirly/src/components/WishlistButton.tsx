import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWishlist } from "@/context/WishlistContext";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export function WishlistButton({ productId, className }: { productId: string; className?: string }) {
  const { isFavorite, toggleFavorite } = useWishlist();
  const { toast } = useToast();
  const favorite = isFavorite(productId);

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(productId);
    toast({
      title: favorite ? "Removed from wishlist" : "Added to wishlist!",
      duration: 2000,
    });
  };

  return (
    <Button
      variant="outline"
      size="icon"
      className={`rounded-full bg-background/80 backdrop-blur-sm border-border hover:bg-secondary/10 transition-colors ${className}`}
      onClick={handleToggle}
    >
      <motion.div
        animate={favorite ? { scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 0.3 }}
      >
        <Heart 
          className={`h-5 w-5 ${favorite ? "fill-secondary text-secondary" : "text-foreground/70"}`} 
        />
      </motion.div>
    </Button>
  );
}
