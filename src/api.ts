
import type { User } from "./types";

const BASE_URL = "https://jsonplaceholder.typicode.com/users";

// Fetch all users [cite: 4]
export const fetchUsers = async (): Promise<User[]> => {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error("Failed to fetch users");
  return response.json();
};

// Fetch single user for details/editing
export const fetchUserById = async (id: string): Promise<User> => {
  const response = await fetch(`${BASE_URL}/${id}`);
  if (!response.ok) throw new Error("Failed to fetch user");
  return response.json();
};

// Create a new user (Simulated) [cite: 6, 7]
export const createUser = async (user: Omit<User, "id">): Promise<User> => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    body: JSON.stringify(user),
    headers: { "Content-type": "application/json; charset=UTF-8" },
  });
  return response.json();
};

// Update an existing user (Simulated) [cite: 8, 10]
export const updateUser = async (id: number, user: Partial<User>): Promise<User> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    body: JSON.stringify(user),
    headers: { "Content-type": "application/json; charset=UTF-8" },
  });
  return response.json();
};

// Delete a user (Simulated) [cite: 11, 12]
export const deleteUser = async (id: number): Promise<void> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Failed to delete user");
};