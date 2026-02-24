import { Waves, Wind } from "lucide-react";
import React, { useState } from "react";
import type { WeatherCardInterface } from "../typescript/interface/weather";

const WeatherCard: React.FC<WeatherCardInterface> = ({ weatherData }) => {
  const [toggle, setToggle] = useState<boolean>(true);

  const celcius = weatherData.main.temp - 273;
  const temperature = toggle
    ? `${celcius.toFixed(2)}°C`
    : `${((celcius * 9) / 5 + 32).toFixed(2)}°F`;
  return (
    <>
      <div>
        <div className="ml-[90px]">
          <button
            className="shadow-purple-800 px-4 py-2 bg-purple-500 text-white rounded-xl mt-6 shadow-md"
            onClick={() => setToggle(!toggle)}
          >
            {toggle ? "switch to °F" : "switch to ℃"}
          </button>

          <h1 className="font-bold text-4xl mt-4">{temperature}</h1>

          <img
            className="w-[150px] text-white"
            src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
            alt="weather icon"
          />

          <p className=" font-bold text-[20px] ml-6 ">
            {weatherData?.weather[0].main}
          </p>
          <h1 className="text-[30px] font-bold ml-1">{weatherData.name}</h1>
        </div>

        <div className="flex gap-12  mt-12">
          <h1 className="font-bold text-[20px] flex items-center justify-center gap-3">
            <Waves className="size-12" />
            {weatherData?.main.humidity}%<br /> Humidity
          </h1>
          <h1 className="font-bold text-[20px] flex items-center justify-center gap-3 ">
            <Wind className="size-12" />
            {weatherData?.wind.speed}
            <br /> km/h
          </h1>
        </div>
      </div>
    </>
  );
};

export default WeatherCard;
