import React from "react";
import type { Subgroup } from "../features/stable/types/stableTypes";

interface SubgroupPillProps {
    subgroup: Subgroup;
}

const SubgroupPill: React.FC<SubgroupPillProps> = ({ subgroup }) => {
    return (
        <span
            className="
                inline-flex items-center
                rounded-full
                border
                px-2 py-0.5
                font-['Lato',sans-serif]
                text-[11px]
                font-semibold
            "
            style={{
                backgroundColor: `${subgroup.color}22`,
                color: subgroup.color,
                borderColor: `${subgroup.color}44`,
            }}
        >
            {subgroup.name}
        </span>
    );
};

export default SubgroupPill;