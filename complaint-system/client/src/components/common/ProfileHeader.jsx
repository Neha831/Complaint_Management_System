import React from "react";

function ProfileHeader({ name }) {
  return (
    <div className="header">
      <div className="avatar">JD</div>
      <div>
        <h2>{name}</h2>
        <p className="subtitle">User since March 2026</p>
      </div>
    </div>
  );
}

export default ProfileHeader;