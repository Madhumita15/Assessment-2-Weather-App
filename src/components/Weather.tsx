import axios from "axios";
import { useState, type ChangeEvent } from "react";
import type { WeatherApi } from "../typescript/interface/weather";
import Input from "./Input";
import WeatherCard from "./WeatherCard";
import Loading from "./Loading";
import Error from "./Error";

const Weather = () => {
  const [weatherData, setWeatherData] = useState<WeatherApi | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [city, setCity] = useState<string>("");

  const fetchData = async () => {
    if (!city.trim()) return;
    setLoading(true);
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=a8ba701dc776c2e1f8c3c37f63bafc8e`,
      );

      console.log(response);
      setWeatherData(response?.data);
    } catch (error: unknown) {
      console.log((error as Error)?.message);
      setError("City not exist!!, Try again");
    } finally {
      setLoading(false);
    }
  };

  const handleCity = (e: ChangeEvent<HTMLInputElement>) => {
    setCity(e.target.value);
    setWeatherData(null);
    setError("");
  };

  const handleSubmit = () => {
    fetchData();
    setCity("");
  };

  return (
    <>
      <div className="flex ml-[20px] flex-col justify-center items-center  mt-10 shadow-md w-[350px] p-7 lg:ml-[600px] lg:w-[400px] rounded-md bg-gradient-to-br from-pink-700 via-purple-600 to-fuchsia-700">
        <Input
          city={city}
          handleCity={handleCity}
          handleSubmit={handleSubmit}
        />
        {error && <Error error={error} />}
        {loading && <Loading />}
        <div className="flex flex-col items-center justify-center text-white ">
          {weatherData && <WeatherCard weatherData={weatherData} />}
        </div>
      </div>
    </>
  );
};

export default Weather;
