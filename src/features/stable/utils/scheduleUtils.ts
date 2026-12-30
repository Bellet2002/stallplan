
import type { Member, WaterWeek, FeedingSlot, FeedingScheduleItem } from "../types/stableTypes";


import { addDays } from "./dateUtils";

export function waterWeekForDate(
    ds: string,
    subgroupId: string,
    waterWeeks: WaterWeek[]
): WaterWeek | undefined {
    return waterWeeks.find(
        w =>
            w.subgroupId === subgroupId &&
            w.weekStart <= ds &&
            w.weekEnd >= ds
    );
}

export function activeUserWaterWeek(
    userId: string,
    waterWeeks: WaterWeek[],
    today: string
): WaterWeek | undefined {
    return waterWeeks.find(
        w =>
            w.memberId === userId &&
            w.weekStart <= today &&
            w.weekEnd >= today
    );
}

export function generateFeedings(
    members: Member[],
    schedule: FeedingScheduleItem[],
    startDate: string,
    numberOfDays: number
): FeedingSlot[] {
    const slots: FeedingSlot[] = [];

    if (members.length === 0) {
        return slots;
    }

    for (let d = 0; d < numberOfDays; d++) {
        const date = addDays(startDate, d);

        schedule.forEach((slot, si) => {
            const memberIdx =
                (d * schedule.length + si) % members.length;

            const member = members[memberIdx];

            slots.push({
                id: `feeding-${date}-${slot.label}`,
                date,
                slotLabel: slot.label,
                time: slot.time,
                memberId: member.id,
                groupId: member.groupId,
            });
        });
    }

    return slots;
}
