import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(request: NextRequest) {
    try {
        const { email, password } = await request.json();

        if (!email || !password) {
            return NextResponse.json(
                { success: false, error: 'E-posta ve şifre gerekli' },
                { status: 400 }
            );
        }

        // Authenticate with Supabase Auth
        const { data, error } = await supabaseAdmin.auth.signInWithPassword({
            email,
            password,
        });

        if (error || !data.user) {
            return NextResponse.json(
                { success: false, error: 'Geçersiz e-posta veya şifre' },
                { status: 401 }
            );
        }

        // Return user info
        return NextResponse.json({
            success: true,
            user: {
                id: data.user.id,
                email: data.user.email,
                name: data.user.user_metadata?.name || 'Sistem Yöneticisi',
            },
            session: {
                accessToken: data.session?.access_token,
                refreshToken: data.session?.refresh_token,
            },
        });
    } catch (error) {
        console.error('Auth error:', error);
        return NextResponse.json(
            { success: false, error: 'Sunucu hatası' },
            { status: 500 }
        );
    }
}
