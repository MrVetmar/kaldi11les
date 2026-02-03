import { NextRequest, NextResponse } from 'next/server';
import { getTicketById } from '@/lib/ticketService';

/**
 * GET: Get ticket detail with admin reply (for mobile app)
 */
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const ticket = await getTicketById(id);

        if (!ticket) {
            return NextResponse.json(
                { error: 'Talep bulunamadı' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            ticket: {
                id: ticket.id,
                subject: ticket.subject,
                message: ticket.message,
                status: ticket.status,
                createdAt: ticket.createdAt,
                adminReply: ticket.adminReply,
                answeredAt: ticket.answeredAt,
            },
        });
    } catch (error) {
        console.error('Failed to fetch ticket:', error);
        return NextResponse.json(
            { error: 'Talep yüklenemedi' },
            { status: 500 }
        );
    }
}
