import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Layout } from './Layout';
import { MainPage } from '../pages/MainPage';
import { CartPage } from '../pages/CartPage';
import { FavoritesPage } from '../pages/FavoritesPage';

import { StoreProvider } from '../store';
import { hoodies, shorts } from '../entities/products';

const allProducts = [...hoodies, ...shorts];

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <MainPage />,
      },
      {
        path: 'cart',
        element: <CartPage />,
      },
      {
        path: 'favorites',
        element: <FavoritesPage />,
      },
    ],
  },
]);

export const App = () => {
  return (
    <StoreProvider products={allProducts}>
      <RouterProvider router={router} />
    </StoreProvider>
  );
};