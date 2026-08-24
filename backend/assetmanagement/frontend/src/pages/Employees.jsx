import { useEffect, useState } from "react";
import api from "../services/api";
import EmployeeForm from "../components/EmployeeForm";
import Swal from "sweetalert2";

function Employees() {

    const [employees, setEmployees] = useState([]);
    const [selectedEmployee, setSelectedEmployee] = useState(null);

    const loadEmployees = async () => {
        try {
            const response = await api.get("/employees");
            setEmployees(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        loadEmployees();
    }, []);

    const handleEdit = (employee) => {
        setSelectedEmployee(employee);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    const deleteEmployee = async (id) => {

        const result = await Swal.fire({
            title: "Are you sure?",
            text: "This employee will be deleted.",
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

            await api.delete(`/employees/${id}`);

            setEmployees(
                employees.filter(
                    (employee) => employee.id !== id
                )
            );

            Swal.fire({
                icon: "success",
                title: "Success",
                text: "✅ Employee Deleted Successfully",
                timer: 2000,
                showConfirmButton: false
            });

        } catch (error) {

            console.error(error);

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "❌ Failed to delete employee"
            });
        }
    };

    return (
        <div className="container-fluid">

            <div className="card shadow border-0 mb-4">
                <div className="card-body">
                    <EmployeeForm
                        employee={selectedEmployee}
                        refreshEmployees={loadEmployees}
                    />
                </div>
            </div>

            <div className="card shadow border-0">

                <div className="card-header bg-primary text-white">
                    <h3 className="mb-0">
                        👤 Employees
                    </h3>
                </div>

                <div className="card-body">

                    <table className="table table-striped table-hover align-middle">

                        <thead className="table-dark">
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Department</th>
                                <th>Status</th>
                                <th width="200">Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {employees.length > 0 ? (

                                employees.map((employee) => (

                                    <tr key={employee.id}>

                                        <td>{employee.fullName}</td>

                                        <td>{employee.email}</td>

                                        <td>{employee.department}</td>

                                        <td>
                                            <span
                                                className={
                                                    employee.status === "ACTIVE"
                                                        ? "badge bg-success"
                                                        : "badge bg-danger"
                                                }
                                            >
                                                {employee.status}
                                            </span>
                                        </td>

                                        <td>

                                            <button
                                                className="btn btn-primary btn-sm me-2"
                                                onClick={() =>
                                                    handleEdit(employee)
                                                }
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    deleteEmployee(employee.id)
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
                                        colSpan="5"
                                        className="text-center"
                                    >
                                        No Employees Found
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

export default Employees;