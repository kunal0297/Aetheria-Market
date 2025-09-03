'use client';

import type { FC } from 'react';
import { useContext } from 'react';
import { AppContext } from '@/context/app-context';
import ProductCard from './product-card';

const ProductGrid: FC = () => {
  const { products } = useContext(AppContext);

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
