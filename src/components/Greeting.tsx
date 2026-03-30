import { useState } from 'react';

interface GreetingProps {
  id: number;
  name: string;
  role: string;
  onDelete: (id: number) => void; 
  onEdit: (id: number, newName: string, newRole: string) => void; // 🆕 নতুন প্রপস
}

function Greeting(props: GreetingProps) {
  const [isPresent, setIsPresent] = useState(false);
  
  // 🆕 এডিট করার জন্য নতুন ৩টি State
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(props.name);
  const [editRole, setEditRole] = useState(props.role);

  // সেভ বাটনে ক্লিক করলে কী হবে
  const handleSave = () => {
    props.onEdit(props.id, editName, editRole);
    setIsEditing(false); // সেভ করার পর এডিট মোড বন্ধ করে দাও
  };

  return (
    <div className="relative bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow border-l-4 border-cyan-500 group">
      
      {/* ⚙️ ডিলিট এবং এডিট বাটন (একদম ডান কোণায়) */}
      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          onClick={() => setIsEditing(true)}
          className="text-blue-500 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1 rounded-md text-sm font-semibold transition-colors"
        >
          ✏️ Edit
        </button>
        <button 
          onClick={() => props.onDelete(props.id)}
          className="text-red-400 hover:text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1 rounded-md text-sm font-semibold transition-colors"
        >
          ❌ Delete
        </button>
      </div>

      {/* 🪄 শর্ত: যদি এডিট মোড চালু থাকে, তবে ইনপুট বক্স দেখাও, নাহলে সাধারণ কার্ড দেখাও */}
      {isEditing ? (
        <div className="mt-6 space-y-3">
          <input 
            type="text" 
            value={editName} 
            onChange={(e) => setEditName(e.target.value)} 
            className="w-full border border-blue-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input 
            type="text" 
            value={editRole} 
            onChange={(e) => setEditRole(e.target.value)} 
            className="w-full border border-blue-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <div className="flex gap-2 pt-2">
            <button onClick={handleSave} className="bg-green-500 text-white px-4 py-1.5 rounded-lg text-sm font-bold">✅ Save</button>
            <button onClick={() => setIsEditing(false)} className="bg-gray-400 text-white px-4 py-1.5 rounded-lg text-sm font-bold">Cancel</button>
          </div>
        </div>
      ) : (
        <>
          <h2 className="text-xl font-bold text-gray-800 mb-1 mt-4">{props.name} 🎓</h2>
          <p className="text-gray-600 mb-4"><span className="font-semibold">Designation:</span> {props.role}</p>
          
          {isPresent ? (
            <p className="text-green-600 font-bold text-lg flex items-center gap-2">
              ✅ <span className="bg-green-100 px-3 py-1 rounded-full text-sm">Present</span>
            </p>
          ) : (
            <button 
              onClick={() => setIsPresent(true)} 
              className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              Mark Attendance
            </button>
          )}
        </>
      )}

    </div>
  );
}

export default Greeting;