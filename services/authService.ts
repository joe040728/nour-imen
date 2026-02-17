
import { UserProgress } from '../types';

interface InternalUser {
  username: string;
  passwordHash: string;
  progress: UserProgress;
}

const STORAGE_KEY_PREFIX = 'ijaz_user_';
const SESSION_KEY = 'ijaz_active_session';

/**
 * Simple hash function for demo purposes. 
 * In a real production environment, you would use a backend with bcrypt.
 */
function mockHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash.toString();
}

export const authService = {
  signup: (username: string, password: string): { success: boolean; error?: string } => {
    // Isolated key per username ensures privacy and separate data for every account
    const key = STORAGE_KEY_PREFIX + username.toLowerCase();
    if (localStorage.getItem(key)) {
      return { success: false, error: 'usernameTaken' };
    }
    if (password.length < 8) {
      return { success: false, error: 'invalidPassword' };
    }

    const newUser: InternalUser = {
      username,
      passwordHash: mockHash(password),
      progress: {
        points: 0, // Strictly 0 for new access
        completedStages: [], // Strictly empty for new access
        isAuthenticated: true,
        username,
        avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${username}`
      }
    };

    localStorage.setItem(key, JSON.stringify(newUser));
    localStorage.setItem(SESSION_KEY, username.toLowerCase());
    return { success: true };
  },

  login: (username: string, password: string): { success: boolean; error?: string } => {
    const key = STORAGE_KEY_PREFIX + username.toLowerCase();
    const userDataStr = localStorage.getItem(key);
    
    if (!userDataStr) {
      return { success: false, error: 'userNotFound' };
    }

    const userData: InternalUser = JSON.parse(userDataStr);
    if (userData.passwordHash !== mockHash(password)) {
      return { success: false, error: 'wrongPassword' };
    }

    localStorage.setItem(SESSION_KEY, username.toLowerCase());
    return { success: true };
  },

  logout: () => {
    localStorage.removeItem(SESSION_KEY);
  },

  getActiveUser: (): UserProgress | null => {
    const activeUsername = localStorage.getItem(SESSION_KEY);
    if (!activeUsername) return null;

    const userDataStr = localStorage.getItem(STORAGE_KEY_PREFIX + activeUsername);
    if (!userDataStr) return null;

    const userData: InternalUser = JSON.parse(userDataStr);
    return userData.progress;
  },

  updateProgress: (progress: UserProgress) => {
    const activeUsername = localStorage.getItem(SESSION_KEY);
    if (!activeUsername) return;

    const key = STORAGE_KEY_PREFIX + activeUsername;
    const userDataStr = localStorage.getItem(key);
    if (!userDataStr) return;

    const userData: InternalUser = JSON.parse(userDataStr);
    userData.progress = progress;
    localStorage.setItem(key, JSON.stringify(userData));
  }
};
