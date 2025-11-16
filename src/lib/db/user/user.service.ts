import {
  createUser,
  deleteUser,
  getUserByEmail,
  getUserById,
  listUsers,
  updateUser,
} from "./user.db";
import {
  CreateUser,
  SafeUser,
  UpdateUser,
  UserListResponse,
  UserResponse,
} from "@/types/user";
import {
  handleFailure,
  handleListSuccess,
  handleSuccess,
} from "@/utils/handleService";
import mongoose from "mongoose";
import { mapUsersToSafeUsers, mapUserToSafeUser } from "./user.mapper";

export async function createUserService(
  data: CreateUser
): Promise<UserResponse> {
  try {
    const user = await createUser(data);
    const safeUser = mapUserToSafeUser(user);
    return handleSuccess<SafeUser>("User created successfully", safeUser);
  } catch (error) {
    return handleFailure(
      error instanceof Error ? error.message : "Failed to create user"
    );
  }
}

export async function getUserByIdService(id: string): Promise<UserResponse> {
  try {
    if(!mongoose.Types.ObjectId.isValid(id)) {
        return handleFailure("Invalid user ID");
    }
    const user = await getUserById(id);
    if (!user) {
      throw new Error("User not found");
    }
    const safeUser = mapUserToSafeUser(user);
    return handleSuccess<SafeUser>("User retrieved successfully", safeUser);
  } catch (error) {
    return handleFailure(
      error instanceof Error ? error.message : "Failed to retrieve user"
    );
  }
}

export async function getUserByEmailService(
  email: string
): Promise<UserResponse> {
  try {
    const user = await getUserByEmail(email);
    if (!user) {
      throw new Error("User not found");
    }
    const safeUser = mapUserToSafeUser(user);
    return handleSuccess<SafeUser>("User retrieved successfully", safeUser);
  } catch (error) {
    return handleFailure(
      error instanceof Error ? error.message : "Failed to retrieve user"
    );
  }
}

export async function listUsersService(): Promise<UserListResponse> {
  try {
    const users = await listUsers();
    const safeUsers = mapUsersToSafeUsers(users);
    return handleListSuccess<SafeUser>(
      "Users retrieved successfully",
      safeUsers
    );
  } catch (error) {
    return handleFailure(
      error instanceof Error ? error.message : "Failed to list users"
    );
  }
}

export async function updateUserService(
  id: string,
  data: UpdateUser
): Promise<UserResponse> {
  try {
    if(!mongoose.Types.ObjectId.isValid(id)) {
        return handleFailure("Invalid user ID");
    }
    const user = await updateUser(id, data);
    if (!user) {
      throw new Error("Failed to update user");
    }
    const safeUser = mapUserToSafeUser(user);
    return handleSuccess<SafeUser>("User updated successfully", safeUser);
  } catch (error) {
    return handleFailure(
      error instanceof Error ? error.message : "Failed to update user"
    );
  }
}

export async function deleteUserService(id: string): Promise<UserResponse> {
  try {
    if(!mongoose.Types.ObjectId.isValid(id)) {
        return handleFailure("Invalid user ID");
    }
    const user = await deleteUser(id);
    if (!user) {
      throw new Error("Failed to delete user");
    }
    const safeUser = mapUserToSafeUser(user);
    return handleSuccess("User deleted successfully", safeUser);
  } catch (error) {
    return handleFailure(
      error instanceof Error ? error.message : "Failed to delete user"
    );
  }
}
