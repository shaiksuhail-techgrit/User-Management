import { SafeUser } from "@/types/user";

export function mapUserToSafeUser(user: Record<string, any>): SafeUser {
  if (!user) {
    throw new Error("User object is null or undefined");
  }
  return {
    _id: user._id.toString(),
    name: user.name,
    email: user.email,
    age: user.age,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

export function mapUsersToSafeUsers(users: Record<string, any>[]): SafeUser[] {
  if (users.length === 0) {
    throw new Error("Users array is empty");
  }
  return users.map(mapUserToSafeUser);
}
