import { useState } from 'react';

const sampleUsers = [
  {
    id: 1,
    name: 'Sarah Johnson',
    email: 'sarah.johnson@example.com',
    level: 'Advanced',
    joinedDate: 'Mar 2023',
    avatar: 'SJ',
    skills: ['ReactJS', 'NodeJS', 'DSA'],
    testsAttempted: 15,
    avgScore: 82
  },
  {
    id: 2,
    name: 'Rahul Kumar',
    email: 'rahul.kumar@example.com',
    level: 'Intermediate',
    joinedDate: 'Jun 2024',
    avatar: 'RK',
    skills: ['JavaScript', 'Python', 'SQL'],
    testsAttempted: 8,
    avgScore: 76
  },
  {
    id: 3,
    name: 'Priya Patel',
    email: 'priya.patel@example.com',
    level: 'Beginner',
    joinedDate: 'Jan 2025',
    avatar: 'PP',
    skills: ['HTML', 'CSS', 'JavaScript'],
    testsAttempted: 3,
    avgScore: 68
  },
  {
    id: 4,
    name: 'Amit Singh',
    email: 'amit.singh@example.com',
    level: 'Advanced',
    joinedDate: 'Feb 2023',
    avatar: 'AS',
    skills: ['Full Stack Dev', 'System Design', 'AWS'],
    testsAttempted: 25,
    avgScore: 89
  }
];

export default function Profile() {
  const [currentUserIndex, setCurrentUserIndex] = useState(0);
  const user = sampleUsers[currentUserIndex];

  const getAvatarColor = (index) => {
    const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500'];
    return colors[index % colors.length];
  };

  const handleNextUser = () => {
    setCurrentUserIndex((prev) => (prev + 1) % sampleUsers.length);
  };

  const handlePrevUser = () => {
    setCurrentUserIndex((prev) => (prev - 1 + sampleUsers.length) % sampleUsers.length);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8">My Profile</h1>
      
      <div className="bg-white border border-slate-200 rounded-lg p-8">
        <div className="flex items-center gap-6 mb-8">
          <div className={`w-20 h-20 ${getAvatarColor(currentUserIndex)} rounded-full flex items-center justify-center text-white text-2xl font-bold`}>
            {user.avatar}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{user.name}</h2>
            <p className="text-slate-600">{user.email}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="border-t border-slate-200 pt-4">
            <h3 className="font-bold text-slate-900 mb-2">Profile Information</h3>
            <div className="grid grid-cols-2 gap-4 text-slate-600">
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Level:</strong> {user.level}</p>
              <p><strong>Member Since:</strong> {user.joinedDate}</p>
              <p><strong>Tests Attempted:</strong> {user.testsAttempted}</p>
              <p><strong>Average Score:</strong> {user.avgScore}%</p>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <h3 className="font-bold text-slate-900 mb-2">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {user.skills.map((skill, idx) => (
                <span key={idx} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <h3 className="font-bold text-slate-900 mb-4">User Navigation</h3>
            <div className="flex gap-2 mb-4">
              <button onClick={handlePrevUser} className="flex-1 bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded transition duration-200">
                Previous User
              </button>
              <button onClick={handleNextUser} className="flex-1 bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded transition duration-200">
                Next User
              </button>
            </div>
            <p className="text-center text-sm text-slate-600">User {currentUserIndex + 1} of {sampleUsers.length}</p>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <h3 className="font-bold text-slate-900 mb-4">Actions</h3>
            <div className="space-y-2">
              <button className="w-full bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded transition duration-200">
                Edit Profile
              </button>
              <button className="w-full bg-slate-200 hover:bg-slate-300 text-slate-900 px-4 py-2 rounded transition duration-200">
                Change Password
              </button>
              <button className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition duration-200">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
