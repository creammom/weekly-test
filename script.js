
const showBtn = document.querySelector(".txt_box.show");
const hideBtn = document.querySelector(".txt_box.hide");

const answer = document.querySelector(".answer_box_bot");
const questionText = document.querySelector("#questionText");
const answerText = document.querySelector("#answerText");

const numbers = document.querySelectorAll(".q_numbox .num");

const prevBtn = document.querySelector(".txt_box.prev");
const nextBtn = document.querySelector(".txt_box.next");


// ===================================
// 1. 78개 문제 데이터
// ===================================



// 1번 문제 실제 질문과 정답

const questionData = [];

questionData[0] = {
    question: "1. 상해(사고)와 질병 등 종합적 구성의 대표 보험은 (A)보험이며, 기왕력(사고/질병)이 있는 사람이 가입할 수 있는 보험은 (B)보험이다.",
    answer: "A: 종합 B: 유병자"
};

questionData[1] = {
    question: "2. 세만기와 갱신형의 차이가 무엇인가요?",
    answer: "세만기: 80, 90, 100세 만기로 해당 나이까지 보장하며 일정기간만 납입함\n갱신형: 만기 없음 및 일정 기간마다 재가입을 통해 재계약을 진행\n평생 납입해야 하고, 연령이 인상함에 따라 위험률 증가로 인한 보험료 상승"
};

questionData[2] = {
    question: "3. 치매보험은 어떠한 기준으로 보장하며 각 등급은 무엇을 의미하나요?",
    answer: "CDR 척도 1~5 단계\nCDR 1(경도 치매): 일상 생활 또는 사회 활동 중 불편함에도 불구하고 정상적으로 활동할 수 있는 경미한 정도의 기억 장애\nCDR 2(중등도 치매): 간단한 집안일이 가능한 정도. 겉으로 보기에는 집 밖에서 활동할 수 있지만, 시간에 대한 인지 능력이 없는 경우이며 보통 질병후유장해 특약의 40%에 해당\nCDR 3 이상(중증 치매): 대소변 분간이 안되며 제대로 기능하지 못해 주변 사람들의 도움이 필요한 경우. 보통 질병후유장해 특약의 60%에 해당"
};

questionData[3] = {
    question: "4. CDR 척도에서 각 등급별 후유장해율은 어떻게 될까요?",
    answer: "CDR 2 : 40%\nCDR 3 : 60%\nCDR 4 : 80%\nCDR 5 : 100%"
};

questionData[4] = {
    question: "5. 보험 가입자가 중도 해지 시 보험료 적립금에서 보험사 운영비 및 해지공제액 등을 제하고 돌려받는 금액을 무엇이라고 하나요?",
    answer: "해지환급금"
};

questionData[5] = {
    question: "6. 표준형, 무해지형, 저해지형 보험이 무슨 의미이며 셋의 차이가 무엇인가요?",
    answer: "표준형: 납입 기간에 해지 시 해지환급금이 있는 보험\n무해지형: 납입 기간에 해지 시 해지환급금이 없는 보험\n저해지형: 납입 기간 중 해지 시 표준형 대비 일정 비율 적은 해지환급금 지급 (납입 완료 후 표준형과 동일한 환급금 지급)"
};

questionData[6] = {
    question: "7. 유병자(기왕력자)가 가입할 수 있는 보험은 무엇인가요?",
    answer: "표준형 보험(인수거절, 할증, 부담보 조건부 인수)\n유병자(간편) 보험(부담보 없이 할증 인수)"
};

questionData[7] = {
    question: "8. 다음 괄호 안에 있는 보험 중 보험료가 저렴한 순으로 나열하세요. \n (종합건강보험, 간편311보험, 간편335보험, 간편315보험, 간편325보험)",
    answer: "종합건강보험 > 간편335보험 > 간편325보험 > 간편315보험 > 간편311보험"
};

questionData[8] = {
    question: "9. 유병자 보험 중 1년마다 치료력이 없는 경우 보험료가 낮아지는 보험 상품이 무엇인가요?",
    answer: "유병자 건강고지 할인형"
};

questionData[9] = {
    question: "10. 납입면제와 납입지원의 차이가 무엇인가요?",
    answer: "납입면제: 약관에서 정한 조건 충족 시 이후 보험료 납입이 전액 면제\n납입지원: 암 수술, 뇌, 심장 관련 질병으로 치료 이후 납부해야 할 보험료를 일부만 지원"
};

questionData[10] = {
    question: "11. 현재 가입 가능한 유사암 진단비 가입금액의 한도는 어떻게 되나요?",
    answer: "암 진단 가입 금액의 20%"
};

questionData[11] = {
    question: "12. 유사암 진단비 내용 4가지를 작성해 주세요.",
    answer: "갑상선암, 기타 피부암, 제자리암, 경계성 종양"
};

questionData[12] = {
    question: "13. 면책기간과 감액기간에 대해서 설명해 주세요.",
    answer: "면책기간: 보장의 책임을 면제하는 기간(가입일로부터 90일, 91일부터 보장 개시)\n감액기간: 가입한 금액을 일정 금액 감액하여 보장하는 기간(성인의 경우 1년 이내 50% 감액)"
};

questionData[13] = {
    question: "14. 완전판매를 위한 3대 기본지키기가 무엇인가요?",
    answer: "청약서 부본/보험약관 전달, 약관 주요내용 설명, 자필서명"
};

questionData[14] = {
    question: "15. 알릴의무와 통지의무에 대해서 설명해 주세요.",
    answer: "알릴의무: 보험 가입 전 기본적인 보험자의 정보 + 가입 전 병력 사항(3개월, 1년, 5년 이내 각기 다름)\n통지의무: 보험 가입 후 계약 유지 중 보험자가 아래의 내용으로 달라진 경우\n (이륜차 운전 여부,직업 및 직무변경,위험한 취미 및 동호회)"
};

questionData[15] = {
    question: "16. 완전판매 모니터링이란 무엇인가요?",
    answer: "자필서명 / 설계사 확인 / 해지환급금 / 갱신형특약 / 청약 철회기간 / 통지의무 / 보험금 청구권 소멸시효 / 수익자지정 / 면책기간 / 다자녀할인"
};

questionData[16] = {
    question: "17. 불완전판매 불이익은 무엇이 있나요?",
    answer: "민사상 불이익 / 계약해지 / 수수료 환수 / 구상권 청구 / 징계"
};

questionData[17] = {
    question: "18. 유병자 보험의 경우 알릴 의무 해당 사항이 있을 경우 할증으로 인수 가능하다. (O / X)",
    answer: "X"
};

questionData[18] = {
    question: "19. 유병자 보험의 경우 알릴 의무 해당 사항이 있을 경우 부담보로 인수 가능하다. (O / X)",
    answer: "X"
};

questionData[19] = {
    question: "20. 표준체 알릴의무 해당 사항이 있을 경우에는 유병자로 가입하는 것이 유리하다. (O / X)",
    answer: "O"
};

questionData[20] = {
    question: "21. 간병인을 사용했을 때 약속된 보험금을 지급받을 수 있는 특약은 무엇인가?",
    answer: "간병인 사용일당"
};

questionData[21] = {
    question: "22. 간병인지원입원일당의 경우 갱신형으로만 운영된다. (O / X)",
    answer: "O"
};

questionData[22] = {
    question: "23. 치매보험 가입 시 생명보험사로 구성하여 가입하면 유리한 점이 무엇인가?",
    answer: "종신 보장을 통해 고령까지 치매 위험을 보장받을 수 있기 때문"
};

questionData[23] = {
    question: "24. 납입면제, 납입지원, 페이백 기능에 대해 간략하게 서술하시오.",
    answer: "납입면제: 약관에서 정한 조건 충족 시 이후 보험료 납입이 전액 면제\n납입지원: 암 수술, 뇌, 심장 관련 질병으로 치료 이후 납부해야 할 보험료를 일부만 지원\n(유사암, 소액암/초기 뇌, 심장 질환 진단 시/특정 질병, 상해로 50% 이상 후유장해 시)\n페이백: 기납입 보험료 환급\n납입면제 사유 발생 시 앞으로 낼 돈을 안내는 것에 더해, 사고 발생 전까지 이미 냈던 보험료까지 환급\n(일반 암 진단(유사암 제외)/중증 뇌, 심장 질환 진단/상해 질병 후유장해 50% or 80% 이상 판정)"
};

questionData[24] = {
    question: "25. 납입면제 기능은 특약을 가입해야만 보장 받을 수 있다. (O / X)",
    answer: "X"
};

questionData[25] = {
    question: "26. 태아보험은 (A) 보험료와, (B) 보험료로 나뉜다.",
    answer: "A 출산 전 / B 출산 후"
};

questionData[26] = {
    question: "27. 현재 실손의료비보험은 건강종합보험 안에 특약을 구성하여 가입 가능하다. (O / X)",
    answer: "X"
};

questionData[27] = {
    question: "28. 현재 판매되는 어린이 보험의 경우 ( )세 ~ ( )세까지 가입 가능하다.",
    answer: "0세 ~ 15세"
};

questionData[28] = {
    question: "29. 현재 판매되는 어린이 보험은 유사암 진단 시 납입이 면제되지 않는다. (O / X)",
    answer: "O"
};

questionData[29] = {
    question: "30. 4세대 실손의료비보험의 경우 모든 비급여 부분이 보장된다. (O / X)",
    answer: "X"
};

questionData[30] = {
    question: "31. 일반실손보험 대비 유병자 실손 보험의 차이 4가지(유병자 실손의 단점)는 무엇인가요?",
    answer: "비급여 3종, 처방조제 미보장 / 자기부담금 30% / 재가입주기 3년"
};

questionData[31] = {
    question: "32. 전환 실손은 무엇인가요?",
    answer: "이전 실손 → 현재 판매 중인 실손\n단체 실손 → 개인 실손"
};

questionData[32] = {
    question: "33. 안전성과 치료효과를 인정받은 최신 수술기법도 수술로 포함이 됩니다. 이는 어디에서 인정받아야 할까요?",
    answer: "신의료기술평가위원회"
};

questionData[33] = {
    question: "34. 4세대 실손의료비보험의 경우 보험료 차등제를 운영 중입니다. 보험료 차등제란 무엇인가요?",
    answer: "비급여 보험금 지급에 따라 다음 해 비급여 특약 보험료에 차등이 생기는 제도"
};

questionData[34] = {
    question: "35. 4세대 실손의료비보험 보험료 할인 조건은 무엇인가요?",
    answer: "비급여 보험금 지급이 없는 경우"
};

questionData[35] = {
    question: "36. 유병자 실손의료비보험의 경우 ( )와/과 ( )를/을 보장하지 않습니다.",
    answer: "비급여 3종 / 처방조제"
};

questionData[36] = {
    question: "37. 유병자 실손의료비보험의 알릴의무와 325 알릴의무와 다른 점은 무엇인가요?",
    answer: "유병자 실손의료비보험의 알릴의무에서 치료항목 추가 / 5년 이내 백혈병 제외"
};

questionData[37] = {
    question: "38. 변액종신은 위험보험료와 사업비는 (A)계정으로 운영되며, \n (B)계정은 적립보험료의 운용실적에 따라 적립금이 변동된다.",
    answer: "(A) 일반계정 / (B) 특별계정"
};

questionData[38] = {
    question: "39. CI 보험이란?",
    answer: "중대한 질병(중대한 암 / 뇌졸중 / 급성심근경색)을 의미\n사망을 보장하는 종신보험으로 사망 이전에 중대한 질병에 진단 시 사망보험금에서 정해진 만큼의 진단비를 선지급하는 구조\n선지급 보험금은 최초 1회 한 지급으로 암, 뇌, 심장 중 가장 먼저 해당하는 질병에 대해 선지급되면 더 이상 지급될 금액이 없기에 각각의 진단비 가입 필요"
};

questionData[39] = {
    question: "40. CI보험에서 정의하는 중대한 질병이 아닌 것은?\n가. 중대한 암 나. 중대한 뇌출혈 다. 중대한 급성심근경색 라. 말기신부전증",
    answer: "라. 말기신부전증"
};

questionData[40] = {
    question: "41. CI보험과 GI보험 각 보험의 대표적인 선지급 조건은 무엇인가요?",
    answer: "중대함 여부"
};

questionData[41] = {
    question: "42. 보험으로 준비할 수 있는 연금 상품 중 다음의 목적에 맞는 상품의 명칭을 각각 작성해주세요.\n1. 세액공제 2. 연금 수령 시 비과세",
    answer: "1. 세액공제: 연금저축\n2. 연금 수령 시 비과세: 연금보험"
};

questionData[42] = {
    question: "43. 연금저축보험은 보험차익(이자소득)에 대하여 비과세 한다. (O / X)",
    answer: "X"
};

questionData[43] = {
    question: "44. 연금저축보험과 연금저축펀드의 차이점이 아닌 것은?\n가. 납입방식(월납/자유납) 나. 원금손실가능성 다. 세제적격상품 라. 세액공제",
    answer: "다. 세제적격상품 라. 세액공제"
};

questionData[44] = {
    question: "45. 연금저축보험의 경우 세액공제 한도는 연간 ( )만원이며, 개인형퇴직연금(IRP) 합산 시 연간 ( )만원이다.",
    answer: "600만원 / 900만원"
};

questionData[45] = {
    question: "46. 실손의료비보험 표준화실손(2세대) 시작은 ( )년 ( )월이며 자기부담금은 ( )%이다.",
    answer: "09년 10월 / 10%"
};

questionData[46] = {
    question: "47. 3세대(착한실손)의 시작 일자와 상품의 구조는 어떻게 되나요?",
    answer: "17년 4월 / 기본 + 특약(비급여 3종)"
};

questionData[47] = {
    question: "48. ( )년 ( )월부터 2세대 실손의 갱신주기와 재가입주기는 ( )년 갱신, ( )년 재가입 주기로 변경되었다.",
    answer: "13년 04월 / 1년 갱신 / 15년 재가입"
};

questionData[48] = {
    question: "49. 실손의료비보험이 단독 판매가 가능해진 시점이 언제인가요?",
    answer: "13년 04월"
};

questionData[49] = {
    question: "50. 정신과 질환 보장이 가능한 실손 판매 시점은 ( )년 ( )월이며 급여와 비급여 모두 보장이 가능한가요?",
    answer: "16년 01월 / 급여만 보장"
};

questionData[50] = {
    question: "51. 보장 만기가 짧은 실손의료비보험(특약)의 경우 실손 전환 시 유의점은 무엇인가요?",
    answer: "실손 자체 연장 가능 여부 및 전환 가능 여부 보험사 문의"
};

questionData[51] = {
    question: "52. 암 분류에서 유사암과 소액암은 무엇을 말하나요?",
    answer: "유사암: 갑상선암, 기타 피부암, 제자리암, 경계성 종양\n소액암: 유방암, 방광암, 자궁암, 전립선암"
};

questionData[52] = {
    question: "53. 실손의료비보험에서 비급여 자기부담금 한도에 대하여 설명하시오.",
    answer: "2세대 실손 시행 → 4세대 비급여에서 사라짐 → 5세대 중증 비급여 500만원 신설"
};

questionData[53] = {
    question: "54. 다음 빈칸에 들어갈 말을 순서대로 작성해주세요.\n종 수술비는 ( )과 ( )에 따라 지급 / N대수술비는 특정 질병을 정해두고 ( )로 보상",
    answer: "수술부위 / 방법 / 해당 코드"
};

questionData[54] = {
    question: "55. 수술에서 보장하지 않는 사항 즉, 수술에서 제외되는 면책사항을 모두 고르시오.\n가. 흡인/천자 나. 신경차단 다. 미용성형 목적의 수술 라. 피임목적의 수술 마. 검사 및 진단을 위한 생검",
    answer: "가, 나, 다, 라, 마"
};

questionData[55] = {
    question: "56. 수술에서 보장하지 않는 사항 즉, 수술에서 제외되는 대표적 면책사항 7가지는?",
    answer: "흡인 / 천자 / 신경차단 / 미용성형 목적의 수술 / 피임 목적의 수술 / 검사 및 진단을 위한 생검 / 기타 수술의 정의에 해당하지 않는 시술"
};

questionData[56] = {
    question: "57. 3대 진단비란 무엇인가요?",
    answer: "암, 뇌, 심장 질환을 보장하는 진단비로 최초 1회만 지급"
};

questionData[57] = {
    question: "58. 다음 중 확대심장질환 진단비 구성 요소가 아닌 것은?\n가. 기타 부정맥(I49) 나. 심부전(I50) 다. 협심증(I20) 라. 발작성 빈맥(I47) 마. 심근병증(I42,43)",
    answer: "다. 협심증(I20)"
};

questionData[58] = {
    question: "59. 수술의 정의에 대해 쓰시오.",
    answer: "의사가 치료를 목적으로 의료기관에서 의료기구를 사용하여 생체에 절단, 절제 등의 조작을 가하는 것\n신의료기술평가위원회로부터 인정받은 최신 수술기법도 포함"
};

questionData[59] = {
    question: "60. 손해보험사의 상해 보장 범위가 올바른 것은?\n가. 급격성, 우연성 나. 급격성 다. 급격성, 우연성, 외래성 라. 우연성, 외래성",
    answer: "다. 급격성, 우연성, 외래성"
};

questionData[60] = {
    question: "61. 생명보험사의 재해는 한국 표준질병사인분류 S00~Y84 그리고 1급 법정 전염병을 재해로 규정합니다. 재해 보장 범위가 올바른 것은?\n가. 우발적인 사고 나. 외래의 사고 다. 급격하고 우발적인 사고 라. 우발적인 외래의 사고",
    answer: "라. 우발적인 외래의 사고"
};

questionData[61] = {
    question: "62. 사망 보장은 생명보험사와 손해보험사 중 어떤 보험사로 준비하는 게 유리하며, 준비 가능한 상품 유형 2가지를 작성해주세요.",
    answer: "생명보험 / 종신보험, 정기보험"
};

questionData[62] = {
    question: "63. CI보험과 GI보험의 주계약이 보장하는 것은 무엇이며, 해당 상품들에 부가된 대표적인 기능은 무엇인지 작성해주세요.",
    answer: "주계약 보장: 사망\nCI보험: 중대한(암, 뇌졸중, 급성심근경색) 질환\nGI보험: 암, 뇌졸중, 급성심근경색으로 진단 시 사망보험금의 일부 선지급"
};

questionData[63] = {
    question: "64. 중대한 뇌졸중은 뇌졸중의 결과로 ( )이 나타나야 하며, 이는 일상생활 기본동작에 제한을 남길 때의 지급률이 ( )% 이상인 장해상태를 말합니다.",
    answer: "후유장해 / 25%"
};

questionData[64] = {
    question: "65. 유니버셜 기능의 3가지 기능은?",
    answer: "추가납입 / 중도인출 / 납입유예"
};

questionData[65] = {
    question: "66. 관혈수술이 무엇인가요?",
    answer: "수술 중 병변 부위를 육안으로 직접 보면서 수술적 조작을 하기 위해 피부에 절개를 가하고 병변 부위를 노출시켜서 수술하는 것"
};

questionData[66] = {
    question: "67. 비관혈수술에 해당되는 3가지 대표적 수술은 무엇인가요?",
    answer: "내시경 / 카테터 / 신의료수술"
};

questionData[67] = {
    question: "68. 후유장해의 경우 ( )개의 신체 기관 및 ( )개의 장기에 대해 보장합니다.",
    answer: "13개 / 21개"
};

questionData[68] = {
    question: "69. 설계 시 질병후유장해는 몇 세 만기로 설정하여 제안하는가? 이유는?",
    answer: "100세 만기\n고령화로 인한 질병 위험이 증가하고, 소득 단절 시 보험료 납부 없이도 보장받을 수 있도록 가입하는 것이 유리"
};

questionData[69] = {
    question: "70. 운전자 보험의 핵심 보장 3가지 담보는?",
    answer: "교통사고 처리지원금(형사 합의금) / 변호사 선임비용(경찰조사 포함) / 벌금(대인, 대물)"
};

questionData[70] = {
    question: "71. 운전자보험에서 12대 중과실 중 면책사항은 무엇인가요?",
    answer: "음주 / 무면허"
};

questionData[71] = {
    question: "72. 교통사고 시 자동차 보험에서 보상하는 책임과 운전자보험에서 보상하는 책임에 대해 작성하세요.",
    answer: "자동차보험: 교통사고의 민사적 책임 처리 / 대물, 대인, 자기차량손해, 신체손해 등 보장\n운전자보험: 자동차보험에서 처리하지 않는 교통사고의 형사적/행정적 책임 처리, 피해자 사망 또는 중상해, 12대 중과실 사고 보장"
};

questionData[72] = {
    question: "73. 2020년 3월 25일부터 이 법이 시행되어 어린이를 사망에 이르게 한 경우 무기 또는 3년 이상의 징역, 상해에 이르게 한 경우 500만원 이상 3천만원 이하의 벌금에 처하게 되어 운전자 보험의 리모델링이 필요합니다. 무슨 법일까요?",
    answer: "민식이법"
};

questionData[73] = {
    question: "74. 가족일상생활배상책임의 피보험자 범위는?",
    answer: "피보험자 본인 / 배우자 / 주민등록상 동거 중인 8촌 내 친척 / 4촌 이내 인척 / 미혼자녀"
};

questionData[74] = {
    question: "75. 일상생활배상책임의 가입한도와 자기부담금(대인, 대물, 누수 각각)은 얼마인가요?",
    answer: "가입한도 1억\n자기부담금: 대인(X) / 대물(20만원) / 누수(50만원)"
};

questionData[75] = {
    question: "76. 일상생활배상책임은 현재 비갱신형으로도 가입 가능하다. (O / X)",
    answer: "X"
};

questionData[76] = {
    question: "77. 일상생활배상책임 담보의 경우 중복 가입이 가능하다. (O / X)",
    answer: "X"
};

questionData[77] = {
    question: "78. 일상생활배상책임의 경우 중복 보상이 불가하며 비례 보상이 원칙입니다. 다만, 배우자 보험의 가족일상생활배상책임과 본인의 보험의 가족일상생활배상책임이 존재할 때의 장점 3가지는 무엇일까요?",
    answer: "한도 증가(1억 → 2억) / 자기부담금 없음 / 목적물을 2개로 설정 가능"
};



 // ===================================
 // 2. 현재 문제 번호
 // ===================================

let currentNumber = 1;

// 문제별 사용자 답변 저장 공간
const userAnswers = {};
const userAnswerInput = document.querySelector(".useranswer");

// 답변 작성 여부에 따라 문제 번호 색상 변경
function updateAnsweredNumbers() {
    numbers.forEach((item) => {
        const number = Number(item.textContent.trim());

        if (userAnswers[number] && userAnswers[number].trim() !== "") {
            item.classList.add("answered");
        } else {
            item.classList.remove("answered");
        }
    });
}

// ===================================
// 3. 문제 변경 공통 함수
// ===================================


function changeQuestion(number) {

    // 문제 범위 확인
    if (number < 1 || number > questionData.length) {
        return;
    }

    // 현재 문제의 입력 내용 저장
    userAnswers[currentNumber] = userAnswerInput.value;

    updateAnsweredNumbers();

    currentNumber = number;

    // 해당 문제 데이터 가져오기
    const data = questionData[currentNumber - 1];

    // 질문과 정답 변경
    questionText.textContent = data.question;
    answerText.textContent = data.answer;

    // 해당 문제에 저장된 입력 내용 복원
    userAnswerInput.value = userAnswers[currentNumber] || "";

    updateAnsweredNumbers();

    // 번호 active 초기화
    numbers.forEach((item) => {
        item.classList.remove("active");
    });

    // 선택한 번호 active 적용
    numbers.forEach((item) => {
        if (Number(item.textContent.trim()) === currentNumber) {
            item.classList.add("active");
        }
    });

    // 정답 숨기기
    answer.classList.remove("active");

    // 버튼 상태 초기화
    hideBtn.classList.remove("active");
    showBtn.classList.add("active");
}



// ===================================
// 4. 문제 번호 클릭 기능
// ===================================

numbers.forEach((num) => {

    num.addEventListener("click", function() {

        const number = Number(this.textContent.trim());

        changeQuestion(number);

    });

});


// ===================================
// 5. 이전 문제 버튼
// ===================================

prevBtn.addEventListener("click", function() {

    changeQuestion(currentNumber - 1);

});


// ===================================
// 6. 다음 문제 버튼
// ===================================

nextBtn.addEventListener("click", function() {

    changeQuestion(currentNumber + 1);

});


// ===================================
// 7. 정답 보기 버튼
// ===================================

showBtn.addEventListener("click", function() {

    answer.classList.add("active");

    showBtn.classList.remove("active");
    hideBtn.classList.add("active");

});


// ===================================
// 8. 정답 숨기기 버튼
// ===================================

hideBtn.addEventListener("click", function() {

    answer.classList.remove("active");

    hideBtn.classList.remove("active");
    showBtn.classList.add("active");

});


// ===================================
// 9. 첫 화면 문제 설정
// ===================================

changeQuestion(1);
