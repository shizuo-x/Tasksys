import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const ManagerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCreateProfile, setShowCreateProfile] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    name: '',
    email: '',
    skills: '',
    experience: '',
    availability: true
  });
  const [submittingProfile, setSubmittingProfile] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/api/tasks/all`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      setMessage({ type: 'error', text: 'Failed to fetch tasks' });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleMatchProfiles = async (taskId) => {
    try {
      const token = localStorage.getItem('token');
      setMessage({ type: 'info', text: 'AI is analyzing profiles... Please wait.' });

      const response = await axios.post(
        `${API_URL}/api/tasks/${taskId}/match-profiles`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setSelectedTask(response.data);
      fetchTasks();
      setMessage({ type: 'success', text: 'Profiles matched successfully!' });
    } catch (error) {
      console.error('Error matching profiles:', error);
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Failed to match profiles' 
      });
    }
  };

  const handleAssignProfile = async (taskId, profileId) => {
    try {
      const token = localStorage.getItem('token');
      setMessage({ type: 'info', text: 'Assigning profile...' });

      await axios.post(
        `${API_URL}/api/tasks/${taskId}/assign`,
        { profileId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage({ type: 'success', text: 'Profile assigned successfully!' });
      setSelectedTask(null);
      fetchTasks();
    } catch (error) {
      console.error('Error assigning profile:', error);
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Failed to assign profile' 
      });
    }
  };

  const handleCreateProfile = async (e) => {
    e.preventDefault();
    setSubmittingProfile(true);
    setMessage({ type: '', text: '' });

    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_URL}/api/profiles`, profileForm, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMessage({ type: 'success', text: 'Profile created successfully!' });
      setProfileForm({
        name: '',
        email: '',
        skills: '',
        experience: '',
        availability: true
      });
      setShowCreateProfile(false);
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Failed to create profile' 
      });
    } finally {
      setSubmittingProfile(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500';
      case 'assigned':
        return 'bg-green-500/20 text-green-400 border-green-500';
      case 'completed':
        return 'bg-blue-500/20 text-blue-400 border-blue-500';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500';
    }
  };

  const pendingTasks = tasks.filter(t => t.status === 'pending');
  const assignedTasks = tasks.filter(t => t.status === 'assigned');

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-purple-400">Manager Dashboard</h1>
              <p className="text-gray-400 text-sm sm:text-base">Welcome, {user?.username}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
              <button
                onClick={() => setShowCreateProfile(!showCreateProfile)}
                className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-3 sm:px-4 rounded-lg transition duration-200 text-sm sm:text-base"
              >
                {showCreateProfile ? 'Cancel' : '+ Add Profile'}
              </button>
              <button
                onClick={handleLogout}
                className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-3 sm:px-4 rounded-lg transition duration-200 text-sm sm:text-base"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Messages */}
        {message.text && (
          <div className={`mb-4 sm:mb-6 px-3 sm:px-4 py-2 sm:py-3 rounded-lg border text-sm sm:text-base ${
            message.type === 'success' 
              ? 'bg-green-500/20 border-green-500 text-green-400' 
              : message.type === 'error'
              ? 'bg-red-500/20 border-red-500 text-red-400'
              : 'bg-blue-500/20 border-blue-500 text-blue-400'
          }`}>
            {message.text}
          </div>
        )}

        {/* Create Profile Form */}
        {showCreateProfile && (
          <div className="bg-gray-800 rounded-xl p-4 sm:p-6 mb-6 sm:mb-8 shadow-lg border border-gray-700">
            <h3 className="text-lg sm:text-xl font-semibold text-white mb-4 sm:mb-6">Add New Profile</h3>

            <form onSubmit={handleCreateProfile} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-1 sm:mb-2">Name</label>
                  <input
                    type="text"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({...profileForm, name: e.target.value})}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm sm:text-base"
                    placeholder="Full name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-1 sm:mb-2">Email</label>
                  <input
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({...profileForm, email: e.target.value})}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm sm:text-base"
                    placeholder="email@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-1 sm:mb-2">Skills</label>
                <textarea
                  value={profileForm.skills}
                  onChange={(e) => setProfileForm({...profileForm, skills: e.target.value})}
                  rows="3"
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm sm:text-base"
                  placeholder="e.g., React, Node.js, Python, AWS"
                  required
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-1 sm:mb-2">Experience</label>
                <textarea
                  value={profileForm.experience}
                  onChange={(e) => setProfileForm({...profileForm, experience: e.target.value})}
                  rows="2"
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm sm:text-base"
                  placeholder="e.g., 5 years in full-stack development"
                  required
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={profileForm.availability}
                  onChange={(e) => setProfileForm({...profileForm, availability: e.target.checked})}
                  className="w-4 h-4 sm:w-5 sm:h-5 rounded border-gray-600 bg-gray-700 text-purple-600 focus:ring-purple-500"
                />
                <label className="ml-2 sm:ml-3 text-gray-300 text-sm sm:text-base">Available for new assignments</label>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  type="submit"
                  disabled={submittingProfile}
                  className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 sm:py-3 px-3 sm:px-4 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                >
                  {submittingProfile ? 'Creating...' : 'Create Profile'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateProfile(false)}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 sm:py-3 px-3 sm:px-4 rounded-lg transition duration-200 text-sm sm:text-base"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-8 sm:py-12">
            <div className="text-gray-400 text-lg sm:text-xl">Loading tasks...</div>
          </div>
        ) : (
          <div className="space-y-6 sm:space-y-8">
            {/* Pending Tasks Section */}
            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 flex items-center flex-wrap gap-2">
                <span className="bg-yellow-500/20 text-yellow-400 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm">
                  {pendingTasks.length}
                </span>
                Pending Tasks
              </h2>

              {pendingTasks.length === 0 ? (
                <div className="bg-gray-800 rounded-xl p-8 sm:p-12 text-center border border-gray-700">
                  <p className="text-gray-400 text-base sm:text-lg">No pending tasks</p>
                </div>
              ) : (
                <div className="grid gap-4 sm:gap-6">
                  {pendingTasks.map((task) => (
                    <div key={task._id} className="bg-gray-800 rounded-xl p-4 sm:p-6 shadow-lg border border-gray-700 hover:border-gray-600 transition duration-200">
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-3 sm:gap-0 mb-3 sm:mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg sm:text-xl font-semibold text-white mb-1 sm:mb-2">{task.title}</h3>
                          <p className="text-gray-300 text-sm sm:text-base">{task.description}</p>
                        </div>
                        <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium border ${getStatusColor(task.status)} w-fit`}>
                          {task.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 mb-3 sm:mb-4 text-xs sm:text-sm">
                        <div>
                          <span className="text-gray-500">Due Date:</span>
                          <span className="text-gray-300 ml-2">{new Date(task.date).toLocaleDateString()}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Created:</span>
                          <span className="text-gray-300 ml-2">{new Date(task.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="bg-gray-700/50 rounded-lg p-3 sm:p-4 mb-3 sm:mb-4">
                        <h4 className="text-xs sm:text-sm font-medium text-gray-400 mb-1 sm:mb-2">Skill Requirements:</h4>
                        <p className="text-gray-300 text-sm sm:text-base">{task.skillRequirements}</p>
                      </div>

                      <div className="flex flex-col gap-3 sm:gap-4">
                        {selectedTask?._id === task._id && selectedTask.matchedProfiles?.length > 0 ? (
                          <div className="flex-1">
                            <h4 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4 flex items-center gap-2">
                              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                              </svg>
                              AI-Matched Profiles
                            </h4>
                            <div className="space-y-3 sm:space-y-4">
                              {selectedTask.matchedProfiles.map((match) => (
                                match.profileId && (
                                  <div key={match.profileId._id} className="bg-blue-500/10 border border-blue-500 rounded-lg p-3 sm:p-4">
                                    <div className="flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-0 mb-2">
                                      <h5 className="font-semibold text-white text-sm sm:text-base">{match.profileId.name}</h5>
                                      <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full font-medium w-fit">
                                        {match.score}% match
                                      </span>
                                    </div>
                                    <p className="text-gray-300 text-xs sm:text-sm mb-1 sm:mb-2">{match.profileId.email}</p>
                                    <p className="text-gray-400 text-xs sm:text-sm mb-2 sm:mb-4">{match.profileId.skills}</p>
                                    <p className="text-gray-300 text-xs sm:text-sm mb-3 sm:mb-4 italic">"{match.reason}"</p>
                                    <button
                                      onClick={() => handleAssignProfile(task._id, match.profileId._id)}
                                      className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-3 sm:px-4 rounded-lg transition duration-200 text-sm sm:text-base"
                                    >
                                      Assign {match.profileId.name}
                                    </button>
                                  </div>
                                )
                              ))}
                            </div>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleMatchProfiles(task._id)}
                            className="w-full sm:flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 sm:py-3 px-3 sm:px-4 rounded-lg transition duration-200 flex items-center justify-center gap-2 text-sm sm:text-base"
                          >
                            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            Search Suitable Profiles (AI)
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Assigned Tasks Section */}
            <section>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 flex items-center flex-wrap gap-2">
                <span className="bg-green-500/20 text-green-400 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm">
                  {assignedTasks.length}
                </span>
                Assigned Tasks
              </h2>

              {assignedTasks.length === 0 ? (
                <div className="bg-gray-800 rounded-xl p-8 sm:p-12 text-center border border-gray-700">
                  <p className="text-gray-400 text-base sm:text-lg">No assigned tasks yet</p>
                </div>
              ) : (
                <div className="grid gap-4 sm:gap-6">
                  {assignedTasks.map((task) => (
                    <div key={task._id} className="bg-gray-800 rounded-xl p-4 sm:p-6 shadow-lg border border-green-700 hover:border-green-600 transition duration-200">
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-3 sm:gap-0 mb-3 sm:mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg sm:text-xl font-semibold text-white mb-1 sm:mb-2">{task.title}</h3>
                          <p className="text-gray-300 text-sm sm:text-base">{task.description}</p>
                        </div>
                        <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium border ${getStatusColor(task.status)} w-fit`}>
                          {task.status}
                        </span>
                      </div>

                      <div className="bg-green-500/10 border border-green-500 rounded-lg p-3 sm:p-4 mb-3 sm:mb-4">
                        <div className="flex items-start gap-3">
                          <svg className="w-5 h-5 sm:w-6 sm:h-6 text-green-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <div>
                            <p className="text-green-400 font-semibold text-sm sm:text-base">Assigned to: {task.assignedTo}</p>
                            <p className="text-green-300 text-xs sm:text-sm">Profile successfully assigned</p>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 text-xs sm:text-sm">
                        <div>
                          <span className="text-gray-500">Due Date:</span>
                          <span className="text-gray-300 ml-2">{new Date(task.date).toLocaleDateString()}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Assigned:</span>
                          <span className="text-gray-300 ml-2">{new Date(task.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

export default ManagerDashboard;