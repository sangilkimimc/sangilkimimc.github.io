# Sangil Kim — academic homepage

순수 정적 사이트(HTML + CSS + 작은 JS 하나, 빌드 도구·Jekyll 불필요). GitHub Pages에 그대로 올리면 됩니다.

## 구성
```
index.html            홈 (소개·연구분야·최근 소식)
research/             연구 주제별 설명 + 대표 논문·과제 링크
publications/         논문 — 연도별, [J]/[D]/[C]/[P] 번호, DOI·arXiv 링크, 저서 (검색·유형 필터)
projects/             연구과제(연구책임자)·참여 과제·교육 봉사
students/             지도학생(현재·졸업·박사후연구원)
talks/                초청강연·단기강좌·학회발표·학회 활동
imc/                  산업수학센터 소개, 협력 절차
cv/                   CV 요약 + CV_Sangil_Kim.pdf  (About 역할)
contact/              연락처, 문의 유형별 안내
404.html              없는 주소로 들어왔을 때 보이는 페이지
assets/style.css      스타일 (색·글꼴은 맨 위 :root 변수에서 변경)
assets/site.js        모바일 메뉴, 논문 검색·필터 (없어도 사이트는 동작)
assets/favicon.svg    파비콘 ("SK" 글자, 교체 가능)
assets/photo.jpg      ← 사진을 이 이름으로 넣으면 홈의 "SK" 원이 사진으로 바뀜 (정사각형 권장)
.nojekyll             GitHub Pages의 Jekyll 처리 비활성화
```

## GitHub Pages 배포
배포 주소는 GitHub 아이디와 저장소 이름으로 정해집니다. 아이디를 아직 모르므로 이 사이트에는 주소를 적어 두지 않았습니다.

1. GitHub에서 Public 저장소를 만듭니다.
   - 저장소 이름을 `<아이디>.github.io`로 하면 주소는 `https://<아이디>.github.io/`
   - 다른 이름(예: `homepage`)으로 하면 주소는 `https://<아이디>.github.io/homepage/`
   - 링크가 모두 상대경로라 두 경우 모두 그대로 동작합니다.
2. 이 폴더의 파일 전체(숨김 파일 `.nojekyll` 포함)를 저장소 루트에 올립니다.
   - 웹에서: 저장소 → Add file → Upload files → 폴더 내용을 끌어다 놓기 → Commit.
   - 또는 터미널:
     ```
     cd sangilkim-site
     git init && git add -A && git commit -m "Initial site"
     git branch -M main
     git remote add origin https://github.com/<아이디>/<저장소이름>.git
     git push -u origin main
     ```
3. 저장소 Settings → Pages → Build and deployment: Source = "Deploy from a branch", Branch = `main` / `/ (root)` → Save.
4. 1~2분 뒤 같은 Settings → Pages 화면 위쪽에 "Your site is live at …"로 실제 주소가 표시됩니다.

## 내용 갱신
- **메뉴**: 9개 페이지의 `<nav class="site-nav">` 한 줄이 같습니다. 메뉴 항목을 바꾸면 모든 페이지에서 같이 바꿉니다.
- **연락처**: `contact/index.html` 한 곳에만 있습니다(홈에서는 링크만).
- **최근 소식**: `index.html`의 `<ul class="news">` 맨 앞에 `<li>` 한 줄을 추가합니다.
- **논문**: `publications/index.html`에서 해당 연도 `<ul class="pubs">` 맨 앞에 `<li class="pub" id="J73">…</li>`를 추가합니다. `id`의 첫 글자(J/D/C/P)가 유형 필터에 쓰이고, `publications/#J73` 형태로 다른 페이지에서 링크됩니다. 맨 위 편수 문장도 같이 고칩니다.
- **과제·발표·학생**: 각 페이지의 목록에 같은 형식으로 한 항목씩 추가합니다.
- 논문·과제·발표는 원래 `CV_Sangil_Kim.docx`에서 자동 생성했습니다(생성 스크립트 build.py는 이 폴더에 없음). CV를 고친 뒤 다시 생성하면 이 폴더에서 직접 고친 내용(메뉴, 검색 도구, 문구 수정)이 덮어쓰일 수 있으니 주의하세요.

## 아직 채워야 할 것
파일 안에서 `TODO(입력 필요)`를 검색하면 위치가 나옵니다.
- `assets/photo.jpg` — 프로필 사진 (없으면 "SK" 원이 표시됨)
- `contact/index.html` — Google Scholar, GitHub, 학과 공식 프로필 주소 (확인되면 표에 행 추가)
- `imc/index.html` — 센터의 현재 공식 문의처, 현재 센터장·구성원
- 배포 주소가 정해지면: 각 페이지 `<head>`에 `<link rel="canonical">`과 `og:url`, 그리고 `sitemap.xml`을 추가할 수 있습니다(주소를 몰라 넣지 않았습니다).
