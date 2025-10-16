import { Box } from "@mui/material"

function WeatherForLastDaysSkeleton() {
    return (
        <Box
            sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
            }}
        >
            {Array.from({ length: 6 }).map((_, index) => (
                <Box
                    className="weather-item weather-item-for-last-days"
                    key={index}
                    sx={{
                        height: "100px",
                        width: "calc(50% - 30px)",
                        backdropFilter: "blur(10px)",
                        backgroundColor: "rgba(255, 255, 255, 0.3)",

                        "&:hover": {
                            backgroundColor: "rgba(255, 255, 255, 0.5)",
                        },
                    }}
                >
                </Box>
            ))}
        </Box>
    )
}

export default WeatherForLastDaysSkeleton