import { useState } from "react";
import { FaFolderPlus, FaSave, FaTimes } from "react-icons/fa";
import api from "../services/api";
import {
    getErrorMessage,
    showError,
    showSuccess,
    showWarning
} from "../utils/uiHelpers";

const INITIAL_CATEGORY = {
    name: "",
    description: ""
};

function CategoryForm({ selectedCategory, refreshCategories, clearSelection }) {
    const [category, setCategory] = useState(() =>
        selectedCategory
            ? {
                  name: selectedCategory.name || "",
                  description: selectedCategory.description || ""
              }
            : INITIAL_CATEGORY
    );
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        setCategory({
            ...category,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!category.name.trim() || category.name.trim().length < 2) {
            showWarning("Category Name must be at least 2 characters.");
            return;
        }

        setSubmitting(true);
        try {
            if (selectedCategory) {
                await api.put(`/categories/${selectedCategory.id}`, category);
                await showSuccess("Category updated successfully.");
            } else {
                await api.post("/categories", category);
                await showSuccess("Category added successfully.");
            }

            setCategory(INITIAL_CATEGORY);
            if (clearSelection) clearSelection();
            if (refreshCategories) refreshCategories();
        } catch (error) {
            console.error(error);
            showError(getErrorMessage(error, "Failed to save category."), "Category Save Failed");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="ams-card">
            <div className="ams-card-header">
                <div className="d-flex align-items-center gap-2">
                    <FaFolderPlus className="text-success" />
                    <h6 className="mb-0 fw-bold text-white">
                        {selectedCategory ? "Edit Category" : "Create Asset Category"}
                    </h6>
                </div>
                {selectedCategory && (
                    <button
                        type="button"
                        className="btn-ams-ghost btn-sm"
                        onClick={() => {
                            setCategory(INITIAL_CATEGORY);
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
                        <div className="col-md-5">
                            <label className="form-label">
                                Category Name <span className="text-danger">*</span>
                            </label>
                            <input
                                type="text"
                                name="name"
                                className="form-control"
                                placeholder="e.g. Laptop, Monitor, Networking"
                                value={category.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-7">
                            <label className="form-label">Description</label>
                            <input
                                type="text"
                                name="description"
                                className="form-control"
                                placeholder="Brief description of assets in this category"
                                value={category.description}
                                onChange={handleChange}
                            />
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
                                : selectedCategory
                                    ? "Update Category"
                                    : "Add Category"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CategoryForm;
