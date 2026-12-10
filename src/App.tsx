import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Navbar } from './components/Navbar';
import { StoreProvider } from './context/StoreContext';
import { HomePage } from './pages/HomePage';

const StockPage = lazy(() => import('./pages/StockPage').then((m) => ({ default: m.StockPage })));
const StockDetailPage = lazy(() =>
  import('./pages/StockDetailPage').then((m) => ({ default: m.StockDetailPage }))
);
const ProofsPage = lazy(() =>
  import('./pages/ProofsPage').then((m) => ({ default: m.ProofsPage }))
);
const ReviewsPage = lazy(() =>
  import('./pages/ReviewsPage').then((m) => ({ default: m.ReviewsPage }))
);
const BuySellPage = lazy(() =>
  import('./pages/BuySellPage').then((m) => ({ default: m.BuySellPage }))
);
const UpdatesPage = lazy(() =>
  import('./pages/UpdatesPage').then((m) => ({ default: m.UpdatesPage }))
);
const SocialsPage = lazy(() =>
  import('./pages/SocialsPage').then((m) => ({ default: m.SocialsPage }))
);
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <div key={location.pathname} className="page-enter">
      <Suspense fallback={<div className="py-20 text-center text-xs text-slate-400">Loading...</div>}>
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
      </Suspense>
    </div>
  );
}

export function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col bg-[#05050a]">
          <Navbar />
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
          <MobileBottomNav />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
