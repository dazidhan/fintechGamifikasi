import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Target, TrendingUp, Calendar, CheckCircle2, Circle } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { toast } from 'sonner@2.0.3';

interface Goal {
  id: string;
  title: string;
  target: number;
  current: number;
  deadline: string;
  color: string;
  completed: boolean;
}

export function Goals() {
  const [isAddingGoal, setIsAddingGoal] = useState(false);
  const [goals, setGoals] = useState<Goal[]>([
    {
      id: '1',
      title: 'Liburan ke Bali',
      target: 10000000,
      current: 7500000,
      deadline: '2025-06-01',
      color: '#8B5CF6',
      completed: false,
    },
    {
      id: '2',
      title: 'Dana Darurat',
      target: 20000000,
      current: 12000000,
      deadline: '2025-12-31',
      color: '#06B6D4',
      completed: false,
    },
    {
      id: '3',
      title: 'Beli Laptop Baru',
      target: 15000000,
      current: 15000000,
      deadline: '2025-03-01',
      color: '#10B981',
      completed: true,
    },
    {
      id: '4',
      title: 'Investasi Saham',
      target: 5000000,
      current: 3000000,
      deadline: '2025-04-01',
      color: '#F59E0B',
      completed: false,
    },
  ]);

  const [formData, setFormData] = useState({
    title: '',
    target: '',
    deadline: '',
  });

  const activeGoals = goals.filter(g => !g.completed);
  const completedGoals = goals.filter(g => g.completed);
  const totalProgress = goals.length > 0
    ? (goals.reduce((sum, g) => sum + (g.current / g.target) * 100, 0) / goals.length)
    : 0;

  const handleAddGoal = () => {
    if (!formData.title || !formData.target || !formData.deadline) {
      toast.error('Mohon lengkapi semua field');
      return;
    }

    const colors = ['#8B5CF6', '#06B6D4', '#F59E0B', '#10B981', '#EF4444', '#EC4899'];
    const newGoal: Goal = {
      id: Date.now().toString(),
      title: formData.title,
      target: parseFloat(formData.target),
      current: 0,
      deadline: formData.deadline,
      color: colors[Math.floor(Math.random() * colors.length)],
      completed: false,
    };

    setGoals([...goals, newGoal]);
    setFormData({ title: '', target: '', deadline: '' });
    setIsAddingGoal(false);
    
    toast.success('🎯 Target keuangan berhasil dibuat! +20 poin');
  };

  const handleAddProgress = (goalId: string, amount: number) => {
    setGoals(goals.map(goal => {
      if (goal.id === goalId) {
        const newCurrent = Math.min(goal.current + amount, goal.target);
        const wasCompleted = goal.completed;
        const isNowCompleted = newCurrent >= goal.target;
        
        if (!wasCompleted && isNowCompleted) {
          toast.success('🎉 Selamat! Target tercapai! +50 poin + Badge baru!', {
            duration: 5000,
          });
        } else {
          toast.success('✅ Progres ditambahkan! +5 poin');
        }
        
        return {
          ...goal,
          current: newCurrent,
          completed: isNowCompleted,
        };
      }
      return goal;
    }));
  };

  const getDaysRemaining = (deadline: string) => {
    const today = new Date();
    const target = new Date(deadline);
    const diff = Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diff < 0) return { text: 'Terlewat', color: 'text-red-600' };
    if (diff === 0) return { text: 'Hari ini', color: 'text-orange-600' };
    if (diff === 1) return { text: 'Besok', color: 'text-orange-600' };
    if (diff <= 30) return { text: `${diff} hari lagi`, color: 'text-orange-600' };
    return { text: `${diff} hari lagi`, color: 'text-gray-600' };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900">Target Keuangan</h1>
            <p className="text-gray-600">Wujudkan impian Anda</p>
          </div>
          <Sheet open={isAddingGoal} onOpenChange={setIsAddingGoal}>
            <SheetTrigger asChild>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="w-4 h-4 mr-2" />
                Tambah
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="h-[70vh]">
              <SheetHeader>
                <SheetTitle>Buat Target Baru</SheetTitle>
              </SheetHeader>
              <div className="space-y-4 mt-6">
                <div className="space-y-2">
                  <Label>Nama Target</Label>
                  <Input
                    placeholder="Contoh: Liburan ke Bali"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Target Nominal (Rp)</Label>
                  <Input
                    type="number"
                    placeholder="Masukkan target nominal"
                    value={formData.target}
                    onChange={(e) => setFormData({ ...formData, target: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Batas Waktu</Label>
                  <Input
                    type="date"
                    value={formData.deadline}
                    onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  />
                </div>

                <Button
                  onClick={handleAddGoal}
                  className="w-full bg-purple-600 hover:bg-purple-700"
                >
                  Simpan Target
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Overall Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5" />
              <span className="text-white/80">Progres Keseluruhan</span>
            </div>
            <h2 className="mb-4">
              {totalProgress.toFixed(0)}%
            </h2>
            <Progress value={totalProgress} className="h-2 bg-white/20 mb-4" />
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-white/10 p-3 rounded-lg">
                <p className="text-white/80 text-sm">Target Aktif</p>
                <p className="text-xl">{activeGoals.length}</p>
              </div>
              <div className="bg-white/10 p-3 rounded-lg">
                <p className="text-white/80 text-sm">Tercapai</p>
                <p className="text-xl">{completedGoals.length}</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Active Goals */}
        {activeGoals.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-gray-900">Target Aktif</h3>
            
            {activeGoals.map((goal, index) => {
              const percentage = (goal.current / goal.target) * 100;
              const remaining = goal.target - goal.current;
              const daysInfo = getDaysRemaining(goal.deadline);
              
              return (
                <motion.div
                  key={goal.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="p-4 bg-white shadow-sm">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: goal.color }}
                        />
                        <div>
                          <p className="text-gray-900">{goal.title}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Calendar className="w-3 h-3 text-gray-400" />
                            <span className={`text-xs ${daysInfo.color}`}>
                              {daysInfo.text}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Circle className="w-5 h-5 text-gray-300" />
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">
                          Rp {goal.current.toLocaleString('id-ID')}
                        </span>
                        <span className="text-gray-900">
                          {percentage.toFixed(0)}%
                        </span>
                      </div>
                      <Progress
                        value={percentage}
                        className="h-2"
                        style={{
                          // @ts-ignore
                          '--progress-color': goal.color,
                        }}
                      />
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-xs text-gray-500">
                            Target: Rp {goal.target.toLocaleString('id-ID')}
                          </p>
                          <p className="text-xs text-gray-500">
                            Kurang: Rp {remaining.toLocaleString('id-ID')}
                          </p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            const amount = prompt('Masukkan jumlah yang ingin ditambahkan:');
                            if (amount && !isNaN(parseFloat(amount))) {
                              handleAddProgress(goal.id, parseFloat(amount));
                            }
                          }}
                        >
                          <Plus className="w-3 h-3 mr-1" />
                          Tambah
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Completed Goals */}
        {completedGoals.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-gray-900">Target Tercapai</h3>
            
            {completedGoals.map((goal, index) => (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="p-4 bg-green-50 border-green-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: goal.color }}
                      />
                      <div>
                        <p className="text-gray-900">{goal.title}</p>
                        <p className="text-xs text-green-600 mt-1">Target tercapai! 🎉</p>
                      </div>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>

                  <div className="space-y-2">
                    <Progress value={100} className="h-2 bg-green-200" />
                    <p className="text-sm text-gray-600">
                      Rp {goal.target.toLocaleString('id-ID')}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Motivational Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="bg-blue-50 p-4 border-blue-200">
            <h4 className="text-blue-900 mb-2">💪 Tips Mencapai Target</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Pecah target besar menjadi milestone kecil yang mudah dicapai</li>
              <li>• Sisihkan penghasilan secara otomatis setiap bulan</li>
              <li>• Pantau progres secara rutin untuk tetap termotivasi</li>
              <li>• Rayakan setiap pencapaian milestone!</li>
            </ul>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
