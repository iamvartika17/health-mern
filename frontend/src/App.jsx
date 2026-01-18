import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import CampList from "./pages/CampList";
import CampDetails from "./pages/CampDetails";
import NearbyCamps from "./pages/NearbyCamps";

import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import Logout from "./pages/auth/Logout";

import NewCamp from "./pages/NewCamp";
import EditCamp from "./pages/EditCamp";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/camps" element={<CampList />} />
        <Route path="/camps/:id" element={<CampDetails />} />
        <Route path="/nearby" element={<NearbyCamps />} />

        <Route
          path="/camps/new"
          element={
            <ProtectedRoute>
              <NewCamp />
            </ProtectedRoute>
          }
        />

        <Route
          path="/camps/:id/edit"
          element={
            <ProtectedRoute>
              <EditCamp />
            </ProtectedRoute>
          }
        />

        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
      </Routes>
    </Layout>
  );
}
