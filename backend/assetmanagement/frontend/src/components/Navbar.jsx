function Navbar() {

    const today = new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

    return (
        <nav
            className="navbar navbar-expand-lg shadow-sm"
            style={{
                background: "linear-gradient(90deg, #0d6efd, #084298)",
                padding: "15px 25px"
            }}
        >
            <div className="container-fluid">

                <div
                    className="d-flex align-items-center"
                >
                    <span
                        style={{
                            fontSize: "30px",
                            marginRight: "10px"
                        }}
                    >
                        💼
                    </span>

                    <div>
                        <h4
                            style={{
                                color: "white",
                                margin: 0,
                                fontWeight: "bold"
                            }}
                        >
                            Asset Management System
                        </h4>

                        <small
                            style={{
                                color: "#dbeafe"
                            }}
                        >
                            Asset Tracking & Allocation Portal
                        </small>
                    </div>
                </div>

                <div
                    className="text-end"
                    style={{
                        color: "white"
                    }}
                >
                    <div
                        style={{
                            fontWeight: "600",
                            fontSize: "16px"
                        }}
                    >
                        👋 Welcome, Santhosh
                    </div>

                    <small>
                        📅 {today}
                    </small>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;