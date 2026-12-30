//(Ticket cha type define kela)
interface SupportTicket {
  id: number;
  title: string;
  category: "Billing" | "Technical" | "Account" | "General";
  urgency: "High" | "Medium" | "Low";
  status: "Open" | "In Progress" | "Resolved";
  createdAt: string;
}

// 10 Made-up Support Tickets cha data
const mockTickets: SupportTicket[] = [
  { id: 101, title: "Login password reset not working", category: "Account", urgency: "High", status: "Open", createdAt: "2026-12-30" },
  { id: 102, title: "Invoice PDF download error", category: "Billing", urgency: "Medium", status: "In Progress", createdAt: "2026-12-29" },
  { id: 103, title: "App crashes on uploading profile picture", category: "Technical", urgency: "High", status: "Open", createdAt: "2026-12-30" },
  { id: 104, title: "Need to update GST number", category: "Billing", urgency: "Low", status: "Resolved", createdAt: "2026-12-28" },
  { id: 105, title: "Two-factor SMS OTP delayed", category: "Account", urgency: "High", status: "In Progress", createdAt: "2026-12-30" },
  { id: 106, title: "Dark mode toggle not saving", category: "Technical", urgency: "Low", status: "Open", createdAt: "2026-12-27" },
  { id: 107, title: "Subscription renewal inquiry", category: "Billing", urgency: "Medium", status: "Open", createdAt: "2026-12-29" },
  { id: 108, title: "Export CSV shows blank columns", category: "Technical", urgency: "Medium", status: "In Progress", createdAt: "2026-12-28" },
  { id: 109, title: "How to add a new team member?", category: "General", urgency: "Low", status: "Resolved", createdAt: "2026-12-26" },
  { id: 110, title: "API rate limit error 429", category: "Technical", urgency: "High", status: "Open", createdAt: "2026-12-30" }
];

//  (Fetching data simulate karto)
async function fetchTickets(): Promise<SupportTicket[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockTickets);
    }, 300); // 0.3s loading effect
  });
}

// Function to display tickets on HTML page
function renderTickets(tickets: SupportTicket[]): void {
  const listContainer = document.getElementById("ticket-list");
  if (!listContainer) return;

  listContainer.innerHTML = tickets
    .map(
      (ticket) => `
      <div class="ticket-card">
        <div class="ticket-header">
          <span class="ticket-id">#${ticket.id}</span>
          <span class="badge ${ticket.urgency.toLowerCase()}">${ticket.urgency}</span>
        </div>
        <h3>${ticket.title}</h3>
        <p><strong>Category:</strong> ${ticket.category} | <strong>Status:</strong> ${ticket.status}</p>
        <small>Created: ${ticket.createdAt}</small>
      </div>
    `
    )
    .join("");
}

// Run 
async function init(): Promise<void> {
  const tickets = await fetchTickets();
  renderTickets(tickets);
}

init();