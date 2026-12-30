import { useState } from "react";
import { Check, Copy, Info } from "lucide-react";
import OnboardingBg from "../../../components/OnboardingBg";

interface IOnboardCreateStableProps {
    onComplete: () => void;
    onBack: () => void;
}

type OnboardingStep = "form" | "groups" | "success";

const OnboardCreateStable: React.FunctionComponent<IOnboardCreateStableProps> = (props) => {
    const { onComplete, onBack } = props;

    const [step, setStep] = useState<OnboardingStep>("form");

    const [stableName, setStableName] = useState("");
    const [groupName, setGroupName] = useState("");

    const [inviteCode] = useState(() => {
        const slug = Math.random().toString(36).slice(2, 5).toUpperCase();
        return `STALLPLAN-${slug}-${new Date().getFullYear()}`;
    });

    const [copied, setCopied] = useState(false);

    // Copy invitation code
    async function handleCopyCode() {
        try {
            await navigator.clipboard.writeText(inviteCode);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch (error) {
            console.error("Could not copy invitation code:", error);
        }
    }

    // Render success screen
    if (step === "success") {
        return (
            <OnboardingBg>
                <div className="mb-7 text-center">
                    <div className="
                        flex h-[72px] w-[72px]
                        items-center justify-center
                        mx-auto mb-[18px]
                        rounded-full
                        border-2 border-[#3d6b47]
                        bg-[#3d6b4722]
                    ">
                        <Check size={34} className="text-[#7cb87a]" />
                    </div>

                    <h1 className="
                        mb-2
                        font-['Roboto_Slab',serif]
                        text-2xl font-bold
                        text-[#e4d9c0]
                    ">
                        {stableName} är redo!
                    </h1>

                    <p className="
                        font-['Lato',sans-serif]
                        text-sm leading-relaxed
                        text-[#7a9c7e]
                    ">
                        Ditt stall är skapat. Dela inbjudningskoden med dina ägare.
                    </p>
                </div>

                {/* Invitation code */}
                <div className="
                    mb-4 rounded-2xl
                    border border-[rgba(184,150,74,0.2)]
                    bg-[#112114]
                    p-[18px_20px]
                ">
                    <p className="
                        mb-2
                        font-['Lato',sans-serif]
                        text-[11px] uppercase tracking-[0.08em]
                        text-[#7a9c7e]
                    ">
                        Inbjudningskod
                    </p>

                    <div className="flex items-center gap-2.5">
                        <p className="
                            flex-1 break-all
                            font-['DM_Mono',monospace]
                            text-[15px] font-bold tracking-wider
                            text-[#b8964a]
                        ">
                            {inviteCode}
                        </p>

                        <button
                            onClick={handleCopyCode}
                            className={`
                                flex shrink-0 items-center gap-1.5
                                rounded-lg border px-3 py-[7px]
                                text-xs font-semibold
                                transition-colors
                                ${copied
                                    ? "border-[#3d6b47] bg-[#3d6b47] text-[#e4d9c0]"
                                    : "border-[#b8964a44] bg-[#b8964a22] text-[#b8964a] hover:bg-[#b8964a33]"
                                }
                            `}
                        >
                            {copied ? <Check size={13} /> : <Copy size={13} />}
                            {copied ? "Kopierat!" : "Kopiera"}
                        </button>
                    </div>
                </div>

                {/* Information */}
                <div className="
                    mb-5 flex items-start gap-2.5
                    rounded-xl border border-[#b8964a22]
                    bg-[#b8964a0a]
                    p-[10px_14px]
                ">
                    <Info size={15} className="mt-0.5 shrink-0 text-[#b8964a]" />

                    <p className="
                        font-['Lato',sans-serif]
                        text-xs leading-relaxed
                        text-[#b8964a]
                    ">
                        Du hittar alltid koden under Admin → Bjud in när du väl är inne i stallet.
                    </p>
                </div>

                <button
                    onClick={onComplete}
                    className="
                        w-full rounded-2xl
                        bg-[#3d6b47] p-3.5
                        font-['Lato',sans-serif]
                        text-[15px] font-bold
                        text-[#e4d9c0]
                        transition-colors
                        hover:bg-[#497c54]
                    "
                >
                    Börja använda StallPlan
                </button>
            </OnboardingBg>
        );
    }

    // Render group creation step
    if (step === "groups") {
        return (
            <OnboardingBg showBack onBack={() => setStep("form")}>
                <div className="mb-6">
                    <p className="
                        mb-1
                        font-['DM_Mono',monospace]
                        text-xs text-[#7a9c7e]
                    ">
                        Steg 2 av 2
                    </p>

                    <h1 className="
                        mb-1.5
                        font-['Roboto_Slab',serif]
                        text-2xl font-bold
                        text-[#e4d9c0]
                    ">
                        Skapa din första grupp
                    </h1>

                    <p className="
                        font-['Lato',sans-serif]
                        text-sm leading-relaxed
                        text-[#7a9c7e]
                    ">
                        Grupper representerar hjordarna i ditt stall, t.ex. Lösdrift eller Paddock.
                        Du kan lägga till fler senare.
                    </p>
                </div>

                <div className="flex flex-col gap-3.5">
                    {/* Group name */}
                    <div>
                        <label className="
                            mb-1.5 block
                            font-['Lato',sans-serif]
                            text-[11px] uppercase tracking-[0.08em]
                            text-[#b8964a]
                        ">
                            Gruppnamn
                        </label>

                        <input
                            value={groupName}
                            onChange={(e) => setGroupName(e.target.value)}
                            placeholder="t.ex. Lösdrift"
                            className="
                                w-full rounded-xl
                                border border-[rgba(184,150,74,0.2)]
                                bg-[#112114]
                                px-3.5 py-3
                                font-['Lato',sans-serif]
                                text-[15px] text-[#e4d9c0]
                                placeholder:text-[#7a9c7e]
                                outline-none
                                transition-colors
                                focus:border-[#b8964a]
                            "
                        />
                    </div>

                    <button
                        onClick={() => setStep("success")}
                        disabled={!groupName.trim()}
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
                        Skapa grupp
                    </button>

                    <button
                        onClick={() => setStep("success")}
                        className="
                            bg-transparent py-1
                            text-center
                            font-['Lato',sans-serif]
                            text-[13px] text-[#7a9c7e]
                            transition-colors
                            hover:text-[#e4d9c0]
                        "
                    >
                        Hoppa över — jag lägger till grupper senare
                    </button>
                </div>
            </OnboardingBg>
        );
    }

    // Render stable creation step
    return (
        <OnboardingBg showBack onBack={onBack}>
            <div className="mb-6">
                <p className="
                    mb-1
                    font-['DM_Mono',monospace]
                    text-xs text-[#7a9c7e]
                ">
                    Steg 1 av 2
                </p>

                <h1 className="
                    mb-1.5
                    font-['Roboto_Slab',serif]
                    text-2xl font-bold
                    text-[#e4d9c0]
                ">
                    Skapa nytt stall
                </h1>

                <p className="
                    font-['Lato',sans-serif]
                    text-sm text-[#7a9c7e]
                ">
                    Fyll i grunduppgifterna för ditt stall
                </p>
            </div>

            <div className="flex flex-col gap-3.5">
                {/* Stable name */}
                <div>
                    <label className="
                        mb-1.5 block
                        font-['Lato',sans-serif]
                        text-[11px] uppercase tracking-[0.08em]
                        text-[#b8964a]
                    ">
                        Stallnamn *
                    </label>

                    <input
                        value={stableName}
                        onChange={(e) => setStableName(e.target.value)}
                        placeholder="t.ex. Stall Beatelund"
                        className="
                            w-full rounded-xl
                            border border-[rgba(184,150,74,0.2)]
                            bg-[#112114]
                            px-3.5 py-3
                            font-['Lato',sans-serif]
                            text-[15px] text-[#e4d9c0]
                            placeholder:text-[#7a9c7e]
                            outline-none
                            transition-colors
                            focus:border-[#b8964a]
                        "
                    />
                </div>

                <button
                    disabled={!stableName.trim()}
                    onClick={() => setStep("groups")}
                    className="
                        mt-1 w-full rounded-2xl p-3.5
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
                    Nästa — Lägg till grupper
                </button>
            </div>
        </OnboardingBg>
    );
};

export default OnboardCreateStable;