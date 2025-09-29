"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Filter, MoreHorizontal } from "lucide-react";

type User = {
  username: string;
  fullName?: string;
  phone: string;
  package: string;
  expiry: string;
  status: "Active" | "Inactive";
  lastOnline: string;
};

interface UserTableProps {
  users: User[];
}

export function UserTable({ users }: UserTableProps) {
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter(
    (u) =>
      u.username.toLowerCase().includes(search.toLowerCase()) ||
      u.phone.includes(search)
  );

  return (
    <div className="space-y-4 mt-4">
      {/* Search + filter */}
      <div className="flex items-center gap-2">
        <Input
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
        />
        <Button variant="outline" size="icon">
          <Filter className="w-4 h-4" />
        </Button>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead className="text-left border-b">
              <tr className="bg-muted/50">
                <th className="p-3">Username</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Package</th>
                <th className="p-3">Expiry</th>
                <th className="p-3">Status</th>
                <th className="p-3">Last Online</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((u, i) => (
                  <tr
                    key={i}
                    className="border-b last:border-0 hover:bg-muted/30"
                  >
                    <td className="p-3">
                      <div className="flex flex-col">
                        <span>{u.username}</span>
                        {u.fullName && (
                          <span className="text-xs text-muted-foreground">
                            {u.fullName}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-3 font-medium text-emerald-600">
                      {u.phone}
                    </td>
                    <td className="p-3">
                      {u.package !== "-" && (
                        <Badge variant="outline">{u.package}</Badge>
                      )}
                    </td>
                    <td className="p-3">
                      {u.expiry === "Expired" ? (
                        <Badge variant="destructive">{u.expiry}</Badge>
                      ) : (
                        <span>{u.expiry}</span>
                      )}
                    </td>
                    <td className="p-3">
                      <Badge
                        className={
                          u.status === "Active"
                            ? "bg-emerald-600 text-white"
                            : "bg-gray-400 text-white"
                        }
                      >
                        {u.status}
                      </Badge>
                    </td>
                    <td className="p-3">{u.lastOnline}</td>
                    <td className="p-3 text-right">
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="text-center p-6 text-muted-foreground"
                  >
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
