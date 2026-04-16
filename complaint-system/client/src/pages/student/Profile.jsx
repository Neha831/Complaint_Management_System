import React, { useState } from "react";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import ProfileHeader from "../../components/common/ProfileHeader";
import "../../styles/profile.css";

function Profile() {
  const [user, setUser] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 234 567 8900",
    address: "123 Main Street, Cityville",
    bio: "I am a regular user of ComplaintFlow services."
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  return (
    <div className="container fade-in">
      <h1 className="title">Profile</h1>
      <p className="subtitle">Manage your personal information</p>

      <div className="card slide-up">
        <ProfileHeader name={user.name} />

        <Input label="Full Name" name="name" value={user.name} onChange={handleChange} />
        <Input label="Email Address" name="email" value={user.email} onChange={handleChange} />
        <Input label="Phone Number" name="phone" value={user.phone} onChange={handleChange} />
        <Input label="Address" name="address" value={user.address} onChange={handleChange} />

        <div className="form-group">
          <label>Bio</label>
          <textarea
            name="bio"
            value={user.bio}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="buttons">
          <Button text="Save Changes" type="save" />
          <Button text="Cancel" type="cancel" />
        </div>
      </div>
    </div>
  );
}

export default Profile;