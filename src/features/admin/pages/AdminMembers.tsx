
import React from "react";

import type { IAdminMembersProps } from "../types/adminTypes";

import Avatar from "../../../components/Avatar";
import SectionLabel from "../../../components/SectionLabel";
import SubgroupPill from "../../../components/SubgroupPill";


const AdminMembers: React.FunctionComponent<IAdminMembersProps> = (props) => {
    const { subgroups, members } = props;

    return (
        <div className="p-4">
            <SectionLabel>Alla ägare</SectionLabel>

            <div className="mt-2 flex flex-col gap-2">
                {members.map(member => {
                    const subgroup = subgroups.find(
                        item => item.id === member.subgroupId
                    );

                    return (
                        <div
                            key={member.id}
                            className="
                                flex items-center gap-3
                                rounded-xl border border-[rgba(184,150,74,0.1)]
                                bg-[#112114] px-3.5 py-3
                            "
                        >
                            <Avatar
                                initials={member.initials}
                                size="sm"
                            />

                            <div className="flex-1">
                                <p className="text-sm font-semibold text-[#e4d9c0]">
                                    {member.name}
                                </p>

                                <p className="text-xs text-[#7a9c7e]">
                                    {member.initials}
                                </p>
                            </div>

                            {subgroup && (
                                <SubgroupPill subgroup={subgroup} />
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default AdminMembers;
