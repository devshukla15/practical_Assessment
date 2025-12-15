import api from './axios';
import type {
  CreateUserDto,
  UpdateUserDto,
  PaginationParams,
  UsersResponse,
  UserResponse,
  DeleteResponse,
} from '../types/user.types';

export const userService = {
  getUsers: async (params: PaginationParams = {}): Promise<UsersResponse> => {
    const { data } = await api.get<UsersResponse>('/users', { params });
    return data;
  },

  getUserById: async (id: number): Promise<UserResponse> => {
    const { data } = await api.get<UserResponse>(`/users/${id}`);
    return data;
  },

  createUser: async (userData: CreateUserDto): Promise<UserResponse> => {
    const { data } = await api.post<UserResponse>('/users', userData);
    return data;
  },

  updateUser: async (id: number, userData: UpdateUserDto): Promise<UserResponse> => {
    const { data } = await api.patch<UserResponse>(`/users/${id}`, userData);
    return data;
  },

  deleteUser: async (id: number): Promise<DeleteResponse> => {
    const { data } = await api.delete<DeleteResponse>(`/users/${id}`);
    return data;
  },
};

