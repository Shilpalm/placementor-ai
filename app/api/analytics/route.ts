import { NextRequest, NextResponse } from "next/server";
import { getAnalytics } from "@/lib/ai-engine";

export async function GET(request: NextRequest) {
  try {
    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const analytics = getAnalytics();

    return NextResponse.json({
      success: true,
      data: analytics,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error("Error in analytics API:", error);
    return NextResponse.json(
      { error: "Failed to fetch analytics. Please try again." },
      { status: 500 }
    );
  }
}
