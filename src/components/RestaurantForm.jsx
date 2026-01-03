import { useState } from "react";
import { getRestaurants,saveRestaurants } from "../utils/localStorage";
import "../styles/form.css";

export default function RestaurantForm ({refresh}) {
    const [restuarantName,setRestuarantName]=useState("");
    const[adress,setAddress] = useState("");
    const[type,setType] = useState("");
    const[parkingLot,setParkingLot] = useState(false);

    const handleAdd= () => {
        const (!restuarantName,||!adress){
            alert("please fill all fields ");
            return;
        }
        const restuarants=getRestaurants();

        const newRestaurant = {
            restuarantID:Date.now(),
            restuarantName,
            adress,
            type,
            parkingLot,
            image: "https://coding-platform.s3.amazonaws.com/dev/lms/tickets/7524df6e-46fa-4506-8766-eca8da47c2f1/2izhqnTaNLdenHYF.jpeg"
        };
        saveRestaurants([...restuarants.newRestaurant]);
        alert("Restaurant added successfully");

        setRestuarantName("");
        setAddress("");
        setType("Rajasthani");
        setParkingLot(false);
        refresh();

        };
        return(
            <div className="form-box">
                <h3>Add Restaurant</h3>
                
            </div>
        )

}