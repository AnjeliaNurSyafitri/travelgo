import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Destinations from "../pages/Destinations";
import DestinationDetail from "../pages/DestinationDetail";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Login from "../pages/Login";
import Dashboard from "../pages/dashboard/Dashboard";
import Profile from "../pages/dashboard/Profile";
import MyTrips from "../pages/dashboard/MyTrips";

import ProtectedRoute from "../components/ProtectedRoute";
import NotFound from "../pages/NotFound";

function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/destinations" element={<Destinations />} />

      <Route path="/destinations/:id" element={<DestinationDetail />} />

      <Route path="/about" element={<About />} />

      <Route path="/contact" element={<Contact />} />

      <Route path="/login" element={<Login />} />

      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}>

        <Route path="profile" element={<Profile />} />

        <Route path="my-trips" element={<MyTrips />} />

      </Route>

      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default AppRoutes;