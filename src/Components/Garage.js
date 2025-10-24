import Car from "./Car";
import Apple from "./Apple";

function Garage() {
  const isDoorOpen = false;
  const carInfo = { brand: "Swift", color: "blue" };
  const appleInfo = { type: "Fuji", color: "red" };

  //   const carInfo = {};

  const showCarInfo =
    carInfo.brand !== undefined && carInfo.color !== undefined;
  return (
    <div>
      <h1> Who lives in my Garage ?</h1>
      {/* <Car brand={brand} color={"blue"} /> */}
      {/* {showCarInfo ? <Car carInfo={carInfo} /> : null} */}
      {showCarInfo && <Car carInfo={carInfo} />}
      <Apple appleInfo={appleInfo} />
      {isDoorOpen ? (
        <h3>The Garage door is open</h3>
      ) : (
        <h3>The Garage door is not open</h3>
      )}
    </div>
  );
}

export default Garage;
