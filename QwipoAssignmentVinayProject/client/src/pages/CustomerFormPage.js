import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import CustomerForm from '../components/CustomerForm';
import { customersAPI } from '../services/api';

const CustomerFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(!!id);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (id) {
      fetchCustomer();
    }
  }, [id]);

  const fetchCustomer = async () => {
    try {
      setLoading(true);
      const response = await customersAPI.getById(id);
      setCustomer(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch customer details');
      console.error('Error fetching customer:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (customerData) => {
    try {
      if (id) {
        // Update existing customer
        await customersAPI.update(id, customerData);
        setSuccessMessage('Customer updated successfully!');
      } else {
        // Create new customer
        const response = await customersAPI.create(customerData);
        setSuccessMessage('Customer created successfully!');
        
        // Redirect to the new customer's detail page after a short delay
        setTimeout(() => {
          navigate(`/customers/${response.data.customer.id}`);
        }, 1500);
      }
      
      setError('');
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError(id ? 'Failed to update customer' : 'Failed to create customer');
      }
      console.error('Error saving customer:', err);
    }
  };

  const handleCancel = () => {
    navigate(-1); // Go back to previous page
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="row mb-3">
        <div className="col">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="/customers">Customers</Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                {id ? 'Edit Customer' : 'New Customer'}
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card">
            <div className="card-header bg-primary text-white">
              <h3 className="card-title mb-0">
                {id ? 'Edit Customer' : 'Create New Customer'}
              </h3>
            </div>
            <div className="card-body">
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}
              
              {successMessage && (
                <div className="alert alert-success" role="alert">
                  {successMessage}
                </div>
              )}

              <CustomerForm
                customer={customer}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
              />
            </div>
          </div>

          {/* Additional information for new customers */}
          {!id && (
            <div className="card mt-4">
              <div className="card-header bg-light">
                <h5 className="card-title mb-0">Information</h5>
              </div>
              <div className="card-body">
                <p className="card-text">
                  After creating a customer, you'll be able to:
                </p>
                <ul>
                  <li>Add multiple addresses for this customer</li>
                  <li>Search for this customer by name or phone number</li>
                  <li>View and edit all customer details</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerFormPage;