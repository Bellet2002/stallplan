import React from "react";

interface SlotIconProps {
    label: string;
}

const SlotIcon: React.FC<SlotIconProps> = ({ label }) => {
    const commonProps = {
        width: 14,
        height: 14,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
    };

    switch (label) {
        case "Frukost":
            return (
                <svg {...commonProps}>
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2" />
                    <path d="M12 20v2" />
                    <path d="m4.93 4.93 1.42 1.42" />
                    <path d="m17.65 17.65 1.42 1.42" />
                    <path d="M2 12h2" />
                    <path d="M20 12h2" />
                    <path d="m6.35 17.65-1.42 1.42" />
                    <path d="m19.07 4.93-1.42 1.42" />
                </svg>
            );

        case "Lunch":
            return (
                <svg {...commonProps}>
                    <path d="M3 2v7a3 3 0 0 0 3 3h1V2" />
                    <path d="M6 2v20" />
                    <path d="M10 2v7a3 3 0 0 1-3 3" />
                    <path d="M18 2v20" />
                    <path d="M18 2c-2 2-3 5-3 8h3" />
                </svg>
            );

        case "Mellanmål":
            return (
                <svg {...commonProps}>
                    <path d="M5 8h14l-1 13H6L5 8Z" />
                    <path d="M9 8V5a3 3 0 0 1 6 0v3" />
                    <path d="M8 12h8" />
                </svg>
            );

        case "Middag":
            return (
                <svg {...commonProps}>
                    <path d="M20.5 14.5A9 9 0 0 1 9.5 3.5a9 9 0 1 0 11 11Z" />
                </svg>
            );

        default:
            return null;
    }
};

export default SlotIcon;