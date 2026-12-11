import { useEffect, useMemo, useState } from "react";
import { FaEdit, FaFolderOpen, FaSearch, FaTrash } from "react-icons/fa";
import api from "../services/api";
import CategoryForm from "../components/CategoryForm";
import {
    confirmAction,
    getErrorMessage,
    showError,
    showSuccess
} from "../utils/uiHelpers";

function Categories() {
    const [categories, setCategories] = useState([]);
    const [assets, setAssets] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    const loadCategories = async () => {
        try {
            const [catRes, assetRes] = await Promise.all([
                api.get("/categories"),
                api.get("/assets")
            ]);
            setCategories(catRes.data || []);
            setAssets(assetRes.data || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let active = true;
        Promise.all([api.get("/categories"), api.get("/assets")])
            .then(([catRes, assetRes]) => {
                if (!active) return;
                setCategories(catRes.data || []);
                setAssets(assetRes.data || []);
            })
            .catch((error) => console.error(error))
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, []);

    const assetCountByCategory = useMemo(() => {
        const counts = {};
        assets.forEach((asset) => {
            const catId = asset.category?.id;
            if (catId) {
                counts[catId] = (counts[catId] || 0) + 1;
            }
        });
        return counts;
    }, [assets]);

    const filteredCategories = useMemo(() => {
        const term = search.trim().toLowerCase();
        return categories.filter(
            (cat) =>
                !term ||
                (cat.name || "").toLowerCase().includes(term) ||
                (cat.description || "").toLowerCase().includes(term)
        );
    }, [categories, search]);

    const deleteCategory = async (id) => {
        const result = await confirmAction({
            title: "Delete Category?",
            text: "Categories linked to existing assets cannot be deleted.",
            confirmText: "Yes, Delete"
        });

        if (!result.isConfirmed) return;

        try {
            await api.delete(`/categories/${id}`);
            setCategories((prev) => prev.filter((c) => c.id !== id));
            if (selectedCategory?.id === id) setSelectedCategory(null);
            showSuccess("Category deleted successfully.");
        } catch (error) {
            console.error(error);
            showError(
                getErrorMessage(error, "Category is assigned to assets. Reassign or remove assets first."),
                "Cannot Delete Category"
            );
        }
    };

    return (
        <div className="d-flex flex-column gap-4">
            <CategoryForm
                key={selectedCategory?.id || "new"}
                selectedCategory={selectedCategory}
                refreshCategories={loadCategories}
                clearSelection={() => setSelectedCategory(null)}
            />

            <div className="ams-card">
                <div className="ams-card-header">
                    <div className="d-flex align-items-center gap-2">
                        <FaFolderOpen className="text-success" />
                        <div>
                            <h6 className="mb-0 fw-bold text-white">
                                Categories ({filteredCategories.length})
                            </h6>
                            <small style={{ color: "var(--ams-muted)" }}>
                                Organize inventory into structured equipment groups
                            </small>
                        </div>
                    </div>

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
                            placeholder="Search categories..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <div className="ams-table-wrap">
                    <table className="ams-table">
                        <thead>
                            <tr>
                                <th>Category Name</th>
                                <th>Description</th>
                                <th>Linked Assets</th>
                                <th style={{ width: "160px" }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="4" className="text-center py-4" style={{ color: "var(--ams-muted)" }}>
                                        Loading categories...
                                    </td>
                                </tr>
                            ) : filteredCategories.length > 0 ? (
                                filteredCategories.map((category) => (
                                    <tr key={category.id}>
                                        <td className="fw-semibold text-white">{category.name}</td>
                                        <td style={{ color: "var(--ams-muted)" }}>
                                            {category.description || "—"}
                                        </td>
                                        <td>
                                            <span className="ams-badge ams-badge-primary">
                                                {assetCountByCategory[category.id] || 0} assets
                                            </span>
                                        </td>
                                        <td>
                                            <div className="d-flex gap-2">
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-info d-inline-flex align-items-center gap-1"
                                                    onClick={() => {
                                                        setSelectedCategory(category);
                                                        window.scrollTo({ top: 0, behavior: "smooth" });
                                                    }}
                                                >
                                                    <FaEdit size={12} /> Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-danger d-inline-flex align-items-center gap-1"
                                                    onClick={() => deleteCategory(category.id)}
                                                >
                                                    <FaTrash size={11} /> Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="text-center py-4" style={{ color: "var(--ams-muted)" }}>
                                        No categories found.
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

export default Categories;
