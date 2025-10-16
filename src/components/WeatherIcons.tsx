import type { WeatherType } from "../types/weather";

const icons: Record<WeatherType, string> = {
  "clear-day": "./img/sun.png",
  "partly-cloudy-day": "/img/partly-cloudy-day.png",
  "cloudy": "/img/cloud.png",
  "rain": "/img/rain.png",
};

function WeatherIcon({ condition, width, height }: { condition: string | null, width?: number, height?: number }) {
  const icon = icons[condition as WeatherType] ?? "❓";
  return <img src={icon} alt={condition ?? "unknown"} className="weather-icon" width={width ? width : 45} height={height} />;
}

export default WeatherIcon;