import { NextRequest, NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/site-config";
import { insertStartupIdea } from "@/lib/db";
import { startupIdeaSchema } from "@/lib/validations";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (typeof body?.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, error: "Submission rejected by spam filter." },
        { status: 400 }
      );
    }

    const parsed = startupIdeaSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the required startup submission fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const dbResult = await insertStartupIdea({
      founder_name: parsed.data.founderName,
      email: parsed.data.email,
      startup_idea: parsed.data.startupIdea,
      problem_solved: parsed.data.problemSolved,
      industry: parsed.data.industry,
      skills_required: parsed.data.skillsRequired,
      collaboration_requirements: parsed.data.collaborationRequirements,
    });

    if (!dbResult.ok) {
      if (!dbResult.configured) {
        return NextResponse.json(
          {
            ok: false,
            configured: false,
            error:
              "Private database storage (MySQL or Supabase) is not configured in this environment, so your idea was NOT saved or transmitted anywhere.",
            fallback: {
              whatsappDirect: SITE_CONFIG.officialChannels.whatsappDirect,
              blueprintForm: SITE_CONFIG.verifiedForms.blueprintSyndicate,
              phoneDisplay: SITE_CONFIG.officialChannels.phoneDisplay,
            },
          },
          { status: 503 }
        );
      }

      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error: "Unable to store your private startup submission right now. Please try again later.",
          fallback: {
            whatsappDirect: SITE_CONFIG.officialChannels.whatsappDirect,
            phoneDisplay: SITE_CONFIG.officialChannels.phoneDisplay,
          },
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        stored: true,
        driver: dbResult.driver,
        message:
          "Your startup idea has been stored privately for internal Startup Lab review and will never be displayed publicly.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }
}
