import type { WeatherLocation } from "../types/weather";

function ListOfLocation({ location, loadingLocation, yourFunction }: { location: WeatherLocation[] | null , loadingLocation: boolean,  yourFunction: (data: number) => void }) {

    const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        yourFunction(parseInt(event.target.value));
    }; 

    if (loadingLocation) return <p>Завантаження...</p>;

    return (
        <div>
            <select className="location-select" defaultValue={"Lutsk"} onChange={handleChange}>
                {location?.map((item) => (
                    <option key={item.id} value={item.id} id={item.id.toString()}>
                        {item.address}
                    </option>
               ))}
            </select>
        </div>
    )
}

export default ListOfLocation;