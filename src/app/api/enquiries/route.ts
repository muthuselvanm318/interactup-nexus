import { NextRequest, NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/site-config";
import { getServerSupabaseClient } from "@/lib/supabase-server";
import {
  collegePartnershipSchema,
  corporatePartnershipSchema,
  generalContactSchema,
} from "@/lib/validations";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const enquiryType = body?.enquiryType as "general" | "college" | "corporate" | undefined;

    if (!enquiryType || !["general", "college", "corporate"].includes(enquiryType)) {
      return NextResponse.json(
        { ok: false, error: "Invalid enquiry type." },
        { status: 400 }
      );
    }

    // Basic honeypot anti-spam check
    if (typeof body?.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, error: "Submission rejected by spam filter." },
        { status: 400 }
      );
    }

    let record: {
      enquiry_type: string;
      category: string;
      full_name: string;
      email: string;
      phone: string | null;
      organization_name: string | null;
      subject: string;
      message: string;
      metadata: Record<string, unknown>;
    };

    if (enquiryType === "general") {
      const parsed = generalContactSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          {
            ok: false,
            error: "Please review the highlighted fields.",
            fieldErrors: parsed.error.flatten().fieldErrors,
          },
          { status: 400 }
        );
      }
      record = {
        enquiry_type: "general",
        category: parsed.data.category,
        full_name: parsed.data.fullName,
        email: parsed.data.email,
        phone: parsed.data.phone || null,
        organization_name: null,
        subject: parsed.data.subject,
        message: parsed.data.message,
        metadata: { source: "contact-page" },
      };
    } else if (enquiryType === "college") {
      const parsed = collegePartnershipSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          {
            ok: false,
            error: "Please review the highlighted college partnership fields.",
            fieldErrors: parsed.error.flatten().fieldErrors,
          },
          { status: 400 }
        );
      }
      record = {
        enquiry_type: "college",
        category: "College Partnership",
        full_name: parsed.data.contactPerson,
        email: parsed.data.officialEmail,
        phone: null,
        organization_name: parsed.data.institutionName,
        subject: `College Partnership: ${parsed.data.institutionName}`,
        message: parsed.data.message,
        metadata: {
          designation: parsed.data.designation,
          location: parsed.data.location,
          institutionType: parsed.data.institutionType,
          interests: parsed.data.interests,
        },
      };
    } else {
      const parsed = corporatePartnershipSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          {
            ok: false,
            error: "Please review the highlighted corporate enquiry fields.",
            fieldErrors: parsed.error.flatten().fieldErrors,
          },
          { status: 400 }
        );
      }
      record = {
        enquiry_type: "corporate",
        category: "Corporate Collaboration",
        full_name: parsed.data.contactName,
        email: parsed.data.workEmail,
        phone: null,
        organization_name: parsed.data.companyName,
        subject: `${parsed.data.collaborationType} — ${parsed.data.companyName}`,
        message: parsed.data.projectDescription,
        metadata: {
          industry: parsed.data.industry,
          collaborationType: parsed.data.collaborationType,
          expectedRequirements: parsed.data.expectedRequirements,
        },
      };
    }

    const supabase = getServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        {
          ok: false,
          configured: false,
          error:
            "Online form storage is not yet connected to a live database in this deployment environment.",
          fallback: {
            whatsappDirect: SITE_CONFIG.officialChannels.whatsappDirect,
            whatsappCommunity: SITE_CONFIG.officialChannels.whatsappCommunity,
            phoneDisplay: SITE_CONFIG.officialChannels.phoneDisplay,
            linkedin: SITE_CONFIG.officialChannels.linkedin,
          },
        },
        { status: 503 }
      );
    }

    const { error } = await supabase.from("enquiries").insert(record);
    if (error) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error:
            "We could not save your enquiry right now. Please try again or reach us via InteractUp's official WhatsApp channel.",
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
          "Your enquiry has been recorded securely. Our coordination team will follow up via your submitted email.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
