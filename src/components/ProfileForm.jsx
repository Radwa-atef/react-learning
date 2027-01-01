import { useState } from "react";

const INITIAL_PROFILE = {
  name: "",
  email: "",
  job: { title: "", company: "" },
  address: { country: "", city: "" },
};

const CITIES = {
  EG: ["Cairo", "Giza", "Alexandria"],
  SA: ["Riyadh"],
};

function ProfileForm() {
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const cities = CITIES[profile.address.country] ?? [];
  const isFormValid =
    profile.name.trim() !== "" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email) &&
    Object.values(profile.job).every((value) => value.trim() !== "") &&
    cities.includes(profile.address.city);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const [parent, child] = name.split(".");

    setIsSubmitted(false);

    if (name === "address.country") {
      setProfile((prev) => ({
        ...prev,
        address: { ...prev.address, country: value, city: "" },
      }));
      return;
    }

    if (child) {
      setProfile((prev) => ({
        ...prev,
        [parent]: { ...prev[parent], [child]: value },
      }));
    } else {
      setProfile((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleReset = () => {
    setProfile(INITIAL_PROFILE);
    setIsSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isFormValid) return;
    setIsSubmitted(true);
  };

  return (
    <section className="checkout">
      <form onSubmit={handleSubmit}>
        <h3>Profile Information</h3>
        <div className="form-group">
          <label htmlFor="profile-name">Full Name</label>
          <input
            id="profile-name"
            name="name"
            value={profile.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="profile-email">Email</label>
          <input
            id="profile-email"
            name="email"
            type="email"
            value={profile.email}
            onChange={handleChange}
            required
          />
        </div>

        <h3>Job Information</h3>
        <div className="form-group">
          <label htmlFor="profile-title">Title</label>
          <input
            id="profile-title"
            name="job.title"
            value={profile.job.title}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="profile-company">Company</label>
          <input
            id="profile-company"
            name="job.company"
            value={profile.job.company}
            onChange={handleChange}
            required
          />
        </div>

        <h3>Address Information</h3>
        <div className="form-group">
          <label htmlFor="profile-country">Country</label>
          <select
            id="profile-country"
            name="address.country"
            value={profile.address.country}
            onChange={handleChange}
            required
          >
            <option value="">Select Country</option>
            <option value="EG">Egypt</option>
            <option value="SA">Saudi Arabia</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="profile-city">City</label>
          <select
            id="profile-city"
            name="address.city"
            disabled={!profile.address.country}
            value={profile.address.city}
            onChange={handleChange}
            required
          >
            <option value="">Select City</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <hr />
        <h3>Profile Info</h3>
        <p>Name: {profile.name || "—"}</p>
        <p>
          Address: {profile.address.country} - {profile.address.city}
        </p>
        <p>
          Job: {profile.job.title} - {profile.job.company}
        </p>

        <div className="form-actions">
          <button type="submit" disabled={!isFormValid}>
            Set Profile Data
          </button>
          <button type="button" onClick={handleReset}>
            Reset Form
          </button>
        </div>
        {isSubmitted && (
          <p className="success-message" role="status">
            Profile Updated successfully!
          </p>
        )}
      </form>
    </section>
  );
}

export default ProfileForm;
