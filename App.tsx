
import React, { useState, useCallback } from 'react';
import { Page } from './constants';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import About from './components/About';
import Contact from './components/Contact';
import OrderForm from './components/OrderForm';
import { PricingPack } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [selectedPack, setSelectedPack] = useState<PricingPack | null>(null);

  const handleNavigate = useCallback((page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }, []);
  
  const handleOrderNow = useCallback((pack: PricingPack) => {
    setSelectedPack(pack);
    setCurrentPage(Page.Order);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return <Hero onNavigate={handleNavigate} onOrderNow={handleOrderNow}/>;
      case Page.Portfolio:
        return <Portfolio />;
      case Page.Pricing:
        return <Pricing onOrderNow={handleOrderNow} />;
      case Page.About:
        return <About />;
      case Page.Contact:
        return <Contact />;
      case Page.Order:
        return <OrderForm selectedPack={selectedPack} />;
      default:
        return <Hero onNavigate={handleNavigate} onOrderNow={handleOrderNow}/>;
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark text-gray-200 font-sans">
      <Header onNavigate={handleNavigate} currentPage={currentPage} />
      <main className="pt-20">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
