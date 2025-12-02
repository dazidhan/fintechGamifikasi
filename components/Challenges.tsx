import { useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, Clock, Zap, CheckCircle2, Circle, Flame, Star } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner@2.0.3';

interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly';
  reward: number;
  progress: number;
  target: number;
  completed: boolean;
  expiresIn: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export function Challenges() {
  const [challenges, setChallenges] = useState<Challenge[]>([
    {
      id: '1',
      title: 'Hemat Hari Ini',
      description: 'Tidak mengeluarkan uang untuk jajan hari ini',
      type: 'daily',
      reward: 15,
      progress: 0,
      target: 1,
      completed: false,
      expiresIn: '18 jam',
      difficulty: 'easy',
    },
    {
      id: '2',
      title: 'Catat Semua Transaksi',
      description: 'Catat minimal 5 transaksi hari ini',
      type: 'daily',
      reward: 20,
      progress: 3,
      target: 5,
      completed: false,
      expiresIn: '18 jam',
      difficulty: 'medium',
    },
    {
      id: '3',
      title: 'Tetap di Bawah Budget',
      description: 'Pengeluaran harian tidak melebihi Rp50.000',
      type: 'daily',
      reward: 25,
      progress: 35000,
      target: 50000,
      completed: false,
      expiresIn: '18 jam',
      difficulty: 'hard',
    },
    {
      id: '4',
      title: 'Tabungan Mingguan',
      description: 'Menabung minimal Rp200.000 minggu ini',
      type: 'weekly',
      reward: 50,
      progress: 150000,
      target: 200000,
      completed: false,
      expiresIn: '3 hari',
      difficulty: 'medium',
    },
    {
      id: '5',
      title: 'Konsisten Mencatat',
      description: 'Catat transaksi setiap hari selama seminggu',
      type: 'weekly',
      reward: 75,
      progress: 5,
      target: 7,
      completed: false,
      expiresIn: '3 hari',
      difficulty: 'hard',
    },
    {
      id: '6',
      title: 'Hemat Makan',
      description: 'Masak sendiri 5 kali minggu ini',
      type: 'weekly',
      reward: 60,
      progress: 5,
      target: 5,
      completed: true,
      expiresIn: '3 hari',
      difficulty: 'medium',
    },
  ]);

  const dailyChallenges = challenges.filter(c => c.type === 'daily');
  const weeklyChallenges = challenges.filter(c => c.type === 'weekly');
  const completedToday = dailyChallenges.filter(c => c.completed).length;
  const totalDaily = dailyChallenges.length;

  const handleCompleteChallenge = (challengeId: string) => {
    setChallenges(challenges.map(challenge => {
      if (challenge.id === challengeId && !challenge.completed) {
        toast.success(`🎉 Tantangan selesai! +${challenge.reward} poin`, {
          duration: 3000,
        });
        return { ...challenge, completed: true, progress: challenge.target };
      }
      return challenge;
    }));
  };

  const handleProgressChallenge = (challengeId: string) => {
    setChallenges(challenges.map(challenge => {
      if (challenge.id === challengeId && !challenge.completed) {
        const newProgress = Math.min(challenge.progress + 1, challenge.target);
        const isCompleted = newProgress >= challenge.target;
        
        if (isCompleted) {
          toast.success(`🎉 Tantangan selesai! +${challenge.reward} poin`, {
            duration: 3000,
          });
        } else {
          toast.success('Progres bertambah! Terus semangat! 💪');
        }
        
        return { 
          ...challenge, 
          progress: newProgress,
          completed: isCompleted,
        };
      }
      return challenge;
    }));
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-700';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'hard':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'Mudah';
      case 'medium':
        return 'Sedang';
      case 'hard':
        return 'Sulit';
      default:
        return difficulty;
    }
  };

  const ChallengeCard = ({ challenge, index }: { challenge: Challenge; index: number }) => {
    const percentage = (challenge.progress / challenge.target) * 100;
    
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: index * 0.1 }}
      >
        <Card className={`p-4 ${challenge.completed ? 'bg-purple-50 border-purple-200' : 'bg-white'}`}>
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h4 className={`${challenge.completed ? 'text-purple-900' : 'text-gray-900'}`}>
                  {challenge.title}
                </h4>
                {challenge.completed && <CheckCircle2 className="w-5 h-5 text-purple-600" />}
              </div>
              <p className="text-sm text-gray-600 mb-2">{challenge.description}</p>
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(challenge.difficulty)}`}>
                  {getDifficultyLabel(challenge.difficulty)}
                </span>
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {challenge.expiresIn}
                </span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded-full">
                <Zap className="w-3 h-3 text-yellow-600" />
                <span className="text-xs text-yellow-700">+{challenge.reward}</span>
              </div>
            </div>
          </div>

          {!challenge.completed && (
            <>
              <div className="space-y-2 mb-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Progres</span>
                  <span className="text-gray-900">
                    {challenge.progress} / {challenge.target}
                  </span>
                </div>
                <Progress value={percentage} className="h-2" />
              </div>

              <div className="flex gap-2">
                {challenge.progress < challenge.target && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleProgressChallenge(challenge.id)}
                    className="flex-1"
                  >
                    Update Progres
                  </Button>
                )}
                {challenge.progress >= challenge.target && (
                  <Button
                    size="sm"
                    onClick={() => handleCompleteChallenge(challenge.id)}
                    className="flex-1 bg-purple-600 hover:bg-purple-700"
                  >
                    Klaim Reward
                  </Button>
                )}
              </div>
            </>
          )}

          {challenge.completed && (
            <div className="bg-purple-100 p-3 rounded-lg">
              <p className="text-sm text-purple-700 text-center">
                ✅ Tantangan selesai! Reward telah diklaim.
              </p>
            </div>
          )}
        </Card>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-gray-900">Tantangan</h1>
          <p className="text-gray-600">Selesaikan untuk dapatkan poin</p>
        </div>

        {/* Daily Progress Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-3 rounded-lg">
                  <Flame className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-white/80">Tantangan Hari Ini</p>
                  <h3>{completedToday} / {totalDaily} Selesai</h3>
                </div>
              </div>
              <Trophy className="w-8 h-8 text-white/80" />
            </div>
            <Progress 
              value={(completedToday / totalDaily) * 100} 
              className="h-2 bg-white/20"
            />
          </Card>
        </motion.div>

        {/* Challenges Tabs */}
        <Tabs defaultValue="daily" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="daily">
              Harian ({dailyChallenges.filter(c => !c.completed).length})
            </TabsTrigger>
            <TabsTrigger value="weekly">
              Mingguan ({weeklyChallenges.filter(c => !c.completed).length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="daily" className="space-y-4 mt-4">
            {dailyChallenges.filter(c => !c.completed).length === 0 ? (
              <Card className="p-8 text-center bg-white">
                <Trophy className="w-12 h-12 mx-auto mb-3 text-purple-600" />
                <h3 className="text-gray-900 mb-2">Semua Tantangan Selesai!</h3>
                <p className="text-gray-600">
                  Kembali lagi besok untuk tantangan baru
                </p>
              </Card>
            ) : (
              dailyChallenges
                .filter(c => !c.completed)
                .map((challenge, index) => (
                  <ChallengeCard key={challenge.id} challenge={challenge} index={index} />
                ))
            )}

            {/* Completed Daily Challenges */}
            {dailyChallenges.filter(c => c.completed).length > 0 && (
              <div className="space-y-3">
                <h4 className="text-sm text-gray-600">Selesai Hari Ini</h4>
                {dailyChallenges
                  .filter(c => c.completed)
                  .map((challenge, index) => (
                    <ChallengeCard key={challenge.id} challenge={challenge} index={index} />
                  ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="weekly" className="space-y-4 mt-4">
            {weeklyChallenges.filter(c => !c.completed).length === 0 ? (
              <Card className="p-8 text-center bg-white">
                <Star className="w-12 h-12 mx-auto mb-3 text-purple-600" />
                <h3 className="text-gray-900 mb-2">Minggu Ini Sempurna!</h3>
                <p className="text-gray-600">
                  Semua tantangan mingguan telah selesai
                </p>
              </Card>
            ) : (
              weeklyChallenges
                .filter(c => !c.completed)
                .map((challenge, index) => (
                  <ChallengeCard key={challenge.id} challenge={challenge} index={index} />
                ))
            )}

            {/* Completed Weekly Challenges */}
            {weeklyChallenges.filter(c => c.completed).length > 0 && (
              <div className="space-y-3">
                <h4 className="text-sm text-gray-600">Selesai Minggu Ini</h4>
                {weeklyChallenges
                  .filter(c => c.completed)
                  .map((challenge, index) => (
                    <ChallengeCard key={challenge.id} challenge={challenge} index={index} />
                  ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Tips Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="bg-blue-50 p-4 border-blue-200">
            <h4 className="text-blue-900 mb-2">🎯 Tips Menyelesaikan Tantangan</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Prioritaskan tantangan dengan reward tertinggi</li>
              <li>• Selesaikan tantangan mudah terlebih dahulu untuk momentum</li>
              <li>• Cek tantangan setiap pagi untuk perencanaan harian</li>
              <li>• Konsistensi adalah kunci untuk level up!</li>
            </ul>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
