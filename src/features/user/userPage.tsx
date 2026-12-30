import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CalendarLogo } from '../../components/CalenderLogo'

const userPage = () => {
    const navigate = useNavigate();

    const [error, setError] = useState('');

    return (
        <main className="
        relative
        flex min-h-screen
        flex-col items-center justify-center
        overflow-hidden
        bg-[#0c1a0d]
        px-6
        ">User Page</main>
    )
}

export default userPage;