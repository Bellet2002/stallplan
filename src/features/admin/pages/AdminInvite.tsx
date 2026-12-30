
import React, { useState } from "react";

import { Check, Copy, Info, QrCode, RefreshCw } from "lucide-react";


import { STABLE } from "../../stable/data/mockStableData";
import SectionLabel from "../../../components/SectionLabel";

const INVITE_CODE = "STALLPLAN-BEA-2026";
const INVITE_URL = "stallplan.app/join/bea2026";

const AdminInvite: React.FunctionComponent = () => {
    const [copied, setCopied] = useState(false);

    async function handleCopyCode() {
        try {
            await navigator.clipboard.writeText(INVITE_CODE);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            console.error("Could not copy invitation code:", error);
        }
    }

    return (
        <div className="flex flex-col gap-5 p-4">

            {/* Header */}
            <div>
                <SectionLabel>Bjud in till stallet</SectionLabel>

                <p className="text-[13px] text-[#7a9c7e]">
                    Dela QR-koden eller koden nedan med nya ägare.
                    De anger koden i appen för att ansluta till {STABLE.name}.
                </p>
            </div>

            {/* QR code */}
            <div className="
                flex flex-col items-center gap-4
                rounded-2xl border border-[rgba(184,150,74,0.18)]
                bg-[#112114] px-4 py-6
            ">
                <div className="rounded-xl bg-[#e4d9c0] p-3">
                    <QrCode />
                </div>

                <p className="text-center text-xs text-[#7a9c7e]">
                    Skanna med kameran eller StallPlan-appen
                </p>
            </div>

            {/* Invitation code */}
            <div className="
                rounded-2xl border border-[rgba(184,150,74,0.18)]
                bg-[#112114] p-5
            ">
                <p className="mb-2 text-xs uppercase tracking-wider text-[#7a9c7e]">
                    Inbjudningskod
                </p>

                <div className="flex items-center gap-2.5">
                    <p className="
                        flex-1 break-all
                        font-['DM_Mono',monospace]
                        text-lg font-bold tracking-wider text-[#b8964a]
                    ">
                        {INVITE_CODE}
                    </p>

                    <button
                        onClick={handleCopyCode}
                        className={`
                            flex shrink-0 items-center gap-1.5
                            rounded-lg border px-3.5 py-2
                            text-sm font-bold transition-colors
                            ${copied
                                ? "border-[#3d6b47] bg-[#3d6b47] text-[#e4d9c0]"
                                : "border-[#b8964a44] bg-[#b8964a22] text-[#b8964a]"
                            }
                        `}
                    >
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        {copied ? "Kopierat!" : "Kopiera"}
                    </button>
                </div>

                <p className="mt-2 text-xs text-[#7a9c7e]">
                    {INVITE_URL}
                </p>
            </div>

            {/* Information */}
            <div className="
                flex gap-2.5 rounded-xl
                border border-[#b8964a33]
                bg-[#b8964a0d] p-3
            ">
                <Info size={16} className="shrink-0 text-[#b8964a]" />

                <div>
                    <p className="mb-1 text-sm font-bold text-[#b8964a]">
                        Hur det fungerar
                    </p>

                    <p className="text-xs leading-relaxed text-[#b8964a]">
                        En ny ägare väljer Gå med i ett stall och anger
                        koden ovan. Du ser sedan deras ansökan och kan
                        lägga till dem i rätt grupp.
                    </p>
                </div>
            </div>

            {/* Regenerate */}
            <button
                disabled
                className="
                    flex items-center justify-center gap-2
                    rounded-xl border border-[rgba(184,150,74,0.2)]
                    bg-transparent p-2.5
                    text-sm text-[#7a9c7e]
                    disabled:cursor-not-allowed
                "
            >
                <RefreshCw size={14} />
                Generera ny kod
            </button>
        </div>
    );
};

export default AdminInvite;
