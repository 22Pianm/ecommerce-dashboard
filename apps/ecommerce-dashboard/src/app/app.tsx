import { Link, Route, Routes } from 'react-router-dom';
import { 
  BarChart3, 
  ShoppingBag, 
  TrendingUp, 
  DollarSign, 
  Settings 
} from 'lucide-react';

export function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-black text-white">OneFin Dashboard</h1>
            </div>
            <nav className="hidden md:flex space-x-2">
              <Link to="/" className="px-4 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/20 transition-all">Dashboard</Link>
              <Link to="/pricing" className="px-4 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/20 transition-all">Pricing</Link>
              <Link to="/products" className="px-4 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/20 transition-all">Products</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Stats */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:scale-105 transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/60 mb-1">Total Revenue</p>
                <p className="text-3xl font-black text-white">$1.2M</p>
              </div>
              <TrendingUp className="w-12 h-12 text-green-400" />
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:scale-105 transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/60 mb-1">Products</p>
                <p className="text-3xl font-black text-white">1,247</p>
              </div>
              <ShoppingBag className="w-12 h-12 text-blue-400" />
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:scale-105 transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/60 mb-1">Conversion</p>
                <p className="text-3xl font-black text-white">4.8%</p>
              </div>
              <BarChart3 className="w-12 h-12 text-emerald-400" />
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:scale-105 transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/60 mb-1">Avg Price</p>
                <p className="text-3xl font-black text-white">$89.50</p>
              </div>
              <DollarSign className="w-12 h-12 text-yellow-400" />
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold text-white mb-6">Dynamic Pricing Engine</h2>
            <p className="text-white/80 mb-6 leading-relaxed">
              SAC reinforcement learning optimizer from my academic project. 
              Real-time demand/supply adjustments with A/B testing.
            </p>
            <Link 
              to="/pricing" 
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-2xl font-semibold hover:shadow-2xl hover:scale-105 transition-all"
            >
              <TrendingUp className="w-5 h-5" />
              <span>Launch Simulator</span>
            </Link>
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold text-white mb-6">Nx Monorepo Architecture</h2>
            <ul className="space-y-3 text-white/80">
              <li>• React Dashboard (Vite + Tailwind)</li>
              <li>• Shared UI/Data libs (Angular-ready)</li>
              <li>• Dynamic SAC Pricing Engine</li>
              <li>• Enterprise-grade scalability</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
