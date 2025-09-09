# Global Weather Dashboard

A modern, interactive weather application built with React and TypeScript that provides real-time weather information for cities worldwide.

## Features

- 🌍 Global weather data for major cities
- 📱 Responsive design for all devices
- ⭐ Favorite cities management
- 🌡️ Temperature unit conversion (Celsius/Fahrenheit)
- 📊 5-day weather forecast
- 🎨 Beautiful, animated UI with weather-based backgrounds
- 💾 Local storage for user preferences

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd global-weather-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

## Technologies Used

This project is built with modern web technologies:

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible UI components
- **Lucide React** - Beautiful icons
- **React Router** - Client-side routing

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── WeatherApp.tsx  # Main weather application
│   ├── WeatherCard.tsx # Weather display card
│   └── ...
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
└── pages/              # Application pages
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).
