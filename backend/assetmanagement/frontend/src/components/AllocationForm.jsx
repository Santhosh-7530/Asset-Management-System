import { useEffect, useState } from "react";
import { FaExchangeAlt, FaPaperPlane } from "react-icons/fa";
import api from "../services/api";
import {
    getErrorMessage,
    showError,
    showSuccess,
    showWarning
} from "../utils/uiHelpers";

function AllocationForm({ refreshAllocations, refreshTrigger }) {
    const [allocation, setAllocation] = useState({
        employeeId: "",
        assetId: "",
        allocationDate: new Date().toISOString().slice(0, 10)
    });

    const [employees, setEmployees] = useState([]);
    const [assets, setAssets] = useState([]);
    const [submitting, setSubmitting] = useState(false);

    const loadDropdowns = async () => {
        try {
            const [empRes, assetRes] = await Promise.all([
                api.get("/employees"),
                api.get("/assets")
            ]);
            setEmployees(empRes.data || []);
            setAssets(assetRes.data || []);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        let active = true;
        Promise.all([api.get("/employees"), api.get("/assets")])
            .then(([empRes, assetRes]) => {
                if (!active) return;
                setEmployees(empRes.data || []);
                setAssets(assetRes.data || []);
            })
            .catch((error) => console.error(error));
        return () => {
            active = false;
        };
    }, [refreshTrigger]);

    const activeEmployees = employees.filter(
        (e) => (e.status || "").toUpperCase() === "ACTIVE"
    );
    const availableAssets = assets.filter(
        (a) => (a.status || "").toUpperCase() === "AVAILABLE"
    );

    const handleChange = (e) => {
        setAllocation({
            ...allocation,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!allocation.employeeId) {
            showWarning("Please select an Employee.");
            return;
        }
        if (!allocation.assetId) {
            showWarning("Please select an Available Asset.");
            return;
        }

        setSubmitting(true);
        try {
            await api.post("/allocations", {
                employeeId: allocation.employeeId,
                assetId: allocation.assetId,
                allocationDate: allocation.allocationDate || null
            });

            await showSuccess("Asset allocated successfully.");

            setAllocation({
                employeeId: "",
                assetId: "",
                allocationDate: new Date().toISOString().slice(0, 10)
            });

            await loadDropdowns();
            if (refreshAllocations) refreshAllocations();
        } catch (error) {
            console.error(error);
            showError(getErrorMessage(error, "Failed to allocate asset."), "Allocation Failed");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="ams-card">
            <div className="ams-card-header">
                <div className="d-flex align-items-center gap-2">
                    <FaExchangeAlt className="text-info" />
                    <div>
                        <h6 className="mb-0 fw-bold text-white">Assign Asset to Employee</h6>
                        <small style={{ color: "var(--ams-muted)" }}>
                            {availableAssets.length} available assets · {activeEmployees.length} active employees
                        </small>
                    </div>
                </div>
            </div>

            <div className="ams-card-body">
                <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                        <div className="col-md-5">
                            <label className="form-label">
                                Active Employee <span className="text-danger">*</span>
                            </label>
                            <select
                                name="employeeId"
                                className="form-select"
                                value={allocation.employeeId}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Employee</option>
                                {activeEmployees.map((emp) => (
                                    <option key={emp.id} value={emp.id}>
                                        {emp.fullName} {emp.department ? `(${emp.department})` : ""}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-md-4">
                            <label className="form-label">
                                Available Asset <span className="text-danger">*</span>
                            </label>
                            <select
                                name="assetId"
                                className="form-select"
                                value={allocation.assetId}
                                onChange={handleChange}
                                required
                            >
                                <option value="">
                                    {availableAssets.length > 0
                                        ? "Select Available Asset"
                                        : "No Available Assets"}
                                </option>
                                {availableAssets.map((asset) => (
                                    <option key={asset.id} value={asset.id}>
                                        {asset.assetName} ({asset.assetTag})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-md-3">
                            <label className="form-label">Allocation Date</label>
                            <input
                                type="date"
                                name="allocationDate"
                                className="form-control"
                                value={allocation.allocationDate}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="mt-4">
                        <button
                            type="submit"
                            className="btn-ams-primary"
                            disabled={submitting || availableAssets.length === 0}
                        >
                            <FaPaperPlane size={12} />
                            {submitting ? "Allocating..." : "Allocate Asset"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AllocationForm;
