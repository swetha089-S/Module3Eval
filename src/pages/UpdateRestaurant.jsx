import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { getRestaurants, saveRestaurants } from "../utils/localStorage";
import "../styles/form.css";

export default function UpdateRestaurant() {
  const { id } = useParams();
  const navigate = useNavigate();

  const restaurants = getRestaurants();
  const current = restaurants.find(
    (r) => r.restaurantID === Number(id)
  );

  const [restaurantName, setRestaurantName] = useState(current.restaurantName);
  const [address, setAddress] = useState(current.address);
  const [type, setType] = useState(current.type);
  const [parkingLot, setParkingLot] = useState(current.parkingLot);

  const handleUpdate = () => {
    if (!restaurantName || !address) {
      alert("Please fill all fields");
      return;
    }

    const updated = restaurants.map((r) =>
      r.restaurantID === Number(id)
        ? { ...r, restaurantName, address, type, parkingLot }
        : r
    );

    saveRestaurants(updated);
    alert("Restaurant updated successfully");
    navigate("/admin/dashboard");
  };

  return (
    <div className="form-box">
      <h3>Update Restaurant</h3>

      <input
        value={restaurantName}
        onChange={(e) => setRestaurantName(e.target.value)}
      />

      <input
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

      <label>
        <input
          type="checkbox"
          checked={parkingLot}
          onChange={(e) => setParkingLot(e.target.checked)}
        />{" "}
        Parking Available
      </label>

      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}
