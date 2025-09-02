import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import AddressList from '../components/AddressList';
import AddressForm from '../components/AddressForm';
import { customersAPI, addressesAPI } from '../services/api';

const CustomerDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [searchField, setSearchField] = useState('city');
  const [searchValue, setSearchValue] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

  useEffect(() => {
    fetchCustomerDetails();
    fetchAddresses();
  }, [id]);

  const fetchCustomerDetails = async () => {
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

  const fetchAddresses = async () => {
    try {
      const response = await addressesAPI.getByCustomerId(id);
      setAddresses(response.data);
    } catch (err) {
      console.error('Error fetching addresses:', err);
    }
  };

  const handleDeleteCustomer = async () => {
    if (window.confirm('Are you sure you want to delete this customer? This action cannot be undone.')) {
      try {
        await customersAPI.delete(id);
        navigate('/customers', { 
          state: { message: 'Customer deleted successfully' } 
        });
      } catch (err) {
        setError('Failed to delete customer');
        console.error('Error deleting customer:', err);
      }
    }
  };

  const handleAddAddress = async (addressData) => {
    try {
      await addressesAPI.create(id, addressData);
      setShowAddressForm(false);
      fetchAddresses(); // Refresh addresses
    } catch (err) {
      setError('Failed to add address');
      console.error('Error adding address:', err);
    }
  };

  const handleEditAddress = async (addressData) => {
    try {
      await addressesAPI.update(editingAddress.id, addressData);
      setEditingAddress(null);
      fetchAddresses(); // Refresh addresses
    } catch (err) {
      setError('Failed to update address');
      console.error('Error updating address:', err);
    }
  };

  const handleDeleteAddress = async (addressId) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      try {
        await addressesAPI.delete(addressId);
        fetchAddresses(); // Refresh addresses
      } catch (err) {
        setError('Failed to delete address');
        console.error('Error deleting address:', err);
      }
    }
  };

  const handleSearch = async () => {
    if (!searchValue.trim()) {
      setShowSearchResults(false);
      return;
    }

    try {
      const response = await addressesAPI.search(searchField, searchValue);
      setSearchResults(response.data);
      setShowSearchResults(true);
    } catch (err) {
      setError('Failed to search addresses');
      console.error('Error searching addresses:', err);
    }
  };

  const handleClearSearch = () => {
    setSearchValue('');
    setShowSearchResults(false);
  };

  const markAsSingleAddress = () => {
    // This would typically update a flag in the database
    alert('Customer marked as having only one address');
  };

  if (loading) {
    return <div className="d-flex justify-content-center"><div className="spinner-border"></div></div>;
  }

  if (!customer) {
    return (
      <div className="alert alert-danger">
        Customer not found. <Link to="/customers">Back to customers list</Link>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="row mb-3">
        <div className="col">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/customers">Customers</Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                {customer.first_name} {customer.last_name}
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row">
        <div className="col-md-6">
          <div className="card mb-4">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h3>Customer Details</h3>
              <div>
                <Link 
                  to={`/customers/edit/${customer.id}`} 
                  className="btn btn-warning btn-sm me-2"
                >
                  Edit Customer
                </Link>
                <button
                  onClick={handleDeleteCustomer}
                  className="btn btn-danger btn-sm"
                >
                  Delete Customer
                </button>
              </div>
            </div>
            <div className="card-body">
              <div className="row mb-3">
                <div className="col-sm-4 fw-bold">ID:</div>
                <div className="col-sm-8">{customer.id}</div>
              </div>
              <div className="row mb-3">
                <div className="col-sm-4 fw-bold">First Name:</div>
                <div className="col-sm-8">{customer.first_name}</div>
              </div>
              <div className="row mb-3">
                <div className="col-sm-4 fw-bold">Last Name:</div>
                <div className="col-sm-8">{customer.last_name}</div>
              </div>
              <div className="row mb-3">
                <div className="col-sm-4 fw-bold">Phone Number:</div>
                <div className="col-sm-8">{customer.phone_number}</div>
              </div>
              <div className="row">
                <div className="col-sm-4 fw-bold">Address Count:</div>
                <div className="col-sm-8">
                  {addresses.length} {addresses.length === 1 && (
                    <button
                      onClick={markAsSingleAddress}
                      className="btn btn-outline-info btn-sm ms-2"
                    >
                      Mark as Single Address
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Address Search */}
          <div className="card mb-4">
            <div className="card-header">
              <h4>Search Addresses</h4>
            </div>
            <div className="card-body">
              <div className="row mb-3">
                <div className="col-md-4">
                  <select
                    className="form-select"
                    value={searchField}
                    onChange={(e) => setSearchField(e.target.value)}
                  >
                    <option value="city">City</option>
                    <option value="state">State</option>
                    <option value="pin_code">PIN Code</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control"
                    placeholder={`Search by ${searchField}...`}
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                  />
                </div>
                <div className="col-md-2">
                  <button
                    onClick={handleSearch}
                    className="btn btn-primary w-100"
                  >
                    Search
                  </button>
                </div>
              </div>
              {searchValue && (
                <button
                  onClick={handleClearSearch}
                  className="btn btn-secondary btn-sm"
                >
                  Clear Search
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="col-md-6">
          {/* Address Management */}
          <div className="card mb-4">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h4>Addresses</h4>
              <button
                onClick={() => setShowAddressForm(true)}
                className="btn btn-primary btn-sm"
                disabled={showAddressForm}
              >
                Add New Address
              </button>
            </div>
            <div className="card-body">
              {showAddressForm ? (
                <AddressForm
                  onSubmit={handleAddAddress}
                  onCancel={() => setShowAddressForm(false)}
                  customerId={id}
                />
              ) : editingAddress ? (
                <AddressForm
                  address={editingAddress}
                  onSubmit={handleEditAddress}
                  onCancel={() => setEditingAddress(null)}
                />
              ) : (
                <AddressList
                  addresses={addresses}
                  onEdit={setEditingAddress}
                  onDelete={handleDeleteAddress}
                  customerId={id}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Search Results Modal */}
      {showSearchResults && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Search Results</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowSearchResults(false)}
                ></button>
              </div>
              <div className="modal-body">
                <AddressList
                  addresses={searchResults}
                  onEdit={setEditingAddress}
                  onDelete={handleDeleteAddress}
                />
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowSearchResults(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerDetailPage;