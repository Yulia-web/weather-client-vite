// --- TypeScript інтерфейси ---
export interface WeatherData {
  date: string;                      // ISO рядок
  icon: string | null;
  hour: string;
  temperature: number;
  feelsLikeTemperature: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  precipitationProbability: number | null;
  condition: string;
  sunrise: string;
  sunset: string;
}

export interface WeatherByDate {
  hour: string;
  date: string;
  icon: string | null;
  temperature: number;
}

export interface WeatherForLastDays {
  date: string;
  icon: string | null;
  condition: string;
  minTemperature: number;
  maxTemperature: number;
}

export interface WeatherLocation {
  id: number;
  address: string;
}

export type WeatherType = "clear-day" | "partly-cloudy-day" | "cloudy" | "rain";