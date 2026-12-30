import { useNavigate } from 'react-router-dom'
import { CalendarLogo } from '../../../components/CalenderLogo';



type IconProps = { size: number; color: string; className?: string };

const Landmark = ({ size, color }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m3 10 9-7 9 7" />
        <path d="M4 10h16M5 10v9m4-9v9m6-9v9m4-9v9M3 21h18" />
    </svg>
);

const ArrowRight = ({ size, color, className }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <path d="M5 12h14m-7-7 7 7-7 7" />
    </svg>
);

const Key = ({ size, color }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="8" cy="15" r="5" />
        <path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3" />
    </svg>
);

const welcome = () => {
    const navigate = useNavigate();

    return (
        <main className="
            relative
            flex min-h-screen
            flex-col items-center justify-center
            overflow-hidden
            bg-[#0c1a0d]
            px-6
        ">
            <div className="w-full max-w-sm">

                {/* Logo */}
                <div className="
                    mb-[18px]
                    flex h-[72px] w-[72px]
                    mx-auto
                    items-center justify-center
                    rounded-[20px]
                    border border-[rgba(184,150,74,0.3)]
                    bg-gradient-to-br from-[#1e3d22] to-[#2a5230]
                    shadow-[0_0_32px_rgba(61,107,71,0.3)]
                ">
                    <CalendarLogo size={40} />
                </div>

                {/* Heading */}
                <div className="mb-8 text-center">
                    <h1 className="
                        mb-2
                        text-[26px]
                        font-bold
                        text-[#e4d9c0]
                        [font-family:'Roboto_Slab',serif]
                    ">
                        Välkommen!
                    </h1>

                    <p className="
                        text-[14px]
                        leading-[1.4]
                        text-[#7a9c7e]
                        [font-family:'Lato',sans-serif]
                    ">
                        Du är inte med i något stall ännu.
                        <br />
                        Välj ett alternativ nedan för att komma igång.
                    </p>
                </div>

                {/* Options */}
                <div className="flex flex-col gap-3">

                    {/* Create stable */}
                    <button
                        onClick={() => navigate('/newUser/createStablePage')}
                        className="
                            flex w-full
                            items-center
                            gap-4
                            rounded-2xl
                            border border-[rgba(184,150,74,0.22)]
                            bg-gradient-to-br from-[#152817] to-[#1e3d22]
                            p-5
                            text-left
                            transition
                            duration-150
                            hover:border-[rgba(184,150,74,0.5)]
                            active:scale-[0.98]
                        "
                    >
                        <div className="
                            flex h-[52px] w-[52px]
                            shrink-0
                            items-center justify-center
                            rounded-[14px]
                            border border-[#3d6b4755]
                            bg-[#3d6b4728]
                        ">
                            <Landmark
                                size={24}
                                color="#7cb87a"
                            />
                        </div>

                        <div className="flex-1">
                            <h2 className="
                                mb-1
                                text-[16px]
                                font-bold
                                text-[#e4d9c0]
                                [font-family:'Roboto_Slab',serif]
                            ">
                                Skapa nytt stall
                            </h2>

                            <p className="
                                text-[13px]
                                leading-[1.4]
                                text-[#7a9c7e]
                                [font-family:'Lato',sans-serif]
                            ">
                                Starta ditt eget stall och bjud in ägare
                            </p>
                        </div>

                        <ArrowRight
                            size={18}
                            color="#7a9c7e"
                            className="shrink-0"
                        />
                    </button>

                    {/* Join stable */}
                    <button
                        onClick={() => navigate('/newUser/joinStablePage')}
                        className="
                            flex w-full
                            items-center
                            gap-4
                            rounded-2xl
                            border border-[rgba(184,150,74,0.22)]
                            bg-gradient-to-br from-[#152817] to-[#1e3d22]
                            p-5
                            text-left
                            transition
                            duration-150
                            hover:border-[rgba(184,150,74,0.5)]
                            active:scale-[0.98]
                        "
                    >
                        <div className="
                            flex h-[52px] w-[52px]
                            shrink-0
                            items-center justify-center
                            rounded-[14px]
                            border border-[#b8964a44]
                            bg-[#b8964a18]
                        ">
                            <Key
                                size={24}
                                color="#b8964a"
                            />
                        </div>

                        <div className="flex-1">
                            <h2 className="
                                mb-1
                                text-[16px]
                                font-bold
                                text-[#e4d9c0]
                                [font-family:'Roboto_Slab',serif]
                            ">
                                Gå med i ett stall
                            </h2>

                            <p className="
                                text-[13px]
                                leading-[1.4]
                                text-[#7a9c7e]
                                [font-family:'Lato',sans-serif]
                            ">
                                Ange en inbjudningskod från stallansvarig
                            </p>
                        </div>

                        <ArrowRight
                            size={18}
                            color="#7a9c7e"
                            className="shrink-0"
                        />
                    </button>

                </div>
            </div>
        </main>
    )
}

export default welcome