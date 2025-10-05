import { useEffect, useState } from "react";
import { getProfile } from "../api/auth";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;
      const data = await getProfile(token);
      setUser(data);
    };
    fetchProfile();
  }, []);

  if (!user) return <p>Loading...</p>;
  return <div>Welcome, {user.name}! Email: {user.email}</div>;
};

export default Profile;
