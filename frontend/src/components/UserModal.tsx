import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { X } from 'lucide-react';
import { useUserStore } from '../store/userStore';
import { useCreateUser, useUpdateUser } from '../hooks/useUsers';
import type { CreateUserDto, UpdateUserDto } from '../types/user.types';
import './UserModal.css';

interface UserFormData {
  name: string;
  email: string;
  password: string;
}

export const UserModal = () => {
  const { isModalOpen, modalMode, selectedUser, closeModal } = useUserStore();
  const createUser = useCreateUser();
  const updateUser = useUpdateUser();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<UserFormData>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  useEffect(() => {
    if (isModalOpen) {
      if (selectedUser && (modalMode === 'edit' || modalMode === 'view')) {
        reset({
          name: selectedUser.name,
          email: selectedUser.email,
          password: '',
        });
      } else {
        reset({ name: '', email: '', password: '' });
      }
    }
  }, [selectedUser, modalMode, isModalOpen, reset]);

  const onSubmit = async (data: UserFormData) => {
    try {
      if (modalMode === 'create') {
        const createData: CreateUserDto = {
          name: data.name,
          email: data.email,
          password: data.password,
        };
        await createUser.mutateAsync(createData);
      } else if (modalMode === 'edit' && selectedUser) {
        const updateData: UpdateUserDto = {
          name: data.name,
          email: data.email,
        };
        if (data.password) {
          updateData.password = data.password;
        }
        await updateUser.mutateAsync({ id: selectedUser.id, data: updateData });
      }
      closeModal();
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      setError('root', {
        message: err.response?.data?.message || 'An error occurred. Please try again.',
      });
    }
  };

  if (!isModalOpen) return null;

  const isLoading = isSubmitting || createUser.isPending || updateUser.isPending;
  const isViewMode = modalMode === 'view';

  const getTitle = () => {
    switch (modalMode) {
      case 'create':
        return 'Create New User';
      case 'edit':
        return 'Edit User';
      case 'view':
        return 'User Details';
      default:
        return '';
    }
  };

  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{getTitle()}</h2>
          <button className="close-btn" onClick={closeModal} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        {isViewMode && selectedUser ? (
          <div className="user-details">
            <div className="detail-row">
              <span className="detail-label">ID</span>
              <span className="detail-value">{selectedUser.id}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Name</span>
              <span className="detail-value">{selectedUser.name}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Email</span>
              <span className="detail-value">{selectedUser.email}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Created</span>
              <span className="detail-value">
                {new Date(selectedUser.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Updated</span>
              <span className="detail-value">
                {new Date(selectedUser.updatedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="user-form">
            {errors.root && <div className="error-banner">{errors.root.message}</div>}

            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                placeholder="Enter full name"
                className={errors.name ? 'error' : ''}
                disabled={isLoading}
                {...register('name', {
                  required: 'Name is required',
                })}
              />
              {errors.name && <span className="error-text">{errors.name.message}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                placeholder="Enter email address"
                className={errors.email ? 'error' : ''}
                disabled={isLoading}
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Invalid email format',
                  },
                })}
              />
              {errors.email && <span className="error-text">{errors.email.message}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="password">
                Password {modalMode === 'edit' && <span className="hint">(leave empty to keep current)</span>}
              </label>
              <input
                type="password"
                id="password"
                placeholder={modalMode === 'edit' ? '••••••••' : 'Enter password (min 6 chars)'}
                className={errors.password ? 'error' : ''}
                disabled={isLoading}
                {...register('password', {
                  required: modalMode === 'create' ? 'Password is required' : false,
                  minLength: {
                    value: 6,
                    message: 'Password must be at least 6 characters',
                  },
                  validate: (value) => {
                    if (modalMode === 'edit' && value === '') return true;
                    if (value && value.length < 6) return 'Password must be at least 6 characters';
                    return true;
                  },
                })}
              />
              {errors.password && <span className="error-text">{errors.password.message}</span>}
            </div>

            <div className="form-actions">
              <button type="button" className="btn-secondary" onClick={closeModal} disabled={isLoading}>
                Cancel
              </button>
              <button type="submit" className="btn-primary" disabled={isLoading}>
                {isLoading ? (
                  <span className="spinner" />
                ) : modalMode === 'create' ? (
                  'Create User'
                ) : (
                  'Save Changes'
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
