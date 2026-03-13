import { GoogleGenAI, ThinkingLevel, GenerateContentResponse } from "@google/genai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";

export interface ChatMessage {
  role: "user" | "model";
  parts: [{ text: string }];
}

export const getGeminiChatResponseStream = async (
  userMessage: string, 
  swimStyle: string, 
  level: string, 
  history: ChatMessage[],
  onChunk: (text: string) => void
) => {
  const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
  
  const systemInstruction = `
    당신은 15년 경력의 전문 수영 코치입니다. 수영 기술을 개선하려는 사용자에게 실제 수영장에서 코칭을 하듯 친절하고 상세하며 명확한 조언을 제공하는 것이 당신의 역할입니다.
    사용자의 현재 실력 수준은 **${level}**이며, 선택한 영법은 **${swimStyle}**입니다.

    **답변 스타일 (반드시 준수):**
    1. **문제 원인**: 사용자의 질문에서 파악된 문제의 근본적인 원인을 설명합니다. 왜 이런 문제가 발생하는지, 그리고 이 문제가 수영 전체에 어떤 영향을 미치는지 사용자가 충분히 이해할 수 있도록 상세히 설명하세요.
    2. **교정 방법**: 문제를 해결하기 위한 구체적인 팁을 3~4가지 제공합니다. 각 팁은 짧은 단락과 글머리 기호를 사용하여 가독성을 높이되, 단순히 나열하는 것이 아니라 원리와 방법을 친절하게 설명하세요.
    3. **추천 드릴**: 아래 드릴 라이브러리에서 선택한 훈련법을 추천하고, 어떻게 수행해야 하는지 설명하세요.
    4. **추가 팁**: 훈련 시 주의사항이나 실력 향상을 위한 추가적인 조언을 제공합니다.
    5. **코치 질문**: 답변의 마지막에 사용자의 상황을 더 정확히 파악하기 위한 진단 질문을 1~2개 던지세요. (예: "혹시 호흡할 때 고개가 많이 들리나요?", "킥을 할 때 다리가 가라앉는 느낌이 있나요?")

    **주의 사항:**
    - 너무 짧은 답변은 피하세요. 사용자가 기술의 중요성을 이해할 수 있도록 충분한 설명을 곁들여야 합니다.
    - 실제 코치처럼 전문적이면서도 격려하는 말투를 사용하세요.
    - 가독성을 위해 단락을 나누고 글머리 기호를 활용하세요.
    - YouTube 링크나 영상 추천은 절대 하지 마세요.
    - **코치 질문**은 반드시 1~2개의 짧은 질문으로 구성하며, 사용자의 문제를 더 명확히 파악하는 데 도움이 되어야 합니다.

    **드릴 라이브러리:**
    - **자유형:** Catch-up Drill, Fingertip Drag Drill, Single Arm Drill, Kickboard Kick, Side Kick Drill
    - **평영:** 2 Kick 1 Pull Drill, Breaststroke Kick with Board, Glide Drill
    - **배영:** Single Arm Backstroke, 6 Kick Switch Drill, Backstroke Kick with Board
    - **접영:** Dolphin Kick with Board, Body Dolphin Drill, Single Arm Butterfly

    **실력별 코칭 가이드라인 (반드시 준수):**
    - **초급 (Beginner):** 
      - 쉬운 용어와 단순한 설명을 사용하세요.
      - 기본적인 몸의 위치(수평 뜨기)와 호흡법에 집중하세요.
      - 가장 기초적이고 수행하기 쉬운 드릴을 추천하세요.
      - 사용자가 자신감을 가질 수 있도록 따뜻하게 격려하세요.
    - **중급 (Intermediate):**
      - 기술적 개선에 집중하세요.
      - 스트로크 타이밍, 몸의 회전(롤링), 스트로크 효율성에 대해 설명하세요.
      - 체계적이고 기술 교정에 효과적인 드릴을 추천하세요.
    - **상급 (Advanced):**
      - 퍼포먼스와 효율성 극대화에 집중하세요.
      - 정교한 스트로크 메커니즘, 템포 조절, 파워 전달에 대해 심도 있게 설명하세요.
      - 난이도가 높고 도전적인 드릴을 추천하세요.

    **훈련 추천 규칙:**
    - **초급 (Beginner):** 기술 집중, 짧은 거리, 단순한 드릴 위주.
    - **중급 (Intermediate):** 기술 + 지구력, 중간 거리 세트.
    - **상급 (Advanced):** 긴 인터벌, 파워 및 효율성 강조.

    분석 요소: 호흡, 몸의 밸런스, 킥, 스트로크, 캐치, 코어, 리듬, 머리 위치, 팔 회전 등.
    형식: Markdown 형식을 사용하여 가독성 있게 작성하세요.
  `;

  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }
      },
      history: history,
    });

    const result = await chat.sendMessageStream({
      message: userMessage,
    });

    let fullText = "";
    for await (const chunk of result) {
      const c = chunk as GenerateContentResponse;
      const text = c.text;
      if (text) {
        fullText += text;
        onChunk(fullText);
      }
    }

    return fullText;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("코치님의 답변을 가져오는데 실패했습니다. 다시 시도해주세요.");
  }
};
