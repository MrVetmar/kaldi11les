import { NextRequest, NextResponse } from 'next/server';
import { getTicketById } from '@/lib/ticketService';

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

        return NextResponse.json({ ticket });
    } catch (error) {
        console.error('Failed to fetch ticket:', error);
        return NextResponse.json(
            { error: 'Sunucu hatası' },
            { status: 500 }
        );
    }
}
