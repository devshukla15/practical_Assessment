export interface User {
  id: number;
  email: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  _count?: {
    posts: number;
    likes: number;
  };
}

export interface CreateUserDto {
  email: string;
  password: string;
  name: string;
}

export interface UpdateUserDto {
  email?: string;
  password?: string;
  name?: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface UsersResponse {
  message: string;
  data: User[];
  pagination: PaginationMeta;
}

export interface UserResponse {
  message: string;
  user: User;
}

export interface DeleteResponse {
  message: string;
}

