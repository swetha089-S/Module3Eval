import Navbar from "./Navbar";
import  Sidebar from "./Sidebar";
import RestaurantCard from "./RestaurantCard";
import RestaurantForm from "./RestaurantForm";
import "../styles/dashboard.css";

export default function DashboardLayout({isAdmin,restaurants,refresh,

}) {
    return (
        <div className="dashboard-container">
            {isAdmin && <Sidebar/>}
        <div className="dashboard-content">
            <Navbar/>
            {isAdmin && <RestaurantForm refresh={refresh}/>}
        <div className="grid">
            {restaurants.map((r) => (
              <RestaurantCard
                key={r.restaurantID}
                data={r}
                isAdmin={isAdmin}
                refresh={refresh} />
            ))}
        </div>
        </div>
        </div>
    );
}
