type User = {
  _id: string;
  name: string;
  email: string;
  age: number;
  password: string;
  createdAt: Date;
  updatedAt: Date;
};

type CreateUser = Omit<User, "_id" | "createdAt" | "updatedAt">;
type UpdateUser = Partial<Omit<User, "_id">>;
type SafeUser = Omit<User, "password">;

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T | null;
}

type UserResponse = ApiResponse<SafeUser>;
type UserListResponse = ApiResponse<SafeUser[]>;

export type {
  User,
  CreateUser,
  UpdateUser,
  SafeUser,
  ApiResponse,
  UserResponse,
  UserListResponse,
};
