import React from 'react';
import { Link } from 'react-router-dom';

const CustomerList = ({ customers, onDelete, onEdit }) => {
  if (!customers || customers.length === 0) {
    return <div className="alert alert-info">No customers found</div>;
  }

  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Phone Number</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.id}</td>
              <td>{customer.first_name}</td>
              <td>{customer.last_name}</td>
              <td>{customer.phone_number}</td>
              <td>
                <Link 
                  to={`/customers/${customer.id}`} 
                  className="btn btn-info btn-sm me-2"
                >
                  View
                </Link>
                <button
                  onClick={() => onEdit(customer)}
                  className="btn btn-warning btn-sm me-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(customer.id)}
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

export default CustomerList;