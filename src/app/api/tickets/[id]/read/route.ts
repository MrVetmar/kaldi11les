import { NextRequest, NextResponse } from 'next/server';
import { markAsRead, getTicketById } from '@/lib/ticketService';

export async function PATCH(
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

        const updatedTicket = await markAsRead(id);
        return NextResponse.json({ ticket: updatedTicket });
    } catch (error) {
        console.error('Failed to mark ticket as read:', error);
        return NextResponse.json(
            { error: 'Sunucu hatası' },
            { status: 500 }
        );
    }
}
