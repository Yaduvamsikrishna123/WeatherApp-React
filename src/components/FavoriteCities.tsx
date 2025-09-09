import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, MapPin, X } from 'lucide-react';

interface FavoriteCitiesProps {
  cities: string[];
  onCitySelect: (city: string) => void;
  onRemove: (city: string) => void;
}

const FavoriteCities = ({ cities, onCitySelect, onRemove }: FavoriteCitiesProps) => {
  if (cities.length === 0) {
    return (
      <Card className="glass-card p-6 animate-fade-in">
        <div className="flex items-center gap-3 mb-4">
          <Heart className="h-6 w-6 text-destructive" />
          <h3 className="text-xl font-bold text-foreground">Favorite Cities</h3>
        </div>
        <p className="text-muted-foreground text-center py-8">
          No favorite cities yet. Add some by clicking the heart icon! ❤️
        </p>
      </Card>
    );
  }

  return (
    <Card className="glass-card p-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <Heart className="h-6 w-6 text-destructive fill-current" />
        <h3 className="text-xl font-bold text-foreground">Favorite Cities</h3>
      </div>

      <div className="space-y-3">
        {cities.map((city, index) => (
          <div
            key={city}
            className="flex items-center justify-between p-3 bg-muted/20 rounded-xl hover:bg-muted/30 transition-all duration-300 hover:scale-[1.02] group animate-scale-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <Button
              variant="ghost"
              className="flex items-center gap-3 p-0 h-auto hover:bg-transparent"
              onClick={() => onCitySelect(city)}
            >
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-foreground font-medium">{city}</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onRemove(city)}
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-muted-foreground hover:text-destructive"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default FavoriteCities;