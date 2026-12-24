/* lang-tc.js */
/* lang-tc.js: Traditional Chinese, Hong Kong usage. */
(function (root) {
  'use strict';
  var D = ['日', '一', '二', '三', '四', '五', '六'], N = ['', '一', '二', '三', '四'], R = root.Rules;
  function dt(q) { return q.m + '月' + q.d + '日'; }
  var f = {
    join: '，', gap: ' ', year: function (y) { return y + '年'; }, monthName: function (m) { return m + '月'; }, weekday: function (d) { return '星期' + D[d]; }, weekdayLong: function (d) { return '星期' + D[d]; },
    date: function (i, how) { return dt(R.parts(i)) + '（' + (how === 'short' ? '' : '星期') + D[R.dow(i)] + '）'; }, fullDate: function (i) { var q = R.parts(i); return q.y + '年' + dt(q); },
    dayMonth: function (d, m) { return m + '月' + d + '日'; }, month: function (y, m) { return y + '年' + m + '月'; }, monthShort: function (y, m) { return y + '年' + m + '月'; },
    time: function (t) { var a = t.split(':'), h = +a[0]; return (h < 12 ? '上午' : '下午') + (h > 12 ? h - 12 : h) + ':' + a[1]; },
    age: function (n) { var y = Math.floor(n / 12), m = n % 12; return (y ? y + ' 歲' : '') + (y && m ? ' ' : '') + (m || !y ? m + ' 個月' : ''); }, monthsOnly: function (n) { return n + ' 個月'; },
    people: function (a, k) { return a + ' 位大人' + (k ? '、' + k + ' 位小朋友' : ''); },
    span: function (ms) { var h = Math.floor(ms / 36e5), d = Math.floor(h / 24); return d ? [d, '天'] : [h < 1 ? '< 1' : h, '小時']; }
  };
  root.L10N = root.L10N || {};
  root.L10N.tc = {
    name: '繁體中文', f: f, title: '{school}：參觀與查詢 | OpenDayKit', skip: '跳到已亮燈的房間',
    family: '家長', school: '學校', sideLabel: '家長或學校', langLabel: '語言', sample: '示範資料',
    sampleNote: '學校和家庭均屬虛構。您輸入的資料只留在這個瀏覽器。', clear: '清除我的資料', watch: '觀看示範',
    footBy: '這個示範把所有資料存放在您的瀏覽器。為學校製作時，我們會加上一份網上共用名單，職員須登入才可查看。', footHome: '收費及製作人', footNot: '與 WhatsApp 並無關聯。',
    family_class: '入讀哪班？', family_hall: '預約參觀', family_library: '查詢', family_door: '我的參觀', family_office: '職員',
    school_class: '班級', school_hall: '參觀時間', school_library: '答案', school_door: '當日名單', school_office: '家庭',
    nWaiting: '{n} 個等候您回覆', nowSchool: '您現在看到的是學校的一面。', undo: '還原', close: '關閉', cancel: '取消', save: '儲存', 'delete': '刪除', done: '完成', remove: '移除', copy: '複製', copied: '已複製', copyNo: '瀏覽器不允許複製，請選取文字自行複製。', saved: '檔案已儲存', removed: '已移除', deleted: '已刪除', keepIt: '保留',
    clearH: '清除我的資料？', clearP: '您在這個瀏覽器輸入或更改過的資料會全部刪除，並回復示範內容。', clearYes: '清除', cleared: '已清除，回復示範內容。',
    primary: '小學', primaryShort: '小學', month: '月份', year: '年份',

    clsH: '入讀哪一班？何時入學？', birth: '小朋友的出生月份', clsIn: '小朋友可以入讀', clsAge: '在{date}，小朋友最少 {age}。', clsYoung: '{when}入學時，小朋友年紀還未夠。', clsNow: '想早些入學？如有空位，學年中途可插班{cls}。',
    lineAsk: '這個月份剛好在界線上。小朋友在哪天出生？', lineOn: '{day}', lineBy: '{day}或之前', lineFrom: '{day}或之後', lineH: '還要知道一件事', lineP: '入讀哪一班要視乎出生日期，請在兩項中選一項。',
    oldH: '已到入讀小學的年齡', oldP: '在{date}，小朋友最少 {age}。本校最高的班級是{cls}。', future: '這個月份還未到，請選擇今天或之前的月份。', noClasses: '學校尚未設定班級。',
    stairs: '往後幾年', rule: '本校規定：入讀{cls}的小朋友，在{date}必須年滿 {age}。', toHall: '選擇參觀時間', toAsk: '向學校查詢',

    hallH: '預約參觀', moveH: '選擇另一個時間', hallFor: '{when}入讀{cls}。', kind: '參觀形式', day: '哪一天？', left: '尚餘 {n} 位', free: '可預約', full: '額滿', moreDays: '更多日期', who: '多少人來？', adults: '大人', kids: '小朋友', fewer: '減少{what}', more: '增加{what}',
    details: '您的資料', fillSample: '填入示範資料', parent: '您的姓名', child: '小朋友的名字', how: '學校應以甚麼方式回覆？', wa: 'WhatsApp', mail: '電郵', number: 'WhatsApp 號碼', email: '電郵地址', oneQ: '有問題想問學校嗎？（可不填）', knows: '學校已有答案：',
    kept: '學校會保留您的姓名、電話或電郵、小朋友的名字和出生月份，以及這次參觀，{n} 個月後刪除。您亦可隨時自行刪除。', book: '確認預約', pickDay: '請選擇一個有空位的日期。', tooMany: '這個時間只餘 {n} 位。', noTimes: '暫時沒有可預約的時間。請向學校留言，學校會與您聯絡。', already: '您已預約參觀：{when}。', seeVisit: '查看我的參觀', changeTime: '更改時間', moveIt: '更改預約', keepOld: '保留原來時間',
    errParent: '請填寫您的姓名。', errParent2: '請填寫家長姓名。', errChild: '請填寫小朋友的名字，乳名也可以。', errPhone: '請填寫最少 8 個數字的電話號碼。', errMail: '請填寫電郵地址，例如 name@example.com。',

    noVisitH: '尚未預約參觀', noVisitP: '預約後，行事曆檔案和前往方法都會放在這裏。', askedH: '學校已收到您的問題', askedP: '您尚未預約參觀，仍可選擇時間。', doorH: '已預約參觀', mins: '{n} 分鐘', isWaiting: '學校已收到您的預約，會以 {how} 確認。', isConfirmed: '學校已以 {how} 確認您的參觀。',
    ics: '加入我的行事曆', icsDone: '行事曆檔案已儲存，打開即可加入。', icsTitle: '{school}{type}', cancelVisit: '取消預約', cancelH: '取消這次參觀？', cancelP: '您的名額會讓給其他家庭。', cancelYes: '確定取消', cancelled: '參觀已取消', bring: '請帶備', way: '前往方法', rainH: '天氣惡劣？', rainP: '如學校需要關閉，會通知您。', rainBtn: '暴雨時的安排',
    knowH: '學校保留了您哪些資料', knowP: '{child}，{birth}出生。{parent}，{to}。您的參觀和問題。除此之外沒有其他資料，{n} 個月後刪除。', delUs: '刪除我們的所有資料', delH: '刪除您的所有資料？', delP: '參觀會取消，您們的名字、聯絡方法和問題會從學校名單永久刪除。', delYes: '確定刪除',

    libH: '有問題想問？', libP: '用自己的說法輸入，四種語言都可以', libEx: '有校車嗎？', tries: '試試：', mostAsked: '最多人問', noAnswer: '學校尚未回答這個問題。', noAnswerP: '把問題傳給學校，它會列入學校的清單。學校回答後，其他家長也能在這裏找到答案。', notIt: '不是您想知道的？', sendQ: '把問題傳給學校', whoAsks: '請問是哪位查詢？學校應回覆到哪裏？', sentH: '您的問題已列入學校的清單。', sentP: '學校會以 {how} 回覆您。', onlyIn: '學校暫時只以{lang}撰寫這個答案。', unchecked: '學校尚未核對這段翻譯。',
    in_en: '英文', in_tc: '繁體中文', in_sc: '簡體中文', in_fr: '法文',

    tab_list: '家庭', tab_numbers: '數字', tab_data: '資料', steps: '按進度分類', step_asked: '已查詢', step_booked: '已預約', step_visited: '已參觀', step_offered: '已取錄', step_accepted: '已接受', step_notnow: '暫不考慮',
    waitH: '{n} 個家庭等候您回覆', waitP: '等得最久的排在最前。', waitNone: '沒有家庭在等候', waitNoneP: '有家庭預約或查詢時，會在這裏等您回覆。', allH: '全部家庭（{n}）', emptyStep: '這一步暫時沒有家庭。', show_wait: '等候回覆', show_all: '全部', addFam: '加入家庭', dueH: '今天還要做',
    do_confirm: '以{lang}確認', do_remind: '以{lang}提醒', do_thanks: '以{lang}致謝', do_offer: '取錄', do_invite: '以{lang}邀請', do_answer: '以{lang}回覆', do_weather: '以{lang}通知', do_write: '撰寫答案', do_came: '已到訪', do_accept: '已接受學位',
    k_invite: '邀請參觀', k_answer: '回答問題', k_confirm: '確認參觀', k_remind: '前一天提醒', k_thanks: '參觀後致謝', k_offer: '取錄通知', k_wait: '輪候通知', k_weather: '因天氣關閉',
    msgTo: '致{parent}，以{lang}撰寫。內容可隨意修改。', msgLabel: '訊息', openWa: '在 WhatsApp 開啟', openMail: '以電郵開啟', markSent: '標示為已傳送', youSend: '由您親自按傳送，工具不會自動傳送。', smpWa: '這是示範家庭，WhatsApp 會請您選擇對話。由您親自按傳送。', smpMail: '這是示範家庭，電郵地址並不存在。由您親自按傳送。', sameIn: '同一訊息的中文版本', sentNote: '已標示為傳送給{child}的家庭',
    writeIn: '以{lang}聯絡', clsWord: '班級', langWord: '語言', visitWord: '參觀', noVisitYet: '尚未預約', qWord: '問題', stepWord: '進度', note: '給同事的備註', history: '紀錄', delFam: '刪除這個家庭', delFamH: '刪除{child}一家？', delFamP: '他們的名字、聯絡方法、參觀和問題會從名單刪除。', moved: '{child}：{step}', missedNote: '{child}一家已移回「已查詢」',
    log_asked: '向學校查詢', log_booked: '預約參觀', log_moved: '更改參觀時間', log_cancelled: '取消參觀', log_missed: '沒有到訪', log_visited: '已參觀', log_offered: '已發取錄通知', log_accepted: '已接受', log_notnow: '暫不考慮', log_confirm: '已確認參觀', log_remind: '已提醒', log_thanks: '已致謝', log_wait: '已列入輪候名單', log_invite: '已邀請參觀', log_answer: '已回答問題', log_weather: '已通知關閉',
    addFamP: '適用於致電或親身到訪的家庭。', parentName: '家長姓名', how2: '回覆方式', addIt: '加入名單', added: '{child}已加入名單',
    numH: '數字一覽', lastDays: '過去 {n} 天', num_booked: '次預約參觀', num_visited: '個家庭到訪', num_offered: '個取錄通知', num_accepted: '個接受學位',
    avgWait: '家庭平均等候 {t} 才收到您的回覆。', avgNone: '這段時間您沒有回覆過任何家庭。', selfServe: '家長自行查看答案 {n} 次。', topH: '家長最常查看', topNone: '這段時間沒有家長查看答案。', langsH: '家庭使用的語言', langsP: '每塊積木代表名單上一個家庭。',
    dataH: '您的資料', csvH: '帶走整份名單', csvP: '一個試算表檔案，共 {n} 個家庭，可用 Excel 或 Numbers 開啟。', csvBtn: '儲存為 CSV', keepH: '只保留需要的', keepP: '名單只有小朋友的名字、出生月份、家長姓名、一個聯絡方法、參觀和問題。沒有身份證號碼、照片或住址。', keepFor: '多久後刪除', delOld: '刪除 {n} 個舊家庭', noOld: '名單上沒有超過這個期限的家庭。', setupH: '把設定存為檔案', setupP: '包括班級、參觀時間和答案，不包括任何家庭。把檔案傳給我們，我們便由此開始製作您學校的版本。', setupSave: '儲存我的設定', setupOpen: '開啟設定檔案', setupBad: '這不是 OpenDayKit 的設定檔案。', setupOk: '已開啟您的設定', clearP2: '回復示範學校。您輸入過的資料會全部刪除。',
    c_child: '小朋友', c_birth: '出生月份', c_start: '入學', c_by: '聯絡方式', c_to: '聯絡資料', c_type: '參觀形式', c_date: '參觀日期', c_time: '時間', c_wait: '已等候天數',

    door_sheet: '當日名單', door_details: '學校資料', sheetNone: '暫時沒有訪客', sheetNoneP: '有家庭預約後，當天的名單會在這裏。', seeTimes: '查看參觀時間', sheetSum: '{f} 個家庭，共 {p} 人', prevDay: '前一天', nextDay: '後一天', printIt: '列印', arrived: '已到', arrivedBtn: '已到', missedBtn: '沒有來', here: '到訪', people: '人數', p_notes: '問題或備註', hello: '打招呼',
    stormH: '學校需要關閉？', stormP: '以每個家庭的語言通知當天所有訪客。', stormBtn: '通知 {n} 個家庭', stormH2: '學校關閉', stormP2: '每則訊息會取消參觀，並列出下次可預約的時間。', stormDone: '已通知當天所有家庭。',

    setClsH: '班級及年齡規定', setClsP: '家長看到的答案由此而來。這裏一改，家長那邊立即更新。', cutLabel: '年齡計算日', startLabel: '開學月份', dayWord: '日', weekdayWord: '星期', midYear: '學年中途亦可插班', atLeast: '最少年齡', yearsWord: '歲', monthsWord: '月', otherNames: '各語言的名稱', addCls: '加入班級', tryRule: '輸入出生月份試試', setsH: '由現成設定開始', setsP: '之後每一項都可以修改。', set_hk: '香港，N1 至 K3', set_uk: '英式名稱', set_fr: '法式名稱', setDone: '班級已更換',
    setHallH: '即將舉行的參觀', takenOf: '{of} 個名額，已預約 {n} 個', bookedOne: '已預約', noTimes2: '未來十二星期沒有參觀。請在下面加入時間。', who2: '名單', allIcs: '所有參觀的行事曆檔案', timesH: '您的參觀時間', timesP: '家長只會看到這些時間，額滿便不能預約。', kindWord: '形式', repeat: '重複', rep_week: '每星期', rep_month: function (v) { return '每月第' + N[v.n] + '個'; }, rep_once: '一次', dateWord: '日期', startsAt: '開始', minsWord: '分鐘', placesWord: '名額', oneFam: '一個家庭', addTime: '加入時間', closedH: '不設參觀的日子', closedP: '假期及教師發展日。', from: '由', until: '至', addClosed: '加入日子', maxPeople: '每個家庭最多人數', notice: '最少提前多少天預約',
    openQH: '{n} 個問題尚未回答', openQNone: '所有問題都有答案', openQNoneP: '家長提出新問題時，會在這裏顯示。', openQP: '答案寫一次就夠，下一位家長問起便會找到。', waits: '已等候 {t}', answersH: '您的答案（{n}）', answersP: '按一下即可修改。每種語言都會顯示學校是否已有人核對。', onlyCheck: '待核對（{n}）', addAns: '加入答案', allChecked: '全部已核對。',
    mk_ok: '已核對', mk_check: '待核對', mk_none: '未有', newAnsH: '撰寫答案', editAnsH: '修改答案', aWord: '答案', fromTc: '由繁體中文製作草稿', factsHint: '{x} 代表下面的一個數字。', writeOnce: '寫一種語言就可以。未有翻譯前，其他語言的家長會看到這段原文。', checkedBy: '本校已有人讀過這段翻譯', factsH: '答案中的數字，四種語言共用', keysWord: '家長可能輸入的字詞', keysHint: '以逗號分隔，任何語言都可以。', errAns: '請最少以一種語言寫好問題和答案。', savedAns: '答案已儲存',
    detH: '學校資料', detP: '家長會在頁面和訊息中看到這些內容。', sd_name: '學校名稱', sd_address: '地址', sd_way: '前往方法', sd_bring: '請帶備（每行一項）', draftDone: '草稿已完成，請核對。',

    subject: '參觀{school}',
    msg: {
      invite: '{parent}您好：\n多謝您聯絡{school}。\n{child}可於{start}入讀{cls}。\n\n以下時間仍可預約參觀：\n{slots}\n\n請告訴我們您想選哪一個。\n{school}',
      answer: '{parent}您好：\n您的問題：「{question}」\n\n{answer}\n\n如有不清楚的地方，請直接回覆此訊息。\n{school}',
      confirm: '{parent}您好：\n您的參觀已確認。\n\n{type}\n{date}{time}\n{people}\n{address}\n\n請帶備：\n{bring}\n\n如需改期，請直接回覆此訊息。\n{school}',
      remind: '{parent}您好：\n溫馨提示：我們期待在{date}{time}與您和{child}見面。\n\n{address}\n{way}\n\n如{child}身體不適，請留在家中休息並告訴我們，我們會另約時間。\n{school}',
      thanks: '{parent}您好：\n多謝您與{child}到訪。\n{child}可於{start}入讀{cls}。如希望申請學位，請回覆「是」，我們會告訴您下一步。\n如有任何問題，也歡迎在這裏提出。\n{school}',
      offer: '{parent}您好：\n很高興通知您，{child}已獲取錄，可於{start}入讀{cls}。\n請於{deadline}或之前回覆是否接受。回覆「接受」即可，我們會隨後把註冊文件發給您。\n{school}',
      wait: '{parent}您好：\n{start}的{cls}已額滿，{child}已列入輪候名單。\n一有學位，我們會立即通知您，您不用再做任何事。\n如計劃有變，請回覆此訊息。\n{school}',
      weather: '{parent}您好：\n因天氣惡劣，學校於{date}關閉，原定{time}的參觀取消。請注意安全。\n\n以下時間仍可預約：\n{slots}\n\n請告訴我們您想選哪一個。\n{school}'
    },
    tourName: '示範', tourPause: '暫停', tourPlay: '播放', tourNext: '下一步', tourBack: '上一步', tourSkip: '跳過示範', tourPaused: '已暫停', tourStep: '第 {i} 步，共 {n} 步',
    tour: ['家長打開學校的頁面。這所學校是虛構的。', '按一下，整個頁面就轉為他們的語言。', '選擇出生月份，按學校自己的年齡規定找出班級。', '選一個真正有空位的時間，並說明多少人來。', '預約完成，附行事曆檔案、帶備物品和前往方法。', '有問題？輸入校車、bus 或 navette，都找到同一個答案。', '學校的一面：所有家庭在同一份名單，等得最久的排最前。', '按一下，訊息便以家庭的語言寫好。', '給門口的同事：一份可列印的當日名單。'],
    tourEndH: '輪到您了', tourEndP: '剛才看到的都真正可用。請用自己的資料試試。', tourEndFamily: '以家長身分試用', tourEndSchool: '以學校身分試用', tourEndHome: '收費及聯絡', tourAgain: '再看一次'
  };
})(typeof window === 'undefined' ? globalThis : window);
;
/* lang-sc.js */
/* lang-sc.js: Simplified Chinese, written for Mandarin-speaking families. */
(function (root) {
  'use strict';
  var D = ['日', '一', '二', '三', '四', '五', '六'], N = ['', '一', '二', '三', '四'], R = root.Rules;
  function dt(q) { return q.m + '月' + q.d + '日'; }
  var f = {
    join: '，', gap: ' ', year: function (y) { return y + '年'; }, monthName: function (m) { return m + '月'; }, weekday: function (d) { return '周' + D[d]; }, weekdayLong: function (d) { return '周' + D[d]; },
    date: function (i) { return dt(R.parts(i)) + '（周' + D[R.dow(i)] + '）'; }, fullDate: function (i) { var q = R.parts(i); return q.y + '年' + dt(q); },
    dayMonth: function (d, m) { return m + '月' + d + '日'; }, month: function (y, m) { return y + '年' + m + '月'; }, monthShort: function (y, m) { return y + '年' + m + '月'; },
    time: function (t) { var a = t.split(':'), h = +a[0]; return (h < 12 ? '上午' : '下午') + (h > 12 ? h - 12 : h) + ':' + a[1]; },
    age: function (n) { var y = Math.floor(n / 12), m = n % 12; return (y ? y + ' 岁' : '') + (y && m ? ' ' : '') + (m || !y ? m + ' 个月' : ''); }, monthsOnly: function (n) { return n + ' 个月'; },
    people: function (a, k) { return a + ' 位大人' + (k ? '、' + k + ' 个孩子' : ''); },
    span: function (ms) { var h = Math.floor(ms / 36e5), d = Math.floor(h / 24); return d ? [d, '天'] : [h < 1 ? '< 1' : h, '小时']; }
  };
  root.L10N = root.L10N || {};
  root.L10N.sc = {
    name: '简体中文', f: f, title: '{school}：参观与咨询 | OpenDayKit', skip: '跳到亮灯的房间',
    family: '家长', school: '学校', sideLabel: '家长或学校', langLabel: '语言', sample: '示例数据',
    sampleNote: '学校和家庭都是虚构的。您输入的内容只留在这个浏览器里。', clear: '清除我的数据', watch: '观看演示',
    footBy: '这个演示把所有内容存在您的浏览器里。为学校制作时，我们会加上一份网上共用名单，员工登录后才能查看。', footHome: '价格和制作人', footNot: '与 WhatsApp 没有关联。',
    family_class: '上哪个班？', family_hall: '预约参观', family_library: '提问', family_door: '我的参观', family_office: '员工',
    school_class: '班级', school_hall: '参观时间', school_library: '回答', school_door: '当天名单', school_office: '家庭',
    nWaiting: '{n} 个等您回复', nowSchool: '您现在看到的是学校这一边。', undo: '撤销', close: '关闭', cancel: '取消', save: '保存', 'delete': '删除', done: '完成', remove: '移除', copy: '复制', copied: '已复制', copyNo: '浏览器不允许复制，请选中文字自行复制。', saved: '文件已保存', removed: '已移除', deleted: '已删除', keepIt: '保留',
    clearH: '清除我的数据？', clearP: '您在这个浏览器里输入或修改过的内容会全部删除，并恢复示例。', clearYes: '清除', cleared: '已清除，恢复为示例。',
    primary: '小学', primaryShort: '小学', month: '月份', year: '年份',

    clsH: '上哪个班？什么时候入学？', birth: '孩子的出生月份', clsIn: '您的孩子可以上', clsAge: '到{date}，您的孩子至少 {age}。', clsYoung: '{when}入学的话，孩子年龄还不够。', clsNow: '想早点入学？如果有空位，学年中途可以插班上{cls}。',
    lineAsk: '这个月份正好在分界线上。孩子是哪天出生的？', lineOn: '{day}', lineBy: '{day}或之前', lineFrom: '{day}或之后', lineH: '还需要知道一件事', lineP: '上哪个班取决于出生日期，请从两项中选一项。',
    oldH: '已经到上小学的年龄', oldP: '到{date}，您的孩子至少 {age}。本园最高的班级是{cls}。', future: '这个月份还没到，请选择今天或之前的月份。', noClasses: '学校还没有设置班级。',
    stairs: '往后几年', rule: '本园规定：上{cls}的孩子，到{date}必须年满 {age}。', toHall: '选择参观时间', toAsk: '向学校提问',

    hallH: '预约参观', moveH: '选择另一个时间', hallFor: '{when}入学，{cls}。', kind: '哪种参观？', day: '哪一天？', left: '还剩 {n} 位', free: '可预约', full: '已满', moreDays: '更多日期', who: '几个人来？', adults: '大人', kids: '孩子', fewer: '减少{what}', more: '增加{what}',
    details: '您的信息', fillSample: '填入示例', parent: '您的姓名', child: '孩子的名字', how: '学校用什么方式回复您？', wa: 'WhatsApp', mail: '电子邮件', number: 'WhatsApp 号码', email: '邮箱地址', oneQ: '有问题想问学校吗？（可不填）', knows: '学校已经有回答：',
    kept: '学校会保留您的姓名、电话或邮箱、孩子的名字和出生月份，以及这次参观，{n} 个月后删除。您也可以随时自己删除。', book: '确认预约', pickDay: '请选择一个有空位的日期。', tooMany: '这个时间只剩 {n} 位。', noTimes: '目前没有可预约的时间。请给学校留言，学校会联系您。', already: '您已预约参观：{when}。', seeVisit: '查看我的参观', changeTime: '更改时间', moveIt: '更改预约', keepOld: '保留原来的时间',
    errParent: '请填写您的姓名。', errParent2: '请填写家长姓名。', errChild: '请填写孩子的名字，小名也可以。', errPhone: '请填写至少 8 位数字的电话号码。', errMail: '请填写邮箱地址，例如 name@example.com。',

    noVisitH: '还没有预约参观', noVisitP: '预约后，日历文件和到校路线都会放在这里。', askedH: '学校已收到您的问题', askedP: '您还没有预约参观，现在仍可以选择时间。', doorH: '参观已预约', mins: '{n} 分钟', isWaiting: '学校已收到您的预约，会通过 {how} 确认。', isConfirmed: '学校已通过 {how} 确认您的参观。',
    ics: '加入我的日历', icsDone: '日历文件已保存，打开即可加入。', icsTitle: '{school}{type}', cancelVisit: '取消预约', cancelH: '取消这次参观？', cancelP: '您的名额会让给其他家庭。', cancelYes: '确定取消', cancelled: '参观已取消', bring: '请带上', way: '怎么来', rainH: '天气不好？', rainP: '如果学校需要关闭，会通知您。', rainBtn: '遇到暴雨怎么办',
    knowH: '学校保留了您的哪些信息', knowP: '{child}，{birth}出生。{parent}，{to}。您的参观和问题。除此之外没有别的，{n} 个月后删除。', delUs: '删除我们的所有信息', delH: '删除您的所有信息？', delP: '参观会取消，你们的名字、联系方式和问题会从学校名单中永久删除。', delYes: '确定删除',

    libH: '有问题想问？', libP: '用自己的话输入，四种语言都可以', libEx: '有校车吗？', tries: '试试：', mostAsked: '问得最多的', noAnswer: '学校还没有回答过这个问题。', noAnswerP: '把问题发给学校，它会进入学校的清单。学校回答后，其他家长也能在这里找到答案。', notIt: '不是您想知道的？', sendQ: '把问题发给学校', whoAsks: '请问您是哪位？学校应回复到哪里？', sentH: '您的问题已进入学校的清单。', sentP: '学校会通过 {how} 回复您。', onlyIn: '学校目前只用{lang}写了这个回答。', unchecked: '学校还没有核对这段翻译。',
    in_en: '英文', in_tc: '繁体中文', in_sc: '简体中文', in_fr: '法文',

    tab_list: '家庭', tab_numbers: '数字', tab_data: '数据', steps: '按进度分类', step_asked: '已咨询', step_booked: '已预约', step_visited: '已参观', step_offered: '已录取', step_accepted: '已接受', step_notnow: '暂不考虑',
    waitH: '{n} 个家庭在等您回复', waitP: '等得最久的排在最前面。', waitNone: '没有家庭在等待', waitNoneP: '有家庭预约或提问时，会在这里等您回复。', allH: '全部家庭（{n}）', emptyStep: '这一步暂时没有家庭。', show_wait: '等待回复', show_all: '全部', addFam: '添加家庭', dueH: '今天还要做',
    do_confirm: '用{lang}确认', do_remind: '用{lang}提醒', do_thanks: '用{lang}致谢', do_offer: '录取', do_invite: '用{lang}邀请', do_answer: '用{lang}回复', do_weather: '用{lang}通知', do_write: '写回答', do_came: '已来访', do_accept: '已接受名额',
    k_invite: '邀请参观', k_answer: '回答问题', k_confirm: '确认参观', k_remind: '前一天提醒', k_thanks: '参观后致谢', k_offer: '录取通知', k_wait: '候补通知', k_weather: '因天气关闭',
    msgTo: '发给{parent}，用{lang}写成。内容可以随意修改。', msgLabel: '消息', openWa: '在 WhatsApp 中打开', openMail: '用邮件打开', markSent: '标记为已发送', youSend: '由您自己按发送，工具不会自动发送。', smpWa: '这是示例家庭，WhatsApp 会让您选择聊天。由您自己按发送。', smpMail: '这是示例家庭，邮箱地址并不存在。由您自己按发送。', sameIn: '同一条消息的中文版本', sentNote: '已标记为发送给{child}的家庭',
    writeIn: '用{lang}联系', clsWord: '班级', langWord: '语言', visitWord: '参观', noVisitYet: '尚未预约', qWord: '问题', stepWord: '进度', note: '给同事的备注', history: '记录', delFam: '删除这个家庭', delFamH: '删除{child}一家？', delFamP: '他们的名字、联系方式、参观和问题会从名单中删除。', moved: '{child}：{step}', missedNote: '{child}一家已移回“已咨询”',
    log_asked: '向学校咨询', log_booked: '预约参观', log_moved: '更改参观时间', log_cancelled: '取消参观', log_missed: '没有来', log_visited: '已参观', log_offered: '已发录取通知', log_accepted: '已接受', log_notnow: '暂不考虑', log_confirm: '已确认参观', log_remind: '已提醒', log_thanks: '已致谢', log_wait: '已列入候补名单', log_invite: '已邀请参观', log_answer: '已回答问题', log_weather: '已通知关闭',
    addFamP: '适用于打电话或直接上门的家庭。', parentName: '家长姓名', how2: '回复方式', addIt: '加入名单', added: '{child}已加入名单',
    numH: '数字一览', lastDays: '过去 {n} 天', num_booked: '次预约参观', num_visited: '个家庭来访', num_offered: '个录取通知', num_accepted: '个接受名额',
    avgWait: '家庭平均等 {t} 才收到您的回复。', avgNone: '这段时间您没有回复过家庭。', selfServe: '家长自己查看回答 {n} 次。', topH: '家长最常查看', topNone: '这段时间没有家长查看回答。', langsH: '家庭使用的语言', langsP: '一块积木代表名单上的一个家庭。',
    dataH: '您的数据', csvH: '带走整份名单', csvP: '一个表格文件，共 {n} 个家庭，可用 Excel 或 Numbers 打开。', csvBtn: '保存为 CSV', keepH: '只保留需要的', keepP: '名单只有孩子的名字、出生月份、家长姓名、一个联系方式、参观和问题。没有身份证号码、照片或住址。', keepFor: '多久后删除', delOld: '删除 {n} 个旧家庭', noOld: '名单上没有超过这个期限的家庭。', setupH: '把设置存成文件', setupP: '包括班级、参观时间和回答，不包括任何家庭。把文件发给我们，我们就从这里开始制作您学校的版本。', setupSave: '保存我的设置', setupOpen: '打开设置文件', setupBad: '这不是 OpenDayKit 的设置文件。', setupOk: '已打开您的设置', clearP2: '恢复示例学校。您输入过的内容会全部删除。',
    c_child: '孩子', c_birth: '出生月份', c_start: '入学', c_by: '联系方式', c_to: '联系信息', c_type: '参观形式', c_date: '参观日期', c_time: '时间', c_wait: '已等天数',

    door_sheet: '当天名单', door_details: '学校信息', sheetNone: '暂时没有访客', sheetNoneP: '有家庭预约后，当天的名单会在这里。', seeTimes: '查看参观时间', sheetSum: '{f} 个家庭，共 {p} 人', prevDay: '前一天', nextDay: '后一天', printIt: '打印', arrived: '已到', arrivedBtn: '已到', missedBtn: '没有来', here: '到访', people: '人数', p_notes: '问题或备注', hello: '打招呼',
    stormH: '学校需要关闭？', stormP: '用每个家庭的语言通知当天所有访客。', stormBtn: '通知 {n} 个家庭', stormH2: '学校关闭', stormP2: '每条消息会取消参观，并列出下次可预约的时间。', stormDone: '已通知当天所有家庭。',

    setClsH: '班级和年龄规定', setClsP: '家长看到的答案就来自这里。这里一改，家长那边马上更新。', cutLabel: '年龄计算日', startLabel: '开学月份', dayWord: '日', weekdayWord: '星期', midYear: '学年中途也可以插班', atLeast: '最小年龄', yearsWord: '岁', monthsWord: '月', otherNames: '各语言的名称', addCls: '添加班级', tryRule: '输入出生月份试试', setsH: '从现成设置开始', setsP: '之后每一项都可以修改。', set_hk: '香港，N1 到 K3', set_uk: '英式名称', set_fr: '法式名称', setDone: '班级已更换',
    setHallH: '即将进行的参观', takenOf: '{of} 个名额，已约 {n} 个', bookedOne: '已预约', noTimes2: '未来十二周没有参观。请在下面添加时间。', who2: '名单', allIcs: '所有参观的日历文件', timesH: '您的参观时间', timesP: '家长只会看到这些时间，约满就不能再约。', kindWord: '形式', repeat: '重复', rep_week: '每周', rep_month: function (v) { return '每月第' + N[v.n] + '个'; }, rep_once: '一次', dateWord: '日期', startsAt: '开始', minsWord: '分钟', placesWord: '名额', oneFam: '一个家庭', addTime: '添加时间', closedH: '不安排参观的日子', closedP: '假期和教师培训日。', from: '从', until: '到', addClosed: '添加日子', maxPeople: '每个家庭最多人数', notice: '至少提前几天预约',
    openQH: '{n} 个问题还没有回答', openQNone: '所有问题都有回答', openQNoneP: '家长提出新问题时，会显示在这里。', openQP: '回答写一次就够，下一位家长再问就能找到。', waits: '已等 {t}', answersH: '您的回答（{n}）', answersP: '点一下就能修改。每种语言都会显示学校是否有人核对过。', onlyCheck: '待核对（{n}）', addAns: '添加回答', allChecked: '全部已核对。',
    mk_ok: '已核对', mk_check: '待核对', mk_none: '还没有', newAnsH: '写回答', editAnsH: '修改回答', aWord: '回答', fromTc: '从繁体中文生成草稿', factsHint: '{x} 代表下面的一个数字。', writeOnce: '写一种语言就可以。有翻译之前，其他语言的家长会看到这段原文。', checkedBy: '我们学校有人读过这段翻译', factsH: '回答中的数字，四种语言共用', keysWord: '家长可能输入的词', keysHint: '用逗号隔开，任何语言都可以。', errAns: '请至少用一种语言写好问题和回答。', savedAns: '回答已保存',
    detH: '学校信息', detP: '家长会在页面和消息中看到这些内容。', sd_name: '学校名称', sd_address: '地址', sd_way: '怎么来', sd_bring: '请带上（每行一项）', draftDone: '草稿已完成，请核对。',

    subject: '参观{school}',
    msg: {
      invite: '{parent}，您好！\n谢谢您联系{school}。\n{child}可以在{start}入学，上{cls}。\n\n下面的时间还可以预约参观：\n{slots}\n\n请告诉我们您想选哪一个。\n{school}',
      answer: '{parent}，您好！\n您的问题：“{question}”\n\n{answer}\n\n如果有不清楚的地方，请直接回复这条消息。\n{school}',
      confirm: '{parent}，您好！\n您的参观已确认。\n\n{type}\n{date}{time}\n{people}\n{address}\n\n请带上：\n{bring}\n\n如需改时间，请直接回复这条消息。\n{school}',
      remind: '{parent}，您好！\n提醒您：我们期待在{date}{time}见到您和{child}。\n\n{address}\n{way}\n\n如果{child}身体不舒服，请在家休息并告诉我们，我们再约时间。\n{school}',
      thanks: '{parent}，您好！\n谢谢您带{child}来参观。\n{child}可以在{start}入学，上{cls}。如果想申请入学，请回复“是”，我们会告诉您下一步。\n有任何问题也可以在这里问。\n{school}',
      offer: '{parent}，您好！\n很高兴通知您，{child}已被录取，{start}入学，上{cls}。\n请在{deadline}之前告诉我们是否接受。回复“接受”就可以，我们随后把注册资料发给您。\n{school}',
      wait: '{parent}，您好！\n{start}的{cls}已经满员，{child}已列入候补名单。\n一有名额，我们会马上通知您，您不需要再做什么。\n如果计划有变，请回复这条消息。\n{school}',
      weather: '{parent}，您好！\n因天气恶劣，学校在{date}关闭，原定{time}的参观取消。请注意安全。\n\n下面的时间还可以预约：\n{slots}\n\n请告诉我们您想选哪一个。\n{school}'
    },
    tourName: '演示', tourPause: '暂停', tourPlay: '播放', tourNext: '下一步', tourBack: '上一步', tourSkip: '跳过演示', tourPaused: '已暂停', tourStep: '第 {i} 步，共 {n} 步',
    tour: ['家长打开学校的页面。这所学校是虚构的。', '点一下，整个页面就换成他们的语言。', '选择出生月份，按学校自己的年龄规定找出班级。', '选一个真正有空位的时间，再说几个人来。', '预约完成，附日历文件、要带的东西和路线。', '有问题？输入校车、bus 或 navette，都能找到同一个回答。', '学校这一边：所有家庭在同一份名单，等得最久的排最前。', '点一下，消息就用家庭的语言写好了。', '给门口的同事：一份可以打印的当天名单。'],
    tourEndH: '轮到您了', tourEndP: '刚才看到的都能真正使用。请用自己的信息试试。', tourEndFamily: '以家长身份试用', tourEndSchool: '以学校身份试用', tourEndHome: '价格和联系方式', tourAgain: '再看一遍'
  };
})(typeof window === 'undefined' ? globalThis : window);
;