import { useState } from 'react';
import { Home, TrendingUp, Target, Trophy, User } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { Transactions } from './components/Transactions';
import { Budget } from './components/Budget';
import { Goals } from './components/Goals';
import { Challenges } from './components/Challenges';
import { Profile } from './components/Profile';

type TabType = 'dashboard' | 'transactions' | 'budget' | 'goals' | 'challenges' | 'profile';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveTab} />;
      case 'transactions':
        return <Transactions />;
      case 'budget':
        return <Budget />;
      case 'goals':
        return <Goals />;
      case 'challenges':
        return <Challenges />;
      case 'profile':
        return <Profile />;
      default:
        return <Dashboard onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Main Content */}
      <div className="pb-20">
        {renderContent()}
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
        <div className="max-w-md mx-auto px-4">
          <div className="flex items-center justify-around py-3">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
                activeTab === 'dashboard'
                  ? 'text-purple-600 bg-purple-50'
                  : 'text-gray-500'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="text-xs">Beranda</span>
            </button>

            <button
              onClick={() => setActiveTab('transactions')}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
                activeTab === 'transactions'
                  ? 'text-purple-600 bg-purple-50'
                  : 'text-gray-500'
              }`}
            >
              <TrendingUp className="w-5 h-5" />
              <span className="text-xs">Transaksi</span>
            </button>

            <button
              onClick={() => setActiveTab('challenges')}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
                activeTab === 'challenges'
                  ? 'text-purple-600 bg-purple-50'
                  : 'text-gray-500'
              }`}
            >
              <Trophy className="w-5 h-5" />
              <span className="text-xs">Tantangan</span>
            </button>

            <button
              onClick={() => setActiveTab('goals')}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
                activeTab === 'goals'
                  ? 'text-purple-600 bg-purple-50'
                  : 'text-gray-500'
              }`}
            >
              <Target className="w-5 h-5" />
              <span className="text-xs">Target</span>
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
                activeTab === 'profile'
                  ? 'text-purple-600 bg-purple-50'
                  : 'text-gray-500'
              }`}
            >
              <User className="w-5 h-5" />
              <span className="text-xs">Profil</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
