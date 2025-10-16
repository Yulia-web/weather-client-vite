import { useState, useEffect } from "react";
import type { WeatherLocation } from "../types/weather";

export default function useLocation() {
    const [location, setLocation] = useState<WeatherLocation[] | null>(null);
    const [loading, setLoading] = useState(true);
    const [currentLocation, setCurrentLocation] = useState(2);

    const fetchLocation = () => {
        fetch(`https://localhost:7055/api/WeatherQueryService/GetLocation`)
            .then((res) => res.json())
            .then((data) => {
                setLocation(data);
                setCurrentLocation(data[0].id);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching weather:", err);
                setLoading(false);
            });
    }

    const setCurrentLocationFromSelect = (data: number) => {
        setCurrentLocation(data);
    };

    useEffect(() => {
        fetchLocation();
    }, []);

    return { location, loadingLocation: loading, fetchLocation, setCurrentLocationFromSelect, currentLocation };
}