import { getAuth, GoogleAuthProvider, signInWithPopup, type User } from 'firebase/auth'
import { db, firebaseApp } from '../../firebase'
import { doc, getDoc, setDoc } from 'firebase/firestore';

const auth = getAuth(firebaseApp);

export type UserType = "admin" | "worker" | "scheduler" | "user"

export interface UserProfile {
    name: string | null;
    stableId: string | null;
    userType: UserType | null;
}

export const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();

    const result = await signInWithPopup(auth, provider);

    const user = await getOrCreateUserProfile(result.user);

    return user;
};

export const getOrCreateUserProfile = async (user: User) => {
    const userRef = doc(db, "users", user.uid)

    const snapshot = await getDoc(userRef)

    if (!snapshot.exists()) {
       const profile: UserProfile = {
            name: user.displayName,
            stableId: null,
            userType: null
        };

        await setDoc(userRef, profile);

        return profile;
    }

    return snapshot.data() as UserProfile;
}