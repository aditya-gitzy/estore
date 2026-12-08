import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { StoreProvider } from './context/StoreContext';
import { AdminPage } from './pages/AdminPage';
import { BuySellPage } from './pages/BuySellPage';
import { HomePage } from './pages/HomePage';
import { ProofsPage } from './pages/ProofsPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { SocialsPage } from './pages/SocialsPage';
import { StockPage } from './pages/StockPage';
import { UpdatesPage } from './pages/UpdatesPage';

export function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col bg-[#07080D]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/stock" element={<StockPage />} />
              <Route path="/proofs" element={<ProofsPage />} />
              <Route path="/reviews" element={<ReviewsPage />} />
              <Route path="/buy-sell" element={<BuySellPage />} />
              <Route path="/updates" element={<UpdatesPage />} />
              <Route path="/socials" element={<SocialsPage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
