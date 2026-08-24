
import { useEffect, useState } from "react";
import api from "../services/api";
import AllocationForm from "../components/AllocationForm";
import Swal from "sweetalert2";

function Allocations() {

    const [allocations, setAllocations] = useState([]);

    const loadAllocations = async () => {
        try {
            const response = await api.get("/allocations");
            setAllocations(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        loadAllocations();
    }, []);

    const returnAsset = async (id) => {

        const result = await Swal.fire({
            title: "Return Asset?",
            text: "This asset will be marked as returned.",
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#198754",
            cancelButtonColor: "#6c757d",
            confirmButtonText: "Yes, Return",
            cancelButtonText: "Cancel"
        });

        if (!result.isConfirmed) {
            return;
        }

        try {

            await api.patch(`/allocations/${id}/return`);

            Swal.fire({
                icon: "success",
                title: "Success",
                text: "✅ Asset Returned Successfully",
                timer: 2000,
                showConfirmButton: false
            });

            loadAllocations();

        } catch (error) {

            console.error(error);

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "❌ Failed to Return Asset"
            });
        }
    };

    const deleteAllocation = async (id) => {

        const result = await Swal.fire({
            title: "Are you sure?",
            text: "This allocation will be deleted.",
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

            await api.delete(`/allocations/${id}`);

            setAllocations(
                allocations.filter(
                    (allocation) => allocation.id !== id
                )
            );

            Swal.fire({
                icon: "success",
                title: "Success",
                text: "✅ Allocation Deleted Successfully",
                timer: 2000,
                showConfirmButton: false
            });

        } catch (error) {

            console.error(error);

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "❌ Failed to Delete Allocation"
            });
        }
    };

    return (
        <div className="container-fluid">

            <div className="card shadow border-0 mb-4">
                <div className="card-body">
                    <AllocationForm />
                </div>
            </div>

            <div className="card shadow border-0">

                <div className="card-header bg-info text-white">
                    <h3 className="mb-0">
                        📋 Allocations
                    </h3>
                </div>

                <div className="card-body">

                    <table className="table table-striped table-hover align-middle">

                        <thead className="table-dark">
                            <tr>
                                <th>Employee</th>
                                <th>Asset</th>
                                <th>Status</th>
                                <th width="220">Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {allocations.length > 0 ? (
                                allocations.map((allocation) => (
                                    <tr key={allocation.id}>

                                        <td>
                                            {allocation.employee?.fullName || "N/A"}
                                        </td>

                                        <td>
                                            {allocation.asset?.assetName || "N/A"}
                                        </td>

                                        <td>
                                            <span
                                                className={
                                                    allocation.status === "RETURNED"
                                                        ? "badge bg-success"
                                                        : "badge bg-primary"
                                                }
                                            >
                                                {allocation.status}
                                            </span>
                                        </td>

                                        <td>

                                            {allocation.status !== "RETURNED" && (
                                                <button
                                                    className="btn btn-success btn-sm me-2"
                                                    onClick={() =>
                                                        returnAsset(allocation.id)
                                                    }
                                                >
                                                    Return
                                                </button>
                                            )}

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    deleteAllocation(allocation.id)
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
                                        No Allocations Found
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

