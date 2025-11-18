import { useMemo } from 'react';
import { ProductCard } from '../widgets/ProductCard';
import { hoodies, shorts } from '../entities/products';
import { useCartStore } from '../store/cartStore';

export const MainPage = () => {
  const { searchTerm } = useCartStore();

  const filteredHoodies = useMemo(() => {
    return hoodies.filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm]);

  const filteredShorts = useMemo(() => {
    return shorts.filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm]);

  return (
    <div className='p-4 md:p-8'>
      <div className='container mx-auto'>
        <section className='mb-12'>
          <h2 className='mb-4 text-3xl font-bold text-white'>Худи</h2>
          <div className='grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6'>
            {filteredHoodies.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section>
          <h2 className='mb-4 text-3xl font-bold text-white'>Шорты</h2>
          <div className='grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6'>
            {filteredShorts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};