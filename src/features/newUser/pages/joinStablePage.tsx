
import { useState } from "react";
import {
    Check,
    Info,
    AlertTriangle,
    QrCode,
} from "lucide-react";
import OnboardingBg from "../../../components/OnboardingBg";
import { CalendarLogo } from "../../../components/CalenderLogo";

interface IOnboardJoinStableProps {
    onComplete: () => void;
    onBack: () => void;
}

type OnboardingStep = "code" | "found" | "success";

// Temporary demo data
const INVITE_CODE = "STALLPLAN-BEA-2026";

const STABLE = {
    name: "Stall Beatelund",
};

const OnboardJoinStable: React.FunctionComponent<IOnboardJoinStableProps> = (props) => {
    const { onComplete, onBack } = props;

    const [step, setStep] = useState<OnboardingStep>("code");
    const [code, setCode] = useState("");
    const [error, setError] = useState("");

    // Search for stable using invitation code
    function handleSearch() {
        if (code.trim().toUpperCase() === INVITE_CODE) {
            setError("");
            setStep("found");
        } else {
            setError("Felaktig kod — kontrollera och försök igen.");
        }
    }

    // Render found stable
    if (step === "found") {
        return (
            <OnboardingBg showBack onBack={() => setStep("code")}>
                <div className="mb-7 text-center">

                    {/* Stable information */}
                    <div className="
                        mb-5 inline-flex items-center gap-3.5
                        rounded-[18px] border border-[rgba(184,150,74,0.22)]
                        bg-[#112114] px-5 py-4
                    ">
                        <CalendarLogo size={38} />

                        <div className="text-left">
                            <p className="
                                font-['Roboto_Slab',serif]
                                text-lg font-bold text-[#e4d9c0]
                            ">
                                {STABLE.name}
                            </p>

                            <p className="
                                mt-0.5 flex items-center gap-1
                                font-['Lato',sans-serif]
                                text-xs text-[#7cb87a]
                            ">
                                <Check size={11} />
                                Aktivt stall
                            </p>
                        </div>
                    </div>

                    <h2 className="
                        mb-2
                        font-['Roboto_Slab',serif]
                        text-[22px] font-bold text-[#e4d9c0]
                    ">
                        Stall hittades!
                    </h2>

                    <p className="
                        font-['Lato',sans-serif]
                        text-sm leading-relaxed text-[#7a9c7e]
                    ">
                        Bekräfta för att skicka in din ansökan om att gå med i stallet.
                    </p>
                </div>

                {/* Approval information */}
                <div className="
                    mb-4 flex items-start gap-2
                    rounded-xl border border-[rgba(184,150,74,0.1)]
                    bg-[#112114] p-3
                ">
                    <Info size={15} className="mt-0.5 shrink-0 text-[#7a9c7e]" />

                    <p className="
                        font-['Lato',sans-serif]
                        text-xs leading-relaxed text-[#7a9c7e]
                    ">
                        En stallansvarig behöver godkänna din ansökan innan du kan se schemat.
                    </p>
                </div>

                <button
                    onClick={() => setStep("success")}
                    className="
                        w-full rounded-2xl bg-[#3d6b47] p-3.5
                        font-['Lato',sans-serif]
                        text-[15px] font-bold text-[#e4d9c0]
                        transition-colors hover:bg-[#497c54]
                    "
                >
                    Bekräfta och ansök
                </button>
            </OnboardingBg>
        );
    }

    // Render success screen
    if (step === "success") {
        return (
            <OnboardingBg>
                <div className="text-center">

                    {/* Success icon */}
                    <div className="
                        mx-auto mb-5 flex h-[72px] w-[72px]
                        items-center justify-center
                        rounded-full border-2 border-[#3d6b47]
                        bg-[#3d6b4722]
                    ">
                        <Check size={34} className="text-[#7cb87a]" />
                    </div>

                    <h1 className="
                        mb-2.5
                        font-['Roboto_Slab',serif]
                        text-2xl font-bold text-[#e4d9c0]
                    ">
                        Ansökan skickad!
                    </h1>

                    <p className="
                        mb-7
                        font-['Lato',sans-serif]
                        text-sm leading-relaxed text-[#7a9c7e]
                    ">
                        Du har ansökt om att gå med i{" "}
                        <strong className="text-[#e4d9c0]">
                            {STABLE.name}
                        </strong>.
                        <br />
                        En administratör behöver godkänna dig.
                    </p>

                    {/* Demo information */}
                    <div className="
                        mb-6 flex items-start gap-2.5
                        rounded-xl border border-[#b8964a33]
                        bg-[#b8964a0d] p-3 text-left
                    ">
                        <Info size={16} className="mt-0.5 shrink-0 text-[#b8964a]" />

                        <p className="
                            font-['Lato',sans-serif]
                            text-xs leading-relaxed text-[#b8964a]
                        ">
                            <strong>Demo:</strong> Du får tillgång direkt.
                            I en produktionsmiljö väntar du på godkännande.
                        </p>
                    </div>

                    <button
                        onClick={onComplete}
                        className="
                            w-full rounded-2xl bg-[#3d6b47] p-3.5
                            font-['Lato',sans-serif]
                            text-[15px] font-bold text-[#e4d9c0]
                            transition-colors hover:bg-[#497c54]
                        "
                    >
                        Fortsätt till StallPlan
                    </button>
                </div>
            </OnboardingBg>
        );
    }

    // Render invitation code step
    return (
        <OnboardingBg showBack onBack={onBack}>
            <div className="mb-6">
                <h1 className="
                    mb-1.5
                    font-['Roboto_Slab',serif]
                    text-2xl font-bold text-[#e4d9c0]
                ">
                    Gå med i ett stall
                </h1>

                <p className="
                    font-['Lato',sans-serif]
                    text-sm text-[#7a9c7e]
                ">
                    Ange inbjudningskoden du fått av din stallansvarig
                </p>
            </div>

            <div className="flex flex-col gap-3.5">

                {/* Invitation code input */}
                <div>
                    <label className="
                        mb-1.5 block
                        font-['Lato',sans-serif]
                        text-[11px] uppercase tracking-[0.08em]
                        text-[#b8964a]
                    ">
                        Inbjudningskod
                    </label>

                    <input
                        value={code}
                        onChange={(e) => {
                            setCode(e.target.value);
                            setError("");
                        }}
                        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                        placeholder="t.ex. STALLPLAN-BEA-2026"
                        className={`
                            w-full rounded-xl border
                            bg-[#112114] px-3.5 py-3
                            font-['DM_Mono',monospace]
                            text-sm tracking-wider text-[#e4d9c0]
                            outline-none transition-colors
                            placeholder:text-[#7a9c7e]
                            ${error
                                ? "border-[rgba(196,122,90,0.5)]"
                                : "border-[rgba(184,150,74,0.2)] focus:border-[#b8964a]"
                            }
                        `}
                    />

                    {error && (
                        <p className="
                            mt-1.5 flex items-center gap-1.5
                            font-['Lato',sans-serif]
                            text-xs text-[#c47a5a]
                        ">
                            <AlertTriangle size={12} />
                            {error}
                        </p>
                    )}
                </div>

                {/* QR code button - future functionality */}
                <button
                    type="button"
                    disabled
                    className="
                        flex w-full items-center justify-center gap-2
                        rounded-xl border border-dashed
                        border-[rgba(184,150,74,0.22)]
                        bg-transparent p-[11px]
                        font-['Lato',sans-serif]
                        text-[13px] text-[#7a9c7e]
                        disabled:cursor-not-allowed
                    "
                >
                    <QrCode size={15} />
                    Skanna QR-kod (kräver kamera)
                </button>

                {/* Search button */}
                <button
                    onClick={handleSearch}
                    disabled={!code.trim()}
                    className="
                        w-full rounded-2xl p-3.5
                        font-['Lato',sans-serif]
                        text-[15px] font-bold
                        transition-colors
                        disabled:cursor-not-allowed
                        disabled:bg-[#1a2c1c]
                        disabled:text-[#7a9c7e]
                        enabled:bg-[#3d6b47]
                        enabled:text-[#e4d9c0]
                        enabled:hover:bg-[#497c54]
                    "
                >
                    Sök stall
                </button>

                {/* Demo invitation code */}
                <p className="
                    text-center
                    font-['Lato',sans-serif]
                    text-xs text-[#7a9c7e]
                ">
                    Demo-kod:{" "}
                    <span className="
                        font-['DM_Mono',monospace]
                        text-[#b8964a]
                    ">
                        {INVITE_CODE}
                    </span>
                </p>
            </div>
        </OnboardingBg>
    );
};

export default OnboardJoinStable;
