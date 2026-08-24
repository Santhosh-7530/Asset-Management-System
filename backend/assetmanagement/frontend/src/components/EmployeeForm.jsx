import { useEffect, useState } from "react";
import api from "../services/api";
import Swal from "sweetalert2";

function EmployeeForm({ employee: selectedEmployee, refreshEmployees }) {

    const [employee, setEmployee] = useState({
        fullName: "",
        email: "",
        department: "",
        jobTitle: "",
        countryCode: "+91",
        phoneNumber: "",
        status: "ACTIVE"
    });

    useEffect(() => {

        if (selectedEmployee) {

            setEmployee({
                fullName: selectedEmployee.fullName || "",
                email: selectedEmployee.email || "",
                department: selectedEmployee.department || "",
                jobTitle: selectedEmployee.jobTitle || "",
                countryCode: selectedEmployee.countryCode || "+91",
                phoneNumber: selectedEmployee.phoneNumber || "",
                status: selectedEmployee.status || "ACTIVE"
            });

        } else {

            setEmployee({
                fullName: "",
                email: "",
                department: "",
                jobTitle: "",
                countryCode: "+91",
                phoneNumber: "",
                status: "ACTIVE"
            });
        }

    }, [selectedEmployee]);

    const handleChange = (e) => {

        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });
    };

    const handlePhoneChange = (e) => {

        const value = e.target.value.replace(/\D/g, "");

        setEmployee({
            ...employee,
            phoneNumber: value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!employee.fullName.trim()) {
            Swal.fire({
                icon: "warning",
                title: "Validation Error",
                text: "Full Name is required"
            });
            return;
        }

        if (employee.fullName.trim().length < 3) {
            Swal.fire({
                icon: "warning",
                title: "Validation Error",
                text: "Full Name must be at least 3 characters"
            });
            return;
        }

        if (!employee.email.trim()) {
            Swal.fire({
                icon: "warning",
                title: "Validation Error",
                text: "Email is required"
            });
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(employee.email)) {
            Swal.fire({
                icon: "warning",
                title: "Validation Error",
                text: "Please enter a valid email address"
            });
            return;
        }

        if (!employee.phoneNumber.trim()) {
            Swal.fire({
                icon: "warning",
                title: "Validation Error",
                text: "Phone Number is required"
            });
            return;
        }

        if (!/^\d{10}$/.test(employee.phoneNumber)) {
            Swal.fire({
                icon: "warning",
                title: "Validation Error",
                text: "Phone Number must contain exactly 10 digits"
            });
            return;
        }

        try {

            if (selectedEmployee) {

                await api.put(
                    `/employees/${selectedEmployee.id}`,
                    employee
                );

                Swal.fire({
                    icon: "success",
                    title: "Success",
                    text: "Employee Updated Successfully"
                });

            } else {

                await api.post(
                    "/employees",
                    employee
                );

                Swal.fire({
                    icon: "success",
                    title: "Success",
                    text: "Employee Added Successfully"
                });
            }

            refreshEmployees();

            setEmployee({
                fullName: "",
                email: "",
                department: "",
                jobTitle: "",
                countryCode: "+91",
                phoneNumber: "",
                status: "ACTIVE"
            });

        } catch (error) {

    console.error(error);

    let errorMessage = "Failed to save employee";

    const backendMessage =
        error.response?.data?.message || "";

    if (
        backendMessage.toLowerCase().includes("duplicate") ||
        backendMessage.toLowerCase().includes("email")
    ) {
        errorMessage = "Email already exists";
    }

    Swal.fire({
        icon: "error",
        title: "Employee Creation Failed",
        text: errorMessage
    });
}
    };

    return (
        <div className="card shadow border-0">
            <div className="card-body">

                <h3 className="mb-4">
                    {selectedEmployee
                        ? "✏️ Edit Employee"
                        : "➕ Add Employee"}
                </h3>

                <form onSubmit={handleSubmit}>

                    <div className="row">

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Full Name <span className="text-danger">*</span>
                            </label>

                            <input
                                type="text"
                                name="fullName"
                                className="form-control"
                                value={employee.fullName}
                                onChange={handleChange}
                                minLength={3}
                                placeholder="Enter Full Name"
                                required
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Email <span className="text-danger">*</span>
                            </label>

                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                value={employee.email}
                                onChange={handleChange}
                                placeholder="Enter Email Address"
                                required
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Department
                            </label>

                            <input
                                type="text"
                                name="department"
                                className="form-control"
                                value={employee.department}
                                onChange={handleChange}
                                placeholder="Enter Department"
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Job Title
                            </label>

                            <input
                                type="text"
                                name="jobTitle"
                                className="form-control"
                                value={employee.jobTitle}
                                onChange={handleChange}
                                placeholder="Enter Job Title"
                            />
                        </div>

                        <div className="col-md-3 mb-3">
                            <label className="form-label">
                                Country Code
                            </label>

                            <select
                                name="countryCode"
                                className="form-select"
                                value={employee.countryCode}
                                onChange={handleChange}
                            >
                                <option value="+91">🇮🇳 +91</option>
                                <option value="+1">🇺🇸 +1</option>
                                <option value="+44">🇬🇧 +44</option>
                                <option value="+61">🇦🇺 +61</option>
                                <option value="+971">🇦🇪 +971</option>
                            </select>
                        </div>

                        <div className="col-md-3 mb-3">
                            <label className="form-label">
                                Phone Number <span className="text-danger">*</span>
                            </label>

                            <input
                                type="tel"
                                name="phoneNumber"
                                className="form-control"
                                value={employee.phoneNumber}
                                onChange={handlePhoneChange}
                                maxLength={10}
                                placeholder="Enter 10 Digit Number"
                                required
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Status
                            </label>

                            <select
                                name="status"
                                className="form-select"
                                value={employee.status}
                                onChange={handleChange}
                            >
                                <option value="ACTIVE">
                                    ACTIVE
                                </option>

                                <option value="INACTIVE">
                                    INACTIVE
                                </option>
                            </select>
                        </div>

                    </div>

                    <button
                        type="submit"
                        className={
                            selectedEmployee
                                ? "btn btn-warning"
                                : "btn btn-success"
                        }
                    >
                        {selectedEmployee
                            ? "Update Employee"
                            : "Add Employee"}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default EmployeeForm;