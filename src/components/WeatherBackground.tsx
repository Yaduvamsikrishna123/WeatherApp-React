import { useEffect, useState } from 'react';

interface WeatherBackgroundProps {
  condition: string;
}

const WeatherParticle = ({ type, delay = 0 }: { type: 'rain' | 'snow'; delay?: number }) => {
  const isRain = type === 'rain';
  
  return (
    <div
      className={`weather-particle ${isRain ? 'w-0.5 h-8 bg-blue-400/60' : 'w-2 h-2 bg-white/80 rounded-full'}`}
      style={{
        left: `${Math.random() * 100}%`,
        animationDuration: `${isRain ? Math.random() * 1 + 0.5 : Math.random() * 2 + 2}s`,
        animationDelay: `${delay}s`,
        animationName: isRain ? 'rain-fall' : 'snow-fall',
      }}
    />
  );
};

const CloudElement = ({ delay = 0, size = 'medium' }: { delay?: number; size?: 'small' | 'medium' | 'large' }) => {
  const sizeClasses = {
    small: 'w-16 h-8',
    medium: 'w-24 h-12',
    large: 'w-32 h-16'
  };

  return (
    <div
      className={`absolute ${sizeClasses[size]} opacity-30 text-white text-4xl flex items-center justify-center cloud-drift`}
      style={{
        top: `${Math.random() * 60 + 10}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${Math.random() * 10 + 15}s`,
      }}
    >
      ☁️
    </div>
  );
};

const WeatherBackground = ({ condition }: WeatherBackgroundProps) => {
  const [particles, setParticles] = useState<JSX.Element[]>([]);
  const [clouds, setClouds] = useState<JSX.Element[]>([]);

  useEffect(() => {
    // Create weather particles based on condition
    if (condition === 'rainy') {
      const rainParticles = Array.from({ length: 60 }, (_, i) => (
        <WeatherParticle key={`rain-${i}`} type="rain" delay={Math.random() * 2} />
      ));
      setParticles(rainParticles);
    } else if (condition === 'stormy') {
      const stormParticles = Array.from({ length: 80 }, (_, i) => (
        <WeatherParticle key={`storm-${i}`} type="rain" delay={Math.random() * 1.5} />
      ));
      setParticles(stormParticles);
    } else if (condition === 'snowy') {
      const snowParticles = Array.from({ length: 40 }, (_, i) => (
        <WeatherParticle key={`snow-${i}`} type="snow" delay={Math.random() * 3} />
      ));
      setParticles(snowParticles);
    } else {
      setParticles([]);
    }

    // Create clouds for cloudy conditions
    if (condition === 'cloudy' || condition === 'stormy' || condition === 'rainy') {
      const cloudElements = Array.from({ length: 5 }, (_, i) => (
        <CloudElement 
          key={`cloud-${i}`} 
          delay={Math.random() * 5} 
          size={['small', 'medium', 'large'][Math.floor(Math.random() * 3)] as any}
        />
      ));
      setClouds(cloudElements);
    } else {
      setClouds([]);
    }
  }, [condition]);

  const getBackgroundClass = () => {
    switch (condition) {
      case 'sunny':
        return 'weather-gradient-sunny';
      case 'cloudy':
        return 'weather-gradient-cloudy';
      case 'rainy':
        return 'weather-gradient-rainy';
      case 'stormy':
        return 'weather-gradient-stormy';
      case 'snowy':
        return 'weather-gradient-snowy';
      default:
        return 'weather-gradient-clear';
    }
  };

  return (
    <div className={`fixed inset-0 ${getBackgroundClass()} transition-all duration-1000`}>
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent" />
      
      {/* Weather particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles}
      </div>
      
      {/* Floating clouds */}
      <div className="absolute inset-0 overflow-hidden">
        {clouds}
      </div>
      
      {/* Sun rays for sunny weather */}
      {condition === 'sunny' && (
        <div className="absolute top-20 right-20">
          <div className="w-32 h-32 rounded-full bg-yellow-300/20 animate-pulse-glow" />
          <div className="absolute inset-0 w-32 h-32 rounded-full bg-gradient-to-br from-yellow-200/30 to-orange-300/30 floating-animation" />
        </div>
      )}
      
      {/* Lightning effect for stormy and rainy weather */}
      {(condition === 'stormy' || condition === 'rainy') && (
        <div className="absolute inset-0 pointer-events-none">
          <div 
            className="absolute top-1/4 left-1/3 w-1 h-32 bg-white opacity-0"
            style={{
              animation: 'flash 4s ease-in-out infinite',
              boxShadow: '0 0 20px white, 0 0 40px white',
            }}
          />
          <div 
            className="absolute top-1/3 right-1/4 w-1 h-24 bg-purple-300 opacity-0"
            style={{
              animation: 'flash 6s ease-in-out infinite 2s',
              boxShadow: '0 0 15px #A855F7, 0 0 30px #A855F7',
            }}
          />
        </div>
      )}
      
      <style>{`
        @keyframes flash {
          0%, 90%, 100% { opacity: 0; }
          5%, 10% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default WeatherBackground;