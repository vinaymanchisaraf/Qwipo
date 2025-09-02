import React, { useState, useEffect } from 'react';

const AddressForm = ({ address, customerId, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    address_details: '',
    city: '',
    state: '',
    pin_code: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (address) {
      setFormData({
        address_details: address.address_details || '',
        city: address.city || '',
        state: address.state || '',
        pin_code: address.pin_code || ''
      });
    }
  }, [address]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.address_details.trim()) {
      newErrors.address_details = 'Address details are required';
    }
    
    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }
    
    if (!formData.state.trim()) {
      newErrors.state = 'State is required';
    }
    
    if (!formData.pin_code.trim()) {
      newErrors.pin_code = 'PIN code is required';
    } else if (!/^\d{6}$/.test(formData.pin_code)) {
      newErrors.pin_code = 'PIN code must be 6 digits';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3>{address ? 'Edit Address' : 'Add New Address'}</h3>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="address_details" className="form-label">Address Details</label>
            <textarea
              className={`form-control ${errors.address_details ? 'is-invalid' : ''}`}
              id="address_details"
              name="address_details"
              value={formData.address_details}
              onChange={handleChange}
              rows="3"
            />
            {errors.address_details && <div className="invalid-feedback">{errors.address_details}</div>}
          </div>
          
          <div className="mb-3">
            <label htmlFor="city" className="form-label">City</label>
            <input
              type="text"
              className={`form-control ${errors.city ? 'is-invalid' : ''}`}
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
            />
            {errors.city && <div className="invalid-feedback">{errors.city}</div>}
          </div>
          
          <div className="mb-3">
            <label htmlFor="state" className="form-label">State</label>
            <input
              type="text"
              className={`form-control ${errors.state ? 'is-invalid' : ''}`}
              id="state"
              name="state"
              value={formData.state}
              onChange={handleChange}
            />
            {errors.state && <div className="invalid-feedback">{errors.state}</div>}
          </div>
          
          <div className="mb-3">
            <label htmlFor="pin_code" className="form-label">PIN Code</label>
            <input
              type="text"
              className={`form-control ${errors.pin_code ? 'is-invalid' : ''}`}
              id="pin_code"
              name="pin_code"
              value={formData.pin_code}
              onChange={handleChange}
            />
            {errors.pin_code && <div className="invalid-feedback">{errors.pin_code}</div>}
          </div>
          
          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-primary">
              {address ? 'Update' : 'Add'} Address
            </button>
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddressForm;