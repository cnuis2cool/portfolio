import { requireAdmin } from "@/lib/dal";
import { AccountForm } from "@/components/admin/AccountForm";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models";

export default async function AdminAccounts() {
  await requireAdmin();
  await connectDB();
  const users = await User.find({}, { username: 1, role: 1 }).lean();
  const admin = users.find((u) => u.role === "admin");
  const viewer = users.find((u) => u.role === "viewer");
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <AccountForm
        role="viewer"
        username={viewer?.username ?? ""}
        title="Visitor account"
        hint="Share this with people you want to see the portfolio. They can view everything but can't edit."
      />
      <AccountForm
        role="admin"
        username={admin?.username ?? ""}
        title="Admin account"
        hint="Your private account for this admin area. Keep it separate from the visitor login."
      />
    </div>
  );
}
