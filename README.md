# 🌍 Animated World Clock

A super animated, real-time digital clock displaying the current time across different countries with stunning visual effects and smooth animations.

## ✨ Features

### Core Functionality
- ⏰ **Real-time Digital Clock** - Shows current time with automatic updates every second
- 🌍 **Multi-timezone Support** - Display time in 50+ countries worldwide
- 📍 **Add/Remove Cities** - Dynamically manage cities with instant updates
- 🔄 **Automatic Time Updates** - Real-time synchronization with live timezone data

### Display Options
- **Time Formats**
  - 24-hour format (HH:MM:SS)
  - 12-hour format with AM/PM
  
- **Themes**
  - Dark Theme (default, cyberpunk style)
  - Light Theme (clean, minimal)
  - Neon Theme (vibrant, glowing effects)

### Visual Elements
- Individual time components (Hours, Minutes, Seconds)
- Timezone information display
- Current date and day of week
- Automatic day/night indicators
- Persistent local storage for user preferences

### Animations
- Smooth fade-in/slide-in transitions
- Pulsing glow effects on time displays
- Rotating gradient backgrounds
- Floating animations on hover
- Flicker effects for digital authenticity
- Ripple effects on button clicks
- Staggered card animations

## 🚀 Getting Started

### Prerequisites
- Node.js (v12 or higher) - for the development server
- Any modern web browser

### Installation & Running

1. **Navigate to the project directory:**
```bash
cd world-clock
```

2. **Start the development server:**
```bash
node server.js
```

3. **Open your browser and visit:**
```
http://localhost:3000
```

### Without Node.js
Simply open `index.html` directly in your browser (file:// protocol).

## 📁 Project Structure

```
world-clock/
├── index.html              # Main HTML file
├── css/
│   └── styles.css         # Complete styling with animations
├── js/
│   ├── cities-data.js     # Cities and timezone database
│   └── script.js          # Main application logic
├── server.js              # Simple Node.js development server
└── README.md              # This file
```

## 🎨 Supported Cities

The application includes 50+ major cities across:
- **North America**: New York, Los Angeles, Toronto, Vancouver, Mexico City, etc.
- **South America**: São Paulo, Buenos Aires, Lima, Bogotá, Santiago
- **Europe**: London, Paris, Berlin, Rome, Madrid, Amsterdam, Moscow, Istanbul, etc.
- **Africa**: Cairo, Johannesburg, Lagos, Nairobi, Casablanca
- **Middle East**: Dubai, Tel Aviv, Baghdad, Tehran, Riyadh
- **Asia**: New Delhi, Mumbai, Bangkok, Hong Kong, Shanghai, Beijing, Tokyo, Seoul, Singapore, Manila, Jakarta, etc.
- **Oceania**: Sydney, Melbourne, Auckland, Fiji

[Full list in `js/cities-data.js`]

## 🎮 How to Use

### Adding a City
1. Click the **"+ Add City"** button
2. Search for your desired city (by city name or country)
3. Click the city from the suggestions
4. The clock card appears with real-time updates

### Removing a City
- Click the **"×"** button on any clock card to remove it

### Changing Time Format
- Use the **"Time Format"** dropdown to switch between 24-hour and 12-hour format

### Changing Theme
- Use the **"Theme"** dropdown to select Dark, Light, or Neon theme

### Automatic Saving
- All preferences (cities, format, theme) are automatically saved to your browser's local storage
- Your settings persist even after closing the browser

## ⚡ Advanced Animations

### CSS Animations Included
- `fadeInDown` / `fadeInUp` - Vertical fade transitions
- `slideInLeft` / `slideInRight` - Horizontal slide transitions
- `pulse` - Pulsing glow effect
- `glow` - Text glow effect
- `shimmer` - Shimmer wave effect
- `float` - Floating animation
- `rotate360` - Continuous rotation
- `scaleIn` - Scale-in animation
- `bounce` - Bouncing animation
- `flicker` - Digital flicker effect
- `pixelGlow` - Enhanced pixel glow effect
- `gradientShift` - Gradient animation

### Interactive Effects
- Card hover elevation and scale
- Button ripple effect on hover
- Smooth transitions on all interactions
- Staggered animations for multiple cards

## 🎯 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Advanced animations and transitions
- **JavaScript (Vanilla)** - No dependencies
- **Intl API** - For accurate timezone handling
- **LocalStorage** - For persistent user preferences

## 🔧 Customization

### Adding New Cities
Edit `js/cities-data.js` and add entries to the `citiesData` array:
```javascript
{
  name: 'City Name',
  country: 'Country Name',
  timezone: 'Continent/City',
  flag: '🏳️'
}
```

### Changing Colors
Edit CSS variables in `css/styles.css`:
```css
:root {
  --primary: #00d4ff;
  --secondary: #ff006e;
  --accent: #3a86ff;
  /* ... more variables */
}
```

### Adjusting Animation Speed
Modify animation durations in CSS keyframes or the `--transition` variable.

## 📱 Responsive Design

The application is fully responsive and works great on:
- 💻 Desktop screens
- 📱 Tablets
- 📲 Mobile devices

Automatic layout adjustments for smaller screens:
- Single column layout on mobile
- Touch-friendly button sizes
- Optimized font sizes
- Stacked controls panel

## 🐛 Browser Support

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Opera 47+

## 💾 Data Persistence

The application uses browser LocalStorage to save:
- List of tracked cities
- Selected time format (12/24 hour)
- Chosen theme (dark/light/neon)

All data is stored locally and never sent to servers.

## 🎓 Learning Resources

### Concepts Demonstrated
- **Timezone Handling**: Using JavaScript Intl API for accurate timezone conversion
- **Real-time Updates**: Implementing update loops with setInterval
- **State Management**: Managing application state and persistence
- **CSS Animations**: Creating complex, layered animations
- **Responsive Design**: Mobile-first approach with media queries
- **DOM Manipulation**: Dynamic element creation and updates

## 🚀 Future Enhancements

Potential features to add:
- [ ] Analog clock display option
- [ ] Custom city color coding
- [ ] Sunrise/sunset times
- [ ] Weather information integration
- [ ] Alarm functionality
- [ ] Time converter tool
- [ ] Export/import settings
- [ ] PWA support with offline functionality

## 📄 License

This project is open source and available for personal and commercial use.

## 👨‍💻 Author

Created with ❤️ as a demonstration of modern web animation and real-time data handling.

---

**Enjoy tracking time across the globe!** 🌍⏰✨
