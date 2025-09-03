'use client';

import type { FC } from 'react';
import { useContext } from 'react';
import Image from 'next/image';
import { AppContext } from '@/context/app-context';
import type { Product } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart, ThumbsUp, ThumbsDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

const ProductCard: FC<ProductCardProps> = ({ product }) => {
  const { addToCart, handleLike, handleDislike, isLiked, isDisliked } = useContext(AppContext);

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl">
      <CardHeader className="p-0">
        <div className="relative aspect-square w-full">
          <Image 
            src={product.image} 
            alt={product.name} 
            fill 
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint="product image"
          />
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <CardTitle className="font-headline text-lg mb-1">{product.name}</CardTitle>
        <CardDescription className="text-sm line-clamp-2">{product.description}</CardDescription>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4 p-4 pt-0">
        <p className="text-lg font-semibold text-primary">${product.price.toFixed(2)}</p>
        <div className="flex w-full items-center justify-between gap-2">
          <div className="flex gap-1">
             <Button
                variant="ghost"
                size="icon"
                onClick={() => handleLike(product.id)}
                aria-label="Like product"
                className={cn(isLiked(product.id) ? 'text-accent' : 'text-muted-foreground', 'hover:text-accent')}
              >
                <ThumbsUp />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleDislike(product.id)}
                aria-label="Dislike product"
                className={cn(isDisliked(product.id) ? 'text-destructive' : 'text-muted-foreground', 'hover:text-destructive')}
              >
                <ThumbsDown />
              </Button>
          </div>
          <Button onClick={() => addToCart(product.id)} className="group">
            <ShoppingCart className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
            Add to cart
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
