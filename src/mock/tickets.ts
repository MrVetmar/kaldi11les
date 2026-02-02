import { Ticket, AdminUser } from '@/types/types';

// Admin Credentials (Production: Use environment variables)
export const ADMIN_CREDENTIALS = {
    email: 'admin@budget.app',
    password: 'admin123',
};

export const ADMIN_USER: AdminUser = {
    id: 'ADM-7829',
    email: 'admin@budget.app',
    name: 'Sistem Yöneticisi',
};

// Fixed ticket IDs (stable across requests)
export const initialTickets: Ticket[] = [
    {
        id: 'REQ-2024-001',
        userId: 'U-48291',
        userEmail: 'ahmet.k@mail.com',
        subject: 'Hesap bakiyesi güncellenmiyor',
        message: 'Merhaba, dün gerçekleştirdiğim harcamalar hesabıma yansımadı. Uygulamayı yeniden başlattım ancak sorun devam ediyor. Yardımcı olabilir misiniz?',
        status: 'open',
        isRead: false,
        createdAt: '2026-02-02T14:30:00Z',
        updatedAt: '2026-02-02T14:30:00Z',
    },
    {
        id: 'REQ-2024-002',
        userId: 'U-19374',
        userEmail: 'elif.s@mail.com',
        subject: 'Bütçe kategorisi eklenemiyor',
        message: 'Yeni bir bütçe kategorisi eklemeye çalışıyorum ancak "Kategori Ekle" butonuna bastığımda hiçbir işlem gerçekleşmiyor. iPhone 14 Pro kullanıyorum, uygulama sürümü 2.3.1.',
        status: 'open',
        isRead: false,
        createdAt: '2026-02-02T10:15:00Z',
        updatedAt: '2026-02-02T10:15:00Z',
    },
    {
        id: 'REQ-2024-003',
        userId: 'U-82615',
        userEmail: 'can.o@mail.com',
        subject: 'Premium üyelik iptali',
        message: 'Premium üyeliğimi iptal etmek istiyorum. Faturalandırma dönemim bitmeden iptal edersem kalan günlerimi kullanabilir miyim?',
        status: 'answered',
        isRead: true,
        createdAt: '2026-02-01T09:00:00Z',
        updatedAt: '2026-02-01T11:30:00Z',
        adminResponse: 'Merhaba, Premium üyeliğinizi istediğiniz zaman iptal edebilirsiniz. İptal sonrasında mevcut faturalandırma döneminin sonuna kadar premium özelliklerden yararlanmaya devam edebilirsiniz. İptal işlemi için Ayarlar > Üyelik > Üyeliği İptal Et yolunu izleyebilirsiniz.',
        respondedAt: '2026-02-01T11:30:00Z',
    },
    {
        id: 'REQ-2024-004',
        userId: 'U-57483',
        userEmail: 'zeynep.d@mail.com',
        subject: 'Veri dışa aktarma özelliği',
        message: 'Geçmiş harcama verilerimi Excel formatında dışa aktarmak istiyorum. Bu özellik mevcut mu? Mevcutsa nasıl kullanabilirim?',
        status: 'answered',
        isRead: true,
        createdAt: '2026-01-31T16:45:00Z',
        updatedAt: '2026-01-31T18:20:00Z',
        adminResponse: 'Merhaba, Evet bu özellik mevcuttur. Raporlar > Dışa Aktar menüsünden son 12 aya kadar olan verilerinizi CSV veya Excel formatında indirebilirsiniz. Dışa aktarma işlemi tamamlandığında size e-posta ile bildirim gönderilecektir.',
        respondedAt: '2026-01-31T18:20:00Z',
    },
    {
        id: 'REQ-2024-005',
        userId: 'U-39172',
        userEmail: 'mert.y@mail.com',
        subject: 'Uygulama performans sorunu',
        message: 'Son güncellemeden sonra uygulama çok yavaş açılıyor. Yaklaşık 10-15 saniye sürüyor. Samsung Galaxy S23 kullanıyorum.',
        status: 'open',
        isRead: true,
        createdAt: '2026-02-02T08:00:00Z',
        updatedAt: '2026-02-02T08:00:00Z',
    },
];
