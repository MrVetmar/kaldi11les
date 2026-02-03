import { NextResponse } from 'next/server';
import { getAllTickets } from '@/lib/ticketService';

export async function GET() {
    try {
        const tickets = await getAllTickets();
        return NextResponse.json({ tickets });
    } catch (error) {
        console.error('Failed to fetch tickets:', error);
        return NextResponse.json(
            { error: 'Ticketlar yüklenemedi' },
            { status: 500 }
        );
    }
}
