/* script-table.js */
/* TriCard: characters that differ between Traditional and Simplified Chinese.
   Every entry is two characters: first the Traditional form, then the Simplified one.
   The spaces only keep the lines readable; check.js takes them out.
   Checked against the character tables of Open Chinese Convert (OpenCC, Apache License 2.0). */
(function (TC) {
'use strict';
TC.table = {
/* one to one: safe to change in both directions */
pairs:
  '皚皑藹蔼礙碍愛爱骯肮襖袄奧奥壩坝罷罢擺摆 敗败頒颁辦办絆绊幫帮綁绑鎊镑謗谤剝剥飽饱 寶宝報报鮑鲍輩辈貝贝鋇钡狽狈備备憊惫繃绷 筆笔畢毕斃毙幣币閉闭邊边編编貶贬變变辯辩 ' +
  '辮辫標标鱉鳖別别癟瘪瀕濒濱滨賓宾擯摈餅饼 撥拨鉢钵鉑铂駁驳補补財财參参蠶蚕殘残慚惭 慘惨燦灿蒼苍艙舱倉仓滄沧廁厕側侧冊册測测 層层詫诧攙搀摻掺蟬蝉饞馋讒谗纏缠鏟铲產产 ' +
  '闡阐顫颤場场長长償偿腸肠廠厂暢畅鈔钞車车 徹彻塵尘陳陈襯衬撐撑稱称懲惩誠诚騁骋遲迟 馳驰恥耻齒齿熾炽蟲虫寵宠疇畴躊踌籌筹綢绸 櫥橱廚厨鋤锄雛雏礎础儲储觸触處处傳传瘡疮 ' +
  '闖闯創创錘锤純纯綽绰辭辞詞词賜赐聰聪從从 叢丛湊凑躥蹿竄窜錯错達达帶带貸贷擔担單单 鄲郸撣掸膽胆憚惮誕诞彈弹當当擋挡黨党蕩荡 檔档搗捣島岛禱祷導导盜盗燈灯鄧邓敵敌滌涤 ' +
  '遞递締缔顛颠點点墊垫電电釣钓調调諜谍疊叠 釘钉頂顶錠锭訂订丟丢東东動动棟栋凍冻犢犊 獨独讀读賭赌鍍镀鍛锻斷断緞缎隊队對对噸吨 頓顿鈍钝奪夺墮堕鵝鹅額额訛讹惡恶餓饿兒儿 ' +
  '爾尔餌饵貳贰罰罚閥阀琺珐礬矾釩钒煩烦販贩 飯饭訪访紡纺飛飞誹诽廢废費费紛纷墳坟奮奋 憤愤糞粪楓枫鋒锋風风瘋疯馮冯縫缝諷讽鳳凤 膚肤輻辐撫抚輔辅賦赋負负訃讣婦妇縛缚該该 ' +
  '鈣钙蓋盖趕赶稈秆贛赣岡冈剛刚鋼钢綱纲崗岗 鎬镐擱搁鴿鸽閣阁鉻铬個个給给龔龚宮宫鞏巩 貢贡鉤钩溝沟構构購购夠够蠱蛊顧顾剮剐關关 觀观館馆慣惯貫贯廣广規规歸归龜龟閨闺軌轨 ' +
  '詭诡櫃柜貴贵劊刽輥辊滾滚鍋锅國国過过駭骇 韓韩漢汉號号閡阂鶴鹤賀贺橫横轟轰鴻鸿紅红 壺壶護护滬沪嘩哗華华畫画話话懷怀壞坏歡欢 環环還还緩缓換换喚唤瘓痪煥焕渙涣黃黄謊谎 ' +
  '揮挥輝辉毀毁賄贿穢秽會会燴烩諱讳誨诲繪绘 葷荤渾浑貨货禍祸擊击機机積积飢饥譏讥雞鸡 績绩緝缉極极輯辑級级擠挤薊蓟劑剂濟济計计 記记際际繼继紀纪夾夹莢荚頰颊賈贾鉀钾價价 ' +
  '駕驾殲歼監监堅坚箋笺間间艱艰緘缄繭茧檢检 礆硷揀拣撿捡簡简儉俭減减薦荐檻槛鑑鉴踐践 賤贱見见鍵键艦舰劍剑餞饯漸渐濺溅澗涧將将 漿浆蔣蒋槳桨獎奖講讲醬酱膠胶澆浇驕骄嬌娇 ' +
  '攪搅鉸铰矯矫僥侥腳脚餃饺繳缴絞绞轎轿較较 階阶節节潔洁結结誡诫屆届緊紧錦锦僅仅謹谨 進进晉晋燼烬勁劲荊荆莖茎鯨鲸驚惊經经頸颈 靜静鏡镜徑径痙痉競竞淨净糾纠廄厩舊旧駒驹 ' +
  '舉举據据鋸锯懼惧劇剧鵑鹃絹绢覺觉決决訣诀 絕绝鈞钧軍军駿骏開开凱凯顆颗殼壳課课墾垦 懇恳摳抠庫库褲裤塊块儈侩寬宽礦矿曠旷況况 虧亏巋岿窺窥饋馈潰溃擴扩闊阔蠟蜡臘腊萊莱 ' +
  '來来賴赖藍蓝欄栏攔拦籃篮闌阑蘭兰瀾澜讕谰 攬揽覽览懶懒纜缆爛烂濫滥撈捞勞劳澇涝樂乐 鐳镭壘垒類类淚泪釐厘籬篱離离鯉鲤禮礼麗丽 厲厉勵励礫砾瀝沥隸隶倆俩聯联蓮莲連连鐮镰 ' +
  '憐怜漣涟簾帘斂敛臉脸鏈链戀恋煉炼練练糧粮 涼凉兩两輛辆諒谅療疗遼辽鐐镣獵猎臨临鄰邻 鱗鳞凜凛賃赁齡龄鈴铃靈灵嶺岭領领餾馏劉刘 龍龙聾聋嚨咙籠笼壟垄攏拢隴陇樓楼婁娄摟搂 ' +
  '簍篓蘆芦盧卢顱颅廬庐爐炉擄掳虜虏魯鲁賂赂 祿禄錄录陸陆驢驴呂吕鋁铝侶侣屢屡縷缕慮虑 濾滤綠绿巒峦攣挛孿孪灤滦亂乱掄抡輪轮倫伦 侖仑淪沦綸纶論论蘿萝羅罗邏逻鑼锣籮箩騾骡 ' +
  '駱骆絡络媽妈瑪玛碼码螞蚂馬马罵骂嗎吗買买 麥麦賣卖邁迈脈脉瞞瞒饅馒蠻蛮滿满謾谩貓猫 錨锚鉚铆貿贸麼么沒没鎂镁門门悶闷們们錳锰 夢梦謎谜彌弥覓觅冪幂綿绵緬缅廟庙滅灭憫悯 ' +
  '閩闽鳴鸣銘铭謬谬謀谋畝亩吶呐鈉钠納纳難难 撓挠腦脑惱恼鬧闹餒馁內内擬拟膩腻攆撵釀酿 鳥鸟聶聂嚙啮鑷镊鎳镍檸柠獰狞寧宁擰拧濘泞 鈕钮紐纽膿脓濃浓農农瘧疟諾诺歐欧鷗鸥毆殴 ' +
  '嘔呕漚沤盤盘龐庞拋抛賠赔噴喷鵬鹏騙骗飄飘 頻频貧贫蘋苹憑凭評评潑泼頗颇撲扑鋪铺譜谱 棲栖淒凄臍脐齊齐騎骑豈岂啟启氣气棄弃訖讫 牽牵釺钎鉛铅遷迁謙谦錢钱鉗钳潛潜淺浅譴谴 ' +
  '塹堑槍枪嗆呛牆墙薔蔷強强搶抢鍬锹橋桥喬乔 僑侨翹翘竅窍竊窃欽钦親亲寢寝輕轻氫氢傾倾 頃顷請请慶庆瓊琼窮穷趨趋區区軀躯驅驱齲龋 顴颧權权勸劝卻却鵲鹊確确讓让饒饶擾扰繞绕 ' +
  '熱热韌韧認认紉纫榮荣絨绒軟软銳锐閏闰潤润 灑洒薩萨鰓鳃賽赛傘伞喪丧騷骚掃扫澀涩殺杀 紗纱篩筛曬晒刪删閃闪陝陕贍赡繕缮傷伤賞赏 燒烧紹绍賒赊攝摄懾慑設设紳绅審审嬸婶腎肾 ' +
  '滲渗聲声繩绳勝胜聖圣師师獅狮濕湿詩诗時时 蝕蚀實实識识駛驶勢势適适釋释飾饰視视試试 壽寿獸兽樞枢輸输書书贖赎屬属術术樹树豎竖 數数帥帅雙双誰谁順顺說说碩硕爍烁絲丝飼饲 ' +
  '聳耸慫怂頌颂訟讼誦诵擻擞訴诉肅肃雖虽隨随 綏绥歲岁孫孙損损縮缩瑣琐鎖锁獺獭撻挞態态 攤摊貪贪癱瘫灘滩壇坛譚谭談谈嘆叹湯汤燙烫 濤涛絛绦討讨騰腾謄誊銻锑題题體体屜屉條条 ' +
  '貼贴鐵铁廳厅聽听烴烃銅铜統统頭头禿秃圖图 團团頹颓鴕鸵馱驮駝驼橢椭窪洼襪袜彎弯灣湾 頑顽萬万網网韋韦違违圍围為为濰潍維维葦苇 偉伟偽伪緯纬謂谓衛卫聞闻紋纹穩稳問问甕瓮 ' +
  '撾挝蝸蜗渦涡窩窝嗚呜鎢钨烏乌誣诬無无蕪芜 吳吴塢坞霧雾務务誤误錫锡犧牺襲袭習习銑铣 戲戏細细蝦虾轄辖峽峡俠侠狹狭廈厦鍁锨鮮鲜 纖纤賢贤銜衔閒闲顯显險险現现獻献縣县餡馅 ' +
  '羨羡憲宪線线廂厢鑲镶鄉乡詳详響响項项蕭萧 囂嚣銷销曉晓嘯啸蠍蝎協协挾挟脅胁諧谐寫写 瀉泻謝谢鋅锌釁衅興兴洶汹鏽锈繡绣虛虚噓嘘 許许敘叙緒绪續续軒轩懸悬選选癬癣絢绚學学 ' +
  '勳勋詢询尋寻馴驯訓训訊讯遜逊壓压鴉鸦鴨鸭 啞哑亞亚訝讶閹阉煙烟鹽盐嚴严顏颜閻阎豔艳 厭厌硯砚彥彦諺谚驗验鴦鸯楊杨揚扬瘍疡陽阳 癢痒養养樣样瑤瑶搖摇堯尧遙遥窯窑謠谣藥药 ' +
  '爺爷頁页業业葉叶醫医銥铱頤颐遺遗儀仪蟻蚁 藝艺億亿憶忆義义詣诣議议誼谊譯译異异繹绎 蔭荫陰阴銀银飲饮隱隐櫻樱嬰婴鷹鹰應应纓缨 瑩莹螢萤營营熒荧蠅蝇贏赢穎颖喲哟擁拥癰痈 ' +
  '詠咏優优憂忧郵邮鈾铀猶犹誘诱輿舆魚鱼漁渔 娛娱與与嶼屿語语獄狱譽誉預预馭驭鴛鸳淵渊 轅辕園园員员圓圆緣缘遠远願愿約约躍跃鑰钥 粵粤閱阅鄖郧勻匀隕陨運运蘊蕴醞酝暈晕韻韵 ' +
  '雜杂災灾載载攢攒暫暂贓赃鑿凿棗枣責责擇择 則则澤泽賊贼贈赠軋轧鍘铡閘闸柵栅詐诈齋斋 債债氈毡盞盏斬斩輾辗嶄崭棧栈戰战綻绽張张 漲涨帳帐賬账脹胀趙赵蟄蛰轍辙鍺锗這这貞贞 ' +
  '針针偵侦診诊鎮镇陣阵掙挣睜睁猙狰爭争幀帧 鄭郑證证織织職职執执紙纸摯挚擲掷幟帜質质 滯滞終终種种腫肿眾众謅诌軸轴皺皱晝昼驟骤 豬猪諸诸誅诛燭烛矚瞩囑嘱貯贮鑄铸築筑駐驻 ' +
  '專专磚砖轉转賺赚樁桩莊庄裝装妝妆壯壮狀状 錐锥贅赘墜坠綴缀諄谆濁浊茲兹資资漬渍綜综 總总縱纵鄒邹詛诅組组鑽钻亙亘羋芈嗇啬厙厍 厴厣靨靥贗赝匭匦匱匮賾赜剄刭劌刿剴剀傴伛 ' +
  '倀伥傖伧佇伫儕侪儂侬儔俦儼俨儷俪俁俣僨偾 傯偬僂偻儻傥儐傧儺傩僉佥糴籴黌黉囅冁鳧凫 兗兖袞衮褻亵臠脔稟禀訁讠訐讦訌讧訕讪謳讴 詎讵訥讷詁诂訶诃詆诋詔诏詘诎詒诒誆诓誄诔 ' +
  '詿诖詰诘詼诙詵诜詬诟詮诠諍诤諢诨詡诩誚诮 誥诰誑诳誒诶諏诹諑诼諉诿諛谀諗谂諂谄誶谇 諶谌諫谏謔谑謁谒諤谔諭谕諼谖諳谙諦谛諞谝 謨谟讜谠謖谡謚谥謐谧謫谪譾谫譖谮譙谯譎谲 ' +
  '讞谳譫谵讖谶巹卺陘陉隉陧鄺邝鄔邬鄴邺郟郏 鄶郐鄆郓酈郦芻刍奐奂勱劢巰巯堊垩壙圹壢坜 壠垅壚垆埡垭塏垲堖垴塒埘堝埚塤埙薌芗藶苈 莧苋萇苌蓯苁苧苎蘢茏蔦茑塋茔煢茕蕘荛蓽荜 ' +
  '蕎荞薈荟薺荠犖荦滎荥蕁荨藎荩蕒荬蓀荪葒荭 葤荮蒔莳萵莴蒞莅薟莶蕕莸鶯莺蓴莼縈萦蕆蒇 蕢蒉蔞蒌驀蓦蘺蓠鎣蓥蕷蓣蘞蔹藺蔺蘄蕲藪薮 蘚藓櫱蘖奩奁尷尴捫扪摶抟撟挢摑掴摜掼撳揿 ' +
  '攄摅攖撄擷撷擼撸攛撺嘰叽嘸呒囈呓嚦呖唄呗 咼呙嚀咛噝咝噠哒嘵哓嗶哔噦哕噲哙嚌哜噥哝 嘜唛嘮唠嗩唢嘖啧囀啭嘍喽嚳喾囁嗫噯嗳轡辔 嚶嘤嚕噜圇囵幃帏幬帱幘帻幗帼嶇岖峴岘嵐岚 ' +
  '崬岽嶧峄嶠峤崢峥嶗崂崍崃嶸嵘嶁嵝巔巅徠徕 獷犷獁犸獪狯猻狲獫猃玀猡獼猕飠饣餳饧飩饨 餼饩飪饪飫饫飭饬飴饴餉饷餑饽餘馀餛馄餷馇 餿馊饃馍饈馐饉馑饊馓饌馔饢馕廡庑賡赓廩廪 ' +
  '懺忏憮怃慪怄愾忾悵怅愴怆懌怿慟恸懨恹惻恻 愷恺惲恽慳悭愜惬憒愦懍懔閂闩閆闫闈闱閎闳 閔闵閌闶闥闼閭闾閫阃鬮阄閬阆閾阈閶阊鬩阋 閿阌閽阍閼阏闃阒闋阕闔阖闐阗闕阙闞阚灃沣 ' +
  '潙沩瀧泷瀘泸濼泺涇泾浹浃湞浈澮浍瀏浏滸浒 潯浔淶涞潿涠瀆渎澠渑瀋渖淥渌漵溆灩滟灄滠 瀅滢潷滗瀠潆瀟潇瀲潋瀦潴瀨濑灝灏騫骞邇迩 逕迳邐逦屨屦弳弪嫵妩嫗妪嬀妫姍姗婭娅嬈娆 ' +
  '孌娈奼姹媧娲嫻娴嬋婵嬡嫒嬪嫔嬙嫱嬤嬷駔驵 駟驷駙驸騶驺驛驿駑驽駘骀驍骁驊骅駢骈驪骊 騏骐騍骒騅骓驂骖騭骘騖骛驁骜騮骝騸骟驃骠 驄骢驏骣驥骥驤骧糹纟紆纡紂纣紇纥紈纨纊纩 ' +
  '紜纭紕纰紓纾紺绀紲绁紱绂縐绉紼绋絀绌紿绐 絝绔絎绗絳绛綆绠綃绡綈绨綾绫綺绮緋绯鞝绱 緄绲綞缍綬绶綹绺綣绻綰绾緇缁緙缂緗缃緹缇 緲缈繢缋緦缌緶缏緱缑縋缒緡缗縉缙縝缜縟缛 ' +
  '縞缟縭缡縊缢縑缣繽缤縹缥縵缦縲缧繆缪繅缫 纈缬繚缭繒缯繮缰繾缱繰缲繯缳纘缵璣玑瑋玮 瓏珑頊顼璽玺琿珲璉琏璦瑷瓔璎瓚瓒韙韪韞韫 韜韬榪杩櫪枥梘枧棖枨樅枞梟枭櫛栉櫳栊櫨栌 ' +
  '梔栀櫟栎檉柽椏桠橈桡楨桢榿桤樺桦檜桧欒栾 欞棂櫝椟槧椠欏椤槨椁欖榄櫬榇櫚榈櫸榉檳槟 櫧槠檣樯櫫橥櫓橹櫞橼檁檩歿殁殤殇殞殒殮殓 殫殚殯殡軔轫軛轭軲轱軻轲轤轳軹轵軼轶軫轸 ' +
  '軤轷轢轹軺轺軾轼輊轾輇辁輅辂輒辄輦辇輞辋 輟辍輜辎輳辏轆辘轔辚戔戋戧戗戩戬甌瓯曇昙 曄晔暉晖曖暧賁贲貰贳貺贶貽贻贄贽貲赀賅赅 贐赆賑赈賚赉賕赇齎赍賧赕賻赙覘觇覬觊覡觋 ' +
  '覿觌覦觎覯觏覲觐覷觑犛牦毿毵氌氇氬氩氳氲 牘牍朧胧腖胨臚胪脛胫膾脍腡脶靦腼膃腽臏膑 歟欤颮飑颯飒颶飓颼飕飆飙飈飚轂毂齏齑斕斓 煬炀煒炜燉炖熗炝燁烨燜焖燾焘禰祢禎祯禪禅 ' +
  '懟怼愨悫懣懑戇戆澩泶磯矶碭砀硨砗碸砜礪砺 礱砻硤硖磽硗磧碛磣碜龕龛瞘眍睞睐瞼睑羆罴 羈羁釒钅釓钆釔钇釙钋釗钊釕钌釷钍釧钏釤钐 鍆钔釵钗釹钕鈈钚鈦钛鉅钜鈑钣鈐钤鈁钫鈧钪 ' +
  '鈄钭鈥钬鈀钯鈺钰鉦钲鈷钴鈳钶鉕钷鈽钸鈸钹 鉞钺鉬钼鉭钽鈿钿鑠铄鈰铈鉉铉鉈铊鉍铋鈮铌 鈹铍鐸铎銬铐銠铑鉺铒銪铕鋮铖鋏铗鐃铙鋣铘 鐺铛銱铞銦铟鎧铠銖铢鋌铤銩铥鏵铧銓铨鉿铪 ' +
  '鎩铩銚铫錚铮銫铯銃铳鐋铴銨铵銣铷鐒铹錸铼 鋱铽鏗铿鋥锃鋰锂鋯锆鋨锇銼锉鋝锊鋶锍鐦锎 鐧锏鋃锒鋟锓鋦锔錒锕錆锖鍩锘錛锛鍀锝錁锞 錕锟錮锢鍃锪錇锫錈锩錟锬錙锱鍥锲鍇锴鍶锶 ' +
  '鍔锷鍤锸鎪锼鍰锾鎄锿鏤镂鏘锵鐨镄鎇镅鏌镆 鎘镉鐫镌鎿镎鎦镏鎰镒鎵镓鑌镔鏢镖鏜镗鏝镘 鏍镙鏞镛鏃镞鏇镟鏑镝鐔镡钁镢鏷镤鑥镥鐓镦 鑭镧鐠镨鑹镩鏹镪鐙镫鑊镬鐲镯鐿镱鑔镲鑣镳 ' +
  '鍾锺穡穑鳩鸠鳶鸢鴇鸨鴆鸩鴣鸪鶇鸫鸕鸬鴝鸲 鴟鸱鷥鸶鴯鸸鷙鸷鴰鸹鵂鸺鸞鸾鵓鹁鸝鹂鵠鹄 鵒鹆鷳鹇鵜鹈鵡鹉鶓鹋鵪鹌鵯鹎鶉鹑鶘鹕鶚鹗 鷀鹚鶥鹛鶩鹜鷂鹞鶼鹣鸚鹦鷓鹧鷚鹨鷯鹩鷦鹪 ' +
  '鷲鹫鷸鹬鸌鹱鷺鹭鸛鹳癤疖癘疠癧疬痾疴瘂痖 癆痨癇痫癉瘅瘞瘗瘻瘘癭瘿癮瘾癩癞癲癫竇窦 窶窭襠裆褳裢襝裣襇裥褸褛襤褴皸皲耮耢耬耧 聹聍聵聩頇顸頎颀頏颃頡颉頜颌潁颍頦颏頷颔 ' +
  '顎颚顓颛顳颞顢颟顙颡顥颢顬颥顰颦虯虬蟣虮 蠆虿蜆蚬蠣蛎蟶蛏蛺蛱蟯蛲螄蛳蠐蛴蟈蝈蠑蝾 螻蝼蟎螨罌罂篤笃筧笕籩笾篳筚箏筝簀箦篋箧 籜箨簞箪簫箫簣篑籪簖籟籁艤舣艫舻裊袅羥羟 ' +
  '秈籼糲粝糶粜糝糁餱糇餈糍縶絷麩麸趲趱釅酽 釃酾鹺鹾躉趸蹌跄躒跞蹺跷蹕跸躚跹躋跻躓踬 躑踯躡蹑蹣蹒躕蹰躪躏躦躜觴觞觶觯靚靓靂雳 霽霁靄霭齔龀齟龃齙龅齠龆齜龇齦龈齬龉齪龊 ' +
  '齷龌黽黾黿鼋鼉鼍雋隽讎雠鑾銮鏨錾魷鱿魴鲂 鮁鲅鮃鲆鮎鲇鱸鲈穌稣鮒鲋鱟鲎鮐鲐鮭鲑鮚鲒 鮪鲔鮞鲕鱭鲚鮫鲛鯗鲞鱘鲟鯁鲠鱺鲡鰱鲢鰹鲣 鰣鲥鰷鲦鯀鲧鯊鲨鯇鲩鯽鲫鯖鲭鯪鲮鯫鲰鯡鲱 ' +
  '鯤鲲鯧鲳鯝鲴鯢鲵鯛鲷鯴鲺鯔鲻鱝鲼鰈鲽鱷鳄 鰍鳅鰒鳆鰉鳇鯿鳊鰠鳋鰲鳌鰭鳍鰨鳎鰥鳏鰩鳐 鰳鳓鰾鳔鱈鳕鰻鳗鰵鳘鱅鳙鱖鳜鱔鳝鱒鳟鱧鳢 韃鞑鞽鞒韉鞯韝鞲鶻鹘髏髅髖髋髕髌魘魇魎魉 ' +
  '饗飨饜餍鬢鬓麼麽黷黩黲黪鼴鼹禕祎贇赟璵玙 鎔镕翬翚 ',
/* these Traditional forms never appear in Simplified text, but the Simplified form
   is also a normal character in Traditional text, so only this direction is safe */
back:
  '後后裏里裡里幹干麵面麪面隻只臺台檯台颱台 係系繫系鬆松穀谷幾几鬥斗雲云製制準准夥伙 醜丑徵征採采佔占佈布嚮向昇升錶表捨舍範范 薑姜於于鬱郁週周註注遊游嶽岳誌志緻致託托 ' +
  '樸朴僕仆崑昆傢家傑杰豐丰鹹咸籲吁誇夸摺折 慾欲闢辟塗涂並并併并諮咨傭佣湧涌癒愈禦御 燻熏輓挽餵喂蓆席絃弦兇凶倖幸硃朱紮扎樑梁 捲卷剋克釦扣睏困姦奸齣出蔔卜綵彩揹背鬍胡 ' +
  '迴回閤合衊蔑唸念鞦秋韆千癥症黴霉祕秘牀床 羣群峯峰恆恒蔥葱癡痴嚇吓僱雇竈灶蝨虱攜携 蹤踪兌兑悅悦戶户溫温稅税脫脱臥卧蛻蜕澱淀 糉粽蠔蚝餚肴皰疱齶腭慄栗薹苔鵰雕弔吊氾泛 ' +
  '彷仿脣唇喫吃嚥咽爲为衆众啓启説说閲阅鋭锐 藴蕴醖酝衞卫綫线鈎钩滙汇証证敍叙銹锈僞伪 歎叹閑闲鷄鸡緑绿録录産产顔颜鑒鉴讚赞贊赞 艷艳溼湿鍊链鐘钟發发髮发歷历曆历獲获穫获 ' +
  '盡尽儘尽匯汇彙汇復复複复簽签籤签臟脏髒脏 須须鬚须衝冲沖冲嘗尝嚐尝蘇苏甦苏囌苏滷卤 鹵卤跡迹蹟迹糰团罈坛噹当彆别蔘参襬摆瀰弥 饑饥縴纤噁恶璿璇朮术齧啮瞭了乾干倣仿妳你 ',
};
})(window.TC = window.TC || {});
;
/* data.js */
/* TriCard: word lists and sample data. Everything here is a fixed table. */
(function (TC) {
'use strict';

/* ---------- Sample person: invented, shown at first load ---------- */
TC.sample = {
  given: 'Marianne', family: 'Holt', nameT: '賀曼寧', nameS: '贺曼宁',
  title: 'Supply Chain Director', titleT: '供應鏈總監', titleS: '供应链总监',
  company: 'Fernhollow Trading', companyT: '蕨谷貿易有限公司', companyS: '蕨谷贸易有限公司',
  phone: '+852 0000 0000', whatsapp: '+852 0000 0000', wechat: 'marianne_sample',
  email: 'marianne@example.com', web: 'www.example.com',
  degrees: 'MSc Supply Chain Management', degreesT: '供應鏈管理理學碩士', degreesS: '供应链管理理学硕士',
  langs: 'English, Swedish, some Mandarin', langsT: '英語、瑞典語、普通話（略懂）', langsS: '英语、瑞典语、普通话（略懂）',
  help: 'food brands get their goods from factory to shelf on time',
  helpT: '食品品牌把貨物準時由工廠送到貨架', helpS: '食品品牌把货物准时从工厂送到货架',
  before: 'Gothenburg', about: 'new suppliers, cold storage and shipping from southern China'
};
TC.fields = Object.keys(TC.sample);

/* ---------- Sample list for a team: six invented people ---------- */
TC.sampleTeam = [
  ['Given name', 'Family name', 'Chinese name (Traditional)', 'Chinese name (Simplified)', 'Title', 'Title (Traditional)', 'Title (Simplified)', 'Phone', 'Email', 'WeChat'],
  ['Marianne', 'Holt', '賀曼寧', '贺曼宁', 'Supply Chain Director', '供應鏈總監', '供应链总监', '+852 0000 0000', 'marianne@example.com', 'marianne_sample'],
  ['Tomás', 'Arrieta', '艾達明', '艾达明', 'Quality Manager', '', '', '+852 0000 0001', 'tomas@example.com', ''],
  ['Priya', 'Nandakumar', '', '', 'Finance Manager', '', '', '+852 0000 0002', 'priya@example.com', ''],
  ['Oliver', 'Brandt', '白立維', '白立维', 'Senior Software Engineer', '', '', '+852 0000 0003', 'oliver@example.com', 'oliver_sample'],
  ['Ingrid', 'Solheim', '蘇英怡', '苏英怡', 'Human Resources Manager', '', '', '+852 0000 0004', 'ingrid@example.com', ''],
  ['Daniel', 'Okafor', '郭凱達', '郭凯达', 'Sales Executive', '', '', '+852 0000 0005', 'daniel@example.com', 'daniel_sample']
];

/* ---------- Job titles: English | usual Traditional form on Hong Kong cards | usual word in mainland China ---------- */
var T = [];
function group(name, rows) {
  rows.trim().split('\n').forEach(function (r) {
    var c = r.split('|').map(function (x) { return x.trim(); });
    T.push({ group: name, en: c[0], t: c[1], s: c[2], also: c[3] ? c[3].split(';').map(function (x) { return x.trim(); }) : [], note: c[4] || '' });
  });
}
group('Running the company', `
Chief Executive Officer (CEO)|行政總裁|首席执行官|ceo;chief executive;chief executive officer|Two different words. The first is the Hong Kong one, the second the mainland one.
Chief Financial Officer (CFO)|首席財務官|首席财务官|cfo;chief financial officer|
Chief Operating Officer (COO)|首席營運官|首席运营官|coo;chief operating officer;chief operations officer|
Chief Technology Officer (CTO)|首席技術官|首席技术官|cto;chief technology officer;chief technical officer|
Chairman, Chairwoman or Chair|主席|董事长|chairman;chairwoman;chair;chairperson|On the mainland a company chairman is a 董事长.
Managing Director|董事總經理|董事总经理|md|
Executive Director|執行董事|执行董事||A member of the board who also works in the company.
Director (member of the board)|董事|董事|board director;company director|Not the same as 總監, the head of a department.
President|總裁|总裁||
Vice President|副總裁|副总裁|vp|
Senior Vice President|高級副總裁|高级副总裁|svp|
Founder|創辦人|创始人||
Co-founder|聯合創辦人|联合创始人|cofounder;co founder|
Partner|合夥人|合伙人||
Owner of a small business|負責人|负责人|owner;business owner|
General Manager|總經理|总经理|gm|
Deputy General Manager|副總經理|副总经理|deputy gm|
Country Manager (Hong Kong)|香港區總經理|香港区总经理|country manager;country manager hong kong;general manager hong kong|
Company Secretary|公司秘書|公司秘书||
`);
group('Levels in any department', `
Director (head of a department)|總監|总监|director;department director|
Associate Director|副總監|副总监|deputy director|
Senior Manager|高級經理|高级经理||
Manager|經理|经理||
Assistant Manager|助理經理|助理经理||
Head of Department|部門主管|部门负责人|department head|
Team Leader|組長|组长|team lead|
Supervisor|主管|主管||
Officer|主任|专员||
Executive (junior role)|主任|专员|executive|In Hong Kong an "executive" is often a junior post.
Specialist|專員|专员||
Assistant|助理|助理||
Consultant|顧問|顾问|adviser;advisor|
Senior Consultant|高級顧問|高级顾问|senior adviser;senior advisor|
Management Trainee|管理培訓生|管理培训生||
Intern|實習生|实习生||
`);
group('Sales, marketing and clients', `
Sales Director|銷售總監|销售总监||
Sales Manager|銷售經理|销售经理||
Sales Executive|營業主任|销售专员|sales representative|
Business Development Manager|業務發展經理|业务拓展经理|bd manager|
Account Manager|客戶經理|客户经理||
Account Director|客戶總監|客户总监||
Customer Service Manager|客戶服務經理|客户服务经理||
Marketing Director|市場總監|市场总监||
Marketing Manager|市場經理|市场经理||
Digital Marketing Manager|數碼營銷經理|数字营销经理||"Digital" is 數碼 in Hong Kong and 数字 on the mainland.
Brand Manager|品牌經理|品牌经理||
Corporate Communications Manager|企業傳訊經理|企业传播经理||
Public Relations Manager|公關經理|公关经理|pr manager|
Event Manager|活動經理|活动经理|events manager|
`);
group('Finance and legal', `
Finance Director|財務總監|财务总监||
Finance Manager|財務經理|财务经理|financial manager|
Accountant|會計|会计||會計師 / 会计师 says you are a qualified accountant. Use it only if you are.
Auditor|核數師|审计师||Two different words again.
Financial Analyst|財務分析師|财务分析师|finance analyst|
Compliance Manager|合規經理|合规经理||
Risk Manager|風險管理經理|风险管理经理|risk management manager|
Solicitor or lawyer|律師|律师|solicitor;lawyer;attorney|Only if you are qualified.
Legal Counsel|法律顧問|法律顾问|counsel;legal adviser;legal advisor;in-house counsel|
`);
group('People and office', `
Human Resources Director|人力資源總監|人力资源总监|hr director|
Human Resources Manager|人力資源經理|人力资源经理|hr manager|
Recruitment Consultant|招聘顧問|招聘顾问|recruiter;recruitment adviser|
Office Manager|辦公室經理|办公室经理||
Administration Manager|行政經理|行政经理|admin manager;administrative manager|
Executive Assistant|行政助理|行政助理|ea;administrative assistant;admin assistant|
Personal Assistant|私人助理|私人助理|pa|
Secretary|秘書|秘书||
`);
group('Operations', `
Operations Director|營運總監|运营总监||
Operations Manager|營運經理|运营经理||營運 in Hong Kong, 运营 on the mainland.
Project Manager|項目經理|项目经理||
Supply Chain Director|供應鏈總監|供应链总监||
Supply Chain Manager|供應鏈經理|供应链经理||
Logistics Manager|物流經理|物流经理||
Purchasing Manager|採購經理|采购经理|procurement manager;sourcing manager|
Quality Manager|品質經理|质量经理||
Production Manager|生產經理|生产经理|manufacturing manager|
Shop Manager|店長|店长|store manager|
Restaurant Manager|餐廳經理|餐厅经理||
Hotel Manager|酒店經理|酒店经理||
Executive Chef|行政總廚|行政总厨|head chef|
`);
group('Technology and data', `
IT Manager|資訊科技經理|信息技术经理|information technology manager|Two different words for "information technology".
Software Engineer|軟件工程師|软件工程师|software developer|
Engineer|工程師|工程师||
Product Manager|產品經理|产品经理||
Data Analyst|數據分析師|数据分析师||
Data Scientist|數據科學家|数据科学家||
`);
group('Design and property', `
Designer|設計師|设计师||
Graphic Designer|平面設計師|平面设计师||
Interior Designer|室內設計師|室内设计师||
User Experience (UX) Designer|用戶體驗設計師|用户体验设计师|ux designer;user experience designer|
Creative Director|創意總監|创意总监||
Architect|建築師|建筑师||Only if you are qualified.
Estate Agent|地產代理|房产经纪人|property agent;real estate agent|
Photographer|攝影師|摄影师||
`);
group('Teaching, health and media', `
Teacher|教師|教师||老師 is what pupils call you. 教師 is the job.
Lecturer|講師|讲师||
Professor|教授|教授||
Researcher|研究員|研究员|research fellow|
Doctor|醫生|医生|physician;medical doctor|Only if you are qualified.
Nurse|護士|护士||
Physiotherapist|物理治療師|物理治疗师||
Editor|編輯|编辑||
Journalist|記者|记者|reporter|
Translator|翻譯|翻译|interpreter|
`);
TC.titles = T;

/* ---------- Parts used to put a title together when it is not in the table ---------- */
function rows(s) {
  return s.trim().split('\n').map(function (r) {
    var c = r.split('|'); return { en: c[0].split(';'), t: c[1], s: c[2] };
  });
}
TC.areas = rows(`
human resources;hr;people|人力資源|人力资源
business development|業務發展|业务拓展
corporate communications|企業傳訊|企业传播
public relations;pr|公關|公关
customer service;client services;client service;customer services|客戶服務|客户服务
customer experience|客戶體驗|客户体验
key account;key accounts|大客戶|大客户
digital marketing|數碼營銷|数字营销
social media|社交媒體|社交媒体
supply chain|供應鏈|供应链
quality assurance;qa|品質保證|质量保证
quality control;qc|品質控制|质量控制
research and development;r&d|研發|研发
information technology;it|資訊科技|信息技术
learning and development|學習及發展|学习与发展
talent acquisition;recruitment;recruiting;hiring|招聘|招聘
risk management;risk|風險管理|风险管理
food and beverage;f&b;catering|餐飲|餐饮
e-commerce;ecommerce;e commerce|電子商務|电子商务
marketing|市場|市场
sales|銷售|销售
business|業務|业务
commercial|商務|商务
account;accounts;client;clients;customer|客戶|客户
brand;branding|品牌|品牌
communications;communication|傳訊|传播
media|媒體|媒体
content|內容|内容
creative|創意|创意
design|設計|设计
event;events|活動|活动
finance;financial|財務|财务
accounting|會計|会计
tax|稅務|税务
audit|審計|审计
investment|投資|投资
compliance|合規|合规
legal|法務|法务
strategy;strategic|策略|战略
sustainability|可持續發展|可持续发展
training|培訓|培训
administration;administrative;admin|行政|行政
office|辦公室|办公室
operations;operation;operating|營運|运营
project;projects;programme;program|項目|项目
product;products|產品|产品
production;manufacturing|生產|生产
logistics|物流|物流
warehouse|倉庫|仓库
shipping|船務|船务
purchasing;procurement;sourcing|採購|采购
quality|品質|质量
retail|零售|零售
property|物業|物业
facilities;facility|設施|设施
technology;technical|技術|技术
software|軟件|软件
systems;system|系統|系统
network|網絡|网络
data|數據|数据
engineering|工程|工程
mechanical|機械|机械
civil|土木|土木
structural|結構|结构
research|研究|研究
education|教育|教育
`);
TC.ranks = rows(`
senior vice president;svp|高級副總裁|高级副总裁
vice president;vp|副總裁|副总裁
general manager|總經理|总经理
managing director|董事總經理|董事总经理
director|總監|总监
manager|經理|经理
supervisor|主管|主管
executive|主任|专员
officer|主任|专员
specialist|專員|专员
coordinator;co-ordinator|統籌|协调员
assistant|助理|助理
consultant;adviser;advisor|顧問|顾问
analyst|分析師|分析师
engineer|工程師|工程师
developer|開發工程師|开发工程师
designer|設計師|设计师
architect|架構師|架构师
scientist|科學家|科学家
trainer|培訓師|培训师
teacher|教師|教师
partner|合夥人|合伙人
head|主管|负责人
president|總裁|总裁
`);
TC.places = rows(`
asia pacific;asia-pacific;apac;asiapac|亞太區|亚太区
greater china|大中華區|大中华区
southeast asia;south east asia;south-east asia|東南亞區|东南亚区
north asia|北亞區|北亚区
asia|亞洲區|亚洲区
hong kong and macau;hong kong & macau|港澳區|港澳区
hong kong|香港區|香港区
china|中國區|中国区
global;worldwide|全球|全球
international|國際|国际
regional|區域|区域
group|集團|集团
`);
TC.levels = rows(`
senior;snr;sr|高級|高级
junior;jnr;jr|初級|初级
principal|首席|首席
acting|署理|代理
assistant|助理|助理
associate;deputy|副|副
`);

/* ---------- Languages and how well you speak them ---------- */
TC.langs = rows(`
english|英語|英语
cantonese|廣東話|粤语
mandarin;putonghua|普通話|普通话
chinese|中文|中文
french|法語|法语
german|德語|德语
spanish|西班牙語|西班牙语
portuguese|葡萄牙語|葡萄牙语
italian|意大利語|意大利语
dutch|荷蘭語|荷兰语
swedish|瑞典語|瑞典语
norwegian|挪威語|挪威语
danish|丹麥語|丹麦语
finnish|芬蘭語|芬兰语
polish|波蘭語|波兰语
czech|捷克語|捷克语
hungarian|匈牙利語|匈牙利语
romanian|羅馬尼亞語|罗马尼亚语
greek|希臘語|希腊语
turkish|土耳其語|土耳其语
russian|俄語|俄语
ukrainian|烏克蘭語|乌克兰语
arabic|阿拉伯語|阿拉伯语
hebrew|希伯來語|希伯来语
persian;farsi|波斯語|波斯语
hindi|印地語|印地语
urdu|烏爾都語|乌尔都语
punjabi|旁遮普語|旁遮普语
bengali|孟加拉語|孟加拉语
tamil|泰米爾語|泰米尔语
nepali|尼泊爾語|尼泊尔语
japanese|日語|日语
korean|韓語|韩语
thai|泰語|泰语
vietnamese|越南語|越南语
indonesian;bahasa indonesia|印尼語|印尼语
malay|馬來語|马来语
tagalog;filipino|菲律賓語|菲律宾语
shanghainese|上海話|上海话
hakka|客家話|客家话
catalan|加泰羅尼亞語|加泰罗尼亚语
`);
TC.fluency = rows(`
native;mother tongue|母語|母语
fluent|流利|流利
good|良好|良好
conversational|日常會話|日常会话
basic|基礎|基础
some;a little;a bit of|略懂|略懂
learning|學習中|学习中
`);

/* ---------- Degrees and qualifications ---------- */
TC.degrees = rows(`
mba|工商管理碩士|工商管理硕士
bba|工商管理學士|工商管理学士
phd;dphil|哲學博士|哲学博士
llm|法學碩士|法学硕士
llb|法學士|法学学士
mphil|哲學碩士|哲学硕士
meng|工學碩士|工学硕士
beng|工學士|工学学士
msc|理學碩士|理学硕士
bsc|理學士|理学学士
ma|文學碩士|文学硕士
ba|文學士|文学学士
cfa charterholder;cfa|特許金融分析師|特许金融分析师
acca|特許公認會計師|特许公认会计师
pmp|項目管理專業人士|项目管理专业人士
`);

/* Family names written with two characters: needed to split a Chinese name */
TC.doubleSurnames = '歐陽 欧阳 司徒 上官 司馬 司马 諸葛 诸葛 東方 东方 皇甫 尉遲 尉迟 公孫 公孙 慕容 令狐 夏侯 端木 鍾離 钟离 長孫 长孙 宇文 軒轅 轩辕 澹臺 澹台 南宮 南宫 百里 東郭 东郭 呼延 申屠'.split(' ');
})(window.TC = window.TC || {});
;
/* check.js */
/* TriCard: checks Traditional and Simplified text, and finds the Chinese for a job title. Fixed tables and rules. */
(function (TC) {
'use strict';
var toS = {}, toT = {}, onlyT = {};
function load(str, f) { var a = Array.from(str.replace(/\s/g, '')); for (var i = 0; i + 1 < a.length; i += 2) f(a[i], a[i + 1]); }
load(TC.table.pairs, function (t, s) { toS[t] = s; toT[s] = t; });
load(TC.table.back, function (t, s) { toS[t] = s; onlyT[t] = true; });
/* Simplified characters that stand for two Traditional ones: the visitor has to choose */
var CHOOSE = { '发': ['發', 'send, start', '髮', 'hair'], '历': ['歷', 'history, experience', '曆', 'calendar'], '复': ['復', 'again, recover', '複', 'complex, copy'], '获': ['獲', 'obtain', '穫', 'harvest'], '尽': ['盡', 'to the end', '儘', 'as far as possible'], '汇': ['匯', 'money, exchange', '彙', 'collect, vocabulary'], '钟': ['鐘', 'clock', '鍾', 'family name'], '签': ['簽', 'to sign', '籤', 'label'], '赞': ['讚', 'praise', '贊', 'support'], '冲': ['衝', 'rush', '沖', 'rinse'], '尝': ['嘗', 'try', '嚐', 'taste'], '苏': ['蘇', 'family name, Suzhou', '甦', 'wake up'], '卤': ['滷', 'braised', '鹵', 'salt'], '迹': ['跡', 'trace', '蹟', 'historic site'], '脏': ['臟', 'organ', '髒', 'dirty'], '须': ['須', 'must', '鬚', 'beard'] };
/* normal in both scripts, but in copied Simplified text they are often a slip */
var TWICE = { '后': '後', '里': '裡', '准': '準', '制': '製', '松': '鬆', '余': '餘', '干': '幹', '只': '隻', '征': '徵', '云': '雲', '范': '範', '系': '係', '划': '劃', '于': '於', '采': '採' };
var HAN = /[\u3400-\u9fff\uf900-\ufaff]/;
TC.isHan = function (c) { return HAN.test(c); };
TC.hasHan = function (s) { return HAN.test(String(s || '')); };

/* returns a list of remarks: {c, kind: 'fix'|'choose'|'twice', to} */
TC.checkScript = function (text, want) {
  var out = [], seen = {};
  Array.from(String(text || '')).forEach(function (c) {
    if (seen[c]) return; seen[c] = true;
    if (want === 't') {
      if (toT[c]) out.push({ c: c, kind: 'fix', to: toT[c] });
      else if (CHOOSE[c]) out.push({ c: c, kind: 'choose', to: CHOOSE[c] });
      else if (TWICE[c]) out.push({ c: c, kind: 'twice', to: TWICE[c] });
    } else if (toS[c]) out.push({ c: c, kind: 'fix', to: toS[c] });
  });
  return out;
};
TC.fixAll = function (text, want) {
  return Array.from(String(text || '')).map(function (c) { return want === 't' ? toT[c] || c : toS[c] || c; }).join('');
};
TC.simplify = function (text) { return TC.fixAll(text, 's'); };
/* true when both texts say the same thing, character by character */
TC.sameText = function (t, s) { var n = function (x) { return TC.simplify(String(x || '').replace(/\s/g, '')); }; return n(t) === n(s); };

/* splits a Chinese name into family and given name */
TC.splitName = function (s) {
  s = String(s || '').replace(/\s/g, ''); if (!TC.hasHan(s)) return null;
  var a = Array.from(s), two = a.length > 2 && TC.doubleSurnames.indexOf(a[0] + a[1]) >= 0, n = two ? 2 : 1;
  return a.length < 2 ? null : { family: a.slice(0, n).join(''), given: a.slice(n).join('') };
};

/* ---------- job titles ---------- */
function norm(s) { return ' ' + String(s || '').toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[.,\/|()]/g, ' ').replace(/\s*&\s*/g, ' and ').replace(/\s+/g, ' ').trim().replace(/^the /, '') + ' '; }
var names = [];
TC.titles.forEach(function (t) { [t.en].concat(t.also).forEach(function (n) { names.push([norm(n), t]); var m = /\(([A-Z]{2,4})\)/.exec(n); if (m) names.push([norm(m[1]), t]); }); });
function take(state, list, where) {
  for (var i = 0; i < list.length; i++) for (var j = 0; j < list[i].en.length; j++) {
    var w = ' ' + list[i].en[j].replace(/&/g, 'and') + ' ', at = state.s.indexOf(w);
    if (at < 0 || (where === 'start' && at) || (where === 'end' && at + w.length !== state.s.length)) continue;
    state.s = (state.s.slice(0, at) + ' ' + state.s.slice(at + w.length)).replace(/\s+/g, ' ') || ' ';
    return list[i];
  }
  return null;
}
var clean = function (st) { st.s = (' ' + st.s.replace(/^ (of|for|and|in|the) /, ' ').replace(/ (of|for|and|in|the) $/, ' ') + ' ').replace(/\s+/g, ' '); };
/* returns {t, s, note, how: 'table' | 'rules'} or null */
TC.findTitle = function (en) {
  var q = norm(en), i, hit = null, same = [];
  if (q.trim() === '') return null;
  for (i = 0; i < names.length; i++) if (names[i][0] === q && !/member of the board/.test(names[i][1].en)) { hit = names[i][1]; break; }
  if (q === ' director ') same = [TC.titles.filter(function (t) { return /^Director \(member/.test(t.en); })[0]];
  if (hit) return { t: hit.t, s: hit.s, note: hit.note, how: 'table', also: same };
  /* not in the table: put it together from place, level, field and rank */
  var st = { s: q }, place = take(st, TC.places), more = place && take(st, TC.places), rank, level, field = [], a;
  if (more && place.en[0] === 'regional') place = more;
  clean(st);
  if ((a = /^ (head|director|manager|vice president|vp|supervisor|(?:assistant|associate|deputy|senior) (?:manager|director|vice president)) (?:of|for) /.exec(st.s))) { st.s = ' ' + st.s.slice(a[0].length) + a[1] + ' '; }
  if (/^ (vice president|vp|director|manager) /.test(st.s) && st.s.trim().split(' ').length > 1 && !/ (director|manager|president) $/.test(st.s)) { a = /^ (vice president|vp|director|manager) /.exec(st.s); st.s = ' ' + st.s.slice(a[0].length) + a[1] + ' '; }
  rank = take(st, TC.ranks, 'end'); if (!rank) return null;
  clean(st); level = take(st, TC.levels, 'start'); clean(st);
  var inner = / (assistant|deputy|associate|senior) $/.exec(st.s), low = null;
  if (inner) { low = take(st, TC.levels, 'end'); clean(st); }
  for (i = 0; i < 3 && st.s.trim(); i++) { a = take(st, TC.areas, 'start'); if (!a) return null; field.push(a); clean(st); }
  if (st.s.trim() || (!field.length && !place && !level && !low)) return null;
  var make = function (k) {
    var f = field.map(function (x) { return x[k]; }).join(k === 't' ? '及' : '与'), lv = level ? level[k] : '', lo = low ? low[k] : '', pre = '', mid = lo;
    if (lv === '副') mid = lv + mid; else pre = lv;
    return (place ? place[k] : '') + pre + f + mid + rank[k];
  };
  return { t: make('t'), s: make('s'), note: '', how: 'rules', also: [] };
};
TC.searchTitles = function (q) {
  q = String(q || '').toLowerCase().trim();
  return TC.titles.filter(function (t) { return !q || (t.en + ' ' + t.also.join(' ') + ' ' + t.t + ' ' + t.s).toLowerCase().indexOf(q) >= 0; });
};

/* languages: "English, some Mandarin" becomes "英語、普通話（略懂）". Returns null when a word is unknown. */
TC.langsTo = function (text, k) {
  var parts = String(text || '').toLowerCase().split(/,|;|\/| and /).map(function (x) { return x.trim(); }).filter(Boolean), out = [];
  for (var i = 0; i < parts.length; i++) {
    var st = { s: norm(parts[i].replace(/[()]/g, ' ')) }, l = take(st, TC.langs), f = l && take(st, TC.fluency);
    if (!l || st.s.trim()) return null;
    out.push(l[k] + (f ? '（' + f[k] + '）' : ''));
  }
  return out.length ? out.join('、') : null;
};
TC.degreeTo = function (text, k) { var st = { s: norm(text) }, d = take(st, TC.degrees); return d && !st.s.trim() ? d[k] : null; };
})(window.TC = window.TC || {});
;