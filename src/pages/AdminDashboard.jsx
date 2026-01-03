import { useState } from "react";
import { getRestaurants } from "../utils/localStorage";
import DashboardLayout from "../components/DashboardLayout";

export default function AdminDashboard() {
    const [restaurants,setRestaurants]=useState(()=> getRestaurants());
    const refresh= () => {
        setRestaurants(getRestaurants());
    };
    
    return (
        <DashboardLayout
          isAdmin={true}
          restaurants={restaurants}
          refresh={refresh} />
    );
}