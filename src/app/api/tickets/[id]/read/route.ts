import { NextRequest, NextResponse } from 'next/server';
import { markAsRead, getTicketById } from '@/lib/mockData';

export async function PATCH(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const ticket = getTicketById(id);

    if (!ticket) {
        return NextResponse.json(
            { error: 'Talep bulunamadı' },
            { status: 404 }
        );
    }

    const updatedTicket = markAsRead(id);
    return NextResponse.json({ ticket: updatedTicket });
}
