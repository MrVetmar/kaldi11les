'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Ticket, formatDate } from '@/types/types';
import {
    ArrowLeft,
    User,
    Calendar,
    Mail,
    MessageSquare,
    Send,
    CheckCircle2,
    Loader2
} from 'lucide-react';
import styles from '../../dashboard.module.css';

interface TicketDetailPageProps {
    params: Promise<{ id: string }>;
}

export default function TicketDetailPage({ params }: TicketDetailPageProps) {
    const { id } = use(params);
    const router = useRouter();

    const [ticket, setTicket] = useState<Ticket | null>(null);
    const [response, setResponse] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        fetchTicket();
    }, [id]);

    const fetchTicket = async () => {
        try {
            const res = await fetch(`/api/tickets/${id}`);
            if (res.ok) {
                const data = await res.json();
                setTicket(data.ticket);

                // Mark as read when viewing
                if (!data.ticket.isRead) {
                    await fetch(`/api/tickets/${id}/read`, { method: 'PATCH' });
                }
            } else {
                router.push('/dashboard');
            }
        } catch (error) {
            console.error('Failed to fetch ticket:', error);
            router.push('/dashboard');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = async () => {
        if (!response.trim() || isSubmitting) return;

        setIsSubmitting(true);
        setSuccessMessage('');

        try {
            const res = await fetch(`/api/tickets/${id}/respond`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ response: response.trim() }),
            });

            if (res.ok) {
                const data = await res.json();
                setTicket(data.ticket);
                setResponse('');
                setSuccessMessage(data.message);

                // Redirect after 2 seconds
                setTimeout(() => {
                    router.push('/dashboard');
                }, 2000);
            }
        } catch (error) {
            console.error('Failed to submit response:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading) {
        return (
            <div className={styles.loadingContainer}>
                <div className="spinner"></div>
            </div>
        );
    }

    if (!ticket) {
        return null;
    }

    return (
        <div className="animate-fade-in">
            {/* Back Link */}
            <Link href="/dashboard" className={styles.backLink}>
                <ArrowLeft size={18} />
                Destek Taleplerine Dön
            </Link>

            {/* Ticket Header */}
            <div className={styles.ticketHeader}>
                <div className={styles.ticketTitleSection}>
                    <h1 className={styles.ticketTitle}>{ticket.subject}</h1>
                    <div className={styles.ticketMeta}>
                        <span className={styles.metaItem}>
                            <span className={`badge ${ticket.status === 'open' ? 'badge-open' : 'badge-answered'}`}>
                                {ticket.status === 'open' ? 'Bekliyor' : 'Yanıtlandı'}
                            </span>
                        </span>
                        <span className={styles.metaItem}>
                            <User size={16} />
                            {ticket.userId}
                        </span>
                        <span className={styles.metaItem}>
                            <Mail size={16} />
                            {ticket.userEmail}
                        </span>
                        <span className={styles.metaItem}>
                            <Calendar size={16} />
                            {formatDate(ticket.createdAt)}
                        </span>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className={styles.ticketContent}>
                {/* User Message */}
                <div className={styles.contentCard}>
                    <h2 className={styles.cardTitle}>
                        <MessageSquare size={20} />
                        Kullanıcı Mesajı
                    </h2>
                    <p className={styles.userMessage}>{ticket.message}</p>
                </div>

                {/* Response Section */}
                <div className={styles.responseSection}>
                    <h2 className={styles.cardTitle}>
                        <Send size={20} />
                        {ticket.adminResponse ? 'Admin Yanıtı' : 'Yanıt Yaz'}
                    </h2>

                    {successMessage && (
                        <div className={styles.successMessage}>
                            <CheckCircle2 size={18} />
                            {successMessage}
                        </div>
                    )}

                    {ticket.adminResponse ? (
                        <div className={styles.existingResponse}>
                            <div className={styles.responseHeader}>
                                <CheckCircle2 size={14} />
                                Yanıtlandı
                            </div>
                            <p className={styles.responseText}>{ticket.adminResponse}</p>
                            {ticket.respondedAt && (
                                <p className={styles.responseTime}>
                                    Yanıt tarihi: {formatDate(ticket.respondedAt)}
                                </p>
                            )}
                        </div>
                    ) : (
                        <>
                            <textarea
                                value={response}
                                onChange={(e) => setResponse(e.target.value)}
                                placeholder="Kullanıcıya göndermek istediğiniz yanıtı buraya yazın..."
                                className={styles.responseTextarea}
                                disabled={isSubmitting}
                            />
                            <button
                                onClick={handleSubmit}
                                className={styles.submitBtn}
                                disabled={!response.trim() || isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 size={18} style={{ animation: 'spin 0.8s linear infinite' }} />
                                        Gönderiliyor...
                                    </>
                                ) : (
                                    <>
                                        <Send size={18} />
                                        Yanıtla ve Gönder
                                    </>
                                )}
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
