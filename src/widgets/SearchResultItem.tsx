import React from 'react';
import type { IProduct } from '../entities/products';
import { useStore } from '../store';

interface ISearchResultItemProps {
  product: IProduct;
}

export const SearchResultItem: React.FC<ISearchResultItemProps> = ({ product }) => {
  const addToCart = useStore((state) => state.addToCart);
  const toggleFavorite = useStore((state) => state.toggleFavorite);
  const favorites = useStore((state) => state.favorites);
  const items = useStore((state) => state.items);

  const isFavorite = favorites.includes(product.id);
  const isInCart = items.some((item) => item.id === product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (!isInCart) {
      addToCart(product);
    }
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    toggleFavorite(product.id);
  };

  return (
    <a href='#' className='flex items-center justify-between p-3 transition-colors hover:bg-white/10'>
      <span className='text-sm text-zinc-300'>{product.name}</span>
      <div className='flex items-center gap-3'>
        <span className='text-sm font-semibold text-white'>{product.price} ₽</span>
        <button
          onClick={handleToggleFavorite}
          className={`text-xl ${isFavorite ? 'text-pink-500' : 'text-zinc-400'}`}
        >
          {isFavorite ? '❤️' : '♡'}
        </button>
        <button
          onClick={handleAddToCart}
          disabled={isInCart}
          className='text-xl text-zinc-400 disabled:opacity-50'
        >
          🛒
        </button>
      </div>
    </a>
  );
};