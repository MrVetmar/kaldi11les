import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_CREDENTIALS, ADMIN_USER } from '@/lib/mockData';

export async function POST(request: NextRequest) {
    try {
        const { email, password } = await request.json();

        if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
            return NextResponse.json({
                success: true,
                user: ADMIN_USER,
            });
        }

        return NextResponse.json(
            { success: false, error: 'Geçersiz e-posta veya şifre' },
            { status: 401 }
        );
    } catch {
        return NextResponse.json(
            { success: false, error: 'Sunucu hatası' },
            { status: 500 }
        );
    }
}
