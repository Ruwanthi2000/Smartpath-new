import { useState, useEffect, useCallback } from 'react';

interface User {
  last_name: string;
  first_name: string;
  id: number;
  username: string;
  email: string;
  bio?: string;
  profile_image?: string;
}

interface AuthSession {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  checkSession: () => Promise<void>;
}

export const useSession = (): AuthSession => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const checkSession = useCallback(async () => {
    setIsLoading(true);
    try {
      // Check localStorage first for faster loading
      const storedAuth = localStorage.getItem('isAuthenticated');
      const storedUserId = localStorage.getItem('userId');
      const storedUserData = localStorage.getItem('userData');

      if (storedAuth === 'true' && storedUserId && storedUserData) {
        // Use stored data immediately for faster UI
        const userData = JSON.parse(storedUserData);
        setUser(userData);
        setIsLoading(false);

        // Then verify with server in background
        try {
          const response = await fetch('http://127.0.0.1:8000/api/check-session/', {
            method: 'GET',
            credentials: 'include',
            headers: {
              'Content-Type': 'application/json',
            },
          });

          if (!response.ok) {
            // Server session expired, clear local storage
            localStorage.removeItem('isAuthenticated');
            localStorage.removeItem('userId');
            localStorage.removeItem('userData');
            setUser(null);
          }
        } catch (error) {
          console.error('Background session check failed:', error);
        }
      } else {
        // No stored data, check with server
        const response = await fetch('http://127.0.0.1:8000/api/check-session/', {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (response.ok) {
          const userData = await response.json();
          if (userData.authenticated && userData.user) {
            const userObj = {
              id: userData.user.id,
              username: userData.user.username,
              email: userData.user.email,
              bio: userData.user.bio || '',
              profile_image: userData.user.profile_picture || 'https://randomuser.me/api/portraits/men/32.jpg'
            };
            setUser(userObj);

            // Store in localStorage
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('userId', userData.user.id.toString());
            localStorage.setItem('userData', JSON.stringify(userObj));
          } else {
            setUser(null);
          }
        } else {
          setUser(null);
        }
      }
    } catch (error) {
      console.error('Session check failed:', error);
      // Clear invalid session data
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('userId');
      localStorage.removeItem('userData');
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback(async (username: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const response = await fetch('http://127.0.0.1:8000/api/login/', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        const data = await response.json();
        const userObj = {
          id: data.user.id,
          username: data.user.username,
          email: data.user.email,
          bio: data.user.bio || '',
          profile_image: data.user.profile_picture || 'https://randomuser.me/api/portraits/men/32.jpg'
        };

        setUser(userObj);

        // Store authentication state and user data
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userId', data.user.id.toString());
        localStorage.setItem('userData', JSON.stringify(userObj));

        return true;
      }
      return false;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await fetch('http://127.0.0.1:8000/api/logout/', {
        method: 'POST',
        credentials: 'include',
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);

      // Clear authentication state and user data
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('userId');
      localStorage.removeItem('userData');
    }
  }, []);

  useEffect(() => {
    // Check session immediately on mount
    checkSession();

    // Set up periodic session check every 5 minutes
    const sessionInterval = setInterval(() => {
      if (localStorage.getItem('isAuthenticated') === 'true') {
        checkSession();
      }
    }, 5 * 60 * 1000); // 5 minutes

    return () => clearInterval(sessionInterval);
  }, [checkSession]);

  return {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    checkSession
  };
};

