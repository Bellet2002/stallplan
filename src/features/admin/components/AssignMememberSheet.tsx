
import React from "react";

import type { Subgroup, Member } from "../../stable/types/stableTypes";


import { ChevronRight } from "lucide-react";
import Avatar from "../../../components/Avatar";
import BottomSheet from "../../../components/BottomSheet";

interface IAssignMemberSheetProps {
    subgroup: Subgroup;
    allMembers: Member[];
    onAssign: (memberId: string) => void;
    onClose: () => void;
}

const AssignMemberSheet: React.FunctionComponent<IAssignMemberSheetProps> = (props) => {
    const { subgroup, allMembers, onAssign, onClose } = props;

    const candidates = allMembers.filter(member =>
        member.subgroupId === "" ||
        (
            member.groupId === subgroup.groupId &&
            member.subgroupId !== subgroup.id
        )
    );

    return (
        <BottomSheet
            open
            onClose={onClose}
            title={`Lägg till i ${subgroup.name}`}
        >
            {candidates.length === 0 ? (
                <p className="py-4 text-center text-sm text-[#7a9c7e]">
                    Inga tillgängliga ägare. Bjud in nya via Bjud in-fliken.
                </p>
            ) : (
                <div className="flex flex-col gap-2">
                    {candidates.map(member => (
                        <button
                            key={member.id}
                            onClick={() => onAssign(member.id)}
                            className="
                                flex w-full items-center gap-3
                                rounded-xl border border-[rgba(184,150,74,0.12)]
                                bg-[#0c1a0d] p-3 text-left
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
                                    {member.subgroupId
                                        ? "Flytta från annan undergrupp"
                                        : "Ej tilldelad grupp"}
                                </p>
                            </div>

                            <ChevronRight size={16} className="text-[#7a9c7e]" />
                        </button>
                    ))}
                </div>
            )}
        </BottomSheet>
    );
};

export default AssignMemberSheet;
