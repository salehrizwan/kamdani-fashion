/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import BestSellers from './components/BestSellers';
import SplitBanners from './components/SplitBanners';
import ShopByCollection from './components/ShopByCollection';
import CartSidebar from './components/CartSidebar';
import { CartProvider } from './context/CartContext';

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        <AnnouncementBar />
        <Header />
        <Hero />
        <Marquee />
        <BestSellers />
        <SplitBanners />
        <ShopByCollection />
        <CartSidebar />
      </div>
    </CartProvider>
  );
}
