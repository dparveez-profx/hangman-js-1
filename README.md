# 🎮 Enhanced Hangman Game

A modern, feature-rich web-based Hangman game with adaptive difficulty, comprehensive statistics tracking, and beautiful visual enhancements.

![Hangman Game](https://img.shields.io/badge/Game-Hangman-blue) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 🎯 Core Gameplay
- **Classic Hangman mechanics** with modern enhancements
- **Categorized word lists** with 60+ words across three difficulty levels
- **Visual hangman drawing** that progresses with wrong guesses
- **Interactive letter input** with keyboard support

### ⏰ Time Challenge System
- **10-second timer** for each guess with visual countdown
- **Color-coded urgency indicators** (green → orange → red)
- **Timeout penalties** that advance the hangman figure
- **Automatic timer reset** after each valid guess

### 🎯 Adaptive Difficulty
- **Smart difficulty adjustment** based on player performance
- **Three difficulty levels**: Easy (4-6 letters), Medium (7-9 letters), Hard (10+ letters)
- **Performance tracking** that increases difficulty on wins, decreases on losses
- **Visual difficulty indicator** showing current level

### 📊 Comprehensive Statistics
- **Collapsible history sidebar** with detailed game analytics
- **Real-time statistics**: Games played, success rate, average time
- **Individual game history** with timestamps and performance details
- **Color-coded results**: Success (green), Failure (red), Timeout (orange)
- **Persistent data storage** using localStorage

### 🎨 Visual Enhancements
- **Win/Loss animations** with color feedback and smooth transitions
- **Modern glassmorphism design** with backdrop blur effects
- **Background activity**: Moving clouds and flying birds
- **Responsive design** optimized for desktop and mobile devices
- **Accessibility features** including reduced motion support

### 📖 User Experience
- **Interactive intro modal** explaining all game rules and features
- **Smart UI interactions** with hover effects and smooth animations
- **Mobile-friendly interface** with touch-optimized controls
- **Clear visual feedback** for all game states and actions

## 🚀 Quick Start

1. **Clone or download** this repository
2. **Open `index.html`** in any modern web browser
3. **Read the intro modal** to understand the enhanced features
4. **Start playing** and watch your statistics grow!

```bash
# Clone the repository
git clone https://github.com/yourusername/enhanced-hangman.git

# Navigate to the directory
cd enhanced-hangman

# Open in browser
open index.html
```

## 🎮 How to Play

### Basic Rules
1. **Guess letters** to reveal the hidden word
2. **Type any letter** on your keyboard to make a guess
3. **Correct guesses** reveal letters in the word
4. **Wrong guesses** add parts to the hangman figure
5. **Win** by guessing the complete word before the hangman is finished

### Enhanced Features
- ⏰ **Timer Challenge**: You have 10 seconds per guess - watch the countdown!
- 📊 **Track Progress**: Click the history button to view detailed statistics
- 🎯 **Adaptive Play**: Game difficulty adjusts based on your performance
- 🎨 **Visual Feedback**: Enjoy animations and color changes for wins/losses

## 📊 Game Statistics

The enhanced game tracks comprehensive statistics:

| Statistic | Description |
|-----------|-------------|
| **Games Played** | Total number of completed games |
| **Success Rate** | Percentage of games won |
| **Average Time** | Mean completion time across all games |
| **Game History** | Last 50 games with full details |
| **Performance Trends** | Track improvement over time |

### Individual Game Data
Each game session records:
- Word attempted and difficulty level
- Time taken to complete
- Number of guesses made
- Result type (success/failure/timeout)
- Date and time of play

## 🛠 Technical Specifications

### Technologies Used
- **HTML5**: Semantic structure and modern elements
- **CSS3**: Advanced styling with flexbox, animations, and backdrop-filter
- **Vanilla JavaScript**: ES6+ features for clean, modern code
- **Canvas API**: Background animations and visual effects
- **LocalStorage**: Persistent data storage

### Browser Compatibility
- ✅ **Chrome 88+**
- ✅ **Firefox 85+**
- ✅ **Safari 14+**
- ✅ **Edge 88+**
- ✅ **Mobile browsers** (iOS Safari, Chrome Mobile)

### Performance Features
- **Optimized animations** using requestAnimationFrame
- **Efficient DOM manipulation** with cached selectors
- **Responsive design** with CSS media queries
- **Accessibility support** including reduced motion preferences

## 🎨 Customization

The game is highly customizable:

### Word Lists
```javascript
// Add words to any difficulty category
const wordCategories = {
  easy: ["your", "words", "here"],
  medium: ["longer", "words", "here"],
  hard: ["very", "challenging", "words"]
};
```

### Timer Settings
```javascript
// Adjust timer duration (in seconds)
let timeLeft = 10; // Change to desired time
```

### Visual Themes
```css
/* Modify color schemes in styles/index.css */
:root {
  --primary-color: #2ecc71;
  --danger-color: #e74c3c;
  --warning-color: #f39c12;
}
```

### History Settings
```javascript
// Change number of games stored
if (gameHistory.length > 50) { // Change 50 to desired limit
  gameHistory = gameHistory.slice(0, 50);
}
```

## 📱 Mobile Experience

The game is fully optimized for mobile devices:
- **Touch-friendly interface** with appropriate button sizes
- **Responsive sidebar** that adapts to screen size
- **Optimized animations** for smooth performance on mobile
- **Portrait/landscape support** with flexible layouts

## 🔧 Development

### File Structure
```
enhanced-hangman/
├── index.html          # Main HTML structure
├── js/
│   └── index.js        # Game logic and functionality
├── styles/
│   └── index.css       # Styling and animations
├── README.md           # This file
└── ENHANCEMENTS.md     # Detailed feature documentation
```

### Key Functions
- `initGame()` - Initialize game and load saved data
- `selectWordByDifficulty()` - Smart word selection
- `adjustDifficulty()` - Performance-based difficulty adjustment
- `startTimer()` - Timer system with visual feedback
- `endGameSession()` - Game completion and statistics recording
- `updateHistoryDisplay()` - History sidebar management

## 🎯 Future Enhancements

Potential additions for future versions:
- **Multiplayer mode** with real-time competition
- **Sound effects** and audio feedback
- **Themes and customization** options
- **Additional languages** and word categories
- **Achievement system** with unlockable rewards
- **Social sharing** of statistics and achievements

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add amazing feature'`)
4. **Push to the branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

### Areas for Contribution
- Additional word categories and languages
- New visual themes and animations
- Performance optimizations
- Accessibility improvements
- Mobile experience enhancements

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Original Hangman concept and basic implementation
- Modern web development best practices
- Accessibility guidelines from W3C
- Community feedback and suggestions

---

## 📞 Support

If you encounter any issues or have questions:
- **Create an issue** on GitHub
- **Check the documentation** in ENHANCEMENTS.md
- **Review the code comments** for implementation details

---

**Enjoy playing the Enhanced Hangman Game! 🎉**

*Made with ❤️ using modern web technologies*
