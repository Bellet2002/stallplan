
import React, { useState } from "react";

import type { IAdminEventsProps } from "../types/adminTypes";

import { Plus, Info } from "lucide-react";

import { fmtLong } from "../../stable/utils/dateUtils";
import EventTypeBadge from "../../../components/EventTypeBadge";
import SectionLabel from "../../../components/SectionLabel";
import SubgroupPill from "../../../components/SubgroupPill";

const AdminEvents: React.FunctionComponent<IAdminEventsProps> = (props) => {
    const { events, subgroups, onAdd } = props;

    const [showAdd, setShowAdd] = useState(false);

    const adminEvents = events
        .filter(event => !event.addedByMemberId)
        .sort((a, b) => a.date.localeCompare(b.date));

    return (
        <div className="p-4">

            {/* Header */}
            <div className="mb-3 flex items-center justify-between">
                <SectionLabel>Evenemang</SectionLabel>

                <button
                    onClick={() => setShowAdd(true)}
                    className="
                        flex items-center gap-1.5 rounded-lg
                        border border-[#3d6b4766]
                        bg-[#3d6b4733] px-3 py-1.5
                        text-sm text-[#7cb87a]
                    "
                >
                    <Plus size={14} />
                    Lägg till
                </button>
            </div>

            {/* Information */}
            <div className="
                mb-3 flex gap-2 rounded-xl
                border border-[#b8964a33]
                bg-[#b8964a14] p-3
            ">
                <Info size={16} className="shrink-0 text-[#b8964a]" />

                <p className="text-xs text-[#b8964a]">
                    Evenemang tillagda av ägare (t.ex. träningar)
                    hanteras internt och visas ej här.
                </p>
            </div>

            {/* Events */}
            <div className="flex flex-col gap-2">
                {adminEvents.map(event => (
                    <div
                        key={event.id}
                        className="
                            rounded-xl border border-[rgba(184,150,74,0.12)]
                            bg-[#112114] p-3.5
                        "
                    >
                        <div className="mb-1 flex items-start justify-between">
                            <p className="text-[15px] font-bold text-[#e4d9c0]">
                                {event.title}
                            </p>

                            <EventTypeBadge type={event.type} />
                        </div>

                        <p className="mb-1 text-sm text-[#7a9c7e]">
                            {fmtLong(event.date)} kl {event.time}
                        </p>

                        <div className="flex flex-wrap gap-1">
                            {event.subgroupIds.map((id: any) => {
                                const subgroup = subgroups.find(
                                    item => item.id === id
                                );

                                return subgroup ? (
                                    <SubgroupPill
                                        key={id}
                                        subgroup={subgroup}
                                    />
                                ) : null;
                            })}
                        </div>

                        {event.notes && (
                            <p className="mt-1.5 text-xs italic text-[#7a9c7e]">
                                {event.notes}
                            </p>
                        )}
                    </div>
                ))}

                {adminEvents.length === 0 && (
                    <p className="text-sm text-[#7a9c7e]">
                        Inga evenemang inlagda ännu.
                    </p>
                )}
            </div>

            <AddEventModal
                open={showAdd}
                onClose={() => setShowAdd(false)}
                onAdd={onAdd}
            />
        </div>
    );
};

export default AdminEvents;
