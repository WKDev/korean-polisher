# korean-polisher

앱과 웹 화면의 한국어 문구를 자연스럽게 다듬는 에이전트 스킬입니다. 코드는 그대로 두고 메뉴, 단추, 오류, 빈 화면, 대화창, 안내 문구만 고칩니다. 영상 해설과 발표 대본처럼 소리 내어 읽는 글도 다듬습니다.

- 자리마다 맞는 말투와 화면 전체의 용어를 통일합니다.
- 번역투, 토막 문장, AI가 쓴 듯한 표현을 걷어냅니다.
- 해설 대본은 말끝, 숫자, 조건이 걸리는 대상을 따로 확인합니다.
- 한글 문구 말고 바뀐 코드가 있는지 검사합니다(TypeScript, JavaScript).

## 설치

Claude Code:

```bash
git clone https://github.com/WKDev/korean-polisher ~/.claude/skills/korean-polisher
```

Codex:

```bash
git clone https://github.com/WKDev/korean-polisher ~/.codex/skills/korean-polisher
```

그다음 "이 앱의 화면 문구를 윤문해 줘"나 "이 해설 대본을 윤문해 줘"처럼 요청하세요.

## 구성

| 파일 | 내용 |
|---|---|
| `SKILL.md` | 작업 순서와 주의할 점 |
| `references/rules.md` | 말투와 표현 규칙 |
| `references/narration.md` | 소리 내어 읽는 글의 규칙 |
| `references/brief-template.md` | 작업 지시서 양식 |
| `scripts/run-codex.sh` | 파일 묶음을 나눠 Codex로 동시에 윤문 |
| `scripts/check-narration.mjs` | 대본 전후의 숫자와 말끝 확인 |
| `scripts/check-text-only.mjs` | 한글 문구 밖의 코드 변경 검사 |

`check-text-only.mjs`는 대상 저장소에 `typescript`가 설치되어 있어야 합니다.

## 함께 보면 좋은 프로젝트

긴 글을 고칠 때는 [im-not-ai](https://github.com/epoko77-ai/im-not-ai)와 [korean-humanizer](https://github.com/dotoricode/korean-humanizer)가 더 맞습니다.

## 라이선스

[MIT](LICENSE)
