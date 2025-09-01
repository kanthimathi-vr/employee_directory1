import React from 'react';
import EmployeeList from './components/EmployeeList';

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-center py-8">👥 Employee Directory</h1>
      <EmployeeList />
    </div>
  );
};

export default App;
