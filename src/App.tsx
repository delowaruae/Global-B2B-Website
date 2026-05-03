import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import SearchPage from './pages/SearchPage';
import ProductPage from './pages/ProductPage';
import SupplierPage from './pages/SupplierPage';
import InquiryPage from './pages/InquiryPage';
import CategoriesPage from './pages/CategoriesPage';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/supplier/:id" element={<SupplierPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/inquiries" element={<InquiryPage />} />
            <Route path="/cart" element={<InquiryPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
