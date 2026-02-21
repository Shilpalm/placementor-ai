import { NextRequest, NextResponse } from "next/server";
import { searchCandidates } from "@/lib/ai-engine";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const skill = searchParams.get("skill") || "";

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 400));

    const candidates = searchCandidates(skill);

    return NextResponse.json({
      success: true,
      data: candidates,
      total_candidates: candidates.length,
      search_query: skill,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error("Error in candidates API:", error);
    return NextResponse.json(
      { error: "Failed to search candidates. Please try again." },
      { status: 500 }
    );
  }
}
