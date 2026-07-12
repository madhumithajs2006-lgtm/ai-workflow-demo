import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    age: "",
    darkMode: false,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem("studentProfile");
    if (saved) {
      setProfile(JSON.parse(saved));
    }
  }, []);

  const validate = (data) => {
    const newErrors = {};

    if (!data.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!/\S+@\S+\.\S+/.test(data.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (data.age === "" || Number(data.age) < 18 || Number(data.age) > 60) {
      newErrors.age = "Age must be between 18 and 60";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    const updated = {
      ...profile,
      [name]: type === "checkbox" ? checked : value,
    };

    setProfile(updated);
    setErrors(validate(updated));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate(profile);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    localStorage.setItem("studentProfile", JSON.stringify(profile));
    alert("Settings saved successfully!");
  };

  const isValid = Object.keys(validate(profile)).length === 0;

  return (
    <div className="container">
      <h1>Student Profile Settings</h1>

      <form onSubmit={handleSubmit} className="form">
        <label>Name</label>
        <input name="name" value={profile.name} onChange={handleChange} />
        {errors.name && <p className="error">{errors.name}</p>}

        <label>Email</label>
        <input name="email" value={profile.email} onChange={handleChange} />
        {errors.email && <p className="error">{errors.email}</p>}

        <label>Age</label>
        <input
          type="number"
          name="age"
          value={profile.age}
          onChange={handleChange}
        />
        {errors.age && <p className="error">{errors.age}</p>}

        <label className="checkbox">
          <input
            type="checkbox"
            name="darkMode"
            checked={profile.darkMode}
            onChange={handleChange}
          />
          Enable Dark Mode
        </label>

        <button disabled={!isValid}>Save Settings</button>
      </form>
    </div>
  );
}

export default App;
