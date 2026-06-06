import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ProfileEdit() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: 'Test User',
    email: 'test@example.com',
    bio: 'I love web accessibility!',
    colorPreference: 'blue'
  });
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleCancel = () => {
    navigate('/dashboard');
  };

  return (
    <section aria-labelledby="profile-heading" className="card-container">
      <h1 id="profile-heading">Edit Profile</h1>
      
      <div data-testid="success-message" role="status" aria-live="polite">
        {success && <div className="success-message">Profile updated successfully!</div>}
      </div>

      <form onSubmit={handleSubmit} data-testid="profile-form">
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            data-testid="name-input"
            aria-required="true"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            data-testid="email-input"
            aria-required="true"
          />
        </div>

        <div className="form-group">
          <label htmlFor="bio">Biography</label>
          <textarea
            id="bio"
            name="bio"
            rows="4"
            value={formData.bio}
            onChange={handleChange}
            data-testid="bio-textarea"
          />
        </div>

        <div className="form-group">
          <label htmlFor="colorPreference">Color Preference</label>
          <select
            id="colorPreference"
            name="colorPreference"
            value={formData.colorPreference}
            onChange={handleChange}
            data-testid="color-preference-select"
          >
            <option value="blue">Blue</option>
            <option value="dark">Dark Mode</option>
            <option value="light">Light Mode</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button type="submit" data-testid="save-button">Save Changes</button>
          <button 
            type="button" 
            onClick={handleCancel} 
            data-testid="cancel-button"
            style={{ backgroundColor: '#757575' }}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default ProfileEdit;
