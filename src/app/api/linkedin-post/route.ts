import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { linkedinPostSchema } from "@/lib/validations";

interface PostParts {
  opening: string;
  body: string;
  closing: string;
  hashtags: string[];
  fullPost: string;
}

function buildLocalFallbackPost(input: {
  achievementType: string;
  achievement: string;
  skills: string;
  tone: string;
  lengthPreference: "Concise" | "Balanced" | "Detailed";
  focusHook: boolean;
  variationSeed: number;
}): PostParts {
  const skillsList = input.skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const skillTags = skillsList
    .slice(0, 4)
    .map((s) => `#${s.replace(/[^a-zA-Z0-9]/g, "")}`)
    .filter((tag) => tag.length > 1);

  const hashtags = Array.from(
    new Set(["#InteractUp", "#YouthLeadership", "#AIReady", ...skillTags])
  ).slice(0, 6);

  const openingsByTone: Record<string, string[]> = {
    "Executive & Crisp": [
      `Milestone update — ${input.achievementType}:`,
      `Turning preparation into measurable execution (${input.achievementType}):`,
      `What happens when you step onto a peer stage before feeling 100% ready:`,
    ],
    "Reflective & Humble": [
      `Growth rarely happens in a single leap. Today marks a meaningful step: ${input.achievementType}.`,
      `A few months ago, speaking up felt daunting. This week I completed: ${input.achievementType}.`,
      `Honest reflection from ${input.achievementType}:`,
    ],
    "High-Energy Builder": [
      `From practice to real execution — ${input.achievementType}!`,
      `Momentum is built in live rooms and peer cohorts. Just wrapped: ${input.achievementType}.`,
      `Shipped, spoke, and learned under real feedback — ${input.achievementType}:`,
    ],
    "Analytical Story": [
      `The gap between knowing theory and applying it under pressure is where real skill forms (${input.achievementType}).`,
      `Breaking down what ${input.achievementType} taught me about structured execution:`,
      `Three practical takeaways after completing ${input.achievementType}:`,
    ],
  };

  const closingsByTone: Record<string, string[]> = {
    "Executive & Crisp": [
      "Grateful to peers and mentors at InteractUp for sharp feedback. What skill are you actively sharpening this quarter?",
      "Always open to connecting with builders focused on real-world execution and clear communication.",
    ],
    "Reflective & Humble": [
      "Thankful to everyone in the circle who listened, challenged, and encouraged growth. What helped you build confidence early on?",
      "Excited for the next iteration—one honest rep at a time.",
    ],
    "High-Energy Builder": [
      "If you are waiting to feel 'ready' before starting—join a peer circle and start anyway. Let's connect and build!",
      "Big shoutout to the InteractUp community for keeping the standard high.",
    ],
    "Analytical Story": [
      "Key takeaway: deliberate feedback loops beat passive reading every time. Curious how others structure skill sprints.",
      "Happy to exchange notes with fellow students and professionals working on similar domains.",
    ],
  };

  const openings = openingsByTone[input.tone] ?? openingsByTone["Executive & Crisp"];
  const closings = closingsByTone[input.tone] ?? closingsByTone["Executive & Crisp"];

  const hookPrefix = input.focusHook ? "⚡ Key insight: " : "";
  const opening = `${hookPrefix}${openings[input.variationSeed % openings.length]}`;
  const closing = closings[input.variationSeed % closings.length];

  const skillBullets =
    skillsList.length > 0 && input.lengthPreference !== "Concise"
      ? `Core capabilities practiced:\n${skillsList.map((s) => `• ${s}`).join("\n")}`
      : "";

  const detailedReflection =
    input.lengthPreference === "Detailed"
      ? "\n\nBiggest lesson: real-world feedback exposes blind spots early and forces clear articulation under time pressure."
      : "";

  const body = `${input.achievement.trim()}${detailedReflection}${
    skillBullets ? `\n\n${skillBullets}` : ""
  }`.trim();

  const fullPost =
    input.lengthPreference === "Concise"
      ? `${opening}\n\n${body}\n\n${hashtags.slice(0, 4).join(" ")}`
      : `${opening}\n\n${body}\n\n${closing}\n\n${hashtags.join(" ")}`;

  return { opening, body, closing, hashtags, fullPost };
}

export async function POST(request: NextRequest) {
  try {
    const raw = await request.json();
    const parsed = linkedinPostSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please complete all fields with valid details.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const variationSeed = Number(raw?.variationSeed ?? 0) || 0;
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      const generated = buildLocalFallbackPost({
        ...parsed.data,
        variationSeed,
      });
      return NextResponse.json({
        ok: true,
        mode: "local-template",
        ...generated,
      });
    }

    try {
      const client = new OpenAI({ apiKey });
      const completion = await client.chat.completions.create({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        temperature: 0.75,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              "You write authentic, grounded, zero-cringe LinkedIn posts for students, young leaders, and builders in India. Never invent metrics, awards, or partnerships not stated by the user. Return strict JSON with keys: opening (string), body (string), closing (string), hashtags (array of 4-6 hashtag strings).",
          },
          {
            role: "user",
            content: `Write a ${parsed.data.lengthPreference} LinkedIn post in tone "${parsed.data.tone}" for achievement type "${parsed.data.achievementType}".${
              parsed.data.focusHook ? " Make the opening hook especially crisp and scroll-stopping." : ""
            }\nUser achievement: ${parsed.data.achievement}\nSkills demonstrated: ${parsed.data.skills}\nKeep total length under 1,600 characters.`,
          },
        ],
      });

      const content = completion.choices[0]?.message?.content;
      if (content) {
        const json = JSON.parse(content) as Partial<PostParts>;
        if (json.opening && json.body && json.closing && Array.isArray(json.hashtags)) {
          const fullPost = `${json.opening}\n\n${json.body}\n\n${json.closing}\n\n${json.hashtags.join(" ")}`;
          return NextResponse.json({
            ok: true,
            mode: "openai",
            opening: json.opening,
            body: json.body,
            closing: json.closing,
            hashtags: json.hashtags,
            fullPost,
          });
        }
      }
    } catch {
      // Graceful fallback when API key quota/network fails
    }

    const fallback = buildLocalFallbackPost({
      ...parsed.data,
      variationSeed,
    });
    return NextResponse.json({
      ok: true,
      mode: "local-template",
      ...fallback,
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }
}
