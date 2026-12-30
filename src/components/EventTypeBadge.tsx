import React from "react";
import type { StableEventType } from "../features/stable/types/stableTypes";

interface EventTypeIconProps {
    type: StableEventType;
}

interface EventTypeBadgeProps {
    type: StableEventType;
}

const EventTypeIcon: React.FC<EventTypeIconProps> = ({ type }) => {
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

    switch (type) {
        case "farrier":
            return (
                <svg {...commonProps}>
                    <path d="m14.7 6.3 3 3" />
                    <path d="M5 21 3 19l11-11 3 3L6 22" />
                    <path d="m16 5 3-3 3 3-3 3" />
                </svg>
            );

        case "vet":
            return (
                <svg {...commonProps}>
                    <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                    <path d="M12 8v8" />
                    <path d="M8 12h8" />
                </svg>
            );

        case "trainer":
            return (
                <svg {...commonProps}>
                    <circle cx="9" cy="8" r="3" />
                    <path d="M3 21v-2a6 6 0 0 1 12 0v2" />
                    <path d="m16 11 2 2 4-4" />
                </svg>
            );

        case "other":
        default:
            return (
                <svg {...commonProps}>
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 11v5" />
                    <path d="M12 7h.01" />
                </svg>
            );
    }
};

const EventTypeBadge: React.FC<EventTypeBadgeProps> = ({ type }) => {
    const labels: Record<StableEventType, string> = {
        farrier: "Hovslagare",
        vet: "Veterinär",
        trainer: "Tränare",
        other: "Övrigt",
    };

    const colors: Record<StableEventType, string> = {
        farrier: "#c4a35a",
        vet: "#5a8fc4",
        trainer: "#7cb87a",
        other: "#7a9c7e",
    };

    const color = colors[type];

    return (
        <span
            className="
                inline-flex items-center
                gap-1
                rounded-full
                border
                px-2 py-0.5
                font-['Lato',sans-serif]
                text-[11px]
                font-semibold
            "
            style={{
                backgroundColor: `${color}22`,
                color,
                borderColor: `${color}44`,
            }}
        >
            <EventTypeIcon type={type} />
            {labels[type]}
        </span>
    );
};

export default EventTypeBadge;