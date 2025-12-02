import { motion } from 'motion/react';
import { 
  User, 
  Star, 
  Trophy, 
  Award, 
  TrendingUp, 
  Flame, 
  Zap,
  Target,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  color: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  completed: boolean;
}

export function Profile() {
  const userStats = {
    name: 'Pengguna',
    level: 12,
    points: 2850,
    nextLevelPoints: 3000,
    streak: 14,
    bestStreak: 28,
    totalTransactions: 156,
    goalsCompleted: 3,
    challengesCompleted: 45,
    daysActive: 62,
  };

  const badges: Badge[] = [
    {
      id: '1',
      name: 'Pemula',
      description: 'Catat transaksi pertama',
      icon: 'star',
      unlocked: true,
      unlockedAt: '2024-10-01',
      color: '#10B981',
    },
    {
      id: '2',
      name: 'Konsisten',
      description: '7 hari streak',
      icon: 'flame',
      unlocked: true,
      unlockedAt: '2024-10-15',
      color: '#F59E0B',
    },
    {
      id: '3',
      name: 'Master Budget',
      description: 'Kelola 5 kategori anggaran',
      icon: 'target',
      unlocked: true,
      unlockedAt: '2024-11-01',
      color: '#8B5CF6',
    },
    {
      id: '4',
      name: 'Pencatat Ulung',
      description: 'Catat 100 transaksi',
      icon: 'check',
      unlocked: true,
      unlockedAt: '2024-11-20',
      color: '#06B6D4',
    },
    {
      id: '5',
      name: 'Penabung Hebat',
      description: 'Capai 1 target keuangan',
      icon: 'trophy',
      unlocked: true,
      unlockedAt: '2024-11-25',
      color: '#EF4444',
    },
    {
      id: '6',
      name: 'Rajin Tantangan',
      description: 'Selesaikan 50 tantangan',
      icon: 'award',
      unlocked: false,
      color: '#EC4899',
    },
    {
      id: '7',
      name: 'Streak Master',
      description: '30 hari streak berturut-turut',
      icon: 'flame',
      unlocked: false,
      color: '#F97316',
    },
    {
      id: '8',
      name: 'Jutawan',
      description: 'Tabungan mencapai 10 juta',
      icon: 'star',
      unlocked: false,
      color: '#FBBF24',
    },
  ];

  const achievements: Achievement[] = [
    {
      id: '1',
      title: 'Catat 200 Transaksi',
      description: 'Catat total 200 transaksi',
      progress: 156,
      target: 200,
      completed: false,
    },
    {
      id: '2',
      title: 'Selesaikan 50 Tantangan',
      description: 'Selesaikan total 50 tantangan',
      progress: 45,
      target: 50,
      completed: false,
    },
    {
      id: '3',
      title: 'Raih Level 15',
      description: 'Naik ke level 15',
      progress: 12,
      target: 15,
      completed: false,
    },
    {
      id: '4',
      title: 'Pencapaian 5 Target',
      description: 'Selesaikan 5 target keuangan',
      progress: 3,
      target: 5,
      completed: false,
    },
  ];

  const levelProgress = ((userStats.points - (userStats.nextLevelPoints - 150)) / 150) * 100;

  const getBadgeIcon = (icon: string) => {
    const icons: { [key: string]: JSX.Element } = {
      star: <Star className="w-6 h-6" />,
      flame: <Flame className="w-6 h-6" />,
      target: <Target className="w-6 h-6" />,
      check: <CheckCircle2 className="w-6 h-6" />,
      trophy: <Trophy className="w-6 h-6" />,
      award: <Award className="w-6 h-6" />,
    };
    return icons[icon] || <Star className="w-6 h-6" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Header Profile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <User className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h2>{userStats.name}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-full">
                    <Star className="w-3 h-3" />
                    <span className="text-xs">Level {userStats.level}</span>
                  </div>
                  <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-full">
                    <Flame className="w-3 h-3" />
                    <span className="text-xs">{userStats.streak} hari</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Poin: {userStats.points}</span>
                <span>Level {userStats.level + 1}: {userStats.nextLevelPoints}</span>
              </div>
              <Progress value={levelProgress} className="h-2 bg-white/20" />
              <p className="text-xs text-white/80">
                {userStats.nextLevelPoints - userStats.points} poin lagi untuk level berikutnya
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-4 bg-white">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-purple-600" />
                <span className="text-sm text-gray-600">Transaksi</span>
              </div>
              <p className="text-gray-900">{userStats.totalTransactions}</p>
            </Card>

            <Card className="p-4 bg-white">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-4 h-4 text-yellow-600" />
                <span className="text-sm text-gray-600">Tantangan</span>
              </div>
              <p className="text-gray-900">{userStats.challengesCompleted}</p>
            </Card>

            <Card className="p-4 bg-white">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-green-600" />
                <span className="text-sm text-gray-600">Target Tercapai</span>
              </div>
              <p className="text-gray-900">{userStats.goalsCompleted}</p>
            </Card>

            <Card className="p-4 bg-white">
              <div className="flex items-center gap-2 mb-2">
                <Flame className="w-4 h-4 text-orange-600" />
                <span className="text-sm text-gray-600">Best Streak</span>
              </div>
              <p className="text-gray-900">{userStats.bestStreak} hari</p>
            </Card>
          </div>
        </motion.div>

        {/* Badges & Achievements */}
        <Tabs defaultValue="badges" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="badges">
              Badge ({badges.filter(b => b.unlocked).length}/{badges.length})
            </TabsTrigger>
            <TabsTrigger value="achievements">
              Pencapaian
            </TabsTrigger>
          </TabsList>

          <TabsContent value="badges" className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              {badges.map((badge, index) => (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card
                    className={`p-4 text-center ${
                      badge.unlocked
                        ? 'bg-white border-2'
                        : 'bg-gray-100 opacity-60'
                    }`}
                    style={badge.unlocked ? { borderColor: badge.color } : {}}
                  >
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 ${
                        badge.unlocked ? 'opacity-100' : 'opacity-40'
                      }`}
                      style={badge.unlocked ? { backgroundColor: `${badge.color}20`, color: badge.color } : { backgroundColor: '#e5e7eb', color: '#9ca3af' }}
                    >
                      {badge.unlocked ? getBadgeIcon(badge.icon) : <Lock className="w-6 h-6" />}
                    </div>
                    <h4 className="text-sm text-gray-900 mb-1">{badge.name}</h4>
                    <p className="text-xs text-gray-600">{badge.description}</p>
                    {badge.unlocked && badge.unlockedAt && (
                      <p className="text-xs text-gray-400 mt-2">
                        {new Date(badge.unlockedAt).toLocaleDateString('id-ID', { 
                          day: 'numeric', 
                          month: 'short', 
                          year: 'numeric' 
                        })}
                      </p>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-4 mt-4">
            {achievements.map((achievement, index) => {
              const percentage = (achievement.progress / achievement.target) * 100;
              
              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="p-4 bg-white">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-gray-900 mb-1">{achievement.title}</h4>
                        <p className="text-sm text-gray-600">{achievement.description}</p>
                      </div>
                      {achievement.completed && (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      )}
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Progres</span>
                        <span className="text-gray-900">
                          {achievement.progress} / {achievement.target}
                        </span>
                      </div>
                      <Progress value={percentage} className="h-2" />
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </TabsContent>
        </Tabs>

        {/* Activity Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="bg-white p-4">
            <h3 className="text-gray-900 mb-4">Aktivitas Terakhir</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Zap className="w-4 h-4 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">Naik ke Level 12</p>
                  <p className="text-xs text-gray-500">Hari ini, 10:30</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Trophy className="w-4 h-4 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">Mendapat badge "Pencatat Ulung"</p>
                  <p className="text-xs text-gray-500">20 Nov 2024</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Flame className="w-4 h-4 text-orange-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">Streak 14 hari!</p>
                  <p className="text-xs text-gray-500">Hari ini</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Target className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">Target "Beli Laptop Baru" tercapai</p>
                  <p className="text-xs text-gray-500">1 Des 2024</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Motivational Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="bg-gradient-to-r from-green-400 to-teal-500 text-white p-6">
            <div className="flex items-center gap-3 mb-3">
              <Star className="w-8 h-8" />
              <div>
                <h3>Terus Semangat!</h3>
                <p className="text-sm text-white/80">Anda sudah aktif {userStats.daysActive} hari</p>
              </div>
            </div>
            <p className="text-sm">
              Konsistensi adalah kunci kesuksesan finansial. Teruskan kebiasaan baik Anda! 💪
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
