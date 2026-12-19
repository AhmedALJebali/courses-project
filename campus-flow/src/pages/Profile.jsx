import { useState } from "react";
import { useData } from "../context/DataContext";
import { useTheme } from "../context/ThemeContext";

export default function Profile() {
  const { profile, updateProfile } = useData();
  const { theme, setTheme } = useTheme();
  const [form, setForm] = useState(profile);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setError("Name and email are required.");
      return;
    }
    try {
      await updateProfile(form);
      setEditing(false);
      setError("");
    } catch {
      setError("Couldn't save your profile.");
    }
  }

  return (
    <div>
      <h2>Profile</h2>

      <div className="box">
        {editing ? (
          <form onSubmit={handleSubmit}>
            <label>
              Name
              <input name="name" value={form.name} onChange={handleChange} />
            </label>
            <label>
              Email
              <input name="email" type="email" value={form.email} onChange={handleChange} />
            </label>
            <label>
              University
              <input name="university" value={form.university} onChange={handleChange} />
            </label>
            <label>
              Bio
              <textarea name="bio" value={form.bio} onChange={handleChange} />
            </label>
            {error && <p className="error">{error}</p>}
            <div className="actions">
              <button type="button" onClick={() => { setForm(profile); setEditing(false); }}>Cancel</button>
              <button className="primary">Save</button>
            </div>
          </form>
        ) : (
          <>
            <h3>{profile.name}</h3>
            <p className="muted">{profile.email}</p>
            <p>{profile.university}</p>
            <p>{profile.bio}</p>
            <button onClick={() => setEditing(true)}>Edit profile</button>
          </>
        )}
      </div>

      <div className="box">
        <h3>Theme</h3>
        <label className="inline">
          <input type="radio" checked={theme === "light"} onChange={() => setTheme("light")} /> Light
        </label>
        <label className="inline">
          <input type="radio" checked={theme === "dark"} onChange={() => setTheme("dark")} /> Dark
        </label>
      </div>
    </div>
  );
}
