export function getRestaurants() {
    const data = localStorage.getItem("restaurants");
    
    return data ? JSON.parse(data) : [];

}

export function saveRestaurants(restaurants) {
    localStorage.setItem("restaurants",JSON.stringify(restaurants));
}