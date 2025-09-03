'use client';

import type { FC } from 'react';
import { useContext } from 'react';
import { AppContext } from '@/context/app-context';
import ProductCard from './product-card';

interface RecommendationsProps {
  recommendedProductIds: string[];
}

const Recommendations: FC<RecommendationsProps> = ({ recommendedProductIds }) => {
  const { products } = useContext(AppContext);
  
  const recommendedProducts = recommendedProductIds
    .map(id => products.find(p => p.id === id))
    .filter((p): p is NonNullable<typeof p> => p !== undefined);

  if (recommendedProducts.length === 0) {
    return <p className="text-center text-muted-foreground">No recommendations for you at the moment. Interact with some products to get started!</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {recommendedProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default Recommendations;
