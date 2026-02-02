import { NextResponse } from 'next/server';
import { getTickets } from '@/lib/mockData';

export async function GET() {
    const tickets = getTickets();
    return NextResponse.json({ tickets });
}
