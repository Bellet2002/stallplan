import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithGoogle } from '../features/authentication/authService';
import { CalendarLogo } from '../components/CalenderLogo';

const Login = () => {
    const navigate = useNavigate();

    const [authing, setAuthing] = useState(false);
    const [error, setError] = useState('');

    const handleGoogleLogin = async () => {
        setAuthing(true);
        setError('');

        try {
            const user = await signInWithGoogle();

            console.log(user.name);

            if (user.stableId == null || user.userType == null) {
                navigate('/newUser/welcomePage');
            } else {
                navigate('/stableUser/userPage');
            }
        } catch (error) {
            console.log(error);
            setError('Misslyckades med inloggningen');
            setAuthing(false);
        }
    };

    return (
        <main className="
            relative
            flex min-h-screen
            flex-col items-center justify-center
            overflow-hidden
            bg-[#0c1a0d]
            px-6
        ">
            {/* Background glows */}
            <div
                className="
                    pointer-events-none
                    absolute inset-0
                    bg-[radial-gradient(ellipse_80%_45%_at_50%_0%,#1e3d22_0%,transparent_70%)]
                "
            />

            <div
                className="
                    pointer-events-none
                    absolute bottom-0 left-0 right-0
                    h-[40%]
                    bg-[radial-gradient(ellipse_100%_60%_at_50%_120%,#1a2e1c,transparent)]
                "
            />

            <div
                className="
                    pointer-events-none
                    absolute inset-0
                    opacity-[0.04]
                    [background-image:linear-gradient(rgba(184,150,74,1)_1px,transparent_1px),linear-gradient(90deg,rgba(184,150,74,1)_1px,transparent_1px)]
                    [background-size:40px_40px]
                "
            />

            {/* Main content */}
            <div className="
                relative
                flex w-full max-w-sm
                flex-col items-center
            ">

                {/* Logo */}
                <div className="
                    mb-5
                    flex h-20 w-20
                    items-center justify-center
                    rounded-3xl
                    border border-[rgba(184,150,74,0.3)]
                    bg-gradient-to-br from-[#1e3d22] to-[#2a5230]
                    shadow-[0_0_40px_rgba(61,107,71,0.25),0_8px_32px_rgba(0,0,0,0.3)]
                ">
                    <CalendarLogo size={44} />
                </div>

                {/* App name */}
                <h1 className="
                    mb-1.5
                    text-[34px]
                    font-bold
                    tracking-[0.01em]
                    text-[#e4d9c0]
                    [font-family:'Roboto_Slab',serif]
                ">
                    StallPlan
                </h1>

                {/* Subtitle */}
                <p className="
                    mb-9
                    text-xs
                    uppercase
                    tracking-[0.12em]
                    text-[#7a9c7e]
                    [font-family:'Lato',sans-serif]
                ">
                    Planera. Organisera. Samarbeta.
                </p>

                {/* Login card */}
                <div className="
                    w-full
                    rounded-[20px]
                    border border-[rgba(184,150,74,0.18)]
                    bg-gradient-to-br from-[#152817] to-[#112114]
                    p-6
                    shadow-[0_0_100px_rgba(15,45,20,0.15)]
                ">

                    <p className="
                        mb-4
                        text-center
                        text-[13px]
                        text-[#7a9c7e]
                        [font-family:'Lato',sans-serif]
                    ">
                        Logga in för att komma åt stallet
                    </p>

                    {/* Error */}
                    {error && (
                        <p className="
                            mb-3
                            rounded-lg
                            border border-red-400/20
                            bg-red-500/10
                            px-3 py-2
                            text-center
                            text-sm
                            text-red-300
                        ">
                            {error}
                        </p>
                    )}

                    {/* Google */}
                    <button
                        onClick={handleGoogleLogin}
                        disabled={authing}
                        className="
                            flex w-full
                            items-center justify-center
                            gap-2.5
                            rounded-[14px]
                            border border-[#dadce0]
                            bg-white
                            px-5 py-3.5
                            text-[15px]
                            font-bold
                            text-[#1a1a1a]
                            transition
                            duration-150
                            hover:bg-gray-50
                            active:scale-[0.98]
                            disabled:cursor-not-allowed
                            disabled:opacity-60
                        "
                    >
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 18 18"
                        >
                            <path
                                fill="#4285F4"
                                d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
                            />
                            <path
                                fill="#34A853"
                                d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z"
                            />
                            <path
                                fill="#FBBC05"
                                d="M3.964 10.706A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.038l3.007-2.332z"
                            />
                            <path
                                fill="#EA4335"
                                d="M9 3.58c1.621 0 3.063.556 4.198 1.648l3.15-3.15C14.463.891 11.926 0 9 0A8.997 8.997 0 00.957 4.962L3.964 7.294C4.672 5.163 6.656 3.58 9 3.58z"
                            />
                        </svg>

                        {authing
                            ? 'Loggar in...'
                            : 'Fortsätt med Google'}
                    </button>

                    {/* Facebook */}
                    <button
                        disabled
                        className="
                            mt-3
                            flex w-full
                            cursor-not-allowed
                            items-center justify-center
                            gap-2.5
                            rounded-[14px]
                            bg-[#1877F2]
                            px-5 py-3.5
                            text-[15px]
                            font-bold
                            text-white
                            opacity-60
                        "
                    >
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="white"
                        >
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>

                        {authing
                            ? 'Loggar in...'
                            : 'Fortsätt med Fasebook'}
                    </button>

                    {/* Login information */}
                    <div className="
                        mt-4
                        border-t border-[rgba(184,150,74,0.12)]
                        pt-4
                    ">
                        <p className="
                            text-center
                            text-xs
                            text-[#7a9c7e]
                            [font-family:'Lato',sans-serif]
                        ">
                            Google → Admin
                            <span className="mx-2">·</span>
                            Facebook → Medlem
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Login;
