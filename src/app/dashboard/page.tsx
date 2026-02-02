'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Ticket, formatDate } from '@/types/types';
import { Inbox, Clock, CheckCircle2, Headphones } from 'lucide-react';
import styles from './dashboard.module.css';

type FilterStatus = 'all' | 'open' | 'answered';

// Skeleton Loader Component
function TableSkeleton() {
    return (
        <div className={styles.skeletonContainer}>
            {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className={styles.skeletonRow}>
                    <div className={`${styles.skeletonCell} ${styles.skeletonId}`}></div>
                    <div className={`${styles.skeletonCell} ${styles.skeletonEmail}`}></div>
                    <div className={`${styles.skeletonCell} ${styles.skeletonSubject}`}></div>
                    <div className={`${styles.skeletonCell} ${styles.skeletonStatus}`}></div>
                    <div className={`${styles.skeletonCell} ${styles.skeletonDate}`}></div>
                </div>
            ))}
        </div>
    );
}

// Stats Skeleton
function StatsSkeleton() {
    return (
        <div className={styles.statsGrid}>
            {[1, 2, 3].map((i) => (
                <div key={i} className={styles.statCard}>
                    <div className={styles.statSkeleton}></div>
                </div>
            ))}
        </div>
    );
}

export default function DashboardPage() {
    const router = useRouter();
    const [tickets, setTickets] = useState<Ticket[]>([]);
    const [filter, setFilter] = useState<FilterStatus>('all');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchTickets();
    }, []);

    const fetchTickets = async () => {
        try {
            // Simulate network delay for realistic UX
            await new Promise(resolve => setTimeout(resolve, 600));
            const res = await fetch('/api/tickets');
            const data = await res.json();
            setTickets(data.tickets);
        } catch (error) {
            console.error('Failed to fetch tickets:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const filteredTickets = tickets.filter(ticket => {
        if (filter === 'all') return true;
        return ticket.status === filter;
    });

    const stats = {
        total: tickets.length,
        open: tickets.filter(t => t.status === 'open').length,
        answered: tickets.filter(t => t.status === 'answered').length,
    };

    const handleRowClick = (ticketId: string) => {
        router.push(`/dashboard/tickets/${ticketId}`);
    };

    return (
        <div className="animate-fade-in">
            {/* Header */}
            <div className={styles.pageHeader}>
                <h1 className={styles.pageTitle}>Destek Talepleri</h1>
                <p className={styles.pageSubtitle}>Kullanıcılardan gelen destek taleplerini yönetin</p>
            </div>

            {/* Stats Grid */}
            {isLoading ? (
                <StatsSkeleton />
            ) : (
                <div className={styles.statsGrid}>
                    <div className={styles.statCard}>
                        <div className={styles.statHeader}>
                            <span className={styles.statLabel}>Toplam Talep</span>
                            <div className={`${styles.statIcon} ${styles.total}`}>
                                <Headphones size={18} />
                            </div>
                        </div>
                        <div className={styles.statValue}>{stats.total}</div>
                    </div>

                    <div className={styles.statCard}>
                        <div className={styles.statHeader}>
                            <span className={styles.statLabel}>Bekleyen</span>
                            <div className={`${styles.statIcon} ${styles.open}`}>
                                <Clock size={18} />
                            </div>
                        </div>
                        <div className={styles.statValue}>{stats.open}</div>
                    </div>

                    <div className={styles.statCard}>
                        <div className={styles.statHeader}>
                            <span className={styles.statLabel}>Yanıtlanan</span>
                            <div className={`${styles.statIcon} ${styles.answered}`}>
                                <CheckCircle2 size={18} />
                            </div>
                        </div>
                        <div className={styles.statValue}>{stats.answered}</div>
                    </div>
                </div>
            )}

            {/* Filter Tabs */}
            <div className={styles.filterSection}>
                <div className={styles.filterTabs}>
                    <button
                        className={`${styles.filterTab} ${filter === 'all' ? styles.active : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        Tümü {!isLoading && `(${stats.total})`}
                    </button>
                    <button
                        className={`${styles.filterTab} ${filter === 'open' ? styles.active : ''}`}
                        onClick={() => setFilter('open')}
                    >
                        Bekleyen {!isLoading && `(${stats.open})`}
                    </button>
                    <button
                        className={`${styles.filterTab} ${filter === 'answered' ? styles.active : ''}`}
                        onClick={() => setFilter('answered')}
                    >
                        Yanıtlanan {!isLoading && `(${stats.answered})`}
                    </button>
                </div>
            </div>

            {/* Tickets Table */}
            <div className={styles.tableContainer}>
                {isLoading ? (
                    <TableSkeleton />
                ) : filteredTickets.length > 0 ? (
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Talep No</th>
                                <th>Kullanıcı</th>
                                <th>Konu</th>
                                <th>Durum</th>
                                <th>Tarih</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTickets.map((ticket) => (
                                <tr
                                    key={ticket.id}
                                    className={`${styles.tableRow} ${!ticket.isRead ? styles.tableRowUnread : ''}`}
                                    onClick={() => handleRowClick(ticket.id)}
                                >
                                    <td className={styles.ticketId}>{ticket.id}</td>
                                    <td>{ticket.userId}</td>
                                    <td className={`${styles.ticketSubject} ${!ticket.isRead ? styles.ticketSubjectUnread : ''}`}>
                                        {ticket.subject}
                                    </td>
                                    <td>
                                        <span className={`badge ${ticket.status === 'open' ? 'badge-open' : 'badge-answered'}`}>
                                            {ticket.status === 'open' ? 'Bekliyor' : 'Yanıtlandı'}
                                        </span>
                                    </td>
                                    <td className={styles.ticketDate}>{formatDate(ticket.createdAt)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <div className={styles.emptyState}>
                        <div className={styles.emptyIcon}>
                            <Inbox size={32} />
                        </div>
                        <p className={styles.emptyTitle}>Henüz destek talebi bulunmuyor</p>
                        <p className={styles.emptyText}>
                            {filter === 'all'
                                ? 'Kullanıcılardan gelen talepler burada listelenecek'
                                : 'Bu filtreye uygun talep bulunamadı'}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
