import { UserTabs } from "@/components/users-tab";

export default function ActiveUsersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Users</h1>
      <UserTabs />
      <div>
        {/* Your Active Users list here */}
        <p>Showing active users...</p>
      </div>
    </div>
  );
}
