/* 글로벌 바이블 — 오프라인 서비스 워커
 *
 * 앱 껍데기(성경 본문이 든 index.html · 아이콘 · manifest)를 처음 한 번 받아 두고,
 * 그다음부터는 기기에 있는 것을 먼저 내주면서 뒤에서 조용히 새 판으로 갈아 둡니다.
 * 비행기 모드·지하철처럼 망이 끊긴 곳에서도 성경이 그대로 열립니다.
 *
 * 판을 새로 낼 때 index.html 내용이 바뀌면 조건부 요청(ETag/Last-Modified)으로
 * 알아서 새것을 받아 두므로, 보통은 이 파일의 CACHE 이름을 그대로 두어도 됩니다.
 * (사진·아이콘처럼 경로가 바뀌는 파일을 갈아 끼울 때, 또는 새 판을 확실히 밀어 넣고
 *  싶을 때만 CACHE 이름을 올리세요.)
 *
 * 31판(색상 창 — 넓은 색면·색코드 직접 입력)에서 v1 → v2 로 올렸고,
 * 32판(뒤로 가기 → '종료하시겠습니까?' 확인 창)에서 v2 → v3 으로 올렸으며,
 * 33판(설치 앱에서도 뜨는 종료 창 · 세 칸 색상 창 · 원본 BDB 내려받기 · 매니페스트 orientation 제거)에서
 * v3 → v4 로 올렸습니다 — 이미 앱을 설치해 둔 기기도 새 껍데기를 확실히 받도록
 * (옛 캐시는 activate 에서 지웁니다).
 *
 * 34판(뒤로 가기 — 손가락 활성화가 살아 있을 때만 이정표를 세워 안드로이드 크롬이 건너뛰지
 * 못하게 · 뒤로 가기에서 앱의 모든 창을 먼저 닫기)에서 v4 → v5 로 올렸습니다.
 *
 * 35판(뒤로 가기 — 이정표 대신 CloseWatcher 로 받아 설치 앱에서도 종료 질문이 뜨게
 * · 번역 칸에 손잡이 [≡] 를 두어 곧바로 끌어 순서 바꾸기)에서 v5 → v6 으로 올렸습니다.
 *
 * 36판(뒤로 가기 — 종료 질문이 저절로 사라지지 않고 화면을 누를 때까지 유지 · 번역 끌기
 * 열 잠금(좌우 36px 경계) · 성경 66권 소개(1장 1절 앞 소개 단추·소개 창·문단 표))에서
 * v6 → v7 로 올렸습니다.
 *
 * 37판(뒤로 가기 — 손가락마다 감시기를 새로 세워 창·탭을 닫은 뒤에도 종료 질문이 뜨게,
 * 창을 여는 손짓에서는 감시기를 세우지 않아 뒤로 가기가 창만 닫게 · 모든 창·듣기 줄·탭이
 * 뒤로 가기에서 닫히고 읽기 화면으로 · 번역 끌기가 같은 열 안에서만 위아래로 움직이게 ·
 * 번역 칸 [이름][맨위][≡] 와 큰 손잡이 · 장 선택 창 1장 앞 '소개' 단추)에서
 * v7 → v8 로 올렸습니다.
 *
 * 38판(뒤로 가기 — CloseWatcher 대신 history.pushState + popstate 로 바꿔 설치 앱에서도
 * 종료 질문이 뜨고 창·탭을 닫은 뒤에도 앱이 꺼지지 않게 · [수정본 저장]이 원본을 불러온
 * 폴더로 저장(폴더 고르기가 있는 브라우저))에서 v8 → v9 로 올렸습니다.
 *
 * 39판(본문 글씨체 다섯 가지 — 프리텐다드·본고딕·리디바탕·고운바탕·마루 부리,
 * 글꼴 fonts/*.woff2 일곱 파일을 앱 안에 넣고 설정에서 고르기)에서 v9 → v10 으로 올렸습니다
 * — 글꼴까지 PRECACHE 에 넣어 망이 끊긴 곳에서도 다섯 글씨체가 그대로 서고,
 * 이미 앱을 설치해 둔 기기도 새 껍데기·글꼴을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 *
 * 40판(본문 글씨체 여섯 가지 — 39판 다섯 + 학교안심 바른돋움(윤고딕 계열 무료),
 * 글씨 굵기 세 단계, 설정의 목소리 고르기)에서 v10 → v11 로 올렸습니다
 * — 글꼴 두 파일(Bareundotum R·B)을 PRECACHE 에 더했고, 이미 앱을 설치해 둔 기기도
 * 새 껍데기·글꼴을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 *
 * 40판 다시 올림(글꼴이 fonts/ 폴더가 아니라 저장소 맨 위에 올라간 경우)에서
 * v11 → v12 로 올렸습니다 — 저장소에 fonts/ 폴더가 없어 fonts/*.woff2 가 모두 404 였고,
 * v11 은 글꼴을 하나도 받아 두지 못했습니다(설치 앱에서 글씨체를 골라도 본고딕으로 보임).
 * 이제 글꼴은 맨 위(./이름.woff2)와 fonts/ 폴더(./fonts/이름.woff2) 어느 쪽에 있어도
 * 실제로 있는 쪽에서 한 벌만 받아 두고, 화면이 반대쪽 주소로 찾아와도 그 한 벌을 내줍니다.
 * 그래서 index.html 의 @font-face 가 './fonts/…' 를 먼저 찾다 404 로 떨어지지 않고,
 * 망이 끊긴 곳에서도 여섯 글씨체·세 굵기가 그대로 섭니다.
 *
 * 41판(본문 여백·메모리 단추·메모리 이동 착지·설정 압축·읽기표 [이동] 색·글씨체 맨 위·
 * 고른 절 테두리·복사 단추 색·듣기 판 가림·장반복·화면 꺼짐 방지)에서 v12 → v13 으로
 * 올렸습니다 — 껍데기(index.html)가 크게 바뀌었으니 이미 설치해 둔 기기도 새 판을
 * 확실히 받도록(옛 캐시는 activate 에서 지웁니다). 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 42판(성경 폴더 연결에서 .bdb 와 .lfa 번역본을 함께 읽기 · .lfa ZIP 안의 .lfb 조각을
 * 브라우저 안에서 풀어 같은 저장소에 등록 · 다시 연결해도 중복 없이 이름·수정 유지)에서
 * v13 → v14 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니 이미 설치해 둔 기기도 새 판을
 * 확실히 받도록(옛 캐시는 activate 에서 지웁니다). 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 43판(① 어떤 칸이든 글씨가 많아지면 글씨 크기를 칸에 맞춰 자동으로 줄이기 · ② 읽기표
 * '성경 읽기 범위' 왼쪽 정렬로 두 줄 앞부분 맞춤 · ③ 번역대조 탭의 긴 이름을 단추 안에서 접기)에서
 * v14 → v15 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니 이미 설치해 둔 기기도 새 판을
 * 확실히 받도록(옛 캐시는 activate 에서 지웁니다). 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 44판(① 즐겨찾기 별을 형광빨강으로 · ② 장 끝에서 0.5초 누른 뒤에만 다음/이전 장이 열리게 ·
 * ③ 읽기표 범위를 진행중·이동 사이 가운데로(두 줄은 윗줄 앞자리에) · ④ 고른 독수(1독·2독)를
 * 앱을 껐다 켜도 그대로 · ⑤ 본문을 올려 위 줄이 고정될 때도 위·아래에 얇은 흰 띠)에서
 * v15 → v16 으로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 45판(붙박이 줄의 흰 테두리를 네 변 모두 깔끔하게 — 본문을 올려 줄이 화면 위에 붙으면
 * 위·아래 4px 과 좌우 9px 을 카드와 같은 흰색으로 채워, 줄 둘레가 끊김 없이 이어지고
 * 본문 글씨가 옆으로 비치지 않게. 고정된 동안에만 칠해 카드의 둥근 모서리 밖으로
 * 삐져나오지 않음)에서
 * v16 → v17 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 46판(① 번역대조 줄간격을 본문 줄간격과 같게 · ② 대조 상자의 `번역본1`·`번역본2` 글자를 없애고
 * 번역 이름만 · ③ 즐겨찾기 별을 형광 빨강에서 형광 주황(#FF6D00)으로)에서
 * v17 → v18 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 47판(가로 화면에서도 세로 스크롤·붙박이 줄·모든 창이 세로 화면과 같게 · 장을 넘기는 동안
 * 복제한 줄의 [메모리] 단추가 커 보이던 것 · 짝수절 바탕·글자색 [해제]가 지금 색을 따라가게 ·
 * 색고르기 막대를 손가락으로 누르고 끌기 쉽게)에서 v18 → v19 로 올렸습니다.
 *
 * 48판(복사 창에 [공유] — 복사와 같은 글을 공유 창으로, 없으면 클립보드로 ·
 * 메모리 창 [닫기]를 창 머리 오른쪽 위로 옮기고 다른 창과 같은 녹색 단추로)에서
 * v19 → v20 으로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 49판(복사·공유 글 — 맨 앞 한 줄에 책이름·장과 절 범위(`호세아 1:2-3,5-8,10`,
 * 이어지는 절은 `-`, 떨어진 절은 `,`), 그 아래 고른 절을 절마다 한 줄씩 ·
 * 공유 창에 제목(title)을 넘기지 않아 첫 줄이 두 번 나오지 않게 ·
 * [복사]도 창의 글 그대로)에서 v20 → v21 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 50판(① 터치한 절은 앱을 껐다 켜면 사라짐 — 저장해 둔 선택을 되살리지 않습니다 ·
 * ② 저장된 색상 12칸 → 18칸 · ③ 읽기표 '예외일' 창에서 1~12월을 눌러 고르기)에서
 * v21 → v22 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 51판(① 홈 화면 앱이 새 판을 스스로 확인 — 앱을 열 때와 화면으로 돌아올 때마다
 * sw.js 를 새로 받아 보고(등록은 updateViaCache:'none' 으로 HTTP 캐시 10분을 건너뜀)
 * ② 새 판이 있으면 "새 버전이 있습니다 / 지금 업데이트 하시겠습니까?" 창 — [나중에]·뒤로 가기로
 * 닫으면 이번 세션에서는 다시 묻지 않고, [업데이트]를 누르면 그 자리에서 새 판으로 바뀜
 * ③ 설정 맨 아래 `앱 버전: 51판 (v23)` 과 [업데이트 확인])에서
 * v22 → v23 으로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 52판(본문에 형광펜 밑줄 — 어절을 톡 누르면 그 어절, 옆으로 끌면 지나온 어절까지
 * 두껍고 반투명한 밑줄 · 번역 칸 위 [밑줄] 단추(켜지면 테두리 빨강) · 번역·성경·장 줄 아래
 * 노란 형광펜 색 막대(노랑·연두·분홍·하늘 네 색, 다시 누르면 지움, [초기화]) ·
 * [초기화]는 '지금까지 그은 모든 밑줄을 지울까요?' 확인 창을 거쳐 모두 지움 ·
 * 밑줄은 번역본·절·글자 위치로 저장해 앱을 껐다 켜도 그대로)에서
 * v23 → v24 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 53판(① 형광펜 밑줄이 켜져 있는 동안에는 손으로 장을 넘기지 않음 — 화살표(‹ ›)와
 * 위아래 스크롤·장 이어 올리기만 · 밑줄을 끄면 다시 손으로 넘김
 * ② 성경 읽기를 마치면 잠깐 떠오르는 축하 영상(예수님 엄지척, 5초)과 상자 없는 큰 글씨
 * `잘하였다. 착하고 충성된 종아.` — 읽기표의 완료 단추와 오늘의 진도 막대 [완료]에서,
 * 영상은 index.html 안에 base64 로 들어 있어 따로 받을 파일이 없음
 * ③ 설정의 `본문 편집` 을 좌우로 나눠 오른쪽에 `애니메이션 효과` 켜기/끄기)에서
 * v24 → v25 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 54판(① 형광펜 막대 안의 [자유] — 누르면 테두리가 빨강, 손가락으로 그은 자리가
 * 형광펜 색으로 남음(SVG, 본문과 함께 스크롤 · 번역본·성경·장별로 저장 · 톡 누르면 한 획 지움)
 * · 다시 누르면 꺼지고 어절 밑줄로 돌아옴(그린 그림은 그대로) · [초기화]는 밑줄과 그림을 함께 지움
 * ② 축하 영상 — 가장자리를 흐리는 대신 둥근 틀 안에 불투명하게 두고 사방을 구름 송이가 덮어
 * '구름 사이로 열린 창'처럼, 문구는 23px·굵기 900 큰 글씨를 구름 안개 위에
 * ③ 축하 영상은 천사들이 줄지어 예수님을 둘러싸고 나팔 부는 5초 영상으로 교체)에서
 * v25 → v26 으로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 58판(① 메모리 창 — [저장]이 지금 고른 **번역본 이름까지 함께** 적고(`개역개정 창세기 1장 1절`),
 * [이동]은 저장해 둔 번역본으로 먼저 바꿔 그 책·장·절로 감(옛 저장값은 제목만 — 하위 호환)
 * ② 구절 끝 참고 구절(` / ①출 12:15-20을 볼 것`)을 누를 수 있는 작은 네모 상자로 그리고
 * 누르면 작은 창에서 그 구절만 보여 줌 — 작은 창 위 드롭다운으로 다른 번역본을 잠깐
 * 바꿔 볼 수 있지만 저장하지 않고 다시 열면 늘 현재 본문 번역본으로 시작)에서
 * v29 → v30 으로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 57판(① 축하 영상이 끝날 때 잠깐 다시 나타났다 사라지던 **깜빡임**을 없앰 —
 * 5.4초 애니메이션이 opacity 0 으로 끝나는 그 순간(`animationend`)에 판을 그대로 걷고,
 * 손으로 거둘 때(.is-out)는 keyframes(1→0) 대신 지금 보이는 opacity 에서 0 으로 내려가는
 * transition 이라 어느 시점에도 1 로 되튀지 않음
 * ② 형광펜 색 막대 **[닫기]는 막대만** 닫고 [밑줄] 활성화(빨간 테두리)는 그대로 —
 * 닫은 채로도 글자 밑줄·자유 그리기가 되고 절 터치 선택은 잠기며, [밑줄] 을 누르면
 * (막대가 열려 있든 닫혀 있든) 완전히 꺼짐 · 막대 열림/닫힘도 저장해 앱을 껐다 켜도 그대로)에서
 * v28 → v29 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 56판(① 어절 사이 **빈칸에는 밑줄이 그어지지 않음** — 그은 구간을 글자 덩이마다 쪼개
 * 저장하고, 지난 판이 공백까지 걸쳐 저장한 밑줄도 그릴 때·저장할 때 공백에서 잘라 냄
 * ② 메모리 창의 저장된 곳(`창세기 1장 12절`)을 17px·굵기 800·진한 색으로 크게
 * ③ 형광펜 막대 [초기화] 오른쪽에 [닫기] — 누르면 [밑줄]·[자유]가 꺼지고 막대가 닫히며
 * 그어 둔 밑줄·그림은 그대로 남고 절 터치 선택이 다시 됨
 * ④ 축하 문구를 두 배쯤 크게 — celeb_v5 그림(780×240)으로 바꾸고 무대 가로 100%)에서
 * v27 → v28 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 55판(① 축하 영상 — 둥근 틀·구름 송이 테두리를 없애고, 영상 속 구름 자체가 둥글고
 * 정형화되지 않은 구름 윤곽(CSS mask-image)으로 본문 위에 얹히게. 영상 뒤 구름 그림자,
 * 아래쪽 크림 구름 안개로 글자 밑까지 이어지고, 문구는 둥근 곡선·입체 그림 두 장
 * (`잘하였다!` → `착하고 충성된 종아`)이 차례로. 가운데 한 점에서 퍼지며 시작
 * ② [자유] 그리기에서 한 손가락을 0.3초 길게 누른 뒤 움직이면 그리기 대신 스크롤
 * ③ [밑줄] 이 켜져 있는 동안에는 절 터치 선택(테두리·[복사])이 일어나지 않고,
 * 끄면 밑줄·그림이 있는 절도 톡 눌러 선택됨)에서
 * v26 → v27 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 51판에서 install 이 달라졌습니다 — 이미 앱을 쓰고 있는 기기(활성 워커가 있는 경우)에서는
 * 곧바로 skipWaiting 하지 않고 **waiting** 에 서서 화면이 물어보기를 기다립니다.
 * 화면이 [업데이트]를 누르면 'SKIP_WAITING' 메시지로 그때 활성화됩니다.
 * (처음 설치라 활성 워커가 없으면 기다릴 화면도 없으니 곧바로 활성화합니다.)
 *
 * 59판(① 성경 1장 1절 앞 `소개` 단추 다음에 `인물` 단추 — 66권 인물 205명을 ① 인물 배경
 * ② 이 성경에서의 핵심 역할 ③ 이후 행적·전승으로 보여 주는 창
 * ② 상단 탭 `본문 검색` → `검색`, 그 안을 `성경 본문 검색` 과 `인물 설명 검색` 두 영역으로
 * ③ PC 넓은 화면에서도 번역·성경·장 줄과 형광펜 막대가 위에 붙게
 * ④ PC 에서 `번역대조` 탭이 다른 탭보다 작게 나오던 것)에서
 * v30 → v31 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 60판(① `설정` 탭에 `설정 백업 · 옮기기(폰 ↔ PC)` 카드 — [설정 내보내기]로 앱이 쓰는 모든
 * `globalBible*` localStorage 값을 하나의 JSON 으로 묶어 `성경앱_설정백업_YYYYMMDD.json` 파일로
 * 저장하거나 코드로 복사, [설정 불러오기]로 .json 파일·붙여넣은 코드를 확인 창 뒤 불러와
 * 새로 고침으로 즉시 적용. 이 기기에 없는 추가 번역본(.bdb/.lfa) 선택은 기본 번역으로 안전하게
 * 열고 폴더 연결이 필요하다고 안내
 * ② 장 선택 창의 `소개` 옆 `인물` 단추 → 그 책의 인물 창
 * ③ 인물 창 머리말 아래 이름 검색 칸 — 이 성경 먼저, 다른 성경 인물도 구분해 이름·별칭·설명 검색
 * ④ PC 넓은 화면 성경 선택 창 권 이름 글씨 크게(17px) · 읽기표 날짜와 `진행중` 겹침 수정)에서
 * v31 → v32 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 61판(① `[밑줄]`·`[자유]`가 모두 켜져 있을 때만 오른쪽 옆면 세로 가운데에 반투명 크림/세이지
 * 세로 스크롤 바 — 가운데 트랙을 위아래로 끌면 손가락을 1:1로 따라 즉시 스크롤, ▲/▼ 는
 * 톡 누르면 220px 부드럽게 · 꾹 누르면 일정 거리씩 이어서 이동 · 막대 위 터치는 stopPropagation
 * 으로 자유 그리기 획이 생기지 않음 · 성경 읽기 탭이 아니거나 창이 열려 있으면 숨김
 * ② `설정 불러오기` 때 기기마다 다른 추가 번역본 ID(custom_…)를 번역본 이름으로 자동 매칭 —
 * IndexedDB translations 의 getAll() 로 현재 기기 id↔이름 맵을 읽어 selected·대조(c1·c2·cold)·
 * 메모리 슬롯을 현재 기기의 custom_… ID 로 잇고 이름 캐시를 유지, 정말 같은 이름이 없을 때만
 * 기본 번역(KRV)으로 돌리고 안내 띠
 * ③ 참고 구절 작은 창(#b58RefTranslation)의 번역본 목록도 `번역 선택` 창 순서
 * (globalBibleTranslationOrderV1)대로 정렬)에서
 * v32 → v33 으로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 62판(형광펜 막대 `형광펜` 글씨 제거 · 4색 다음 [얇게]/[굵게] 단추 · 밑줄 굵게 56%/얇게 74% ·
 * 자유 그리기 굵게 11px/얇게 5px · 밑줄·획마다 굵기 저장 · globalBibleHighlightSizeV1 기억)에서
 * v33 → v34 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 63판(`검색` 탭에 오프라인 성경 단어 사전 `성경 단어 검색` 353개 · 검색 탭 빈 여백 제거 ·
 * 인물 205명 설명 보강(이름 뜻·가계·시대 배경·핵심 사건과 의의·이후 행적과 전승))에서
 * v34 → v35 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 64판(장 넘김 동안 고정바를 종이 안에 넣지 않고 늘 그 자리·그 크기로 고정 — 종이는 고정바
 * 바로 아래에서 본문만 넘어감 · 360px 이하 가로 넘김 판 [메모리] 글씨 통일)에서
 * v35 → v36 으로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 65판(메모리 — 맨 위에 놓은 절을 정확히 기억하고 [이동]은 그 절에 바로 착지 · 본문 보다가
 * 껐으면 다시 열 때 보던 절부터 · 장 넘길 때 고정바와 본문이 움직였다 돌아오지 않게
 * 동기 스크롤·실제 여백/폭·붙박이 상태 고정)에서
 * v36 → v37 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 66판(본문 위 노란 진도 박스 두 줄 — 경건의 시간 말씀 + 성경 읽기 · 읽기표 컴팩트 3열·
 * 진행·이동 위아래·토·일 빨간 요일 · 경건의 시간 말씀 파일 읽기표(PDF·JPG·TXT 불러오기))에서
 * v37 → v38 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 67판(노란 진도 박스 고정 · 4번째 탭 묵상 기록 · 경건의 시간 묵상 기록 카드·이전 묵상 보기)에서
 * v38 → v39 로 올렸습니다.
 *
 * 68판(장 넘김 동안 고정바 글씨·크기 고정 — 가로 말림 판의 고정바 복제본 제거·고정바 아래부터만 그림 ·
 * 장을 넘긴 뒤 맨 위(scroll 0)로 돌려 앱 머리·탭·노란 박스·고정바·1절까지 한 화면에 보이게 ·
 * 묵상 기록 공유 글 `경건의 시간`/범위/내용 · 노란 박스 두 번 탭으로 닫기 · 소개·인물 박스 간결)에서
 * v39 → v40 으로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 69판(성경 읽기 본문을 보다 다른 탭에 갔다가 성경 읽기로 돌아오면 보던 자리 그대로 —
 * scrollY 를 책:장 키와 함께 기억·복원(번역대조 포함·명시적 이동 우선·노란 박스 높이 보정) ·
 * 묵상 기록 카드 공유·저장 줄 맨 왼쪽 `[본문 이동]`(오늘 경건의 시간 범위 시작 절로) ·
 * 이전 묵상 상세에서도 `[본문 이동]` · 1절로 가는 [이동]·[본문 이동]은 맨 위 scroll 0(전체 화면))에서
 * v40 → v41 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 70판(장을 넘긴 뒤 맨 위로 돌아갈 때 고정 줄 위의 머리·탭·노란 박스가 한 번에 툭 내려오지 않고
 * rAF ease-out 감속 스크롤로 부드럽게 내려옴 — 먼 곳에서 넘기면 맨 위 근처로 조용히 맞춘 뒤
 * 내려오고, 매 프레임 고정 줄 붙박이·넘김 판 자름선을 같은 프레임에서 맞춤 · 터치·휠·키보드·
 * 다음 장 넘김 시 즉시 취소 · reduced-motion 즉시 이동)에서
 * v41 → v42 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 71판(밑줄 활성 중 손 장 넘김 — 글자 바깥 여백은 바로, 글자 위는 빠른 수평 플릭만 ·
 * [자유]는 좌우 가장자리 여백에서만 · 밑줄을 끄는 동안 손가락이 지나간 글자까지 곧바로
 * 실제 밑줄 모양으로 칠해지는 실시간 미리보기·덧그어 지우기 즉시 · 본문 중간에서 장 넘길 때
 * 가로 스와이프 미리보기를 넘긴 뒤 설 스크롤 자리에 놓고 화살표 넘김 종이도 보이던 위치 그대로
 * 맞춰 '중간 공백' 0프레임 · 경건의 시간 공유 글 구절 다음 빈 줄 제거)에서
 * v42 → v43 으로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 72판(성경읽기표 머리 줄 [업로드]·[해제] — [업로드]는 1독 위·[해제]는 2독 위에 정렬하고
 * 주황 테두리(#E58E2B) 박스로 묶음 · 연도 줄 28px/12px와 연도 글씨 잘림 수정 ·
 * 1년치 읽기표 파일(PDF·사진 JPG/PNG·TXT/CSV) 업로드→해석(두 권에 걸친 범위 36가지·
 * 라(에스라)·더(에스더)·렘애(예레미야애가)·공휴일/수양회 빨간 라벨) · 업로드한 해 1~12월 표 ·
 * 날짜별 독립 완료 토글(globalBibleYearPlanDoneV1) · [이동]은 1절이면 scrollTo(0,0) ·
 * 오늘 막대 아랫줄 `성경 읽기` 연동 · [해제] 확인 창 → 기본 1독 복구 · 설정 백업에 자동 포함)에서
 * v43 → v44 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 73판(1년 읽기표 사진 열 분할 OCR — 표 선 자동 검출·제거 · 열 묶음 잘라 2~3배 확대·이진화 ·
 * 열별 Tesseract OCR(단일 텍스트 블록)·진행 문구 `표 읽는 중... 2/6열` · 결과 병합/오인식 보정 ·
 * 단일 열 사진은 기존 전체 이미지 OCR 로 폴백 · 색상 선택 창 제목 옆 같은 줄·스크롤 없음 ·
 * 검색 등 다른 탭에서 번역대조 누르면 탭 전환 · 장 단추 바둑판 아이콘 제거·절 글씨만 자동 축소)에서
 * v44 → v45 로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 *
 * 74판(경건의 시간 — 노란 박스 `경건의 시간` 줄 [구절 넣기]/[넣기완료](진녹색 #1B6B3F) ·
 * 고른 절을 오늘 묵상 기록의 구절 영역에 넣기(복사·공유 글과 같은 말씀 형식 · 구절만 교체·묵상 글 보존) ·
 * [묵상기록] → 묵상 기록 탭·textarea 포커스·말씀 블록 바로 아랫줄 커서 ·
 * 묵상 기록 카드 [+ 말씀 넣기] → `말씀 선택` 창(체크박스) ·
 * 1년 읽기표 확인·수정 창에 빠진 평일·확인 필요 줄 자동 알림)에서
 * v45 → v46 으로 올렸습니다 — 껍데기(index.html)가 바뀌었으니
 * 이미 설치해 둔 기기도 새 판을 확실히 받도록(옛 캐시는 activate 에서 지웁니다).
 * 글꼴 미리 받기는 v12 그대로입니다.
 */

const CACHE = 'global-bible-pwa-v46';
const CACHE_PREFIX = 'global-bible-';          // 이 앱이 만든 캐시만 골라 지웁니다
const SHELL = './index.html';                  // 오프라인 성경 본문(이 한 파일에 다 들어 있음)

/* ── 글꼴: 저장소 맨 위에 있어도, fonts/ 폴더에 있어도 받아 둡니다 ────────── */
const FONTS = [
  'PretendardVariable.woff2',
  'NotoSansKR-Regular.woff2',
  'RIDIBatang.woff2',
  'GowunBatang-Regular.woff2',
  'GowunBatang-Bold.woff2',
  'MaruBuri-Regular.woff2',
  'MaruBuri-Bold.woff2',
  'Bareundotum-Regular.woff2',                 // 40판 — 학교안심 바른돋움(윤고딕 계열 무료)
  'Bareundotum-Bold.woff2'
];
const FONT_NAMES = new Set(FONTS);
const FONT_PATHS = FONTS.map((name) => ({ folder: './fonts/' + name, root: './' + name }));

const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

/* 글꼴 주소의 짝(맨 위 ↔ fonts/) — 이 앱 폴더 안의 글꼴일 때만 돌려줍니다. */
function fontTwin(url) {
  const name = url.pathname.slice(url.pathname.lastIndexOf('/') + 1);
  if (!FONT_NAMES.has(name)) return null;
  const rootPath = new URL('./' + name, self.location).pathname;
  const folderPath = new URL('./fonts/' + name, self.location).pathname;
  const twinPath = url.pathname === rootPath ? folderPath
                 : url.pathname === folderPath ? rootPath
                 : null;
  if (!twinPath) return null;
  const twin = new URL(url.href);
  twin.pathname = twinPath;
  twin.search = '';
  twin.hash = '';
  return twin.href;
}

/* ── 설치: 앱 껍데기와 글꼴을 미리 받아 둡니다 ─────────────────────────── */
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);

    await Promise.all(PRECACHE.map(async (url) => {
      try {
        await cache.add(new Request(url, { cache: 'reload' }));
      } catch (err) {
        // 파일 하나가 빠져도 설치는 끝까지 갑니다(앱 자체는 뜨도록).
      }
    }));

    // 글꼴은 맨 위(./이름.woff2)를 먼저 보고, 없으면 fonts/ 폴더를 봅니다.
    // 실제로 있는 쪽의 한 벌만 저장하고, 반대쪽 주소로 오는 요청은 fetch 에서 짝지어 내줍니다.
    await Promise.all(FONT_PATHS.map(async (paths) => {
      for (const path of [paths.root, paths.folder]) {
        try {
          const res = await fetch(new Request(path, { cache: 'reload' }));
          if (res.ok && res.type === 'basic') {
            await cache.put(new Request(path), res);
            return;
          }
        } catch (err) {
          // 이 후보는 못 받음 — 다음 자리를 봅니다.
        }
      }
    }));

    /* 51판 — 새 판 알림 창이 물어본 뒤에 바꿉니다.
       · 이미 활성 워커가 있는 기기(설치해 쓰던 앱) — 여기서 skipWaiting 하지 않고
         waiting 에 서서, 화면이 보낸 'SKIP_WAITING' 메시지를 기다립니다.
         (그동안 옛 화면은 그대로 돌아가고, 새 판은 미리 받아 둔 채 기다립니다.)
       · 처음 설치(활성 워커 없음) — 기다릴 화면도 없으니 곧바로 활성화합니다. */
    if (!self.registration.active) await self.skipWaiting();
  })());
});

/* ── 활성화: 옛 캐시를 지우고 곧바로 화면을 맡습니다 ──────────────────── */
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE)
        .map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

/* ── 갱신: 기기에 있는 것과 같은지 조건부로 한 번만 물어봅니다 ─────────── */
async function revalidate(cache, key, request) {
  const cached = await cache.match(key, { ignoreSearch: true });
  const headers = {};
  if (cached) {
    const etag = cached.headers.get('ETag');
    const lastModified = cached.headers.get('Last-Modified');
    if (etag) headers['If-None-Match'] = etag;
    else if (lastModified) headers['If-Modified-Since'] = lastModified;
  }

  let res;
  try {
    res = await fetch(new Request(request, { headers, cache: 'no-store' }));
  } catch (err) {
    return null;                               // 망이 없으면 조용히 기기 것을 씁니다
  }
  if (res.status === 304) return cached || null; // 바뀐 것 없음 — 다시 쓰지 않음
  if (res.ok && res.type === 'basic') {
    try { await cache.put(key, res.clone()); } catch (err) { /* 저장 실패는 무시 */ }
  }
  return res;
}

/* ── 글꼴 한 벌 찾기: 요청한 주소 → 짝이 되는 주소(맨 위 ↔ fonts/) ──────── */
async function findFont(cache, url) {
  const cached = await cache.match(url.href, { ignoreSearch: true });
  if (cached) return { key: url.href, res: cached };

  const twinHref = fontTwin(url);
  if (twinHref) {
    const twin = await cache.match(twinHref, { ignoreSearch: true });
    if (twin) return { key: twinHref, res: twin };
  }
  return null;
}

/* ── 요청 가로채기: 기기 것 먼저, 뒤에서 갱신(stale-while-revalidate) ──── */
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;                       // 저장·전송 요청은 그대로
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;         // 바깥 주소는 손대지 않음
  if (req.headers.has('Range')) return;                    // 미디어 부분 요청은 그대로

  const isNavigation = req.mode === 'navigate';
  const key = isNavigation ? SHELL : req;                  // 화면 이동은 늘 이 한 파일
  const target = isNavigation ? SHELL : req.url;
  const isFont = !isNavigation && /\.woff2$/i.test(url.pathname);

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(key, { ignoreSearch: isNavigation });
    if (cached) {
      event.waitUntil(revalidate(cache, key, target).catch(() => {}));
      return cached;                                       // 오프라인에서도 이 길로
    }

    // 글꼴 — 반대쪽 주소(맨 위 ↔ fonts/)로 받아 둔 한 벌이 있으면 그대로 내줍니다.
    if (isFont) {
      const font = await findFont(cache, url);
      if (font) {
        event.waitUntil(revalidate(cache, font.key, font.key).catch(() => {}));
        return font.res;
      }
    }

    const fresh = revalidate(cache, key, target);
    event.waitUntil(fresh.catch(() => {}));

    const res = await fresh;

    // 글꼴이 이 주소에 없으면(404) 짝이 되는 주소에서 한 번 더 받아 봅니다.
    if (isFont && (!res || !res.ok)) {
      const twinHref = fontTwin(url);
      if (twinHref) {
        try {
          const twin = await fetch(new Request(twinHref, { cache: 'no-store' }));
          if (twin.ok && twin.type === 'basic') {
            try { await cache.put(twinHref, twin.clone()); } catch (err) { /* 저장 실패는 무시 */ }
            return twin;
          }
        } catch (err) { /* 둘 다 없으면 아래로 */ }
      }
    }

    if (res) return res;

    if (isNavigation) {
      const shell = await cache.match(SHELL);
      if (shell) return shell;
      return new Response(
        '<!doctype html><meta charset="utf-8"><title>글로벌 바이블</title>' +
        '<body style="margin:0;display:grid;place-items:center;height:100vh;' +
        'background:#10322B;color:#F7F2E6;font:16px/1.6 system-ui,sans-serif">' +
        '<div style="text-align:center"><p>성경을 아직 기기에 받아 두지 못했습니다.</p>' +
        '<p>망이 되는 곳에서 한 번 열어 주세요.</p></div>',
        { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
      );
    }
    return new Response('', { status: 504, statusText: 'Offline' });
  })());
});

/* ── 판 확인용 (선택) ──────────────────────────────────────────────────── */
/* 51판 — 화면의 [업데이트]가 보내는 'SKIP_WAITING' 으로 기다리던 새 판이 그때 활성화됩니다.
   'VERSION' 은 화면이 '지금 어떤 캐시를 쓰는지' 물을 때 답합니다. */
self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
  if (event.data === 'VERSION' && event.source) {
    event.source.postMessage({ type: 'VERSION', cache: CACHE });
  }
});
