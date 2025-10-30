import { useState, useEffect } from "react";

function DigitalClock() {
  const [time, setTime] = useState(new Date());
  const[count,setCount]=useState(0)

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  function Increase(){
    return(
      setCount(count+1)
    )
  }

  function Decreament(){
    return(
      setCount(count-1)
    )
  }
  function formatTime() {
    let hours = time.getHours();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; 
    const minutes = String(time.getMinutes()).padStart(2, "0");
    const seconds = String(time.getSeconds()).padStart(2, "0");
    return `${String(hours).padStart(2, "0")}:${minutes}:${seconds} ${ampm}`;
  }

  return (
    <>
    <div className="Main flex justify-center items-center h-screen bg-no-repeat bg-fixed bg-cover bg-center bg-[url(https://upload.wikimedia.org/wikipedia/en/2/27/Bliss_%28Windows_XP%29.png)]  text-white">
      <div className="clock bg-gray-800 p-8 rounded-2xl shadow-lg">
        <h1 className="text-6xl font-mono">{formatTime()}</h1>
      </div>

    </div>
          <h1>Count:{count}</h1>
          <button className="ml-40 border" onClick={Increase}>Increament</button>
          <button className=" border" onClick={Decreament}>Decreament</button>
      </>
  );
}

export default DigitalClock;
