
import React, { useState } from "react";

import type {
    IAdminGroupsProps,
} from "../types/adminTypes";

import GroupCard from "../components/GroupCard";

import { Plus } from "lucide-react";
import SectionLabel from "../../../components/SectionLabel";
import { MEMBERS } from "../../stable/data/mockStableData";
import type { Subgroup, Group } from "../../stable/types/stableTypes";
import AssignMemberSheet from "../components/AssignMememberSheet";
import NewGroupModal from "../components/NewGroupModel";

const AdminGroups: React.FunctionComponent<IAdminGroupsProps> = (props) => {
    const {
        groups,
        subgroups,
        extraMembers,
        groupManagers,
        onGroupsChange,
        onSubgroupsChange,
        onManagersChange,
        onAssignMember,
        onAddStaff,
        onRenameGroup,
    } = props;

    const [showNewGroup, setShowNewGroup] = useState(false);
    const [assignTarget, setAssignTarget] = useState<Subgroup | null>(null);

    const allMembers = [...MEMBERS, ...extraMembers];

    function handleAddGroup(group: Group, newSubgroups: Subgroup[]) {
        onGroupsChange([...groups, group]);
        onSubgroupsChange([...subgroups, ...newSubgroups]);
    }

    return (
        <div className="flex flex-col gap-4 p-4">

            {/* Header */}
            <div className="flex items-center justify-between">
                <SectionLabel>Grupper</SectionLabel>

                <button
                    onClick={() => setShowNewGroup(true)}
                    className="
                        flex items-center gap-1.5 rounded-lg
                        border border-[#3d6b4766]
                        bg-[#3d6b4733] px-3 py-1.5
                        text-sm text-[#7cb87a]
                    "
                >
                    <Plus size={14} />
                    Ny grupp
                </button>
            </div>

            {/* Group cards */}
            {groups.map(group => (
                <GroupCard
                    key={group.id}
                    group={group}
                    subgroups={subgroups.filter(
                        subgroup => subgroup.groupId === group.id
                    )}
                    members={allMembers.filter(
                        member => member.groupId === group.id
                    )}
                    manager={groupManagers.find(
                        manager => manager.groupId === group.id
                    )}
                    groupManagers={groupManagers}
                    onManagersChange={onManagersChange}
                    onAssignMember={onAssignMember}
                    onAddStaff={onAddStaff}
                    onRenameGroup={onRenameGroup}
                    onAssignSubgroup={setAssignTarget}
                    allMembers={allMembers}
                />
            ))}

            {/* Modals */}
            <NewGroupModal
                open={showNewGroup}
                onClose={() => setShowNewGroup(false)}
                onAdd={handleAddGroup}
            />

            {assignTarget && (
                <AssignMemberSheet
                    subgroup={assignTarget}
                    allMembers={allMembers}
                    onAssign={(memberId) => {
                        onAssignMember(
                            memberId,
                            assignTarget.id,
                            assignTarget.groupId
                        );
                        setAssignTarget(null);
                    }}
                    onClose={() => setAssignTarget(null)}
                />
            )}
        </div>
    );
};

export default AdminGroups;
