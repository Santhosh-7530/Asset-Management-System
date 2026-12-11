import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaPlus, FaCalendarAlt } from "react-icons/fa";
import api from "../services/api";

const ROUTE_META = {
    "/": {
        title: "Executive Overview",
        subtitle: "Real-time inventory utilization, allocations, and workforce insights"
    },
    "/dashboard": {
        title: "Executive Overview",
        subtitle: "Real-time inventory utilization, allocations, and workforce insights"
    },
    "/assets": {
        title: "Asset Inventory",
        subtitle: "Track hardware tags, serial numbers, categories, and lifecycle status"
    },
    "/employees": {
        title: "Employee Directory",
        subtitle: "Manage staff profiles, departments, and onboarding status"
    },
    "/allocations": {
        title: "Asset Allocations",
        subtitle: "Assign available hardware to active employees and process returns"
    },
    "/categories": {
        title: "Asset Categories",
        subtitle: "Organize hardware and equipment classifications"
    }
};

function Navbar({ onMenuClick }) {
    const { pathname } = useLocation();
    const [apiOnline, setApiOnline] = useState(true);

    const meta = ROUTE_META[pathname] || ROUTE_META["/"];

    const today = new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

    useEffect(() => {
        let active = true;
        api.get("/dashboard")
            .then(() => {
                if (active) setApiOnline(true);
            })
            .catch(() => {
                if (active) setApiOnline(false);
            });
        return () => {
            active = false;
        };
    }, [pathname]);

    return (
        <header className="ams-topbar">
            <div className="d-flex align-items-center justify-content-between gap-3 flex-wrap">
                <div className="d-flex align-items-center gap-3">
                    <button
                        type="button"
                        className="btn-ams-ghost d-lg-none"
                        onClick={onMenuClick}
                        aria-label="Open navigation menu"
                    >
                        <FaBars />
                    </button>

                    <div>
                        <h5 className="mb-0 fw-bold text-white">{meta.title}</h5>
                        <div style={{ fontSize: "0.8rem", color: "var(--ams-muted)" }}>
                            {meta.subtitle}
                        </div>
                    </div>
                </div>

                <div className="d-flex align-items-center gap-2 gap-md-3">
                    <span className={`ams-status-pill ${apiOnline ? "" : "offline"}`}>
                        <span className="ams-dot" />
                        {apiOnline ? "API Online" : "API Offline"}
                    </span>

                    <span
                        className="d-none d-md-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill"
                        style={{
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid var(--ams-border)",
                            fontSize: "0.8rem",
                            color: "var(--ams-muted)"
                        }}
                    >
                        <FaCalendarAlt size={12} />
                        {today}
                    </span>

                    <Link to="/allocations" className="btn-ams-primary text-decoration-none">
                        <FaPlus size={12} />
                        <span className="d-none d-sm-inline">Quick Assign</span>
                    </Link>
                </div>
            </div>
        </header>
    );
}

export default Navbar;
