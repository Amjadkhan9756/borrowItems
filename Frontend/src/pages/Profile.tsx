



import { useEffect, useState } from 'react';
import axios from 'axios';

interface ProfileData {
  name: string;
  email: string;
  bio: string;
  profilePicture: string;
}

export default function Profile() {
  const [profile, setProfile] = useState<ProfileData | null>(null);

  useEffect(() => {
    const getProfile = async () => {
      try {
        const response = await axios.get('/api/profile', {
          withCredentials: true
        });

        setProfile(response.data.profile);
      } catch (error) {
        console.log(error);
      }
    };

    getProfile();
  }, []);

  if (!profile) {
    return <p>Loading profile...</p>;
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded-lg">

      <div className="flex flex-col items-center">

        <img
          src={profile.profilePicture || 'https://via.placeholder.com/150'}
          alt="Profile"
          className="w-28 h-28 rounded-full object-cover"
        />

        <h2 className="text-2xl font-bold mt-4">
          {profile.name}
        </h2>

        <p className="text-gray-500">
          {profile.email}
        </p>

        <p className="mt-4 text-gray-700 text-center">
          {profile.bio || 'No bio added yet'}
        </p>

        <button className="mt-5 px-5 py-2 bg-blue-600 text-white rounded">
          Edit Profile
        </button>

      </div>
    </div>
  );
}
