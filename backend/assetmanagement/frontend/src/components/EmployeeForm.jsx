import { useState } from "react";
import { FaUserPlus, FaSave, FaTimes } from "react-icons/fa";
import api from "../services/api";
import {
    getErrorMessage,
    showError,
    showSuccess,
    showWarning
} from "../utils/uiHelpers";

const INITIAL_STATE = {
    fullName: "",
    email: "",
    department: "",
    jobTitle: "",
    countryCode: "+91",
    phoneNumber: "",
    status: "ACTIVE"
};

function EmployeeForm({ employee: selectedEmployee, refreshEmployees, clearSelection }) {
    const [employee, setEmployee] = useState(() =>
        selectedEmployee
            ? {
                  fullName: selectedEmployee.fullName || "",
                  email: selectedEmployee.email || "",
                  department: selectedEmployee.department || "",
                  jobTitle: selectedEmployee.jobTitle || "",
                  countryCode: selectedEmployee.countryCode || "+91",
                  phoneNumber: selectedEmployee.phoneNumber || "",
                  status: selectedEmployee.status || "ACTIVE"
              }
            : INITIAL_STATE
    );
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });
    };

    const handlePhoneChange = (e) => {
        const value = e.target.value.replace(/\D/g, "").slice(0, 10);
        setEmployee({
            ...employee,
            phoneNumber: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!employee.fullName.trim() || employee.fullName.trim().length < 3) {
            showWarning("Full Name must be at least 3 characters.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(employee.email.trim())) {
            showWarning("Please enter a valid email address.");
            return;
        }

        if (!/^\d{10}$/.test(employee.phoneNumber)) {
            showWarning("Phone Number must contain exactly 10 digits.");
            return;
        }

        setSubmitting(true);
        try {
            if (selectedEmployee) {
                await api.put(`/employees/${selectedEmployee.id}`, employee);
                await showSuccess("Employee updated successfully.");
            } else {
                await api.post("/employees", employee);
                await showSuccess("Employee added successfully.");
            }

            setEmployee(INITIAL_STATE);
            if (clearSelection) clearSelection();
            if (refreshEmployees) refreshEmployees();
        } catch (error) {
            console.error(error);
            showError(getErrorMessage(error, "Failed to save employee."), "Employee Save Failed");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="ams-card">
            <div className="ams-card-header">
                <div className="d-flex align-items-center gap-2">
                    <FaUserPlus className="text-primary" />
                    <h6 className="mb-0 fw-bold text-white">
                        {selectedEmployee ? "Edit Employee Profile" : "Add New Employee"}
                    </h6>
                </div>
                {selectedEmployee && (
                    <button
                        type="button"
                        className="btn-ams-ghost btn-sm"
                        onClick={() => {
                            setEmployee(INITIAL_STATE);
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
                        <div className="col-md-6 col-lg-4">
                            <label className="form-label">
                                Full Name <span className="text-danger">*</span>
                            </label>
                            <input
                                type="text"
                                name="fullName"
                                className="form-control"
                                value={employee.fullName}
                                onChange={handleChange}
                                placeholder="e.g. Ananya Sharma"
                                required
                            />
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <label className="form-label">
                                Email Address <span className="text-danger">*</span>
                            </label>
                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                value={employee.email}
                                onChange={handleChange}
                                placeholder="name@company.com"
                                required
                            />
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <label className="form-label">Department</label>
                            <input
                                type="text"
                                name="department"
                                className="form-control"
                                value={employee.department}
                                onChange={handleChange}
                                placeholder="e.g. Engineering, Finance"
                            />
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <label className="form-label">Job Title</label>
                            <input
                                type="text"
                                name="jobTitle"
                                className="form-control"
                                value={employee.jobTitle}
                                onChange={handleChange}
                                placeholder="e.g. Software Engineer"
                            />
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <label className="form-label">
                                Phone Number <span className="text-danger">*</span>
                            </label>
                            <div className="input-group">
                                <select
                                    name="countryCode"
                                    className="form-select"
                                    style={{ maxWidth: "105px" }}
                                    value={employee.countryCode}
                                    onChange={handleChange}
                                >
                                    <option value="+91">+91</option>
                                    <option value="+1">+1</option>
                                    <option value="+44">+44</option>
                                    <option value="+61">+61</option>
                                    <option value="+971">+971</option>
                                </select>
                                <input
                                    type="tel"
                                    name="phoneNumber"
                                    className="form-control"
                                    value={employee.phoneNumber}
                                    onChange={handlePhoneChange}
                                    maxLength={10}
                                    placeholder="10-digit number"
                                    required
                                />
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <label className="form-label">Status</label>
                            <select
                                name="status"
                                className="form-select"
                                value={employee.status}
                                onChange={handleChange}
                            >
                                <option value="ACTIVE">ACTIVE</option>
                                <option value="INACTIVE">INACTIVE</option>
                            </select>
                        </div>
                    </div>

                    <div className="mt-4 d-flex gap-2">
                        <button
                            type="submit"
                            className="btn-ams-primary"
                            disabled={submitting}
                        >
                            <FaSave size={13} />
                            {submitting
                                ? "Saving..."
                                : selectedEmployee
                                    ? "Update Employee"
                                    : "Add Employee"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EmployeeForm;
