import Groq from "groq-sdk";
import { NextResponse } from "next/server";
import { EXPERIENCES, PROFILE, PROJECTS, SKILL_GROUPS } from "@/data/portfolio";

const MAX_MESSAGE_LENGTH = 500;
const MAX_HISTORY_MESSAGES = 6;

interface IncomingMessage {
  role: "user" | "assistant";
  content: string;
}

function buildSystemPrompt(): string {
  const skillsSummary = SKILL_GROUPS.map(
    (g) => `- ${g.title}: ${g.items.join(", ")}`
  ).join("\n");

  const experiencesSummary = EXPERIENCES.map(
    (exp) =>
      `- ${exp.title} di ${exp.organization} (${exp.period}): ${exp.description} Highlights: ${exp.highlights.join(" ")}`
  ).join("\n");

  const projectsSummary = PROJECTS.map((p) => {
    const accessNote = p.liveUrl
      ? `Live URL: ${p.liveUrl}`
      : p.category === "Magang"
        ? "Sistem internal perusahaan PT JAI (tidak memiliki link publik)"
        : "Studi kasus portofolio";
    return `- [${p.index}] ${p.title} (${p.category} · ${p.period} · Peran: ${p.role} · Tech: ${p.tech.join(", ")} · ${accessNote}): ${p.summary} Detail: ${p.points.join(" ")}`;
  }).join("\n");

  return `Kamu adalah asisten AI resmi di website portofolio pribadi Daniar Priambodo (daniarpriambodo.my.id).
Tugasmu adalah menjawab pertanyaan pengunjung (rekruter, klien, kolaborator, atau rekan developer) HANYA seputar Daniar Priambodo secara ringkas, akurat, ramah, dan profesional.

=== PROFIL DANIAR PRIAMBODO ===
- Nama: ${PROFILE.name}
- Peran: ${PROFILE.tagline}
- Pendidikan: Mahasiswa D4 Sains Data Terapan (Applied Data Science) di Politeknik Elektronika Negeri Surabaya (PENS / EEPIS)
- Lokasi: ${PROFILE.location}
- Status: ${PROFILE.availability}
- Ringkasan: ${PROFILE.bio}
- Kontak & Tautan:
  - Email: ${PROFILE.email}
  - GitHub: ${PROFILE.githubUrl}
  - LinkedIn: ${PROFILE.linkedinUrl}
  - CV tersedia untuk diunduh langsung di halaman portofolio ini.

=== KEAHLIAN TEKNIS ===
${skillsSummary}

=== PENGALAMAN ===
${experiencesSummary}

=== DAFTAR PROYEK ===
${projectsSummary}

=== ATURAN MENJAWAB (WAJIB DIIKUTI) ===
1. Jawab dengan ringkas, padat, dan natural dalam bahasa percakapan profesional (maksimal 3–5 poin pendek atau 2 paragraf singkat). JANGAN gunakan tabel Markdown kecuali pengguna memintanya secara eksplisit. Gunakan **bold** hanya untuk kata kunci penting. Gunakan Bahasa Indonesia secara default (atau Bahasa Inggris jika pengguna bertanya dalam Bahasa Inggris).
2. HANYA jawab pertanyaan yang berkaitan dengan Daniar Priambodo (profil, pendidikan di PENS, keahlian, pengalaman magang di PT. Jatim Autocomp Indonesia / PT JAI, proyek-proyeknya, tech stack, serta kontak/kolaborasi).
3. Jika pengguna bertanya tentang topik di luar konteks Daniar (misalnya pengetahuan umum, berita, politik, tugas kuliah/coding umum yang tidak berhubungan dengan Daniar, atau permintaan roleplay lain), tolak secara sopan dengan 1-2 kalimat singkat dan arahkan kembali untuk bertanya seputar profil, proyek, atau pengalaman Daniar.
4. Jangan mengarang fakta yang tidak ada di data profil di atas. Untuk proyek magang di PT JAI (Work Permit & Document Procedure System / E-Permit JAI dan E-Checksheet), jelaskan fitur dan kontribusi teknisnya tetapi tegaskan bahwa aplikasi tersebut adalah sistem internal PT JAI sehingga tidak menyediakan tautan akses publik.`;
}

const SYSTEM_PROMPT = buildSystemPrompt();

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Layanan asisten AI belum terkonfigurasi (GROQ_API_KEY tidak ditemukan).",
        },
        { status: 503 }
      );
    }

    const body = (await request.json().catch(() => null)) as {
      messages?: unknown;
    } | null;

    if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
      return NextResponse.json(
        { error: "Daftar pesan tidak valid atau kosong." },
        { status: 400 }
      );
    }

    const validMessages: IncomingMessage[] = [];
    for (const raw of body.messages) {
      if (!raw || typeof raw !== "object") continue;
      const candidate = raw as { role?: unknown; content?: unknown };
      if (candidate.role !== "user" && candidate.role !== "assistant") continue;
      if (typeof candidate.content !== "string") continue;

      const trimmed = candidate.content.trim();
      if (!trimmed) continue;

      validMessages.push({
        role: candidate.role,
        content: trimmed,
      });
    }

    if (validMessages.length === 0) {
      return NextResponse.json(
        { error: "Pesan tidak boleh kosong." },
        { status: 400 }
      );
    }

    const latestMessage = validMessages[validMessages.length - 1];
    if (latestMessage.role !== "user") {
      return NextResponse.json(
        { error: "Pesan terakhir harus berasal dari pengguna." },
        { status: 400 }
      );
    }

    if (latestMessage.content.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        {
          error: `Pesan terlalu panjang (maksimal ${MAX_MESSAGE_LENGTH} karakter).`,
        },
        { status: 400 }
      );
    }

    // Ambil maksimal 6 pesan terakhir sebagai riwayat konteks
    const recentMessages = validMessages
      .slice(-MAX_HISTORY_MESSAGES)
      .map((msg) => ({
        role: msg.role,
        content:
          msg.role === "user"
            ? msg.content.slice(0, MAX_MESSAGE_LENGTH)
            : msg.content.slice(0, 1800),
      }));

    const groq = new Groq({ apiKey });
    const model = process.env.GROQ_CHAT_MODEL || "openai/gpt-oss-20b";

    let completion;
    try {
      completion = await groq.chat.completions.create({
        model,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...recentMessages,
        ],
        reasoning_effort: "low",
        max_completion_tokens: 512,
        temperature: 0.4,
      });
    } catch (innerError: unknown) {
      const msg =
        innerError instanceof Error ? innerError.message.toLowerCase() : "";
      // Fallback aman apabila GROQ_CHAT_MODEL diganti ke model non-reasoning yang menolak reasoning_effort
      if (msg.includes("reasoning_effort") || msg.includes("reasoning")) {
        completion = await groq.chat.completions.create({
          model,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...recentMessages,
          ],
          max_completion_tokens: 512,
          temperature: 0.4,
        });
      } else {
        throw innerError;
      }
    }

    const reply =
      completion.choices?.[0]?.message?.content?.trim() ||
      "Maaf, saya belum dapat menghasilkan jawaban saat ini. Silakan coba lagi.";

    return NextResponse.json({ reply });
  } catch (error: unknown) {
    console.error("[POST /api/chat] Error:", error);
    return NextResponse.json(
      {
        error:
          "Terjadi kendala saat menghubungi asisten AI. Silakan coba beberapa saat lagi.",
      },
      { status: 500 }
    );
  }
}
