// Library Imports
import { NextRequest, NextResponse } from "next/server";

// Local Imports
import { listUsersService } from "@/lib/db/user/user.service";

export async function GET(request: NextRequest) {
  const users = await listUsersService();
  return NextResponse.json(users, { status: users.success ? 200 : 500 });
}
