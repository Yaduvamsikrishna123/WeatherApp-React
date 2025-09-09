import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Heart, MapPin, Sun, Cloud, CloudRain, CloudSnow, Zap, Search, Plus, Thermometer } from 'lucide-react';
import WeatherCard from './WeatherCard';
import ForecastCard from './ForecastCard';
import FavoriteCities from './FavoriteCities';
import MotivationalQuote from './MotivationalQuote';
import WeatherBackground from './WeatherBackground';
import { useToast } from '@/hooks/use-toast';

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

interface ForecastData {
  date: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
}

const WeatherApp = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData[]>([]);
  const [searchCity, setSearchCity] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [unit, setUnit] = useState<'C' | 'F'>('C');
  const [favoriteCities, setFavoriteCities] = useState<string[]>([]);
  const { toast } = useToast();

  // Global cities weather database with realistic data
  const globalCitiesWeather = {
    'New York': { temp: 18, condition: 'cloudy', humidity: 72, wind: 15, feels: 20, desc: 'Partly cloudy with occasional sunshine', icon: '⛅' },
    'London': { temp: 12, condition: 'rainy', humidity: 85, wind: 18, feels: 10, desc: 'Light rain with overcast skies', icon: '🌧️' },
    'Tokyo': { temp: 24, condition: 'sunny', humidity: 58, wind: 8, feels: 26, desc: 'Clear skies with warm sunshine', icon: '☀️' },
    'Sydney': { temp: 22, condition: 'sunny', humidity: 65, wind: 12, feels: 24, desc: 'Beautiful sunny day with gentle breeze', icon: '☀️' },
    'Dubai': { temp: 35, condition: 'sunny', humidity: 45, wind: 10, feels: 39, desc: 'Hot and sunny desert climate', icon: '🌞' },
    'Mumbai': { temp: 28, condition: 'cloudy', humidity: 78, wind: 14, feels: 32, desc: 'Humid with scattered clouds', icon: '☁️' },
    'Paris': { temp: 15, condition: 'cloudy', humidity: 68, wind: 11, feels: 17, desc: 'Overcast with mild temperatures', icon: '☁️' },
    'Moscow': { temp: -5, condition: 'snowy', humidity: 90, wind: 20, feels: -10, desc: 'Heavy snow with strong winds', icon: '❄️' },
    'Cairo': { temp: 30, condition: 'sunny', humidity: 35, wind: 8, feels: 33, desc: 'Dry and sunny desert weather', icon: '☀️' },
    'Bangkok': { temp: 32, condition: 'rainy', humidity: 82, wind: 6, feels: 37, desc: 'Tropical rain with high humidity', icon: '🌧️' },
    'São Paulo': { temp: 25, condition: 'cloudy', humidity: 70, wind: 9, feels: 27, desc: 'Warm with partly cloudy skies', icon: '⛅' },
    'Toronto': { temp: 8, condition: 'snowy', humidity: 75, wind: 22, feels: 3, desc: 'Light snow with cold winds', icon: '🌨️' },
    'Berlin': { temp: 10, condition: 'rainy', humidity: 80, wind: 16, feels: 8, desc: 'Cool with intermittent showers', icon: '🌦️' },
    'Singapore': { temp: 29, condition: 'rainy', humidity: 88, wind: 7, feels: 34, desc: 'Tropical thunderstorms expected', icon: '⛈️' },
    'Los Angeles': { temp: 26, condition: 'sunny', humidity: 55, wind: 11, feels: 28, desc: 'Perfect sunny California weather', icon: '☀️' },
    'Mexico City': { temp: 20, condition: 'cloudy', humidity: 62, wind: 13, feels: 22, desc: 'Mild with high altitude climate', icon: '☁️' },
    'Cape Town': { temp: 19, condition: 'sunny', humidity: 60, wind: 25, feels: 17, desc: 'Sunny with strong coastal winds', icon: '🌤️' },
    'Istanbul': { temp: 16, condition: 'cloudy', humidity: 73, wind: 14, feels: 18, desc: 'Overcast Mediterranean climate', icon: '☁️' },
    'Seoul': { temp: 14, condition: 'cloudy', humidity: 65, wind: 12, feels: 16, desc: 'Cool with scattered clouds', icon: '⛅' },
    'Buenos Aires': { temp: 23, condition: 'sunny', humidity: 68, wind: 15, feels: 25, desc: 'Pleasant spring weather', icon: '🌤️' }
  };

  const getRandomCity = () => {
    const cities = Object.keys(globalCitiesWeather);
    return cities[Math.floor(Math.random() * cities.length)];
  };

  const getWeatherForCity = (cityName: string): WeatherData => {
    const normalizedCity = Object.keys(globalCitiesWeather).find(
      city => city.toLowerCase() === cityName.toLowerCase()
    );
    
    if (normalizedCity) {
      const weather = globalCitiesWeather[normalizedCity as keyof typeof globalCitiesWeather];
      return {
        location: normalizedCity,
        temperature: weather.temp,
        condition: weather.condition,
        humidity: weather.humidity,
        windSpeed: weather.wind,
        feelsLike: weather.feels,
        description: weather.desc,
        icon: weather.icon
      };
    }
    
    // Generate random weather for unknown cities
    const conditions = ['sunny', 'cloudy', 'rainy', 'snowy'];
    const icons = ['☀️', '⛅', '🌧️', '❄️'];
    const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
    const randomIcon = icons[conditions.indexOf(randomCondition)];
    
    return {
      location: cityName,
      temperature: Math.floor(Math.random() * 40) - 10,
      condition: randomCondition,
      humidity: Math.floor(Math.random() * 40) + 40,
      windSpeed: Math.floor(Math.random() * 25) + 5,
      feelsLike: Math.floor(Math.random() * 40) - 8,
      description: `${randomCondition.charAt(0).toUpperCase() + randomCondition.slice(1)} weather conditions`,
      icon: randomIcon
    };
  };

  const generateForecast = (baseTemp: number, condition: string): ForecastData[] => {
    const days = ['Today', 'Tomorrow', 'Wednesday', 'Thursday', 'Friday'];
    const conditions = ['sunny', 'cloudy', 'rainy', 'snowy'];
    const icons = ['☀️', '⛅', '🌧️', '❄️'];
    
    return days.map((day, index) => {
      const tempVariation = Math.floor(Math.random() * 10) - 5;
      const randomCondition = index === 0 ? condition : conditions[Math.floor(Math.random() * conditions.length)];
      const iconIndex = conditions.indexOf(randomCondition);
      
      return {
        date: day,
        high: baseTemp + tempVariation + 3,
        low: baseTemp + tempVariation - 3,
        condition: randomCondition,
        icon: icons[iconIndex] || '☀️'
      };
    });
  };

  useEffect(() => {
    // Load initial weather data with a random global city
    const randomCity = getRandomCity();
    const initialWeather = getWeatherForCity(randomCity);
    setWeatherData(initialWeather);
    setForecast(generateForecast(initialWeather.temperature, initialWeather.condition));
    
    // Load favorite cities from localStorage
    const savedFavorites = localStorage.getItem('favoriteCities');
    if (savedFavorites) {
      setFavoriteCities(JSON.parse(savedFavorites));
    }
  }, []);

  const handleSearch = async () => {
    if (!searchCity.trim()) return;

    setIsLoading(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const newWeatherData = getWeatherForCity(searchCity);
      const newForecast = generateForecast(newWeatherData.temperature, newWeatherData.condition);
      
      setWeatherData(newWeatherData);
      setForecast(newForecast);
      setSearchCity('');
      
      toast({
        title: "Weather Updated",
        description: `Showing weather for ${newWeatherData.location}`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch weather data",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const addToFavorites = () => {
    if (!weatherData || favoriteCities.includes(weatherData.location)) return;

    const newFavorites = [...favoriteCities, weatherData.location];
    setFavoriteCities(newFavorites);
    localStorage.setItem('favoriteCities', JSON.stringify(newFavorites));
    
    toast({
      title: "Added to Favorites",
      description: `${weatherData.location} has been added to your favorites`,
    });
  };

  const removeFavorite = (city: string) => {
    const newFavorites = favoriteCities.filter(c => c !== city);
    setFavoriteCities(newFavorites);
    localStorage.setItem('favoriteCities', JSON.stringify(newFavorites));
  };

  const convertTemperature = (temp: number) => {
    if (unit === 'F') {
      return Math.round((temp * 9/5) + 32);
    }
    return temp;
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <WeatherBackground condition={weatherData?.condition || 'sunny'} />
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-2 floating-animation">
            Global Weather Dashboard 🌍
          </h1>
          <p className="text-muted-foreground text-lg">
            Real-time weather information from cities around the world
          </p>
        </div>

        {/* Search Bar */}
        <Card className="glass-card p-6 mb-8 animate-scale-in">
          <div className="flex gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                placeholder="Search for a city (e.g., Tokyo, London, New York)..."
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="pl-10 bg-muted/30 border-muted"
              />
            </div>
            <Button 
              onClick={handleSearch}
              disabled={isLoading}
              className="bg-primary hover:bg-primary-dark transition-all duration-300"
            >
              {isLoading ? 'Searching...' : 'Search'}
            </Button>
            <Button
              variant="outline"
              onClick={() => setUnit(unit === 'C' ? 'F' : 'C')}
              className="border-muted bg-muted/20"
            >
              <Thermometer className="h-4 w-4 mr-2" />
              °{unit}
            </Button>
          </div>
          
          {/* Quick City Selector */}
          <div className="flex flex-wrap gap-2">
            <span className="text-sm text-muted-foreground mr-2 self-center">Popular cities:</span>
            {['Tokyo', 'London', 'New York', 'Paris', 'Dubai', 'Sydney', 'Mumbai', 'Los Angeles'].map((city) => (
              <Button
                key={city}
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchCity(city);
                  const cityWeather = getWeatherForCity(city);
                  setWeatherData(cityWeather);
                  setForecast(generateForecast(cityWeather.temperature, cityWeather.condition));
                  toast({
                    title: "Weather Updated",
                    description: `Showing weather for ${city}`,
                  });
                }}
                className="text-xs hover:bg-muted/50 transition-colors"
              >
                {city}
              </Button>
            ))}
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Weather Card */}
          <div className="lg:col-span-2">
            {weatherData && (
              <div className="space-y-6">
                <WeatherCard 
                  data={weatherData} 
                  unit={unit}
                  convertTemperature={convertTemperature}
                  onAddToFavorites={addToFavorites}
                  isFavorite={favoriteCities.includes(weatherData.location)}
                />
                
                <ForecastCard 
                  forecast={forecast}
                  unit={unit}
                  convertTemperature={convertTemperature}
                />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <MotivationalQuote condition={weatherData?.condition || 'sunny'} />
            <FavoriteCities 
              cities={favoriteCities}
              onCitySelect={(city) => {
                setSearchCity(city);
                handleSearch();
              }}
              onRemove={removeFavorite}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherApp;