import { useRouter } from 'expo-router';
import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Simulation d'authentification - à remplacer par votre propre logique
  useEffect(() => {
    // Vérifier si l'utilisateur est déjà connecté (localStorage, AsyncStorage, etc.)
    const checkAuth = async () => {
      try {
        // Ici vous pouvez vérifier un token dans AsyncStorage
        // const token = await AsyncStorage.getItem('authToken');
        // if (token) { setUser({ email: 'user@example.com' }); }
        
        // Pour l'instant, on simule un chargement
        setTimeout(() => {
          setIsLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Erreur auth:', error);
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email, password) => {
    // Simulation de connexion - à remplacer par votre API
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password) {
          setUser({ email });
          resolve();
        } else {
          reject(new Error('Identifiants invalides'));
        }
      }, 1500);
    });
  };

  const signup = async (email, password) => {
    // Simulation d'inscription - à remplacer par votre API
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password) {
          setUser({ email });
          resolve();
        } else {
          reject(new Error("Erreur lors de l'inscription"));
        }
      }, 1500);
    });
  };

  const logout = async () => {
    setUser(null);
    router.replace('/login');
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      login,
      signup,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}