import { NextRequest } from "next/server";
import { appointmentSchema } from "@/lib/validations";
import { submit } from "@/lib/submissions";
export const runtime = "nodejs";
export function POST(request: NextRequest) {
  return submit(request, appointmentSchema, "appointment");
}
