import { Outlet } from 'react-router-dom';
import { Header } from '../widgets/Header';
import { Footer } from '../widgets/Footer';
import { MobileNav } from '../widgets/MobileNav';

export const Layout = () => {
  return (
    <div className='flex min-h-screen flex-col'>
      <Header />
      <main className='grow pb-24 md:pb-0'>
        <Outlet />
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
};