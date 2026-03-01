import { BrowserRouter as Router, Routes, Route } from "react-router";
import Landing from "@/react-app/pages/Landing";
import CustomerDashboard from "@/react-app/pages/CustomerDashboard";
import BrandDashboard from "@/react-app/pages/BrandDashboard";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/customer" element={<CustomerDashboard />} />
        <Route path="/brand" element={<BrandDashboard />} />
      </Routes>
    </Router>
  );
}
