// Support Ticket Types

export interface Ticket {
    id: string;
    userId: string;
    userEmail: string;
    subject: string;
    message: string;
    status: 'open' | 'answered';
    isRead: boolean;
    createdAt: string;
    updatedAt: string;
    adminResponse?: string;
    respondedAt?: string;
}

export interface AdminUser {
    id: string;
    email: string;
    name: string;
}

export interface AuthState {
    user: AdminUser | null;
    isAuthenticated: boolean;
    isLoading: boolean;
}

export interface TicketResponse {
    ticketId: string;
    response: string;
    respondedAt: string;
}

// Date formatting utility
export const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${day}.${month}.${year} – ${hours}:${minutes}`;
};
