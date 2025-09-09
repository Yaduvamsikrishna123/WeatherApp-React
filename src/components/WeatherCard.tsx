import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, MapPin, Droplets, Wind, Thermometer } from 'lucide-react';

interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  feelsLike: number;
  description: string;
  icon: string;
}

interface WeatherCardProps {
  data: WeatherData;
  unit: 'C' | 'F';
  convertTemperature: (temp: number) => number;
  onAddToFavorites: () => void;
  isFavorite: boolean;
}

const getWeatherEmoji = (condition: string) => {
  const emojis: Record<string, string> = {
    sunny: '☀️',
    cloudy: '☁️',
    rainy: '🌧️',
    stormy: '⛈️',
    snowy: '❄️',
    clear: '🌤️',
  };
  return emojis[condition] || '🌤️';
};

const WeatherCard = ({ data, unit, convertTemperature, onAddToFavorites, isFavorite }: WeatherCardProps) => {
  return (
    <Card className="glass-card p-8 animate-scale-in">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          <MapPin className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">{data.location}</h2>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onAddToFavorites}
          disabled={isFavorite}
          className="text-destructive hover:text-destructive-foreground hover:bg-destructive/20"
        >
          <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Temperature Display */}
        <div className="text-center">
          <div className="text-8xl mb-4 floating-animation">
            {getWeatherEmoji(data.condition)}
          </div>
          <div className="text-6xl font-light text-foreground mb-2">
            {convertTemperature(data.temperature)}°
            <span className="text-2xl text-muted-foreground">{unit}</span>
          </div>
          <p className="text-xl text-muted-foreground capitalize">{data.description}</p>
        </div>

        {/* Weather Details */}
        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-muted/20 rounded-xl">
            <div className="flex items-center gap-3">
              <Thermometer className="h-5 w-5 text-primary" />
              <span className="text-muted-foreground">Feels like</span>
            </div>
            <span className="text-xl font-semibold">
              {convertTemperature(data.feelsLike)}°{unit}
            </span>
          </div>

          <div className="flex items-center justify-between p-4 bg-muted/20 rounded-xl">
            <div className="flex items-center gap-3">
              <Droplets className="h-5 w-5 text-primary" />
              <span className="text-muted-foreground">Humidity</span>
            </div>
            <span className="text-xl font-semibold">{data.humidity}%</span>
          </div>

          <div className="flex items-center justify-between p-4 bg-muted/20 rounded-xl">
            <div className="flex items-center gap-3">
              <Wind className="h-5 w-5 text-primary" />
              <span className="text-muted-foreground">Wind Speed</span>
            </div>
            <span className="text-xl font-semibold">{data.windSpeed} km/h</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default WeatherCard;