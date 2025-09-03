'use client';

import type { FC, ReactNode } from 'react';
import { createContext, useState, useCallback, useMemo } from 'react';
import { products as allProducts } from '@/lib/data';
import type { Product, CartItem } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { similarProductsInCart } from '@/ai/flows/similar-products-in-cart';

interface AppContextType {
  products: Product[];
  cart: CartItem[];
  likes: string[];
  dislikes: string[];
  viewed: string[];
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  incrementQuantity: (productId: string) => void;
  decrementQuantity: (productId: string) => void;
  handleLike: (productId: string) => void;
  handleDislike: (productId: string) => void;
  handleView: (productId: string) => void;
  checkout: () => void;
  isLiked: (productId: string) => boolean;
  isDisliked: (productId: string) => boolean;
}

export const AppContext = createContext<AppContextType>({
  products: [],
  cart: [],
  likes: [],
  dislikes: [],
  viewed: [],
  addToCart: () => {},
  removeFromCart: () => {},
  incrementQuantity: () => {},
  decrementQuantity: () => {},
  handleLike: () => {},
  handleDislike: () => {},
  handleView: () => {},
  checkout: () => {},
  isLiked: () => false,
  isDisliked: () => false,
});

export const AppProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const { toast } = useToast();
  const [products] = useState<Product[]>(allProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [likes, setLikes] = useState<string[]>([]);
  const [dislikes, setDislikes] = useState<string[]>([]);
  const [viewed, setViewed] = useState<string[]>([]);

  const handleView = useCallback((productId: string) => {
    setViewed((prev) => (prev.includes(productId) ? prev : [...prev, productId]));
  }, []);

  const addToCart = useCallback(async (productId: string) => {
    const productToAdd = products.find((p) => p.id === productId);
    if (!productToAdd) return;

    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === productId);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...productToAdd, quantity: 1 }];
    });

    toast({
      title: 'Added to Cart',
      description: `${productToAdd.name} has been added to your cart.`,
    });
    
    handleView(productId);

    try {
        const cartProductNames = [...cart.map(i => i.name), productToAdd.name].join(', ');
        const recommendations = await similarProductsInCart({ cartContents: cartProductNames });
        if (recommendations.recommendedProducts) {
             toast({
                title: 'You might also like...',
                description: recommendations.recommendedProducts,
            });
        }
    } catch (error) {
        console.error("Failed to get similar product recommendations:", error);
    }
  }, [products, cart, toast, handleView]);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  }, []);
  
  const incrementQuantity = useCallback((productId: string) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }, []);

  const decrementQuantity = useCallback((productId: string) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ).filter(item => item.quantity > 0)
    );
  }, []);

  const handleLike = useCallback((productId: string) => {
    setLikes((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
    setDislikes((prev) => prev.filter((id) => id !== productId));
    handleView(productId);
  }, [handleView]);

  const handleDislike = useCallback((productId: string) => {
    setDislikes((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
    setLikes((prev) => prev.filter((id) => id !== productId));
    handleView(productId);
  }, [handleView]);

  const checkout = useCallback(() => {
    if (cart.length === 0) {
      toast({
        title: 'Your cart is empty',
        description: 'Add some products to your cart before checking out.',
        variant: 'destructive'
      });
      return;
    }
    setCart([]);
    toast({
      title: 'Purchase Complete!',
      description: 'Thank you for your order.',
    });
  }, [cart.length, toast]);
  
  const isLiked = useCallback((productId: string) => likes.includes(productId), [likes]);
  const isDisliked = useCallback((productId: string) => dislikes.includes(productId), [dislikes]);

  const contextValue = useMemo(() => ({
    products,
    cart,
    likes,
    dislikes,
    viewed,
    addToCart,
    removeFromCart,
    incrementQuantity,
    decrementQuantity,
    handleLike,
    handleDislike,
    handleView,
    checkout,
    isLiked,
    isDisliked
  }), [products, cart, likes, dislikes, viewed, addToCart, removeFromCart, incrementQuantity, decrementQuantity, handleLike, handleDislike, handleView, checkout, isLiked, isDisliked]);

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};
