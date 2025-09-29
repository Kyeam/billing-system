import { UserTabs } from "@/components/users-tab";

export default function AllUsersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Users</h1>
      <UserTabs />
      <div>
        {/* Your All Users list here */}
        <p>Showing all users...</p>
      </div>
    </div>
  );
}
