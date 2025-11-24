import { ProductCard } from '../widgets/ProductCard';
import { useStore } from '../store';

export const MainPage = () => {
  const searchTerm = useStore((state) => state.searchTerm);
  const allProducts = useStore((state) => state.products);

  const filteredProducts =
    !searchTerm ? allProducts : allProducts.filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  
  const filteredHoodies = filteredProducts.filter(p => p.name.toLowerCase().includes('худи'));
  const filteredShorts = filteredProducts.filter(p => p.name.toLowerCase().includes('шорты'));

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