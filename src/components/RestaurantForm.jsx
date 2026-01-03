import { useState } from "react";
import { getRestaurants, saveRestaurants } from "../utils/localStorage";
import "../styles/form.css";

export default function RestaurantForm({ refresh }) {
  const [restaurantName, setRestaurantName] = useState("");
  const [address, setAddress] = useState("");
  const [type, setType] = useState("Rajasthani");
  const [parkingLot, setParkingLot] = useState(false);

  const handleAdd = () => {
    // Validation
    if (!restaurantName || !address) {
      alert("Please fill all fields");
      return;
    }

    const restaurants = getRestaurants();

    const newRestaurant = {
      restaurantID: Date.now(),
      restaurantName,
      address,
      type,
      parkingLot,
      image:
        "https://coding-platform.s3.amazonaws.com/dev/lms/tickets/52d4f6e-46f",
    };

    saveRestaurants([...restaurants, newRestaurant]);
    alert("Restaurant added successfully");

    // Reset form
    setRestaurantName("");
    setAddress("");
    setType("Rajasthani");
    setParkingLot(false);

    // Refresh dashboard
    refresh();
  };

  return (
    <div className="form-box">
      <h3>Add Restaurant</h3>

      <input
        type="text"
        placeholder="Restaurant Name"
        value={restaurantName}
        onChange={(e) => setRestaurantName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option>Rajasthani</option>
        <option>Gujarati</option>
        <option>Mughlai</option>
        <option>Jain</option>
        <option>Thai</option>
        <option>North Indian</option>
        <option>South Indian</option>
      </select>

      <label style={{ display: "block", margin: "8px 0" }}>
        <input
          type="checkbox"
          checked={parkingLot}
          onChange={(e) => setParkingLot(e.target.checked)}
        />{" "}
        Parking Available
      </label>

      <button onClick={handleAdd}>Add Restaurant</button>
    </div>
  );
}
