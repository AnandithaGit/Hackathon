import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";

export default function AdminDashboard() {
  const { user } = useAuth();

  const [users, setUsers] = useState([]);
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8082/admin/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch(() => console.log("Failed to fetch users"));

    fetch("http://127.0.0.1:8082/admin/meals")
      .then((res) => res.json())
      .then((data) => setMeals(data))
      .catch(() => console.log("Failed to fetch meals"));
  }, []);

  if (!user || user.role !== "admin") {
    return (
      <div className="p-8 text-center text-xl font-semibold">
        Access Denied ❌  
        <br />
        Admins only 😎
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8">

      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Users */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Users</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="p-2 text-left">ID</th>
                <th className="p-2 text-left">Email</th>
                <th className="p-2 text-left">Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u: any) => (
                <tr key={u._id} className="border-b">
                  <td className="p-2">{u._id}</td>
                  <td className="p-2">{u.email}</td>
                  <td className="p-2">{u.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Meals */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Meals Logged</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="p-2">User</th>
                <th className="p-2">Meal</th>
                <th className="p-2">Calories</th>
              </tr>
            </thead>
            <tbody>
              {meals.map((m: any) => (
                <tr key={m._id} className="border-b">
                  <td className="p-2">{m.userId}</td>
                  <td className="p-2">{m.name}</td>
                  <td className="p-2">{m.calories}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

    </div>
  );
}
