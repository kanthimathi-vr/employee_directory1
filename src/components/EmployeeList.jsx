import React, { useState } from 'react';
import EmployeeCard from './EmployeeCard';

const initialEmployees = [
  {
    id: 1,
    name: 'Alice Johnson',
    designation: 'Junior Developer',
    department: 'Engineering',
    isActive: true,
  },
  {
    id: 2,
    name: 'Bob Smith',
    designation: 'UI Designer',
    department: 'Design',
    isActive: false,
  },
  {
    id: 3,
    name: 'Carlos Lee',
    designation: 'Product Manager',
    department: 'Product',
    isActive: true,
  },
];

const EmployeeList = () => {
  const [employees, setEmployees] = useState(initialEmployees);

  const handlePromote = (id) => {
    const updated = employees.map(emp =>
      emp.id === id
        ? { ...emp, designation: `Senior ${emp.designation}` }
        : emp
    );
    setEmployees(updated);
  };

  return (
    <div className="p-6 flex flex-wrap justify-center gap-6">
      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          {...employee}
          onPromote={() => handlePromote(employee.id)}
        />
      ))}
    </div>
  );
};

export default EmployeeList;
