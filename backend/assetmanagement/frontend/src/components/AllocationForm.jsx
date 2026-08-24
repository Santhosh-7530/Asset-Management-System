import { useEffect, useState } from "react";
import api from "../services/api";
import Swal from "sweetalert2";

function AllocationForm() {

    const [allocation, setAllocation] = useState({
        employeeId: "",
        assetId: ""
    });

    const [employees, setEmployees] = useState([]);
    const [assets, setAssets] = useState([]);

    useEffect(() => {
        loadEmployees();
        loadAssets();
    }, []);

    const loadEmployees = async () => {
        try {
            const response = await api.get("/employees");
            setEmployees(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const loadAssets = async () => {
        try {
            const response = await api.get("/assets");
            setAssets(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleChange = (e) => {
        setAllocation({
            ...allocation,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!allocation.employeeId) {
            Swal.fire({
                icon: "warning",
                title: "Validation Error",
                text: "Please select an Employee"
            });
            return;
        }

        if (!allocation.assetId) {
            Swal.fire({
                icon: "warning",
                title: "Validation Error",
                text: "Please select an Asset"
            });
            return;
        }

        try {

            await api.post("/allocations", allocation);

            Swal.fire({
                icon: "success",
                title: "Success",
                text: "Asset Allocated Successfully"
            });

            setAllocation({
                employeeId: "",
                assetId: ""
            });

        } catch (error) {

            console.error(error);

            Swal.fire({
                icon: "error",
                title: "Allocation Failed",
                text:
                    error.response?.data?.message ||
                    "Failed to Allocate Asset"
            });
        }
    };

    return (
        <div className="card shadow border-0">
            <div className="card-body">

                <h3 className="mb-4">
                    📋 Allocate Asset
                </h3>

                <form onSubmit={handleSubmit}>

                    <div className="row">

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Employee <span className="text-danger">*</span>
                            </label>

                            <select
                                name="employeeId"
                                className="form-select"
                                value={allocation.employeeId}
                                onChange={handleChange}
                                required
                            >
                                <option value="">
                                    Select Employee
                                </option>

                                {employees.map((employee) => (
                                    <option
                                        key={employee.id}
                                        value={employee.id}
                                    >
                                        {employee.fullName}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Asset <span className="text-danger">*</span>
                            </label>

                            <select
                                name="assetId"
                                className="form-select"
                                value={allocation.assetId}
                                onChange={handleChange}
                                required
                            >
                                <option value="">
                                    Select Asset
                                </option>

                                {assets.map((asset) => (
                                    <option
                                        key={asset.id}
                                        value={asset.id}
                                    >
                                        {asset.assetName}
                                    </option>
                                ))}
                            </select>
                        </div>

                    </div>

                    <button
                        type="submit"
                        className="btn btn-info text-white"
                    >
                        Allocate Asset
                    </button>

                </form>

            </div>
        </div>
    );
}

export default AllocationForm;