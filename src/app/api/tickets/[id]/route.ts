import { NextRequest, NextResponse } from 'next/server';
import { getTicketById } from '@/lib/mockData';

export async function GET(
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

    return NextResponse.json({ ticket });
}
