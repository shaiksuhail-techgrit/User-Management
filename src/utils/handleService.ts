import { UserListResponse, SafeUser, ApiResponse } from "@/types/user";

export function handleSuccess<T>(
  successMessage: string,
  data: T
): ApiResponse<T> {
  return {
    success: true,
    message: successMessage,
    data
  };
}

export function handleListSuccess<T>(
  successMessage: string,
  data: T[]
): ApiResponse<T[]> {
  return {
    success: true,
    message: successMessage,
    data
  };
}

export function handleFailure<T>(errorMessage: string): ApiResponse<T> {
  return {
    success: false,
    message: errorMessage,
    data: null,
  };
}
