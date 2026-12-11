import { useEffect, useMemo, useState } from "react";
import { FaDownload, FaEdit, FaSearch, FaTrash, FaUsers } from "react-icons/fa";
import api from "../services/api";
import EmployeeForm from "../components/EmployeeForm";
import StatusBadge from "../components/StatusBadge";
import {
    confirmAction,
    exportToCsv,
    getErrorMessage,
    getInitials,
    showError,
    showSuccess
} from "../utils/uiHelpers";

function Employees() {
    const [employees, setEmployees] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [loading, setLoading] = useState(true);

    const loadEmployees = async () => {
        try {
            const response = await api.get("/employees");
            setEmployees(response.data || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let active = true;
        api.get("/employees")
            .then((response) => {
                if (active) setEmployees(response.data || []);
            })
            .catch((error) => console.error(error))
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, []);

    const filteredEmployees = useMemo(() => {
        const term = search.trim().toLowerCase();
        return employees.filter((emp) => {
            const matchesStatus =
                statusFilter === "ALL" ||
                (emp.status || "").toUpperCase() === statusFilter;

            const matchesSearch =
                !term ||
                (emp.fullName || "").toLowerCase().includes(term) ||
                (emp.email || "").toLowerCase().includes(term) ||
                (emp.department || "").toLowerCase().includes(term) ||
                (emp.jobTitle || "").toLowerCase().includes(term);

            return matchesStatus && matchesSearch;
        });
    }, [employees, search, statusFilter]);

    const handleEdit = (employee) => {
        setSelectedEmployee(employee);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const deleteEmployee = async (id) => {
        const result = await confirmAction({
            title: "Delete Employee?",
            text: "This employee profile will be permanently removed.",
            confirmText: "Yes, Delete"
        });

        if (!result.isConfirmed) return;

        try {
            await api.delete(`/employees/${id}`);
            setEmployees((prev) => prev.filter((emp) => emp.id !== id));
            if (selectedEmployee?.id === id) setSelectedEmployee(null);
            showSuccess("Employee deleted successfully.");
        } catch (error) {
            console.error(error);
            showError(getErrorMessage(error, "Failed to delete employee."), "Cannot Delete Employee");
        }
    };

    const handleExport = () => {
        exportToCsv(
            "employees.csv",
            ["Full Name", "Email", "Department", "Job Title", "Phone", "Status"],
            filteredEmployees.map((e) => [
                e.fullName,
                e.email,
                e.department || "",
                e.jobTitle || "",
                e.phoneNumber,
                e.status
            ])
        );
    };

    return (
        <div className="d-flex flex-column gap-4">
            <EmployeeForm
                key={selectedEmployee?.id || "new"}
                employee={selectedEmployee}
                refreshEmployees={loadEmployees}
                clearSelection={() => setSelectedEmployee(null)}
            />

            <div className="ams-card">
                <div className="ams-card-header">
                    <div className="d-flex align-items-center gap-2">
                        <FaUsers className="text-info" />
                        <div>
                            <h6 className="mb-0 fw-bold text-white">
                                Employees ({filteredEmployees.length})
                            </h6>
                            <small style={{ color: "var(--ams-muted)" }}>
                                Showing {filteredEmployees.length} of {employees.length} team members
                            </small>
                        </div>
                    </div>

                    <div className="d-flex flex-wrap align-items-center gap-2">
                        <div className="position-relative">
                            <FaSearch
                                size={13}
                                style={{
                                    position: "absolute",
                                    left: 12,
                                    top: "50%",
                                    transform: "translateY(-50%)",
                                    color: "var(--ams-subtle)"
                                }}
                            />
                            <input
                                type="text"
                                className="form-control form-control-sm"
                                style={{ paddingLeft: "2.1rem", minWidth: "220px" }}
                                placeholder="Search name, email, role..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        {["ALL", "ACTIVE", "INACTIVE"].map((st) => (
                            <button
                                key={st}
                                type="button"
                                className={`ams-filter-pill ${statusFilter === st ? "active" : ""}`}
                                onClick={() => setStatusFilter(st)}
                            >
                                {st}
                            </button>
                        ))}

                        <button
                            type="button"
                            className="btn-ams-ghost btn-sm"
                            onClick={handleExport}
                            disabled={filteredEmployees.length === 0}
                        >
                            <FaDownload size={12} /> Export CSV
                        </button>
                    </div>
                </div>

                <div className="ams-table-wrap">
                    <table className="ams-table">
                        <thead>
                            <tr>
                                <th>Employee</th>
                                <th>Department & Role</th>
                                <th>Phone</th>
                                <th>Status</th>
                                <th style={{ width: "160px" }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="text-center py-4" style={{ color: "var(--ams-muted)" }}>
                                        Loading employees...
                                    </td>
                                </tr>
                            ) : filteredEmployees.length > 0 ? (
                                filteredEmployees.map((emp) => (
                                    <tr key={emp.id}>
                                        <td>
                                            <div className="d-flex align-items-center gap-2">
                                                <div className="ams-avatar">{getInitials(emp.fullName)}</div>
                                                <div>
                                                    <div className="fw-semibold text-white">{emp.fullName}</div>
                                                    <div style={{ fontSize: "0.78rem", color: "var(--ams-muted)" }}>
                                                        {emp.email}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="fw-medium">{emp.department || "—"}</div>
                                            <div style={{ fontSize: "0.78rem", color: "var(--ams-muted)" }}>
                                                {emp.jobTitle || "—"}
                                            </div>
                                        </td>
                                        <td className="font-mono" style={{ fontSize: "0.84rem", color: "#cbd5e1" }}>
                                            {emp.phoneNumber}
                                        </td>
                                        <td>
                                            <StatusBadge status={emp.status} />
                                        </td>
                                        <td>
                                            <div className="d-flex gap-2">
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-info d-inline-flex align-items-center gap-1"
                                                    onClick={() => handleEdit(emp)}
                                                >
                                                    <FaEdit size={12} /> Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-danger d-inline-flex align-items-center gap-1"
                                                    onClick={() => deleteEmployee(emp.id)}
                                                >
                                                    <FaTrash size={11} /> Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="text-center py-4" style={{ color: "var(--ams-muted)" }}>
                                        No matching employees found.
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

export default Employees;
