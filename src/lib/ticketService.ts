import { supabaseAdmin, DbTicket, mapDbTicketToTicket } from './supabase';

// ===========================================
// ADMIN PANEL OPERATIONS
// ===========================================

/**
 * Get all tickets (for admin dashboard)
 */
export async function getAllTickets() {
    const { data, error } = await supabaseAdmin
        .from('tickets')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching tickets:', error);
        throw error;
    }

    return (data as DbTicket[]).map(mapDbTicketToTicket);
}

/**
 * Get a single ticket by ID
 */
export async function getTicketById(id: string) {
    const { data, error } = await supabaseAdmin
        .from('tickets')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        if (error.code === 'PGRST116') {
            return null; // Not found
        }
        console.error('Error fetching ticket:', error);
        throw error;
    }

    return mapDbTicketToTicket(data as DbTicket);
}

/**
 * Mark a ticket as read
 */
export async function markAsRead(id: string) {
    const { data, error } = await supabaseAdmin
        .from('tickets')
        .update({ is_read: true })
        .eq('id', id)
        .select()
        .single();

    if (error) {
        console.error('Error marking ticket as read:', error);
        throw error;
    }

    return mapDbTicketToTicket(data as DbTicket);
}

/**
 * Respond to a ticket (sets status to ANSWERED)
 */
export async function respondToTicket(id: string, adminReply: string) {
    const { data, error } = await supabaseAdmin
        .from('tickets')
        .update({
            admin_reply: adminReply,
            status: 'ANSWERED',
            is_read: true,
            answered_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single();

    if (error) {
        console.error('Error responding to ticket:', error);
        throw error;
    }

    console.log(`📱 Push Notification Triggered: User ${data.user_id} - "Destek talebinize yanıt verildi"`);

    return mapDbTicketToTicket(data as DbTicket);
}

// ===========================================
// MOBILE APP OPERATIONS
// ===========================================

/**
 * Create a new ticket (for mobile app)
 */
export async function createTicket(data: {
    userId: string;
    userEmail?: string;
    subject: string;
    message: string;
}) {
    const { data: newTicket, error } = await supabaseAdmin
        .from('tickets')
        .insert({
            user_id: data.userId,
            user_email: data.userEmail || null,
            subject: data.subject,
            message: data.message,
            status: 'PENDING',
            is_read: false,
        })
        .select()
        .single();

    if (error) {
        console.error('Error creating ticket:', error);
        throw error;
    }

    return mapDbTicketToTicket(newTicket as DbTicket);
}

/**
 * Get tickets by user ID (for mobile app)
 */
export async function getTicketsByUserId(userId: string) {
    const { data, error } = await supabaseAdmin
        .from('tickets')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching user tickets:', error);
        throw error;
    }

    return (data as DbTicket[]).map(mapDbTicketToTicket);
}
