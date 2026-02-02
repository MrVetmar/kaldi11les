import { Ticket } from '@/types/types';
import { initialTickets, ADMIN_CREDENTIALS, ADMIN_USER } from '@/mock/tickets';

// Re-export credentials
export { ADMIN_CREDENTIALS, ADMIN_USER };

// Global state that persists across API calls (simulates database)
// Using globalThis to ensure persistence in development mode
declare global {
    // eslint-disable-next-line no-var
    var ticketStore: Ticket[] | undefined;
}

// Initialize only once
if (!globalThis.ticketStore) {
    globalThis.ticketStore = JSON.parse(JSON.stringify(initialTickets));
}

export const getTickets = (): Ticket[] => {
    return globalThis.ticketStore || [];
};

export const getTicketById = (id: string): Ticket | undefined => {
    return (globalThis.ticketStore || []).find(ticket => ticket.id === id);
};

export const updateTicket = (id: string, updates: Partial<Ticket>): Ticket | undefined => {
    const store = globalThis.ticketStore || [];
    const index = store.findIndex(ticket => ticket.id === id);
    if (index !== -1) {
        store[index] = {
            ...store[index],
            ...updates,
            updatedAt: new Date().toISOString()
        };
        globalThis.ticketStore = store;
        return store[index];
    }
    return undefined;
};

export const markAsRead = (id: string): Ticket | undefined => {
    return updateTicket(id, { isRead: true });
};

export const respondToTicket = (id: string, response: string): Ticket | undefined => {
    const result = updateTicket(id, {
        adminResponse: response,
        respondedAt: new Date().toISOString(),
        status: 'answered',
        isRead: true,
    });
    console.log('[mockData] respondToTicket called:', id, 'Result:', result?.status);
    return result;
};

// Reset function (for testing)
export const resetTickets = (): void => {
    globalThis.ticketStore = JSON.parse(JSON.stringify(initialTickets));
};
