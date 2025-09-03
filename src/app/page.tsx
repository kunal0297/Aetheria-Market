'use client';

import type { FC } from 'react';
import { useState, useEffect, useContext } from 'react';
import Header from '@/components/app/header';
import ProductGrid from '@/components/app/product-grid';
import Recommendations from '@/components/app/recommendations';
import { AppContext } from '@/context/app-context';
import { getFeedbackDrivenRecommendations } from '@/ai/flows/feedback-driven-recommendations';
import { getProductRecommendations } from '@/ai/flows/product-recommendations';
import { Skeleton } from '@/components/ui/skeleton';

const Home: FC = () => {
  const { likes, dislikes, cart, viewed } = useContext(AppContext);
  const [recommendedProductIds, setRecommendedProductIds] = useState<string[]>([]);
  const [loadingRecommendations, setLoadingRecommendations] = useState<boolean>(true);

  useEffect(() => {
    const fetchRecommendations = async () => {
      setLoadingRecommendations(true);
      try {
        if (likes.length > 0 || dislikes.length > 0) {
          const res = await getFeedbackDrivenRecommendations({
            userId: 'user-123',
            likedProductIds: likes,
            dislikedProductIds: dislikes,
            viewedProductIds: viewed,
            cartProductIds: cart.map(item => item.id),
          });
          setRecommendedProductIds(res.recommendedProductIds);
        } else {
          const res = await getProductRecommendations({
            cartContents: cart.map(item => item.id),
            viewedProducts: viewed,
            numRecommendations: 4,
          });
          setRecommendedProductIds(res.productRecommendations);
        }
      } catch (error) {
        console.error('Error fetching recommendations:', error);
      } finally {
        setLoadingRecommendations(false);
      }
    };

    fetchRecommendations();
  }, [likes, dislikes, cart, viewed]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section className="mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-center mb-8 text-primary/90">
            Our Collection
          </h1>
          <ProductGrid />
        </section>
        <section>
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-center mb-8 text-primary/90">
            Recommended For You
          </h2>
          {loadingRecommendations ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex flex-col space-y-3">
                  <Skeleton className="h-[250px] w-full rounded-xl" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Recommendations recommendedProductIds={recommendedProductIds} />
          )}
        </section>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Aetheria Market. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
