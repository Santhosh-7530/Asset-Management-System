import { useEffect, useMemo, useState } from "react";
import { FaDownload, FaEdit, FaLaptop, FaSearch, FaTrash } from "react-icons/fa";
import api from "../services/api";
import AssetForm from "../components/AssetForm";
import StatusBadge from "../components/StatusBadge";
import {
    confirmAction,
    exportToCsv,
    formatDate,
    getErrorMessage,
    showError,
    showSuccess
} from "../utils/uiHelpers";

function Assets() {
    const [assets, setAssets] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedAsset, setSelectedAsset] = useState(null);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [categoryFilter, setCategoryFilter] = useState("ALL");
    const [loading, setLoading] = useState(true);

    const loadAssets = async () => {
        try {
            const [assetsRes, categoriesRes] = await Promise.all([
                api.get("/assets"),
                api.get("/categories")
            ]);
            setAssets(assetsRes.data || []);
            setCategories(categoriesRes.data || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let active = true;
        Promise.all([api.get("/assets"), api.get("/categories")])
            .then(([assetsRes, categoriesRes]) => {
                if (!active) return;
                setAssets(assetsRes.data || []);
                setCategories(categoriesRes.data || []);
            })
            .catch((error) => console.error(error))
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, []);

    const filteredAssets = useMemo(() => {
        const term = search.trim().toLowerCase();
        return assets.filter((asset) => {
            const normalizedStatus = (asset.status || "").toUpperCase();
            const effectiveStatus = normalizedStatus === "ALLOCATED" ? "ASSIGNED" : normalizedStatus;

            const matchesStatus =
                statusFilter === "ALL" || effectiveStatus === statusFilter;

            const matchesCategory =
                categoryFilter === "ALL" || asset.category?.id === categoryFilter;

            const matchesSearch =
                !term ||
                (asset.assetTag || "").toLowerCase().includes(term) ||
                (asset.assetName || "").toLowerCase().includes(term) ||
                (asset.serialNumber || "").toLowerCase().includes(term) ||
                (asset.category?.name || "").toLowerCase().includes(term);

            return matchesStatus && matchesCategory && matchesSearch;
        });
    }, [assets, search, statusFilter, categoryFilter]);

    const handleEdit = (asset) => {
        setSelectedAsset(asset);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const deleteAsset = async (id) => {
        const result = await confirmAction({
            title: "Delete Asset?",
            text: "This asset will be permanently removed from inventory.",
            confirmText: "Yes, Delete"
        });

        if (!result.isConfirmed) return;

        try {
            await api.delete(`/assets/${id}`);
            setAssets((prev) => prev.filter((a) => a.id !== id));
            if (selectedAsset?.id === id) setSelectedAsset(null);
            showSuccess("Asset deleted successfully.");
        } catch (error) {
            console.error(error);
            showError(getErrorMessage(error, "Failed to delete asset."), "Cannot Delete Asset");
        }
    };

    const handleExport = () => {
        exportToCsv(
            "assets.csv",
            ["Asset Tag", "Asset Name", "Serial Number", "Category", "Purchase Date", "Status"],
            filteredAssets.map((a) => [
                a.assetTag,
                a.assetName,
                a.serialNumber,
                a.category?.name || "",
                a.purchaseDate || "",
                a.status
            ])
        );
    };

    return (
        <div className="d-flex flex-column gap-4">
            <AssetForm
                key={selectedAsset?.id || "new"}
                selectedAsset={selectedAsset}
                refreshAssets={loadAssets}
                clearSelection={() => setSelectedAsset(null)}
            />

            <div className="ams-card">
                <div className="ams-card-header">
                    <div className="d-flex align-items-center gap-2">
                        <FaLaptop className="text-warning" />
                        <div>
                            <h6 className="mb-0 fw-bold text-white">
                                Asset Inventory ({filteredAssets.length})
                            </h6>
                            <small style={{ color: "var(--ams-muted)" }}>
                                Showing {filteredAssets.length} of {assets.length} registered assets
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
                                style={{ paddingLeft: "2.1rem", minWidth: "210px" }}
                                placeholder="Search tag, name, serial..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <select
                            className="form-select form-select-sm"
                            style={{ width: "auto" }}
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                        >
                            <option value="ALL">All Categories</option>
                            {categories.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.name}
                                </option>
                            ))}
                        </select>

                        {["ALL", "AVAILABLE", "ASSIGNED", "MAINTENANCE"].map((st) => (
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
                            disabled={filteredAssets.length === 0}
                        >
                            <FaDownload size={12} /> Export CSV
                        </button>
                    </div>
                </div>

                <div className="ams-table-wrap">
                    <table className="ams-table">
                        <thead>
                            <tr>
                                <th>Asset Tag</th>
                                <th>Asset Name</th>
                                <th>Serial Number</th>
                                <th>Category</th>
                                <th>Purchase Date</th>
                                <th>Status</th>
                                <th style={{ width: "160px" }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="7" className="text-center py-4" style={{ color: "var(--ams-muted)" }}>
                                        Loading assets...
                                    </td>
                                </tr>
                            ) : filteredAssets.length > 0 ? (
                                filteredAssets.map((asset) => (
                                    <tr key={asset.id}>
                                        <td>
                                            <span className="ams-tag">{asset.assetTag}</span>
                                        </td>
                                        <td className="fw-semibold text-white">{asset.assetName}</td>
                                        <td className="font-mono" style={{ fontSize: "0.83rem", color: "#cbd5e1" }}>
                                            {asset.serialNumber}
                                        </td>
                                        <td>
                                            <span className="ams-badge ams-badge-neutral">
                                                {asset.category?.name || "Uncategorized"}
                                            </span>
                                        </td>
                                        <td style={{ color: "var(--ams-muted)" }}>
                                            {formatDate(asset.purchaseDate)}
                                        </td>
                                        <td>
                                            <StatusBadge status={asset.status} />
                                        </td>
                                        <td>
                                            <div className="d-flex gap-2">
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-warning d-inline-flex align-items-center gap-1"
                                                    onClick={() => handleEdit(asset)}
                                                >
                                                    <FaEdit size={12} /> Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-danger d-inline-flex align-items-center gap-1"
                                                    onClick={() => deleteAsset(asset.id)}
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
                                        No matching assets found.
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

export default Assets;
