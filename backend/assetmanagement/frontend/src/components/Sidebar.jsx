import { Link } from "react-router-dom";
import {
    FaHome,
    FaUsers,
    FaFolder,
    FaLaptop,
    FaClipboardList
} from "react-icons/fa";
function Sidebar() {
    return (
        <div
            style={{
                width: "260px",
                minHeight: "100vh",
                background: "linear-gradient(180deg, #212529, #343a40)",
                color: "white",
                padding: "20px",
                boxShadow: "2px 0px 10px rgba(0,0,0,0.3)"
            }}
        >
            <div
                style={{
                    textAlign: "center",
                    marginBottom: "30px",
                    borderBottom: "1px solid #495057",
                    paddingBottom: "15px"
                }}
            >
                <h2
                    style={{
                        fontWeight: "bold",
                        margin: 0
                    }}
                >
                    💼 AMS
                </h2>

                <small
                    style={{
                        color: "#adb5bd"
                    }}
                >
                    Asset Management System
                </small>
            </div>

            <ul
                style={{
                    listStyle: "none",
                    padding: 0
                }}
            >
                <li style={{ marginBottom: "15px" }}>
                    <Link
                        to="/"
                        style={{
                            color: "white",
                            textDecoration: "none",
                            fontSize: "17px",
                            display: "block",
                            padding: "10px",
                            borderRadius: "8px"
                        }}
                    >
                        🏠 Dashboard
                    </Link>
                </li>

                <li style={{ marginBottom: "15px" }}>
                    <Link
                        to="/employees"
                        style={{
                            color: "white",
                            textDecoration: "none",
                            fontSize: "17px",
                            display: "block",
                            padding: "10px",
                            borderRadius: "8px"
                        }}
                    >
                        👤 Employees
                    </Link>
                </li>

                <li style={{ marginBottom: "15px" }}>
                    <Link
                        to="/categories"
                        style={{
                            color: "white",
                            textDecoration: "none",
                            fontSize: "17px",
                            display: "block",
                            padding: "10px",
                            borderRadius: "8px"
                        }}
                    >
                        📁 Categories
                    </Link>
                </li>

                <li style={{ marginBottom: "15px" }}>
                    <Link
                        to="/assets"
                        style={{
                            color: "white",
                            textDecoration: "none",
                            fontSize: "17px",
                            display: "block",
                            padding: "10px",
                            borderRadius: "8px"
                        }}
                    >
                        💻 Assets
                    </Link>
                </li>

                <li style={{ marginBottom: "15px" }}>
                    <Link
                        to="/allocations"
                        style={{
                            color: "white",
                            textDecoration: "none",
                            fontSize: "17px",
                            display: "block",
                            padding: "10px",
                            borderRadius: "8px"
                        }}
                    >
                        📋 Allocations
                    </Link>
                </li>
            </ul>

            <div
                style={{
                    position: "absolute",
                    bottom: "20px",
                    color: "#adb5bd",
                    fontSize: "12px"
                }}
            >
                © 2026 AMS
            </div>
        </div>
    );
}

export default Sidebar;