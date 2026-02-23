import React, { useState, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import useLocalStorage from "../hooks/useLocalStorage";

function Profile() {
  const { user, updateProfile } = useAuth();
  const [profileData, setProfileData] = useLocalStorage("profileData", {
    name: user?.username || "",
    email: "",
    bio: "",
    phone: "",
    location: "",
    profileImage: null
  });

  const [previewImage, setPreviewImage] = useState(profileData.profileImage);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageSelect = (file) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Image = reader.result;
        setPreviewImage(base64Image);
        setProfileData(prev => ({
          ...prev,
          profileImage: base64Image
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    handleImageSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    handleImageSelect(file);
  };

  const handleRemoveImage = () => {
    setPreviewImage(null);
    setProfileData(prev => ({
      ...prev,
      profileImage: null
    }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    // Update the user context with new profile data
    updateProfile(profileData);
    alert('Profile saved successfully! 🎉');
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>👤 My Profile</h1>
        <p style={styles.subtitle}>Manage your account settings and profile information</p>
      </div>

      <div style={styles.content}>
        {/* Profile Image Upload */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Profile Picture</h3>
          
          <div style={styles.imageSection}>
            {/* Preview */}
            <div style={styles.imagePreview}>
              {previewImage ? (
                <div style={styles.imageWrapper}>
                  <img 
                    src={previewImage} 
                    alt="Profile" 
                    style={styles.image}
                  />
                  <button 
                    onClick={handleRemoveImage}
                    style={styles.removeBtn}
                    title="Remove image"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <div style={styles.placeholder}>
                  <svg style={styles.placeholderIcon} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                  <p style={styles.placeholderText}>No image uploaded</p>
                </div>
              )}
            </div>

            {/* Upload Area */}
            <div 
              style={{
                ...styles.uploadArea,
                ...(isDragging ? styles.uploadAreaDragging : {})
              }}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <svg style={styles.uploadIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <p style={styles.uploadText}>
                <strong>Click to upload</strong> or drag and drop
              </p>
              <p style={styles.uploadHint}>PNG, JPG, GIF up to 10MB</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={styles.fileInput}
              />
            </div>
          </div>
        </div>

        {/* Profile Information */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Personal Information</h3>
          
          <div style={styles.form}>
            <div style={styles.formRow}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Full Name</label>
                <input
                  type="text"
                  value={profileData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  style={styles.input}
                  placeholder="Enter your name"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Email Address</label>
                <input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  style={styles.input}
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div style={styles.formRow}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Phone Number</label>
                <input
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  style={styles.input}
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Location</label>
                <input
                  type="text"
                  value={profileData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  style={styles.input}
                  placeholder="City, Country"
                />
              </div>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Bio</label>
              <textarea
                value={profileData.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                style={{...styles.input, ...styles.textarea}}
                placeholder="Tell us about yourself..."
                rows="4"
              />
            </div>

            <button 
              onClick={handleSave}
              style={styles.saveBtn}
            >
              💾 Save Changes
            </button>
          </div>
        </div>

        {/* Profile Stats */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Account Stats</h3>
          <div style={styles.statsGrid}>
            <div style={styles.stat}>
              <div style={styles.statValue}>🎯</div>
              <div style={styles.statLabel}>Member Since</div>
              <div style={styles.statText}>Today</div>
            </div>
            <div style={styles.stat}>
              <div style={styles.statValue}>⭐</div>
              <div style={styles.statLabel}>Profile</div>
              <div style={styles.statText}>
                {previewImage ? 'Complete' : 'Incomplete'}
              </div>
            </div>
            <div style={styles.stat}>
              <div style={styles.statValue}>🔒</div>
              <div style={styles.statLabel}>Security</div>
              <div style={styles.statText}>Active</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: '100%',
    maxWidth: '1000px',
    margin: '0 auto',
  },
  header: {
    marginBottom: '2rem',
  },
  title: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: '0.5rem',
  },
  subtitle: {
    fontSize: '1rem',
    color: '#7f8c8d',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  card: {
    background: 'white',
    borderRadius: '16px',
    padding: '1.75rem',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    marginBottom: '1.5rem',
  },
  cardTitle: {
    fontSize: '1.15rem',
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  imageSection: {
    display: 'grid',
    gridTemplateColumns: '200px 1fr',
    gap: '2rem',
    alignItems: 'start',
  },
  imagePreview: {
    width: '200px',
    height: '200px',
    borderRadius: '15px',
    overflow: 'hidden',
    border: '3px solid #e0e7ff',
    background: '#f8f9fa',
  },
  imageWrapper: {
    position: 'relative',
    width: '100%',
    height: '100%',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  removeBtn: {
    position: 'absolute',
    top: '10px',
    right: '10px',
    background: 'rgba(245, 87, 108, 0.9)',
    color: 'white',
    border: 'none',
    borderRadius: '50%',
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontSize: '1.2rem',
    transition: 'all 0.3s ease',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#95a5a6',
  },
  placeholderIcon: {
    width: '60px',
    height: '60px',
    marginBottom: '0.5rem',
  },
  placeholderText: {
    fontSize: '0.85rem',
  },
  uploadArea: {
    border: '2px dashed #d0d7ff',
    borderRadius: '12px',
    padding: '2rem',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    background: '#f8f9ff',
  },
  uploadAreaDragging: {
    borderColor: '#667eea',
    background: '#e0e7ff',
  },
  uploadIcon: {
    width: '48px',
    height: '48px',
    margin: '0 auto 1rem',
    color: '#667eea',
  },
  uploadText: {
    fontSize: '1rem',
    color: '#2c3e50',
    marginBottom: '0.5rem',
  },
  uploadHint: {
    fontSize: '0.85rem',
    color: '#95a5a6',
  },
  fileInput: {
    display: 'none',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  formRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1.5rem',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    fontSize: '0.9rem',
    fontWeight: '600',
    color: '#2c3e50',
  },
  input: {
    padding: '0.95rem 1.2rem',
    fontSize: '1rem',
    border: '2px solid #e0e7ff',
    borderRadius: '12px',
    outline: 'none',
    transition: 'all 0.3s ease',
    fontFamily: 'inherit',
  },
  textarea: {
    resize: 'vertical',
    minHeight: '100px',
  },
  saveBtn: {
    padding: '1rem 2rem',
    fontSize: '1rem',
    fontWeight: '600',
    border: 'none',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    cursor: 'pointer',
    boxShadow: '0 6px 20px rgba(102, 126, 234, 0.3)',
    transition: 'all 0.3s ease',
    alignSelf: 'flex-start',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '1.5rem',
  },
  stat: {
    textAlign: 'center',
    padding: '1.5rem',
    background: 'linear-gradient(135deg, #f8f9ff 0%, #e0e7ff 100%)',
    borderRadius: '12px',
  },
  statValue: {
    fontSize: '2.5rem',
    marginBottom: '0.5rem',
  },
  statLabel: {
    fontSize: '0.85rem',
    color: '#7f8c8d',
    marginBottom: '0.3rem',
  },
  statText: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#667eea',
  },
};

export default Profile;
