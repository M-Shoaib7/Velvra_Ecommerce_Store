'use client';
import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { Customer } from '@/types';
import { customers } from '@/data/seed';

export function useAuth() {
  const [currentUser, setCurrentUser] = useLocalStorage<Customer | null>('velvra_user', null);

  const login = useCallback((email: string, _password: string): { success: boolean; message: string } => {
    const user = customers.find(c => c.email.toLowerCase() === email.toLowerCase());
    if (!user) return { success: false, message: 'No account found with this email.' };
    setCurrentUser(user);
    return { success: true, message: 'Welcome back!' };
  }, [setCurrentUser]);

  const register = useCallback((data: { fullName: string; email: string; phone: string; password: string; gender: Customer['gender'] }): { success: boolean; message: string } => {
    const exists = customers.find(c => c.email.toLowerCase() === data.email.toLowerCase());
    if (exists) return { success: false, message: 'An account with this email already exists.' };
    const newUser: Customer = {
      id: `VLV-CUST-${Date.now()}`,
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      password: data.password,
      gender: data.gender,
      addresses: [],
      rewardPoints: 100,
      wishlist: [],
      savedForLater: [],
      followedBrands: [],
      totalOrders: 0,
      totalSpent: 0,
      newsletterSubscribed: true,
      createdAt: new Date().toISOString(),
    };
    customers.push(newUser);
    setCurrentUser(newUser);
    return { success: true, message: 'Account created successfully!' };
  }, [setCurrentUser]);

  const logout = useCallback(() => setCurrentUser(null), [setCurrentUser]);

  const updateProfile = useCallback((updates: Partial<Customer>) => {
    setCurrentUser(prev => prev ? { ...prev, ...updates } : null);
  }, [setCurrentUser]);

  return { user: currentUser, login, register, logout, updateProfile, isLoggedIn: !!currentUser };
}

export function useAdminAuth() {
  const [isAdmin, setIsAdmin] = useLocalStorage<boolean>('velvra_admin', false);

  const adminLogin = useCallback((email: string, password: string): boolean => {
    if (email === 'admin@velvra.pk' && password === 'admin123') {
      setIsAdmin(true);
      return true;
    }
    return false;
  }, [setIsAdmin]);

  const adminLogout = useCallback(() => setIsAdmin(false), [setIsAdmin]);

  return { isAdmin, adminLogin, adminLogout };
}
