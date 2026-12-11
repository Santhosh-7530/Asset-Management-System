import { useEffect, useMemo, useState } from "react";
import {
    FaDownload,
    FaExchangeAlt,
    FaSearch,
    FaTrash,
    FaUndo
} from "react-icons/fa";
import api from "../services/api";
import AllocationForm from "../components/AllocationForm";
import StatusBadge from "../components/StatusBadge";
import {
    confirmAction,
    exportToCsv,
    formatDate,
    getErrorMessage,
    getInitials,
    showError,
    showSuccess
} from "../utils/uiHelpers";

function Allocations() {
    const [allocations, setAllocations] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [loading, setLoading] = useState(true);

    const loadAllocations = async () => {
        try {
            const response = await api.get("/allocations");
            setAllocations(response.data || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let active = true;
        api.get("/allocations")
            .then((response) => {
                if (active) setAllocations(response.data || []);
            })
            .catch((error) => console.error(error))
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, []);

    const filteredAllocations = useMemo(() => {
        const term = search.trim().toLowerCase();
        return allocations.filter((al) => {
            const st = (al.status || "").toUpperCase();
            const matchesStatus = statusFilter === "ALL" || st === statusFilter;

            const matchesSearch =
                !term ||
                (al.employee?.fullName || "").toLowerCase().includes(term) ||
                (al.asset?.assetName || "").toLowerCase().includes(term) ||
                (al.asset?.assetTag || "").toLowerCase().includes(term);

            return matchesStatus && matchesSearch;
        });
    }, [allocations, search, statusFilter]);

    const returnAsset = async (id) => {
        const result = await confirmAction({
            title: "Return Asset?",
            text: "This will mark the allocation as returned and make the asset available again.",
            confirmText: "Yes, Return",
            confirmColor: "#10b981",
            icon: "question"
        });

        if (!result.isConfirmed) return;

        try {
            await api.patch(`/allocations/${id}/return`);
            showSuccess("Asset returned and marked available.");
            await loadAllocations();
            setRefreshTrigger((prev) => prev + 1);
        } catch (error) {
            console.error(error);
            showError(getErrorMessage(error, "Failed to return asset."));
        }
    };

    const deleteAllocation = async (id) => {
        const result = await confirmAction({
            title: "Delete Allocation Record?",
            text: "If the asset is still assigned, it will automatically become available again.",
            confirmText: "Yes, Delete"
        });

        if (!result.isConfirmed) return;

        try {
            await api.delete(`/allocations/${id}`);
            setAllocations((prev) => prev.filter((a) => a.id !== id));
            setRefreshTrigger((prev) => prev + 1);
            showSuccess("Allocation deleted successfully.");
        } catch (error) {
            console.error(error);
            showError(getErrorMessage(error, "Failed to delete allocation."));
        }
    };

    const handleExport = () => {
        exportToCsv(
            "allocations.csv",
            ["Employee", "Asset", "Asset Tag", "Assigned Date", "Return Date", "Status"],
            filteredAllocations.map((a) => [
                a.employee?.fullName || "",
                a.asset?.assetName || "",
                a.asset?.assetTag || "",
                a.assignedDate || "",
                a.returnDate || "",
                a.status
            ])
        );
    };

    return (
        <div className="d-flex flex-column gap-4">
            <AllocationForm
                refreshAllocations={loadAllocations}
                refreshTrigger={refreshTrigger}
            />

            <div className="ams-card">
                <div className="ams-card-header">
                    <div className="d-flex align-items-center gap-2">
                        <FaExchangeAlt className="text-info" />
                        <div>
                            <h6 className="mb-0 fw-bold text-white">
                                Allocation History ({filteredAllocations.length})
                            </h6>
                            <small style={{ color: "var(--ams-muted)" }}>
                                Track assigned equipment and return dates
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
                                placeholder="Search employee, asset, tag..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        {["ALL", "ASSIGNED", "RETURNED"].map((st) => (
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
                            disabled={filteredAllocations.length === 0}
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
                                <th>Asset</th>
                                <th>Asset Tag</th>
                                <th>Assigned Date</th>
                                <th>Return Date</th>
                                <th>Status</th>
                                <th style={{ width: "185px" }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="7" className="text-center py-4" style={{ color: "var(--ams-muted)" }}>
                                        Loading allocations...
                                    </td>
                                </tr>
                            ) : filteredAllocations.length > 0 ? (
                                filteredAllocations.map((allocation) => (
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
                                        <td className="fw-medium text-white">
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
                                        <td>
                                            <div className="d-flex gap-2">
                                                {allocation.status !== "RETURNED" && (
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-success d-inline-flex align-items-center gap-1"
                                                        onClick={() => returnAsset(allocation.id)}
                                                    >
                                                        <FaUndo size={11} /> Return
                                                    </button>
                                                )}
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-danger d-inline-flex align-items-center gap-1"
                                                    onClick={() => deleteAllocation(allocation.id)}
                                                >
                                                    <FaTrash size={11} /> Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="text-center py-4" style={{ color: "var(--ams-muted)" }}>
                                        No allocations found.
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

export default Allocations;
