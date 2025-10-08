import React from "react";

const ProfileCard = ({
  name,
  bio,
  avatar,
  isFollowed,
  followers,
  following,
  onToggleFollow,
}) => {
  return (
    <div className="card">
      <img src={avatar} alt={name} />
      <h2>{name}</h2>
      <p>{bio}</p>

      <div className="follow-stats">
        <span>👥 Followers: {followers}</span>
        <span>➡️ Following: {following}</span>
      </div>

      <button
        onClick={onToggleFollow}
        className={isFollowed ? "unfollow" : "follow"}
      >
        {isFollowed ? "Unfollow" : "Follow"}
      </button>
    </div>
  );
};

export default ProfileCard;
