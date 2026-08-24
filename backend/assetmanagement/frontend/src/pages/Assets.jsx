import { useEffect, useState } from "react";
import api from "../services/api";
import AssetForm from "../components/AssetForm";
import Swal from "sweetalert2";

function Assets() {

    const [assets, setAssets] = useState([]);
    const [selectedAsset, setSelectedAsset] = useState(null);

    const loadAssets = async () => {
        try {
            const response = await api.get("/assets");
            setAssets(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        loadAssets();
    }, []);

    const deleteAsset = async (id) => {

        const result = await Swal.fire({
            title: "Are you sure?",
            text: "This asset will be deleted.",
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

            await api.delete(`/assets/${id}`);

            Swal.fire({
                icon: "success",
                title: "Success",
                text: "✅ Asset Deleted Successfully",
                timer: 2000,
                showConfirmButton: false
            });

            loadAssets();

        } catch (error) {

            console.error(error);

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "❌ Failed to delete asset"
            });
        }
    };

    return (
        <div className="container-fluid">

            <div className="card shadow border-0 mb-4">
                <div className="card-body">

                    <AssetForm
                        selectedAsset={selectedAsset}
                        refreshAssets={loadAssets}
                        clearSelection={() => setSelectedAsset(null)}
                    />

                </div>
            </div>

            <div className="card shadow border-0">

                <div className="card-header bg-warning">
                    <h3 className="mb-0">
                        💻 Assets
                    </h3>
                </div>

                <div className="card-body">

                    <table className="table table-striped table-hover align-middle">

                        <thead className="table-dark">
                            <tr>
                                <th>Asset Tag</th>
                                <th>Asset Name</th>
                                <th>Status</th>
                                <th width="220">Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {assets.length > 0 ? (

                                assets.map((asset) => (

                                    <tr key={asset.id}>

                                        <td>{asset.assetTag}</td>

                                        <td>{asset.assetName}</td>

                                        <td>
                                            <span
                                                className={
                                                    asset.status === "AVAILABLE"
                                                        ? "badge bg-success"
                                                        : "badge bg-danger"
                                                }
                                            >
                                                {asset.status}
                                            </span>
                                        </td>

                                        <td>

                                            <button
                                                className="btn btn-warning btn-sm me-2"
                                                onClick={() =>
                                                    setSelectedAsset(asset)
                                                }
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    deleteAsset(asset.id)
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
                                        colSpan="4"
                                        className="text-center"
                                    >
                                        No Assets Found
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
