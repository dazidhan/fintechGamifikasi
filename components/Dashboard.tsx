import { motion } from 'motion/react';
import { Wallet, TrendingUp, TrendingDown, Flame, Star, Zap, ArrowRight, Trophy } from 'lucide-react';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface DashboardProps {
  onNavigate: (tab: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  // Mock data
  const balance = 8500000;
  const income = 12000000;
  const expense = 3500000;
  const points = 2850;
  const level = 12;
  const streak = 14;
  const levelProgress = 65;

  const weeklyData = [
    { day: 'Sen', amount: 150000 },
    { day: 'Sel', amount: 320000 },
    { day: 'Rab', amount: 180000 },
    { day: 'Kam', amount: 450000 },
    { day: 'Jum', amount: 220000 },
    { day: 'Sab', amount: 380000 },
    { day: 'Min', amount: 160000 },
  ];

  const categoryData = [
    { name: 'Makanan', value: 1200000, color: '#8B5CF6' },
    { name: 'Transport', value: 800000, color: '#06B6D4' },
    { name: 'Hiburan', value: 500000, color: '#F59E0B' },
    { name: 'Belanja', value: 600000, color: '#10B981' },
    { name: 'Lainnya', value: 400000, color: '#6B7280' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Header with Gamification Stats */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-gray-900">Halo, Pengguna! 👋</h1>
              <p className="text-gray-600">Selamat datang kembali</p>
            </div>
            <div className="flex items-center gap-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-1 bg-orange-100 px-3 py-2 rounded-full"
              >
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="text-orange-700">{streak} hari</span>
              </motion.div>
            </div>
          </div>

          {/* Level & Points Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 border-0">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <Star className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-white/80 text-sm">Level {level}</p>
                    <p className="text-xs text-white/60">Master Keuangan</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="flex items-center gap-1">
                    <Zap className="w-4 h-4 text-yellow-300" />
                    {points.toLocaleString('id-ID')} Poin
                  </p>
                  <p className="text-xs text-white/60">{levelProgress}% ke level berikutnya</p>
                </div>
              </div>
              <Progress value={levelProgress} className="h-2 bg-white/20" />
            </Card>
          </motion.div>
        </div>

        {/* Balance Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="bg-white p-6 shadow-lg">
            <div className="flex items-center gap-2 mb-4">
              <Wallet className="w-5 h-5 text-purple-600" />
              <span className="text-gray-600">Saldo Total</span>
            </div>
            <h2 className="text-gray-900 mb-4">
              Rp {balance.toLocaleString('id-ID')}
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-50 p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-gray-600">Pemasukan</span>
                </div>
                <p className="text-green-600">
                  Rp {income.toLocaleString('id-ID')}
                </p>
              </div>
              <div className="bg-red-50 p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingDown className="w-4 h-4 text-red-600" />
                  <span className="text-sm text-gray-600">Pengeluaran</span>
                </div>
                <p className="text-red-600">
                  Rp {expense.toLocaleString('id-ID')}
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Weekly Spending Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="bg-white p-4 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900">Pengeluaran Mingguan</h3>
              <button
                onClick={() => onNavigate('transactions')}
                className="text-purple-600 text-sm flex items-center gap-1"
              >
                Lihat Detail
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  formatter={(value: number) => `Rp ${value.toLocaleString('id-ID')}`}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
                />
                <Bar dataKey="amount" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Category Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="bg-white p-4 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900">Kategori Pengeluaran</h3>
              <button
                onClick={() => onNavigate('budget')}
                className="text-purple-600 text-sm flex items-center gap-1"
              >
                Kelola Anggaran
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center justify-center mb-4">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => `Rp ${value.toLocaleString('id-ID')}`}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {categoryData.map((category, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                    <span className="text-sm text-gray-700">{category.name}</span>
                  </div>
                  <span className="text-sm text-gray-900">
                    Rp {category.value.toLocaleString('id-ID')}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="grid grid-cols-2 gap-4">
            <Card
              onClick={() => onNavigate('challenges')}
              className="bg-gradient-to-br from-orange-400 to-red-500 p-4 text-white cursor-pointer hover:shadow-lg transition-shadow"
            >
              <Trophy className="w-6 h-6 mb-2" />
              <p className="text-sm opacity-90">Tantangan Aktif</p>
              <h3>3 Tersedia</h3>
            </Card>
            <Card
              onClick={() => onNavigate('goals')}
              className="bg-gradient-to-br from-green-400 to-teal-500 p-4 text-white cursor-pointer hover:shadow-lg transition-shadow"
            >
              <Star className="w-6 h-6 mb-2" />
              <p className="text-sm opacity-90">Target Tercapai</p>
              <h3>75%</h3>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
