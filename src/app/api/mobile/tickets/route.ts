import { NextRequest, NextResponse } from 'next/server';
import { createTicket, getTicketsByUserId } from '@/lib/ticketService';

/**
 * POST: Create a new ticket (for mobile app)
 * Body: { userId, userEmail?, subject, message } (camelCase format)
 * Backward compatible: also accepts { user_id, user_email?, subject, message }
 */
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        // Support both camelCase (preferred) and snake_case (backward compatible)
        const userId = body.userId || body.user_id;
        const userEmail = body.userEmail || body.user_email;
        const { subject, message } = body;

        // Validation
        if (!userId || !subject || !message) {
            return NextResponse.json(
                { error: 'userId, subject ve message alanları zorunludur' },
                { status: 400 }
            );
        }

        const ticket = await createTicket({
            userId,
            userEmail,
            subject,
            message,
        });

        // Return direct ticket object (no wrapper)
        return NextResponse.json(ticket, { status: 201 });
    } catch (error) {
        console.error('Failed to create ticket:', error);
        return NextResponse.json(
            { error: 'Talep oluşturulamadı' },
            { status: 500 }
        );
    }
}

/**
 * GET: Get user's tickets (for mobile app)
 * Query: ?user_id=xxx
 * Returns: Array of tickets (direct array, no wrapper)
 */
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('user_id');

        if (!userId) {
            return NextResponse.json(
                { error: 'user_id parametresi gerekli' },
                { status: 400 }
            );
        }

        const tickets = await getTicketsByUserId(userId);

        // Return direct array (no wrapper)
        return NextResponse.json(tickets);
    } catch (error) {
        console.error('Failed to fetch user tickets:', error);
        return NextResponse.json(
            { error: 'Talepler yüklenemedi' },
            { status: 500 }
        );
    }
}
