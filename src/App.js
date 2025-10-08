import React, { useState, useEffect } from "react";
import ProfileCard from "./ProfileCard";
import "./index.css";

const App = () => {
  const [isDark, setIsDark] = useState(false);
  const [profiles, setProfiles] = useState([
    {
      id: 1,
      name: "Ali Raza",
      bio: "Frontend Developer",
      avatar: "https://i.pravatar.cc/150?img=1",
      isFollowed: false,
      followers: 5,
      following: 3,
    },
    {
      id: 2,
      name: "Abdullah",
      bio: "UI/UX Designer",
      avatar: "https://i.pravatar.cc/150?img=2",
      isFollowed: false,
      followers: 8,
      following: 2,
    },
    {
      id: 3,
      name: "Maaz Zaher",
      bio: "Full Stack Engineer",
      avatar: "https://i.pravatar.cc/150?img=3",
      isFollowed: false,
      followers: 12,
      following: 7,
    },
    {
      id: 4,
      name: "Tabusim",
      bio: "React Developer",
      avatar: "https://i.pravatar.cc/150?img=4",
      isFollowed: false,
      followers: 9,
      following: 4,
    },
    {
      id: 5,
      name: "Tayyaba Tahir",
      bio: "Backend Developer",
      avatar: "https://i.pravatar.cc/150?img=5",
      isFollowed: false,
      followers: 11,
      following: 5,
    },
    {
      id: 6,
      name: "Amir Ameen",
      bio: "Mobile App Developer",
      avatar: "https://i.pravatar.cc/150?img=6",
      isFollowed: false,
      followers: 7,
      following: 3,
    },
    {
      id: 7,
      name: "Faizan Arshad",
      bio: "UI Developer",
      avatar: "https://i.pravatar.cc/150?img=7",
      isFollowed: false,
      followers: 14,
      following: 9,
    },
    {
      id: 8,
      name: "Talha Zahid",
      bio: "Cloud Engineer",
      avatar: "https://i.pravatar.cc/150?img=8",
      isFollowed: false,
      followers: 6,
      following: 2,
    },
    {
      id: 9,
      name: "Momina Ali",
      bio: "Machine Learning Engineer",
      avatar: "https://i.pravatar.cc/150?img=9",
      isFollowed: false,
      followers: 10,
      following: 6,
    },
    {
      id: 10,
      name: "Laiba Ahmad",
      bio: "Web Designer",
      avatar: "https://i.pravatar.cc/150?img=10",
      isFollowed: false,
      followers: 3,
      following: 1,
    },
  ]);

  const currentUserId = 1; // simulate logged in user

  const [search, setSearch] = useState("");
  const [newName, setNewName] = useState("");
  const [newBio, setNewBio] = useState("");
  const [newAvatar, setNewAvatar] = useState("");

  // FOLLOW / UNFOLLOW logic with counts
  const handleFollowToggle = (id) => {
    setProfiles((prevProfiles) =>
      prevProfiles.map((p) => {
        if (p.id === id) {
          // Update the followed user's followers
          return {
            ...p,
            isFollowed: !p.isFollowed,
            followers: p.isFollowed ? p.followers - 1 : p.followers + 1,
          };
        } else if (p.id === currentUserId && id !== currentUserId) {
          // Update current user's following
          return {
            ...p,
            following: p.isFollowed ? p.following - 1 : p.following + 1,
          };
        }
        return p;
      })
    );
  };

  useEffect(() => {
    console.log("Follow status updated:", profiles);
  }, [profiles]);

  const filteredProfiles = profiles.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddUser = (e) => {
    e.preventDefault();
    if (!newName.trim() || !newBio.trim() || !newAvatar.trim()) {
      alert("Please fill in all fields!");
      return;
    }

    const newProfile = {
      id: Date.now(),
      name: newName,
      bio: newBio,
      avatar: newAvatar,
      isFollowed: false,
      followers: 0,
      following: 0,
    };

    setProfiles([...profiles, newProfile]);
    setNewName("");
    setNewBio("");
    setNewAvatar("");
  };

  return (
    <div className={isDark ? "app dark" : "app"}>
      <header>
        <h1>Dynamic Profile Cards</h1>
        <div className="controls">
          <input
            type="text"
            placeholder="🔍 Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={() => setIsDark(!isDark)}>
            {isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>
      </header>

      {/* Add User Form */}
      <form className="add-user-form" onSubmit={handleAddUser}>
        <input
          type="text"
          placeholder="👤 Name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <input
          type="text"
          placeholder="💬 Bio"
          value={newBio}
          onChange={(e) => setNewBio(e.target.value)}
        />
        <input
          type="text"
          placeholder="🖼️ Avatar URL (e.g. https://i.pravatar.cc/150?img=11)"
          value={newAvatar}
          onChange={(e) => setNewAvatar(e.target.value)}
        />
        <button type="submit">➕ Add User</button>
      </form>

      <div className="card-container">
        {filteredProfiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            name={profile.name}
            bio={profile.bio}
            avatar={profile.avatar}
            isFollowed={profile.isFollowed}
            followers={profile.followers}
            following={profile.following}
            onToggleFollow={() => handleFollowToggle(profile.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
