import profileImage from "../../assets/profile.jpeg";

function Profile() {
  return (
    <div className="profile-page">
      <h2>My Profile</h2>

      <div className="profile-card">

        <img
          src={profileImage}
          alt="Profile"
          className="profile-image"
        />

        <div className="profile-info">
          <p>
            <strong>Nama Pengguna:</strong>
            {" "}Anjelia Nur Syafitri
          </p>

          <p>
            <strong>Email:</strong>
            {" "}anjelia@email.com
          </p>

          <p>
            <strong>Nomor Telepon:</strong>
            {" "}081234567890
          </p>

          <p>
            <strong>Informasi Akun:</strong>
            {" "}Member Premium
          </p>

        </div>

      </div>
    </div>
  );
}

export default Profile;