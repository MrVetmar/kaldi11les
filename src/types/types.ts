// Support Ticket Types (Supabase-compatible)

export interface Ticket {
    id: string;
    userId: string;
    userEmail: string;
    subject: string;
    message: string;
    status: 'PENDING' | 'ANSWERED';
    isRead: boolean;
    createdAt: string;
    adminReply?: string | null;
    answeredAt?: string | null;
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

// Status mapping for display
export const getStatusLabel = (status: 'PENDING' | 'ANSWERED'): string => {
    return status === 'PENDING' ? 'Bekliyor' : 'Yanıtlandı';
};

export const getStatusBadgeClass = (status: 'PENDING' | 'ANSWERED'): string => {
    return status === 'PENDING' ? 'badge-open' : 'badge-answered';
};
