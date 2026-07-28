import AsyncStorage from '@react-native-async-storage/async-storage';
import { collection, doc, getDoc, getDocs, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';

export interface Habit {
  id: string;
  title: string;
  description: string;
  color: string;
  history: string[]; // Stores dates of completion: e.g., ["2026-06-23"]
  streak: number;
  reminderTime?: string; // Format: "HH:MM"
}

const HABITS_KEY = '@habit_tracker_habits';

export interface UserProfile {
  name: string;
  avatar: string;
  sleepQuality: number;
  bmi: number;
  weight: number;
  height: number;
  age: number;
}

export const storage = {
  // Save all habits
  saveHabits: async (habits: Habit[]) => {
  try {
    await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(habits));

    const uid = auth.currentUser?.uid;
    if (uid) {
      await Promise.all(
        habits.map(h => setDoc(doc(db, 'users', uid, 'habits', h.id), h))
      );
    }
  } catch (e) {
    console.error("Error saving habits", e);
  }
},

getHabits: async (): Promise<Habit[]> => {
  try {
    const uid = auth.currentUser?.uid;
    if (uid) {
      const snap = await getDocs(collection(db, 'users', uid, 'habits'));
      if (!snap.empty) {
        const habits = snap.docs.map(d => d.data() as Habit);
        await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(habits)); // refresh local cache
        return habits;
      }
    }
    // fallback: no cloud data yet, or offline
    const data = await AsyncStorage.getItem(HABITS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Error loading habits", e);
    const data = await AsyncStorage.getItem(HABITS_KEY);
    return data ? JSON.parse(data) : [];
  }
},

  setLoginStatus: async (isLoggedIn: boolean) => {
    try {
      await AsyncStorage.setItem('isLoggedIn', JSON.stringify(isLoggedIn));
    } catch (error) {
      console.error('Error saving login status:', error);
    }
  },
  getLoginStatus: async () => {
    try {
      const status = await AsyncStorage.getItem('isLoggedIn');
      return status ? JSON.parse(status) : false;
    } catch (error) {
      console.error('Error retrieving login status:', error);
      return false;
    }
  },
  saveUserProfile: async (profile: UserProfile) => {
  try {
    await AsyncStorage.setItem('userProfile', JSON.stringify(profile));
    const uid = auth.currentUser?.uid;
    if (uid) {
      await setDoc(doc(db, 'users', uid), profile);
    }
  } catch (error) {
    console.error('Error saving user profile:', error);
  }
},

getUserProfile: async (): Promise<UserProfile | null> => {
  try {
    const uid = auth.currentUser?.uid;
    if (uid) {
      const snap = await getDoc(doc(db, 'users', uid));   // ← get ONE doc directly
      if (snap.exists()) {
        const profile = snap.data() as UserProfile;
        await AsyncStorage.setItem('userProfile', JSON.stringify(profile));
        return profile;
      }
    }
    const profile = await AsyncStorage.getItem('userProfile');
    return profile ? JSON.parse(profile) : null;
  } catch (error) {
    console.error('Error retrieving user profile:', error);
    return null;
  }
},
};