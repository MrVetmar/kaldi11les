import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// Browser client - for client-side operations
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Admin client - for server-side operations with full access
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false,
    },
});

// Database types
export interface DbTicket {
    id: string;
    user_id: string;
    user_email: string | null;
    subject: string;
    message: string;
    admin_reply: string | null;
    status: 'PENDING' | 'ANSWERED';
    is_read: boolean;
    created_at: string;
    answered_at: string | null;
}

// Helper to convert DB format to frontend format
export function mapDbTicketToTicket(dbTicket: DbTicket) {
    return {
        id: dbTicket.id,
        userId: dbTicket.user_id,
        userEmail: dbTicket.user_email || '',
        subject: dbTicket.subject,
        message: dbTicket.message,
        status: dbTicket.status,
        isRead: dbTicket.is_read,
        createdAt: dbTicket.created_at,
        adminReply: dbTicket.admin_reply,
        answeredAt: dbTicket.answered_at,
    };
}
