export interface Consultation {
  question: string;
  answer: string;
  style: string;
}

export const COMMON_CONSULTATIONS: Consultation[] = [
  {
    question: "자유형 호흡할 때 몸이 가라앉아요.",
    style: "Freestyle",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
호흡할 때 머리를 너무 높게 들어 올리고 있을 가능성이 큽니다. 머리가 들리면 하체가 자연스럽게 가라앉게 됩니다.

### 2. 교정 방법 (Correction tips)
머리를 앞으로 들어 올리는 대신, 몸의 회전(롤링)을 이용해 고개를 옆으로 살짝 돌려보세요. 한쪽 귀가 팔에 붙어 있는 상태를 유지하는 것이 중요합니다.

### 3. 추천 연습 드릴 (Practice drills)
*   **사이드 킥 드릴**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
호흡할 때 발차기가 멈추는 느낌이 드시나요?`
  },
  {
    question: "자유형 할 때 다리가 자꾸 가라앉아요.",
    style: "Freestyle",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
코어에 힘이 풀려 있거나 발차기가 멈출 때 자주 발생하는 현상입니다.

### 2. 교정 방법 (Correction tips)
코어에 힘을 주고 몸을 일직선으로 길게 유지하세요. 수평 상태를 유지하는 것이 핵심입니다.

### 3. 추천 연습 드릴 (Practice drills)
*   **킥판 잡고 발차기**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
스트로크 도중에도 발차기를 멈추지 않고 계속하고 계신가요?`
  },
  {
    question: "팔이 너무 빨리 지쳐요.",
    style: "Freestyle",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
몸의 회전(롤링)을 이용하지 않고 팔의 힘만으로 물을 당기고 있을 가능성이 높습니다.

### 2. 교정 방법 (Correction tips)
어깨를 회전시키며 전신을 사용하는 데 집중하세요. 코어의 힘을 팔로 전달해야 합니다.

### 3. 추천 연습 드릴 (Practice drills)
*   **캐치업 드릴 (Catch-up drill)**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
수영할 때 어깨에 과도한 긴장이 느껴지시나요?`
  },
  {
    question: "평영 타이밍이 이상해요.",
    style: "Breaststroke",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
많은 수영인들이 동작을 너무 서두르거나 글라이딩 단계를 생략하기 때문에 발생합니다.

### 2. 교정 방법 (Correction tips)
리듬을 "팔 젓기 -> 발차기 -> 글라이딩" 순서로 생각하며 여유를 가지세요.

### 3. 추천 연습 드릴 (Practice drills)
*   **평영 글라이딩 드릴**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
발차기 직후에 아주 잠깐이라도 멈춰서 기다려주시나요?`
  },
  {
    question: "배영 할 때 코로 물이 들어와요.",
    style: "Backstroke",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
머리가 너무 앞으로 숙여져 있을 가능성이 큽니다.

### 2. 교정 방법 (Correction tips)
머리를 편안하게 뒤로 젖히고 시선은 바로 위 천장을 향하게 하세요.

### 3. 추천 연습 드릴 (Practice drills)
*   **차렷 자세 배영 발차기**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
물이 들어올 때 엉덩이도 같이 가라앉는 느낌이 드시나요?`
  },
  {
    question: "자유형 발차기가 너무 약한 것 같아요.",
    style: "Freestyle",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
발목이 뻣뻣하거나 무릎을 너무 많이 굽혀서 차는 경우 발차기가 약해집니다.

### 2. 교정 방법 (Correction tips)
골반(허벅지)부터 시작해서 차고, 발목은 힘을 빼고 부드럽게 유지하세요.

### 3. 추천 연습 드릴 (Practice drills)
*   **킥판 잡고 발차기**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
발차기의 힘이 허벅지에서 시작되는 것이 느껴지시나요?`
  },
  {
    question: "평영 할 때 앞으로 잘 안 나가요.",
    style: "Breaststroke",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
발차기의 마무리가 충분히 강하지 않거나 발바닥으로 물을 밀어내지 못하고 있을 수 있습니다.

### 2. 교정 방법 (Correction tips)
발차기 마지막 단계에서 양다리를 빠르고 강하게 모으는 데 집중하세요.

### 3. 추천 연습 드릴 (Practice drills)
*   **평영 발차기 집중 드릴**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
발차기 후에 물을 뒤로 밀어내는 강한 추진력이 느껴지시나요?`
  },
  {
    question: "접영이 너무 힘들고 금방 지쳐요.",
    style: "Butterfly",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
발차기와 팔 돌리기의 타이밍이 맞지 않으면 물의 저항을 이기기 위해 과도한 힘을 쓰게 됩니다.

### 2. 교정 방법 (Correction tips)
힘보다는 부드러운 리듬에 집중하세요. 몸의 웨이브가 끊기지 않아야 합니다.

### 3. 추천 연습 드릴 (Practice drills)
*   **한 팔 접영 드릴**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
한 번의 스트로크에 두 번의 발차기를 정확히 하고 계신가요?`
  },
  {
    question: "자유형 할 때 숨이 너무 차요.",
    style: "Freestyle",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
물속에서 숨을 참았다가 한꺼번에 마시려고 하기 때문일 수 있습니다.

### 2. 교정 방법 (Correction tips)
고개를 돌리기 전, 물속에서 코로 숨을 천천히 계속 내뱉는 연습을 하세요.

### 3. 추천 연습 드릴 (Practice drills)
*   **음-파 호흡 드릴**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
물속에서 끊임없이 숨을 내뱉고 계신가요?`
  },
  {
    question: "자유형 팔 돌리기가 너무 짧은 것 같아요.",
    style: "Freestyle",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
손이 머리와 너무 가까운 곳에 입수되고 있을 가능성이 있습니다.

### 2. 교정 방법 (Correction tips)
팔을 앞으로 멀리 뻗어 충분히 글라이딩한 후에 물을 당기기 시작하세요.

### 3. 추천 연습 드릴 (Practice drills)
*   **캐치업 드릴 (Catch-up drill)**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
매 스트로크마다 앞으로 쭉 뻗어지는 느낌(글라이딩)이 드시나요?`
  },
  {
    question: "수영할 때 엉덩이가 자꾸 떨어져요.",
    style: "Freestyle",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
코어 근육의 긴장이 풀리면 엉덩이와 하체가 아래로 처지게 됩니다.

### 2. 교정 방법 (Correction tips)
복부에 힘을 주고 머리부터 발끝까지 일직선이 된다고 상상하세요.

### 3. 추천 연습 드릴 (Practice drills)
*   **유선형 발차기 (Streamline kick)**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
물속에서 다리가 무겁게 느껴지시나요?`
  },
  {
    question: "자유형 롤링(회전)이 잘 안 돼요.",
    style: "Freestyle",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
몸을 너무 평평하게 유지한 채 팔만 돌리려고 하기 때문입니다.

### 2. 교정 방법 (Correction tips)
어깨와 골반이 함께 회전하도록 몸 전체를 사용하세요.

### 3. 추천 연습 드릴 (Practice drills)
*   **사이드 킥 드릴**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
팔을 돌릴 때 어깨가 수면 위로 충분히 올라오나요?`
  },
  {
    question: "호흡 타이밍이 자꾸 늦는 것 같아요.",
    style: "Freestyle",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
팔 동작이 끝난 후에 호흡을 시작하려고 하면 타이밍이 늦어집니다.

### 2. 교정 방법 (Correction tips)
팔이 리커버리를 시작할 때 동시에 고개를 돌리기 시작하세요.

### 3. 추천 연습 드릴 (Practice drills)
*   **3스트로크 1호흡 드릴**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
숨을 쉴 때 마음이 급해지거나 서두르게 되나요?`
  },
  {
    question: "발차기할 때 물보라가 너무 심하게 나요.",
    style: "Freestyle",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
무릎을 너무 많이 굽혀서 발이 수면 위로 과하게 나오기 때문입니다.

### 2. 교정 방법 (Correction tips)
무릎을 펴고 골반부터 시작하는 작고 빠른 발차기를 하세요.

### 3. 추천 연습 드릴 (Practice drills)
*   **킥판 잡고 발차기**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
발차기할 때 무릎이 수면 밖으로 나오나요?`
  },
  {
    question: "평영 글라이딩이 안 돼요.",
    style: "Breaststroke",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
발차기 후에 바로 다음 팔 동작을 시작하기 때문입니다.

### 2. 교정 방법 (Correction tips)
발차기 후 몸을 쭉 펴고 1~2초간 기다리는 연습을 하세요.

### 3. 추천 연습 드릴 (Practice drills)
*   **평영 글라이딩 드릴**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
발차기 후에 몸이 앞으로 쭉 나가는 정지 동작이 느껴지시나요?`
  },
  {
    question: "수영할 때 어깨가 아파요.",
    style: "Freestyle",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
팔이 몸의 중심선을 넘어가서 입수되고 있을 가능성이 큽니다.

### 2. 교정 방법 (Correction tips)
팔은 항상 어깨너비 연장선상에 입수시키도록 주의하세요.

### 3. 추천 연습 드릴 (Practice drills)
*   **한 팔 자유형**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
물을 당길 때 어깨 통증이 느껴지시나요?`
  },
  {
    question: "자유형 속도가 너무 느려요.",
    style: "Freestyle",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
스트로크의 효율이 낮아 물을 충분히 뒤로 밀어내지 못하고 있을 수 있습니다.

### 2. 교정 방법 (Correction tips)
팔을 빨리 돌리기보다는 한 번의 스트로크를 길고 정확하게 하는 데 집중하세요.

### 3. 추천 연습 드릴 (Practice drills)
*   **캐치업 드릴 (Catch-up drill)**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
25m를 갈 때 보통 몇 번의 스트로크를 하시나요?`
  },
  {
    question: "킥판 연습이 너무 힘들어요.",
    style: "Freestyle",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
몸의 위치가 너무 수직으로 서 있어서 저항을 많이 받고 있을 수 있습니다.

### 2. 교정 방법 (Correction tips)
가슴을 지긋이 누르고 시선은 살짝 앞쪽 바닥을 향하게 하세요.

### 3. 추천 연습 드릴 (Practice drills)
*   **킥판 잡고 발차기**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
발차기할 때 엉덩이가 수면에 가깝게 떠 있는 느낌인가요?`
  },
  {
    question: "수영 리듬을 유지하기 힘들어요.",
    style: "Freestyle",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
불규칙한 호흡이 수영의 전체적인 리듬을 깨뜨리고 있을 가능성이 큽니다.

### 2. 교정 방법 (Correction tips)
3스트로크 1호흡과 같이 일정한 호흡 규칙을 정해 연습하세요.

### 3. 추천 연습 드릴 (Practice drills)
*   **3-3-3 드릴**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
호흡을 하고 난 직후에 리듬이 깨지는 느낌이 드시나요?`
  },
  {
    question: "자유형 할 때 팔이 자꾸 교차돼요.",
    style: "Freestyle",
    answer: `### 1. 문제 원인 분석 (Problem analysis)
입수 지점이 몸의 중앙으로 쏠리기 때문에 발생하는 현상입니다.

### 2. 교정 방법 (Correction tips)
어깨 바로 앞쪽으로 손을 입수시킨다고 생각하며 수영하세요.

### 3. 추천 연습 드릴 (Practice drills)
*   **한 팔 자유형**: 25m x 4회

### 4. 추가 질문 (Follow-up question)
손이 몸의 중심선을 넘어가고 있다는 느낌을 받으시나요?`
  }
];
