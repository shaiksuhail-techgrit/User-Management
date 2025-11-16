"use server";

import {
  createUserService,
  deleteUserService,
  updateUserService,
} from "@/lib/db/user/user.service";
import { CreateUser, UpdateUser, UserResponse } from "@/types/user";

export async function createUserAction(
  data: CreateUser
): Promise<UserResponse> {
  return await createUserService(data);
}

export async function updateUserAction(
  id: string,
  data: UpdateUser
): Promise<UserResponse> {
  return await updateUserService(id, data);
}

export async function deleteUserAction(id: string): Promise<UserResponse> {
  return await deleteUserService(id);
}
