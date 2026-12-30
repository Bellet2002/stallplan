
import React from "react";

interface BottomSheetProps {
    open: boolean;
    onClose: () => void;
    children: React.ReactNode;
    title?: string;
}

const BottomSheet: React.FC<BottomSheetProps> = ({
    open,
    onClose,
    children,
    title,
}) => {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-[200] flex items-end justify-center md:items-center">

            {/* Background overlay */}
            <div
                className="absolute inset-0 bg-black/65"
                onClick={onClose}
                aria-hidden="true"
            />

            {/* Sheet */}
            <div
                role="dialog"
                aria-modal="true"
                aria-label={title || "Dialog"}
                className="
                    relative z-10
                    w-full
                    max-h-[90vh]
                    overflow-y-auto
                    rounded-t-3xl
                    border border-[rgba(184,150,74,0.22)]
                    bg-[#112114]
                    shadow-[0_24px_64px_rgba(0,0,0,0.6)]

                    md:w-[90%]
                    md:max-w-[520px]
                    md:max-h-[85vh]
                    md:rounded-[20px]
                "
            >

                {/* Header */}
                <div className="
                    flex items-center justify-between
                    px-6 pt-5 pb-3
                ">
                    {title ? (
                        <span className="
                            font-['Roboto_Slab',serif]
                            text-[17px]
                            font-bold
                            text-[#e4d9c0]
                        ">
                            {title}
                        </span>
                    ) : (
                        <span />
                    )}

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="
                            flex items-center justify-center
                            rounded-lg
                            p-1
                            text-[#7a9c7e]
                            transition-colors
                            hover:bg-white/10
                            hover:text-[#e4d9c0]
                        "
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M18 6 6 18" />
                            <path d="m6 6 12 12" />
                        </svg>
                    </button>
                </div>

                {/* Content */}
                <div className="px-6 pb-7">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default BottomSheet;
