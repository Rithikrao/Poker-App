import React, { useState, useCallback } from 'react';
import {
  Wallet,
  Plus,
  Minus,
  Users,
  Trophy,
  Settings,
  Home,
  DollarSign,
  Coins,
  Play,
  PlusCircle,
  Search,
  ChevronRight,
  X,
  Check,
  History,
  User,
  LogOut,
  Menu,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  EyeOff,
  Copy,
  Crown,
  BookOpen,
  TrendingUp,
  Swords,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

// Types
interface Player {
  id: string;
  name: string;
  avatar: string;
  chips: number;
  isHost?: boolean;
  isBanker?: boolean;
  isActive?: boolean;
  cards?: string[];
  bet?: number;
  folded?: boolean;
  seat?: number;
}

interface Game {
  id: string;
  name: string;
  variant: string;
  mode: 'real' | 'fun';
  buyIn: number;
  smallBlind: number;
  bigBlind: number;
  maxPlayers: number;
  currentPlayers: number;
  status: 'waiting' | 'active' | 'completed';
  host: string;
  bankerType: 'platform' | 'player';
  bankerName?: string;
  players: Player[];
  pot: number;
  communityCards: string[];
  ledger: LedgerEntry[];
  createdAt: Date;
}

interface LedgerEntry {
  id: string;
  player: string;
  action: string;
  amount: number;
  timestamp: Date;
  balance: number;
}

interface Transaction {
  id: string;
  type: 'deposit' | 'withdraw' | 'game-buyin' | 'game-payout' | 'transfer';
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  date: Date;
  description: string;
}

// Constants
const POKER_VARIANTS = [
  { id: 'texas-holdem', name: 'Texas Hold\'em', description: 'Classic 2 hole cards, 5 community', icon: '♠️', players: '2-10', difficulty: 'Medium' },
  { id: 'omaha', name: 'Omaha Hi', description: '4 hole cards, use 2 with community', icon: '♥️', players: '2-10', difficulty: 'Hard' },
  { id: 'omaha-hi-lo', name: 'Omaha Hi-Lo', description: 'Split pot between high and low hands', icon: '♦️', players: '2-10', difficulty: 'Hard' },
  { id: '5-card-omaha', name: '5-Card Omaha', description: '5 hole cards, more action!', icon: '♣️', players: '2-10', difficulty: 'Hard' },
  { id: 'bomb-pot', name: 'Bomb Pot', description: 'No preflop betting - everyone sees flop!', icon: '💣', players: '2-10', difficulty: 'Medium' },
  { id: 'double-board-bomb-pot', name: 'Double Board Bomb Pot', description: 'Two flops! Split pot between winners', icon: '💥', players: '2-10', difficulty: 'Hard' },
  { id: 'pineapple', name: 'Pineapple', description: '3 hole cards, discard 1 pre-flop', icon: '🍍', players: '2-10', difficulty: 'Medium' },
  { id: 'crazy-pineapple', name: 'Crazy Pineapple', description: '3 hole cards, discard 1 AFTER flop', icon: '🤪', players: '2-10', difficulty: 'Medium' },
  { id: 'lazy-pineapple', name: 'Lazy Pineapple', description: '3 hole cards, use 0, 1, or 2 at showdown', icon: '😎', players: '2-10', difficulty: 'Easy' },
  { id: '999-poker', name: '999 Poker', description: 'Nines are wild, 3-card flops dealt face down', icon: '9️⃣', players: '2-8', difficulty: 'Medium' },
  { id: 'drop-poker', name: 'Drop Poker', description: 'Drop out of betting but stay in hand', icon: '🎯', players: '2-10', difficulty: 'Medium' },
  { id: 'short-deck', name: 'Short Deck Hold\'em', description: 'Cards 2-5 removed, more action!', icon: '🃏', players: '2-6', difficulty: 'Hard' },
  { id: 'seven-card-stud', name: '7-Card Stud', description: 'Classic stud poker, 7 cards total', icon: '🎩', players: '2-8', difficulty: 'Hard' },
  { id: 'five-card-draw', name: '5-Card Draw', description: 'Draw cards to improve your hand', icon: '📋', players: '2-6', difficulty: 'Easy' },
  { id: 'badugi', name: 'Badugi', description: 'Lowball poker, unique suits & ranks', icon: '🌀', players: '2-8', difficulty: 'Expert' },
  { id: 'mixed-game', name: 'Dealers Choice Mix', description: 'Dealer picks the variant each round!', icon: '🎲', players: '2-10', difficulty: 'Mixed' },
];

const WALLET_DATA = {
  real: { balance: 2500.00, currency: 'USD', bonus: 0, pending: 150.00 },
  fun: { balance: 150000, currency: 'Chips', bonus: 0, pending: 0 }
};

const SAMPLE_GAMES: Game[] = [
  {
    id: '1',
    name: 'Friday Night Home Game',
    variant: 'bomb-pot',
    mode: 'real',
    buyIn: 200,
    smallBlind: 1,
    bigBlind: 2,
    maxPlayers: 9,
    currentPlayers: 6,
    status: 'active',
    host: 'Mike S.',
    bankerType: 'platform',
    pot: 45,
    communityCards: ['A♠️', 'K♥️', '7♦️'],
    players: [
      { id: 'p1', name: 'You', avatar: '👤', chips: 350, seat: 0, isActive: true, cards: ['A♣️', 'Q♠️'] },
      { id: 'p2', name: 'Mike S.', avatar: '🎩', chips: 280, seat: 2, isHost: true, cards: ['???'] },
      { id: 'p3', name: 'Sarah J.', avatar: '👩', chips: 420, seat: 4, cards: ['???'] },
      { id: 'p4', name: 'Tom B.', avatar: '🧔', chips: 175, seat: 6, folded: true, cards: ['???'] },
      { id: 'p5', name: 'Lisa K.', avatar: '👩‍🦰', chips: 310, seat: 8, cards: ['???'] },
      { id: 'p6', name: 'John D.', avatar: '👨‍💼', chips: 265, seat: 1, cards: ['???'] },
    ],
    ledger: [],
    createdAt: new Date(Date.now() - 3600000)
  },
  {
    id: '2',
    name: 'Crazy Pineapple Cash',
    variant: 'crazy-pineapple',
    mode: 'fun',
    buyIn: 10000,
    smallBlind: 50,
    bigBlind: 100,
    maxPlayers: 6,
    currentPlayers: 4,
    status: 'waiting',
    host: 'Player789',
    bankerType: 'platform',
    pot: 0,
    communityCards: [],
    players: [],
    ledger: [],
    createdAt: new Date()
  },
  {
    id: '3',
    name: 'High Roller Omaha',
    variant: '5-card-omaha',
    mode: 'real',
    buyIn: 1000,
    smallBlind: 5,
    bigBlind: 10,
    maxPlayers: 8,
    currentPlayers: 7,
    status: 'active',
    host: 'AceHigh',
    bankerType: 'player',
    bankerName: 'AceHigh',
    pot: 120,
    communityCards: ['10♦️', 'J♠️', 'Q♥️', '2♣️'],
    players: [],
    ledger: [],
    createdAt: new Date(Date.now() - 7200000)
  }
];

const SAMPLE_TRANSACTIONS: Transaction[] = [
  { id: 't1', type: 'deposit', amount: 500, status: 'completed', date: new Date(Date.now() - 86400000), description: 'Deposit via Credit Card' },
  { id: 't2', type: 'game-buyin', amount: 200, status: 'completed', date: new Date(Date.now() - 3600000), description: 'Buy-in: Friday Night Home Game' },
  { id: 't3', type: 'game-payout', amount: 450, status: 'completed', date: new Date(Date.now() - 7200000), description: 'Payout: Omaha Bomb Pot' },
  { id: 't4', type: 'withdraw', amount: -300, status: 'pending', date: new Date(Date.now() - 1800000), description: 'Withdrawal to Bank' },
  { id: 't5', type: 'game-buyin', amount: -100, status: 'completed', date: new Date(Date.now() - 5400000), description: 'Buy-in: Sit & Go Tournament' },
];

const CHART_DATA = [
  { name: 'Mon', profit: 120, hands: 85 },
  { name: 'Tue', profit: -45, hands: 120 },
  { name: 'Wed', profit: 280, hands: 95 },
  { name: 'Thu', profit: 50, hands: 110 },
  { name: 'Fri', profit: -120, hands: 150 },
  { name: 'Sat', profit: 350, hands: 200 },
  { name: 'Sun', profit: 180, hands: 130 },
];

const VARIANT_STATS = [
  { name: 'Hold\'em', value: 45, color: '#10b981' },
  { name: 'Omaha', value: 25, color: '#3b82f6' },
  { name: 'Bomb Pot', value: 15, color: '#f59e0b' },
  { name: 'Pineapple', value: 10, color: '#ec4899' },
  { name: 'Other', value: 5, color: '#8b5cf6' },
];

// Utility Components
const Card: React.FC<{ suit: string; value: string; hidden?: boolean; className?: string }> = ({ suit, value, hidden, className = '' }) => {
  const isRed = suit === '♥️' || suit === '♦️';
  
  if (hidden) {
    return (
      <div className={`w-12 h-16 rounded-lg bg-gradient-to-br from-blue-800 to-blue-900 border-2 border-blue-600 flex items-center justify-center shadow-lg ${className}`}>
        <span className="text-2xl">🎴</span>
      </div>
    );
  }
  
  return (
    <div className={`w-12 h-16 rounded-lg bg-white border border-gray-300 flex flex-col items-center justify-center shadow-md ${className}`}>
      <span className={`text-lg font-bold ${isRed ? 'text-red-600' : 'text-gray-900'}`}>{value}</span>
      <span className="text-lg">{suit}</span>
    </div>
  );
};

const Chip: React.FC<{ value: number; count?: number; size?: 'sm' | 'md' | 'lg' }> = ({ value, count, size = 'md' }) => {
  const colors: Record<number, string> = {
    1: 'bg-red-600',
    5: 'bg-blue-600',
    25: 'bg-green-600',
    100: 'bg-black',
    500: 'bg-yellow-500',
    1000: 'bg-yellow-600'
  };
  
  const sizeClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-xs',
    lg: 'w-10 h-10 text-sm'
  };
  
  return (
    <div className="relative inline-flex items-center">
      <div className={`${sizeClasses[size]} ${colors[value] || 'bg-gray-600'} rounded-full border-4 border-white/30 flex items-center justify-center text-white font-bold shadow-md`}>
        {value >= 1000 ? `${value / 1000}K` : value}
      </div>
      {count && count > 1 && (
        <span className="absolute -top-1 -right-1 bg-yellow-500 text-black text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
          {count}
        </span>
      )}
    </div>
  );
};

// Main App Component
export default function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'lobby' | 'game' | 'wallet' | 'history' | 'profile'>('dashboard');
  const [gameMode, setGameMode] = useState<'real' | 'fun'>('real');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeGame, setActiveGame] = useState<Game | null>(null);
  const [games, setGames] = useState<Game[]>(SAMPLE_GAMES);
  const [wallet, setWallet] = useState(WALLET_DATA);
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [showCreateGame, setShowCreateGame] = useState(false);
  const [showVariantInfo, setShowVariantInfo] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<string[]>([]);
  const [betAmount, setBetAmount] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVariantFilter, setSelectedVariantFilter] = useState<string | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>(SAMPLE_TRANSACTIONS);
  const [ledgerTab, setLedgerTab] = useState<'actions' | 'ledger'>('actions');
  const [walletTab, setWalletTab] = useState<'balance' | 'transactions'>('balance');

  // Game state simulation
  const [gamePhase, setGamePhase] = useState<'waiting' | 'preflop' | 'flop' | 'turn' | 'river' | 'showdown'>('preflop');
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [showBalance, setShowBalance] = useState(true);

  const addNotification = useCallback((message: string) => {
    setNotifications(prev => [...prev, message]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n !== message));
    }, 3000);
  }, []);

  // Simulate game action
  const performAction = useCallback((action: 'fold' | 'check' | 'call' | 'raise' | 'bet') => {
    if (!activeGame) return;
    
    const newGame = { ...activeGame };
    const playerIndex = newGame.players.findIndex(p => p.name === 'You');
    
    if (playerIndex === -1) return;
    
    const player = newGame.players[playerIndex];
    
    switch (action) {
      case 'fold':
        player.folded = true;
        addNotification('You folded your hand');
        break;
      case 'check':
        addNotification('You checked');
        break;
      case 'call':
        const callAmount = 15;
        player.chips -= callAmount;
        player.bet = (player.bet || 0) + callAmount;
        newGame.pot += callAmount;
        addNotification(`You called $${callAmount}`);
        break;
      case 'raise':
      case 'bet':
        player.chips -= betAmount;
        player.bet = (player.bet || 0) + betAmount;
        newGame.pot += betAmount;
        addNotification(`You ${action} $${betAmount}`);
        setBetAmount(10);
        break;
    }
    
    setActiveGame(newGame);
    setCurrentPlayerIndex((currentPlayerIndex + 1) % activeGame.players.length);
  }, [activeGame, betAmount, addNotification, currentPlayerIndex]);

  // Create a new game
  const createNewGame = useCallback((gameData: Partial<Game>) => {
    const newGame: Game = {
      id: Date.now().toString(),
      name: gameData.name || 'New Home Game',
      variant: gameData.variant || 'texas-holdem',
      mode: gameMode,
      buyIn: gameData.buyIn || 100,
      smallBlind: gameData.smallBlind || 1,
      bigBlind: gameData.bigBlind || 2,
      maxPlayers: gameData.maxPlayers || 9,
      currentPlayers: 1,
      status: 'waiting',
      host: 'You',
      bankerType: gameData.bankerType || 'platform',
      bankerName: gameData.bankerType === 'player' ? 'You' : undefined,
      players: [{
        id: 'player-1',
        name: 'You',
        avatar: '👤',
        chips: gameData.buyIn || 100,
        isHost: true,
        isBanker: gameData.bankerType === 'player',
        seat: 0
      }],
      pot: 0,
      communityCards: [],
      ledger: [],
      createdAt: new Date()
    };
    
    setGames(prev => [newGame, ...prev]);
    addNotification(`Game \"${newGame.name}\" created successfully!`);
    setShowCreateGame(false);
  }, [gameMode, addNotification]);

  // Join a game
  const joinGame = useCallback((game: Game) => {
    if (game.mode !== gameMode) {
      addNotification('Please switch to the correct game mode first');
      return;
    }
    
    const currentWallet = game.mode === 'real' ? wallet.real : wallet.fun;
    if (currentWallet.balance < game.buyIn) {
      addNotification(`Insufficient balance. Need ${game.buyIn} to join`);
      return;
    }
    
    setActiveGame(game);
    setCurrentView('game');
    setGamePhase('preflop');
    addNotification(`Joined \"${game.name}\" successfully!`);
  }, [gameMode, wallet, addNotification]);

  // Wallet functions
  const handleDeposit = useCallback((amount: number) => {
    setWallet(prev => ({
      ...prev,
      real: {
        ...prev.real,
        balance: prev.real.balance + amount
      }
    }));
    
    setTransactions(prev => [{
      id: Date.now().toString(),
      type: 'deposit',
      amount,
      status: 'completed',
      date: new Date(),
      description: `Deposit of $${amount}`
    }, ...prev]);
    
    addNotification(`Successfully deposited $${amount}`);
    setShowWalletModal(false);
  }, [addNotification]);

  // Render Navigation
  const renderNavigation = () => (
    <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-gray-900 to-gray-950 text-white flex flex-col transition-all duration-300 min-h-screen`}>
      {/* Logo */}
      <div className="p-4 flex items-center gap-3 border-b border-gray-800">
        <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <span className="text-xl">♠️</span>
        </div>
        {sidebarOpen && (
          <div>
            <h1 className="font-bold text-lg bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              PokerHome
            </h1>
            <p className="text-xs text-gray-500">Your Home Game Hub</p>
          </div>
        )}
      </div>

      {/* Game Mode Toggle */}
      {sidebarOpen && (
        <div className="p-4">
          <div className="bg-gray-800 rounded-xl p-1 flex">
            <button
              onClick={() => setGameMode('real')}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                gameMode === 'real'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <DollarSign size={16} />
              Real
            </button>
            <button
              onClick={() => setGameMode('fun')}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                gameMode === 'fun'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Coins size={16} />
              Fun
            </button>
          </div>
        </div>
      )}

      {/* Navigation Items */}
      <nav className="flex-1 p-3 space-y-1">
        {[
          { id: 'dashboard', icon: Home, label: 'Dashboard' },
          { id: 'lobby', icon: Swords, label: 'Game Lobby' },
          { id: 'wallet', icon: Wallet, label: 'Wallet' },
          { id: 'history', icon: History, label: 'History' },
          { id: 'profile', icon: User, label: 'Profile' },
        ].map(item => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id as any)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              currentView === item.id
                ? 'bg-gradient-to-r from-emerald-600/20 to-teal-600/20 text-emerald-400 border border-emerald-500/30'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <item.icon size={20} />
            {sidebarOpen && <span className="font-medium">{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Quick Balance */}
      {sidebarOpen && (
        <div className="p-4 border-t border-gray-800">
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">
                {gameMode === 'real' ? 'Real Balance' : 'Fun Chips'}
              </span>
              <button onClick={() => setShowBalance(!showBalance)} className="text-gray-500 hover:text-gray-300">
                {showBalance ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
            <div className="flex items-center gap-2">
              {gameMode === 'real' && <DollarSign size={16} className="text-emerald-400" />}
              <span className="text-2xl font-bold text-white">
                {showBalance
                  ? gameMode === 'real'
                    ? wallet.real.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })
                    : wallet.fun.balance.toLocaleString()
                  : '••••'}
              </span>
              {gameMode === 'fun' && <span className="text-amber-400 text-sm">chips</span>}
            </div>
            <button
              onClick={() => setCurrentView('wallet')}
              className="w-full mt-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium transition-colors"
            >
              Manage Wallet
            </button>
          </div>
        </div>
      )}

      {/* Toggle Sidebar */}
      <div className="p-3 border-t border-gray-800">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 text-gray-400 hover:text-white rounded-xl hover:bg-gray-800 transition-all"
        >
          <Menu size={20} />
          {sidebarOpen && <span className="text-sm">Collapse</span>}
        </button>
      </div>
    </div>
  );

  // Render Dashboard
  const renderDashboard = () => (
    <div className="p-6 space-y-6">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Welcome back, Player! 👋</h1>
          <p className="text-gray-400 mt-1">Ready for your next home game session?</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setCurrentView('lobby')}
            className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-medium transition-colors flex items-center gap-2"
          >
            <Search size={18} />
            Browse Games
          </button>
          <button
            onClick={() => setShowCreateGame(true)}
            className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-medium transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/25"
          >
            <PlusCircle size={18} />
            Create Game
          </button>
        </div>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Balance', value: gameMode === 'real' ? `$${wallet.real.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : `${(wallet.fun.balance / 1000).toFixed(0)}K chips`, icon: Wallet, color: 'from-emerald-500 to-teal-600', trend: '+12.5%' },
          { label: 'Games Played', value: '47', icon: Trophy, color: 'from-blue-500 to-indigo-600', trend: '+3 this week' },
          { label: 'Net Profit', value: '+$845', icon: TrendingUp, color: 'from-green-500 to-emerald-600', trend: '+23%' },
          { label: 'Active Tables', value: games.filter(g => g.status === 'active' && g.mode === gameMode).length.toString(), icon: Users, color: 'from-amber-500 to-orange-600', trend: '2 waiting' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-5 border border-gray-700/50 hover:border-gray-600/50 transition-all"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-400 text-sm">{stat.label}</p>
                <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                <p className="text-emerald-400 text-sm mt-1">{stat.trend}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                <stat.icon size={24} className="text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts and Active Games */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profit Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Weekly Performance</h2>
            <span className="text-sm text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full">+$845 this week</span>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={CHART_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                labelStyle={{ color: '#fff' }}
              />
              <Bar dataKey="profit" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Variant Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
        >
          <h2 className="text-xl font-bold text-white mb-4">Favorite Variants</h2>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={VARIANT_STATS}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                dataKey="value"
                paddingAngle={2}
              >
                {VARIANT_STATS.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {VARIANT_STATS.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-300">{item.name}</span>
                </div>
                <span className="text-gray-400">{item.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Active Games & Variant Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Tables */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Swords className="text-emerald-400" size={24} />
              Active Tables
            </h2>
            <button
              onClick={() => setCurrentView('lobby')}
              className="text-emerald-400 hover:text-emerald-300 text-sm font-medium flex items-center gap-1"
            >
              View All <ChevronRight size={16} />
            </button>
          </div>
          <div className="space-y-3">
            {games.filter(g => g.mode === gameMode).slice(0, 3).map((game, _) => {
              const variant = POKER_VARIANTS.find(v => v.id === game.variant);
              return (
                <div
                  key={game.id}
                  className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl hover:bg-gray-700/50 transition-colors cursor-pointer border border-transparent hover:border-gray-600"
                  onClick={() => joinGame(game)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl flex items-center justify-center text-2xl">
                      {variant?.icon || '🎲'}
                    </div>
                    <div>
                      <h3 className="text-white font-medium">{game.name}</h3>
                      <p className="text-gray-400 text-sm flex items-center gap-2">
                        <span>{variant?.name}</span>
                        <span className="text-gray-600">•</span>
                        <span>${game.smallBlind}/${game.bigBlind}</span>
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-sm text-gray-400">
                      <Users size={14} />
                      <span>{game.currentPlayers}/{game.maxPlayers}</span>
                    </div>
                    <span className={`inline-block mt-1 px-2 py-0.5 rounded text-xs font-medium ${
                      game.status === 'active' ? 'bg-green-500/20 text-green-400' :
                      game.status === 'waiting' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>
                      {game.status === 'active' ? '🔴 Live' : '⏳ Waiting'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Featured Variants */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Sparkles className="text-amber-400" size={24} />
              Unique Variants
            </h2>
          </div>
          <p className="text-gray-400 text-sm mb-4">
            What makes us different? Play all your favorite home game variants!
          </p>
          <div className="grid grid-cols-2 gap-3">
            {POKER_VARIANTS.slice(4, 10).map((variant) => (
              <button
                key={variant.id}
                onClick={() => setShowVariantInfo(variant.id)}
                className="p-4 bg-gray-700/30 rounded-xl hover:bg-gray-700/50 transition-all text-left border border-transparent hover:border-emerald-500/30 group"
              >
                <span className="text-3xl">{variant.icon}</span>
                <h3 className="text-white font-medium text-sm mt-2 group-hover:text-emerald-400 transition-colors">
                  {variant.name}
                </h3>
                <p className="text-gray-500 text-xs mt-1 line-clamp-2">{variant.description}</p>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );

  // Render Lobby
  const renderLobby = () => (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Game Lobby</h1>
          <p className="text-gray-400 mt-1">
            {gameMode === 'real' ? '💰 Real Money Games' : '🎮 Fun Money Games'}
            <span className="ml-2 px-2 py-1 rounded-full text-xs bg-emerald-500/10 text-emerald-400">
              {games.filter(g => g.mode === gameMode).length} tables available
            </span>
          </p>
        </div>
        <button
          onClick={() => setShowCreateGame(true)}
          className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-medium transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/25"
        >
          <PlusCircle size={18} />
          Host New Game
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center">
        {/* Search */}
        <div className="flex-1 min-w-[300px] relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search games, variants, or players..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>

        {/* Variant Filter */}
        <select
          value={selectedVariantFilter || ''}
          onChange={(e) => setSelectedVariantFilter(e.target.value || null)}
          className="px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-emerald-500 transition-colors"
        >
          <option value="">All Variants</option>
          {POKER_VARIANTS.map(v => (
            <option key={v.id} value={v.id}>{v.icon} {v.name}</option>
          ))}
        </select>

        {/* Buy-in Filter */}
        <select className="px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-emerald-500 transition-colors">
          <option value="">Any Buy-in</option>
          <option value="low">$0 - $50</option>
          <option value="mid">$50 - $200</option>
          <option value="high">$200+</option>
        </select>
      </div>

      {/* Variant Quick Filter Bar */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedVariantFilter(null)}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
            !selectedVariantFilter
              ? 'bg-emerald-600 text-white'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
          }`}
        >
          All Games
        </button>
        {POKER_VARIANTS.slice(0, 8).map(v => (
          <button
            key={v.id}
            onClick={() => setSelectedVariantFilter(selectedVariantFilter === v.id ? null : v.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 ${
              selectedVariantFilter === v.id
                ? 'bg-emerald-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
            }`}
          >
            <span>{v.icon}</span>
            {v.name}
          </button>
        ))}
      </div>

      {/* Game Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {games
          .filter(g => g.mode === gameMode)
          .filter(g => !selectedVariantFilter || g.variant === selectedVariantFilter)
          .map((game, i) => {
            const variant = POKER_VARIANTS.find(v => v.id === game.variant);
            return (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-emerald-500/30 transition-all overflow-hidden group"
              >
                {/* Game Header */}
                <div className="p-5 bg-gradient-to-r from-gray-800 to-gray-750">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl flex items-center justify-center text-3xl shadow-inner">
                        {variant?.icon || '🎲'}
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-lg">{game.name}</h3>
                        <p className="text-gray-400 text-sm flex items-center gap-2">
                          {variant?.name}
                          <span className="text-gray-600">•</span>
                          {game.status === 'active' ? (
                            <span className="text-red-400 flex items-center gap-1">
                              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                              Live
                            </span>
                          ) : (
                            <span className="text-yellow-400">⏳ Waiting</span>
                          )}
                        </p>
                      </div>
                    </div>
                    {game.bankerType === 'player' && (
                      <span className="flex items-center gap-1 text-xs bg-amber-500/20 text-amber-400 px-2 py-1 rounded-full">
                        <Crown size={12} />
                        Player Banker
                      </span>
                    )}
                  </div>
                </div>

                {/* Game Details */}
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <p className="text-gray-500 text-xs uppercase tracking-wider">Buy-in</p>
                      <p className="text-white font-bold mt-1">
                        {gameMode === 'real' ? '$' : ''}{game.buyIn.toLocaleString()}
                      </p>
                    </div>
                    <div className="text-center border-x border-gray-700">
                      <p className="text-gray-500 text-xs uppercase tracking-wider">Blinds</p>
                      <p className="text-white font-bold mt-1">
                        {gameMode === 'real' ? '$' : ''}{game.smallBlind}/{gameMode === 'real' ? '$' : ''}{game.bigBlind}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-gray-500 text-xs uppercase tracking-wider">Players</p>
                      <p className="text-white font-bold mt-1">
                        {game.currentPlayers}/{game.maxPlayers}
                      </p>
                    </div>
                  </div>

                  {/* Host & Banker Info */}
                  <div className="flex items-center justify-between text-sm bg-gray-700/30 rounded-lg p-3">
                    <div className="flex items-center gap-2">
                      <Crown size={14} className="text-amber-400" />
                      <span className="text-gray-300">Host: <span className="text-white">{game.host}</span></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Wallet size={14} className="text-emerald-400" />
                      <span className="text-gray-300">
                        Banker: <span className="text-white">{game.bankerType === 'platform' ? 'Platform' : game.bankerName}</span>
                      </span>
                    </div>
                  </div>

                  {/* Player Avatars */}
                  {game.players.length > 0 && (
                    <div className="flex items-center">
                      <div className="flex -space-x-2">
                        {game.players.slice(0, 5).map((p, pi) => (
                          <div
                            key={pi}
                            className="w-8 h-8 rounded-full bg-gray-700 border-2 border-gray-800 flex items-center justify-center text-sm"
                            title={p.name}
                          >
                            {p.avatar}
                          </div>
                        ))}
                        {game.currentPlayers > 5 && (
                          <div className="w-8 h-8 rounded-full bg-gray-600 border-2 border-gray-800 flex items-center justify-center text-xs text-white font-medium">
                            +{game.currentPlayers - 5}
                          </div>
                        )}
                      </div>
                      <span className="text-gray-500 text-sm ml-3">
                        {game.currentPlayers} {game.currentPlayers === 1 ? 'player' : 'players'} seated
                      </span>
                    </div>
                  )}

                  {/* Join Button */}
                  <button
                    onClick={() => joinGame(game)}
                    disabled={game.currentPlayers >= game.maxPlayers}
                    className={`w-full py-3 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${
                      game.currentPlayers >= game.maxPlayers
                        ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg shadow-emerald-500/25 group-hover:shadow-emerald-500/40'
                    }`}
                  >
                    {game.currentPlayers >= game.maxPlayers ? (
                      <>Table Full</>
                    ) : game.status === 'active' ? (
                      <><Play size={18} /> Join In Progress</>
                    ) : (
                      <><Play size={18} /> Join Game</>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
      </div>

      {/* Empty State */}
      {games.filter(g => g.mode === gameMode).length === 0 && (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Swords size={40} className="text-gray-600" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No Games Found</h3>
          <p className="text-gray-400 mb-6">Be the first to host a game!</p>
          <button
            onClick={() => setShowCreateGame(true)}
            className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-medium"
          >
            Host a Game
          </button>
        </div>
      )}
    </div>
  );

  // Render Game Table
  const renderGameTable = () => {
    if (!activeGame) {
      return (
        <div className="p-6 flex items-center justify-center h-full">
          <div className="text-center">
            <Swords size={64} className="text-gray-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">No Game Active</h2>
            <p className="text-gray-400 mb-4">Join or create a game to get started</p>
            <button
              onClick={() => setCurrentView('lobby')}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium"
            >
              Browse Games
            </button>
          </div>
        </div>
      );
    }

    const variant = POKER_VARIANTS.find(v => v.id === activeGame.variant);
    const player = activeGame.players.find(p => p.name === 'You');

    return (
      <div className="h-screen flex flex-col bg-gray-950">
        {/* Game Header */}
        <div className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-800 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                setActiveGame(null);
                setCurrentView('lobby');
              }}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-white font-bold">{activeGame.name}</h1>
                <span className="text-2xl">{variant?.icon}</span>
              </div>
              <p className="text-gray-400 text-sm">
                {variant?.name} • ${activeGame.smallBlind}/${activeGame.bigBlind} • {activeGame.players.length} Players
              </p>
            </div>
          </div>
          
          {/* Game Info */}
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="text-gray-500 text-xs uppercase">Pot</p>
              <p className="text-emerald-400 font-bold text-xl">${activeGame.pot}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-500 text-xs uppercase">Phase</p>
              <p className="text-white font-medium capitalize">{gamePhase}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-500 text-xs uppercase">Your Stack</p>
              <p className="text-white font-bold text-xl">${player?.chips || 0}</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex bg-gray-800 rounded-xl p-1">
            <button
              onClick={() => setLedgerTab('actions')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                ledgerTab === 'actions' ? 'bg-emerald-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Actions
            </button>
            <button
              onClick={() => setLedgerTab('ledger')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                ledgerTab === 'ledger' ? 'bg-emerald-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              📊 Ledger
            </button>
          </div>
        </div>

        {/* Game Content */}
        <div className="flex-1 flex">
          {/* Main Game Area */}
          <div className="flex-1 relative p-8">
            {/* Poker Table */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-full max-w-4xl aspect-video">
                {/* Table */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-800 to-emerald-900 rounded-full border-8 border-amber-900 shadow-2xl">
                  {/* Inner Felt */}
                  <div className="absolute inset-4 bg-gradient-to-br from-emerald-700/80 to-emerald-800/80 rounded-full border border-emerald-600/30">
                    {/* Pot Display */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                      {/* Community Cards */}
                      {activeGame.communityCards.length > 0 && (
                        <div className="flex gap-2 mb-4 justify-center">
                          {activeGame.communityCards.map((card, i) => {
                            const [value, ...suitParts] = card.split('');
                            const suit = suitParts.join('');
                            return (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                              >
                                <Card suit={suit} value={value} />
                              </motion.div>
                            );
                          })}
                        </div>
                      )}
                      
                      {/* Pot */}
                      <div className="bg-black/30 rounded-full px-6 py-2 inline-block">
                        <p className="text-emerald-300 text-sm">Total Pot</p>
                        <p className="text-white font-bold text-2xl">${activeGame.pot}</p>
                      </div>

                      {/* Phase Indicator */}
                      {gamePhase !== 'waiting' && (
                        <div className="mt-4">
                          <span className="px-3 py-1 bg-amber-500/20 text-amber-400 rounded-full text-sm font-medium capitalize">
                            {gamePhase === 'preflop' ? '🎴 Pre-Flop' :
                             gamePhase === 'flop' ? '🎯 Flop' :
                             gamePhase === 'turn' ? '🔄 Turn' :
                             gamePhase === 'river' ? '🌊 River' :
                             '🏆 Showdown'}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Player Seats */}
                {activeGame.players.map((p, i) => {
                  const isCurrentPlayer = currentPlayerIndex === activeGame.players.indexOf(p);
                  const isUser = p.name === 'You';
                  
                  // Seat positions arranged around the table
                  const positions = [
                    'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2', // Top
                    'top-1/4 right-4 -translate-y-1/4', // Top Right
                    'bottom-1/4 right-4 translate-y-1/4', // Bottom Right
                    'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2', // Bottom (User)
                    'bottom-1/4 left-4 translate-y-1/4', // Bottom Left
                    'top-1/4 left-4 -translate-y-1/4', // Top Left
                    // More positions for additional players
                    'top-0 left-1/4 -translate-x-1/2 -translate-y-1/2',
                    'top-0 right-1/4 translate-x-1/2 -translate-y-1/2',
                    'bottom-0 left-1/4 -translate-x-1/2 translate-y-1/2',
                  ];
                  
                  const seatIndex = p.seat ?? i;
                  
                  return (
                    <div
                      key={p.id}
                      className={`absolute ${positions[seatIndex % positions.length]} ${
                        isCurrentPlayer ? 'z-20' : 'z-10'
                      }`}
                    >
                      <div className={`
                        relative p-3 rounded-xl transition-all min-w-[140px]
                        ${p.folded ? 'opacity-50' : ''}
                        ${isCurrentPlayer
                          ? 'bg-gradient-to-r from-emerald-600 to-teal-600 ring-2 ring-emerald-400 ring-offset-2 ring-offset-gray-900 scale-110 shadow-lg shadow-emerald-500/25'
                          : isUser
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600'
                            : 'bg-gray-800/90 backdrop-blur-sm border border-gray-700'
                        }
                      `}>
                        {/* Turn Indicator */}
                        {isCurrentPlayer && (
                          <div className="absolute -top-1 -right-1">
                            <div className="w-5 h-5 bg-yellow-400 rounded-full animate-ping absolute" />
                            <div className="w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center text-xs font-bold text-black relative">
                              !
                            </div>
                          </div>
                        )}

                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-xl">
                            {p.avatar}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="text-white font-medium text-sm truncate">{p.name}</p>
                              {p.isHost && <Crown size={12} className="text-amber-400" />}
                              {p.isBanker && <Wallet size={12} className="text-emerald-400" />}
                            </div>
                            <p className="text-emerald-300 text-sm font-medium">${p.chips}</p>
                            {p.bet && p.bet > 0 && (
                              <p className="text-yellow-400 text-xs">Bet: ${p.bet}</p>
                            )}
                          </div>
                        </div>

                        {/* Cards (only show user's cards) */}
                        {p.cards && p.cards.length > 0 && (
                          <div className="flex gap-1 mt-2 justify-center">
                            {p.cards.map((card, ci) => {
                              if (card === '???') {
                                return <Card key={ci} suit="♠️" value="?" hidden />;
                              }
                              const [value, ...suitParts] = card.split('');
                              const suit = suitParts.join('');
                              return <Card key={ci} suit={suit} value={value} className="w-8 h-11 text-xs" />;
                            })}
                          </div>
                        )}

                        {/* Status */}
                        {p.folded && (
                          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform -rotate-12 bg-red-600 text-white px-2 py-1 rounded text-xs font-bold">
                            FOLDED
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Panel - Actions / Ledger */}
          <div className="w-80 bg-gray-900/80 backdrop-blur-sm border-l border-gray-800 flex flex-col">
            {ledgerTab === 'actions' ? (
              /* Actions Panel */
              <div className="p-4 space-y-4 flex-1 flex flex-col">
                {/* Quick Actions */}
                <div className="space-y-3">
                  <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Quick Actions</h3>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => performAction('fold')}
                      disabled={player?.folded}
                      className="py-4 bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white border border-red-600/30 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <X size={20} className="mx-auto mb-1" />
                      Fold
                    </button>
                    <button
                      onClick={() => performAction('check')}
                      className="py-4 bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-600/30 rounded-xl font-medium transition-all"
                    >
                      <Eye size={20} className="mx-auto mb-1" />
                      Check
                    </button>
                  </div>

                  <button
                    onClick={() => performAction('call')}
                    className="w-full py-4 bg-gradient-to-r from-emerald-600/20 to-teal-600/20 hover:from-emerald-600 hover:to-teal-600 text-emerald-400 hover:text-white border border-emerald-600/30 rounded-xl font-medium transition-all flex items-center justify-center gap-2"
                  >
                    <Check size={20} />
                    Call $15
                  </button>
                </div>

                {/* Bet Controls */}
                <div className="space-y-3">
                  <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Bet / Raise</h3>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setBetAmount(Math.max(10, betAmount - 10))}
                      className="p-3 bg-gray-700 hover:bg-gray-600 rounded-xl text-white transition-colors"
                    >
                      <Minus size={18} />
                    </button>
                    <div className="flex-1 bg-gray-800 border border-gray-700 rounded-xl p-3 text-center">
                      <span className="text-gray-500 text-sm">$</span>
                      <span className="text-white font-bold text-2xl mx-2">{betAmount}</span>
                    </div>
                    <button
                      onClick={() => setBetAmount(betAmount + 10)}
                      className="p-3 bg-gray-700 hover:bg-gray-600 rounded-xl text-white transition-colors"
                    >
                      <Plus size={18} />
                    </button>
                  </div>

                  {/* Quick Bet Buttons */}
                  <div className="grid grid-cols-4 gap-2">
                    {[10, 25, 50, 100].map(amount => (
                      <button
                        key={amount}
                        onClick={() => setBetAmount(amount)}
                        className={`py-2 rounded-lg text-sm font-medium transition-all ${
                          betAmount === amount
                            ? 'bg-emerald-600 text-white'
                            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        }`}
                      >
                        ${amount}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setBetAmount(activeGame.bigBlind * 2)}
                      className="py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-lg text-xs transition-colors"
                    >
                      2x BB
                    </button>
                    <button
                      onClick={() => setBetAmount(activeGame.pot / 2)}
                      className="py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-lg text-xs transition-colors"
                    >
                      1/2 Pot
                    </button>
                    <button
                      onClick={() => setBetAmount(activeGame.pot)}
                      className="py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-lg text-xs transition-colors"
                    >
                      Pot
                    </button>
                  </div>

                  <button
                    onClick={() => performAction('raise')}
                    className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-amber-500/25"
                  >
                    Raise ${betAmount}
                  </button>

                  <button
                    onClick={() => {
                      if (player) {
                        setBetAmount(player.chips);
                        performAction('raise');
                      }
                    }}
                    className="w-full py-3 bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white border border-red-600/30 rounded-xl font-bold transition-all"
                  >
                    🔥 ALL IN
                  </button>
                </div>

                {/* Game Info */}
                <div className="mt-auto space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Blinds</span>
                    <span className="text-white">${activeGame.smallBlind}/${activeGame.bigBlind}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Min Raise</span>
                    <span className="text-white">${activeGame.bigBlind * 2}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Buy-in</span>
                    <span className="text-white">${activeGame.buyIn}</span>
                  </div>
                </div>
              </div>
            ) : (
              /* Ledger Panel */
              <div className="p-4 space-y-4 flex-1 flex flex-col overflow-hidden">
                {/* Banker Info */}
                <div className="bg-gradient-to-r from-emerald-600/10 to-teal-600/10 border border-emerald-500/20 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Wallet className="text-emerald-400" size={20} />
                    <h3 className="text-white font-bold">Game Ledger & Settlement</h3>
                  </div>
                  <p className="text-gray-400 text-sm">
                    Banker: <span className="text-emerald-400">
                      {activeGame.bankerType === 'platform' ? '🏦 Platform (Auto-Settle)' : activeGame.bankerName}
                    </span>
                  </p>
                  <p className="text-gray-400 text-sm mt-1">
                    Total in Escrow: <span className="text-emerald-400 font-bold">${activeGame.players.length * activeGame.buyIn}</span>
                  </p>
                </div>

                {/* Player Balances */}
                <div className="space-y-2">
                  <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Current Balances</h3>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {activeGame.players.map((p, _) => {
                      const net = p.chips - activeGame.buyIn;
                      return (
                        <div key={p.id} className="flex items-center justify-between bg-gray-800 rounded-lg p-3">
                          <div className="flex items-center gap-2">
                            <span>{p.avatar}</span>
                            <span className="text-white text-sm">{p.name}</span>
                          </div>
                          <div className="text-right">
                            <p className="text-white text-sm font-medium">${p.chips}</p>
                            <p className={`text-xs ${net >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                              {net >= 0 ? '+' : ''}{net === 0 ? 'EVEN' : `$${net}`}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Transaction Log */}
                <div className="flex-1 overflow-hidden space-y-2">
                  <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Activity Log</h3>
                  <div className="space-y-2 overflow-y-auto max-h-60">
                    {[
                      { player: 'Mike S.', action: 'Raise', amount: 25, time: '2 min ago' },
                      { player: 'Sarah J.', action: 'Call', amount: 25, time: '1 min ago' },
                      { player: 'You', action: 'Check', amount: 0, time: '45 sec ago' },
                      { player: 'Lisa K.', action: 'Fold', amount: 0, time: '30 sec ago' },
                      { player: 'John D.', action: 'Bet', amount: 15, time: '15 sec ago' },
                    ].map((entry, i) => (
                      <div key={i} className="flex items-center justify-between bg-gray-800/50 rounded-lg p-2 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-400 text-xs">{entry.time}</span>
                          <span className="text-white">{entry.player}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-xs ${
                            entry.action === 'Fold' ? 'bg-red-500/20 text-red-400' :
                            entry.action === 'Check' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-emerald-500/20 text-emerald-400'
                          }`}>
                            {entry.action}
                          </span>
                          {entry.amount > 0 && (
                            <span className="text-yellow-400">${entry.amount}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Settle Button (for Host/Banker) */}
                {player?.isHost && (
                  <div className="mt-auto space-y-2">
                    <button
                      onClick={() => addNotification('Game settled! Balances updated to wallets.')}
                      className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2"
                    >
                      <Check size={18} />
                      Settle & End Game
                    </button>
                    <p className="text-gray-500 text-xs text-center">
                      Settling will distribute funds from the escrow account to player wallets based on final stacks.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Render Wallet
  const renderWallet = () => (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Wallet</h1>
          <p className="text-gray-400 mt-1">Manage your funds and transactions</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowWalletModal(true)}
            className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-medium transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/25"
          >
            <Plus size={18} />
            Deposit
          </button>
        </div>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Real Money Balance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-6 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <DollarSign size={24} className="text-emerald-200" />
                <span className="text-emerald-100 font-medium">Real Money Balance</span>
              </div>
              <div className="flex gap-2">
                <Chip value={100} />
                <Chip value={25} />
              </div>
            </div>
            
            <div className="flex items-center gap-2 mb-4">
              <span className="text-6xl font-bold text-white">
                {showBalance ? wallet.real.balance.toLocaleString('en-US', { minimumFractionDigits: 2 }) : '••••.••'}
              </span>
              <button onClick={() => setShowBalance(!showBalance)} className="text-emerald-200 hover:text-white">
                {showBalance ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowWalletModal(true)}
                className="flex-1 py-3 bg-white/20 hover:bg-white/30 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
              >
                <ArrowDownRight size={18} />
                Deposit
              </button>
              <button className="flex-1 py-3 bg-white/20 hover:bg-white/30 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                <ArrowUpRight size={18} />
                Withdraw
              </button>
              <button
                onClick={() => setCurrentView('lobby')}
                className="flex-1 py-3 bg-white hover:bg-emerald-50 text-emerald-700 rounded-xl font-medium transition-colors"
              >
                Play Now
              </button>
            </div>
          </div>
        </motion.div>

        {/* Fun Money Balance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-6 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Coins size={24} className="text-amber-200" />
                <span className="text-amber-100 font-medium">Fun Chips</span>
              </div>
              <span className="px-3 py-1 bg-white/20 rounded-full text-white text-sm">Practice Mode</span>
            </div>
            
            <div className="flex items-center gap-2 mb-4">
              <span className="text-6xl font-bold text-white">
                {showBalance ? wallet.fun.balance.toLocaleString() : '••••'}
              </span>
              <span className="text-amber-200 text-lg">chips</span>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setWallet(prev => ({
                    ...prev,
                    fun: { ...prev.fun, balance: prev.fun.balance + 10000 }
                  }));
                  addNotification('🎁 Added 10,000 free chips!');
                }}
                className="flex-1 py-3 bg-white/20 hover:bg-white/30 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles size={18} />
                Free Chips
              </button>
              <button
                onClick={() => {
                  setGameMode('fun');
                  setCurrentView('lobby');
                }}
                className="flex-1 py-3 bg-white hover:bg-amber-50 text-amber-700 rounded-xl font-medium transition-colors"
              >
                Play for Fun
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Wallet Tabs */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50">
        <div className="p-4 border-b border-gray-700 flex gap-2">
          <button
            onClick={() => setWalletTab('balance')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              walletTab === 'balance'
                ? 'bg-emerald-600 text-white'
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            Payment Methods
          </button>
          <button
            onClick={() => setWalletTab('transactions')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              walletTab === 'transactions'
                ? 'bg-emerald-600 text-white'
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            Transaction History
          </button>
        </div>

        <div className="p-6">
          {walletTab === 'balance' ? (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-white">Payment Methods</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: 'Credit Card', icon: '💳', last4: '4242', expiry: '12/27', type: 'Visa' },
                  { name: 'Bank Account', icon: '🏦', last4: '8910', bank: 'Chase', type: 'Checking' },
                ].map((method, i) => (
                  <div key={i} className="bg-gray-700/30 rounded-xl p-4 border border-gray-700 hover:border-gray-600 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{method.icon}</span>
                        <div>
                          <h4 className="text-white font-medium">{method.name}</h4>
                          <p className="text-gray-400 text-sm">{method.type} •••• {method.last4}</p>
                        </div>
                      </div>
                      <button className="text-gray-400 hover:text-white">
                        <Settings size={18} />
                      </button>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setShowWalletModal(true)}
                        className="flex-1 py-2 bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600 hover:text-white rounded-lg text-sm font-medium transition-colors"
                      >
                        Deposit
                      </button>
                      <button className="flex-1 py-2 bg-gray-600/50 text-gray-300 hover:bg-gray-600 hover:text-white rounded-lg text-sm font-medium transition-colors">
                        Edit
                      </button>
                    </div>
                  </div>
                ))}

                {/* Add New Method */}
                <button className="bg-gray-700/10 border-2 border-dashed border-gray-600 rounded-xl p-6 text-center hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all group">
                  <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-emerald-500/20 transition-colors">
                    <Plus size={24} className="text-gray-400 group-hover:text-emerald-400" />
                  </div>
                  <p className="text-gray-300 font-medium group-hover:text-emerald-400 transition-colors">Add Payment Method</p>
                  <p className="text-gray-500 text-sm mt-1">Credit card, bank, crypto, and more</p>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-white">Recent Transactions</h3>
              
              {transactions.map((tx, _) => (
                <div key={tx.id} className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl hover:bg-gray-700/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      tx.amount > 0 ? 'bg-emerald-500/20' : 'bg-red-500/20'
                    }`}>
                      {tx.amount > 0 ? (
                        <ArrowDownRight size={20} className="text-emerald-400" />
                      ) : (
                        <ArrowUpRight size={20} className="text-red-400" />
                      )}
                    </div>
                    <div>
                      <p className="text-white font-medium">{tx.description}</p>
                      <p className="text-gray-500 text-sm">{tx.date.toLocaleDateString()} • {tx.status}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${tx.amount >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {tx.amount >= 0 ? '+' : ''}{tx.type === 'deposit' ? '$' : ''}{tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </p>
                    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                      tx.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                      tx.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {tx.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Render History
  const renderHistory = () => (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Game History</h1>
        <p className="text-gray-400 mt-1">Review your past games and performance</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Games', value: '47', change: '+12 this week', color: 'text-emerald-400' },
          { label: 'Win Rate', value: '38%', change: '+5% improvement', color: 'text-blue-400' },
          { label: 'Net Profit', value: '+$2,340', change: '+$845 this week', color: 'text-emerald-400' },
          { label: 'Avg ROI', value: '+15%', change: 'Above average', color: 'text-amber-400' },
        ].map((stat, i) => (
          <div key={i} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-5 border border-gray-700/50">
            <p className="text-gray-400 text-sm">{stat.label}</p>
            <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
            <p className="text-gray-500 text-sm mt-1">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Performance Chart */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50">
        <h2 className="text-xl font-bold text-white mb-6">Profit Over Time</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={CHART_DATA}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="name" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip
              contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
              labelStyle={{ color: '#fff' }}
            />
            <Line type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981' }} activeDot={{ r: 8 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Games */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50">
        <h2 className="text-xl font-bold text-white mb-4">Recent Games</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Game</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Variant</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Mode</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Buy-in</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Result</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Net</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Friday Night Home Game', variant: 'Bomb Pot', mode: 'Real', buyIn: 200, result: '1st', net: 450, date: '2 hours ago' },
                { name: 'Crazy Pineapple Cash', variant: 'Crazy Pineapple', mode: 'Fun', buyIn: 10000, result: '3rd', net: -5000, date: '5 hours ago' },
                { name: 'High Roller Omaha', variant: '5-Card Omaha', mode: 'Real', buyIn: 500, result: '2nd', net: 200, date: 'Yesterday' },
                { name: 'Dealers Choice Mix', variant: 'Mixed Game', mode: 'Real', buyIn: 100, result: '1st', net: 320, date: '2 days ago' },
                { name: 'Texas Hold\'em Sit & Go', variant: 'Texas Hold\'em', mode: 'Fun', buyIn: 5000, result: '2nd', net: 3000, date: '3 days ago' },
              ].map((game, i) => (
                <tr key={i} className="border-b border-gray-700/50 hover:bg-gray-700/20 transition-colors">
                  <td className="py-4 px-4">
                    <span className="text-white font-medium">{game.name}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-gray-300">{game.variant}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      game.mode === 'Real' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {game.mode}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-gray-300">${game.buyIn}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`font-medium ${
                      game.result === '1st' ? 'text-amber-400' :
                      game.result === '2nd' ? 'text-gray-300' :
                      game.result === '3rd' ? 'text-amber-600' :
                      'text-red-400'
                    }`}>
                      {game.result === '1st' ? '🥇' : game.result === '2nd' ? '🥈' : game.result === '3rd' ? '🥉' : ''} {game.result}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`font-bold ${game.net >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {game.net >= 0 ? '+' : ''}{game.net > 1000 ? `${game.net / 1000}K` : game.net}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-gray-500">{game.date}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // Render Profile
  const renderProfile = () => (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Profile & Settings</h1>
        <p className="text-gray-400 mt-1">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50">
          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-4 shadow-lg shadow-emerald-500/25">
              👤
            </div>
            <h2 className="text-2xl font-bold text-white">Player123</h2>
            <p className="text-gray-400">Member since Jan 2025</p>
            
            <div className="flex items-center justify-center gap-4 mt-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-emerald-400">47</p>
                <p className="text-gray-500 text-sm">Games</p>
              </div>
              <div className="w-px h-10 bg-gray-700" />
              <div className="text-center">
                <p className="text-2xl font-bold text-emerald-400">38%</p>
                <p className="text-gray-500 text-sm">Win Rate</p>
              </div>
              <div className="w-px h-10 bg-gray-700" />
              <div className="text-center">
                <p className="text-2xl font-bold text-emerald-400">⭐ 4.8</p>
                <p className="text-gray-500 text-sm">Rating</p>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <button className="w-full py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
              <Settings size={18} />
              Edit Profile
            </button>
            <button className="w-full py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
              <Copy size={18} />
              Copy Referral Link
            </button>
          </div>
        </div>

        {/* Settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Game Settings */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Settings className="text-emerald-400" size={20} />
              Preferences
            </h3>
            
            <div className="space-y-4">
              {[
                { label: 'Sound Effects', desc: 'Play sounds for game events', default: true },
                { label: 'Animation Speed', desc: 'Adjust card and chip animation speed', default: true },
                { label: 'Show Player Stats', desc: 'Display player HUD at tables', default: true },
                { label: 'Auto Muck Losing Hands', desc: 'Automatically fold losing hands at showdown', default: false },
                { label: 'Confirm Before All-In', desc: 'Show confirmation before going all-in', default: true },
                { label: 'Dark Mode', desc: 'Use dark theme across the app', default: true },
              ].map((setting, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-gray-700/50 last:border-0">
                  <div>
                    <p className="text-white font-medium">{setting.label}</p>
                    <p className="text-gray-500 text-sm">{setting.desc}</p>
                  </div>
                  <button className={`w-12 h-6 rounded-full transition-colors relative ${
                    setting.default ? 'bg-emerald-600' : 'bg-gray-600'
                  }`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                      setting.default ? 'right-1' : 'left-1'
                    }`} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Account Settings */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <User className="text-emerald-400" size={20} />
              Account
            </h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-sm block mb-1">Email</label>
                  <div className="flex items-center gap-2 bg-gray-700/30 rounded-xl p-3 border border-gray-700">
                    <span className="text-gray-300">player@email.com</span>
                    <span className="ml-auto px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded text-xs">Verified</span>
                  </div>
                </div>
                <div>
                  <label className="text-gray-400 text-sm block mb-1">Phone</label>
                  <div className="bg-gray-700/30 rounded-xl p-3 border border-gray-700">
                    <span className="text-gray-300">+1 (555) 123-4567</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-sm font-medium transition-colors">
                  Change Password
                </button>
                <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-sm font-medium transition-colors">
                  2FA Settings
                </button>
                <button className="px-4 py-2 bg-red-600/20 text-red-400 hover:bg-red-600/30 rounded-lg text-sm font-medium transition-colors ml-auto flex items-center gap-2">
                  <LogOut size={16} />
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Create Game Modal
  const renderCreateGameModal = () => {
    const [step, setStep] = useState<'basic' | 'variant' | 'advanced'>('basic');
    const [formData, setFormData] = useState({
      name: '',
      variant: 'texas-holdem',
      buyIn: 100,
      smallBlind: 1,
      bigBlind: 2,
      maxPlayers: 9,
      bankerType: 'platform' as 'platform' | 'player',
      password: '',
      isPrivate: false,
    });

    return (
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gray-900 rounded-2xl border border-gray-700 w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col"
        >
          {/* Modal Header */}
          <div className="p-6 border-b border-gray-800 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Create New Home Game</h2>
              <p className="text-gray-400 text-sm mt-1">Set up your custom poker game</p>
            </div>
            <button
              onClick={() => setShowCreateGame(false)}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white"
            >
              <X size={24} />
            </button>
          </div>

          {/* Progress Steps */}
          <div className="px-6 pt-4">
            <div className="flex items-center gap-2">
              {['basic', 'variant', 'advanced'].map((s, i) => (
                <button
                  key={s}
                  onClick={() => setStep(s as any)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                    step === s
                      ? 'bg-emerald-600 text-white'
                      : step !== s && i < ['basic', 'variant', 'advanced'].indexOf(step)
                        ? 'bg-emerald-600/20 text-emerald-400'
                        : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  {s === 'basic' ? '📋 Basic' : s === 'variant' ? '🎲 Variant' : '⚙️ Advanced'}
                </button>
              ))}
            </div>
          </div>

          {/* Modal Content */}
          <div className="p-6 overflow-y-auto flex-1">
            {step === 'basic' && (
              <div className="space-y-6">
                {/* Game Name */}
                <div>
                  <label className="text-gray-300 font-medium block mb-2">Game Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Friday Night Home Game"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>

                {/* Buy-in & Blinds */}
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-gray-300 font-medium block mb-2">Buy-in</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                      <input
                        type="number"
                        value={formData.buyIn}
                        onChange={(e) => setFormData({ ...formData, buyIn: Number(e.target.value) })}
                        className="w-full pl-8 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-gray-300 font-medium block mb-2">Small Blind</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                      <input
                        type="number"
                        value={formData.smallBlind}
                        onChange={(e) => setFormData({ ...formData, smallBlind: Number(e.target.value) })}
                        className="w-full pl-8 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-gray-300 font-medium block mb-2">Big Blind</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                      <input
                        type="number"
                        value={formData.bigBlind}
                        onChange={(e) => setFormData({ ...formData, bigBlind: Number(e.target.value) })}
                        className="w-full pl-8 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Quick Presets */}
                <div>
                  <label className="text-gray-300 font-medium block mb-2">Quick Presets</label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { name: 'Micro', buyIn: 25, sb: 0.25, bb: 0.50 },
                      { name: 'Low', buyIn: 100, sb: 1, bb: 2 },
                      { name: 'Mid', buyIn: 300, sb: 2, bb: 5 },
                      { name: 'High', buyIn: 1000, sb: 5, bb: 10 },
                    ].map(preset => (
                      <button
                        key={preset.name}
                        onClick={() => setFormData({
                          ...formData,
                          buyIn: preset.buyIn,
                          smallBlind: preset.sb,
                          bigBlind: preset.bb
                        })}
                        className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-lg text-sm transition-colors"
                      >
                        {preset.name} (${preset.buyIn})
                      </button>
                    ))}
                  </div>
                </div>

                {/* Max Players */}
                <div>
                  <label className="text-gray-300 font-medium block mb-2">Max Players: {formData.maxPlayers}</label>
                  <input
                    type="range"
                    min="2"
                    max="10"
                    value={formData.maxPlayers}
                    onChange={(e) => setFormData({ ...formData, maxPlayers: Number(e.target.value) })}
                    className="w-full accent-emerald-500"
                  />
                  <div className="flex justify-between text-gray-500 text-xs mt-1">
                    <span>2 (Heads Up)</span>
                    <span>6 (Short)</span>
                    <span>9 (Full Ring)</span>
                    <span>10</span>
                  </div>
                </div>
              </div>
            )}

            {step === 'variant' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Choose Your Variant</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    This is what makes PokerHome special - play all your favorite home game variants!
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2">
                  {POKER_VARIANTS.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setFormData({ ...formData, variant: variant.id })}
                      className={`p-4 rounded-xl text-left transition-all ${
                        formData.variant === variant.id
                          ? 'bg-gradient-to-r from-emerald-600/20 to-teal-600/20 border-2 border-emerald-500'
                          : 'bg-gray-800 border-2 border-transparent hover:border-gray-600'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-3xl">{variant.icon}</span>
                        <div className="flex-1">
                          <h4 className={`font-medium ${formData.variant === variant.id ? 'text-emerald-400' : 'text-white'}`}>
                            {variant.name}
                          </h4>
                          <p className="text-gray-400 text-sm mt-1">{variant.description}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-gray-500 text-xs">{variant.players} players</span>
                            <span className={`text-xs px-2 py-0.5 rounded ${
                              variant.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                              variant.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                              variant.difficulty === 'Hard' ? 'bg-red-500/20 text-red-400' :
                              'bg-purple-500/20 text-purple-400'
                            }`}>
                              {variant.difficulty}
                            </span>
                          </div>
                        </div>
                        {formData.variant === variant.id && (
                          <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                            <Check size={16} className="text-white" />
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 'advanced' && (
              <div className="space-y-6">
                {/* Banker Settings */}
                <div>
                  <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <Wallet className="text-emerald-400" size={20} />
                    Banker Settings
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">
                    Choose how your game will be settled. The platform as banker is recommended for trust and convenience.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setFormData({ ...formData, bankerType: 'platform' })}
                      className={`p-5 rounded-xl text-left transition-all ${
                        formData.bankerType === 'platform'
                          ? 'bg-gradient-to-r from-emerald-600/20 to-teal-600/20 border-2 border-emerald-500'
                          : 'bg-gray-800 border-2 border-transparent hover:border-gray-600'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          formData.bankerType === 'platform' ? 'bg-emerald-500' : 'bg-gray-700'
                        }`}>
                          <span className="text-xl">🏦</span>
                        </div>
                        <h4 className={`font-medium ${formData.bankerType === 'platform' ? 'text-emerald-400' : 'text-white'}`}>
                          Platform as Banker
                        </h4>
                      </div>
                      <p className="text-gray-400 text-sm">
                        The platform holds all funds in escrow and automatically settles to player wallets at the end. Most secure option.
                      </p>
                      <div className="flex items-center gap-2 mt-3">
                        <Check size={14} className="text-emerald-400" />
                        <span className="text-emerald-400 text-xs">Recommended</span>
                      </div>
                    </button>

                    <button
                      onClick={() => setFormData({ ...formData, bankerType: 'player' })}
                      className={`p-5 rounded-xl text-left transition-all ${
                        formData.bankerType === 'player'
                          ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-2 border-amber-500'
                          : 'bg-gray-800 border-2 border-transparent hover:border-gray-600'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          formData.bankerType === 'player' ? 'bg-amber-500' : 'bg-gray-700'
                        }`}>
                          <Crown size={20} className="text-white" />
                        </div>
                        <h4 className={`font-medium ${formData.bankerType === 'player' ? 'text-amber-400' : 'text-white'}`}>
                          Player as Banker
                        </h4>
                      </div>
                      <p className="text-gray-400 text-sm">
                        Designate a player (typically the host) as the banker. All funds go to them, and they settle manually at the end.
                      </p>
                      <div className="flex items-center gap-2 mt-3">
                        <AlertCircle size={14} className="text-amber-400" />
                        <span className="text-amber-400 text-xs">Requires trust</span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Private Game */}
                <div className="bg-gray-800/50 rounded-xl p-5 border border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-white font-medium flex items-center gap-2">
                        🔒 Private Game
                      </h4>
                      <p className="text-gray-400 text-sm">Only players with the link/password can join</p>
                    </div>
                    <button
                      onClick={() => setFormData({ ...formData, isPrivate: !formData.isPrivate })}
                      className={`w-12 h-6 rounded-full transition-colors relative ${
                        formData.isPrivate ? 'bg-emerald-600' : 'bg-gray-600'
                      }`}
                    >
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                        formData.isPrivate ? 'right-1' : 'left-1'
                      }`} />
                    </button>
                  </div>

                  {formData.isPrivate && (
                    <div>
                      <label className="text-gray-300 text-sm block mb-2">Password (Optional)</label>
                      <input
                        type="text"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        placeholder="Leave blank for link-only access"
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
                      />
                      <p className="text-gray-500 text-xs mt-2">
                        💡 Tip: Share the game link with your friends after creating
                      </p>
                    </div>
                  )}
                </div>

                {/* Game Summary */}
                <div className="bg-gradient-to-r from-emerald-600/10 to-teal-600/10 rounded-xl p-5 border border-emerald-500/20">
                  <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                    <Check className="text-emerald-400" size={20} />
                    Game Summary
                  </h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-500">Name: </span>
                      <span className="text-white">{formData.name || 'Unnamed Game'}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Variant: </span>
                      <span className="text-white">{POKER_VARIANTS.find(v => v.id === formData.variant)?.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Buy-in: </span>
                      <span className="text-white">${formData.buyIn}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Blinds: </span>
                      <span className="text-white">${formData.smallBlind}/${formData.bigBlind}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Max Players: </span>
                      <span className="text-white">{formData.maxPlayers}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Banker: </span>
                      <span className="text-white">{formData.bankerType === 'platform' ? 'Platform' : 'Player (You)'}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="p-6 border-t border-gray-800 flex gap-3">
            {step !== 'basic' && (
              <button
                onClick={() => {
                  const steps = ['basic', 'variant', 'advanced'];
                  const currentIndex = steps.indexOf(step);
                  setStep(steps[Math.max(0, currentIndex - 1)] as any);
                }}
                className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-medium transition-colors flex items-center gap-2"
              >
                Back
              </button>
            )}
            <button
              onClick={() => setShowCreateGame(false)}
              className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl font-medium transition-colors"
            >
              Cancel
            </button>
            <div className="flex-1" />
            {step !== 'advanced' ? (
              <button
                onClick={() => {
                  const steps = ['basic', 'variant', 'advanced'];
                  const currentIndex = steps.indexOf(step);
                  setStep(steps[Math.min(steps.length - 1, currentIndex + 1)] as any);
                }}
                className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-medium transition-all shadow-lg shadow-emerald-500/25 flex items-center gap-2"
              >
                Continue
                <ChevronRight size={18} />
              </button>
            ) : (
              <button
                onClick={() => {
                  createNewGame(formData);
                }}
                className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/25 flex items-center gap-2"
              >
                <Play size={18} />
                Create Game
              </button>
            )}
          </div>
        </motion.div>
      </div>
    );
  };

  // Variant Info Modal
  const renderVariantInfoModal = () => {
    if (!showVariantInfo) return null;
    
    const variant = POKER_VARIANTS.find(v => v.id === showVariantInfo);
    if (!variant) return null;

    return (
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gray-900 rounded-2xl border border-gray-700 w-full max-w-lg overflow-hidden"
        >
          <div className="p-6 border-b border-gray-800 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-5xl">{variant.icon}</span>
              <div>
                <h2 className="text-2xl font-bold text-white">{variant.name}</h2>
                <p className="text-gray-400">{variant.players} players • {variant.difficulty}</p>
              </div>
            </div>
            <button
              onClick={() => setShowVariantInfo(null)}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white"
            >
              <X size={24} />
            </button>
          </div>
          
          <div className="p-6 space-y-4">
            <p className="text-gray-300">{variant.description}</p>
            
            <div className="bg-gray-800/50 rounded-xl p-4">
              <h4 className="text-white font-medium mb-2 flex items-center gap-2">
                <BookOpen size={18} className="text-emerald-400" />
                How to Play
              </h4>
              <p className="text-gray-400 text-sm">
                {variant.id === 'bomb-pot' && (
                  "In Bomb Pot, everyone posts an agreed ante (usually 3-5x the big blind). There's NO preflop betting - everyone sees the flop automatically! Betting then proceeds normally from the flop onwards. Great for action!"
                )}
                {variant.id === 'crazy-pineapple' && (
                  "Players are dealt 3 hole cards instead of 2. Play proceeds like Texas Hold'em through preflop and flop betting. AFTER the flop betting is complete, each player must discard one of their three hole cards. The hand then finishes like regular Hold'em with turn and river."
                )}
                {variant.id === '5-card-omaha' && (
                  "Like regular Omaha but you get 5 hole cards instead of 4! You still must use exactly 2 hole cards with 3 community cards. The extra card leads to much stronger hands and more action. Great for players who love big pots!"
                )}
                {variant.id === 'short-deck' && (
                  "Short Deck (also known as 6+) removes all cards 2-5 from the deck, leaving only 36 cards (6 through Ace). Straights beat three-of-a-kind, and flushes are harder to make. This creates much more action and drawing opportunities!"
                )}
                {!['bomb-pot', 'crazy-pineapple', '5-card-omaha', 'short-deck'].includes(variant.id) && (
                  "A popular variant with unique rules that make it perfect for home games. Check the detailed rules for more information on how to play this exciting variant!"
                )}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowVariantInfo(null);
                  setShowCreateGame(true);
                }}
                className="flex-1 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-medium transition-all shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2"
              >
                <Play size={18} />
                Play This Variant
              </button>
              <button
                onClick={() => setShowVariantInfo(null)}
                className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-medium transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  };

  // Wallet Modal
  const renderWalletModal = () => (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gray-900 rounded-2xl border border-gray-700 w-full max-w-md overflow-hidden"
      >
        <div className="p-6 border-b border-gray-800 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <PlusCircle className="text-emerald-400" size={28} />
            Deposit Funds
          </h2>
          <button
            onClick={() => setShowWalletModal(false)}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          {/* Quick Amounts */}
          <div>
            <label className="text-gray-300 font-medium block mb-3">Quick Amount</label>
            <div className="grid grid-cols-4 gap-2">
              {[25, 50, 100, 250, 500, 1000, 2500, 5000].map(amount => (
                <button
                  key={amount}
                  onClick={() => handleDeposit(amount)}
                  className="py-3 bg-gray-800 hover:bg-emerald-600/20 text-gray-300 hover:text-emerald-400 border border-gray-700 hover:border-emerald-500/30 rounded-xl font-medium transition-all"
                >
                  ${amount}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Amount */}
          <div>
            <label className="text-gray-300 font-medium block mb-2">Custom Amount</label>
            <div className="flex gap-2">
              <button
                onClick={() => setWallet(prev => ({
                  ...prev,
                  real: { ...prev.real, balance: prev.real.balance + 100 }
                }))}
                className="flex-1 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-medium transition-all shadow-lg shadow-emerald-500/25"
              >
                🎁 Demo: Add $100
              </button>
            </div>
          </div>

          {/* Payment Methods */}
          <div>
            <label className="text-gray-300 font-medium block mb-3">Payment Method</label>
            <div className="space-y-2">
              {[
                { icon: '💳', name: 'Visa Ending 4242', default: true },
                { icon: '🏦', name: 'Chase Bank', default: false },
                { icon: '₿', name: 'Bitcoin', default: false },
              ].map((method, i) => (
                <button
                  key={i}
                  className={`w-full p-4 rounded-xl flex items-center gap-3 transition-all ${
                    i === 0
                      ? 'bg-emerald-600/10 border-2 border-emerald-500/30'
                      : 'bg-gray-800 border-2 border-transparent hover:border-gray-600'
                  }`}
                >
                  <span className="text-2xl">{method.icon}</span>
                  <span className="text-white flex-1 text-left">{method.name}</span>
                  {i === 0 && (
                    <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 rounded text-xs">
                      Default
                    </span>
                  )}
                </button>
              ))}
              
              <button className="w-full p-4 rounded-xl border-2 border-dashed border-gray-700 hover:border-gray-600 text-gray-400 hover:text-gray-300 flex items-center justify-center gap-2 transition-all">
                <Plus size={18} />
                Add New Payment Method
              </button>
            </div>
          </div>

          {/* Bonus */}
          <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="text-amber-400" size={18} />
              <h4 className="text-amber-400 font-medium">Deposit Bonus Available!</h4>
            </div>
            <p className="text-gray-400 text-sm">
              Make your first deposit today and get a 100% bonus up to $500! Use code: <span className="text-amber-400 font-mono">WELCOME100</span>
            </p>
          </div>
        </div>
        
        <div className="p-6 border-t border-gray-800">
          <button
            onClick={() => handleDeposit(100)}
            className="w-full py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-emerald-500/25"
          >
            Deposit $100 Now
          </button>
          <p className="text-center text-gray-500 text-xs mt-3">
            By depositing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </motion.div>
    </div>
  );

  // Render Main Content
  const renderMainContent = () => {
    // If in game view, take full width
    if (currentView === 'game') {
      return renderGameTable();
    }

    return (
      <div className="flex-1 overflow-y-auto bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        {currentView === 'dashboard' && renderDashboard()}
        {currentView === 'lobby' && renderLobby()}
        {currentView === 'wallet' && renderWallet()}
        {currentView === 'history' && renderHistory()}
        {currentView === 'profile' && renderProfile()}
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-gray-950 text-white">
      {/* Sidebar - hide in game view */}
      {currentView !== 'game' && renderNavigation()}

      {/* Main Content */}
      {renderMainContent()}

      {/* Modals */}
      <AnimatePresence>
        {showCreateGame && renderCreateGameModal()}
        {showWalletModal && renderWalletModal()}
        {showVariantInfo && renderVariantInfoModal()}
      </AnimatePresence>

      {/* Notifications */}
      <div className="fixed bottom-4 right-4 z-50 space-y-2">
        {notifications.map((notification, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 50, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="bg-gray-800 border border-emerald-500/30 rounded-xl px-4 py-3 shadow-lg shadow-emerald-500/10 flex items-center gap-3"
          >
            <div className="w-8 h-8 bg-emerald-500/20 rounded-full flex items-center justify-center">
              <Check size={18} className="text-emerald-400" />
            </div>
            <span className="text-white text-sm">{notification}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}