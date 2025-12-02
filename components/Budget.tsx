import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, AlertCircle, TrendingDown, Edit, Trash2 } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';

interface Budget {
  id: string;
  category: string;
  limit: number;
  spent: number;
  color: string;
}

export function Budget() {
  const [isAddingBudget, setIsAddingBudget] = useState(false);
  const [budgets, setBudgets] = useState<Budget[]>([
    {
      id: '1',
      category: 'Makanan',
      limit: 2000000,
      spent: 1200000,
      color: '#8B5CF6',
    },
    {
      id: '2',
      category: 'Transport',
      limit: 1000000,
      spent: 800000,
      color: '#06B6D4',
    },
    {
      id: '3',
      category: 'Hiburan',
      limit: 800000,
      spent: 500000,
      color: '#F59E0B',
    },
    {
      id: '4',
      category: 'Belanja',
      limit: 1500000,
      spent: 600000,
      color: '#10B981',
    },
  ]);

  const [formData, setFormData] = useState({
    category: '',
    limit: '',
  });

  const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const overallPercentage = (totalSpent / totalBudget) * 100;

  const handleAddBudget = () => {
    if (!formData.category || !formData.limit) {
      toast.error('Mohon lengkapi semua field');
      return;
    }

    const colors = ['#8B5CF6', '#06B6D4', '#F59E0B', '#10B981', '#EF4444'];
    const newBudget: Budget = {
      id: Date.now().toString(),
      category: formData.category,
      limit: parseFloat(formData.limit),
      spent: 0,
      color: colors[Math.floor(Math.random() * colors.length)],
    };

    setBudgets([...budgets, newBudget]);
    setFormData({ category: '', limit: '' });
    setIsAddingBudget(false);
    
    toast.success('✅ Anggaran berhasil dibuat! +15 poin');
  };

  const handleDeleteBudget = (id: string) => {
    setBudgets(budgets.filter(b => b.id !== id));
    toast.success('Anggaran berhasil dihapus');
  };

  const getWarningStatus = (spent: number, limit: number) => {
    const percentage = (spent / limit) * 100;
    if (percentage >= 90) return { color: 'text-red-600', bg: 'bg-red-50', message: 'Hampir habis!' };
    if (percentage >= 70) return { color: 'text-orange-600', bg: 'bg-orange-50', message: 'Perhatian!' };
    return { color: 'text-green-600', bg: 'bg-green-50', message: 'Aman' };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900">Anggaran</h1>
            <p className="text-gray-600">Kelola pengeluaran Anda</p>
          </div>
          <Sheet open={isAddingBudget} onOpenChange={setIsAddingBudget}>
            <SheetTrigger asChild>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="w-4 h-4 mr-2" />
                Tambah
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="h-[70vh]">
              <SheetHeader>
                <SheetTitle>Buat Anggaran Baru</SheetTitle>
              </SheetHeader>
              <div className="space-y-4 mt-6">
                <div className="space-y-2">
                  <Label>Kategori</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Makanan">Makanan</SelectItem>
                      <SelectItem value="Transport">Transport</SelectItem>
                      <SelectItem value="Hiburan">Hiburan</SelectItem>
                      <SelectItem value="Belanja">Belanja</SelectItem>
                      <SelectItem value="Kesehatan">Kesehatan</SelectItem>
                      <SelectItem value="Pendidikan">Pendidikan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Batas Anggaran (Rp)</Label>
                  <Input
                    type="number"
                    placeholder="Masukkan batas anggaran"
                    value={formData.limit}
                    onChange={(e) => setFormData({ ...formData, limit: e.target.value })}
                  />
                </div>

                <Button
                  onClick={handleAddBudget}
                  className="w-full bg-purple-600 hover:bg-purple-700"
                >
                  Simpan Anggaran
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Overall Budget Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="w-5 h-5" />
              <span className="text-white/80">Total Anggaran Bulanan</span>
            </div>
            <h2 className="mb-4">
              Rp {totalBudget.toLocaleString('id-ID')}
            </h2>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Terpakai: Rp {totalSpent.toLocaleString('id-ID')}</span>
                <span>{overallPercentage.toFixed(0)}%</span>
              </div>
              <Progress value={overallPercentage} className="h-2 bg-white/20" />
            </div>
            <div className="mt-4 flex items-center gap-2 bg-white/10 p-3 rounded-lg">
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm">
                Sisa: Rp {(totalBudget - totalSpent).toLocaleString('id-ID')}
              </span>
            </div>
          </Card>
        </motion.div>

        {/* Budget List */}
        <div className="space-y-4">
          <h3 className="text-gray-900">Anggaran per Kategori</h3>
          
          {budgets.map((budget, index) => {
            const percentage = (budget.spent / budget.limit) * 100;
            const status = getWarningStatus(budget.spent, budget.limit);
            
            return (
              <motion.div
                key={budget.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="p-4 bg-white shadow-sm">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: budget.color }}
                      />
                      <div>
                        <p className="text-gray-900">{budget.category}</p>
                        <p className="text-sm text-gray-500">
                          Limit: Rp {budget.limit.toLocaleString('id-ID')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-1 rounded-full ${status.bg} ${status.color}`}>
                        {status.message}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteBudget(budget.id)}
                        className="h-8 w-8 p-0"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        Terpakai: Rp {budget.spent.toLocaleString('id-ID')}
                      </span>
                      <span className={status.color}>
                        {percentage.toFixed(0)}%
                      </span>
                    </div>
                    <Progress
                      value={percentage}
                      className="h-2"
                      style={{
                        // @ts-ignore
                        '--progress-color': budget.color,
                      }}
                    />
                    <p className="text-xs text-gray-500">
                      Sisa: Rp {(budget.limit - budget.spent).toLocaleString('id-ID')}
                    </p>
                  </div>

                  {percentage >= 70 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-3 flex items-center gap-2 bg-orange-50 p-3 rounded-lg"
                    >
                      <AlertCircle className="w-4 h-4 text-orange-600" />
                      <span className="text-sm text-orange-700">
                        {percentage >= 90
                          ? 'Anggaran hampir habis! Perhatikan pengeluaran Anda.'
                          : 'Anda sudah menggunakan lebih dari 70% anggaran.'}
                      </span>
                    </motion.div>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Tips Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="bg-blue-50 p-4 border-blue-200">
            <h4 className="text-blue-900 mb-2">💡 Tips Mengatur Anggaran</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Terapkan aturan 50/30/20: 50% kebutuhan, 30% keinginan, 20% tabungan</li>
              <li>• Tinjau anggaran setiap minggu untuk tetap on track</li>
              <li>• Sisihkan dana darurat minimal 3-6 bulan pengeluaran</li>
            </ul>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
