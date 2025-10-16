import { useState, useEffect, useRef } from "react";
import type { WeatherForLastDays as WeatherForLastDaysType } from "../types/weather";
import WeatherIcon from "./WeatherIcons";
import { Box } from "@mui/material";

type WeatherForLastDaysProps = {
  fetchWeather: (date: string) => void;
  WeatherByDate: (date: string) => void;
  currentLocation: number;
};

function WeatherForLastDays({
  fetchWeather,
  WeatherByDate,
  currentLocation,
}: WeatherForLastDaysProps) {
  const [weatherForLastDays, setWeatherForLastDays] = useState<WeatherForLastDaysType[]>([]);
  // const [loading, setLoading] = useState(true);

  // 🔹 кеш для перевірки однакових запитів
  const lastRequestedLocation = useRef<number | null>(null);

  useEffect(() => {
    if (lastRequestedLocation.current === currentLocation) {
      return; // ⛔ вже був запит для цього locationId
    }

    lastRequestedLocation.current = currentLocation;
    // setLoading(true);

    fetch(
      `https://localhost:7055/api/WeatherQueryService/GetWeatherForLastDaysAsync?cityId=${currentLocation}&days=6`
    )
      .then((res) => res.json())
      .then((data) => {
        setWeatherForLastDays(data);
      })
      .catch((err) => {
        console.error("Error fetching weatherForLastDays:", err);
      })
      // .finally(() => {
      //   setLoading(false);
      // });
  }, [currentLocation]);

  function handleClick(date: string) {
    const formatted = date.replace("T", " ").slice(0, 16);
    fetchWeather(formatted);
    WeatherByDate(date.split("T")[0]);
  }

  const currentDate = (data: string) => {
    const userLocale = navigator.language;
    return new Date(data).toLocaleDateString(userLocale, { weekday: "short" });
  };

  return (
    <Box 
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
      }}
    >
      {weatherForLastDays?.map((item) => (
        <Box
          className="weather-item weather-item-for-last-days"
          key={item.date}
          onClick={() => handleClick(item.date)}
          sx={{
            width: "calc(50% - 30px)",
            backdropFilter: "blur(10px)",
            backgroundColor: "rgba(255, 255, 255, 0.3)",

            "&:hover": {
              backgroundColor: "rgba(255, 255, 255, 0.5)",
            },
          }}
        >
          <div>{currentDate(item.date)}</div>
          {item.icon && <WeatherIcon condition={item.icon} />}
          <div>
            {item.minTemperature}° / {item.maxTemperature}°
          </div>
        </Box>
      ))}
    </Box>
  );
}

export default WeatherForLastDays;