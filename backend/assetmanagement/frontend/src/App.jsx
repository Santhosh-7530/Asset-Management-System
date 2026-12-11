import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Categories from "./pages/Categories";
import Assets from "./pages/Assets";
import Allocations from "./pages/Allocations";

function App() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <BrowserRouter>
            <div className="ams-shell">
                <Sidebar
                    isOpen={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />

                <div className="ams-main">
                    <Navbar onMenuClick={() => setSidebarOpen(true)} />

                    <main className="ams-content">
                        <Routes>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/employees" element={<Employees />} />
                            <Route path="/categories" element={<Categories />} />
                            <Route path="/assets" element={<Assets />} />
                            <Route path="/allocations" element={<Allocations />} />
                        </Routes>
                    </main>
                </div>
            </div>
        </BrowserRouter>
    );
}

export default App;
