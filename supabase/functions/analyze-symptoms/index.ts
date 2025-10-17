// @ts-ignore
import { createClient } from "npm:@supabase/supabase-js@2.57.4";

declare const Deno: {
  env: { get(key: string): string | undefined };
  serve(handler: (req: Request) => Response | Promise<Response>): void;
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*", 
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Authorization, Content-Type, apikey, X-Client-Info",
};

interface SymptomRequest {
  symptoms: string;
  sessionId: string;
}

interface AnalysisResult {
  conditions: Array<{ name: string; probability: string; description: string }>;
  recommendations: string[];
  disclaimer: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { status: 200, headers: corsHeaders });
  }

  try {
    const { symptoms, sessionId }: SymptomRequest = await req.json();

    if (!symptoms?.trim()) {
      return new Response(JSON.stringify({ error: "Symptoms are required." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const geminiApiKey = Deno.env.get("GEMINI_API_KEY");
    if (!geminiApiKey) {
      return new Response(JSON.stringify({ error: "Missing Gemini API key." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const prompt = `
Based on these symptoms: "${symptoms}", suggest possible conditions and next steps.
Return ONLY valid JSON like:
{
  "conditions": [
    {"name": "Condition name", "probability": "High/Medium/Low", "description": "Short summary"}
  ],
  "recommendations": ["Step 1", "Step 2"],
  "disclaimer": "This is not medical advice."
}`;

    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${geminiApiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
      }
    );

    if (!geminiResponse.ok) {
      const text = await geminiResponse.text();
      console.error("Gemini error:", text);
      return new Response(JSON.stringify({ error: "Gemini API failed." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const geminiData = await geminiResponse.json();
    const text = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";

    let analysis: AnalysisResult;
    try {
      const json = text.match(/\{[\s\S]*\}/);
      analysis = json ? JSON.parse(json[0]) : {
        conditions: [{ name: "Unclear", probability: "N/A", description: text }],
        recommendations: ["Consult a doctor for evaluation."],
        disclaimer: "Educational use only.",
      };
    } catch {
      analysis = {
        conditions: [{ name: "Parse Error", probability: "N/A", description: text }],
        recommendations: ["Consult a doctor."],
        disclaimer: "Educational use only.",
      };
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    await supabase.from("symptom_queries").insert({
      symptoms,
      analysis,
      session_id: sessionId,
    });

    return new Response(JSON.stringify(analysis), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Server error:", err);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
