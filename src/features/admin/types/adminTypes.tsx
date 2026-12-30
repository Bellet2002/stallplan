
import {
    Group,
    Subgroup,
    Member,
    StableEvent,
    GroupManager,
} from "../../../types/stableTypes";

export interface IAdminOverviewProps {
    groups: Group[];
    subgroups: Subgroup[];
    events: StableEvent[];
    groupManagers: GroupManager[];
    members: Member[];
}

export interface IAdminGroupsProps {
    groups: Group[];
    subgroups: Subgroup[];
    extraMembers: Member[];
    groupManagers: GroupManager[];

    onGroupsChange: (groups: Group[]) => void;
    onSubgroupsChange: (subgroups: Subgroup[]) => void;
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

    onRenameGroup: (
        groupId: string,
        newName: string
    ) => void;
}

export interface IAdminMembersProps {
    subgroups: Subgroup[];
    members: Member[];
}

export interface IAdminEventsProps {
    events: StableEvent[];
    subgroups: Subgroup[];
    onAdd: (event: StableEvent) => void;
}
