import { NextRequest, NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/site-config";
import { getServerSupabaseClient } from "@/lib/supabase-server";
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

    const supabase = getServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        {
          ok: false,
          configured: false,
          error:
            "Private database storage is not connected in this environment, so your idea was NOT saved or transmitted anywhere.",
          fallback: {
            whatsappDirect: SITE_CONFIG.officialChannels.whatsappDirect,
            blueprintForm: SITE_CONFIG.verifiedForms.blueprintSyndicate,
            phoneDisplay: SITE_CONFIG.officialChannels.phoneDisplay,
          },
        },
        { status: 503 }
      );
    }

    const { error } = await supabase.from("startup_ideas").insert({
      founder_name: parsed.data.founderName,
      email: parsed.data.email,
      startup_idea: parsed.data.startupIdea,
      problem_solved: parsed.data.problemSolved,
      industry: parsed.data.industry,
      skills_required: parsed.data.skillsRequired,
      collaboration_requirements: parsed.data.collaborationRequirements,
    });

    if (error) {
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
        message:
          "Your startup idea has been stored privately for internal Startup Lab review and will never be displayed publicly.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }
}
