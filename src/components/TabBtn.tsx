import React from "react";

interface TabBtnProps {
    active: boolean;
    onClick: () => void;
    icon: React.ReactNode;
    label: string;
}

const TabBtn: React.FC<TabBtnProps> = ({
    active,
    onClick,
    icon,
    label,
}) => {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`
                flex flex-1 flex-col items-center justify-center
                gap-[3px]
                border-none bg-transparent
                px-1 py-2
                transition-colors duration-150
                ${active ? "text-[#b8964a]" : "text-[#7a9c7e]"}
            `}
        >
            {icon}

            <span className={`
                font-['Lato',sans-serif]
                text-[10px]
                ${active ? "font-bold" : "font-medium"}
            `}>
                {label}
            </span>
        </button>
    );
};

export default TabBtn;