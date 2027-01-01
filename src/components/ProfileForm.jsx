import { useState } from "react";

const INITIAL_PROFILE = {
  name: "",
  email: "",
  job: {
    title: "",
    company: "",
  },
  address: {
    country: "",
    city: "",
  },
};

function ProfileForm() {
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isFormValid =
    profile.name.trim() !== "" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email) &&
    Object.values(profile.job).every((value) => value.trim() !== "") &&
    Object.values(profile.address).every((value) => value.trim() !== "");

  const handleChange = (event) => {
    const { name, value, id } = event.target;
    if (id === "country") {
      setProfile((prev) => ({
        ...prev,
        address: {
          country: value,
          city: "",
        },
      }));
      return
    }

    if (name.split(".").length > 1) {
      const [parent, child] = name.split(".");
      setProfile((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value,
        },
      }));
    } else {
      setProfile((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    setIsSubmitted(false);
  };

  // Reset form
  const handleReset = () => {
    setProfile(INITIAL_PROFILE);
    setIsSubmitted(false);
  };

  // Submit form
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
          <label htmlFor="name">Full Name</label>
          <input
            id="nameId"
            name="name"
            value={profile.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            name="email"
            type="email"
            value={profile.email}
            onChange={handleChange}
            required
          />
        </div>

        <h3>Job Information</h3>

        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="job.title"
            value={profile.job.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="company">Company</label>
          <input
            id="company"
            name="job.company"
            value={profile.job.company}
            onChange={handleChange}
            required
          />
        </div>

        <h3>Address Information</h3>
        <div className="form-group">
          <label htmlFor="city">Country</label>
          <select
            id="country"
            name="address.country"
            value={profile.address.country}
            onChange={handleChange}
            required
          >
            <option value="">Select Country</option>
            <option value="EGP">Egypt</option>
            <option value="KSA">Saudi Arabia</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="city">City</label>
          <select
            id="city"
            name="address.city"
            disabled={!profile.address.country}
            value={profile.address.city}
            onChange={handleChange}
            required
          >
            {profile.address.country === "EGP" ? (
              <>
                <option value="">Select City</option>
                <option value="Cairo">Cairo</option>
                <option value="Giza">Giza</option>
                <option value="Alexandria">Alexandria</option>
              </>
            ) : (
              <>
                <option value="">Select City</option>
                <option value="Riyadh">Riyadh</option>
              </>
            )}
          </select>
        </div>

        <hr />

        <h3>Profile Info</h3>

        <p>Name: {profile.name || "—"}</p>

        <p>Address: {profile.address.country} - {profile.address.city}</p>

        <p>Job: {profile.job.title} - {profile.job.company}</p>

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
