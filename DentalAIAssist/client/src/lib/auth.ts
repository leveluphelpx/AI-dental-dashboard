import { apiRequest } from "./queryClient";
import type { User } from "@shared/schema";

interface LoginResponse {
  user: User;
  token: string;
}

export class AuthService {
  private static instance: AuthService;
  private currentUser: User | null = null;
  private token: string | null = null;

  private constructor() {
    // Load stored auth data on initialization
    this.loadStoredAuth();
  }

  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  private loadStoredAuth(): void {
    if (typeof window === "undefined") return;
    
    try {
      const storedUser = localStorage.getItem("dental_ai_user");
      const storedToken = localStorage.getItem("dental_ai_token");
      
      if (storedUser && storedToken) {
        this.currentUser = JSON.parse(storedUser);
        this.token = storedToken;
      }
    } catch (error) {
      console.error("Failed to load stored auth data:", error);
      this.clearStoredAuth();
    }
  }

  private storeAuth(user: User, token: string): void {
    if (typeof window === "undefined") return;
    
    try {
      localStorage.setItem("dental_ai_user", JSON.stringify(user));
      localStorage.setItem("dental_ai_token", token);
      this.currentUser = user;
      this.token = token;
    } catch (error) {
      console.error("Failed to store auth data:", error);
    }
  }

  private clearStoredAuth(): void {
    if (typeof window === "undefined") return;
    
    try {
      localStorage.removeItem("dental_ai_user");
      localStorage.removeItem("dental_ai_token");
      this.currentUser = null;
      this.token = null;
    } catch (error) {
      console.error("Failed to clear stored auth data:", error);
    }
  }

  async login(email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      if (!email || !password) {
        return { success: false, error: "Email and password are required" };
      }

      const response = await apiRequest("POST", "/api/auth/login", { email, password });
      const data: LoginResponse = await response.json();
      
      if (data.user && data.token) {
        this.storeAuth(data.user, data.token);
        return { success: true, user: data.user };
      } else {
        return { success: false, error: "Invalid response from server" };
      }
    } catch (error) {
      console.error("Login failed:", error);
      
      if (error instanceof Error) {
        const errorMessage = error.message;
        if (errorMessage.includes("401")) {
          return { success: false, error: "Invalid email or password" };
        } else if (errorMessage.includes("400")) {
          return { success: false, error: "Please check your email and password" };
        } else if (errorMessage.includes("500")) {
          return { success: false, error: "Server error. Please try again later." };
        }
      }
      
      return { success: false, error: "Login failed. Please check your connection and try again." };
    }
  }

  async logout(): Promise<void> {
    try {
      // Optional: Call logout endpoint if available
      // await apiRequest("POST", "/api/auth/logout", {});
    } catch (error) {
      console.warn("Logout endpoint failed:", error);
    } finally {
      this.clearStoredAuth();
    }
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  getToken(): string | null {
    return this.token;
  }

  isAuthenticated(): boolean {
    return this.currentUser !== null && this.token !== null;
  }

  hasRole(role: string): boolean {
    if (!this.currentUser) return false;
    return this.currentUser.role === role;
  }

  hasAnyRole(roles: string[]): boolean {
    if (!this.currentUser) return false;
    return roles.includes(this.currentUser.role);
  }

  async refreshAuth(): Promise<boolean> {
    try {
      if (!this.token) return false;

      // If we have a refresh endpoint, use it here
      // For now, just verify the current token is still valid
      const response = await apiRequest("GET", "/api/auth/me");
      const user: User = await response.json();
      
      if (user) {
        this.currentUser = user;
        // Update stored user data
        if (typeof window !== "undefined") {
          localStorage.setItem("dental_ai_user", JSON.stringify(user));
        }
        return true;
      }
      
      return false;
    } catch (error) {
      console.error("Auth refresh failed:", error);
      this.clearStoredAuth();
      return false;
    }
  }

  // Method to get auth headers for API requests
  getAuthHeaders(): Record<string, string> {
    const headers: Record<string, string> = {};
    
    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }
    
    return headers;
  }

  // Helper method to check if user can perform admin actions
  canPerformAdminActions(): boolean {
    return this.hasRole("admin");
  }

  // Helper method to check if user can manage patients
  canManagePatients(): boolean {
    return this.hasAnyRole(["admin", "receptionist"]);
  }

  // Helper method to check if user can manage doctors
  canManageDoctors(): boolean {
    return this.hasRole("admin");
  }

  // Helper method to check if user can view appointments
  canViewAppointments(): boolean {
    return this.hasAnyRole(["admin", "doctor", "receptionist"]);
  }

  // Helper method to check if user can manage appointments
  canManageAppointments(): boolean {
    return this.hasAnyRole(["admin", "receptionist"]);
  }
}

// Export singleton instance
export const authService = AuthService.getInstance();

// Export helper functions for common operations
export const getCurrentUser = (): User | null => authService.getCurrentUser();
export const isAuthenticated = (): boolean => authService.isAuthenticated();
export const getAuthHeaders = (): Record<string, string> => authService.getAuthHeaders();
export const canPerformAdminActions = (): boolean => authService.canPerformAdminActions();
export const canManagePatients = (): boolean => authService.canManagePatients();
export const canManageDoctors = (): boolean => authService.canManageDoctors();
export const canViewAppointments = (): boolean => authService.canViewAppointments();
export const canManageAppointments = (): boolean => authService.canManageAppointments();
