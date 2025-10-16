import { Box } from "@mui/material";
import Slider from "react-slick";

const settings = {
  dots: false,
  arrows: true,
  infinite: false,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 4,
};

function WeatherByDateSkeleton() {

  return (
    <Slider {...settings} className="weather-list weather-list-by-date">
       {Array.from({ length: 10 }).map((_, index) => (
        <Box
          key={index}
          className="weather-item weather-item-by-date"
          sx={{
            height: "117px",
            background: "rgba(255, 255, 255, 0.3)",
            backdropFilter: "blur(10px)",
            gap: "10px",

            "&:hover": {
              background: "rgba(255, 255, 255, 0.5)",
            },
          }}
        >
        </Box>
      ))}
    </Slider>
  );
}

export default WeatherByDateSkeleton;