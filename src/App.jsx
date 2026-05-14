import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, RotateCcw, ChevronDown, Check, ArrowLeftRight, X, Share2, Copy, FileText, Cloud, HardDrive, Download, Upload } from 'lucide-react';

// ===== SUBSTITUTE POOLS =====
const SUBSTITUTES = {
  hipthrust_bb: [
    { name: '머신 힙쓰러스트', note: '머신 사용. 폼 안정적, 동일 자극.' },
    { name: '글루트 브릿지 (바벨)', note: '바닥에서 진행. ROM 작아짐 → 무게 +20%' },
    { name: '케이블 풀스루', note: '경량 대체. 폼 학습용으로도 좋음.' },
    { name: '덤벨 힙쓰러스트', note: '덤벨 1개 골반 위. 무게 한정.' }
  ],
  legpress: [
    { name: '머신 핵스쿼트', note: '굴곡 주의. 허리 패드에 골반 밀착.' },
    { name: '고블릿 스쿼트', note: '덤벨 1개. 패턴 학습 + 사두.' },
    { name: '덤벨 런지', note: '좌우 각각. 균형 + 사두.' },
    { name: '불가리안 스플릿 스쿼트', note: '한쪽 다리 집중. 무게 ÷ 2.' }
  ],
  legcurl_lying: [
    { name: '시티드 레그컬', note: '머신 위치만 다름. 동일 햄스트링.' },
    { name: '노르딕컬', note: '자유중량. 매우 강함, 무게 0 시작.' },
    { name: '케이블 레그컬', note: '케이블 풀리 + 발목 어태치.' }
  ],
  legcurl_seated: [
    { name: '라잉 레그컬', note: '머신 위치만 다름.' },
    { name: '노르딕컬', note: '자유중량. 매우 강함.' }
  ],
  goblet: [
    { name: '머신 핵스쿼트', note: '굴곡 주의.' },
    { name: '덤벨 런지', note: '좌우 각각.' },
    { name: '불가리안 스플릿 스쿼트', note: '한쪽 다리 집중.' },
    { name: '레그프레스', note: '머신, 안전.' }
  ],
  hack_lunge: [
    { name: '레그프레스', note: '머신 대체.' },
    { name: '고블릿 스쿼트', note: '자유중량.' },
    { name: '불가리안 스플릿 스쿼트', note: '한쪽 다리.' }
  ],
  machine_ht: [
    { name: '바벨 힙쓰러스트', note: '자유중량으로.' },
    { name: '케이블 글루트 킥백', note: '케이블 풀리 + 발목 어태치.' },
    { name: '백 익스텐션 (45도)', note: '⚠ 허리 위화감 시 즉시 중단. RPE 6 캡.' },
    { name: '케이블 풀스루', note: '경량 대체.' }
  ],
  leg_ext: [
    { name: '시시 스쿼트', note: '있으면. 사두 분리.' },
    { name: '고블릿 스쿼트', note: '사두 자극 자유중량.' },
    { name: '머신 핵스쿼트', note: '굴곡 주의.' }
  ],
  incline_bb: [
    { name: '인클라인 덤벨 프레스', note: '양쪽 합 기준 입력.' },
    { name: '머신 인클라인 프레스', note: '있으면. 폼 안정.' },
    { name: '스미스 인클라인', note: '바 궤도 고정.' },
    { name: '플랫 바벨 벤치', note: '가슴 하부 위주.' }
  ],
  machine_press: [
    { name: '인클라인 덤벨 프레스', note: '양쪽 합.' },
    { name: '플랫 덤벨 프레스', note: '양쪽 합.' },
    { name: '펙덱 / 케이블 플라이', note: '가슴 분리 자극.' },
    { name: '푸시업 (변형)', note: '⚡ 자리 없을 때 마지막.' }
  ],
  lat_pulldown: [
    { name: '랫풀다운 (뉴트럴 그립)', note: '그립만 변경. 광배 동일.' },
    { name: '스트레이트암 풀다운', note: '광배 분리 자극.' },
    { name: '보조 풀업 (어시스트 머신)', note: '자유중량 대체.' },
    { name: '덤벨 풀오버', note: '벤치 + 덤벨 1개. 광배.' }
  ],
  horizontal_row: [
    { name: '머신 로우', note: '비슷한 자극.' },
    { name: '시티드 케이블 로우', note: '케이블, 자세 곧게.' },
    { name: '덤벨 로우 (한 손)', note: '벤치 사용. 한쪽씩.' },
    { name: '인버티드 로우', note: '⚡ 자리 없을 때. 스미스바 활용.' }
  ],
  ohp: [
    { name: '덤벨 OHP (스탠딩)', note: '양쪽 합.' },
    { name: '시티드 덤벨 OHP', note: '벤치 사용. 코어 부담 ↓.' },
    { name: '아놀드 프레스', note: '회전 포함.' },
    { name: '머신 숄더 프레스', note: '폼 안정.' }
  ],
  lateral_db: [
    { name: '케이블 사이드 레터럴', note: '일정한 텐션.' },
    { name: '머신 사이드 레터럴', note: '있으면. 폼 안정.' },
    { name: '업라이트 로우 (가볍게)', note: '⚠ 어깨 충돌 주의.' }
  ],
  lateral_cable: [
    { name: '덤벨 사이드 레터럴', note: '양쪽 합.' },
    { name: '머신 사이드 레터럴', note: '있으면.' }
  ],
  reardelt_machine: [
    { name: '덤벨 리어델트 플라이', note: '인클라인 벤치 + 덤벨.' },
    { name: '페이스풀 (케이블)', note: '로프 어태치. 후면 + 자세.' },
    { name: '케이블 리버스 플라이', note: '한쪽씩.' }
  ],
  facepull: [
    { name: '머신 리어델트 플라이', note: '있으면.' },
    { name: '덤벨 리어델트 플라이', note: '인클라인 벤치.' },
    { name: '밴드 풀어파트', note: '⚡ 자리 없을 때. 가볍게.' }
  ],
  pushdown: [
    { name: '오버헤드 트라이셉 익스텐션', note: '덤벨 1개 또는 케이블.' },
    { name: '스컬크러셔', note: 'EZ바 또는 덤벨. 벤치 필요.' },
    { name: '딥스 (트라이셉)', note: '벤치 또는 평행봉.' },
    { name: '클로즈 그립 푸시업', note: '⚡ 자리 없을 때.' }
  ],
  incline_db_curl: [
    { name: '덤벨 컬 (스탠딩)', note: '양쪽 합.' },
    { name: '케이블 컬 (스트레이트바)', note: '일정한 텐션.' },
    { name: '바벨 컬', note: '바벨로 양손.' },
    { name: '컨센트레이션 컬', note: '한쪽씩 집중.' }
  ],
  hammer_curl: [
    { name: '케이블 해머 (로프)', note: '로프 어태치.' },
    { name: '덤벨 컬 (스탠딩)', note: '양쪽 합. 일반 컬.' },
    { name: '리버스 컬', note: '전완 자극 추가.' }
  ],
  bb_hammer_super: [
    { name: '덤벨컬 + 해머컬 슈퍼셋', note: '덤벨로 연속 10+10.' },
    { name: '케이블컬 + 케이블 해머 슈퍼셋', note: '케이블 스테이션 1개.' },
    { name: 'EZ바컬 + 해머컬', note: 'EZ바 + 덤벨.' }
  ],
  cable_crunch: [
    { name: '디클라인 크런치', note: '디클라인 벤치 + 무게 안고.' },
    { name: '하이 풀리 크런치', note: '다른 케이블 스테이션.' },
    { name: '바이시클 크런치', note: '⚡ 맨몸. 자리 없을 때.' },
    { name: '메디신볼 크런치', note: '볼 안고 진행.' }
  ],
  deadbug: [
    { name: '데드버그 (덤벨/케틀벨)', note: '강도 ↑. 가볍게 시작.' },
    { name: '헐로우 홀드', note: '자세 유지. 30~45초.' },
    { name: '마운틴 클라이머 (느리게)', note: '다이나믹.' }
  ],
  birddog: [
    { name: '데드버그', note: '대체.' },
    { name: '버드독 + 밴드', note: '강도 ↑. 밴드 저항.' }
  ],
  plank: [
    { name: 'RKC 플랭크', note: '온몸 긴장 강화. 시간 ↓.' },
    { name: '사이드 플랭크', note: '좌우.' },
    { name: '플랭크 + 토 탭', note: '다이나믹.' }
  ],
  sideplank: [
    { name: '일반 플랭크', note: '대체.' },
    { name: '카퍼힙스', note: '사이드플랭크 변형. 강도 ↑.' }
  ],
  incline_walk: [
    { name: '사이클 (자전거)', note: '무릎 부담 ↓. 동일 시간.' },
    { name: '일립티컬', note: '전신 + 무릎 부담 ↓.' },
    { name: '로잉 머신', note: '등 + 유산소. 폼 주의.' },
    { name: '평지 빠른걸음', note: '경사 안 되면.' }
  ]
};

const BLOCKS = [
  { id: 1, label: 'B1', name: 'BLOCK 1', phase: 'ACCUMULATION', weeks: [0, 1, 2, 3, 4], rep: '8~12', rpe: '7~8', note: '볼륨 축적 — 폼 학습 + 작업량 누적' },
  { id: 2, label: 'B2', name: 'BLOCK 2', phase: 'INTENSIFICATION', weeks: [5, 6, 7, 8], rep: '5~8', rpe: '8~9', note: '강도화 — 신경계 적응 + 근력 패턴' },
  { id: 3, label: 'B3', name: 'BLOCK 3', phase: 'PEAK', weeks: [9, 10, 11], rep: '3~6', rpe: '8~9', note: '고중량 — 허리 부담 종목은 5렙 이하 금지' },
  { id: 4, label: 'B4', name: 'BLOCK 4', phase: 'DELOAD', weeks: [12], rep: '8~10', rpe: '5~6', note: '디로드 — 무게 -30%, 볼륨 -50%' }
];

const WEEK0_META = {
  phase: 'BASELINE',
  rep: '8~10',
  rpe: '5~6',
  note: '0주차 — 시작 중량 측정 + 폼 학습. RPE 5~6 캡, 절대 무리 금지'
};

const DAYS_W0 = [
  {
    id: 'wed', label: '수', title: '0주차 — 회복일', subtitle: '코어·자세 시작 + 헬스장 둘러보기',
    exercises: [
      { id: 'w0-warmup-wed', name: '워밍업', sets: null, reps: '5분', weight: null, rpe: null, note: '자전거 또는 동적 스트레칭' },
      { id: 'w0-deadbug', name: '데드버그 (폼 학습)', sets: 2, reps: '10', weight: 0, rpe: '5-6', note: '좌우 각각. 허리 바닥 절대 안 떨어지게.', subKey: 'deadbug' },
      { id: 'w0-birddog', name: '버드독 (폼 학습)', sets: 2, reps: '10', weight: 0, rpe: '5-6', note: '좌우 각각. 골반 흔들림 최소.', subKey: 'birddog' },
      { id: 'w0-sideplank', name: '사이드 플랭크 (짧게 시작)', sets: 2, reps: '20초', weight: 0, rpe: '5-6', note: '좌우 각각.', subKey: 'sideplank' },
      { id: 'w0-incdb-curl', name: '인클라인 덤벨 컬', sets: 2, reps: '12', weight: 12, rpe: '6', note: '양쪽 합. 폼 학습. 천천히 내리기.', subKey: 'incline_db_curl' },
      { id: 'w0-hammer', name: '해머 컬', sets: 2, reps: '12', weight: 14, rpe: '6', note: '양쪽 합. 무거우면 12kg부터.', subKey: 'hammer_curl' },
      { id: 'w0-facepull', name: '페이스풀 (측정)', sets: 2, reps: '15', weight: 0, rpe: '6', note: '실측. 무게 기록.', subKey: 'facepull' },
      { id: 'w0-walk', name: '인클라인 빠른걸음', sets: null, reps: '10분', weight: null, rpe: null, note: '경사 8%. 대화 가능 강도.', subKey: 'incline_walk' }
    ]
  },
  {
    id: 'thu', label: '목', title: '0주차 — 하체 탐색', subtitle: '시작 중량 측정',
    exercises: [
      { id: 'w0-warmup-thu', name: '워밍업', sets: null, reps: '10분', weight: null, rpe: null, note: '자전거 5분 + 글루트 브릿지 2×15' },
      { id: 'w0-hipthrust', name: '바벨 힙쓰러스트 (측정)', sets: 3, reps: '8', weight: 60, rpe: '5-6', note: '1세트는 빈 바로. 60kg 무거우면 즉시 줄여라. 폼 영상 촬영.', subKey: 'hipthrust_bb' },
      { id: 'w0-legpress', name: '레그프레스 발 높게 (측정)', sets: 3, reps: '10', weight: 80, rpe: '5-6', note: '60~100kg 사이 측정. RPE 5-6에서 멈춰라.', subKey: 'legpress' },
      { id: 'w0-legcurl', name: '라잉 레그컬 (측정)', sets: 3, reps: '10', weight: 20, rpe: '5-6', note: '20~30kg 측정.', subKey: 'legcurl_lying' },
      { id: 'w0-goblet', name: '고블릿 스쿼트 (폼 학습)', sets: 2, reps: '10', weight: 16, rpe: '5', note: '깊이보다 자세. 허리 둥글면 즉시 중단.', subKey: 'goblet' },
      { id: 'w0-deadbug2', name: '데드버그', sets: 2, reps: '10', weight: 0, rpe: '6', note: '좌우 각각.', subKey: 'deadbug' },
      { id: 'w0-record-lower', name: '🔖 측정값 기록', sets: null, reps: '필수', weight: null, rpe: null, note: '🔖 앱에서 자동 기록됨. 운동 끝나면 "내보내기" 버튼 사용.' }
    ]
  },
  {
    id: 'fri', label: '금', title: '0주차 — 상체 탐색', subtitle: '시작 중량 측정',
    exercises: [
      { id: 'w0-warmup-fri', name: '워밍업', sets: null, reps: '10분', weight: null, rpe: null, note: '어깨 회전 + 밴드 풀어파트 + 푸시업 5' },
      { id: 'w0-incline', name: '인클라인 바벨 프레스 (측정)', sets: 3, reps: '8', weight: 40, rpe: '5-6', note: '1세트는 빈 바. 40kg 무거우면 30kg부터. 폼 영상 촬영.', subKey: 'incline_bb' },
      { id: 'w0-machpress', name: '머신 체스트 프레스 (측정)', sets: 3, reps: '10', weight: 0, rpe: '5-6', note: '머신 사용법 익히기 + 무게 실측.', subKey: 'machine_press' },
      { id: 'w0-lat', name: '랫풀다운 (측정)', sets: 3, reps: '10', weight: 60, rpe: '5-6', note: '70kg 기록 있지만 보수적으로 60부터.', subKey: 'lat_pulldown' },
      { id: 'w0-row', name: '머신 로우 / 케이블 시티드 로우', sets: 2, reps: '10', weight: 0, rpe: '5-6', note: '체스트 서포티드 없음 → 머신 로우 또는 케이블.', subKey: 'horizontal_row' },
      { id: 'w0-lateral', name: '덤벨 사이드 레터럴', sets: 2, reps: '12', weight: 10, rpe: '6', note: '폼 학습. 12kg 무거우면 10kg.', subKey: 'lateral_db' },
      { id: 'w0-pushdown', name: '트라이셉 푸시다운 (측정)', sets: 2, reps: '12', weight: 25, rpe: '6', note: '폼 + 무게 측정.', subKey: 'pushdown' },
      { id: 'w0-record-upper', name: '🔖 측정값 기록', sets: null, reps: '필수', weight: null, rpe: null, note: '🔖 앱에서 자동 기록됨. 운동 끝나면 "내보내기" 버튼 사용.' }
    ]
  }
];

const DAYS = [
  {
    id: 'mon', label: '월', title: '하체 A', subtitle: '힙·둔근 우세',
    exercises: [
      { id: 'warmup-mon', name: '워밍업', sets: null, reps: '10분', weight: null, rpe: null, note: '자전거 5분 + 글루트 브릿지 2×15, 모노스터 워크' },
      { id: 'hipthrust', name: '바벨 힙쓰러스트', sets: 4, reps: '10', weight: 60, rpe: '6-7', note: '메인. 턱 당기고 갈비 닫기. 풀 락아웃 1초 정지', subKey: 'hipthrust_bb' },
      { id: 'legpress-high', name: '레그프레스 (발 높게)', sets: 3, reps: '12', weight: 80, rpe: '7', note: '둔근 강조. 무릎 90도까지만. 허리 떼지 말기', subKey: 'legpress' },
      { id: 'lying-legcurl', name: '라잉 레그컬', sets: 3, reps: '12', weight: 25, rpe: '7', note: '천천히 내리기 2초', subKey: 'legcurl_lying' },
      { id: 'goblet', name: '고블릿 스쿼트', sets: 3, reps: '10', weight: 20, rpe: '6', note: '사두 패턴 학습. 허리 둥글면 즉시 중단', subKey: 'goblet' },
      { id: 'deadbug-mon', name: '데드버그', sets: 3, reps: '10', weight: 0, rpe: '7', note: '좌우 각각. 허리 바닥 고정', subKey: 'deadbug' },
      { id: 'plank', name: '플랭크', sets: 3, reps: '45초', weight: 0, rpe: '7', note: '어깨-엉덩이-발목 일직선', subKey: 'plank' }
    ]
  },
  {
    id: 'tue', label: '화', title: '상체 A', subtitle: '가슴 우세 + 등 보조',
    exercises: [
      { id: 'warmup-tue', name: '워밍업', sets: null, reps: '5분', weight: null, rpe: null, note: '어깨 회전 운동 + 푸시업 10개' },
      { id: 'incline-bb', name: '인클라인 바벨 프레스', sets: 4, reps: '8', weight: 40, rpe: '7', note: '메인. 각도 30도. 1주차 폼 학습', subKey: 'incline_bb' },
      { id: 'machine-press', name: '머신 체스트 프레스', sets: 3, reps: '10', weight: 0, rpe: '7-8', note: '0주차 실측값 기준', subKey: 'machine_press' },
      { id: 'machine-row', name: '머신 로우', sets: 3, reps: '10', weight: 0, rpe: '7-8', note: '체스트 서포티드 없음. 허리 보호.', subKey: 'horizontal_row' },
      { id: 'lateral-db', name: '덤벨 사이드 레터럴', sets: 3, reps: '12', weight: 12, rpe: '7', note: '양쪽 합. 어깨 들썩 X', subKey: 'lateral_db' },
      { id: 'pushdown', name: '트라이셉 푸시다운', sets: 3, reps: '12', weight: 30, rpe: '7', note: '팔꿈치 고정', subKey: 'pushdown' },
      { id: 'cable-crunch', name: '케이블 크런치', sets: 3, reps: '12', weight: 0, rpe: '7', note: '실측', subKey: 'cable_crunch' }
    ]
  },
  {
    id: 'wed', label: '수', title: '회복일', subtitle: '코어·약점·저강도 유산소',
    exercises: [
      { id: 'warmup-wed', name: '워밍업', sets: null, reps: '5분', weight: null, rpe: null, note: '자전거 또는 동적 스트레칭' },
      { id: 'deadbug-wed', name: '데드버그', sets: 3, reps: '10', weight: 0, rpe: '6-7', note: '의사 처방. 허리 바닥 안 떨어지게', subKey: 'deadbug' },
      { id: 'birddog-wed', name: '버드독', sets: 3, reps: '10', weight: 0, rpe: '6-7', note: '의사 처방. 골반 흔들림 최소', subKey: 'birddog' },
      { id: 'sideplank-wed', name: '사이드 플랭크', sets: 3, reps: '30초', weight: 0, rpe: '7', note: '좌우 각각', subKey: 'sideplank' },
      { id: 'hammer-curl-wed', name: '해머 컬 (먼저)', sets: 3, reps: '12', weight: 16, rpe: '7', note: '양쪽 합. 순서 변경: 해머 먼저.', subKey: 'hammer_curl' },
      { id: 'incline-db-curl', name: '인클라인 덤벨 컬', sets: 3, reps: '12', weight: 14, rpe: '7', note: '양쪽 합. 천천히 내리기 3초.', subKey: 'incline_db_curl' },
      { id: 'facepull-wed', name: '페이스풀', sets: 3, reps: '15', weight: 0, rpe: '7', note: '라운드숄더 자세 보완', subKey: 'facepull' },
      { id: 'reardelt-wed', name: '머신 리어델트 플라이', sets: 3, reps: '15', weight: 0, rpe: '7', note: '후면델트 약점', subKey: 'reardelt_machine' },
      { id: 'incline-walk', name: '인클라인 빠른걸음', sets: null, reps: '15분', weight: null, rpe: null, note: '경사 8~12%. 대화 가능 강도. 15분 캡.', subKey: 'incline_walk' }
    ]
  },
  {
    id: 'thu', label: '목', title: '하체 B', subtitle: '사두·햄 우세',
    exercises: [
      { id: 'warmup-thu', name: '워밍업', sets: null, reps: '10분', weight: null, rpe: null, note: '자전거 + 다리 동적 스트레칭' },
      { id: 'legpress-normal', name: '레그프레스 (발 정상)', sets: 4, reps: '10', weight: 80, rpe: '7-8', note: '메인. 사두 강조', subKey: 'legpress' },
      { id: 'hack-lunge', name: '머신 핵스쿼트', sets: 3, reps: '10', weight: 0, rpe: '7', note: '머신 있음. 굴곡 주의.', subKey: 'hack_lunge' },
      { id: 'seated-legcurl', name: '시티드 레그컬', sets: 3, reps: '12', weight: 0, rpe: '7-8', note: '실측', subKey: 'legcurl_seated' },
      { id: 'leg-extension', name: '레그 익스텐션', sets: 3, reps: '12', weight: 0, rpe: '7-8', note: '실측', subKey: 'leg_ext' },
      { id: 'machine-hipthrust', name: '머신 힙쓰러스트', sets: 3, reps: '12', weight: 0, rpe: '7', note: '머신 있음. 실측.', subKey: 'machine_ht' },
      { id: 'birddog-thu', name: '버드독', sets: 3, reps: '10', weight: 0, rpe: '7', note: '좌우. 골반 안정', subKey: 'birddog' }
    ]
  },
  {
    id: 'fri', label: '금', title: '상체 B', subtitle: '등·어깨·이두 우세',
    exercises: [
      { id: 'warmup-fri', name: '워밍업', sets: null, reps: '5분', weight: null, rpe: null, note: '어깨 회전 + 밴드 풀어파트' },
      { id: 'lat-pulldown', name: '랫풀다운 (와이드)', sets: 4, reps: '10', weight: 70, rpe: '7-8', note: '메인. 가슴까지', subKey: 'lat_pulldown' },
      { id: 'cable-row', name: '시티드 케이블 로우', sets: 3, reps: '10', weight: 0, rpe: '7-8', note: '실측. 어깨 으쓱 X', subKey: 'horizontal_row' },
      { id: 'ohp', name: '바벨 OHP', sets: 3, reps: '8', weight: 20, rpe: '7', note: '빈 바 시작. 코어 고정', subKey: 'ohp' },
      { id: 'cable-lateral', name: '케이블 사이드 레터럴', sets: 3, reps: '12', weight: 0, rpe: '7-8', note: '실측', subKey: 'lateral_cable' },
      { id: 'facepull-fri', name: '페이스풀', sets: 3, reps: '15', weight: 0, rpe: '7', note: '실측', subKey: 'facepull' },
      { id: 'bb-hammer-super', name: '바벨컬 + 해머컬 슈퍼셋', sets: 3, reps: '10+10', weight: 16, rpe: '7-8', note: '연속 10+10. 이두 약점 집중', subKey: 'bb_hammer_super' },
      { id: 'sideplank-fri', name: '사이드 플랭크', sets: 2, reps: '30초', weight: 0, rpe: '7', note: '좌우 각각', subKey: 'sideplank' }
    ]
  }
];

const WEEK_NOTES = {
  0: [
    '⚠ RPE 5~6 캡 — 절대 무리 금지. 무거우면 즉시 줄여라.',
    '⚠ 50분 안에 끝내기. 유산소 10~15분 캡.',
    '⚠ 모든 덤벨 입력은 양쪽 합 (한쪽 7kg × 2개 = 14kg 입력)',
    '단백질 쉐이크 2주분 확보',
    '폼 영상 촬영 (정면+측면) — 목 힙쓰러스트, 금 인클라인 바벨',
    '⚠ 0주차 측정값이 1주차 시작 중량의 기준이다 — 0주차 RPE 5~6 = 1주차 RPE 7~8',
    '토요일 빠른걸음 40분 시간 캘린더에 박기'
  ],
  1: [
    '0주차 측정값으로 월·화·목·금 시작 중량 확정',
    '월요일 힙쓰러스트 + 화요일 인클라인 첫 시도 폼 영상 재촬영',
    '⚠ 1주차 RPE 6~7 캡 — 0주차 대비 1단계만 올린다',
    '단백질 매끼 손바닥 2장 + 쉐이크 2잔 강제 시작',
    '허리 위화감 일지 시작 (한 줄이라도)'
  ],
  2: ['1주차 너무 가벼웠던 종목 +2.5kg', '단백질 매끼 손바닥 2장 + 쉐이크 2잔 유지', '허리 위화감 일지 계속', '수면 7시간 한 번이라도 시도'],
  3: ['보조 운동 반복수 상한 도달 시 중량 추가 시작', '월·금 폼 영상 재촬영해서 1주차와 비교', '수면 6시간 미만 누적 시 빠른걸음 -1회'],
  4: ['블록 1 종료 — 회복 상태·정체 구간 점검', '체중·체지방 측정 (시작 대비)', '블록 2 진입 전 1일 추가 휴식 고려', '4주간 데이터 시스템 프롬프트 LIFT LOG에 종합'],
  5: ['블록 2 강도화 진입 — 컴파운드 렙 5-8로 전환', 'RDL 도입 검토 (16kg 덤벨로 가볍게 폼 학습부터)', '워밍업 세트 +1 추가 필수'],
  6: ['중량 진행 확인 — 정체 종목 RPE 점검', '단백질 일일 평균 체감 기록', '수면 평균 6.5시간 이상 목표'],
  7: ['수면 부족 누적 시 빠른걸음 격일로 후퇴', '8주차 디로드 사전 점검 (피로 감각)'],
  8: ['블록 2 종료 — 1주차 대비 무게 비교 (모든 컴파운드)', '블록 3 진입 전 컨디션 평가: 피로 / 허리 / 관절 / 수면'],
  9: ['블록 3 고중량 진입 — 컴파운드 3-6렙', '⚠ 허리 부담 종목(RDL / 벤트오버) 5렙 이하 절대 금지', '안전벨 1쌍 마련 (벤치·스쿼트랙)'],
  10: ['⚠ 위화감 신호 1개라도 → 즉시 블록 2 강도로 후퇴', '워밍업 세트 +1 추가'],
  11: ['블록 3 종료 — 12주차 디로드 준비', '컴파운드 실측 무게 기록 (1RM 추정 금지)'],
  12: ['디로드 — 무게 -30%, 볼륨 -50%', '12주 데이터 종합 평가 (체중·체지방·중량 진행)', '다음 12주 사이클 계획 수립']
};

const PRESETS = [
  { label: '1:00', sec: 60 },
  { label: '1:30', sec: 90 },
  { label: '2:00', sec: 120 },
  { label: '3:00', sec: 180 }
];

const RPE_CHIPS = [5, 6, 7, 8, 9];
const STORAGE_KEY = 'state-v1';

// ===== STORAGE — IndexedDB primary, localStorage backup =====
// iOS PWA/Safari periodically evicts localStorage (ITP, 7-day rule, memory pressure).
// IndexedDB is far more stable, especially when paired with navigator.storage.persist().

const IDB_NAME = 'lift-log-db';
const IDB_STORE = 'state';

let dbPromise = null;
const getDB = () => {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') { reject(new Error('IndexedDB not available')); return; }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      try { req.result.createObjectStore(IDB_STORE); } catch (e) {}
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error('IDB blocked'));
  });
  // Don't cache rejections — allow retry
  dbPromise.catch(() => { dbPromise = null; });
  return dbPromise;
};

const idbGet = async (key) => {
  const db = await getDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readonly');
    const req = tx.objectStore(IDB_STORE).get(key);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
};

const idbSet = async (key, value) => {
  const db = await getDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(value, key);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error('TX aborted'));
  });
};

// Ask iOS to NOT evict our data automatically
export const requestPersistent = async () => {
  try {
    if (navigator.storage && typeof navigator.storage.persist === 'function') {
      return await navigator.storage.persist();
    }
  } catch (e) {}
  return false;
};

const storageGet = async (key) => {
  // Prefer IndexedDB (stable on iOS PWA)
  try {
    const v = await idbGet(key);
    if (v) return { value: v, source: 'idb' };
  } catch (e) {}
  // Fall back to localStorage (may have older data from previous version)
  try {
    if (typeof localStorage !== 'undefined') {
      const v = localStorage.getItem(key);
      if (v) {
        // Auto-migrate to IDB on first read
        try { await idbSet(key, v); } catch (e) {}
        return { value: v, source: 'idb' };
      }
    }
  } catch (e) {}
  // Last resort: Claude env storage (only relevant inside Claude artifact)
  try {
    if (window.storage && typeof window.storage.get === 'function') {
      const r = await window.storage.get(key, false);
      if (r && r.value) return { value: r.value, source: 'cloud' };
    }
  } catch (e) {}
  return null;
};

const storageSet = async (key, value) => {
  let idbOK = false, localOK = false;
  // Primary: IndexedDB
  try { await idbSet(key, value); idbOK = true; } catch (e) {}
  // Backup: localStorage (belt + suspenders; survives most cases)
  try { if (typeof localStorage !== 'undefined') { localStorage.setItem(key, value); localOK = true; } } catch (e) {}
  if (idbOK) return 'idb';
  if (localOK) return 'local';
  return false;
};

// Sync version for unload events — IDB is async only, so use localStorage here.
// IDB write was already fired by the debounced auto-save 150ms before.
const storageSetSync = (key, value) => {
  try { localStorage && localStorage.setItem(key, value); } catch (e) {}
  // Best-effort IDB fire-and-forget
  try { idbSet(key, value); } catch (e) {}
};

// ===== REST TIMER =====

const RestTimer = () => {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [initial, setInitial] = useState(0);
  const intervalRef = useRef(null);
  const audioCtxRef = useRef(null);

  const ensureAudio = () => {
    if (!audioCtxRef.current) {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtxRef.current = new Ctx();
      } catch (e) {}
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  const beep = useCallback(() => {
    const ctx = audioCtxRef.current;
    if (ctx) {
      try {
        for (let i = 0; i < 2; i++) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain); gain.connect(ctx.destination);
          osc.frequency.value = 880;
          const t = ctx.currentTime + i * 0.32;
          gain.gain.setValueAtTime(0, t);
          gain.gain.linearRampToValueAtTime(0.3, t + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
          osc.start(t); osc.stop(t + 0.3);
        }
      } catch (e) {}
    }
    try { if (navigator.vibrate) navigator.vibrate([180, 80, 180]); } catch (e) {}
  }, []);

  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setSeconds(s => { if (s <= 1) { beep(); setRunning(false); return 0; } return s - 1; });
    }, 1000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running, beep]);

  const start = (s) => { ensureAudio(); setSeconds(s); setInitial(s); setRunning(true); };
  const toggle = () => { if (seconds === 0) return; ensureAudio(); setRunning(r => !r); };
  const reset = () => { setRunning(false); setSeconds(0); setInitial(0); };

  const mm = Math.floor(seconds / 60).toString().padStart(2, '0');
  const ss = (seconds % 60).toString().padStart(2, '0');
  const progress = initial > 0 ? (1 - seconds / initial) * 100 : 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-neutral-950 border-t-2 border-neutral-800 font-mono">
      <div className="h-0.5 bg-neutral-900">
        <div className="h-full bg-yellow-400 transition-all duration-1000 ease-linear" style={{ width: `${progress}%` }} />
      </div>
      <div className="px-4 py-3 flex items-center gap-3">
        <div className="text-4xl font-bold tabular-nums tracking-tight text-yellow-400 min-w-[5.5rem]">{mm}:{ss}</div>
        <div className="flex gap-2 ml-auto">
          <button onClick={toggle} disabled={seconds === 0} className="w-11 h-11 border-2 border-neutral-700 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center hover:border-yellow-400 active:bg-neutral-900 transition-colors">
            {running ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <button onClick={reset} className="w-11 h-11 border-2 border-neutral-700 flex items-center justify-center hover:border-yellow-400 active:bg-neutral-900 transition-colors">
            <RotateCcw size={16} />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-4 border-t border-neutral-800">
        {PRESETS.map(p => (
          <button key={p.sec} onClick={() => start(p.sec)} className="py-4 text-base font-bold tabular-nums tracking-wider border-r border-neutral-800 last:border-r-0 hover:bg-neutral-900 hover:text-yellow-400 active:bg-neutral-800 transition-colors">{p.label}</button>
        ))}
      </div>
    </div>
  );
};

// ===== EXERCISE ROW =====

const ExerciseRow = ({ index, exercise, weekNum, dayId, completed, weight, sets, reps, substitute, feltRpe, onToggle, onUpdate, onSubstitute, onResetSubstitute, onRpe }) => {
  const [subOpen, setSubOpen] = useState(false);
  const isTimeOnly = exercise.weight === null && exercise.sets === null;
  const stopProp = (e) => e.stopPropagation();
  const subPool = exercise.subKey ? (SUBSTITUTES[exercise.subKey] || []) : [];
  const hasSubs = subPool.length > 0;
  const isSubstituted = !!substitute;
  const showRpeChips = !!exercise.rpe;
  const displayName = isSubstituted ? substitute.name : exercise.name;
  const displayNote = isSubstituted ? substitute.note : exercise.note;

  return (
    <div onClick={() => onToggle(weekNum, dayId, exercise.id)} className={`p-4 cursor-pointer transition-all border-l-2 ${
      completed ? 'bg-neutral-900 border-yellow-400 opacity-50' : isSubstituted ? 'bg-neutral-950 hover:bg-neutral-900 border-cyan-500' : 'bg-neutral-950 hover:bg-neutral-900 border-transparent'
    }`}>
      <div className="flex items-start gap-3">
        <div className={`mt-0.5 w-7 h-7 border-2 flex-shrink-0 flex items-center justify-center transition-colors ${completed ? 'bg-yellow-400 border-yellow-400' : 'border-neutral-700'}`}>
          {completed && <Check size={16} strokeWidth={3} className="text-neutral-950" />}
        </div>

        <div className="flex-1 min-w-0">
          {isSubstituted && (
            <div className="mb-2 flex items-center gap-2 text-[10px] tracking-widest" onClick={stopProp}>
              <ArrowLeftRight size={10} className="text-cyan-400" />
              <span className="text-cyan-400 font-bold">SWAPPED</span>
              <span className="text-neutral-600">←</span>
              <span className="text-neutral-500 truncate">{exercise.name}</span>
              <button onClick={(e) => { e.stopPropagation(); onResetSubstitute(weekNum, dayId, exercise.id); }} className="ml-auto text-neutral-500 hover:text-yellow-400 flex-shrink-0">
                <X size={12} />
              </button>
            </div>
          )}

          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-xs text-neutral-600 font-bold tabular-nums">{String(index).padStart(2, '0')}</span>
            <span className={`font-bold text-base leading-tight tracking-tight flex-1 ${completed ? 'line-through text-neutral-400' : 'text-neutral-100'}`}>{displayName}</span>
            {hasSubs && (
              <button onClick={(e) => { e.stopPropagation(); setSubOpen(o => !o); }} className={`flex-shrink-0 flex items-center gap-1 text-[10px] tracking-widest font-bold px-2 py-1 border-2 transition-colors ${
                subOpen ? 'border-yellow-400 text-yellow-400 bg-neutral-900' : 'border-neutral-800 text-neutral-500 hover:border-neutral-600 hover:text-neutral-300'
              }`}>
                <ArrowLeftRight size={10} />
                대체
              </button>
            )}
          </div>

          {isTimeOnly && <div className="text-lg font-bold text-yellow-400 tabular-nums">{exercise.reps}</div>}

          {!isTimeOnly && (
            <div className="flex flex-wrap items-end gap-x-3 gap-y-2 text-base font-bold tabular-nums" onClick={stopProp}>
              {exercise.weight !== null && (
                <div className="flex flex-col items-center">
                  <input
                    type="number" value={weight}
                    onChange={e => onUpdate(weekNum, dayId, exercise.id, 'weight', e.target.value === '' ? 0 : Number(e.target.value))}
                    onFocus={e => e.target.select()}
                    className="w-16 bg-neutral-900 text-yellow-400 px-2 py-1.5 border border-neutral-800 focus:outline-none focus:border-yellow-400 text-center text-lg"
                    inputMode="decimal" step="2.5"
                  />
                  <span className="text-[9px] text-neutral-600 tracking-widest mt-0.5">KG</span>
                </div>
              )}

              {exercise.sets !== null && (
                <>
                  <div className="flex flex-col items-center">
                    <input
                      type="number" value={sets}
                      onChange={e => onUpdate(weekNum, dayId, exercise.id, 'sets', e.target.value === '' ? 0 : Number(e.target.value))}
                      onFocus={e => e.target.select()}
                      className="w-11 bg-neutral-900 text-neutral-100 px-1 py-1.5 border border-neutral-800 focus:outline-none focus:border-yellow-400 text-center"
                      inputMode="numeric"
                    />
                    <span className="text-[9px] text-neutral-600 tracking-widest mt-0.5">세트</span>
                  </div>
                  <span className="text-neutral-500 pb-5">×</span>
                  <div className="flex flex-col items-center">
                    <input
                      type="text" value={reps}
                      onChange={e => onUpdate(weekNum, dayId, exercise.id, 'reps', e.target.value)}
                      onFocus={e => e.target.select()}
                      className="w-16 bg-neutral-900 text-neutral-100 px-1 py-1.5 border border-neutral-800 focus:outline-none focus:border-yellow-400 text-center"
                      inputMode="text"
                    />
                    <span className="text-[9px] text-neutral-600 tracking-widest mt-0.5">회</span>
                  </div>
                </>
              )}

              {exercise.rpe && (
                <span className="ml-auto text-xs text-neutral-500 tracking-widest font-normal pb-5">
                  목표 <span className="text-neutral-300 font-bold">{exercise.rpe}</span>
                </span>
              )}
            </div>
          )}

          {showRpeChips && (
            <div className="mt-3 flex items-center gap-2" onClick={stopProp}>
              <span className="text-[10px] tracking-widest text-neutral-500 font-bold flex-shrink-0">체감 RPE</span>
              <div className="flex gap-1">
                {RPE_CHIPS.map(n => {
                  const isActive = feltRpe === n;
                  return (
                    <button key={n} onClick={() => onRpe(weekNum, dayId, exercise.id, isActive ? null : n)} className={`w-8 h-8 text-xs font-bold tabular-nums border-2 transition-all ${
                      isActive ? 'bg-yellow-400 border-yellow-400 text-neutral-950' : 'bg-neutral-950 border-neutral-800 text-neutral-500 hover:border-neutral-600 hover:text-neutral-200'
                    }`}>{n}</button>
                  );
                })}
              </div>
            </div>
          )}

          {displayNote && <div className="mt-2 text-xs text-neutral-500 leading-relaxed">{displayNote}</div>}

          {subOpen && hasSubs && (
            <div className="mt-3 border-t border-neutral-800 pt-3 space-y-1.5" onClick={stopProp}>
              <div className="text-[10px] tracking-widest text-neutral-600 font-bold mb-2">자리 없을 때 / 다른 자극 — {subPool.length}개 옵션</div>
              {isSubstituted && (
                <button onClick={() => { onResetSubstitute(weekNum, dayId, exercise.id); setSubOpen(false); }} className="w-full text-left p-2 border border-neutral-800 hover:border-yellow-400 hover:bg-neutral-900 transition-colors group">
                  <div className="flex items-center gap-2 text-xs">
                    <RotateCcw size={12} className="text-neutral-500 group-hover:text-yellow-400" />
                    <span className="font-bold text-neutral-300">원래대로 — {exercise.name}</span>
                  </div>
                </button>
              )}
              {subPool.map((sub, i) => {
                const isActive = isSubstituted && substitute.name === sub.name;
                return (
                  <button key={i} onClick={() => { onSubstitute(weekNum, dayId, exercise.id, sub); setSubOpen(false); }} disabled={isActive} className={`w-full text-left p-2.5 border transition-colors ${
                    isActive ? 'border-cyan-500 bg-neutral-900 cursor-default' : 'border-neutral-800 hover:border-yellow-400 hover:bg-neutral-900'
                  }`}>
                    <div className="flex items-start gap-2">
                      <span className={`text-[10px] tabular-nums font-bold flex-shrink-0 mt-0.5 ${isActive ? 'text-cyan-400' : 'text-neutral-600'}`}>{String(i + 1).padStart(2, '0')}</span>
                      <div className="flex-1 min-w-0">
                        <div className={`text-sm font-bold ${isActive ? 'text-cyan-400' : 'text-neutral-100'}`}>
                          {sub.name}
                          {isActive && <span className="ml-2 text-[10px] tracking-widest">● 적용 중</span>}
                        </div>
                        <div className="text-[11px] text-neutral-500 leading-snug mt-0.5">{sub.note}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ===== EXPORT / SESSION MODAL =====

const TextModal = ({ title, text, onClose, copyLabel = '클립보드에 복사' }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    catch (e) { setCopied(false); }
  };
  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={onClose}>
      <div className="bg-neutral-950 border-2 border-neutral-800 w-full max-w-2xl max-h-[85vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-4 py-3 border-b-2 border-neutral-800">
          <div className="flex items-center gap-2">
            <FileText size={14} className="text-yellow-400" />
            <span className="text-sm font-bold tracking-widest">{title}</span>
          </div>
          <button onClick={onClose} className="w-9 h-9 flex items-center justify-center hover:bg-neutral-900 transition-colors"><X size={16} /></button>
        </div>
        <div className="flex-1 overflow-auto p-4">
          <pre className="text-xs text-neutral-200 whitespace-pre-wrap font-mono leading-relaxed select-all break-all">{text}</pre>
        </div>
        <div className="border-t-2 border-neutral-800 p-3">
          <button onClick={copy} className={`w-full py-4 font-bold tracking-widest text-sm flex items-center justify-center gap-2 transition-colors ${copied ? 'bg-yellow-400 text-neutral-950' : 'bg-neutral-100 text-neutral-950 hover:bg-yellow-400'}`}>
            <Copy size={14} />
            {copied ? 'COPIED ✓' : copyLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

// ===== RESTORE MODAL =====

const RestoreModal = ({ onClose, onRestore }) => {
  const [text, setText] = useState('');
  const [err, setErr] = useState('');
  const apply = () => {
    try {
      const parsed = JSON.parse(text.trim());
      if (typeof parsed !== 'object') throw new Error();
      onRestore(text.trim());
      onClose();
    } catch (e) {
      setErr('JSON 형식 아님. 백업 코드 그대로 붙여넣어야 함.');
    }
  };
  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={onClose}>
      <div className="bg-neutral-950 border-2 border-neutral-800 w-full max-w-2xl max-h-[85vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-4 py-3 border-b-2 border-neutral-800">
          <div className="flex items-center gap-2">
            <Upload size={14} className="text-yellow-400" />
            <span className="text-sm font-bold tracking-widest">백업 복원</span>
          </div>
          <button onClick={onClose} className="w-9 h-9 flex items-center justify-center hover:bg-neutral-900 transition-colors"><X size={16} /></button>
        </div>
        <div className="flex-1 overflow-auto p-4">
          <div className="text-xs text-neutral-400 mb-3 leading-relaxed">백업 코드(JSON) 붙여넣기. 현재 모든 데이터 덮어쓴다.</div>
          <textarea
            value={text}
            onChange={e => { setText(e.target.value); setErr(''); }}
            placeholder='{"completed":{...},"overrides":{...},...}'
            className="w-full h-64 bg-neutral-900 text-neutral-100 p-3 border border-neutral-800 focus:outline-none focus:border-yellow-400 text-xs font-mono"
          />
          {err && <div className="text-xs text-red-400 mt-2">{err}</div>}
        </div>
        <div className="border-t-2 border-neutral-800 p-3 grid grid-cols-2 gap-2">
          <button onClick={onClose} className="py-4 border-2 border-neutral-800 text-sm font-bold tracking-widest text-neutral-400 hover:border-neutral-600">취소</button>
          <button onClick={apply} disabled={!text.trim()} className="py-4 bg-yellow-400 disabled:bg-neutral-800 disabled:text-neutral-600 text-neutral-950 text-sm font-bold tracking-widest">복원</button>
        </div>
      </div>
    </div>
  );
};

// ===== SAVE INDICATOR =====

const SaveIndicator = ({ status, source }) => {
  if (status === 'saving') {
    return (
      <span className="flex items-center gap-1.5 text-[10px] tracking-widest font-bold text-yellow-400">
        <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
        SAVING
      </span>
    );
  }
  if (status === 'error') {
    return (
      <span className="flex items-center gap-1.5 text-[10px] tracking-widest font-bold text-red-400">
        <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
        NO STORAGE
      </span>
    );
  }
  if (status === 'saved' && source === 'idb') {
    return (
      <span className="flex items-center gap-1.5 text-[10px] tracking-widest font-bold text-green-400">
        <HardDrive size={11} />
        SAVED
      </span>
    );
  }
  if (status === 'saved' && source === 'cloud') {
    return (
      <span className="flex items-center gap-1.5 text-[10px] tracking-widest font-bold text-green-400">
        <Cloud size={11} />
        CLOUD
      </span>
    );
  }
  if (status === 'saved' && source === 'local') {
    return (
      <span className="flex items-center gap-1.5 text-[10px] tracking-widest font-bold text-yellow-500" title="localStorage only — iOS에서 불안정">
        <HardDrive size={11} />
        LOCAL ⚠
      </span>
    );
  }
  return (
    <span className="flex items-center gap-1.5 text-[10px] tracking-widest font-bold text-neutral-600">
      <span className="w-1.5 h-1.5 rounded-full bg-neutral-600" />
      IDLE
    </span>
  );
};

// ===== EXPORT FORMATTER =====

const formatSession = (weekNum, dayObj, state, getValue) => {
  const keyFor = (w, d, exId) => `${w}-${d}-${exId}`;
  const lines = [];
  lines.push(`[W${weekNum} / ${dayObj.label} — ${dayObj.title}]`);
  lines.push(dayObj.subtitle);
  lines.push('');
  const done = [];
  const undone = [];
  dayObj.exercises.forEach((ex, idx) => {
    const key = keyFor(weekNum, dayObj.id, ex.id);
    const isDone = !!state.completed[key];
    const sub = state.substitutes[key];
    const feltRpe = state.rpe[key];
    const weight = getValue(weekNum, dayObj.id, ex.id, 'weight', ex.weight);
    const sets = getValue(weekNum, dayObj.id, ex.id, 'sets', ex.sets);
    const reps = getValue(weekNum, dayObj.id, ex.id, 'reps', ex.reps);
    const name = sub ? `${ex.name} → ${sub.name}` : ex.name;
    const marker = isDone ? (sub ? '↔' : '✓') : '·';
    const num = String(idx + 1).padStart(2, '0');
    let line = `${marker} ${num}. ${name}`;
    const parts = [];
    if (ex.weight !== null && ex.sets !== null) parts.push(`${weight}kg × ${sets}×${reps}`);
    else if (ex.reps) parts.push(ex.reps);
    if (feltRpe) parts.push(`체감 RPE ${feltRpe}`);
    if (ex.rpe) parts.push(`목표 ${ex.rpe}`);
    if (parts.length > 0) line += `\n     ${parts.join('  |  ')}`;
    if (isDone) done.push(line);
    else undone.push(line);
  });
  if (done.length) { lines.push('--- 완료 ---'); done.forEach(l => lines.push(l)); }
  if (undone.length) { lines.push(''); lines.push('--- 미완료 / 건너뜀 ---'); undone.forEach(l => lines.push(l)); }
  return lines.join('\n');
};

// ===== MAIN APP =====

const App = () => {
  const [block, setBlock] = useState(1);
  const [week, setWeek] = useState(0);
  const [day, setDay] = useState('wed');
  const [state, setState] = useState({ completed: {}, overrides: {}, substitutes: {}, rpe: {} });
  const [loaded, setLoaded] = useState(false);
  const [checklistOpen, setChecklistOpen] = useState(true);
  const [exportText, setExportText] = useState(null);
  const [backupText, setBackupText] = useState(null);
  const [restoreOpen, setRestoreOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState('idle');
  const [saveSource, setSaveSource] = useState(null);
  const saveTimerRef = useRef(null);
  const latestSnapshotRef = useRef(null);
  const savedHashRef = useRef('');

  // Load on mount
  useEffect(() => {
    // Ask iOS to NOT auto-evict our data (silent — no UI feedback needed)
    requestPersistent();
    (async () => {
      const r = await storageGet(STORAGE_KEY);
      if (r && r.value) {
        try {
          const parsed = JSON.parse(r.value);
          setState({
            completed: parsed.completed || {},
            overrides: parsed.overrides || {},
            substitutes: parsed.substitutes || {},
            rpe: parsed.rpe || {}
          });
          if (parsed.block) setBlock(parsed.block);
          if (parsed.week !== undefined && parsed.week !== null) setWeek(parsed.week);
          if (parsed.day) setDay(parsed.day);
          savedHashRef.current = r.value;
          setSaveStatus('saved');
          setSaveSource(r.source);
        } catch (e) {
          setSaveStatus('error');
        }
      } else {
        // First run — try a probe save to detect storage availability
        const result = await storageSet(STORAGE_KEY, JSON.stringify({ completed: {}, overrides: {}, substitutes: {}, rpe: {}, block: 1, week: 0, day: 'wed' }));
        if (result) {
          setSaveStatus('saved');
          setSaveSource(result);
          savedHashRef.current = JSON.stringify({ completed: {}, overrides: {}, substitutes: {}, rpe: {}, block: 1, week: 0, day: 'wed' });
        } else {
          setSaveStatus('error');
        }
      }
      setLoaded(true);
    })();
  }, []);

  const buildSnapshot = useCallback(() => {
    return JSON.stringify({ ...state, block, week, day });
  }, [state, block, week, day]);

  // Auto-save (150ms debounce)
  useEffect(() => {
    if (!loaded) return;
    const snapshot = buildSnapshot();
    latestSnapshotRef.current = snapshot;
    if (snapshot === savedHashRef.current) return;
    setSaveStatus('saving');
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(async () => {
      const toSave = latestSnapshotRef.current;
      const result = await storageSet(STORAGE_KEY, toSave);
      if (result) {
        savedHashRef.current = toSave;
        setSaveStatus('saved');
        setSaveSource(result);
      } else {
        setSaveStatus('error');
      }
    }, 150);
    return () => { if (saveTimerRef.current) clearTimeout(saveTimerRef.current); };
  }, [state, block, week, day, loaded, buildSnapshot]);

  // Force-flush on hide/close
  useEffect(() => {
    if (!loaded) return;
    const flushNow = () => {
      if (!latestSnapshotRef.current) return;
      if (latestSnapshotRef.current === savedHashRef.current) return;
      storageSetSync(STORAGE_KEY, latestSnapshotRef.current);
      savedHashRef.current = latestSnapshotRef.current;
    };
    const onVisibility = () => { if (document.visibilityState === 'hidden') flushNow(); };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', flushNow);
    window.addEventListener('beforeunload', flushNow);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', flushNow);
      window.removeEventListener('beforeunload', flushNow);
    };
  }, [loaded]);

  // Block change → fallback week
  useEffect(() => {
    const blockData = BLOCKS.find(b => b.id === block);
    if (blockData && !blockData.weeks.includes(week)) setWeek(blockData.weeks[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [block]);

  const isWeek0 = week === 0;
  const dayPool = isWeek0 ? DAYS_W0 : DAYS;

  useEffect(() => {
    const availableIds = dayPool.map(d => d.id);
    if (!availableIds.includes(day)) setDay(availableIds[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [week]);

  const keyFor = (w, d, exId) => `${w}-${d}-${exId}`;

  const toggleComplete = useCallback((w, d, exId) => {
    const key = keyFor(w, d, exId);
    setState(s => ({ ...s, completed: { ...s.completed, [key]: !s.completed[key] } }));
  }, []);

  const updateField = useCallback((w, d, exId, field, value) => {
    const key = keyFor(w, d, exId);
    setState(s => ({ ...s, overrides: { ...s.overrides, [key]: { ...(s.overrides[key] || {}), [field]: value } } }));
  }, []);

  const applySubstitute = useCallback((w, d, exId, sub) => {
    const key = keyFor(w, d, exId);
    setState(s => ({ ...s, substitutes: { ...s.substitutes, [key]: sub } }));
  }, []);

  const resetSubstitute = useCallback((w, d, exId) => {
    const key = keyFor(w, d, exId);
    setState(s => { const next = { ...s.substitutes }; delete next[key]; return { ...s, substitutes: next }; });
  }, []);

  const setRpe = useCallback((w, d, exId, val) => {
    const key = keyFor(w, d, exId);
    setState(s => { const next = { ...s.rpe }; if (val === null || val === undefined) delete next[key]; else next[key] = val; return { ...s, rpe: next }; });
  }, []);

  const getValue = (w, d, exId, field, defaultVal) => {
    const key = keyFor(w, d, exId);
    const v = state.overrides[key]?.[field];
    return v !== undefined ? v : defaultVal;
  };

  const currentBlock = BLOCKS.find(b => b.id === block);
  const currentDay = dayPool.find(d => d.id === day) || dayPool[0];
  const checklist = WEEK_NOTES[week] || [];
  const displayMeta = isWeek0 ? WEEK0_META : { phase: currentBlock.phase, rep: currentBlock.rep, rpe: currentBlock.rpe, note: currentBlock.note };

  const dayStats = (() => {
    if (!currentDay) return { done: 0, total: 0 };
    const total = currentDay.exercises.length;
    const done = currentDay.exercises.filter(ex => state.completed[keyFor(week, day, ex.id)]).length;
    return { done, total };
  })();

  const handleExportSession = () => {
    setExportText(`=== LIFT LOG / KIM ===\n${formatSession(week, currentDay, state, getValue)}`);
  };

  const handleExportWeek = () => {
    const sections = dayPool.map(d => formatSession(week, d, state, getValue));
    setExportText(`=== LIFT LOG / KIM ===\nW${week} 전체 (${dayPool.map(d => d.label).join('/')})\n\n${sections.join('\n\n────────────────\n\n')}`);
  };

  const handleBackup = () => {
    setBackupText(buildSnapshot());
  };

  const handleRestore = (text) => {
    try {
      const parsed = JSON.parse(text);
      setState({
        completed: parsed.completed || {},
        overrides: parsed.overrides || {},
        substitutes: parsed.substitutes || {},
        rpe: parsed.rpe || {}
      });
      if (parsed.block) setBlock(parsed.block);
      if (parsed.week !== undefined && parsed.week !== null) setWeek(parsed.week);
      if (parsed.day) setDay(parsed.day);
    } catch (e) {}
  };

  const handleForceSave = async () => {
    setSaveStatus('saving');
    const snap = buildSnapshot();
    const result = await storageSet(STORAGE_KEY, snap);
    if (result) { savedHashRef.current = snap; setSaveStatus('saved'); setSaveSource(result); }
    else setSaveStatus('error');
  };

  if (!loaded) {
    return (
      <div className="min-h-screen bg-neutral-950 text-neutral-100 font-mono flex items-center justify-center">
        <div className="text-sm text-neutral-500 tracking-widest">LOADING...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-mono pb-40">
      <header className="border-b-2 border-neutral-800 px-4 py-3">
        <div className="flex justify-between items-center gap-2">
          <h1 className="text-lg tracking-widest font-bold flex-shrink-0">LIFT LOG</h1>
          <div className="flex items-center gap-2 flex-wrap justify-end">
            <button onClick={handleBackup} className="text-[10px] tracking-widest text-neutral-500 hover:text-yellow-400 font-bold border border-neutral-800 hover:border-yellow-400 px-2 py-1 transition-colors flex items-center gap-1">
              <Download size={10} />
              백업
            </button>
            <button onClick={() => setRestoreOpen(true)} className="text-[10px] tracking-widest text-neutral-500 hover:text-yellow-400 font-bold border border-neutral-800 hover:border-yellow-400 px-2 py-1 transition-colors flex items-center gap-1">
              <Upload size={10} />
              복원
            </button>
            <button onClick={handleForceSave} className="text-[10px] tracking-widest text-neutral-500 hover:text-yellow-400 font-bold border border-neutral-800 hover:border-yellow-400 px-2 py-1 transition-colors">
              SAVE
            </button>
            <SaveIndicator status={saveStatus} source={saveSource} />
          </div>
        </div>
      </header>

      <section className="border-b border-neutral-800">
        <div className="grid grid-cols-4">
          {BLOCKS.map(b => (
            <button key={b.id} onClick={() => setBlock(b.id)} className={`py-4 text-sm tracking-wider border-r border-neutral-800 last:border-r-0 transition-colors ${
              block === b.id ? 'bg-yellow-400 text-neutral-950 font-bold' : 'text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900'
            }`}>{b.label}</button>
          ))}
        </div>
        <div className="px-4 py-2.5 text-xs border-t border-neutral-900">
          <div className="flex justify-between items-baseline">
            <span className={`font-bold tracking-widest ${isWeek0 ? 'text-orange-400' : 'text-yellow-400'}`}>{displayMeta.phase}</span>
            <span className="text-neutral-400 tabular-nums">
              렙 <span className="text-neutral-100 font-bold">{displayMeta.rep}</span>
              <span className="mx-1.5 text-neutral-700">/</span>
              RPE <span className="text-neutral-100 font-bold">{displayMeta.rpe}</span>
            </span>
          </div>
          <div className="mt-1 text-neutral-500 leading-relaxed">{displayMeta.note}</div>
        </div>
      </section>

      <section className="border-b border-neutral-800 overflow-x-auto">
        <div className="flex">
          {currentBlock.weeks.map(w => (
            <button key={w} onClick={() => setWeek(w)} className={`flex-1 min-w-[4rem] px-4 py-3 text-sm border-r border-neutral-800 last:border-r-0 transition-colors ${
              week === w ? (w === 0 ? 'bg-neutral-800 text-orange-400 font-bold' : 'bg-neutral-800 text-yellow-400 font-bold') : 'text-neutral-400 hover:bg-neutral-900'
            }`}>W{w}</button>
          ))}
        </div>
      </section>

      <section className="border-b border-neutral-800">
        <button onClick={() => setChecklistOpen(o => !o)} className="w-full px-4 py-3 flex items-center justify-between text-xs tracking-wider text-neutral-400 hover:bg-neutral-900 transition-colors">
          <span className="font-bold">
            <span className={isWeek0 ? 'text-orange-400' : 'text-yellow-400'}>▸</span>{' '}
            {week}주차 체크리스트 · {checklist.length}
          </span>
          <ChevronDown size={14} className="transition-transform" style={{ transform: checklistOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
        </button>
        {checklistOpen && (
          <div className="px-4 pb-4 space-y-2.5 text-xs text-neutral-300 leading-relaxed border-t border-neutral-900 pt-3">
            {checklist.map((c, i) => (
              <div key={i} className="flex gap-2.5">
                <span className={`font-bold flex-shrink-0 ${isWeek0 ? 'text-orange-400' : 'text-yellow-400'}`}>{String(i + 1).padStart(2, '0')}</span>
                <span>{c}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="border-b-2 border-neutral-800 sticky top-0 z-10 bg-neutral-950">
        <div className="grid" style={{ gridTemplateColumns: `repeat(${dayPool.length}, minmax(0, 1fr))` }}>
          {dayPool.map(d => (
            <button key={d.id} onClick={() => setDay(d.id)} className={`py-4 text-base font-bold border-r border-neutral-800 last:border-r-0 transition-colors ${
              day === d.id ? 'bg-neutral-100 text-neutral-950' : 'text-neutral-500 hover:bg-neutral-900'
            }`}>{d.label}</button>
          ))}
        </div>
      </section>

      <section className="px-4 py-4 border-b border-neutral-900 flex justify-between items-end">
        <div>
          <div className="text-xl font-bold tracking-tight">{currentDay.title}</div>
          <div className="text-xs text-neutral-500 tracking-wider uppercase mt-0.5">{currentDay.subtitle}</div>
        </div>
        <div className="text-xs tracking-wider text-neutral-400 tabular-nums">
          <span className={dayStats.done === dayStats.total ? 'text-yellow-400 font-bold' : 'text-neutral-100 font-bold'}>{String(dayStats.done).padStart(2, '0')}</span>
          <span className="text-neutral-700 mx-1">/</span>
          <span>{String(dayStats.total).padStart(2, '0')}</span>
        </div>
      </section>

      <section className="divide-y divide-neutral-900">
        {currentDay.exercises.map((ex, idx) => {
          const key = keyFor(week, day, ex.id);
          return (
            <ExerciseRow
              key={ex.id}
              index={idx + 1}
              exercise={ex}
              weekNum={week}
              dayId={day}
              completed={!!state.completed[key]}
              weight={getValue(week, day, ex.id, 'weight', ex.weight)}
              sets={getValue(week, day, ex.id, 'sets', ex.sets)}
              reps={getValue(week, day, ex.id, 'reps', ex.reps)}
              substitute={state.substitutes[key]}
              feltRpe={state.rpe[key]}
              onToggle={toggleComplete}
              onUpdate={updateField}
              onSubstitute={applySubstitute}
              onResetSubstitute={resetSubstitute}
              onRpe={setRpe}
            />
          );
        })}
      </section>

      <section className="px-4 py-5 border-t-2 border-neutral-800">
        <div className="text-[10px] tracking-widest text-neutral-500 font-bold mb-3 text-center">세션 끝 → 클립보드 복사 → Claude 채팅창에 붙여넣기</div>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={handleExportSession} className="py-4 border-2 border-neutral-800 text-sm font-bold tracking-wider hover:border-yellow-400 hover:bg-neutral-900 transition-colors flex items-center justify-center gap-2">
            <Share2 size={14} />
            이 세션
          </button>
          <button onClick={handleExportWeek} className="py-4 border-2 border-yellow-400 bg-yellow-400 text-neutral-950 text-sm font-bold tracking-wider hover:bg-yellow-300 transition-colors flex items-center justify-center gap-2">
            <FileText size={14} />
            주차 전체
          </button>
        </div>
      </section>

      <section className="px-4 py-6 text-center">
        <div className="text-xs text-neutral-600 tracking-widest">— END OF SESSION —</div>
      </section>

      <RestTimer />

      {exportText !== null && <TextModal title="SESSION EXPORT" text={exportText} onClose={() => setExportText(null)} />}
      {backupText !== null && <TextModal title="백업 코드 (전부 복사해서 안전한 곳에 저장)" text={backupText} onClose={() => setBackupText(null)} copyLabel="백업 코드 복사" />}
      {restoreOpen && <RestoreModal onClose={() => setRestoreOpen(false)} onRestore={handleRestore} />}
    </div>
  );
};

export default App;
