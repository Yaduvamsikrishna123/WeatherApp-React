import { Card } from '@/components/ui/card';
import { Quote } from 'lucide-react';
import { useEffect, useState } from 'react';

interface MotivationalQuoteProps {
  condition: string;
}

const getWeatherQuotes = (condition: string) => {
  const quotes: Record<string, string[]> = {
    sunny: [
      "Keep your face always toward the sunshine—and shadows will fall behind you. ☀️",
      "Sunshine is the best medicine for the soul. 🌞",
      "Every day is a good day when you have sunshine! ✨",
      "Let the sunshine brighten your path today! 🌻"
    ],
    cloudy: [
      "Behind every cloud is another cloud, but also sunshine! ⛅",
      "Cloudy skies make the best dramatic backgrounds for your day! 🎭",
      "Sometimes you need the clouds to appreciate the sunshine. 🌤️",
      "Gray skies are just nature's way of making you cozy! ☁️"
    ],
    rainy: [
      "Life isn't about waiting for the storm to pass, it's about dancing in the rain! 💃",
      "The sound of rain needs no translation. Let it speak to your soul. 🌧️",
      "Rain washes away yesterday's worries. Fresh start incoming! 🌈",
      "Rainy days are perfect for hot coffee and warm thoughts! ☕"
    ],
    stormy: [
      "Storms make trees take deeper roots. You've got this! ⛈️",
      "After every storm comes a rainbow. Keep looking up! 🌈",
      "Thunder is good, thunder is impressive, but lightning does the work! ⚡",
      "Be like a storm - powerful, unstoppable, and naturally beautiful! 💪"
    ],
    snowy: [
      "Snowflakes are winter's butterflies. Each one unique and beautiful! ❄️",
      "In the depth of winter, I finally learned there was an invincible summer in me. 🌨️",
      "Snow brings a special magic that transforms everything it touches! ✨",
      "Let it snow, let it glow, let your inner warmth show! ⛄"
    ],
    clear: [
      "Clear skies ahead - your dreams are in perfect view! 🌤️",
      "When the sky is clear, so is your path forward! 🛤️",
      "Crystal clear weather for crystal clear thinking! 💎",
      "The clearest skies follow the stormiest nights! 🌟"
    ]
  };

  return quotes[condition] || quotes.clear;
};

const MotivationalQuote = ({ condition }: MotivationalQuoteProps) => {
  const [currentQuote, setCurrentQuote] = useState('');

  useEffect(() => {
    const quotes = getWeatherQuotes(condition);
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setCurrentQuote(randomQuote);
  }, [condition]);

  return (
    <Card className="glass-card p-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-4">
        <Quote className="h-6 w-6 text-primary" />
        <h3 className="text-xl font-bold text-foreground">Daily Inspiration</h3>
      </div>
      
      <blockquote className="text-lg text-foreground leading-relaxed italic">
        "{currentQuote}"
      </blockquote>
      
      <div className="mt-4 text-sm text-muted-foreground text-right">
        — Weather Wisdom ✨
      </div>
    </Card>
  );
};

export default MotivationalQuote;