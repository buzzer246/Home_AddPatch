import React, { useState } from 'react';

const AddPatchPage = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    patchType: '',
    message: '',
    agreement: false,
    newsletter: false
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for submitting your patch! It will remain private until November 25, 2025.');
    setSubmitted(true);
  };

  const patchTypes = [
    { id: 'purple', color: '#6f42c1', name: 'Purple Patch', icon: '💜', description: 'Share your story of survival' },
    { id: 'orange', color: '#fd7e14', name: 'Orange Patch', icon: '🧡', description: 'Make a pledge for change' },
    { id: 'white', color: '#6c757d', name: 'White Patch', icon: '⚪', description: 'Honor a survivor or memory' },
    { id: 'red', color: '#dc3545', name: 'Red Patch', icon: '❤️', description: 'Express solidarity and support' }
  ];

  if (submitted) {
    return (
      <div className="quilt-bg min-vh-100 d-flex align-items-center">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <div className="text-center p-5 bg-white rounded shadow">
                <div className="display-1 text-success mb-4">✓</div>
                <h2 className="mb-4">Thank You!</h2>
                <p className="lead">
                  Your patch will remain private until November 25, 2025. 
                  Together, we are creating a powerful symbol of courage and solidarity.
                </p>
                <button 
                  className="btn btn-primary-custom mt-3"
                  onClick={() => setSubmitted(false)}
                >
                  Add Another Patch
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="quilt-bg min-vh-100 py-5">
      <div className="container">
        {/* Intro Section */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8 text-center">
            <h1 className="display-5 fw-bold mb-3">Stitch Your Patch into History</h1>
            <p className="lead">
              Your voice strengthens our collective stand. Choose how you want to contribute.
            </p>
            <p className="text-muted">
              Each patch color represents a different type of contribution. Select the one that 
              best represents your message of courage and solidarity against gender-based violence.
            </p>
          </div>
        </div>

        {/* Form Section */}
        <div className="row justify-content-center">
          <div className="col-lg-12">
            <div className="form-section">
              <form onSubmit={handleSubmit}>
                {/* Patch Type Selection */}
                <div className="mb-4">
                  <label className="form-label fw-bold">Choose Your Patch Type</label>
                  <div className="row">
                    {patchTypes.map(patch => (
                      <div key={patch.id} className="col-md-6">
                        <div 
                          className={`patch-option ${formData.patchType === patch.id ? 'border-3' : ''} patch-${patch.id}`}
                          onClick={() => setFormData(prev => ({ ...prev, patchType: patch.id }))}
                        >
                          <div className={`patch-icon icon-${patch.id}`}>
                            {patch.icon}
                          </div>
                          <h5 className="fw-bold">{patch.name}</h5>
                          <p className="small mb-0">{patch.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Form Fields */}
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="name" className="form-label">Name (Optional)</label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      value={formData.name}
                      placeholder='Enter your Name'
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="email" className="form-label">Email *</label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      placeholder='Enter your Email'
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                {/* Conditional Text Area */}
                <div className="mb-3">
                  <label htmlFor="message" className="form-label">
                    Your {formData.patchType ? patchTypes.find(p => p.id === formData.patchType)?.name : 'Patch'} Message
                  </label>
                  <textarea
                    className="form-control"
                    id="message"
                    name="message"
                    rows="4"
                    placeholder="Share your story, pledge, tribute, or message of solidarity..."
                    value={formData.message}
                    onChange={handleInputChange}
                  ></textarea>
                </div>

                {/* File Upload */}
                <div className="mb-3">
                  <label htmlFor="imageUpload" className="form-label">Upload an Image (Optional)</label>
                  <input
                    type="file"
                    className="form-control"
                    id="imageUpload"
                    accept="image/*"
                  />
                  <div className="form-text">
                    You can upload an image that represents your patch (max 5MB)
                  </div>
                </div>

                {/* Checkboxes */}
                <div className="mb-4">
                  <div className="form-check mb-2">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="agreement"
                      name="agreement"
                      required
                      checked={formData.agreement}
                      onChange={handleInputChange}
                    />
                    <label className="form-check-label" htmlFor="agreement">
                      I agree to the terms and understand my patch will be revealed on November 25, 2025
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="newsletter"
                      name="newsletter"
                      checked={formData.newsletter}
                      onChange={handleInputChange}
                    />
                    <label className="form-check-label" htmlFor="newsletter">
                      I want to receive updates about the Quilt of Courage project
                    </label>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="text-center">
                  <button 
                    type="submit" 
                    className="btn btn-primary btn-lg px-5" onClick={{handleSubmit}}
                  >
                    Submit Your Patch
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddPatchPage;