import React from 'react';
import type { IProduct } from '../entities/products';
import { useStore } from '../store';

interface IProductCardProps {
  product: IProduct;
}

export const ProductCard: React.FC<IProductCardProps> = ({ product }) => {
  const addToCart = useStore((state) => state.addToCart);
  const toggleFavorite = useStore((state) => state.toggleFavorite);
  const items = useStore((state) => state.items);
  const favorites = useStore((state) => state.favorites);

  const isInCart = items.some((item) => item.id === product.id);
  const isFavorite = favorites.includes(product.id);

  return (
    <article className='flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-md transition duration-300 hover:border-white/20 hover:bg-white/10'>
      <div className='relative'>
        <img
          src={product.image}
          alt={product.name}
          className='aspect-square w-full object-cover'
        />
        <button
          onClick={() => toggleFavorite(product.id)}
          className={`absolute right-2 top-2 p-1 text-2xl ${isFavorite ? 'text-pink-500' : 'text-white'}`}
        >
          {isFavorite ? '❤️' : '♡'}
        </button>
      </div>

      <div className='grow p-3'>
        <p className='font-bold text-white'>
          {product.price} ₽
          {product.oldPrice && (
            <del className='ml-2 font-normal text-zinc-500'>{product.oldPrice} ₽</del>
          )}
        </p>
        <h3 className='text-sm text-zinc-400'>{product.name}</h3>
      </div>

      <button
        onClick={() => addToCart(product)}
        disabled={isInCart}
        className='m-3 cursor-pointer rounded-lg border-none bg-white/90 px-3 py-2 font-semibold text-black transition hover:bg-white disabled:cursor-not-allowed disabled:bg-white/20 disabled:text-zinc-400'
      >
        {isInCart ? 'В корзине' : 'В корзину'}
      </button>
    </article>
  );
};