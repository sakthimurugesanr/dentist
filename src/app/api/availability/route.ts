import { NextResponse } from "next/server";
export function GET() {
  return NextResponse.json(
    {
      mode: "enquiry",
      availableSlots: [],
      message:
        "Live availability is not connected. Time preferences are requests only.",
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
