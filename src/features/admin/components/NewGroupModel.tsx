
import React, { useState } from "react";



import BottomSheet from "../../../components/BottomSheet";
import { STABLE, GROUP_COLOR_PALETTE } from "../../stable/data/mockStableData";
import type { Group, Subgroup } from "../../stable/types/stableTypes";

interface INewGroupModalProps {
    open: boolean;
    onClose: () => void;
    onAdd: (group: Group, subgroups: Subgroup[]) => void;
}

const NewGroupModal: React.FunctionComponent<INewGroupModalProps> = (props) => {
    const { open, onClose, onAdd } = props;

    const [name, setName] = useState("");
    const [sgNames, setSgNames] = useState<string[]>(["", ""]);
    const [groupType, setGroupType] = useState<"standard" | "personal">("standard");

    function addSg() {
        setSgNames(prev => [...prev, ""]);
    }

    function removeSg(index: number) {
        setSgNames(prev => prev.filter((_, i) => i !== index));
    }

    function updateSg(index: number, value: string) {
        setSgNames(prev =>
            prev.map((item, i) => i === index ? value : item)
        );
    }

    function handleCreate() {
        if (!name.trim()) return;

        const groupId = `group-${Date.now()}`;

        const group: Group = {
            id: groupId,
            name: name.trim(),
            stableId: STABLE.id,
            groupType,
        };

        const newSubgroups: Subgroup[] = sgNames
            .filter(item => item.trim())
            .map((item, index) => ({
                id: `${groupId}-sg-${index}`,
                name: item.trim(),
                groupId,
                color: GROUP_COLOR_PALETTE[
                    index % GROUP_COLOR_PALETTE.length
                ],
            }));

        onAdd(group, newSubgroups);
        handleClose();
    }

    function handleClose() {
        setName("");
        setSgNames(["", ""]);
        setGroupType("standard");
        onClose();
    }

    return (
        <BottomSheet
            open={open}
            onClose={handleClose}
            title="Ny grupp" children={undefined}        >
            {/* Move the existing form JSX here. */}
        </BottomSheet>
    );
};

export default NewGroupModal;
