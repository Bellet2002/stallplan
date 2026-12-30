
export type Role = "user" | "admin";

export type OnboardStep = "choose" | "create" | "join";

export type UserTab = "overview" | "calendar" | "manage" | "settings";

export type AdminTab = "overview" | "groups" | "members" | "events" | "invite";

export type StableEventType = "farrier" | "vet" | "trainer" | "other";

export type TradeStep = "choose" | "give-member" | "swap-member" | "swap-slot";


export interface Group {
    id: string;
    name: string;
    stableId: string;
    groupType?: "personal" | "standard";
}

export interface Subgroup {
    id: string;
    name: string;
    groupId: string;
    color: string;
}

export interface Member {
    id: string;
    initials: string;
    name: string;
    subgroupId: string;
    groupId: string;
}

export interface FeedingSlot {
    id: string;
    date: string;
    slotLabel: string;
    time: string;
    memberId: string;
    groupId: string;
}

export interface WaterWeek {
    id: string;
    weekStart: string;
    weekEnd: string;
    memberId: string;
    subgroupId: string;
}

export interface StableEvent {
    id: string;
    title: string;
    date: string;
    time: string;
    type: StableEventType;
    subgroupIds: string[];
    notes?: string;
    addedByMemberId?: string;
}

export interface GroupManager {
    groupId: string;
    memberId: string;
}

export interface Stable {
    id: string;
    name: string;
}

export interface FeedingScheduleItem {
    label: string;
    time: string;
    icon: string;
}
