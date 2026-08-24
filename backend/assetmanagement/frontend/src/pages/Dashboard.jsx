import { useEffect, useState } from "react";
import api from "../services/api";
import {
    FaUsers,
    FaFolder,
    FaLaptop,
    FaClipboardList
} from "react-icons/fa";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer
} from "recharts";

function Dashboard() {

    const [employees, setEmployees] = useState(0);
    const [categories, setCategories] = useState(0);
    const [assets, setAssets] = useState(0);
    const [allocations, setAllocations] = useState(0);

    const [availableAssets, setAvailableAssets] = useState(0);
    const [allocatedAssets, setAllocatedAssets] = useState(0);
    const [maintenanceAssets, setMaintenanceAssets] = useState(0);

    const [recentAllocations, setRecentAllocations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        Promise.all([
            api.get("/employees"),
            api.get("/categories"),
            api.get("/assets"),
            api.get("/allocations")
        ])
            .then(([employeeRes, categoryRes, assetRes, allocationRes]) => {

                setEmployees(employeeRes.data.length);
                setCategories(categoryRes.data.length);
                setAssets(assetRes.data.length);
                setAllocations(allocationRes.data.length);

                setAvailableAssets(
                    assetRes.data.filter(
                        asset => asset.status === "AVAILABLE"
                    ).length
                );

                setAllocatedAssets(
                    assetRes.data.filter(
                        asset => asset.status === "ALLOCATED"
                    ).length
                );

                setMaintenanceAssets(
                    assetRes.data.filter(
                        asset => asset.status === "MAINTENANCE"
                    ).length
                );

                setRecentAllocations(
                    allocationRes.data.slice(0, 5)
                );

                setLoading(false);
            })
            .catch((error) => {
                console.error(error);
                setLoading(false);
            });

    }, []);

    const pieData = [
        {
            name: "Available",
            value: availableAssets
        },
        {
            name: "Allocated",
            value: allocatedAssets
        },
        {
            name: "Maintenance",
            value: maintenanceAssets
        }
    ];

    const COLORS = [
        "#10b981",
        "#3b82f6",
        "#f59e0b"
    ];

    if (loading) {
        return (
            <div className="text-center p-5">
                <div
                    className="spinner-border text-primary"
                    role="status"
                ></div>

                <h5 className="mt-3 text-white">
                    Loading Dashboard...
                </h5>
            </div>
        );
    }

    return (
        <div className="container-fluid">

            <h2 className="fw-bold text-white mb-1">
                 Asset Management Dashboard
            </h2>

            <p className="text-secondary mb-4">
                Track, Allocate, Monitor and Manage Organizational Assets Efficiently
            </p>

            <div className="card shadow-lg border-0 mb-4 welcome-card">
                <div className="card-body p-4">

                    <h2 className="fw-bold">
                        Welcome to Asset Management System 
                    </h2>

                    <p className="mt-3">
                        Efficiently manage employees, assets,
                        categories, allocations and returns
                        from a centralized platform.
                    </p>

                    <p className="mb-0">
                        Improve accountability, visibility,
                        and resource management across your organization.
                    </p>

                </div>
            </div>

            <div className="row g-4">

                <div className="col-md-6 col-lg-3">
                    <div
                        className="card shadow-lg dashboard-card"
                        style={{
                            background:
                                "linear-gradient(135deg,#3b82f6,#2563eb)"
                        }}
                    >
                        <div className="card-body text-center text-white">

                            <FaUsers size={50} />

                            <h5 className="mt-3">
                                Employees
                            </h5>

                            <h1 className="display-4 fw-bold">
                                {employees}
                            </h1>

                        </div>
                    </div>
                </div>

                <div className="col-md-6 col-lg-3">
                    <div
                        className="card shadow-lg dashboard-card"
                        style={{
                            background:
                                "linear-gradient(135deg,#10b981,#059669)"
                        }}
                    >
                        <div className="card-body text-center text-white">

                            <FaFolder size={50} />

                            <h5 className="mt-3">
                                Categories
                            </h5>

                            <h1 className="display-4 fw-bold">
                                {categories}
                            </h1>

                        </div>
                    </div>
                </div>

                <div className="col-md-6 col-lg-3">
                    <div
                        className="card shadow-lg dashboard-card"
                        style={{
                            background:
                                "linear-gradient(135deg,#f59e0b,#ea580c)"
                        }}
                    >
                        <div className="card-body text-center text-white">

                            <FaLaptop size={50} />

                            <h5 className="mt-3">
                                Assets
                            </h5>

                            <h1 className="display-4 fw-bold">
                                {assets}
                            </h1>

                        </div>
                    </div>
                </div>

                <div className="col-md-6 col-lg-3">
                    <div
                        className="card shadow-lg dashboard-card"
                        style={{
                            background:
                                "linear-gradient(135deg,#8b5cf6,#7c3aed)"
                        }}
                    >
                        <div className="card-body text-center text-white">

                            <FaClipboardList size={50} />

                            <h5 className="mt-3">
                                Allocations
                            </h5>

                            <h1 className="display-4 fw-bold">
                                {allocations}
                            </h1>

                        </div>
                    </div>
                </div>

            </div>

            <div className="row mt-5">

                <div className="col-lg-6 mb-4">

                    <div className="card shadow-lg border-0 h-100">

                        <div className="card-body">

                            <h4 className="mb-4">
                                 Asset Status Distribution
                            </h4>

                            <ResponsiveContainer
                                width="100%"
                                height={300}
                            >
                                <PieChart>

                                    <Pie
                                        data={pieData}
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={100}
                                        dataKey="value"
                                        label
                                    >
                                        {pieData.map(
                                            (entry, index) => (
                                                <Cell
                                                    key={index}
                                                    fill={COLORS[index]}
                                                />
                                            )
                                        )}
                                    </Pie>

                                    <Tooltip />

                                </PieChart>
                            </ResponsiveContainer>

                        </div>

                    </div>

                </div>

                <div className="col-lg-6 mb-4">

                    <div className="card shadow-lg border-0 h-100">

                        <div className="card-body">

                            <h4 className="mb-4">
                                 Recent Allocations
                            </h4>

                            <table className="table table-dark table-hover">

                                <thead>
                                    <tr>
                                        <th>Employee</th>
                                        <th>Asset</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {recentAllocations.length > 0 ? (

                                        recentAllocations.map(
                                            allocation => (

                                                <tr
                                                    key={allocation.id}
                                                >
                                                    <td>
                                                        {
                                                            allocation.employee?.fullName
                                                        }
                                                    </td>

                                                    <td>
                                                        {
                                                            allocation.asset?.assetName
                                                        }
                                                    </td>

                                                    <td>
                                                        <span className="badge bg-primary">
                                                            {
                                                                allocation.status
                                                            }
                                                        </span>
                                                    </td>

                                                </tr>

                                            )
                                        )

                                    ) : (

                                        <tr>
                                            <td
                                                colSpan="3"
                                                className="text-center"
                                            >
                                                No Allocations Found
                                            </td>
                                        </tr>

                                    )}

                                </tbody>

                            </table>

                        </div>

                    </div>

                </div>

            </div>

            <div className="card shadow-lg border-0 mt-3">

                <div className="card-body">

                    <h4 className="mb-4">
                        ✨ System Features
                    </h4>

                    <div className="row">

                        <div className="col-md-6">
                            <ul>
                                <li>Employee Management</li>
                                <li>Asset Tracking</li>
                                <li>Asset Allocation</li>
                                <li>Asset Return Management</li>
                            </ul>
                        </div>

                        <div className="col-md-6">
                            <ul>
                                <li>Category Management</li>
                                <li>Dashboard Analytics</li>
                                <li>Asset Status Monitoring</li>
                                <li>Centralized Asset Control</li>
                            </ul>
                        </div>

                    </div>

                </div>

            </div>

            <div
                className="text-center mt-4 mb-3"
                style={{
                    color: "#94a3b8"
                }}
            >
                Asset Management System © 2026
            </div>

        </div>
    );
}

export default Dashboard;