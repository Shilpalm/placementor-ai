import { NextRequest, NextResponse } from "next/server";
import { analyzeResume } from "@/lib/ai-engine";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { resume_text } = body;

    if (!resume_text || typeof resume_text !== "string") {
      return NextResponse.json(
        { error: "resume_text is required and must be a string" },
        { status: 400 }
      );
    }

    if (resume_text.trim().length < 50) {
      return NextResponse.json(
        { error: "Resume text is too short. Please provide a detailed resume." },
        { status: 400 }
      );
    }

    // Simulate processing delay for realistic feel
    await new Promise((resolve) => setTimeout(resolve, 800));

    const result = analyzeResume(resume_text);

    return NextResponse.json({
      success: true,
      data: result,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error("Error in analyze API:", error);
    return NextResponse.json(
      { error: "Failed to analyze resume. Please try again." },
      { status: 500 }
    );
  }
}
