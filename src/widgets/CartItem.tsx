import React from 'react';
import { useStore, type ICartItem } from '../store';

interface ICartItemProps {
  item: ICartItem;
}

export const CartItem: React.FC<ICartItemProps> = ({ item }) => {
  const increaseQuantity = useStore((state) => state.increaseQuantity);
  const decreaseQuantity = useStore((state) => state.decreaseQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const toggleFavorite = useStore((state) => state.toggleFavorite);
  const favorites = useStore((state) => state.favorites);

  const isFavorite = favorites.includes(item.id);

  return (
    <article className='flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4'>
      <img src={item.image} alt={item.name} className='h-24 w-24 rounded-md object-cover' />

      <div className='grow p-3'>
        <h3 className='font-semibold text-white'>{item.name}</h3>
        <p className='text-sm text-zinc-400'>
          {item.price} ₽
          {item.oldPrice && <del className='ml-2 font-normal text-zinc-500'>{item.oldPrice} ₽</del>}
        </p>
      </div>

      <div className='flex items-center gap-3'>
        <button onClick={() => decreaseQuantity(item.id)} className='px-3 py-1 text-lg'>-</button>
        <span className='min-w-[2ch] text-center font-bold'>{item.quantity}</span>
        <button onClick={() => increaseQuantity(item.id)} className='px-3 py-1 text-lg'>+</button>
      </div>

      <div className='flex items-center gap-4'>
        <button
          onClick={() => toggleFavorite(item.id)}
          className={`text-2xl ${isFavorite ? 'text-pink-500' : 'text-zinc-500'}`}
        >
          {isFavorite ? '❤️' : '♡'}
        </button>
        <button onClick={() => removeFromCart(item.id)} className='text-2xl text-zinc-500'>
          🗑️
        </button>
      </div>
    </article>
  );
};