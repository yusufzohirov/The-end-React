import { getToken } from "@/lib/Token";
import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Link } from "react-router";

const api = "https://test-swagger-2ph6.onrender.com/users";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  city: string;
};

type UserForm = {
  name: string;
  email: string;
  password: string;
  role: string;
  city: string;
};

function Users() {
  const [data, setData] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [dialog, setDialog] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UserForm>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "user",
      city: "",
    },
  });

  async function getUsers() {
    try {
      setError("");
      const res = await axios.get(api, {
        headers: {
          Authorization: "Bearer " + getToken(),
        },
      });
      const result = res.data;
      const users = Array.isArray(result)
        ? result
        : Array.isArray(result?.data)
          ? result.data
          : [];
      setData(users);
    } catch (error) {
      console.error(error);
      setError("Users could not be loaded.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    return data.filter((user) =>
      `${user.name} ${user.email} ${user.role} ${user.city}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    );
  }, [data, search]);

  function handleAddOpen() {
    setEditUser(null);
    reset({ name: "", email: "", password: "", role: "user", city: "" });
    setDialog(true);
  }

  function handleEdit(user: User) {
    setEditUser(user);
    reset({
      name: user.name,
      email: user.email,
      password: "",
      role: user.role,
      city: user.city,
    });
    setDialog(true);
  }

  async function handleSave(values: UserForm) {
    try {
      setError("");
      if (editUser) {
        await axios.put(
          `${api}/${editUser.id}`,
          {
            name: values.name,
            email: values.email,
            role: values.role,
            city: values.city,
          },
          {
            headers: {
              Authorization: "Bearer " + getToken(),
            },
          },
        );
      } else {
        await axios.post(
          api,
          {
            name: values.name,
            email: values.email,
            password: values.password,
            role: values.role,
            city: values.city,
          },
          {
            headers: {
              Authorization: "Bearer " + getToken(),
            },
          },
        );
      }
      await getUsers();
      reset();
      setEditUser(null);
      setDialog(false);
    } catch (error) {
      console.error(error);
      setError("User could not be saved.");
    }
  }

  async function handleDelete(id: number) {
    try {
      setError("");
      await axios.delete(`${api}/${id}`, {
        headers: {
          Authorization: "Bearer " + getToken(),
        },
      });
      await getUsers();
    } catch (error) {
      console.error(error);
      setError("User could not be deleted.");
    }
  }

  return (
    <main className="mx-auto grid w-full max-w-6xl gap-4 p-6">
      <h1 className="text-2xl font-semibold">Users</h1>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search users..."
          className="max-w-sm"
        />
        <Button onClick={handleAddOpen}>Add User</Button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}

      {!loading && (
        <div className="border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>{user.id}</TableCell>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.role}</TableCell>
                  <TableCell>{user.city}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleEdit(user)}>
                        Edit
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleDelete(user.id)}>
                        Delete
                      </Button>
      <Link to={"/Info"}>Info</Link>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {filteredUsers.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6}>No users found.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={dialog} onOpenChange={setDialog}>
        <DialogContent>
          <DialogTitle>{editUser ? "Edit User" : "Add User"}</DialogTitle>
          <form onSubmit={handleSubmit(handleSave)} className="grid gap-3">
            <div>
              <Input placeholder="Name" {...register("name", { required: "Name is required" })} />
              {errors.name && <p className="text-sm text-red-600">{errors.name.message}</p>}
            </div>
            <div>
              <Input type="email" placeholder="Email" {...register("email", { required: "Email is required" })} />
              {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
            </div>
            {!editUser && (
              <div>
                <Input type="password" placeholder="Password" {...register("password", { required: "Password is required" })} />
                {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
              </div>
            )}
            <div>
              <Input placeholder="Role" {...register("role", { required: "Role is required" })} />
              {errors.role && <p className="text-sm text-red-600">{errors.role.message}</p>}
            </div>
            <div>
              <Input placeholder="City" {...register("city", { required: "City is required" })} />
              {errors.city && <p className="text-sm text-red-600">{errors.city.message}</p>}
            </div>
            <Button type="submit" disabled={isSubmitting}>
              {editUser ? "Save" : "Add User"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </main>
  );
}

export default Users;
