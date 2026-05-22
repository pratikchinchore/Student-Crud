import React from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

function App() {
  return (
    <div className="container mt-4">
      <h2 className="mb-4">
        Student Management System
      </h2>

      <StudentForm />
      <StudentList />
    </div>
  );
}

export default App;