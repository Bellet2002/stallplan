import { getAuth } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { firebaseApp } from '../../firebase';
import { getOrCreateUserProfile } from './authService';

export interface UserProfileProps {
    children: React.ReactNode;
}

const UserProfileRoute: React.FunctionComponent<UserProfileProps> = ({ children }) => {
    const navigate = useNavigate();
    const auth = getAuth(firebaseApp);

    useEffect(() => {
        const checkUserProfile = async () => {
            const authUser = auth.currentUser;

            if (authUser == null) {
                navigate('/login');
                return;
            }

            const user = await getOrCreateUserProfile(authUser);

            console.log(user.userType);
            console.log(user.stableId);

            if (user.userType == null || user.stableId == null) {
                navigate('/newUser/welcomePage');
            }

            if (user.userType === "admin") {
                navigate('/adminPage');
            }
        };

        checkUserProfile();
    }, [auth, navigate]);

    return <>{children}</>;
};

export default UserProfileRoute;