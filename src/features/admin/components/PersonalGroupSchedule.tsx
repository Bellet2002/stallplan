
import React, { useState } from "react";

import type {
    Group,
    Member,
} from "../../stable/types/stableTypes";

import {
    Info,
    Plus,
    ChevronLeft,
    ChevronRight,
    Pencil,
    Check,
} from "lucide-react";

import BottomSheet from "../../../components/BottomSheet";
import Avatar from "../../../components/Avatar";

interface IPersonalGroupScheduleProps {
    group: Group;
    members: Member[];
    allMembers: Member[];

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
}

const PersonalGroupSchedule: React.FunctionComponent<IPersonalGroupScheduleProps> = (props) => {

    // Move the existing PersonalGroupSchedule implementation here.
    // Keep its state, helpers, schedule rendering and bottom sheets.

    return (
        // Existing schedule JSX
        <></>
    );
};

export default PersonalGroupSchedule;
