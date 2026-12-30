import React from "react";

interface SectionLabelProps {
    children: React.ReactNode;
}

const SectionLabel: React.FC<SectionLabelProps> = ({ children }) => {
    return (
        <p className="
            mb-2
            font-['Roboto_Slab',serif]
            text-[11px]
            font-bold
            uppercase
            tracking-[0.12em]
            text-[#b8964a]
        ">
            {children}
        </p>
    );
};

export default SectionLabel;