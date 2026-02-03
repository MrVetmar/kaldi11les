import { NextRequest, NextResponse } from 'next/server';
import { createTicket, getTicketsByUserId } from '@/lib/ticketService';

/**
 * POST: Create a new ticket (for mobile app)
 * Body: { user_id, user_email?, subject, message }
 */
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { user_id, user_email, subject, message } = body;

        // Validation
        if (!user_id || !subject || !message) {
            return NextResponse.json(
                { error: 'user_id, subject ve message alanları zorunludur' },
                { status: 400 }
            );
        }

        const ticket = await createTicket({
            userId: user_id,
            userEmail: user_email,
            subject,
            message,
        });

        return NextResponse.json({
            success: true,
            ticket,
            message: 'Destek talebiniz başarıyla oluşturuldu.',
        }, { status: 201 });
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

        return NextResponse.json({
            success: true,
            tickets,
            count: tickets.length,
        });
    } catch (error) {
        console.error('Failed to fetch user tickets:', error);
        return NextResponse.json(
            { error: 'Talepler yüklenemedi' },
            { status: 500 }
        );
    }
}
