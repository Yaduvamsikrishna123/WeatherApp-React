import { Card } from '@/components/ui/card';
import { Calendar } from 'lucide-react';

interface ForecastData {
  date: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
}

interface ForecastCardProps {
  forecast: ForecastData[];
  unit: 'C' | 'F';
  convertTemperature: (temp: number) => number;
}

const ForecastCard = ({ forecast, unit, convertTemperature }: ForecastCardProps) => {
  return (
    <Card className="glass-card p-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <Calendar className="h-6 w-6 text-primary" />
        <h3 className="text-xl font-bold text-foreground">5-Day Forecast</h3>
      </div>

      <div className="space-y-4">
        {forecast.map((day, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 bg-muted/20 rounded-xl hover:bg-muted/30 transition-all duration-300 hover:scale-[1.02]"
          >
            <div className="flex items-center gap-4">
              <div className="text-2xl floating-animation" style={{ animationDelay: `${index * 0.2}s` }}>
                {day.icon}
              </div>
              <div>
                <p className="font-semibold text-foreground">{day.date}</p>
                <p className="text-sm text-muted-foreground capitalize">{day.condition}</p>
              </div>
            </div>
            
            <div className="text-right">
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-foreground">
                  {convertTemperature(day.high)}°
                </span>
                <span className="text-muted-foreground">
                  {convertTemperature(day.low)}°
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default ForecastCard;