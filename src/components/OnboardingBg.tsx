
import { type ReactNode } from "react";
import { ChevronLeft } from "lucide-react";

interface IOnboardingBgProps {
    children: ReactNode;
    showBack?: boolean;
    onBack?: () => void;
}

const OnboardingBg: React.FunctionComponent<IOnboardingBgProps> = (props) => {
    const { children, showBack = false, onBack } = props;

    return (
        <div className="
            relative flex min-h-screen
            items-center justify-center
            overflow-hidden bg-[#0c1a0d] p-6
        ">
            {/* Top background gradient */}
            <div className="
                pointer-events-none absolute inset-0
                bg-[radial-gradient(ellipse_80%_45%_at_50%_0%,#1e3d22_0%,transparent_70%)]
            " />

            {/* Bottom background gradient */}
            <div className="
                pointer-events-none absolute bottom-0
                left-0 right-0 h-[40%]
                bg-[radial-gradient(ellipse_100%_60%_at_50%_120%,#1a2e1c,transparent)]
            " />

            {/* Background grid */}
            <div className="
                pointer-events-none absolute inset-0 opacity-[0.04]
                bg-[linear-gradient(rgba(184,150,74,1)_1px,transparent_1px),linear-gradient(90deg,rgba(184,150,74,1)_1px,transparent_1px)]
                bg-[size:40px_40px]
            " />

            {/* Back button */}
            {showBack && onBack && (
                <button
                    onClick={onBack}
                    className="
                        absolute left-5 top-5
                        flex items-center gap-1.5
                        rounded-lg px-2 py-1.5
                        font-['Lato',sans-serif]
                        text-sm text-[#7a9c7e]
                        transition-colors
                        hover:text-[#e4d9c0]
                    "
                >
                    <ChevronLeft size={18} />
                    Tillbaka
                </button>
            )}

            {/* Content */}
            <div className="relative w-full max-w-[380px]">
                {children}
            </div>
        </div>
    );
};

export default OnboardingBg;
