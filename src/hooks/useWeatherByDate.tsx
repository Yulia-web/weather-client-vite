import { useState, useEffect, useCallback, useRef } from "react";
import type { WeatherByDate as WeatherByDateType } from "../types/weather";

export default function useWeatherByDate(initialDate?: string, locationId?: number) {
  const [loading, setLoading] = useState(true);
  const [weatherByDate, setWeatherByDate] = useState<WeatherByDateType[]>([]);

  // 🔹 ref для запам’ятовування останнього запиту
  const lastRequested = useRef<{ date: string; locationId?: number } | null>(null);

  const fetchWeatherByDate = useCallback(
    (date: string) => {
      // ⛔ Якщо той самий запит (та сама дата і той самий locationId) — нічого не робимо
      if (
        lastRequested.current &&
        lastRequested.current.date === date &&
        lastRequested.current.locationId === locationId
      ) {
        return;
      }

      lastRequested.current = { date, locationId };
      setLoading(true);

      fetch(
        `https://localhost:7055/api/WeatherQueryService/GetWeatherByDateAsync?cityId=${locationId}&date=${date}`
      )
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) setWeatherByDate(data);
          else setWeatherByDate([data]);
        })
        .catch((err) => {
          console.error("Error fetching weatherByDate:", err);
        })
        .finally(() => {
          setLoading(false);
        });
    },
    [locationId]
  );

  useEffect(() => {
    if (initialDate) {
      fetchWeatherByDate(initialDate);
    } else {
      const today = new Date().toISOString().split("T")[0];
      fetchWeatherByDate(today);
    }
  }, [initialDate, fetchWeatherByDate]);

  return { weatherByDate, loading, fetchWeatherByDate };
}
