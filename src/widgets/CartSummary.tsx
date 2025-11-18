import { useMemo } from 'react';
import { useCartStore } from '../store/cartStore';

export const CartSummary = () => {
  const { items } = useCartStore();

  const { totalProducts, totalPrice, totalDiscount } = useMemo(() => {
    return items.reduce(
      (acc, item) => {
        const itemPrice = item.price * item.quantity;
        const itemOldPrice = (item.oldPrice ?? item.price) * item.quantity;
        
        acc.totalPrice += itemPrice;
        acc.totalDiscount += itemOldPrice - itemPrice;
        acc.totalProducts += item.quantity;

        return acc;
      },
      { totalProducts: 0, totalPrice: 0, totalDiscount: 0 },
    );
  }, [items]);

  return (
    <div className='sticky top-24 rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-md'>
      <h2 className='mb-4 text-xl font-bold'>Ваша корзина</h2>
      <div className='space-y-2'>
        <div className='flex justify-between text-zinc-300'>
          <span>Товары ({totalProducts})</span>
          <span>{totalPrice + totalDiscount} ₽</span>
        </div>
        <div className='flex justify-between text-pink-400'>
          <span>Скидка</span>
          <span>- {totalDiscount} ₽</span>
        </div>
      </div>
      <hr className='my-4 border-white/20' />
      <div className='flex justify-between text-lg font-bold'>
        <span>Итого</span>
        <span>{totalPrice} ₽</span>
      </div>
      <button className='mt-6 w-full cursor-pointer rounded-lg bg-white/90 px-4 py-3 font-semibold text-black transition hover:bg-white'>
        Перейти к оформлению
      </button>
    </div>
  );
};