import { useState, useEffect } from 'react';

// Mock auth for development
export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [staffProfile, setStaffProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if there's a stored user in localStorage
    const storedUser = localStorage.getItem('rapid_user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setStaffProfile(parsedUser.profile);
    }
    setLoading(false);
  }, []);

  const login = (role, roomOrId) => {
    let profile = {};
    if (role === 'guest') {
      profile = { role: 'guest', room: roomOrId };
    } else {
      profile = { 
        id: roomOrId, 
        role: role, 
        name: role.charAt(0).toUpperCase() + role.slice(1), 
        floor: 1 
      };
    }
    
    const userData = { id: roomOrId, profile };
    setUser(userData);
    setStaffProfile(profile);
    localStorage.setItem('rapid_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setStaffProfile(null);
    localStorage.removeItem('rapid_user');
  };

  return { user, staffProfile, role: staffProfile?.role, loading, login, logout };
};
