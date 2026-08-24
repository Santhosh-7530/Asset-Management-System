import { useEffect, useState } from "react";
import api from "../services/api";
import CategoryForm from "../components/CategoryForm";
import Swal from "sweetalert2";

function Categories() {

    const [categories, setCategories] = useState([]);

    const loadCategories = async () => {
        try {
            const response = await api.get("/categories");
            setCategories(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        loadCategories();
    }, []);

    const deleteCategory = async (id) => {

        const result = await Swal.fire({
            title: "Are you sure?",
            text: "This category will be deleted.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, Delete",
            cancelButtonText: "Cancel"
        });

        if (!result.isConfirmed) {
            return;
        }

        try {

            await api.delete(`/categories/${id}`);

            setCategories(
                categories.filter(
                    (category) => category.id !== id
                )
            );

            Swal.fire({
                icon: "success",
                title: "Success",
                text: "✅ Category Deleted Successfully",
                timer: 2000,
                showConfirmButton: false
            });

        } catch (error) {

            console.error(error);

            Swal.fire({
                icon: "error",
                title: "Cannot Delete",
                text: "Category is assigned to assets. Remove assets first."
            });
        }
    };

    return (
        <div className="container-fluid">

            <div className="card shadow border-0 mb-4">
                <div className="card-body">
                    <CategoryForm />
                </div>
            </div>

            <div className="card shadow border-0">

                <div className="card-header bg-success text-white">
                    <h3 className="mb-0">
                        📁 Categories
                    </h3>
                </div>

                <div className="card-body">

                    <table className="table table-striped table-hover align-middle">

                        <thead className="table-dark">
                            <tr>
                                <th>Name</th>
                                <th>Description</th>
                                <th width="180">Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {categories.length > 0 ? (

                                categories.map((category) => (

                                    <tr key={category.id}>

                                        <td>{category.name}</td>

                                        <td>{category.description}</td>

                                        <td>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    deleteCategory(category.id)
                                                }
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td
                                        colSpan="3"
                                        className="text-center"
                                    >
                                        No Categories Found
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

