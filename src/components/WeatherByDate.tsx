import { Box } from "@mui/material";
import type { WeatherByDate as WeatherByDateType } from "../types/weather";
import WeatherIcon from "./WeatherIcons";
import Slider from "react-slick";

interface WeatherByDateProps {
  weatherByDate: WeatherByDateType[];
  fetchWeather: (date: string) => void;
  loading: boolean;
}

// Налаштування слайдера
const settings = {
  dots: false,
  arrows: true,
  infinite: false,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 4,
};

function WeatherByDate({ weatherByDate, fetchWeather, loading }: WeatherByDateProps) {
  function handleClick(date: string) {
    fetchWeather(date);
  }

  if (loading || weatherByDate.length === 0) {
    return <p>Loading...</p>;
  }

  return (
    <Slider {...settings} className="weather-list weather-list-by-date">

      {weatherByDate.map((item) => (
        <Box
          key={item.hour}
          onClick={() => handleClick(`${item.date.split("T")[0]} ${item.hour}`)}
          className="weather-item weather-item-by-date"
          sx={{
            height: loading ? "auto" : "117px",
            background: "rgba(255, 255, 255, 0.3)",
            backdropFilter: "blur(10px)",
            gap: "10px",

            "&:hover": {
              background: "rgba(255, 255, 255, 0.5)",
            },
          }}
        >
          {!loading ? (
            <>
              <Box className="hour"
                sx={{
                  width: "100%",
                  fontSize: "12px",
                }}
              >
                {item.hour}
              </Box>
              {item.icon && <WeatherIcon condition={item.icon} />}
              <Box
                sx={{
                  fontWeight: 700,
                  fontSize: "18px",
                }}
              >
                {item.temperature}°C
              </Box>
            </>
          ) : null
          }
        </Box>
      ))}
    </Slider>
  );
}

export default WeatherByDate;