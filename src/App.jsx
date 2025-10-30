
import React, { useState } from 'react';
export default function App() {
  const [role, setRole] = useState('student');
  const [assignments, setAssignments] = useState([
    { id: 1, title: 'Math Homework', due: '2025-11-10', submitted: false },
    { id: 2, title: 'Science Project', due: '2025-11-15', submitted: false }
  ]);
  const [newAssignment, setNewAssignment] = useState({ title: '', due: '' });
  const [confirmId, setConfirmId] = useState(null);

  const handleCreate = () => {
    if (!newAssignment.title || !newAssignment.due) return;
    const newA = { id: Date.now(), title: newAssignment.title, due: newAssignment.due, submitted: false };
    setAssignments([...assignments, newA]);
    setNewAssignment({ title: '', due: '' });
  };

  const handleSubmit = (id) => setConfirmId(id);
  const confirmSubmit = () => {
    setAssignments(assignments.map(a => a.id === confirmId ? { ...a, submitted: true } : a));
    setConfirmId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 bg-yellow-50">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow p-6">
        <header className="flex justify-between items-center mb-4 bg-gray-100">
          <h1 className="text-xl font-bold">Student Assignment Dashboard</h1>
          <select value={role} onChange={e => setRole(e.target.value)} className="border rounded p-2">
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>
        </header>

        {role === 'admin' && (
          <div className="mb-6 space-y-2">
            <input
              type="text"
              placeholder="Assignment Title"
              value={newAssignment.title}
              onChange={e => setNewAssignment({ ...newAssignment, title: e.target.value })}
              className="border rounded p-2 w-full"
            />
            <input
              type="date"
              value={newAssignment.due}
              onChange={e => setNewAssignment({ ...newAssignment, due: e.target.value })}
              className="border rounded p-2 w-full"
            />
            <button onClick={handleCreate} className="bg-blue-500 text-white px-4 py-2 rounded">Add Assignment</button>
          </div>
        )}

        <ul className="space-y-4">
          {assignments.map(a => (
            <li key={a.id} className="p-4 border rounded flex justify-between items-center">
              <div>
                <h2 className="font-semibold">{a.title}</h2>
                <p className="text-sm text-gray-500">Due: {a.due}</p>
              </div>
              {role === 'student' ? (
                a.submitted ? (
                  <span className="text-green-600 font-medium">Submitted</span>
                ) : (
                  <button onClick={() => handleSubmit(a.id)} className="bg-blue-500 text-white px-3 py-1 rounded text-sm">Mark Submitted</button>
                )
              ) : (
                <span className={`text-sm ${a.submitted ? 'text-green-600' : 'text-red-600'}`}>{a.submitted ? 'Done' : 'Pending'}</span>
              )}
            </li>
          ))}
        </ul>

        {confirmId && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-white p-6 rounded shadow">
              <p className="mb-4">Are you sure you’ve submitted this assignment?</p>
              <div className="flex justify-end gap-2">
                <button onClick={() => setConfirmId(null)} className="border px-3 py-1 rounded">Cancel</button>
                <button onClick={confirmSubmit} className="bg-green-500 text-white px-3 py-1 rounded">Confirm</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
