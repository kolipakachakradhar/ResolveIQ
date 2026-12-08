/**
 * ResolveIQ - Sample Data Generator
 * Run this in browser console to populate sample tickets for testing
 * 
 * Usage:
 * 1. Open index.html in browser
 * 2. Open Developer Console (F12)
 * 3. Copy and paste this entire file
 * 4. Press Enter
 * 5. Refresh the page
 */

(function() {
    console.log('🎫 Generating sample tickets for ResolveIQ...');

    const sampleTickets = [
        {
            id: "TKT-" + crypto.randomUUID(),
            employeeName: "John Smith",
            title: "VPN connection failure",
            description: "Unable to connect to office VPN. The connection times out after authentication. Need urgent access to work remotely.",
            urgency: "HIGH",
            category: "NETWORK",
            priority: "HIGH",
            assignedTo: "Engineer A",
            status: "OPEN",
            createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
            dueAt: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString() // 6 hours from now
        },
        {
            id: "TKT-" + crypto.randomUUID(),
            employeeName: "Sarah Johnson",
            title: "Laptop battery not charging",
            description: "My laptop battery is not charging even when plugged in. The battery indicator shows 15% and not increasing. This is affecting my mobility.",
            urgency: "MEDIUM",
            category: "HARDWARE",
            priority: "MEDIUM",
            assignedTo: "Engineer C",
            status: "IN_PROGRESS",
            createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
            dueAt: new Date(Date.now() + 19 * 60 * 60 * 1000).toISOString() // 19 hours from now
        },
        {
            id: "TKT-" + crypto.randomUUID(),
            employeeName: "Michael Chen",
            title: "Suspicious phishing email received",
            description: "I received an email claiming to be from IT department asking me to verify my password and login credentials by clicking a link. The email looks suspicious and might be a phishing attempt.",
            urgency: "HIGH",
            category: "SECURITY",
            priority: "CRITICAL",
            assignedTo: "Engineer A",
            status: "IN_PROGRESS",
            createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
            dueAt: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString() // 3 hours from now
        },
        {
            id: "TKT-" + crypto.randomUUID(),
            employeeName: "Emily Davis",
            title: "Cannot access shared drive",
            description: "I am unable to access the shared network drive. Getting access denied error when trying to open files. Need access to continue my work.",
            urgency: "MEDIUM",
            category: "ACCESS",
            priority: "MEDIUM",
            assignedTo: "Engineer B",
            status: "RESOLVED",
            createdAt: new Date(Date.now() - 30 * 60 * 60 * 1000).toISOString(), // 30 hours ago
            dueAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString() // 6 hours ago (past due, but resolved)
        },
        {
            id: "TKT-" + crypto.randomUUID(),
            employeeName: "David Wilson",
            title: "Microsoft Excel keeps crashing",
            description: "Excel application crashes whenever I try to open large spreadsheets. Getting an error message about memory issues. This is blocking my financial reporting work.",
            urgency: "HIGH",
            category: "SOFTWARE",
            priority: "HIGH",
            assignedTo: "Engineer B",
            status: "OPEN",
            createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), // 3 hours ago
            dueAt: new Date(Date.now() + 5 * 60 * 60 * 1000).toISOString() // 5 hours from now
        },
        {
            id: "TKT-" + crypto.randomUUID(),
            employeeName: "Lisa Anderson",
            title: "Printer not working",
            description: "The office printer on the 3rd floor is not responding. When I send print jobs, nothing happens. The printer shows as online but doesn't print.",
            urgency: "LOW",
            category: "HARDWARE",
            priority: "LOW",
            assignedTo: "Engineer C",
            status: "OPEN",
            createdAt: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(), // 10 hours ago
            dueAt: new Date(Date.now() + 62 * 60 * 60 * 1000).toISOString() // 62 hours from now
        },
        {
            id: "TKT-" + crypto.randomUUID(),
            employeeName: "Robert Taylor",
            title: "Forgot password for email account",
            description: "I forgot my email account password and cannot log in. I need to reset it urgently as I have important emails to access.",
            urgency: "MEDIUM",
            category: "ACCESS",
            priority: "MEDIUM",
            assignedTo: "Engineer B",
            status: "RESOLVED",
            createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(), // 48 hours ago
            dueAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() // 24 hours ago
        },
        {
            id: "TKT-" + crypto.randomUUID(),
            employeeName: "Jennifer Martinez",
            title: "WiFi keeps disconnecting",
            description: "The WiFi connection in conference room B keeps dropping every 10-15 minutes. This is disrupting our client meetings and presentations.",
            urgency: "HIGH",
            category: "NETWORK",
            priority: "HIGH",
            assignedTo: "Engineer A",
            status: "OPEN",
            createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
            dueAt: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString() // 4 hours from now
        },
        {
            id: "TKT-" + crypto.randomUUID(),
            employeeName: "James Brown",
            title: "Keyboard keys not working properly",
            description: "Several keys on my laptop keyboard are not working properly. The 'E', 'R', and spacebar keys require hard pressing. This is slowing down my typing significantly.",
            urgency: "MEDIUM",
            category: "HARDWARE",
            priority: "MEDIUM",
            assignedTo: "Engineer C",
            status: "IN_PROGRESS",
            createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(), // 8 hours ago
            dueAt: new Date(Date.now() + 16 * 60 * 60 * 1000).toISOString() // 16 hours from now
        },
        {
            id: "TKT-" + crypto.randomUUID(),
            employeeName: "Patricia Moore",
            title: "Antivirus software update failed",
            description: "My antivirus software update keeps failing with an error code. The system shows I'm running an outdated version which may leave my computer vulnerable.",
            urgency: "HIGH",
            category: "SECURITY",
            priority: "CRITICAL",
            assignedTo: "Engineer A",
            status: "OPEN",
            createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 hours ago
            dueAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() // 2 hours ago (OVERDUE!)
        },
        {
            id: "TKT-" + crypto.randomUUID(),
            employeeName: "Christopher Lee",
            title: "Cannot install required software",
            description: "I need to install Python for a data analysis project but getting permission denied errors. I have requested admin rights but the installation still fails.",
            urgency: "LOW",
            category: "SOFTWARE",
            priority: "LOW",
            assignedTo: "Engineer C",
            status: "OPEN",
            createdAt: new Date(Date.now() - 15 * 60 * 60 * 1000).toISOString(), // 15 hours ago
            dueAt: new Date(Date.now() + 57 * 60 * 60 * 1000).toISOString() // 57 hours from now
        },
        {
            id: "TKT-" + crypto.randomUUID(),
            employeeName: "Amanda White",
            title: "Slow internet connection",
            description: "The internet connection is extremely slow. Web pages take forever to load and downloading files is nearly impossible. This is affecting my productivity.",
            urgency: "MEDIUM",
            category: "NETWORK",
            priority: "MEDIUM",
            assignedTo: "Engineer B",
            status: "RESOLVED",
            createdAt: new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString(), // 72 hours ago
            dueAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString() // 48 hours ago
        }
    ];

    try {
        // Save sample tickets to localStorage
        localStorage.setItem('resolveiq_tickets', JSON.stringify(sampleTickets));
        
        console.log('✅ Successfully generated ' + sampleTickets.length + ' sample tickets!');
        console.log('📊 Ticket breakdown:');
        console.log('   - Open: ' + sampleTickets.filter(t => t.status === 'OPEN').length);
        console.log('   - In Progress: ' + sampleTickets.filter(t => t.status === 'IN_PROGRESS').length);
        console.log('   - Resolved: ' + sampleTickets.filter(t => t.status === 'RESOLVED').length);
        console.log('   - Critical: ' + sampleTickets.filter(t => t.priority === 'CRITICAL').length);
        console.log('   - Overdue: ' + sampleTickets.filter(t => t.status !== 'RESOLVED' && new Date(t.dueAt) < new Date()).length);
        console.log('');
        console.log('🔄 Please refresh the page to see the tickets!');
        console.log('');
        console.log('💡 To clear all tickets, run: localStorage.removeItem("resolveiq_tickets")');
        
    } catch (error) {
        console.error('❌ Error generating sample tickets:', error);
    }
})();
