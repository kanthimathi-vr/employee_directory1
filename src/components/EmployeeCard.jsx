import React, { Component } from 'react';

class EmployeeCard extends Component {
  render() {
    const { name, designation, department, isActive, onPromote } = this.props;

    return (
      <div className="w-72 bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
        <h2 className="text-xl font-bold">{name}</h2>
        <p className="mt-2 text-gray-600">Department: {department}</p>
        <p className="text-gray-800 font-medium">Designation: {designation}</p>
        
        {isActive ? (
          <p className="text-green-600 mt-2">✔️ Active</p>
        ) : (
          <p className="text-red-500 font-semibold mt-2">❌ Not Available</p>
        )}

        <button
          onClick={onPromote}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Promote
        </button>
      </div>
    );
  }
}

export default EmployeeCard;
