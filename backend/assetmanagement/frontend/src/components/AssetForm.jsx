import { useEffect, useState } from "react";
import { FaLaptop, FaSave, FaTimes } from "react-icons/fa";
import api from "../services/api";
import {
    getErrorMessage,
    showError,
    showSuccess,
    showWarning
} from "../utils/uiHelpers";

const INITIAL_ASSET = {
    assetTag: "",
    assetName: "",
    serialNumber: "",
    status: "AVAILABLE",
    purchaseDate: "",
    categoryId: ""
};

function AssetForm({ selectedAsset, refreshAssets, clearSelection }) {
    const [categories, setCategories] = useState([]);
    const [asset, setAsset] = useState(() => {
        if (!selectedAsset) return INITIAL_ASSET;
        const rawStatus = (selectedAsset.status || "AVAILABLE").toUpperCase();
        return {
            assetTag: selectedAsset.assetTag || "",
            assetName: selectedAsset.assetName || "",
            serialNumber: selectedAsset.serialNumber || "",
            status: rawStatus === "ALLOCATED" ? "ASSIGNED" : rawStatus,
            purchaseDate: selectedAsset.purchaseDate || "",
            categoryId: selectedAsset.category?.id || selectedAsset.categoryId || ""
        };
    });
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        api.get("/categories")
            .then((res) => setCategories(res.data || []))
            .catch((err) => console.error("Failed to load categories", err));
    }, []);

    const handleChange = (e) => {
        setAsset({
            ...asset,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!asset.assetTag.trim()) {
            showWarning("Asset Tag is required.");
            return;
        }
        if (!asset.assetName.trim()) {
            showWarning("Asset Name is required.");
            return;
        }
        if (!asset.serialNumber.trim()) {
            showWarning("Serial Number is required.");
            return;
        }
        if (!asset.categoryId) {
            showWarning("Please select a Category.");
            return;
        }

        setSubmitting(true);
        try {
            const payload = {
                ...asset,
                purchaseDate: asset.purchaseDate || null
            };

            if (selectedAsset) {
                await api.put(`/assets/${selectedAsset.id}`, payload);
                await showSuccess("Asset updated successfully.");
            } else {
                await api.post("/assets", payload);
                await showSuccess("Asset registered successfully.");
            }

            setAsset(INITIAL_ASSET);
            if (clearSelection) clearSelection();
            if (refreshAssets) refreshAssets();
        } catch (error) {
            console.error(error);
            showError(getErrorMessage(error, "Failed to save asset."), "Asset Save Failed");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="ams-card">
            <div className="ams-card-header">
                <div className="d-flex align-items-center gap-2">
                    <FaLaptop className="text-warning" />
                    <h6 className="mb-0 fw-bold text-white">
                        {selectedAsset ? "Edit Asset Details" : "Register New Asset"}
                    </h6>
                </div>
                {selectedAsset && (
                    <button
                        type="button"
                        className="btn-ams-ghost btn-sm"
                        onClick={() => {
                            setAsset(INITIAL_ASSET);
                            if (clearSelection) clearSelection();
                        }}
                    >
                        <FaTimes size={12} /> Cancel Edit
                    </button>
                )}
            </div>

            <div className="ams-card-body">
                <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                        <div className="col-md-6 col-lg-4">
                            <label className="form-label">
                                Asset Tag <span className="text-danger">*</span>
                            </label>
                            <input
                                type="text"
                                name="assetTag"
                                className="form-control font-mono"
                                placeholder="e.g. AMS-LAP-001"
                                value={asset.assetTag}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <label className="form-label">
                                Asset Name <span className="text-danger">*</span>
                            </label>
                            <input
                                type="text"
                                name="assetName"
                                className="form-control"
                                placeholder="e.g. MacBook Pro 14"
                                value={asset.assetName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <label className="form-label">
                                Serial Number <span className="text-danger">*</span>
                            </label>
                            <input
                                type="text"
                                name="serialNumber"
                                className="form-control font-mono"
                                placeholder="e.g. SN9823412"
                                value={asset.serialNumber}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <label className="form-label">
                                Category <span className="text-danger">*</span>
                            </label>
                            <select
                                name="categoryId"
                                className="form-select"
                                value={asset.categoryId}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Category</option>
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.id}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <label className="form-label">Purchase Date</label>
                            <input
                                type="date"
                                name="purchaseDate"
                                className="form-control"
                                value={asset.purchaseDate}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <label className="form-label">Status</label>
                            <select
                                name="status"
                                className="form-select"
                                value={asset.status}
                                onChange={handleChange}
                            >
                                <option value="AVAILABLE">AVAILABLE</option>
                                <option value="ASSIGNED">ASSIGNED</option>
                                <option value="MAINTENANCE">MAINTENANCE</option>
                            </select>
                        </div>
                    </div>

                    <div className="mt-4">
                        <button
                            type="submit"
                            className="btn-ams-primary"
                            disabled={submitting}
                        >
                            <FaSave size={13} />
                            {submitting
                                ? "Saving..."
                                : selectedAsset
                                    ? "Update Asset"
                                    : "Add Asset"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AssetForm;
