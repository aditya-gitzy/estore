import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { StoreProvider } from './context/StoreContext';
import { AdminPage } from './pages/AdminPage';
import { BuySellPage } from './pages/BuySellPage';
import { HomePage } from './pages/HomePage';
import { ProofsPage } from './pages/ProofsPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { SocialsPage } from './pages/SocialsPage';
import { StockDetailPage } from './pages/StockDetailPage';
import { StockPage } from './pages/StockPage';
import { UpdatesPage } from './pages/UpdatesPage';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <div key={location.pathname} className="page-enter">
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/stock" element={<StockPage />} />
        <Route path="/stock/:code" element={<StockDetailPage />} />
        <Route path="/proofs" element={<ProofsPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/buy-sell" element={<BuySellPage />} />
        <Route path="/updates" element={<UpdatesPage />} />
        <Route path="/socials" element={<SocialsPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </div>
  );
}

export function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col bg-[#07080D]">
          <Navbar />
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
