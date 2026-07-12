import { useState } from "react";
import "./App.css";

function App() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    age: "",
    darkMode: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setProfile({
      ...profile,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Settings Saved!");
  };

  return (
    <div className="container">
      <h1>Student Profile Settings</h1>

      <form onSubmit={handleSubmit} className="form">
        <label>Name</label>
        <input name="name" value={profile.name} onChange={handleChange} />

        <label>Email</label>
        <input name="email" value={profile.email} onChange={handleChange} />

        <label>Age</label>
        <input
          name="age"
          type="number"
          value={profile.age}
          onChange={handleChange}
        />

        <label>
          <input
            type="checkbox"
            name="darkMode"
            checked={profile.darkMode}
            onChange={handleChange}
          />
          Enable Dark Mode
        </label>

        <button type="submit">Save Settings</button>
      </form>
    </div>
  );
}

export default App;
