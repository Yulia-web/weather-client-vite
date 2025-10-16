import "./App.css";
import WeatherByDate from "./components/WeatherByDate";
import WeatherDto from "./components/Weather";
import WeatherForLastDays from "./components/weatherForLastDays";
import useWeather from "./hooks/useWeather";
import useWeatherByDate from "./hooks/useWeatherByDate";
import useLocation from "./hooks/useLocation";
import ListOfLocaton from "./components/ListOfLocaton";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useEffect, useState } from "react";
import { Grid } from "@mui/material";
import WeatherByDateSkeleton from "./components/Skeleton/WeatherByDateSkeleton";
import WeatherForLastDaysSkeleton from "./components/Skeleton/WeatherFromLastDaysSkeleton";
import WeatherSkeleton from "./components/Skeleton/WeatherSkeleton";

function App() {
  const { location, loadingLocation, setCurrentLocationFromSelect, currentLocation } = useLocation();
  const { weather, loading, fetchWeather } = useWeather(undefined, currentLocation);
  const { weatherByDate, loading: loadingWeatherByDate, fetchWeatherByDate } = useWeatherByDate(undefined, currentLocation);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    if (loadingLocation && loadingWeatherByDate) {
      setLoading(true);
    } else {
      setLoading(false);
    }
  }, [loadingLocation, loadingWeatherByDate]);

  return (
    <Grid container spacing={2}
      sx={{
        width: "80vw",
        height: "100vh",
        maxHeight: "60vh",
        padding: "35px",
        backgroundColor: "#ffc8dd",
        border: '2px solid #ff69b4',
        boxShadow: `
            0 0 10px #ff69b4,
            0 0 20px #ff69b4,
            0 0 40px #ff69b4,
            0 0 60px #ff69b4
          `,
        borderRadius: "10px"
      }}
    >
      <Grid size={{ xs: 12 }}>
        <ListOfLocaton
          location={location}
          loadingLocation={loadingLocation}
          yourFunction={setCurrentLocationFromSelect}
        />
      </Grid>
      <Grid size={{ xs: 12 }} spacing={2}
        sx={{
          display: "flex",
          gap: "20px"
        }}
      >
        <Grid size={{ xs: 8 }}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "20px"
          }}
        >
          {isLoading ?
          (<WeatherSkeleton />)
          :
          (<WeatherDto weather={weather} loading={loading} />)
}

          {isLoading ? 
          (
          <WeatherByDateSkeleton />
        ) 
          :
          (
          <WeatherByDate
            weatherByDate={weatherByDate}
            fetchWeather={fetchWeather}
            loading={loadingWeatherByDate}
          />
          )
}

        </Grid>
        <Grid size={{ xs: 4 }}>
          {isLoading ?
            (
              <WeatherForLastDaysSkeleton />
            )
            :
            (
              <WeatherForLastDays
                fetchWeather={fetchWeather}
                WeatherByDate={fetchWeatherByDate}
                currentLocation={currentLocation}
              />
            )
          }
        </Grid>
      </Grid>
    </Grid>
  )
}

export default App;