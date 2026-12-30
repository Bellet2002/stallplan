
import React from "react";

interface IAdminStatsProps {
    groupCount: number;
    horseCount: number;
    ownerCount: number;
    subgroupCount: number;
}

const AdminStats: React.FunctionComponent<IAdminStatsProps> = (props) => {
    const { groupCount, horseCount, ownerCount, subgroupCount } = props;

    const stats = [
        { label: "Grupper", value: groupCount },
        { label: "Hästar", value: horseCount },
        { label: "Ägare", value: ownerCount },
        { label: "Undergrupper", value: subgroupCount },
    ];

    return (
        <div className="mt-3 flex flex-wrap gap-3">
            {stats.map(stat => (
                <div
                    key={stat.label}
                    className="
                        min-w-[70px] flex-1 rounded-xl
                        border border-[rgba(184,150,74,0.1)]
                        bg-[#0c1a0d] px-2 py-2.5
                        text-center
                    "
                >
                    <p className="
                        font-['DM_Mono',monospace]
                        text-[22px] font-bold text-[#b8964a]
                    ">
                        {stat.value}
                    </p>

                    <p className="text-[11px] text-[#7a9c7e]">
                        {stat.label}
                    </p>
                </div>
            ))}
        </div>
    );
};

export default AdminStats;
