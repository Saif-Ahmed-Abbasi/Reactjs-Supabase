import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function getUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
    }
    getUser();
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate("/"); // logout ke baad login page pe bhejna
  }

  return (
    <div className="profile-container">
      <h2>User Profile</h2>
      {user ? (
        <>
          <p><strong>Email:</strong> {user.email}</p>
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <p>No user logged in.</p>
      )}
    </div>
  );
}

export default Profile;
