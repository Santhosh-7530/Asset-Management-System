import { useState } from "react";
import api from "../services/api";
import Swal from "sweetalert2";

function CategoryForm() {

    const [category, setCategory] = useState({
        name: "",
        description: ""
    });

    const handleChange = (e) => {
        setCategory({
            ...category,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!category.name.trim()) {
            Swal.fire({
                icon: "warning",
                title: "Validation Error",
                text: "Category Name is required"
            });
            return;
        }

        if (category.name.trim().length < 3) {
            Swal.fire({
                icon: "warning",
                title: "Validation Error",
                text: "Category Name must be at least 3 characters"
            });
            return;
        }

        try {

            await api.post("/categories", category);

            Swal.fire({
                icon: "success",
                title: "Success",
                text: "Category Added Successfully"
            });

            setCategory({
                name: "",
                description: ""
            });

        } catch (error) {

            console.error(error);

            Swal.fire({
                icon: "error",
                title: "Category Creation Failed",
                text:
                    error.response?.data?.message ||
                    "Failed to Add Category"
            });
        }
    };

    return (
        <div className="card shadow border-0">
            <div className="card-body">

                <h3 className="mb-4">
                    📁 Add Category
                </h3>

                <form onSubmit={handleSubmit}>

                    <div className="row">

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Category Name <span className="text-danger">*</span>
                            </label>

                            <input
                                type="text"
                                name="name"
                                className="form-control"
                                placeholder="Enter Category Name"
                                value={category.name}
                                onChange={handleChange}
                                minLength={3}
                                required
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Description
                            </label>

                            <input
                                type="text"
                                name="description"
                                className="form-control"
                                placeholder="Enter Description"
                                value={category.description}
                                onChange={handleChange}
                            />
                        </div>

                    </div>

                    <button
                        type="submit"
                        className="btn btn-success"
                    >
                        Add Category
                    </button>

                </form>

            </div>
        </div>
    );
}

export default CategoryForm;