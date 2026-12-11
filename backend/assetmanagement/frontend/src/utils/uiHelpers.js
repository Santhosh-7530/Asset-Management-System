import Swal from "sweetalert2";

const themedSwal = Swal.mixin({
    customClass: {
        popup: "ams-swal-popup"
    },
    background: "#131c31",
    color: "#f1f5f9"
});

export const showSuccess = (text, title = "Success") =>
    themedSwal.fire({
        icon: "success",
        title,
        text,
        timer: 2000,
        showConfirmButton: false
    });

export const showWarning = (text, title = "Validation Error") =>
    themedSwal.fire({
        icon: "warning",
        title,
        text,
        confirmButtonColor: "#3b82f6"
    });

export const showError = (text, title = "Operation Failed") =>
    themedSwal.fire({
        icon: "error",
        title,
        text,
        confirmButtonColor: "#3b82f6"
    });

export const confirmAction = ({
    title = "Are you sure?",
    text = "This action cannot be undone.",
    confirmText = "Yes, Confirm",
    confirmColor = "#ef4444",
    icon = "warning"
}) =>
    themedSwal.fire({
        title,
        text,
        icon,
        showCancelButton: true,
        confirmButtonColor: confirmColor,
        cancelButtonColor: "#475569",
        confirmButtonText: confirmText,
        cancelButtonText: "Cancel"
    });

export const getErrorMessage = (error, fallback = "Something went wrong") =>
    error?.response?.data?.message || error?.message || fallback;

export const getInitials = (name = "") => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "?";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

export const formatDate = (dateValue) => {
    if (!dateValue) return "—";
    const parsed = new Date(dateValue);
    if (Number.isNaN(parsed.getTime())) return dateValue;
    return parsed.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
};

export const exportToCsv = (filename, headers, rows) => {
    const escapeCell = (val) => {
        const str = val === null || val === undefined ? "" : String(val);
        return `"${str.replace(/"/g, '""')}"`;
    };
    const csvLines = [
        headers.map(escapeCell).join(","),
        ...rows.map((row) => row.map(escapeCell).join(","))
    ];
    const blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};
