import React from 'react';

const AddressList = ({ addresses, onEdit, onDelete, customerId }) => {
  if (!addresses || addresses.length === 0) {
    return (
      <div className="alert alert-info">
        {customerId ? 'No addresses found for this customer' : 'No addresses found'}
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Address Details</th>
            <th>City</th>
            <th>State</th>
            <th>PIN Code</th>
            {!customerId && <th>Customer Name</th>}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {addresses.map((address) => (
            <tr key={address.id}>
              <td>{address.id}</td>
              <td>{address.address_details}</td>
              <td>{address.city}</td>
              <td>{address.state}</td>
              <td>{address.pin_code}</td>
              {!customerId && (
                <td>{address.first_name} {address.last_name}</td>
              )}
              <td>
                <button
                  onClick={() => onEdit(address)}
                  className="btn btn-warning btn-sm me-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(address.id)}
                  className="btn btn-danger btn-sm"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AddressList;