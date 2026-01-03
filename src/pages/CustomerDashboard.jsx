import { useState } from "react";
import { getRestaurants } from "../utils/localStorage";
import DashboardLayout from "../components/DashboardLayout";

export default function CustomerDashboard() {
    const [restaurants] = useState(()=> getRestaurants());

    
    return(
        <DashboardLayout
         isAdmin={false}
         restaurants={restaurants}
         />

    );
}