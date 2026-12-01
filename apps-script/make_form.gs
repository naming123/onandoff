/**
 * ON & OFF v2 테스트 응답 폼 만들기 (Google Apps Script)
 *
 * 실행 방법 (3단계)
 *  1. https://script.google.com 에서 [새 프로젝트]를 만들고, 이 파일 내용을 전부 붙여 넣어요.
 *  2. 위쪽 함수 목록에서 makeOnOffV2Form 을 고르고 [실행]을 눌러요. 처음 한 번은 권한 허용을 물어요.
 *  3. [실행 로그]에 나온 `const FORM = {...};` 한 줄을 복사해서
 *     index.html 맨 위의 `const FORM = {url:'', entries:{}};` 줄과 바꿔 넣어요.
 *     (폼 편집 주소와 응답 시트 주소도 로그에 같이 나와요.)
 *
 * 문항은 전부 단답형 텍스트예요. 선택지는 앱이 강제하고, 폼은 받은 글자를 그대로 시트에 쌓아요.
 * 키 순서는 SPEC §5와 같아요.
 */
var KEYS = [
  ['ref', '참여 경로'],
  ['name', '이름 또는 닉네임'],
  ['shift', '근무 형태'],
  ['lostoff', '지난 4주 쉬는 날 중 회복으로 하루를 거의 다 쓴 날'],
  ['reason', '약속을 미루거나 취소한 가장 큰 이유'],
  ['spend', '지난 한 달 잠이나 피로 회복에 돈을 쓴 것'],
  ['amount', '그 금액'],
  ['changes', '지난 4주 근무표가 공지된 뒤 바뀐 횟수'],
  ['useful', '가장 쓸모 있었던 기능'],
  ['lack', '아쉬운 점'],
  ['email', '출시 알림 이메일'],
  ['agree', '응답 활용 동의'],
  ['session', '세션 (자동)'],
  ['shift_set', '앱에서 고른 근무 형태 (자동)'],
  ['steps', '도달 단계 (자동)'],
  ['edits', '근무 변경 횟수 (자동)'],
  ['notify', '알림 신청 (자동)'],
  ['plus', 'Plus 클릭 (자동)'],
  ['share', '공유 링크 복사 (자동)'],
  ['sleeplog', '수면 기록 일수 (자동)'],
  ['photo', '사진 넣기 클릭 (자동)'],
  ['ua_mobile', '모바일 여부 (자동)']
];

function makeOnOffV2Form() {
  var form = FormApp.create('ON & OFF v2 테스트 응답');
  form.setDescription('ON & OFF v2 프로토타입 앱이 자동으로 채워 보내는 폼이에요. 직접 작성하지 않아도 돼요.');
  try { form.setRequireLogin(false); } catch (e) { /* 개인 계정에서는 이 설정이 없어도 돼요 */ }
  form.setShowLinkToRespondAgain(false);

  var items = KEYS.map(function (k) {
    return form.addTextItem().setTitle(k[1]).setHelpText(k[0]);
  });

  var ss = SpreadsheetApp.create('ON & OFF v2 테스트 응답 시트');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // 미리 채운 응답을 만들어 entry 번호를 뽑아요. 값 x0, x1 ... 로 어떤 문항인지 구분해요.
  var resp = form.createResponse();
  items.forEach(function (it, i) { resp.withItemResponse(it.asTextItem().createResponse('x' + i)); });
  var url = resp.toPrefilledUrl();

  var entries = {};
  var re = /entry\.(\d+)=x(\d+)/g, m;
  while ((m = re.exec(url)) !== null) { entries[KEYS[Number(m[2])][0]] = 'entry.' + m[1]; }

  var out = 'const FORM = ' + JSON.stringify({ url: form.getPublishedUrl(), entries: entries }) + ';';
  Logger.log(out);
  Logger.log('폼 편집: ' + form.getEditUrl());
  Logger.log('응답 시트: ' + ss.getUrl());
  if (Object.keys(entries).length !== KEYS.length) {
    Logger.log('주의: entry 번호를 ' + Object.keys(entries).length + '개만 찾았어요. 폼 편집 화면의 [미리 채워진 링크 가져오기]로 확인해 주세요.');
  }
  return out;
}
