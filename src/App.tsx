import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AppsShowcase from './components/AppsShowcase';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Gallery from './components/Gallery';
import Support from './components/Support';
import Footer from './components/Footer';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import { useAuth } from './lib/useAuth';

function App() {
  const [route, setRoute] = useState(window.location.hash);
  const { session, loading, signOut } = useAuth();

  useEffect(() => {
    const onHash = () => setRoute(window.location.hash);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const isAdminRoute = route === '#admin' || route === '#/admin';

  if (isAdminRoute) {
    if (loading) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <div className="w-10 h-10 border-4 border-teal-200 border-t-teal-600 rounded-full animate-spin" />
        </div>
      );
    }
    if (!session) {
      return <AdminLogin />;
    }
    return <AdminDashboard onSignOut={signOut} />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main>
        <Hero />
        <AppsShowcase />
        <Features />
        <Gallery />
        <Pricing />
        <Support />
      </main>
      <Footer />
    </div>
  );
}

export default App;
