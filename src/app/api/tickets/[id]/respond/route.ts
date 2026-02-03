import { NextRequest, NextResponse } from 'next/server';
import { respondToTicket, getTicketById } from '@/lib/ticketService';

export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const { response } = await request.json();

        if (!response || response.trim() === '') {
            return NextResponse.json(
                { error: 'Yanıt boş olamaz' },
                { status: 400 }
            );
        }

        const ticket = await getTicketById(id);
        if (!ticket) {
            return NextResponse.json(
                { error: 'Talep bulunamadı' },
                { status: 404 }
            );
        }

        const updatedTicket = await respondToTicket(id, response);

        return NextResponse.json({
            success: true,
            ticket: updatedTicket,
            message: 'Yanıt başarıyla gönderildi ve kullanıcıya bildirim iletildi.',
        });
    } catch (error) {
        console.error('Failed to respond to ticket:', error);
        return NextResponse.json(
            { error: 'Sunucu hatası' },
            { status: 500 }
        );
    }
}
