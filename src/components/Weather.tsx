import { Box, Typography } from "@mui/material";
import type { WeatherData } from "../types/weather";
import WeatherIcon from "./WeatherIcons";

function WeatherDto({ weather, loading }: { weather: WeatherData | null, loading: boolean }) {

    // const currentDate = (data: string) => {
    //     const userLocale = navigator.language;
    //     return new Date(data).toLocaleDateString(userLocale).replace(/\./g, ".");
    // }

    if (loading) return <p>Завантаження...</p>;

    return (
        <Box
            sx={{
                height: '100%',
                maxHeight: '170px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                alignItems: 'center',
                p: 3,
                borderRadius: '18px',
                background: "rgba(255, 255, 255, 0.4)",
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            <Box
                sx={{
                    position: 'relative',
                    margin: '0 auto',
                    textAlign: 'center',
                }}
            >
                <Box sx={{ mb: 2 }}>
                    {weather?.icon && (
                        <WeatherIcon condition={weather.icon} width={85} height={85} />
                    )}
                </Box>
                <Box
                    sx={{
                        position: 'absolute',
                        top: '-20px',
                        right: '-20px',
                        background: 'linear-gradient(145deg, #ffafcc, #ffc8dd)',
                        borderRadius: '50%',
                        width: 46,
                        height: 46,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#3a0ca3',
                        fontWeight: 'bold',
                        boxShadow: '0 0 12px rgba(255, 182, 193, 0.6)',
                    }}
                >
                    {weather?.temperature + '°'}
                </Box>

                <Typography
                    variant="body2"
                    sx={{
                        textAlign: 'center',
                        width: '100%',
                    }}
                >
                    Відчувається як {weather?.feelsLikeTemperature + '°C'}
                </Typography>
            </Box>

            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: 1,
                    pl: 6,
                    borderLeft: '2px solid rgba(255, 255, 255, 0.5)'
                }}
            >
                <Typography variant="body2">{weather?.condition}</Typography>
                <Typography variant="body2">Вологість: {weather?.humidity + "%"}</Typography>
                <Typography variant="body2">Осади: {weather?.precipitationProbability + "%"}</Typography>
                <Typography variant="body2">Вітер: {weather?.windSpeed + " km/h"}</Typography>
            </Box>
        </Box>
    );
}

export default WeatherDto;