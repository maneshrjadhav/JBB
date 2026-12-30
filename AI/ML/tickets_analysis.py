import csv
import random
import pandas as pd

# 1. Function to generate 50 made-up support tickets and save to CSV
def create_tickets_csv(filename="support_tickets.csv", num_tickets=50):
    categories = ["Billing", "Technical", "Account", "General"]
    urgencies = ["High", "Medium", "Low"]
    statuses = ["Open", "In Progress", "Resolved"]
    sample_issues = {
        "Billing": [
            "Invoice PDF not downloading",
            "Double charge on credit card",
            "GST number update request",
            "Subscription renewal failed",
            "Refund status inquiry"
        ],
        "Technical": [
            "App crashes on file upload",
            "API rate limit 429 error",
            "Dark mode setting not saving",
            "Export CSV shows blank rows",
            "Slow dashboard loading"
        ],
        "Account": [
            "Password reset email not received",
            "Two-factor OTP delayed",
            "Cannot update profile picture",
            "Account locked after failed attempts",
            "Change registered email address"
        ],
        "General": [
            "How to add a new team member?",
            "Request for product demo",
            "Bulk plan pricing question",
            "Feedback on new UI update",
            "Integration documentation link"
        ]
    }

    with open(filename, mode="w", newline="", encoding="utf-8") as file:
        writer = csv.writer(file)
        writer.writerow(["Ticket_ID", "Title", "Category", "Urgency", "Status"])

        for i in range(1, num_tickets + 1):
            category = random.choice(categories)
            title = random.choice(sample_issues[category])
            urgency = random.choice(urgencies)
            status = random.choice(statuses)
            writer.writerow([f"TKT-{1000 + i}", title, category, urgency, status])

    print(f"Successfully created '{filename}' with {num_tickets} tickets!\n")

# 2. Function to read CSV with pandas and summarise by category and urgency
def summarize_tickets(filename="support_tickets.csv"):
    df = pd.read_csv(filename)

    print("--- First 5 Tickets ---")
    print(df.head(), "\n")

    print("--- Summary by Category ---")
    print(df["Category"].value_counts(), "\n")

    print("--- Summary by Urgency ---")
    print(df["Urgency"].value_counts(), "\n")

    print("--- Summary by Category & Urgency ---")
    summary_table = pd.crosstab(df["Category"], df["Urgency"], margins=True)
    print(summary_table)

# 3. Run both functions
if __name__ == "__main__":
    create_tickets_csv()
    summarize_tickets()