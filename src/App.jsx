import {BrowserRouter , Routes, Route} from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import CustomerDashboard from "./pages/CustomerDashboard";
import UpdateRestaurant from "./pages/UpdateRestaurant";
import ProtectedRoute from "./auth/ProtectedRoute";
import { AuthProvider } from "./auth/AuthContext";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Login */}
          <Route path="/" element={<Login / >} />

          {/* Admin Dashboard */}
          <Route path="/admin/dashboard" element={<ProtectedRoute role="admin"><AdminDashboard/></ProtectedRoute>} />

          {/* Update Restaurant- Admin only*/}
          <Route path="/admin/restuarants/update/:id" element={<ProtectedRoute role="admin"><UpdateRestaurant/></ProtectedRoute>} />

          {/*Customer Dashboard */}
          <Route path ="/customers/dashboard" element={<ProtectedRoute role="customer"><CustomerDashboard/></ProtectedRoute>} />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}