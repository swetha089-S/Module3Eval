import { useNavigate } from "react-router-dom";
import { getRestaurants, saveRestaurants } from "../utils/localStorage";
import "../styles/card.css";

export default function RestaurantCard({ data, isAdmin, refresh }) {
  const navigate = useNavigate();

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this restaurant?"
    );
    if (!confirmDelete) return;

    const restaurants = getRestaurants();
    const updated = restaurants.filter(
      (r) => r.restaurantID !== data.restaurantID
    );

    saveRestaurants(updated);
    alert("Restaurant deleted successfully");
    refresh && refresh();
  };

  const handleUpdate = () => {
    navigate(`/admin/restaurants/update/${data.restaurantID}`);
  };

  return (
    <div className="card">
      <img src={data.image} alt={data.restaurantName} />

      <h3>{data.restaurantName}</h3>
      <p><b>Address:</b> {data.address}</p>
      <p><b>Type:</b> {data.type}</p>
      <p>
        <b>Parking:</b> {data.parkingLot ? "Available" : "Not Available"}
      </p>

      {isAdmin && (
        <div className="card-actions">
          <button onClick={handleUpdate}>Update</button>
          <button onClick={handleDelete}>Delete</button>
        </div>
      )}
    </div>
  );
}
