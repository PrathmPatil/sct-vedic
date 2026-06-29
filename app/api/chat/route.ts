import { NextResponse } from "next/server";

/**
 * AI Agriculture Assistant endpoint.
 *
 * If GEMINI_API_KEY (or OPENAI_API_KEY) is set, this will call the model.
 * Otherwise it falls back to a rule-based vedic-agriculture knowledge engine
 * so the assistant works out of the box for demos.
 */

type ChatMessage = { role: "user" | "assistant"; content: string };

const SYSTEM_PROMPT = `You are SCT Vedic's friendly agriculture assistant for farmers in Maharashtra, India.
Answer in the same language the farmer uses (Marathi or English). Be concise, practical and safe.
Focus on natural / vedic / ayurvedic farming, soil health, crop diseases, dosage and seasonal advice.
Recommend SCT Vedic products where relevant (Soil Charger Pro, Vedic Neem Shield, Flower Booster Gold,
Disease Guard Plus). Always advise contacting Ram Sir on WhatsApp for serious problems.`;

const knowledge: { match: RegExp; answer: string }[] = [
  {
    match: /(yellow|पिवळ|पिवळी|पिवळ्या)/i,
    answer:
      "पाने पिवळी होण्याची सामान्य कारणे: नत्राची कमतरता, जास्त पाणी किंवा मुळांची समस्या. प्रथम पाण्याचा निचरा तपासा. 'Soil Charger Pro' ५ मिली/लिटर ड्रिपमधून द्या आणि संतुलित अन्नद्रव्य वापरा. समस्या कायम राहिल्यास राम सर यांना WhatsApp वर फोटो पाठवा.",
  },
  {
    match: /(disease|रोग|तेल्या|करपा|blight|fungus|बुरशी)/i,
    answer:
      "रोग नियंत्रणासाठी प्रतिबंध सर्वात महत्त्वाचा आहे. बागेची स्वच्छता ठेवा, संक्रमित भाग काढा आणि 'Disease Guard Plus' ३ मिली/लिटर प्रतिबंधात्मक फवारणी करा. आर्द्र हवामानात १०-१२ दिवसांच्या अंतराने फवारणी करा.",
  },
  {
    match: /(pest|कीड|थ्रिप्स|अळी|मावा|insect|aphid|thrip)/i,
    answer:
      "कीड नियंत्रणासाठी 'Vedic Neem Shield' ३ मिली/लिटर सकाळी किंवा संध्याकाळी फवारा. हे मधमाश्यांसाठी सुरक्षित आहे आणि रेसिड्यू-फ्री उत्पादन देते. ७-१० दिवसांनी गरजेनुसार पुन्हा फवारणी करा.",
  },
  {
    match: /(dosage|डोस|प्रमाण|किती|how much)/i,
    answer:
      "सर्वसाधारण डोस: Soil Charger Pro ५ मिली/लिटर, Vedic Neem Shield ३ मिली/लिटर, Flower Booster Gold २ मिली/लिटर. अचूक प्रमाणासाठी आमचे Fertilizer/Dosage Calculator वापरा (/tools/fertilizer-calculator).",
  },
  {
    match: /(flower|फुल|फुलगळ|flowering|setting|फळधारणा)/i,
    answer:
      "फुलधारणा सुधारण्यासाठी 'Flower Booster Gold' २ मिली/लिटर फुलोरा सुरू होताना व १५ दिवसांनी पुन्हा फवारा. यामुळे फुलगळ कमी होते आणि फळांचा आकार वाढतो.",
  },
  {
    match: /(soil|माती|जमीन|carbon|सेंद्रिय)/i,
    answer:
      "मातीचे आरोग्य सुधारण्यासाठी सूक्ष्मजीवांना अन्न द्या. 'Soil Charger Pro' नियमित वापरा, सेंद्रिय पदार्थ वाढवा आणि रासायनिक खतांचा वापर हळूहळू कमी करा. एका हंगामात माती मऊ होते व मुळे मजबूत होतात.",
  },
  {
    match: /(water|पाणी|drip|ड्रिप|irrigation|सिंचन)/i,
    answer:
      "पीक अवस्थेनुसार व हवामानानुसार पाणी द्या, सवयीने नको. ड्रिप लाईन स्वच्छ ठेवा ('Drip Care Solution'). योग्य नियोजनाने ४०% पर्यंत पाणी बचत शक्य आहे.",
  },
];

function fallbackAnswer(message: string): string {
  for (const k of knowledge) {
    if (k.match.test(message)) return k.answer;
  }
  return "तुमचा प्रश्न समजला. कृपया पीक, समस्या आणि लक्षणे थोडक्यात सांगा (उदा. 'डाळिंबाची पाने पिवळी होत आहेत'). अधिक नेमक्या मार्गदर्शनासाठी राम सर यांना WhatsApp वर संपर्क करा: 9881798028.";
}

async function geminiAnswer(message: string, history: ChatMessage[], apiKey: string) {
  const contents = [
    { role: "user", parts: [{ text: SYSTEM_PROMPT }] },
    { role: "model", parts: [{ text: "समजले. मी शेतकऱ्यांना मदत करेन." }] },
    ...history.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    })),
    { role: "user", parts: [{ text: message }] },
  ];

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents }),
    }
  );
  if (!res.ok) throw new Error(`Gemini error ${res.status}`);
  const data = await res.json();
  return (
    data?.candidates?.[0]?.content?.parts?.[0]?.text ?? fallbackAnswer(message)
  );
}

export async function POST(req: Request) {
  try {
    const { message, history = [] } = (await req.json()) as {
      message: string;
      history?: ChatMessage[];
    };

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "message required" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    let reply: string;
    if (apiKey) {
      try {
        reply = await geminiAnswer(message, history, apiKey);
      } catch {
        reply = fallbackAnswer(message);
      }
    } else {
      reply = fallbackAnswer(message);
    }

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
}
