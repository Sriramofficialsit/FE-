import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile, updateProfile, logout } from "./api";

function Profile() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    dob: "",
    contact: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    getProfile().then((data) => {
      setFormData({
        name: data.name,
        age: data.age,
        dob: data.dob?.split("T")[0],
        contact: data.contact,
      });
    });
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleLogout = async () => {
    await logout();
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Profile</h2>
        {Object.keys(formData).map((field) => (
          <input
            key={field}
            name={field}
            value={formData[field]}
            type={field === "dob" ? "date" : "text"}
            onChange={handleChange}
            className="w-full p-2 mb-3 border rounded"
          />
        ))}
        <button
          onClick={() => updateProfile(formData)}
          className="w-full bg-blue-500 text-white p-2 rounded mb-2"
        >
          Update
        </button>
        <button
          onClick={handleLogout}
          className="w-full bg-red-500 text-white p-2 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;
