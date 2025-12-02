import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Search, Filter, ArrowUpRight, ArrowDownRight, Calendar, ShoppingBag, Coffee, Car, Gamepad2, Home as HomeIcon } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { toast } from 'sonner@2.0.3';

interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: string;
  icon: string;
}

export function Transactions() {
  const [isAddingTransaction, setIsAddingTransaction] = useState(false);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      type: 'expense',
      amount: 45000,
      category: 'Makanan',
      description: 'Makan siang',
      date: '2025-12-02',
      icon: 'coffee',
    },
    {
      id: '2',
      type: 'income',
      amount: 5000000,
      category: 'Gaji',
      description: 'Gaji bulanan',
      date: '2025-12-01',
      icon: 'home',
    },
    {
      id: '3',
      type: 'expense',
      amount: 150000,
      category: 'Transport',
      description: 'Isi bensin',
      date: '2025-12-01',
      icon: 'car',
    },
    {
      id: '4',
      type: 'expense',
      amount: 250000,
      category: 'Hiburan',
      description: 'Nonton bioskop',
      date: '2025-11-30',
      icon: 'gamepad',
    },
    {
      id: '5',
      type: 'expense',
      amount: 320000,
      category: 'Belanja',
      description: 'Belanja bulanan',
      date: '2025-11-30',
      icon: 'shopping',
    },
  ]);

  const [formData, setFormData] = useState({
    type: 'expense',
    amount: '',
    category: '',
    description: '',
  });

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: JSX.Element } = {
      coffee: <Coffee className="w-5 h-5" />,
      home: <HomeIcon className="w-5 h-5" />,
      car: <Car className="w-5 h-5" />,
      gamepad: <Gamepad2 className="w-5 h-5" />,
      shopping: <ShoppingBag className="w-5 h-5" />,
    };
    return icons[category] || <ShoppingBag className="w-5 h-5" />;
  };

  const handleAddTransaction = () => {
    if (!formData.amount || !formData.category || !formData.description) {
      toast.error('Mohon lengkapi semua field');
      return;
    }

    const iconMap: { [key: string]: string } = {
      'Makanan': 'coffee',
      'Gaji': 'home',
      'Transport': 'car',
      'Hiburan': 'gamepad',
      'Belanja': 'shopping',
    };

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: formData.type as 'income' | 'expense',
      amount: parseFloat(formData.amount),
      category: formData.category,
      description: formData.description,
      date: new Date().toISOString().split('T')[0],
      icon: iconMap[formData.category] || 'shopping',
    };

    setTransactions([newTransaction, ...transactions]);
    setFormData({ type: 'expense', amount: '', category: '', description: '' });
    setIsAddingTransaction(false);
    
    toast.success('🎉 Transaksi berhasil ditambahkan! +10 poin', {
      duration: 3000,
    });
  };

  const filteredTransactions = transactions.filter(t => {
    const matchesFilter = filter === 'all' || t.type === filter;
    const matchesSearch = t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const groupedTransactions = filteredTransactions.reduce((acc, transaction) => {
    const date = transaction.date;
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(transaction);
    return acc;
  }, {} as { [key: string]: Transaction[] });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Hari Ini';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Kemarin';
    } else {
      return date.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="max-w-md mx-auto px-4 py-6 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900">Transaksi</h1>
            <p className="text-gray-600">Kelola keuangan Anda</p>
          </div>
          <Sheet open={isAddingTransaction} onOpenChange={setIsAddingTransaction}>
            <SheetTrigger asChild>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="w-4 h-4 mr-2" />
                Tambah
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="h-[90vh]">
              <SheetHeader>
                <SheetTitle>Tambah Transaksi Baru</SheetTitle>
              </SheetHeader>
              <div className="space-y-4 mt-6">
                <div className="space-y-2">
                  <Label>Tipe Transaksi</Label>
                  <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="expense">Pengeluaran</SelectItem>
                      <SelectItem value="income">Pemasukan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Nominal</Label>
                  <Input
                    type="number"
                    placeholder="Masukkan nominal"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Kategori</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      {formData.type === 'expense' ? (
                        <>
                          <SelectItem value="Makanan">Makanan</SelectItem>
                          <SelectItem value="Transport">Transport</SelectItem>
                          <SelectItem value="Hiburan">Hiburan</SelectItem>
                          <SelectItem value="Belanja">Belanja</SelectItem>
                        </>
                      ) : (
                        <>
                          <SelectItem value="Gaji">Gaji</SelectItem>
                          <SelectItem value="Bonus">Bonus</SelectItem>
                          <SelectItem value="Investasi">Investasi</SelectItem>
                        </>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Deskripsi</Label>
                  <Input
                    placeholder="Masukkan deskripsi"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>

                <Button
                  onClick={handleAddTransaction}
                  className="w-full bg-purple-600 hover:bg-purple-700"
                >
                  Simpan Transaksi
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Search & Filter */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Cari transaksi..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('all')}
              className={filter === 'all' ? 'bg-purple-600' : ''}
            >
              <Filter className="w-4 h-4 mr-1" />
              Semua
            </Button>
            <Button
              variant={filter === 'income' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('income')}
              className={filter === 'income' ? 'bg-green-600 hover:bg-green-700' : ''}
            >
              <ArrowUpRight className="w-4 h-4 mr-1" />
              Pemasukan
            </Button>
            <Button
              variant={filter === 'expense' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('expense')}
              className={filter === 'expense' ? 'bg-red-600 hover:bg-red-700' : ''}
            >
              <ArrowDownRight className="w-4 h-4 mr-1" />
              Pengeluaran
            </Button>
          </div>
        </div>

        {/* Transaction List */}
        <div className="space-y-4 pb-4">
          {Object.entries(groupedTransactions).map(([date, transactions]) => (
            <div key={date} className="space-y-3">
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">{formatDate(date)}</span>
              </div>
              <div className="space-y-2">
                {transactions.map((transaction, index) => (
                  <motion.div
                    key={transaction.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <Card className="p-4 bg-white shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`p-3 rounded-full ${
                            transaction.type === 'income' 
                              ? 'bg-green-100 text-green-600' 
                              : 'bg-purple-100 text-purple-600'
                          }`}>
                            {getCategoryIcon(transaction.icon)}
                          </div>
                          <div>
                            <p className="text-gray-900">{transaction.description}</p>
                            <p className="text-sm text-gray-500">{transaction.category}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`${
                            transaction.type === 'income' 
                              ? 'text-green-600' 
                              : 'text-red-600'
                          }`}>
                            {transaction.type === 'income' ? '+' : '-'} Rp {transaction.amount.toLocaleString('id-ID')}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
