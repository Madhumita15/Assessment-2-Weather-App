import Lottie from "lottie-react";
import errorAnimation from "../assets/animation/lottie/erroranimation.json";
import type { ErrorInterface } from "../typescript/interface/weather";

const Error:React.FC<ErrorInterface> = ({error}) => {
  return (
    <>
    <div className="w-[200px] h-[200px] flex flex-col justify-center items-center mt-10">
             <p className="text-white">{error}</p>
            <Lottie animationData={errorAnimation} loop={true} />
           
          </div>
    </>
  )
}

export default Error