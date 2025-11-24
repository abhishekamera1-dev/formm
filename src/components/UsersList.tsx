import { useEffect, useState } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import { UserCard } from './UserCard';

interface User {
  id?: string;
  name: string;
  email: string;
  linkedin: string;
  skills: string[];
}

interface UsersListProps {
  refreshTrigger: number;
}

export function UsersList({ refreshTrigger }: UsersListProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await axios.get(`${API_BASE_URL}/api/users`);
      // Handle both array and object with data property
      const data = Array.isArray(response.data) ? response.data : response.data?.data || [];
      setUsers(data);
    } catch (err) {
      setError('Failed to load users. Make sure the API is running.');
      console.error('Error fetching users:', err);
      
      // Use mock data for demonstration
      setUsers([
        {
          id: '1',
          name: 'John Doe',
          email: 'john.doe@example.com',
          linkedin: 'https://linkedin.com/in/johndoe',
          skills: ['JavaScript', 'React', 'Node.js']
        },
        {
          id: '2',
          name: 'Jane Smith',
          email: 'jane.smith@example.com',
          linkedin: 'https://linkedin.com/in/janesmith',
          skills: ['Python', 'Django', 'PostgreSQL']
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [refreshTrigger]);

  if (loading) {
    return (
      <div className="text-center py-8 text-gray-500">
        Loading users...
      </div>
    );
  }

  if (error && users.length === 0) {
    return (
      <div className="text-center py-8 text-red-600">
        {error}
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No users found. Add one using the form above!
      </div>
    );
  }

  return (
    <div>
      {error && (
        <div className="mb-4 p-3 bg-yellow-100 text-yellow-800 rounded">
          {error} (Showing mock data for demonstration)
        </div>
      )}
      <div className="grid gap-4">
        {users.map((user: User, index: number) => (
          <UserCard key={user.id || index} user={user} />
        ))}
      </div>
    </div>
  );
}
