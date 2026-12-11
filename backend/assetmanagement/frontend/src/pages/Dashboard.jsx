import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import StatusBadge from "../components/StatusBadge";
import { formatDate, getInitials } from "../utils/uiHelpers";
import {
    FaUsers,
    FaFolderOpen,
    FaLaptop,
    FaExchangeAlt,
    FaPlus,
    FaArrowRight,
    FaCheckCircle
} from "react-icons/fa";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid
} from "recharts";

const STATUS_COLORS = ["#10b981", "#3b82f6", "#f59e0b"];

const CHART_TOOLTIP_STYLE = {
    backgroundColor: "#0f172a",
    border: "1px solid rgba(148, 163, 184, 0.25)",
    borderRadius: "10px",
    color: "#f1f5f9",
    fontSize: "0.85rem"
};

function Dashboard() {
    const [employees, setEmployees] = useState([]);
    const [categories, setCategories] = useState([]);
    const [assets, setAssets] = useState([]);
    const [allocations, setAllocations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            api.get("/employees"),
            api.get("/categories"),
            api.get("/assets"),
            api.get("/allocations")
        ])
            .then(([empRes, catRes, assetRes, allocRes]) => {
                setEmployees(empRes.data || []);
                setCategories(catRes.data || []);
                setAssets(assetRes.data || []);
                setAllocations(allocRes.data || []);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Failed to load dashboard data:", error);
                setLoading(false);
            });
    }, []);

    const activeEmployees = employees.filter(
        (e) => (e.status || "").toUpperCase() === "ACTIVE"
    ).length;

    const availableAssets = assets.filter(
        (a) => (a.status || "").toUpperCase() === "AVAILABLE"
    ).length;

    const assignedAssets = assets.filter((a) => {
        const st = (a.status || "").toUpperCase();
        return st === "ASSIGNED" || st === "ALLOCATED";
    }).length;

    const maintenanceAssets = assets.filter(
        (a) => (a.status || "").toUpperCase() === "MAINTENANCE"
    ).length;

    const activeAllocations = allocations.filter(
        (al) => (al.status || "").toUpperCase() !== "RETURNED"
    ).length;

    const utilizationRate =
        assets.length > 0 ? Math.round((assignedAssets / assets.length) * 100) : 0;

    const pieData = [
        { name: "Available", value: availableAssets },
        { name: "Assigned", value: assignedAssets },
        { name: "Maintenance", value: maintenanceAssets }
    ];

    const categoryChartData = categories.map((cat) => ({
        name: cat.name,
        count: assets.filter((a) => a.category?.id === cat.id).length
    }));

    const recentAllocations = allocations.slice(0, 6);

    if (loading) {
        return (
            <div className="d-flex flex-column align-items-center justify-content-center py-5">
                <div className="spinner-border text-primary" role="status" />
                <p className="mt-3 mb-0" style={{ color: "var(--ams-muted)" }}>
                    Loading workspace analytics...
                </p>
            </div>
        );
    }

    const kpiCards = [
        {
            title: "Total Assets",
            value: assets.length,
            sub: `${availableAssets} available · ${maintenanceAssets} maintenance`,
            icon: FaLaptop,
            accent: "#3b82f6",
            bg: "rgba(59, 130, 246, 0.16)",
            to: "/assets"
        },
        {
            title: "Active Employees",
            value: activeEmployees,
            sub: `${employees.length} total staff members`,
            icon: FaUsers,
            accent: "#10b981",
            bg: "rgba(16, 185, 129, 0.16)",
            to: "/employees"
        },
        {
            title: "Active Allocations",
            value: activeAllocations,
            sub: `${utilizationRate}% fleet utilization · ${allocations.length} total`,
            icon: FaExchangeAlt,
            accent: "#8b5cf6",
            bg: "rgba(139, 92, 246, 0.16)",
            to: "/allocations"
        },
        {
            title: "Asset Categories",
            value: categories.length,
            sub: "Hardware & equipment groups",
            icon: FaFolderOpen,
            accent: "#f59e0b",
            bg: "rgba(245, 158, 11, 0.16)",
            to: "/categories"
        }
    ];

    return (
        <div className="d-flex flex-column gap-4">
            {/* Hero Banner */}
            <div className="ams-hero d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div>
                    <span className="ams-badge ams-badge-primary mb-2">
                        <FaCheckCircle size={11} /> Centralized Inventory Control
                    </span>
                    <h3 className="fw-bold text-white mb-1">
                        Enterprise Asset Management System
                    </h3>
                    <p className="mb-0" style={{ color: "#cbd5e1", maxWidth: "660px", fontSize: "0.93rem" }}>
                        Monitor hardware lifecycle, assign equipment to active employees, and track returns in real time.
                    </p>
                </div>

                <div className="d-flex flex-wrap gap-2">
                    <Link to="/assets" className="btn-ams-ghost text-decoration-none">
                        <FaPlus size={12} /> Add Asset
                    </Link>
                    <Link to="/employees" className="btn-ams-ghost text-decoration-none">
                        <FaPlus size={12} /> Add Employee
                    </Link>
                    <Link to="/allocations" className="btn-ams-primary text-decoration-none">
                        <FaExchangeAlt size={12} /> Assign Asset
                    </Link>
                </div>
            </div>

            {/* KPI Grid */}
            <div className="row g-3">
                {kpiCards.map(({ title, value, sub, icon: Icon, accent, bg, to }) => (
                    <div key={title} className="col-sm-6 col-xl-3">
                        <Link to={to} className="text-decoration-none">
                            <div className="ams-kpi">
                                <div className="d-flex align-items-start justify-content-between mb-3">
                                    <div>
                                        <div style={{ fontSize: "0.82rem", color: "var(--ams-muted)", fontWeight: 600 }}>
                                            {title}
                                        </div>
                                        <div className="fw-bold text-white mt-1" style={{ fontSize: "2rem", lineHeight: 1.1 }}>
                                            {value}
                                        </div>
                                    </div>
                                    <div
                                        className="ams-kpi-icon"
                                        style={{ background: bg, color: accent }}
                                    >
                                        <Icon />
                                    </div>
                                </div>
                                <div style={{ fontSize: "0.79rem", color: "var(--ams-muted)" }}>
                                    {sub}
                                </div>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>

            {/* Analytics Row */}
            <div className="row g-4">
                <div className="col-lg-5">
                    <div className="ams-card h-100">
                        <div className="ams-card-header">
                            <div>
                                <h6 className="mb-0 fw-bold text-white">Asset Status Distribution</h6>
                                <small style={{ color: "var(--ams-muted)" }}>
                                    Current availability across {assets.length} registered assets
                                </small>
                            </div>
                        </div>
                        <div className="ams-card-body">
                            {assets.length > 0 ? (
                                <>
                                    <ResponsiveContainer width="100%" height={240}>
                                        <PieChart>
                                            <Pie
                                                data={pieData}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={62}
                                                outerRadius={92}
                                                paddingAngle={4}
                                                dataKey="value"
                                            >
                                                {pieData.map((_, index) => (
                                                    <Cell
                                                        key={index}
                                                        fill={STATUS_COLORS[index]}
                                                        stroke="transparent"
                                                    />
                                                ))}
                                            </Pie>
                                            <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                                        </PieChart>
                                    </ResponsiveContainer>

                                    <div className="d-flex justify-content-center flex-wrap gap-3 mt-2">
                                        {pieData.map((item, idx) => (
                                            <div
                                                key={item.name}
                                                className="d-flex align-items-center gap-2 px-3 py-1 rounded-pill"
                                                style={{
                                                    background: "rgba(255,255,255,0.03)",
                                                    border: "1px solid var(--ams-border)",
                                                    fontSize: "0.8rem"
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        width: 9,
                                                        height: 9,
                                                        borderRadius: "50%",
                                                        background: STATUS_COLORS[idx]
                                                    }}
                                                />
                                                <span style={{ color: "var(--ams-muted)" }}>{item.name}:</span>
                                                <strong className="text-white">{item.value}</strong>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <div className="text-center py-5" style={{ color: "var(--ams-muted)" }}>
                                    Add assets to view status distribution.
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="col-lg-7">
                    <div className="ams-card h-100">
                        <div className="ams-card-header">
                            <div>
                                <h6 className="mb-0 fw-bold text-white">Inventory by Category</h6>
                                <small style={{ color: "var(--ams-muted)" }}>
                                    Asset breakdown across {categories.length} configured categories
                                </small>
                            </div>
                        </div>
                        <div className="ams-card-body">
                            {categoryChartData.length > 0 ? (
                                <ResponsiveContainer width="100%" height={280}>
                                    <BarChart data={categoryChartData} margin={{ top: 10, right: 16, left: -16, bottom: 5 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                                        <YAxis allowDecimals={false} stroke="#94a3b8" fontSize={12} />
                                        <Tooltip contentStyle={CHART_TOOLTIP_STYLE} cursor={{ fill: "rgba(59,130,246,0.08)" }} />
                                        <Bar dataKey="count" name="Assets" fill="#6366f1" radius={[8, 8, 0, 0]} maxBarSize={52} />
                                    </BarChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="text-center py-5" style={{ color: "var(--ams-muted)" }}>
                                    Create asset categories to view breakdown.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Allocations */}
            <div className="ams-card">
                <div className="ams-card-header">
                    <div>
                        <h6 className="mb-0 fw-bold text-white">Recent Asset Allocations</h6>
                        <small style={{ color: "var(--ams-muted)" }}>
                            Latest assignment and return activity
                        </small>
                    </div>
                    <Link to="/allocations" className="btn-ams-ghost text-decoration-none">
                        View All <FaArrowRight size={11} />
                    </Link>
                </div>

                <div className="ams-table-wrap">
                    <table className="ams-table">
                        <thead>
                            <tr>
                                <th>Employee</th>
                                <th>Asset</th>
                                <th>Asset Tag</th>
                                <th>Assigned Date</th>
                                <th>Return Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentAllocations.length > 0 ? (
                                recentAllocations.map((allocation) => (
                                    <tr key={allocation.id}>
                                        <td>
                                            <div className="d-flex align-items-center gap-2">
                                                <div className="ams-avatar">
                                                    {getInitials(allocation.employee?.fullName)}
                                                </div>
                                                <div>
                                                    <div className="fw-semibold text-white">
                                                        {allocation.employee?.fullName || "N/A"}
                                                    </div>
                                                    <div style={{ fontSize: "0.76rem", color: "var(--ams-muted)" }}>
                                                        {allocation.employee?.department || "—"}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="fw-medium">
                                            {allocation.asset?.assetName || "N/A"}
                                        </td>
                                        <td>
                                            <span className="ams-tag">
                                                {allocation.asset?.assetTag || "—"}
                                            </span>
                                        </td>
                                        <td style={{ color: "var(--ams-muted)" }}>
                                            {formatDate(allocation.assignedDate)}
                                        </td>
                                        <td style={{ color: "var(--ams-muted)" }}>
                                            {formatDate(allocation.returnDate)}
                                        </td>
                                        <td>
                                            <StatusBadge status={allocation.status} />
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="text-center py-4" style={{ color: "var(--ams-muted)" }}>
                                        No allocations recorded yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
