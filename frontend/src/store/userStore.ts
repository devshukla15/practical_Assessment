import { create } from 'zustand';
import type { User } from '../types/user.types';

interface UserState {
  isModalOpen: boolean;
  modalMode: 'create' | 'edit' | 'view';
  selectedUser: User | null;

  searchQuery: string;
  currentPage: number;
  pageLimit: number;

  openCreateModal: () => void;
  openEditModal: (user: User) => void;
  openViewModal: (user: User) => void;
  closeModal: () => void;
  setSearchQuery: (query: string) => void;
  setCurrentPage: (page: number) => void;
  setPageLimit: (limit: number) => void;
  resetFilters: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  isModalOpen: false,
  modalMode: 'create',
  selectedUser: null,
  searchQuery: '',
  currentPage: 1,
  pageLimit: 10,

  openCreateModal: () =>
    set({ isModalOpen: true, modalMode: 'create', selectedUser: null }),

  openEditModal: (user: User) =>
    set({ isModalOpen: true, modalMode: 'edit', selectedUser: user }),

  openViewModal: (user: User) =>
    set({ isModalOpen: true, modalMode: 'view', selectedUser: user }),

  closeModal: () =>
    set({ isModalOpen: false, selectedUser: null }),

  setSearchQuery: (query: string) =>
    set({ searchQuery: query, currentPage: 1 }),

  setCurrentPage: (page: number) =>
    set({ currentPage: page }),

  setPageLimit: (limit: number) =>
    set({ pageLimit: limit, currentPage: 1 }),

  resetFilters: () =>
    set({ searchQuery: '', currentPage: 1, pageLimit: 10 }),
}));

