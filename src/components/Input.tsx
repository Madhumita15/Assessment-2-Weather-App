import { Search } from "lucide-react";
import type { InputInterface } from "../typescript/interface/weather";

const Input: React.FC<InputInterface> = ({
  city,
  handleCity,
  handleSubmit,
}) => {
  return (
    <>
      <div className="flex items-center gap-2">
        <input
          type="text"
          placeholder="Search by city...."
          id="city"
          name="city"
          value={city}
          onChange={handleCity}
          className="p-2 rounded-full outline-none w-[250px] border-2 lg:w-[300px] hover:border-2 hover:border-purple-500"

        />
        <button
          onClick={handleSubmit}
          className="bg-white p-2 flex justify-center items-center rounded-full"
        >
          <Search className="text-purple-800" />
        </button>
      </div>
    </>
  );
};

export default Input;
