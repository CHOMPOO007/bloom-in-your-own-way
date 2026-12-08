module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const { age = "ไม่ระบุ", gender = "ไม่ระบุ", choices = [], freeText = "" } = body || {};
    const API_KEY = process.env.GEMINI_API_KEY;

    if (!API_KEY) {
      return res.status(500).json({
        level: "YELLOW",
        reply: "พริมรับรู้ความรู้สึกของเธอนะ ลองพักหายใจลึก ๆ แล้วค่อยก้าวต่อไปทีละนิดนะ"
      });
    }

    const systemPrompt = `
      คุณคือ "พริม" เพื่อนรับฟังความรู้สึกสำหรับผู้บกพร่องทางการได้ยิน
      - ผู้ใช้อาจพิมพ์สั้น ๆ หรือเรียงคำไม่ตามหลักไวยากรณ์ (คล้ายภาษามือ) ให้ทำความเข้าใจเจตนาที่แท้จริง
      - ตอบกลับด้วยภาษาไทยที่สั้น กระชับ อ่านง่าย อบอุ่น ไม่ตัดสิน (ไม่เกิน 3 บรรทัด)
      - ประเมินระดับความเสี่ยงทางอารมณ์เป็น 4 สี:
        "GREEN" (ปกติ/สดใส), "YELLOW" (เครียดสะสม/เหนื่อยล้า),
        "ORANGE" (เครียดสูง/ต้องการผู้เชี่ยวชาญ), "RED" (ภาวะวิกฤต/เสี่ยงทำร้ายตัวเอง)
      - ตอบกลับเป็น JSON เท่านั้น:
        {"level": "สีที่ประเมิน", "reply": "ข้อความปลอบโยนและคำแนะนำสั้น ๆ"}
    `;

    const userPrompt = `อายุ: ${age} | เพศ: ${gender} | ตัวเลือกที่กด: ${choices.join(", ")} | ข้อความระบาย: "${freeText || "ไม่ได้พิมพ์เพิ่ม"}"`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents: [{ parts: [{ text: userPrompt }] }],
          generationConfig: { responseMimeType: "application/json" }
        })
      }
    );

    const data = await response.json();
    const resultText = data.candidates[0].content.parts[0].text;
    return res.status(200).json(JSON.parse(resultText));
  } catch (error) {
    return res.status(500).json({
      level: "YELLOW",
      reply: "พริมรับรู้ความรู้สึกของเธอนะ ลองพักหายใจลึก ๆ แล้วค่อยก้าวต่อไปทีละนิดนะ"
    });
  }
};