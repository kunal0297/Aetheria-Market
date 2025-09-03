'use client';

import type { FC } from 'react';
import { useContext } from 'react';
import Image from 'next/image';
import { AppContext } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { X, Plus, Minus } from 'lucide-react';

const CartSheet: FC = () => {
  const { cart, removeFromCart, incrementQuantity, decrementQuantity, checkout } = useContext(AppContext);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
      <SheetHeader className="px-6">
        <SheetTitle>Shopping Cart</SheetTitle>
      </SheetHeader>
      <Separator />
      {cart.length > 0 ? (
        <>
          <ScrollArea className="flex-grow px-6">
            <div className="flex flex-col gap-6">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="relative h-20 w-20 overflow-hidden rounded-md">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      data-ai-hint="product image"
                    />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
                    <div className="mt-2 flex items-center gap-2">
                       <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => decrementQuantity(item.id)}>
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-6 text-center">{item.quantity}</span>
                      <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => incrementQuantity(item.id)}>
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                     <Button variant="ghost" size="icon" className="mt-2 h-8 w-8 text-muted-foreground" onClick={() => removeFromCart(item.id)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          <Separator />
          <SheetFooter className="px-6 py-4">
            <div className="w-full space-y-4">
                <div className="flex justify-between font-semibold">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                </div>
                <SheetClose asChild>
                    <Button className="w-full" onClick={checkout}>Proceed to Checkout</Button>
                </SheetClose>
            </div>
          </SheetFooter>
        </>
      ) : (
        <div className="flex flex-grow flex-col items-center justify-center gap-4 text-center px-6">
          <h3 className="font-semibold text-lg">Your cart is empty</h3>
          <p className="text-muted-foreground">Add some items to get started!</p>
          <SheetClose asChild>
            <Button>Continue Shopping</Button>
          </SheetClose>
        </div>
      )}
    </SheetContent>
  );
};

export default CartSheet;
