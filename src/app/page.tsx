'use client';

import type { FC } from 'react';
import { useState, useEffect, useContext } from 'react';
import Image from 'next/image';
import Header from '@/components/app/header';
import ProductGrid from '@/components/app/product-grid';
import Recommendations from '@/components/app/recommendations';
import { AppContext } from '@/context/app-context';
import { getFeedbackDrivenRecommendations } from '@/ai/flows/feedback-driven-recommendations';
import { getProductRecommendations } from '@/ai/flows/product-recommendations';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';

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

  const scrollToCollection = () => {
    const collectionElement = document.getElementById('collection');
    if (collectionElement) {
      collectionElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white">
          <Image
            src="https://picsum.photos/1920/1080?grayscale"
            alt="Abstract background"
            fill
            className="object-cover"
            data-ai-hint="abstract background"
            priority
          />
          <div className="relative z-10 p-4 bg-black bg-opacity-50 rounded-lg">
            <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4">
              Discover Aetheria
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8">
              Experience the pinnacle of luxury and sophistication. Curated for the discerning individual.
            </p>
            <Button size="lg" onClick={scrollToCollection} className="group bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20">
              Explore Collection
              <ArrowDown className="ml-2 h-5 w-5 animate-bounce group-hover:animate-none" />
            </Button>
          </div>
        </section>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <section id="collection" className="mb-12 md:mb-20">
            <h2 className="text-3xl md:text-5xl font-headline font-bold text-center mb-8 md:mb-12">
              Our Collection
            </h2>
            <ProductGrid />
          </section>

          <section>
            <h2 className="text-3xl md:text-5xl font-headline font-bold text-center mb-8 md:mb-12">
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
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Aetheria Market. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
