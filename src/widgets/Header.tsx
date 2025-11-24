import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store';
import { SearchResultItem } from './SearchResultItem';

export const Header = () => {
  const items = useStore((state) => state.items);
  const favorites = useStore((state) => state.favorites);
  const searchTerm = useStore((state) => state.searchTerm);
  const setSearchTerm = useStore((state) => state.setSearchTerm);
  const allProducts = useStore((state) => state.products);

  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const cartItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const searchResults =
    !searchTerm ? [] : allProducts
      .filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
      .slice(0, 5);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };
  
  const showResults = isSearchFocused && searchTerm.length > 0 && searchResults.length > 0;

  return (
    <header className='sticky top-0 z-50 hidden border-b border-white/20 bg-white/10 p-4 backdrop-blur-lg md:flex'>
      <div className='container mx-auto flex items-center justify-between gap-4'>
        <Link to='/' aria-label='На главную' className='text-2xl'>
          <img src="https://em-content.zobj.net/source/samsung/380/house-with-garden_1f3e1.png" alt="home" className="h-8 w-8"/>
        </Link>
        
        <div className="relative w-full max-w-md">
          <input
            type='text'
            value={searchTerm}
            onChange={handleSearchChange}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
            placeholder='Поиск...'
            className='w-full rounded-md border border-white/30 bg-transparent px-3 py-1.5 text-white placeholder-zinc-400 focus:border-white/50 focus:outline-none'
          />
          {showResults && (
            <div className="absolute top-full mt-2 w-full overflow-hidden rounded-md border border-white/20 bg-zinc-900/80 backdrop-blur-xl">
              <div className="flex flex-col">
                {searchResults.map(product => (
                  <SearchResultItem key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}
        </div>

        <nav className='flex items-center gap-4'>
          <Link to='/favorites' aria-label='Избранное' className='relative text-2xl text-pink-500'>
            ❤️
            {favorites.length > 0 && (
              <span className='absolute -right-2 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-pink-500 text-xs font-bold text-white'>
                {favorites.length}
              </span>
            )}
          </Link>
          <Link to='/cart' aria-label='Корзина' className='relative text-2xl text-zinc-300'>
            🛒
            {cartItemCount > 0 && (
              <span className='absolute -right-2 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-bold text-black'>
                {cartItemCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
};