import { Link } from 'react-router-dom';
import { ProductCard } from '../widgets/ProductCard';
import { useCartStore } from '../store/cartStore';
import { hoodies, shorts } from '../entities/products';

export const FavoritesPage = () => {
  const { favorites } = useCartStore();
  const allProducts = [...hoodies, ...shorts];
  
  const favoriteProducts = allProducts.filter(p => favorites.includes(p.id));

  return (
    <div className='p-4 md:p-8'>
      <div className='container mx-auto'>
        <h1 className='mb-6 text-3xl font-bold text-white'>Избранное</h1>
        {favoriteProducts.length > 0 ? (
          <div className='grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6'>
            {favoriteProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className='text-center'>
            <p className='mb-4 text-xl text-zinc-400'>У вас нет избранных товаров</p>
            <Link
              to='/'
              className='rounded-lg bg-white/90 px-6 py-3 font-semibold text-black transition hover:bg-white'
            >
              На главную
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};