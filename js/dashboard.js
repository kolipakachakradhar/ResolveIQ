// ResolveIQ - Dashboard & Shared Functions
// Developer 1 - Dashboard & Shared UI

// ============================================
// SHARED STORAGE FUNCTIONS
// ============================================

function getTickets() {
    try {
        return JSON.parse(localStorage.getItem("resolveiq_tickets") || "[]");
    } catch (error) {
        console.error("Error reading tickets from localStorage:", error);
        return [];
    }
}

function saveTickets(tickets) {
    try {
        localStorage.setItem("resolveiq_tickets", JSON.stringify(tickets));
    } catch (error) {
        console.error("Error saving tickets to localStorage:", error);
    }
}

function addTicket(ticket) {
    const tickets = getTickets();
    tickets.push(ticket);
    saveTickets(tickets);
}

function updateTicketStatus(id, status) {
    const tickets = getTickets();
    const ticket = tickets.find(t => t.id === id);

    const transitions = {
        OPEN: "IN_PROGRESS",
        IN_PROGRESS: "RESOLVED"
    };

    if (!ticket || transitions[ticket.status] !== status) {
        return false;
    }

    ticket.status = status;
    saveTickets(tickets);
    return true;
}

// ============================================
// NAVBAR AND FOOTER RENDERING
// ============================================

function renderNavbar() {
    const currentPage = document.body.dataset.page || "";
    const navbarHTML = `
        <nav class="navbar navbar-expand-lg navbar-dark app-navbar">
            <div class="container-fluid" style="max-width: 1320px; margin: auto; padding: 0 24px;">
                <a class="navbar-brand" href="index.html">ResolveIQ</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" 
                        data-bs-target="#navbarNav" aria-controls="navbarNav" 
                        aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto">
                        <li class="nav-item">
                            <a class="nav-link ${currentPage === 'dashboard' ? 'active' : ''}" 
                               href="index.html">Dashboard</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${currentPage === 'create' ? 'active' : ''}" 
                               href="create.html">Create Ticket</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${currentPage === 'tickets' ? 'active' : ''}" 
                               href="tickets.html">Manage Tickets</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    `;
    
    const navbarElement = document.getElementById("app-navbar");
    if (navbarElement) {
        navbarElement.innerHTML = navbarHTML;
    }
}

function renderFooter() {
    const footerHTML = `
        <footer class="app-footer">
            <p>ResolveIQ | Enterprise IT Incident Management</p>
        </footer>
    `;
    
    const footerElement = document.getElementById("app-footer");
    if (footerElement) {
        footerElement.innerHTML = footerHTML;
    }
}

// ============================================
// DASHBOARD STATISTICS
// ============================================

function calculateStatistics() {
    const tickets = getTickets();
    const now = new Date();

    const stats = {
        total: tickets.length,
        open: 0,
        inProgress: 0,
        resolved: 0,
        critical: 0,
        overdue: 0
    };

    tickets.forEach(ticket => {
        // Count by status
        if (ticket.status === "OPEN") stats.open++;
        else if (ticket.status === "IN_PROGRESS") stats.inProgress++;
        else if (ticket.status === "RESOLVED") stats.resolved++;

        // Count critical priority
        if (ticket.priority === "CRITICAL") stats.critical++;

        // Count overdue (past deadline and not resolved)
        if (ticket.status !== "RESOLVED" && new Date(ticket.dueAt) < now) {
            stats.overdue++;
        }
    });

    return stats;
}

function renderDashboard() {
    if (document.body.dataset.page !== "dashboard") {
        return;
    }

    const stats = calculateStatistics();

    // Update DOM elements
    const elements = {
        totalTickets: stats.total,
        openTickets: stats.open,
        inProgressTickets: stats.inProgress,
        resolvedTickets: stats.resolved,
        criticalTickets: stats.critical,
        overdueTickets: stats.overdue
    };

    Object.entries(elements).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    });

    // Render recent tickets
    renderRecentTickets();
}

/**
 * Render recent tickets table on dashboard
 */
function renderRecentTickets() {
    const tickets = getTickets();
    const tbody = document.getElementById('recentTicketsBody');
    const noTicketsMsg = document.getElementById('noTicketsMsg');
    const tableWrap = document.getElementById('recentTicketsTableWrap');

    if (!tbody) return;

    // Clear existing rows
    tbody.innerHTML = '';

    if (tickets.length === 0) {
        if (tableWrap) tableWrap.style.display = 'none';
        if (noTicketsMsg) noTicketsMsg.classList.remove('d-none');
        return;
    }

    if (tableWrap) tableWrap.style.display = 'block';
    if (noTicketsMsg) noTicketsMsg.classList.add('d-none');

    // Sort by creation date (newest first) and take top 5
    const recentTickets = tickets
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);

    recentTickets.forEach(ticket => {
        const row = document.createElement('tr');
        
        const priorityClass = ticket.priority.toLowerCase();
        const statusClass = ticket.status.toLowerCase().replace('_', '-');
        
        row.innerHTML = `
            <td><span style="font-family: monospace; font-weight: 600; color: var(--primary);">${ticket.id}</span></td>
            <td>${escapeHtml(ticket.employeeName)}</td>
            <td>${escapeHtml(ticket.title)}</td>
            <td><span class="badge badge-priority-${priorityClass}">${ticket.priority}</span></td>
            <td><span class="badge badge-status-${statusClass}">${formatStatus(ticket.status)}</span></td>
        `;
        
        // Make row clickable
        row.style.cursor = 'pointer';
        row.addEventListener('click', () => {
            window.location.href = 'tickets.html';
        });
        
        tbody.appendChild(row);
    });
}

/**
 * Format status text for display
 */
function formatStatus(status) {
    switch (status) {
        case 'OPEN':
            return 'Open';
        case 'IN_PROGRESS':
            return 'In Progress';
        case 'RESOLVED':
            return 'Resolved';
        default:
            return status;
    }
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener("DOMContentLoaded", function() {
    // Render navbar and footer on all pages
    renderNavbar();
    renderFooter();

    // Render dashboard statistics if on dashboard page
    if (document.body.dataset.page === "dashboard") {
        renderDashboard();
    }
});

// Listen for page show events (handles browser back/forward)
window.addEventListener("pageshow", function() {
    if (document.body.dataset.page === "dashboard") {
        renderDashboard();
    }
});

// Listen for storage events (cross-tab synchronization)
window.addEventListener("storage", function() {
    if (document.body.dataset.page === "dashboard") {
        renderDashboard();
    }
});
