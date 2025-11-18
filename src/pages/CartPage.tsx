import { Link } from 'react-router-dom';
import { CartItem } from '../widgets/CartItem';
import { CartSummary } from '../widgets/CartSummary';
import { useCartStore } from '../store/cartStore';

export const CartPage = () => {
  const { items } = useCartStore();

  return (
    <div className='p-4 md:p-8'>
      <div className='container mx-auto'>
        <h1 className='mb-6 text-3xl font-bold text-white'>Корзина</h1>

        {items.length > 0 ? (
          <div className='grid grid-cols-1 gap-8 md:grid-cols-3'>
            <section className='md:col-span-2'>
              <div className='flex flex-col gap-4'>
                {items.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
            </section>

            <section className='md:col-span-1'>
              <CartSummary />
            </section>
          </div>
        ) : (
          <div className='text-center'>
            <p className='mb-4 text-xl text-zinc-400'>Ваша корзина пуста</p>
            <Link
              to='/'
              className='rounded-lg bg-white/90 px-6 py-3 font-semibold text-black transition hover:bg-white'
            >
              Перейти к покупкам
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};