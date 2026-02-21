import { NextRequest, NextResponse } from "next/server";
import { matchCompanies } from "@/lib/ai-engine";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { skills } = body;

    if (!skills || !Array.isArray(skills)) {
      return NextResponse.json(
        { error: "skills is required and must be an array" },
        { status: 400 }
      );
    }

    if (skills.length === 0) {
      return NextResponse.json(
        { error: "At least one skill is required for matching" },
        { status: 400 }
      );
    }

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    const matches = matchCompanies(skills);

    return NextResponse.json({
      success: true,
      data: matches,
      total_matches: matches.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error("Error in match API:", error);
    return NextResponse.json(
      { error: "Failed to match companies. Please try again." },
      { status: 500 }
    );
  }
}
