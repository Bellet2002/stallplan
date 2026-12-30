
import type {
    Stable,
    Group,
    Subgroup,
    Member,
    FeedingScheduleItem,
    WaterWeek,
    StableEvent,
    GroupManager,
} from "../types/stableTypes";

export const STABLE: Stable = {
    id: "beatelund",
    name: "Stall Beatelund",
};

export const INITIAL_GROUPS: Group[] = [
    { id: "losdrift", name: "Lösdrift", stableId: "beatelund" },
];

export const INITIAL_SUBGROUPS: Subgroup[] = [
    {
        id: "losdrift-sto",
        name: "Lösdrift-Sto",
        groupId: "losdrift",
        color: "#7cb87a",
    },
    {
        id: "losdrift-valack",
        name: "Lösdrift-Valack",
        groupId: "losdrift",
        color: "#c4a35a",
    },
];

export const MEMBERS: Member[] = [
    { id: "sarah", initials: "SH", name: "Sarah Hansson", subgroupId: "losdrift-sto", groupId: "losdrift" },
    { id: "emma", initials: "EK", name: "Emma Karlsson", subgroupId: "losdrift-sto", groupId: "losdrift" },
    { id: "maria", initials: "ML", name: "Maria Lindqvist", subgroupId: "losdrift-sto", groupId: "losdrift" },
    { id: "anna", initials: "AB", name: "Anna Bergström", subgroupId: "losdrift-sto", groupId: "losdrift" },
    { id: "johan", initials: "JE", name: "Johan Eriksson", subgroupId: "losdrift-valack", groupId: "losdrift" },
    { id: "lars", initials: "LN", name: "Lars Nilsson", subgroupId: "losdrift-valack", groupId: "losdrift" },
    { id: "peter", initials: "PS", name: "Peter Svensson", subgroupId: "losdrift-valack", groupId: "losdrift" },
];

export const FEEDING_SCHEDULE: FeedingScheduleItem[] = [
    { label: "Frukost", time: "07:00", icon: "sun" },
    { label: "Lunch", time: "12:00", icon: "utensils" },
    { label: "Mellanmål", time: "15:00", icon: "coffee" },
    { label: "Middag", time: "18:00", icon: "moon" },
];

export const INITIAL_WATER_WEEKS: WaterWeek[] = [
    { id: "ww-sto-1", weekStart: "2026-06-22", weekEnd: "2026-06-28", memberId: "sarah", subgroupId: "losdrift-sto" },
    { id: "ww-sto-2", weekStart: "2026-06-29", weekEnd: "2026-07-05", memberId: "emma", subgroupId: "losdrift-sto" },
    { id: "ww-sto-3", weekStart: "2026-07-06", weekEnd: "2026-07-12", memberId: "maria", subgroupId: "losdrift-sto" },
    { id: "ww-val-1", weekStart: "2026-06-22", weekEnd: "2026-06-28", memberId: "johan", subgroupId: "losdrift-valack" },
    { id: "ww-val-2", weekStart: "2026-06-29", weekEnd: "2026-07-05", memberId: "lars", subgroupId: "losdrift-valack" },
];

export const INITIAL_STABLE_EVENTS: StableEvent[] = [
    {
        id: "ev-1",
        title: "Hovslagare",
        date: "2026-06-25",
        time: "10:00",
        type: "farrier",
        subgroupIds: ["losdrift-sto", "losdrift-valack"],
        notes: "Alla hästar ska vara inne kl 09:30",
    },
    {
        id: "ev-2",
        title: "Veterinär",
        date: "2026-07-02",
        time: "13:00",
        type: "vet",
        subgroupIds: ["losdrift-sto"],
        notes: "Hälsokontroll stona",
    },
    {
        id: "ev-3",
        title: "Vaccinationsrunda",
        date: "2026-07-15",
        time: "09:00",
        type: "vet",
        subgroupIds: ["losdrift-sto", "losdrift-valack"],
    },
];

export const INITIAL_GROUP_MANAGERS: GroupManager[] = [
    { groupId: "losdrift", memberId: "sarah" },
];

export const GROUP_COLOR_PALETTE = [
    "#7cb87a",
    "#c4a35a",
    "#5a8fc4",
    "#b87c9f",
    "#7ab8b0",
    "#c47a5a",
];
