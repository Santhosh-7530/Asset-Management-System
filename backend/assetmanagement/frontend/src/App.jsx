import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Categories from "./pages/Categories";
import Assets from "./pages/Assets";
import Allocations from "./pages/Allocations";

function App() {
    return (
        <BrowserRouter>
            <div className="d-flex">

                {/* Sidebar */}
                <Sidebar />

                {/* Main Content */}
                <div className="flex-grow-1">

                    {/* Navbar */}
                    <Navbar />

                    {/* Page Content */}
                    <div className="container mt-4">

                        <Routes>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/employees" element={<Employees />} />
                            <Route path="/categories" element={<Categories />} />
                            <Route path="/assets" element={<Assets />} />
                            <Route path="/allocations" element={<Allocations />} />
                        </Routes>

                    </div>

                </div>

            </div>
        </BrowserRouter>
    );
}

export default App;