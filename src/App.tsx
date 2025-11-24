import { useState } from 'react';
import { UserForm } from './components/UserForm';
import { UsersList } from './components/UsersList';

export default function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleSubmitSuccess = () => {
    // Trigger a refresh of the users list
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 space-y-8">
        <div>
          <h1 className="mb-2">User Management</h1>
          <p className="text-gray-600">Add new users and view all registered users</p>
        </div>

        {/* Form Section */}
        <UserForm onSubmitSuccess={handleSubmitSuccess} />

        {/* Users Display Section */}
        <div>
          <h2 className="mb-4">All Users</h2>
          <UsersList refreshTrigger={refreshTrigger} />
        </div>
      </div>
    </div>
  );
}
