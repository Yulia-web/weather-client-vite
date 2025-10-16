import { Box } from "@mui/material";

function WeatherSkeleton() {
    return (
        <Box sx={{
            height: '100%',
            maxHeight: '235px',
            borderRadius: '18px',
            background: "rgba(255, 255, 255, 0.4)",
        }}></Box>
    );
}

export default WeatherSkeleton;