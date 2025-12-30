import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiChevronRight, FiUsers, FiCalendar } from 'react-icons/fi';
function CreateSession() {
  const [selected, setSelected] = useState('');
  const navigate = useNavigate();
  const sessionTypes = [
    {
      id: 'normal',
      title: 'Normal Service',
      description: 'Regular weekly church service.',
      icon: <FiCalendar className="w-8 h-8 text-black" />,
      route: '/normal', // where to navigate
    },
    {
      id: 'joint',
      title: 'Joint Service',
      description: 'Combined service or special event.',
      icon: <FiUsers className="w-8 h-8 text-black" />,
      route: '/joint', // where to navigate
    },
  ];
  const handleCreate = () => {
    if (selected) {
      const session = sessionTypes.find((s) => s.id === selected);
      navigate(session.route);
    }
  };
  return (
    <div className="min-h-screen flex flex-col items-center p-6 mt-20">
     <h1 className='text-3xl font-bold mb-5'>Let's Create a service</h1>
      <p className="text-gray-800 text-center">
        Choose a service type below to begin your attendance
      </p>
      <div className="mt-15 grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl ">
        {sessionTypes.map((session) => (
          <div
            key={session.id}
            onClick={() => setSelected(session.id)}
            className={`rounded shadow cursor-pointer flex items-center justify-between p-6 rounded-lg shadow-lg bg-white hover:bg-blue-50 transition border-2 ${
              selected === session.id ? 'border-blue-500' : 'border-transparent'
            }`}
          >
            <div className="flex items-center gap-4">
              {/* Main Icon */}
              <div className=''>{session.icon}</div>
              <div>
                <h2 className='font-medium'>{session.title}</h2>
                <p className="text-gray-600">{session.description}</p>
              </div>
            </div>
            {/* Chevron Icon */}
            <FiChevronRight className="w-6 h-6 text-gray-400" />
          </div>
        ))}
      </div>
      {selected && (
        <button
          onClick={handleCreate}
          className="w-full md:w-1/2 py-4 bg-blue-600 rounded-lg text-white font-medium mt-15 cursor-pointer"
        >
          Create Session
        </button>
      )}
    </div>
  );
}
export default CreateSession;