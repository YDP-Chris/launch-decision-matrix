# Launch Decision Matrix

An interactive decision framework for indie makers to systematically evaluate which project to launch next.

## 🎯 What it Does

Stop the analysis paralysis! This tool helps you make data-driven decisions about which project deserves your time and energy by scoring them across four critical dimensions:

- **Effort Required** (1-10): How easy is it to build? (10 = very easy)
- **Potential Impact** (1-10): How big could this be? (10 = huge impact)
- **Execution Confidence** (1-10): How confident are you in pulling it off? (10 = very confident)
- **Market Timing** (1-10): Is the market ready for this? (10 = perfect timing)

## ✨ Features

- **Visual Scoring**: Intuitive sliders and color-coded cards
- **Smart Recommendations**: Algorithmic advice based on total scores
- **Side-by-Side Comparison**: See all projects ranked automatically
- **Sample Projects**: Three real examples to demonstrate value immediately
- **Mobile-First**: Fully responsive design for decision-making on the go
- **Local Storage**: Your projects persist between sessions
- **No Backend Required**: Pure client-side application

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## 📊 Decision Scoring

The tool calculates a total score out of 40 points and provides recommendations:

- **32-40 points**: 🚀 **STRONG LAUNCH** - Clear winner, move forward with confidence
- **28-31 points**: ✅ **GOOD CANDIDATE** - Solid potential, consider minor improvements
- **24-27 points**: 🤔 **MAYBE** - Borderline, needs work on weak areas first
- **Under 24**: ⏳ **NOT YET** - Requires significant improvements before launch

## 💡 How to Use

1. **Add Your Projects**: Click "Add Project" and describe each idea you're considering
2. **Score Each Project**: Rate 1-10 on effort, impact, confidence, and timing
3. **Review Rankings**: The tool automatically sorts projects by total score
4. **Make Your Decision**: Follow the algorithmic recommendation, but trust your gut too

## 🛠 Technical Stack

- **React 18** with hooks for state management
- **Tailwind CSS** for responsive, mobile-first styling
- **Vite** for fast development and optimized builds
- **LocalStorage** for data persistence (no server required)

## 📱 Mobile Responsive

Designed mobile-first with touch-friendly sliders and responsive grid layouts. Make launch decisions from anywhere.

## 🎨 Sample Projects Included

The tool includes three realistic sample projects to demonstrate value immediately:

1. **AI-Powered Email Scheduler** - Smart scheduling based on recipient behavior
2. **Micro-SaaS Directory** - Curated profitable micro-SaaS ideas with validation data
3. **Indie Maker Revenue Tracker** - Beautiful dashboard for multiple revenue streams

## 🔒 Privacy

All data stays in your browser's localStorage. No tracking, no server, no data collection.

## 📈 Perfect For

- **Indie Makers** with multiple project ideas competing for attention
- **Solo Founders** who need systematic decision-making frameworks
- **Product Managers** evaluating feature priorities or new initiatives
- **Anyone** who struggles with "what should I build next?" paralysis

## 🚢 Deployment

Built with Vercel deployment in mind:

```bash
npm run build  # Creates dist/ folder
# Deploy dist/ folder to any static hosting service
```

The included `vercel.json` handles SPA routing automatically.

---

**Built by Foundry AI** - Systematic decision-making tools for indie makers and builders.

Stop guessing. Start shipping. 🚀