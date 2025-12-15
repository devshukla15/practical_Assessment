import { Eye, Pencil, Trash2, AlertCircle, Users } from 'lucide-react';
import { useUsers, useDeleteUser } from '../hooks/useUsers';
import { useUserStore } from '../store/userStore';
import { SearchBar } from './SearchBar';
import { Pagination } from './Pagination';
import { UserModal } from './UserModal';
import type { User } from '../types/user.types';
import './UserList.css';

export const UserList = () => {
  const { searchQuery, currentPage, pageLimit, openEditModal, openViewModal } = useUserStore();
  const deleteUser = useDeleteUser();

  const { data, isLoading, isError, error } = useUsers({
    page: currentPage,
    limit: pageLimit,
    search: searchQuery || undefined,
  });

  const handleDelete = async (user: User) => {
    if (window.confirm(`Are you sure you want to delete "${user.name}"?`)) {
      try {
        await deleteUser.mutateAsync(user.id);
      } catch (err) {
        console.error('Failed to delete user:', err);
      }
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="user-list-container">
      <SearchBar />

      <div className="user-table-wrapper">
        {isLoading ? (
          <div className="loading-state">
            <div className="loading-spinner" />
            <span>Loading users...</span>
          </div>
        ) : isError ? (
          <div className="error-state">
            <AlertCircle size={48} />
            <h3>Failed to load users</h3>
            <p>{error instanceof Error ? error.message : 'An error occurred'}</p>
          </div>
        ) : data?.data.length === 0 ? (
          <div className="empty-state">
            <Users size={48} strokeWidth={1.5} />
            <h3>{searchQuery ? 'No users found' : 'No users yet'}</h3>
            <p>
              {searchQuery
                ? 'Try adjusting your search terms'
                : 'Create your first user by clicking the "Add User" button'}
            </p>
          </div>
        ) : (
          <table className="user-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data?.data.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="user-cell">
                      <div className="user-avatar">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="user-info">
                        <span className="user-name">{user.name}</span>
                        <span className="user-id">ID: {user.id}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="email">{user.email}</span>
                  </td>
                  <td>
                    <span className="date">{formatDate(user.createdAt)}</span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="action-btn view"
                        onClick={() => openViewModal(user)}
                        title="View details"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        className="action-btn edit"
                        onClick={() => openEditModal(user)}
                        title="Edit user"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => handleDelete(user)}
                        disabled={deleteUser.isPending}
                        title="Delete user"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {data?.pagination && <Pagination pagination={data.pagination} />}

      <UserModal />
    </div>
  );
};
