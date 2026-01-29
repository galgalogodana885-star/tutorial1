import "./profile.css";

export default function MyProfile() {
  return (
    <div className="profile-card">
      <img
        src="https://i.imgur.com/yXOvdOSs.jpg"
        alt="Profile"
        className="profile-img"
      />
      <h2 className="profile-title">My Profile Page</h2>
      <p className="profile-text">
        Welcome to my personal profile built with React.
      </p>
    </div>
  );
}
