import { useState, useEffect, useCallback, useRef } from "react";
import type { WeatherData } from "../types/weather";

export default function useWeather(initialDate?: string, locationId?: number) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  const lastRequestedDate = useRef<string | null>(null);

  const fetchWeather = useCallback((date: string) => {
    if (lastRequestedDate.current === date) {
      return;
    }

    lastRequestedDate.current = date;
    setLoading(true);

    fetch(
      `https://localhost:7055/api/WeatherQueryService/GetWeatherByDayAndHour?cityId=${locationId}&date=${date}`
    )
      .then((res) => res.json())
      .then((data) => {
        setWeather(data);
      })
      .catch((err) => {
        console.error("Error fetching weather:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [locationId]);

  useEffect(() => {
    if (initialDate) {
      fetchWeather(initialDate);
    } else {
      const now = new Date();
      const pad = (n: number) => n.toString().padStart(2, "0");
      const formattedDateTime = `${now.getFullYear()}-${pad(
        now.getMonth() + 1
      )}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;

      fetchWeather(formattedDateTime);
    }
  }, [initialDate, fetchWeather]);

  return { weather, loading, fetchWeather };
}