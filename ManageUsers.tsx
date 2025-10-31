import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface UserProfile {
  _id: string;
  full_name: string;
  email: string;
  role: string;
}

export default function ManageUsers() {
  const { user, isAdmin } = useAuth();
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAdmin) fetchUsers();
  }, [isAdmin]);

  // ✅ Fetch users from backend
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/api/users");
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Toggle user role (promote/demote)
  const toggleAdmin = async (userId: string, currentRole: string) => {
    try {
      const response = await fetch(`http://localhost:5000/api/users/${userId}/role`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: currentRole === "admin" ? "student" : "admin",
        }),
      });

      if (response.ok) {
        fetchUsers(); // Refresh user list
      } else {
        console.error("Failed to update user role");
      }
    } catch (error) {
      console.error("Error updating user role:", error);
    }
  };

  if (!isAdmin) {
    return <p className="p-6 text-red-500 text-center">Access Denied. Admins only.</p>;
  }

  if (loading) {
    return <p className="p-6 text-center">Loading users...</p>;
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-center">Manage Users</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map((u) => (
          <Card key={u._id}>
            <CardHeader>
              <CardTitle>{u.full_name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{u.email}</p>
              <p className="text-sm text-gray-500 mb-2">Role: {u.role}</p>
              {u._id !== user?.id && (
                <Button
                  onClick={() => toggleAdmin(u._id, u.role)}
                  className={u.role === "admin" ? "bg-red-500" : "bg-green-600"}
                >
                  {u.role === "admin" ? "Remove Admin" : "Make Admin"}
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
