// src/utils/auth.ts
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth } from './firebase';

export const authActions = {
  login: async (email: string, password: string) => {
    return signInWithEmailAndPassword(auth, email.trim(), password);
  },

  signup: async (email: string, password: string) => {
    return createUserWithEmailAndPassword(auth, email.trim(), password);
  },

  logout: async () => {
    return signOut(auth);
  },
};