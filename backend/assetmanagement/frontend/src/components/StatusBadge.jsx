function StatusBadge({ status }) {
    const normalized = (status || "").toUpperCase();

    const styleMap = {
        AVAILABLE: { cls: "ams-badge-success", label: "Available" },
        ACTIVE: { cls: "ams-badge-success", label: "Active" },
        RETURNED: { cls: "ams-badge-success", label: "Returned" },
        ASSIGNED: { cls: "ams-badge-primary", label: "Assigned" },
        ALLOCATED: { cls: "ams-badge-primary", label: "Assigned" },
        MAINTENANCE: { cls: "ams-badge-warning", label: "Maintenance" },
        INACTIVE: { cls: "ams-badge-danger", label: "Inactive" }
    };

    const config = styleMap[normalized] || {
        cls: "ams-badge-neutral",
        label: status || "Unknown"
    };

    return (
        <span className={`ams-badge ${config.cls}`}>
            <span className="ams-dot" />
            {config.label}
        </span>
    );
}

export default StatusBadge;
