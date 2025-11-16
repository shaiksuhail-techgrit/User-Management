// Library Imports
import { NextRequest, NextResponse } from "next/server";

// Local Imports
import { getUserByIdService } from "@/lib/db/user/user.service";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = params.id;
  const user = await getUserByIdService(id);
  return NextResponse.json(user, { status: user.success ? 200 : 500 });
}
