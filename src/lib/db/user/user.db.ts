import connectToDB from "../connect";
import UserModel from "./user.model";
import { CreateUser, UpdateUser } from "@/types/user";

export async function createUser(data: CreateUser) {
  await connectToDB();
  return await UserModel.create(data);
}

export async function getUserById(id: string) {
  await connectToDB();
  return await UserModel.findById(id);
}

export async function getUserByEmail(email: string) {
  await connectToDB();
  return await UserModel.findOne({ email });
}

export async function listUsers() {
  await connectToDB();
  return await UserModel.find();
}

export async function updateUser(id: string, data: UpdateUser) {
  await connectToDB();
  return await UserModel.findByIdAndUpdate(id, data, { new: true });
}

export async function deleteUser(id: string) {
  await connectToDB();
  return await UserModel.findByIdAndDelete(id);
}
