import Lottie from "lottie-react";
import loadingData from "../assets/animation/lottie/Loading animation.json";

const Loading = () => {
  return (
    <>
      <div>
        <Lottie animationData={loadingData} loop={true} />
      </div>
    </>
  );
};

export default Loading;
