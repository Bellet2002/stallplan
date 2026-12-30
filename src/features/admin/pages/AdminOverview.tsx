
import React from "react";

import type {
    IAdminOverviewProps,
} from "../types/adminTypes";

import AdminStats from "../components/AdminStats";
import GroupCard from "../components/GroupCard";
import SectionLabel from "../../../components/SectionLabel";
import { STABLE } from "../../stable/data/mockStableData";
import { fmtLong, getToday } from "../../stable/utils/dateUtils";



const AdminOverview: React.FunctionComponent<IAdminOverviewProps> = (props) => {
    const { groups, subgroups, events, groupManagers, members } = props;

    const adminEvents = events
        .filter(event => !event.addedByMemberId)
        .filter(event => event.date >= TODAY)
        .sort((a, b) => a.date.localeCompare(b.date));
    
    const TODAY = getToday();

    return (
        <div className="flex flex-col gap-5 p-4">

            {/* Stable overview */}
            <div className="
                rounded-xl border border-[rgba(184,150,74,0.18)]
                bg-[#112114] p-4
            ">
                <h2 className="
                    font-['Roboto_Slab',serif]
                    text-xl font-bold text-[#e4d9c0]
                ">
                    {STABLE.name}
                </h2>

                <AdminStats
                    groupCount={groups.length}
                    horseCount={members.length}
                    ownerCount={members.length}
                    subgroupCount={subgroups.length}
                />
            </div>

            {/* Group summaries */}
            <div className="flex flex-col gap-3">
                <SectionLabel>Stallets grupper</SectionLabel>

                {groups.map(group => (
                    <GroupCard
                        {...props}
                        key={group.id}
                        group={group}
                        allMembers={members}
                        groupManagers={groupManagers}
                        subgroups={subgroups.filter(
                            subgroup => subgroup.groupId === group.id
                        )}
                        members={members.filter(
                            member => member.groupId === group.id
                        )}
                        manager={groupManagers.find(
                            manager => manager.groupId === group.id
                        )}
                        onManagersChange={() => undefined}
                        onAssignMember={() => undefined}
                        onAddStaff={() => undefined}
                        onRenameGroup={() => undefined}
                        onAssignSubgroup={() => undefined}
                    />
                ))}
            </div>

            {/* Upcoming events */}
            <div className="
                rounded-xl border border-[rgba(184,150,74,0.12)]
                bg-[#112114] p-4
            ">
                <SectionLabel>Kommande evenemang</SectionLabel>

                <div className="mt-3 flex flex-col gap-2">
                    {adminEvents.length === 0 ? (
                        <p className="text-sm text-[#7a9c7e]">
                            Inga kommande evenemang.
                        </p>
                    ) : (
                        adminEvents.map(event => (
                            <div
                                key={event.id}
                                className="rounded-lg bg-[#0c1a0d] p-3"
                            >
                                <p className="font-bold text-[#e4d9c0]">
                                    {event.title}
                                </p>

                                <p className="text-xs text-[#7a9c7e]">
                                    {fmtLong(event.date)} kl {event.time}
                                </p>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminOverview;
