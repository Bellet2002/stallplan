
import React, { useState } from "react";

import type {
    Group,
    Subgroup,
    Member,
    GroupManager,
} from "../../stable/types/stableTypes";

import PersonalGroupSchedule from "./PersonalGroupSchedule";
import { Check, Pencil, ShieldCheck, X } from "lucide-react";
import Avatar from "../../../components/Avatar";
import SectionLabel from "../../../components/SectionLabel";


interface IGroupCardProps {
    group: Group;
    subgroups: Subgroup[];
    members: Member[];
    allMembers: Member[];
    manager?: GroupManager;
    groupManagers: GroupManager[];

    onManagersChange: (managers: GroupManager[]) => void;
    onAssignMember: (
        memberId: string,
        subgroupId: string,
        groupId: string
    ) => void;
    onAddStaff: (
        name: string,
        initials: string,
        groupId: string
    ) => void;
    onRenameGroup: (groupId: string, newName: string) => void;
    onAssignSubgroup: (subgroup: Subgroup) => void;
}

const GroupCard: React.FunctionComponent<IGroupCardProps> = (props) => {
    const {
        group,
        subgroups,
        members,
        allMembers,
        manager,
        groupManagers,
        onManagersChange,
        onAssignMember,
        onAddStaff,
        onRenameGroup,
        onAssignSubgroup,
    } = props;

    const [showManagerPicker, setShowManagerPicker] = useState(false);
    const [editingName, setEditingName] = useState(false);
    const [groupName, setGroupName] = useState(group.name);

    const managerMember = manager
        ? allMembers.find(member => member.id === manager.memberId)
        : undefined;

    function handleRename() {
        if (!groupName.trim()) return;

        onRenameGroup(group.id, groupName.trim());
        setEditingName(false);
    }

    function handleSetManager(memberId: string) {
        const updatedManagers = groupManagers.filter(
            item => item.groupId !== group.id
        );

        onManagersChange([
            ...updatedManagers,
            { groupId: group.id, memberId },
        ]);

        setShowManagerPicker(false);
    }

    return (
        <div className="
            overflow-hidden rounded-xl
            border border-[rgba(184,150,74,0.12)]
            bg-[#112114]
        ">

            {/* Group header */}
            <div className="flex items-center justify-between gap-2 p-3.5">

                {editingName ? (
                    <div className="flex flex-1 gap-2">
                        <input
                            value={groupName}
                            onChange={e => setGroupName(e.target.value)}
                            onKeyDown={e => {
                                if (e.key === "Enter") handleRename();
                                if (e.key === "Escape") setEditingName(false);
                            }}
                            className="
                                min-w-0 flex-1 rounded-lg
                                border border-[#b8964a44]
                                bg-[#0c1a0d] px-2 py-1.5
                                text-[#e4d9c0]
                            "
                        />

                        <button onClick={handleRename}>
                            <Check size={16} />
                        </button>

                        <button onClick={() => setEditingName(false)}>
                            <X size={16} />
                        </button>
                    </div>
                ) : (
                    <div className="flex flex-1 items-center gap-2">
                        <h3 className="
                            font-['Roboto_Slab',serif]
                            text-base font-bold text-[#e4d9c0]
                        ">
                            {group.name}
                        </h3>

                        {group.groupType === "personal" && (
                            <span className="rounded-full bg-[#b8964a22] px-2 py-0.5 text-[11px] text-[#b8964a]">
                                Personal
                            </span>
                        )}

                        <button onClick={() => setEditingName(true)}>
                            <Pencil size={13} className="text-[#7a9c7e]" />
                        </button>
                    </div>
                )}

                <button
                    onClick={() => setShowManagerPicker(prev => !prev)}
                    className="
                        flex shrink-0 items-center gap-1.5
                        rounded-lg border border-[#b8964a33]
                        bg-[#b8964a18] px-2.5 py-1.5
                        text-xs text-[#b8964a]
                    "
                >
                    <ShieldCheck size={13} />
                    {managerMember
                        ? managerMember.name.split(" ")[0]
                        : "Välj ansvarig"}
                </button>
            </div>

            {/* Manager selection */}
            {showManagerPicker && (
                <div className="border-t border-[rgba(184,150,74,0.1)] bg-[#0c1a0d] p-3.5">
                    <SectionLabel>Välj gruppansvarig</SectionLabel>

                    <div className="mt-2 flex flex-col gap-1.5">
                        {members.map(member => (
                            <button
                                key={member.id}
                                onClick={() => handleSetManager(member.id)}
                                className="
                                    flex items-center gap-2.5 rounded-lg
                                    bg-[#112114] p-2.5 text-left
                                "
                            >
                                <Avatar
                                    initials={member.initials}
                                    size="sm"
                                />

                                <span className="flex-1 text-sm text-[#e4d9c0]">
                                    {member.name}
                                </span>

                                {manager?.memberId === member.id && (
                                    <Check size={14} className="text-[#b8964a]" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Subgroups */}
            {subgroups.map(subgroup => {
                const subgroupMembers = members.filter(
                    member => member.subgroupId === subgroup.id
                );

                return (
                    <div
                        key={subgroup.id}
                        className="border-t border-[rgba(184,150,74,0.08)]"
                    >
                        <div
                            className="flex items-center gap-2 px-3.5 py-2"
                            style={{ backgroundColor: `${subgroup.color}0d` }}
                        >
                            <div
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: subgroup.color }}
                            />

                            <span
                                className="text-sm font-bold"
                                style={{ color: subgroup.color }}
                            >
                                {subgroup.name}
                            </span>

                            <span className="ml-auto text-xs text-[#7a9c7e]">
                                {subgroupMembers.length} st
                            </span>

                            <button
                                onClick={() => onAssignSubgroup(subgroup)}
                                className="text-xs text-[#7cb87a]"
                            >
                                + Lägg till
                            </button>
                        </div>

                        {subgroupMembers.map(member => (
                            <div
                                key={member.id}
                                className="flex items-center gap-2.5 border-t border-[rgba(184,150,74,0.05)] px-3.5 py-2"
                            >
                                <Avatar
                                    initials={member.initials}
                                    size="sm"
                                />

                                <span className="flex-1 text-sm text-[#e4d9c0]">
                                    {member.name}
                                </span>
                            </div>
                        ))}
                    </div>
                );
            })}

            {/* Personal schedule */}
            {group.groupType === "personal" && (
                <div className="border-t border-[rgba(184,150,74,0.08)] p-3">
                    <PersonalGroupSchedule
                        group={group}
                        members={members}
                        allMembers={allMembers}
                        onAssignMember={onAssignMember}
                        onAddStaff={onAddStaff}
                    />
                </div>
            )}
        </div>
    );
};

export default GroupCard;
