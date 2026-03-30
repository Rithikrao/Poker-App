# PokerHome 🃏

**Your Online Home Game Hub** — A feature-rich online poker application designed for home games with friends.

## 🎯 Overview

PokerHome is a modern poker web application that brings the home game experience online. Unlike mainstream poker apps that focus only on Texas Hold'em and Omaha, PokerHome specializes in **16+ poker variants** including Bomb Pot, Pineapple, 999 Poker, Drop Poker, and more — giving it that authentic home game vibe.

## ✨ Features

### Game Modes
- 💰 **Real Money Mode** — Play with actual funds using our trusted banker system
- 🎮 **Fun Money Mode** — Practice with imaginary chips, completely free

### Poker Variants (16+)
- Texas Hold'em
- Omaha Hi / Omaha Hi-Lo
- 5-Card Omaha
- Bomb Pot / Double Board Bomb Pot
- Pineapple / Crazy Pineapple / Lazy Pineapple
- 999 Poker
- Drop Poker
- Short Deck Hold'em
- 7-Card Stud
- 5-Card Draw
- Badugi
- Dealer's Choice Mix
- And more!

### Banking & Settlement
- 🏦 **Platform as Banker** — Funds held in escrow, automatic settlement
- 👑 **Player as Banker** — Designate a trusted player as banker
- 📊 **Real-time Ledger** — Every action tracked with timestamps
- ✅ **One-click Settlement** — Settle all balances at game end

### Wallet & Banking
- Multiple payment methods (credit card, bank transfer, crypto)
- Transaction history tracking
- Quick deposit amounts
- Balance visibility toggle

### Game Lobby
- Browse existing games with filters
- Step-by-step game creation wizard
- Private games with optional password protection
- Quick stake presets (Micro, Low, Mid, High)
- Choose max players (2-10)

### Interactive Game Table
- Beautiful poker table visualization
- Action buttons (Fold, Check, Call, Bet, Raise)
- Bet sizing controls with quick buttons
- Turn indicators with animations
- Community cards display
- Player stacks and bets

### Dashboard & Analytics
- Welcome dashboard with quick stats
- Weekly performance charts
- Favorite variants breakdown
- Active tables list
- Recent games history

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/PokerHome.git
   cd PokerHome
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 📁 Project Structure

```
PokerHome/
├── src/
│   ├── App.tsx          # Main application component
│   ├── main.tsx         # Application entry point
│   ├── index.css        # Global styles
│   └── utils/
│       └── cn.ts        # Utility functions
├── public/              # Static assets
├── index.html           # HTML template
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
├── package.json         # Project dependencies
└── .gitignore           # Git ignore rules
```

## 🛠️ Tech Stack

- **Frontend Framework:** React 19
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS 4
- **Language:** TypeScript
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Charts:** Recharts
- **Utility:** clsx, tailwind-merge

## 🤝 Contributing

We welcome contributions! Please read our [Contributing Guide](CONTRIBUTING.md) for details on how to get started.

### Quick Start for Contributors

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📋 Roadmap

### Phase 1 (MVP) ✅
- [x] Game lobby and creation
- [x] Multiple poker variants UI
- [x] Wallet system UI
- [x] Banker system (Platform & Player)
- [x] Game table UI
- [x] Dashboard and analytics

### Phase 2 (Next)
- [ ] Real-time multiplayer with WebSockets
- [ ] Backend API (Node.js/Express)
- [ ] Database integration (PostgreSQL)
- [ ] Authentication system
- [ ] Real card dealing and game logic
- [ ] Chat system

### Phase 3 (Future)
- [ ] Video chat integration
- [ ] Hand history replay
- [ ] Tournament modes
- [ ] Mobile app (React Native)
- [ ] AI opponents
- [ ] Achievements and leaderboards

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

## 👥 Team

Built with ❤️ for poker enthusiasts who love home games.

---

**Note:** This is currently a frontend MVP. A backend with real-time game logic, database, and payment processing will be added in future phases.
