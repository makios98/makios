/**
 * Auth Service - TypeScript
 * Authentication and authorization utilities using Supabase
 */

import { supabase } from './supabaseClient';
import type { User, LoginCredentials, RegisterCredentials } from '../types';

class AuthService {
    /**
     * Login user with Supabase
     */
    async login(credentials: LoginCredentials): Promise<{ user: any; session: any }> {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: credentials.email,
            password: credentials.password,
        });

        if (error) throw error;

        return {
            user: data.user,
            session: data.session,
        };
    }

    /**
     * Register new user with Supabase
     */
    async register(credentials: RegisterCredentials): Promise<{ user: any; session: any }> {
        const { data, error } = await supabase.auth.signUp({
            email: credentials.email,
            password: credentials.password,
            options: {
                data: {
                    full_name: credentials.full_name,
                    username: credentials.username,
                }
            }
        });

        if (error) throw error;

        return {
            user: data.user,
            session: data.session,
        };
    }

    /**
     * Logout user from Supabase
     */
    async logout(): Promise<void> {
        const { error } = await supabase.auth.signOut();
        if (error) console.error('Logout error:', error);
    }

    /**
     * Get current user from Supabase
     */
    async getCurrentUser(): Promise<any> {
        const { data: { user }, error } = await supabase.auth.getUser();
        if (error) throw error;
        return user;
    }

    /**
     * Check if user is authenticated (using current session)
     */
    async isAuthenticated(): Promise<boolean> {
        const { data: { session } } = await supabase.auth.getSession();
        return !!session;
    }

    /**
     * Reset password
     */
    async resetPassword(email: string): Promise<void> {
        const { error } = await supabase.auth.resetPasswordForEmail(email);
        if (error) throw error;
    }
}

export default new AuthService();
