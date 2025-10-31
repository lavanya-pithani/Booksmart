
import React, { useState, FormEvent } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { useToast } from '../contexts/ToastContext';

const Profile: React.FC = () => {
  const { user, updateUser } = useAuth();
  const { addToast } = useToast();
  
  const [isEditing, setIsEditing] = useState(false);
  // Initialize name state with user's name. It will be null initially if user is not loaded yet.
  const [name, setName] = useState(user?.name || '');

  // Effect to update local name state if the user object changes (e.g., after initial load)
  React.useEffect(() => {
    if (user) {
      setName(user.name);
    }
  }, [user]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  const handleEditToggle = () => {
    // If entering edit mode, set the current name. If cancelling, the name state is just discarded.
    setIsEditing(!isEditing);
    if(isEditing) { // Was editing, now it's cancelled
      setName(user.name);
    }
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim() === '') {
      addToast('Name cannot be empty.', 'error');
      return;
    }
    updateUser({ name: name.trim() });
    setIsEditing(false);
    addToast('Profile updated successfully!', 'success');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-highlight">My Profile</h1>
        {!isEditing && (
            <button
            onClick={handleEditToggle}
            className="bg-accent text-white px-4 py-2 rounded-md hover:bg-highlight transition-colors"
            >
            Edit Profile
            </button>
        )}
      </div>
      <div className="bg-secondary p-8 rounded-lg shadow-lg">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text_secondary">Name</label>
            {isEditing ? (
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 block w-full px-3 py-2 bg-accent border border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-highlight focus:border-highlight sm:text-lg text-white"
                autoFocus
              />
            ) : (
              <p className="mt-1 text-lg text-white p-2 bg-accent rounded-md">{user.name}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-text_secondary">Email</label>
            <p className="mt-1 text-lg text-white p-2 bg-accent rounded-md">{user.email}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-text_secondary">Role</label>
            <p className="mt-1 text-lg text-white p-2 bg-accent rounded-md capitalize">{user.role}</p>
          </div>

          {isEditing && (
            <div className="flex justify-end space-x-4 pt-4">
              <button
                type="button"
                onClick={handleEditToggle}
                className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-highlight text-primary font-bold px-4 py-2 rounded-md transition-all filter hover:brightness-90"
              >
                Save Changes
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Profile;