import type { Member, Subgroup } from "../../stable/types/stableTypes";

interface IAddMemberModalProps {
    open: boolean;
    onClose: () => void;
    subgroups: Subgroup[];
    defaultSubgroupId?: string;
    onAdd: (member: Member) => void;
}