import { useEffect, useState } from "react";
import api from "../services/api";
import Swal from "sweetalert2";

function AssetForm({ selectedAsset, refreshAssets, clearSelection }) {

    const [categories, setCategories] = useState([]);

    const [asset, setAsset] = useState({
        assetTag: "",
        assetName: "",
        serialNumber: "",
        status: "AVAILABLE",
        purchaseDate: "",
        categoryId: ""
    });

    useEffect(() => {
        fetchCategories();
    }, []);
    useEffect(() => {

    if (selectedAsset) {

        setAsset({
            assetTag: selectedAsset.assetTag || "",
            assetName: selectedAsset.assetName || "",
            serialNumber: selectedAsset.serialNumber || "",
            status: selectedAsset.status || "AVAILABLE",
            purchaseDate: selectedAsset.purchaseDate || "",
            categoryId: selectedAsset.category?.id || selectedAsset.categoryId || ""
        });

    } else {

        setAsset({
            assetTag: "",
            assetName: "",
            serialNumber: "",
            status: "AVAILABLE",
            purchaseDate: "",
            categoryId: ""
        });
    }

}, [selectedAsset]);

    const fetchCategories = async () => {

        try {

            const response = await api.get("/categories");
            setCategories(response.data);

        } catch (error) {

            console.error("Failed to load categories", error);

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Failed to load categories"
            });
        }
    };

    const handleChange = (e) => {

        setAsset({
            ...asset,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!asset.assetTag.trim()) {
            Swal.fire({
                icon: "warning",
                title: "Validation Error",
                text: "Asset Tag is required"
            });
            return;
        }

        if (!asset.assetName.trim()) {
            Swal.fire({
                icon: "warning",
                title: "Validation Error",
                text: "Asset Name is required"
            });
            return;
        }

        if (!asset.categoryId) {
            Swal.fire({
                icon: "warning",
                title: "Validation Error",
                text: "Please select a Category"
            });
            return;
        }

        try {

            if (selectedAsset) {

    await api.put(
        `/assets/${selectedAsset.id}`,
        asset
    );

    Swal.fire({
        icon: "success",
        title: "Success",
        text: "Asset Updated Successfully"
    });

} else {

    await api.post("/assets", asset);

    Swal.fire({
        icon: "success",
        title: "Success",
        text: "Asset Added Successfully"
    });
}

refreshAssets();

if (clearSelection) {
    clearSelection();
}

            setAsset({
                assetTag: "",
                assetName: "",
                serialNumber: "",
                status: "AVAILABLE",
                purchaseDate: "",
                categoryId: ""
            });

        } catch (error) {

            console.error("Full Error:", error);

            Swal.fire({
                icon: "error",
                title: "Asset Creation Failed",
                text:
                    error.response?.data?.message ||
                    "Failed to Add Asset"
            });
        }
    };

    return (
        <div className="card shadow border-0">
            <div className="card-body">

                <h3 className="mb-4">
    {selectedAsset
        ? "✏️ Edit Asset"
        : "💻 Add Asset"}
</h3>

               

                <form onSubmit={handleSubmit}>

                    <div className="row">

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Asset Tag <span className="text-danger">*</span>
                            </label> 

                            <input
                                type="text"
                                name="assetTag"
                                className="form-control"
                                placeholder="Enter Asset Tag"
                                value={asset.assetTag}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Asset Name <span className="text-danger">*</span>
                            </label>

                            <input
                                type="text"
                                name="assetName"
                                className="form-control"
                                placeholder="Enter Asset Name"
                                value={asset.assetName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Serial Number
                            </label>

                            <input
                                type="text"
                                name="serialNumber"
                                className="form-control"
                                placeholder="Enter Serial Number"
                                value={asset.serialNumber}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Purchase Date
                            </label>

                            <input
                                type="date"
                                name="purchaseDate"
                                className="form-control"
                                value={asset.purchaseDate}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6 mb-3">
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
                                <option value="">
                                    Select Category
                                </option>

                                {categories.map((category) => (
                                    <option
                                        key={category.id}
                                        value={category.id}
                                    >
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Status
                            </label>

                            <select
                                name="status"
                                className="form-select"
                                value={asset.status}
                                onChange={handleChange}
                            >
                                <option value="AVAILABLE">
                                    AVAILABLE
                                </option>

                                <option value="ALLOCATED">
                                    ALLOCATED
                                </option>

                                <option value="MAINTENANCE">
                                    MAINTENANCE
                                </option>
                            </select>
                        </div>

                    </div>

                    <button
    type="submit"
    className={
        selectedAsset
            ? "btn btn-warning"
            : "btn btn-success"
    }
>
    {selectedAsset
        ? "Update Asset"
        : "Add Asset"}
</button>



                </form>

            </div>
        </div>
    );
}

export default AssetForm;