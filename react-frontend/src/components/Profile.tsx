import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useCookies } from 'react-cookie';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [cookies] = useCookies(['access_token_cookie']);

  useEffect(() => {
    if (!cookies.access_token_cookie) {
      navigate('/login');
    } else {
      fetchProfile();
    }
  }, [cookies, navigate]);

  const fetchProfile = async () => {
    try {
      const response = await axios.get('http://localhost:5000/profile', { withCredentials: true });
      setUser(response.data.user);
    } catch (error) {
      setError('Failed to fetch profile');
      console.error('Profile fetch error:', error);
      navigate('/login');
    }
  };

  if (error) {
    return <div>{error}</div>;
  }

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>Profile</h1>
      <p>First Name: {user.firstname}</p>
      <p>Last Name: {user.lastname}</p>
      <p>Username: {user.username}</p>
    </div>
  );
};

export default Profile;
