import { useState, useEffect } from 'react';
import Greeting from './components/Greeting';
import './App.css';

// 🆕 ১. টাইপস্ক্রিপ্টকে বোঝানোর জন্য Employee-এর একটি নির্দিষ্ট টাইপ তৈরি করলাম
interface Employee {
  id: number;
  name: string;
  role: string;
}

function App() {
  // 🆕 ২. useState-কে <Employee[]> দিয়ে বলে দিলাম যে এই লিস্টে শুধু Employee টাইপের ডেটাই থাকবে
  const [employees, setEmployees] = useState<Employee[]>(() => {
    const savedData = localStorage.getItem('ems_employees');
    if (savedData) {
      return JSON.parse(savedData);
    } else {
      return [
        { id: 1, name: "Engineer Md. Sabir Hossain", role: "Founder & CEO" },
        { id: 2, name: "Sabbir", role: "Frontend Developer" }
      ];
    }
  });

  useEffect(() => {
    localStorage.setItem('ems_employees', JSON.stringify(employees));
  }, [employees]);

  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newRole) return;

    const newId = employees.length > 0 ? Math.max(...employees.map(emp => emp.id)) + 1 : 1;
    
    // 🆕 ৩. নতুন ডেটাগুলো স্বয়ংক্রিয়ভাবে Employee টাইপের হয়ে যাবে
    const newEmp: Employee = { id: newId, name: newName, role: newRole };
    
    setEmployees([...employees, newEmp]); 
    setNewName('');
    setNewRole('');
  };

  const handleDeleteEmployee = (idToDelete: number) => {
    const updatedList = employees.filter((emp) => emp.id !== idToDelete);
    setEmployees(updatedList);
  };

  const handleEditEmployee = (idToEdit: number, updatedName: string, updatedRole: string) => {
    const updatedList = employees.map((emp) => 
      emp.id === idToEdit ? { ...emp, name: updatedName, role: updatedRole } : emp
    );
    setEmployees(updatedList);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-3xl mx-auto px-5">
        
        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-8">
          Right Academy <span className="text-blue-600">EMS</span>
        </h1>
        
        <form onSubmit={handleAddEmployee} className="bg-white p-6 rounded-xl shadow-md border-t-4 border-green-500 mb-8">
          <h3 className="text-lg font-bold text-gray-700 mb-4">Add New Teacher / Staff</h3>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <input 
              type="text" 
              placeholder="Enter Name" 
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="flex-1 border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <input 
              type="text" 
              placeholder="Enter Designation" 
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              className="flex-1 border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <button type="submit" className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-5 rounded-lg transition-colors">
              ➕ Add
            </button>
          </div>
        </form>

        <div className="space-y-4">
          {employees.map((emp) => (
            <Greeting 
              key={emp.id} 
              id={emp.id} 
              name={emp.name} 
              role={emp.role} 
              onDelete={handleDeleteEmployee} 
              onEdit={handleEditEmployee}
            />
          ))}
        </div>
        
      </div>
    </div>
  );
}

export default App;