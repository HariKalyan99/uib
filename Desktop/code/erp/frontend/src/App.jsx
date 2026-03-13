import React from "react";
import { PiWashingMachineFill } from "react-icons/pi";

const App = () => {
  return (
    <main className="h-auto w-full bg-black flex justify-center items-center">
      <div className="h-screen w-32 flex flex-col justify-center">
        <div className="h-[80%] flex flex-col justify-between">
          <div className="h-32  flex justify-center items-center" id="icon">
            <div className="h-16 w-16 bg-[#F8F0D7] rounded-2xl flex justify-center items-center">
              <PiWashingMachineFill size={30} />
            </div>
          </div>
          <div className="h-full border bg-green-200" id="menu"></div>
        </div>
        <div className="h-32 border bg-red-300" id="logout"></div>
      </div>
      <div className="h-[98vh] w-full border border-white rounded-3xl bg-[#FFFFFF]"></div>
    </main>
  );
};

export default App;
