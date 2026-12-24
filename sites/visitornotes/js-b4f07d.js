/* t2s.js */
/* VisitorNotes: Traditional to Simplified Chinese.
   Owners in Hong Kong often type Traditional characters. Notes for mainland readers use Simplified ones.
   The character pairs come from the OpenCC project (opencc-data, Apache License 2.0, https://github.com/BYVoid/OpenCC),
   cut down to single characters, plus a few forms seen on Hong Kong shop signs. */
(function (VN) {
  'use strict';
  var T = [
    '丟並乾亂亙亞佇佈佔併來侖侶侷俁係俔俠俥俬倀倆倈倉個們倖倫倲偉偑側偵偽傌傑傖傘備傢',
    '傭傯傳傴債傷傾僂僅僉僑僕僞僥僨僱價儀儁儂億儈儉儎儐儔儕儘償優儲儷儸儺儻儼兇兌兒兗',
    '內兩冊冑冪凈凍凜凱別刪剄則剋剎剗剛剝剮剴創剷劃劄劇劉劊劌劍劏劑劚勁動務勛勝勞勢勩',
    '勱勳勵勸勻匭匯匱區協卹卻卽厙厠厤厭厲厴參叄叢吒吳吶呂咼員唄唸問啓啞啟啢喎喚喪喫喬',
    '單喲嗆嗇嗊嗎嗚嗩嗶嘆嘍嘓嘔嘖嘗嘜嘩嘮嘯嘰嘵嘸嘽噁噓噚噝噠噥噦噯噲噴噸噹嚀嚇嚌嚐嚕',
    '嚙嚥嚦嚨嚮嚲嚳嚴嚶囀囁囂囅囈囉囌囑囪圇國圍園圓圖團垻埡埰執堅堊堖堝堯報場塊塋塏塒',
    '塗塚塢塤塵塹墊墜墮墰墳墶墻墾壇壋壎壓壘壙壚壜壞壟壠壢壩壪壯壺壼壽夠夢夥夾奐奧奩奪',
    '奬奮奼妝姍姦娛婁婦婭媧媯媰媼媽嫋嫗嫵嫺嫻嫿嬀嬃嬈嬋嬌嬙嬡嬤嬪嬰嬸孃孋孌孫學孿宮寀',
    '寢實寧審寫寬寵寶將專尋對導尷屆屍屓屜屢層屨屬岡峯峴島峽崍崑崗崙崢崬嵐嵗嵾嶁嶄嶇嶔',
    '嶗嶠嶢嶧嶨嶮嶸嶺嶼嶽巋巒巔巖巰巹帥師帳帶幀幃幓幗幘幟幣幫幬幷幹幾庫廁廂廄廈廎廕廚',
    '廝廟廠廡廢廣廩廬廳弒弔弳張強彆彈彌彎彔彙彠彥彫彲彿後徑從徠復徵徹恆恥悅悞悵悶悽惡',
    '惱惲惻愛愜愨愴愷愾慄態慍慘慚慟慣慤慪慫慮慳慶慺慼慾憂憊憐憑憒憖憚憤憫憮憲憶懇應懌',
    '懍懞懟懣懤懨懲懶懷懸懺懼懾戀戇戔戧戩戰戱戲戶扞拋拚挩挱挾捨捫捱捲掃掄掆掗掙掛採揀',
    '揚換揮揯損搖搗搧搵搶摑摜摟摯摳摶摺摻撈撏撐撓撝撟撣撥撫撲撳撻撾撿擁擄擇擊擋擓擔據',
    '擠擡擣擬擯擰擱擲擴擷擺擻擼擽擾攄攆攏攔攖攙攛攜攝攢攣攤攪攬敎敓敗敘敵數斂斃斆斕斬',
    '斷於旂旣昇時晉晝暈暉暘暢暫曄曆曇曉曏曖曠曨曬書會朧朮東枴柵柺査桿梔梘條梟梲棄棊棖',
    '棗棟棡棧棲棶椏椲楊楓楨業極榘榦榪榮榲榿構槍槓槤槧槨槮槳槶槼樁樂樅樑樓標樞樢樣樧樫',
    '樳樸樹樺樿橈橋機橢橫檁檉檔檜檟檢檣檮檯檳檸檻櫃櫓櫚櫛櫝櫞櫟櫥櫧櫨櫪櫫櫬櫱櫳櫸櫻欄',
    '欅權欏欒欖欞欽歎歐歟歡歲歷歸歿殘殞殤殨殫殭殮殯殰殲殺殻殼毀毆毿氂氈氌氣氫氬氳氾汎',
    '汙決沒沖況泝洩洶浹涇涗涼淒淚淥淨淩淪淵淶淺渙減渢渦測渾湊湞湧湯溈準溝溫溮溳溼滄滅',
    '滌滎滙滬滯滲滷滸滻滾滿漁漊漚漢漣漬漲漵漸漿潁潑潔潙潚潛潤潯潰潷潿澀澆澇澐澗澠澤澦',
    '澩澮澱澾濁濃濄濕濘濚濛濜濟濤濧濫濰濱濺濼濾瀂瀅瀆瀇瀉瀋瀏瀕瀘瀝瀟瀠瀦瀧瀨瀰瀲瀾灃',
    '灄灑灕灘灝灡灣灤灧灩災為烏烴無煉煒煙煢煥煩煬煱熅熒熗熱熲熾燁燈燉燒燙燜營燦燬燭燴',
    '燶燻燼燾爍爐爛爭爲爺爾牀牆牘牴牽犖犛犢犧狀狹狽猙猶猻獁獃獄獅獎獨獪獫獮獰獱獲獵獷',
    '獸獺獻獼玀現琱琺琿瑋瑒瑣瑤瑩瑪瑲璉璡璣璦璫璯環璵璸璽璿瓊瓏瓔瓚甌甕產産畝畢畫異畵',
    '當疇疊痙痠痾瘂瘋瘍瘓瘞瘡瘧瘮瘲瘺瘻療癆癇癉癒癘癟癡癢癤癥癧癩癬癭癮癰癱癲發皁皚皰',
    '皸皺盃盜盞盡監盤盧盪眞眥眾睏睜睞瞘瞜瞞瞶瞼矇矓矚矯硃硜硤硨硯碕碩碭碸確碼碽磑磚磠',
    '磣磧磯磽磾礄礎礙礦礪礫礬礱祕祿禍禎禕禡禦禪禮禰禱禿秈稅稈稏稜稟種稱穀穇穌積穎穠穡',
    '穢穩穫穭窩窪窮窯窵窶窺竄竅竇竈竊竪競筆筍筧筴箇箋箏箚節範築篋篔篠篤篩篳簀簍簑簞簡',
    '簣簫簹簽簾籃籌籔籙籛籜籟籠籤籩籪籬籮籲粵糉糝糞糧糰糲糴糶糹糾紀紂約紅紆紇紈紉紋納',
    '紐紓純紕紖紗紘紙級紛紜紝紡紬紮細紱紲紳紵紹紺紼紿絀終絃組絅絆絎結絕絛絝絞絡絢給絨',
    '絰統絲絳絶絹綁綃綆綈綉綌綏綐綑經綜綞綠綢綣綫綬維綯綰綱網綳綴綵綸綹綺綻綽綾綿緄緇',
    '緊緋緑緒緓緔緗緘緙線緝緞締緡緣緦編緩緬緯緱緲練緶緹緻緼縈縉縊縋縐縑縕縗縛縝縞縟縣',
    '縧縫縭縮縱縲縳縴縵縶縷縹總績繃繅繆繒織繕繚繞繡繢繩繪繫繭繮繯繰繳繸繹繼繽繾繿纇纈',
    '纊續纍纏纓纔纖纘纜缽罃罈罌罎罰罵罷羅羆羈羋羣羥羨義羶習翫翬翹翽耬耮聖聞聯聰聲聳聵',
    '聶職聹聽聾肅脅脈脛脣脩脫脹腎腖腡腦腫腳腸膃膕膚膞膠膩膽膾膿臉臍臏臘臚臟臠臢臥臨臺',
    '與興舉舊舖舘艙艤艦艫艱艷芻苧茲荊莊莖莢莧華菴菸萇萊萬萴萵葉葒葤葦葯葷蒐蒓蒔蒕蒞蒼',
    '蓀蓆蓋蓮蓯蓴蓽蔔蔘蔞蔣蔥蔦蔭蕁蕆蕎蕒蕓蕕蕘蕢蕩蕪蕭蕷薀薈薊薌薑薔薘薟薦薩薳薴薵薹',
    '薺藍藎藝藥藪藭藴藶藹藺蘀蘄蘆蘇蘊蘋蘚蘞蘢蘭蘺蘿虆處虛虜號虧虯蛺蛻蜆蝕蝟蝦蝨蝸螄螞',
    '螢螮螻螿蟄蟈蟎蟣蟬蟯蟲蟶蟻蠁蠅蠆蠍蠐蠑蠔蠟蠣蠨蠱蠶蠻衆衊術衕衚衛衝袞袷裊裏補裝裡',
    '製複褌褘褲褳褸褻襇襉襏襖襝襠襤襪襬襯襲襴覈見覎規覓視覘覡覥覦親覬覯覲覷覺覽覿觀觴',
    '觶觸訁訂訃計訊訌討訐訒訓訕訖託記訛訝訟訢訣訥訩訪設許訴訶診註証詁詆詎詐詒詔評詖詗',
    '詘詛詞詠詡詢詣試詩詫詬詭詮詰話該詳詵詼詿誄誅誆誇誌認誑誒誕誘誚語誠誡誣誤誥誦誨說',
    '説誰課誶誹誼誾調諂諄談諉請諍諏諑諒論諗諛諜諝諞諡諢諤諦諧諫諭諮諱諳諶諷諸諺諼諾謀',
    '謁謂謄謅謊謎謐謔謖謗謙謚講謝謠謡謨謫謬謭謳謹謾譁證譎譏譖識譙譚譜譟譫譭譯議譴護譸',
    '譽譾讀讅變讋讌讎讒讓讕讖讚讜讞谿豈豎豐豔豬豶貍貓貙貝貞貟負財貢貧貨販貪貫責貯貰貲',
    '貳貴貶買貸貺費貼貽貿賀賁賂賃賄賅資賈賊賑賒賓賕賙賚賜賞賠賡賢賣賤賦賧質賫賬賭賰賴',
    '賵賺賻購賽賾贄贅贇贈贊贋贍贏贐贓贔贖贗贛贜赬趕趙趨趲跡踐踰踴蹌蹕蹟蹠蹣蹤蹺躂躉躊',
    '躋躍躎躑躒躓躕躚躡躥躦躪軀車軋軌軍軑軒軔軛軟軤軫軲軸軹軺軻軼軾較輅輇輈載輊輒輓輔',
    '輕輛輜輝輞輟輥輦輩輪輬輯輳輸輻輼輾輿轀轂轄轅轆轉轍轎轔轟轡轢轤辦辭辮辯農迴逕這連',
    '週進遊運過達違遙遜遞遠遡適遲遶遷選遺遼邁還邇邊邏邐郟郵鄆鄉鄒鄔鄖鄧鄭鄰鄲鄴鄶鄺酇',
    '酈醃醖醜醞醟醣醫醬醱釀釁釃釅釋釐釒釓釔釕釗釘釙針釣釤釦釧釩釵釷釹釺釾鈀鈁鈃鈄鈅鈈',
    '鈉鈍鈎鈐鈑鈒鈔鈕鈞鈡鈣鈥鈦鈧鈮鈰鈳鈴鈷鈸鈹鈺鈽鈾鈿鉀鉅鉆鉈鉉鉋鉍鉑鉕鉗鉚鉛鉞鉢鉤',
    '鉦鉬鉭鉳鉶鉸鉺鉻鉿銀銃銅銍銑銓銖銘銚銛銜銠銣銥銦銨銩銪銫銬銱銳銷銹銻銼鋁鋃鋅鋇鋌',
    '鋏鋒鋙鋝鋟鋣鋤鋥鋦鋨鋩鋪鋭鋮鋯鋰鋱鋶鋸鋼錁錄錆錇錈錏錐錒錕錘錙錚錛錟錠錡錢錦錨錩',
    '錫錮錯録錳錶錸錼鍀鍁鍃鍅鍆鍇鍈鍊鍋鍍鍔鍘鍚鍛鍠鍤鍥鍩鍬鍰鍵鍶鍺鍼鍾鎂鎄鎇鎊鎌鎔鎖',
    '鎘鎚鎛鎡鎢鎣鎦鎧鎩鎪鎬鎭鎮鎰鎲鎳鎵鎶鎸鎿鏃鏇鏈鏌鏍鏐鏑鏗鏘鏜鏝鏞鏟鏡鏢鏤鏨鏰鏵鏷',
    '鏹鏺鏽鐃鐋鐐鐒鐓鐔鐘鐙鐝鐠鐥鐦鐧鐨鐫鐮鐯鐲鐳鐵鐶鐸鐺鐿鑄鑊鑌鑑鑒鑔鑕鑞鑠鑣鑥鑭鑰',
    '鑱鑲鑷鑹鑼鑽鑾鑿钁钂長門閂閃閆閈閉開閌閎閏閑閒間閔閘閡閣閤閥閨閩閫閬閭閱閲閶閹閻',
    '閼閽閾閿闃闆闇闈闊闋闌闍闐闒闓闔闕闖關闞闠闡闢闤闥陘陝陞陣陰陳陸陽隉隊階隕際隨險',
    '隯隱隴隸隻雋雖雙雛雜雞離難雲電霑霢霧霽靂靄靆靈靉靚靜靝靦靨鞏鞝鞦鞽韁韃韆韉韋韌韍',
    '韓韙韜韝韞韻響頁頂頃項順頇須頊頌頎頏預頑頒頓頗領頜頡頤頦頭頮頰頲頴頷頸頹頻頽顆題',
    '額顎顏顒顓顔願顙顛類顢顥顧顫顬顯顰顱顳顴風颭颮颯颱颳颶颸颺颻颼飀飄飆飈飛飠飢飣飥',
    '飩飪飫飭飯飱飲飴飼飽飾飿餃餄餅餈餉養餌餎餏餑餒餓餕餖餘餚餛餜餞餡館餬餱餳餵餶餷餺',
    '餼餾餿饁饃饅饈饉饊饋饌饑饒饗饜饞饢馬馭馮馱馳馴馹駁駐駑駒駔駕駘駙駛駝駟駡駢駭駰駱',
    '駸駿騁騂騅騌騍騎騏騖騙騤騧騫騭騮騰騶騷騸騾驀驁驂驃驄驅驊驌驍驏驕驗驚驛驟驢驤驥驦',
    '驪驫骯髏髒體髕髖髮鬆鬍鬚鬢鬥鬧鬨鬩鬮鬱鬹魎魘魚魛魢魨魯魴魷魺鮁鮃鮊鮋鮍鮎鮐鮑鮒鮓',
    '鮚鮜鮝鮞鮣鮦鮪鮫鮭鮮鮳鮶鮺鯀鯁鯇鯉鯊鯒鯔鯕鯖鯗鯛鯝鯡鯢鯤鯧鯨鯪鯫鯰鯴鯷鯽鯿鰁鰂鰃',
    '鰆鰈鰉鰌鰍鰏鰐鰒鰓鰛鰜鰟鰠鰣鰥鰧鰨鰩鰭鰮鰱鰲鰳鰵鰷鰹鰺鰻鰼鰾鱂鱅鱈鱉鱒鱔鱖鱗鱘鱝',
    '鱟鱠鱣鱤鱧鱨鱭鱯鱷鱸鱺鳥鳧鳩鳬鳲鳳鳴鳶鳾鴆鴇鴉鴒鴕鴛鴝鴞鴟鴣鴦鴨鴯鴰鴴鴷鴻鴿鵁鵂',
    '鵃鵐鵑鵒鵓鵜鵝鵠鵡鵪鵬鵮鵯鵰鵲鵷鵾鶄鶇鶉鶊鶓鶖鶘鶚鶡鶥鶩鶪鶬鶯鶲鶴鶹鶺鶻鶼鶿鷀鷁',
    '鷂鷄鷉鷊鷓鷖鷗鷙鷚鷥鷦鷫鷯鷲鷳鷴鷸鷹鷺鷽鸂鸇鸊鸌鸏鸕鸘鸚鸛鸝鸞鹵鹹鹺鹼鹽麗麥麩麪',
    '麫麯麴麵麼麽黃黌點黨黲黴黶黷黽黿鼂鼉鼕鼴齊齋齎齏齒齔齕齗齙齜齟齠齡齣齦齧齪齬齲齶',
    '齷龍龎龐龑龔龕龜鿁鿓敍枱潀粧糭衞衹櫈菓妳祇籐喼裇'
  ].join('');
  var S = [
    '丢并干乱亘亚伫布占并来仑侣局俣系伣侠伡私伥俩俫仓个们幸伦㑈伟㐽侧侦伪㐷杰伧伞备家',
    '佣偬传伛债伤倾偻仅佥侨仆伪侥偾雇价仪俊侬亿侩俭傤傧俦侪尽偿优储俪㑩傩傥俨凶兑儿兖',
    '内两册胄幂净冻凛凯别删刭则克刹刬刚剥剐剀创铲划札剧刘刽刿剑㓥剂㔉劲动务勋胜劳势勚',
    '劢勋励劝匀匦汇匮区协恤却即厍厕历厌厉厣参叁丛咤吴呐吕呙员呗念问启哑启唡㖞唤丧吃乔',
    '单哟呛啬唝吗呜唢哔叹喽啯呕啧尝唛哗唠啸叽哓呒啴恶嘘㖊咝哒哝哕嗳哙喷吨当咛吓哜尝噜',
    '啮咽呖咙向亸喾严嘤啭嗫嚣冁呓啰苏嘱囱囵国围园圆图团坝垭采执坚垩垴埚尧报场块茔垲埘',
    '涂冢坞埙尘堑垫坠堕坛坟垯墙垦坛垱埙压垒圹垆坛坏垄垅坜坝塆壮壶壸寿够梦伙夹奂奥奁夺',
    '奖奋姹妆姗奸娱娄妇娅娲妫㛀媪妈袅妪妩娴娴婳妫媭娆婵娇嫱嫒嬷嫔婴婶娘㛤娈孙学孪宫采',
    '寝实宁审写宽宠宝将专寻对导尴届尸屃屉屡层屦属冈峰岘岛峡崃昆岗仑峥岽岚岁㟥嵝崭岖嵚',
    '崂峤峣峄峃崄嵘岭屿岳岿峦巅岩巯卺帅师帐带帧帏㡎帼帻帜币帮帱并干几库厕厢厩厦庼荫厨',
    '厮庙厂庑废广廪庐厅弑吊弪张强别弹弥弯录汇彟彦雕彨佛后径从徕复征彻恒耻悦悮怅闷凄恶',
    '恼恽恻爱惬悫怆恺忾栗态愠惨惭恸惯悫怄怂虑悭庆㥪戚欲忧惫怜凭愦慭惮愤悯怃宪忆恳应怿',
    '懔蒙怼懑㤽恹惩懒怀悬忏惧慑恋戆戋戗戬战戯戏户捍抛拼捝挲挟舍扪挨卷扫抡㧏挜挣挂采拣',
    '扬换挥搄损摇捣扇揾抢掴掼搂挚抠抟折掺捞挦撑挠㧑挢掸拨抚扑揿挞挝捡拥掳择击挡㧟担据',
    '挤抬捣拟摈拧搁掷扩撷摆擞撸㧰扰摅撵拢拦撄搀撺携摄攒挛摊搅揽教敚败叙敌数敛毙敩斓斩',
    '断于旗既升时晋昼晕晖旸畅暂晔历昙晓向暧旷昽晒书会胧术东拐栅拐查杆栀枧条枭棁弃棋枨',
    '枣栋㭎栈栖梾桠㭏杨枫桢业极矩干杩荣榅桤构枪杠梿椠椁椮桨椢椝桩乐枞梁楼标枢㭤样榝㭴',
    '桪朴树桦椫桡桥机椭横檩柽档桧槚检樯梼台槟柠槛柜橹榈栉椟橼栎橱槠栌枥橥榇蘖栊榉樱栏',
    '榉权椤栾榄棂钦叹欧欤欢岁历归殁残殒殇㱮殚僵殓殡㱩歼杀壳壳毁殴毵牦毡氇气氢氩氲泛泛',
    '污决没冲况溯泄汹浃泾涚凉凄泪渌净凌沦渊涞浅涣减沨涡测浑凑浈涌汤沩准沟温浉涢湿沧灭',
    '涤荥汇沪滞渗卤浒浐滚满渔溇沤汉涟渍涨溆渐浆颍泼洁沩㴋潜润浔溃滗涠涩浇涝沄涧渑泽滪',
    '泶浍淀㳠浊浓㳡湿泞溁蒙浕济涛㳔滥潍滨溅泺滤澛滢渎㲿泻沈浏濒泸沥潇潆潴泷濑弥潋澜沣',
    '滠洒漓滩灏㳕湾滦滟滟灾为乌烃无炼炜烟茕焕烦炀㶽煴荧炝热颎炽烨灯炖烧烫焖营灿毁烛烩',
    '㶶熏烬焘烁炉烂争为爷尔床墙牍抵牵荦牦犊牺状狭狈狰犹狲犸呆狱狮奖独狯猃狝狞㺍获猎犷',
    '兽獭献猕猡现雕珐珲玮玚琐瑶莹玛玱琏琎玑瑷珰㻅环玙瑸玺璇琼珑璎瓒瓯瓮产产亩毕画异画',
    '当畴叠痉酸疴痖疯疡痪瘗疮疟瘆疭瘘瘘疗痨痫瘅愈疠瘪痴痒疖症疬癞癣瘿瘾痈瘫癫发皂皑疱',
    '皲皱杯盗盏尽监盘卢荡真眦众困睁睐眍䁖瞒瞆睑蒙眬瞩矫朱硁硖砗砚埼硕砀砜确码䂵硙砖硵',
    '碜碛矶硗䃅硚础碍矿砺砾矾砻秘禄祸祯祎祃御禅礼祢祷秃籼税秆䅉棱禀种称谷䅟稣积颖秾穑',
    '秽稳获穞窝洼穷窑窎窭窥窜窍窦灶窃竖竞笔笋笕䇲个笺筝札节范筑箧筼筿笃筛筚箦篓蓑箪简',
    '篑箫筜签帘篮筹䉤箓篯箨籁笼签笾簖篱箩吁粤粽糁粪粮团粝籴粜纟纠纪纣约红纡纥纨纫纹纳',
    '纽纾纯纰纼纱纮纸级纷纭纴纺䌷扎细绂绁绅纻绍绀绋绐绌终弦组䌹绊绗结绝绦绔绞络绚给绒',
    '绖统丝绛绝绢绑绡绠绨绣绤绥䌼捆经综缍绿绸绻线绶维绹绾纲网绷缀彩纶绺绮绽绰绫绵绲缁',
    '紧绯绿绪绬绱缃缄缂线缉缎缔缗缘缌编缓缅纬缑缈练缏缇致缊萦缙缢缒绉缣缊缞缚缜缟缛县',
    '绦缝缡缩纵缧䌸纤缦絷缕缥总绩绷缫缪缯织缮缭绕绣缋绳绘系茧缰缳缲缴䍁绎继缤缱䍀颣缬',
    '纩续累缠缨才纤缵缆钵䓨坛罂坛罚骂罢罗罴羁芈群羟羡义膻习玩翚翘翙耧耢圣闻联聪声耸聩',
    '聂职聍听聋肃胁脉胫唇修脱胀肾胨脶脑肿脚肠腽腘肤䏝胶腻胆脍脓脸脐膑腊胪脏脔臜卧临台',
    '与兴举旧铺馆舱舣舰舻艰艳刍苎兹荆庄茎荚苋华庵烟苌莱万荝莴叶荭荮苇药荤搜莼莳蒀莅苍',
    '荪席盖莲苁莼荜卜参蒌蒋葱茑荫荨蒇荞荬芸莸荛蒉荡芜萧蓣蕰荟蓟芗姜蔷荙莶荐萨䓕苧䓓苔',
    '荠蓝荩艺药薮䓖蕴苈蔼蔺萚蕲芦苏蕴苹藓蔹茏兰蓠萝蔂处虚虏号亏虬蛱蜕蚬蚀猬虾虱蜗蛳蚂',
    '萤䗖蝼螀蛰蝈螨虮蝉蛲虫蛏蚁蚃蝇虿蝎蛴蝾蚝蜡蛎蟏蛊蚕蛮众蔑术同胡卫冲衮夹袅里补装里',
    '制复裈袆裤裢褛亵裥裥袯袄裣裆褴袜摆衬袭襕核见觃规觅视觇觋觍觎亲觊觏觐觑觉览觌观觞',
    '觯触讠订讣计讯讧讨讦讱训讪讫托记讹讶讼䜣诀讷讻访设许诉诃诊注证诂诋讵诈诒诏评诐诇',
    '诎诅词咏诩询诣试诗诧诟诡诠诘话该详诜诙诖诔诛诓夸志认诳诶诞诱诮语诚诫诬误诰诵诲说',
    '说谁课谇诽谊訚调谄谆谈诿请诤诹诼谅论谂谀谍谞谝谥诨谔谛谐谏谕咨讳谙谌讽诸谚谖诺谋',
    '谒谓誊诌谎谜谧谑谡谤谦谥讲谢谣谣谟谪谬谫讴谨谩哗证谲讥谮识谯谭谱噪谵毁译议谴护诪',
    '誉谫读谉变詟䜩雠谗让谰谶赞谠谳溪岂竖丰艳猪豮狸猫䝙贝贞贠负财贡贫货贩贪贯责贮贳赀',
    '贰贵贬买贷贶费贴贻贸贺贲赂赁贿赅资贾贼赈赊宾赇赒赉赐赏赔赓贤卖贱赋赕质赍账赌䞐赖',
    '赗赚赙购赛赜贽赘赟赠赞赝赡赢赆赃赑赎赝赣赃赪赶赵趋趱迹践逾踊跄跸迹跖蹒踪跷跶趸踌',
    '跻跃䟢踯跞踬蹰跹蹑蹿躜躏躯车轧轨军轪轩轫轭软轷轸轱轴轵轺轲轶轼较辂辁辀载轾辄挽辅',
    '轻辆辎辉辋辍辊辇辈轮辌辑辏输辐辒辗舆辒毂辖辕辘转辙轿辚轰辔轹轳办辞辫辩农回径这连',
    '周进游运过达违遥逊递远溯适迟绕迁选遗辽迈还迩边逻逦郏邮郓乡邹邬郧邓郑邻郸邺郐邝酂',
    '郦腌酝丑酝蒏糖医酱酦酿衅酾酽释厘钅钆钇钌钊钉钋针钓钐扣钏钒钗钍钕钎䥺钯钫钘钭钥钚',
    '钠钝钩钤钣钑钞钮钧钟钙钬钛钪铌铈钶铃钴钹铍钰钸铀钿钾巨钻铊铉铇铋铂钷钳铆铅钺钵钩',
    '钲钼钽锫铏铰铒铬铪银铳铜铚铣铨铢铭铫铦衔铑铷铱铟铵铥铕铯铐铞锐销锈锑锉铝锒锌钡铤',
    '铗锋铻锊锓铘锄锃锔锇铓铺锐铖锆锂铽锍锯钢锞录锖锫锩铔锥锕锟锤锱铮锛锬锭锜钱锦锚锠',
    '锡锢错录锰表铼镎锝锨锪钫钔锴锳炼锅镀锷铡钖锻锽锸锲锘锹锾键锶锗针钟镁锿镅镑镰镕锁',
    '镉锤镈镃钨蓥镏铠铩锼镐镇镇镒镋镍镓鿔镌镎镞旋链镆镙镠镝铿锵镗镘镛铲镜镖镂錾镚铧镤',
    '镪䥽锈铙铴镣铹镦镡钟镫镢镨䦅锎锏镄镌镰䦃镯镭铁镮铎铛镱铸镬镔鉴鉴镲锧镴铄镳镥镧钥',
    '镵镶镊镩锣钻銮凿镢镋长门闩闪闫闬闭开闶闳闰闲闲间闵闸阂阁合阀闺闽阃阆闾阅阅阊阉阎',
    '阏阍阈阌阒板暗闱阔阕阑阇阗阘闿阖阙闯关阚阓阐辟阛闼陉陕升阵阴陈陆阳陧队阶陨际随险',
    '陦隐陇隶只隽虽双雏杂鸡离难云电沾霡雾霁雳霭叇灵叆靓静靔腼靥巩绱秋鞒缰鞑千鞯韦韧韨',
    '韩韪韬鞲韫韵响页顶顷项顺顸须顼颂颀颃预顽颁顿颇领颌颉颐颏头颒颊颋颕颔颈颓频颓颗题',
    '额颚颜颙颛颜愿颡颠类颟颢顾颤颥显颦颅颞颧风飐飑飒台刮飓飔飏飖飕飗飘飙飚飞饣饥饤饦',
    '饨饪饫饬饭飧饮饴饲饱饰饳饺饸饼糍饷养饵饹饻饽馁饿馂饾余肴馄馃饯馅馆糊糇饧喂馉馇馎',
    '饩馏馊馌馍馒馐馑馓馈馔饥饶飨餍馋馕马驭冯驮驰驯驲驳驻驽驹驵驾骀驸驶驼驷骂骈骇骃骆',
    '骎骏骋骍骓骔骒骑骐骛骗骙䯄骞骘骝腾驺骚骟骡蓦骜骖骠骢驱骅骕骁骣骄验惊驿骤驴骧骥骦',
    '骊骉肮髅脏体髌髋发松胡须鬓斗闹哄阋阄郁鬶魉魇鱼鱽鱾鲀鲁鲂鱿鲄鲅鲆鲌鲉鲏鲇鲐鲍鲋鲊',
    '鲒鲘鲞鲕䲟鲖鲔鲛鲑鲜鲓鲪鲝鲧鲠鲩鲤鲨鲬鲻鲯鲭鲞鲷鲴鲱鲵鲲鲳鲸鲮鲰鲶鲺鳀鲫鳊鳈鲗鳂',
    '䲠鲽鳇䲡鳅鲾鳄鳆鳃鳁鳒鳑鳋鲥鳏䲢鳎鳐鳍鳁鲢鳌鳓鳘鲦鲣鲹鳗鳛鳔鳉鳙鳕鳖鳟鳝鳜鳞鲟鲼',
    '鲎鲙鳣鳡鳢鲿鲚鳠鳄鲈鲡鸟凫鸠凫鸤凤鸣鸢䴓鸩鸨鸦鸰鸵鸳鸲鸮鸱鸪鸯鸭鸸鸹鸻䴕鸿鸽䴔鸺',
    '鸼鹀鹃鹆鹁鹈鹅鹄鹉鹌鹏鹐鹎雕鹊鹓鹍䴖鸫鹑鹒鹋鹙鹕鹗鹖鹛鹜䴗鸧莺鹟鹤鹠鹡鹘鹣鹚鹚鹢',
    '鹞鸡䴘鹝鹧鹥鸥鸷鹨鸶鹪鹔鹩鹫鹇鹇鹬鹰鹭鸴㶉鹯䴙鹱鹲鸬鹴鹦鹳鹂鸾卤咸鹾碱盐丽麦麸面',
    '面曲曲面么么黄黉点党黪霉黡黩黾鼋鼌鼍冬鼹齐斋赍齑齿龀龁龂龅龇龃龆龄出龈啮龊龉龋腭',
    '龌龙厐庞䶮龚龛龟䜤鿒叙台潨妆粽卫只凳果你只藤箱恤'
  ].join('');
  var map = new Map(), i;
  for (i = 0; i < T.length; i++) map.set(T[i], S[i]);

  // words that a character by character change would get wrong
  var KEEP = ['乾坤', '乾隆', '瞭望', '慰藉', '狼藉'];
  var FIX = [['憑藉', '凭借'], ['藉口', '借口'], ['藉此', '借此'], ['瞭解', '了解'], ['明瞭', '明了'], ['手鍊', '手链'], ['拉鍊', '拉链'], ['彷彿', '仿佛'], ['傢俱', '家具'], ['反覆', '反复'], ['回覆', '回复'], ['答覆', '答复'], ['著住', '着住']];

  VN.toSimplified = function (text) {
    var s = String(text == null ? '' : text), hold = [];
    KEEP.forEach(function (w, k) { if (s.indexOf(w) > -1) { s = s.split(w).join('\uE000' + k + '\uE001'); hold.push(k); } });
    FIX.forEach(function (p) { if (s.indexOf(p[0]) > -1) s = s.split(p[0]).join(p[1]); });
    var out = '';
    for (var j = 0; j < s.length; j++) out += map.has(s[j]) ? map.get(s[j]) : s[j];
    // 著 stays in 著名, 著作, 名著, 显著; elsewhere it is the particle 着
    out = out.replace(/(名|显|原|专|卓|译|巨|论|土)?著(名|作|称|书|者|述|录)?/g, function (all, a, b) { return a || b ? all : '着'; });
    return out.replace(/\uE000(\d+)\uE001/g, function (_, k) { return KEEP[+k]; });
  };

  // which characters in a text are Traditional forms? (each one once)
  VN.traditionalIn = function (text) {
    var seen = [], s = String(text == null ? '' : text);
    for (var j = 0; j < s.length; j++) if (map.has(s[j]) && seen.indexOf(s[j]) < 0) seen.push(s[j]);
    return seen;
  };

  VN.hasChinese = function (text) { return /[\u3400-\u9fff]/.test(String(text || '')); };
})(window.VN = window.VN || {});
;
/* net.js */
/* VisitorNotes: Hong Kong's railway as a small network, and the way from the border to a station.
   Only the order of the stations is stored here. There are no travel times, because we cannot check them.
   Station and line names are plain facts; the drawing style is our own. */
(function (VN) {
  'use strict';

  /* ---------- stations: code, Simplified Chinese, English ---------- */
  var NAMES = {
    KET: ['坚尼地城', 'Kennedy Town'], HKU: ['香港大学', 'HKU'], SYP: ['西营盘', 'Sai Ying Pun'], SHW: ['上环', 'Sheung Wan'],
    CEN: ['中环', 'Central'], ADM: ['金钟', 'Admiralty'], WAC: ['湾仔', 'Wan Chai'], CAB: ['铜锣湾', 'Causeway Bay'],
    TIH: ['天后', 'Tin Hau'], FOH: ['炮台山', 'Fortress Hill'], NOP: ['北角', 'North Point'], QUB: ['鲗鱼涌', 'Quarry Bay'],
    TAK: ['太古', 'Tai Koo'], SWH: ['西湾河', 'Sai Wan Ho'], SKW: ['筲箕湾', 'Shau Kei Wan'], HFC: ['杏花邨', 'Heng Fa Chuen'], CHW: ['柴湾', 'Chai Wan'],
    TST: ['尖沙咀', 'Tsim Sha Tsui'], JOR: ['佐敦', 'Jordan'], YMT: ['油麻地', 'Yau Ma Tei'], MOK: ['旺角', 'Mong Kok'],
    PRE: ['太子', 'Prince Edward'], SSP: ['深水埗', 'Sham Shui Po'], CSW: ['长沙湾', 'Cheung Sha Wan'], LCK: ['荔枝角', 'Lai Chi Kok'],
    MEF: ['美孚', 'Mei Foo'], LAK: ['荔景', 'Lai King'], KWF: ['葵芳', 'Kwai Fong'], KWH: ['葵兴', 'Kwai Hing'], TWH: ['大窝口', 'Tai Wo Hau'], TSW: ['荃湾', 'Tsuen Wan'],
    WHA: ['黄埔', 'Whampoa'], HOM: ['何文田', 'Ho Man Tin'], SKM: ['石硖尾', 'Shek Kip Mei'], KOT: ['九龙塘', 'Kowloon Tong'], LOF: ['乐富', 'Lok Fu'],
    WTS: ['黄大仙', 'Wong Tai Sin'], DIH: ['钻石山', 'Diamond Hill'], CHH: ['彩虹', 'Choi Hung'], KOB: ['九龙湾', 'Kowloon Bay'], NTK: ['牛头角', 'Ngau Tau Kok'],
    KWT: ['观塘', 'Kwun Tong'], LAT: ['蓝田', 'Lam Tin'], YAT: ['油塘', 'Yau Tong'], TIK: ['调景岭', 'Tiu Keng Leng'],
    TKO: ['将军澳', 'Tseung Kwan O'], HAH: ['坑口', 'Hang Hau'], POA: ['宝琳', 'Po Lam'], LHP: ['康城', 'LOHAS Park'],
    HOK: ['香港', 'Hong Kong'], KOW: ['九龙', 'Kowloon'], OLY: ['奥运', 'Olympic'], NAC: ['南昌', 'Nam Cheong'], TSY: ['青衣', 'Tsing Yi'],
    SUN: ['欣澳', 'Sunny Bay'], TUC: ['东涌', 'Tung Chung'], DIS: ['迪士尼', 'Disneyland Resort'], AIR: ['机场', 'Airport'],
    EXC: ['会展', 'Exhibition Centre'], HUH: ['红磡', 'Hung Hom'], MKK: ['旺角东', 'Mong Kok East'], TAW: ['大围', 'Tai Wai'], SHT: ['沙田', 'Sha Tin'],
    FOT: ['火炭', 'Fo Tan'], UNI: ['大学', 'University'], TAP: ['大埔墟', 'Tai Po Market'], TWO: ['太和', 'Tai Wo'], FAN: ['粉岭', 'Fanling'],
    SHS: ['上水', 'Sheung Shui'], LOW: ['罗湖', 'Lo Wu'], LMC: ['落马洲', 'Lok Ma Chau'],
    WKS: ['乌溪沙', 'Wu Kai Sha'], MOS: ['马鞍山', 'Ma On Shan'], HEO: ['恒安', 'Heng On'], TSH: ['大水坑', 'Tai Shui Hang'], SHM: ['石门', 'Shek Mun'],
    CIO: ['第一城', 'City One'], STW: ['沙田围', 'Sha Tin Wai'], CKT: ['车公庙', 'Che Kung Temple'], HIK: ['显径', 'Hin Keng'], KAT: ['启德', 'Kai Tak'],
    SUW: ['宋皇台', 'Sung Wong Toi'], TKW: ['土瓜湾', 'To Kwa Wan'], ETS: ['尖东', 'East Tsim Sha Tsui'], AUS: ['柯士甸', 'Austin'],
    TWW: ['荃湾西', 'Tsuen Wan West'], KSR: ['锦上路', 'Kam Sheung Road'], YUL: ['元朗', 'Yuen Long'], LOP: ['朗屏', 'Long Ping'],
    TIS: ['天水围', 'Tin Shui Wai'], SIH: ['兆康', 'Siu Hong'], TUM: ['屯门', 'Tuen Mun'],
    OCP: ['海洋公园', 'Ocean Park'], WCH: ['黄竹坑', 'Wong Chuk Hang'], LET: ['利东', 'Lei Tung'], SOH: ['海怡半岛', 'South Horizons']
  };

  /* ---------- lines: stations in order; a number after a station is how long the next hop feels (1 = normal) ---------- */
  var LINES = {
    ISL: { zh: '港岛线', en: 'Island line', run: 'KET HKU SYP SHW CEN ADM WAC CAB TIH FOH NOP QUB TAK SWH SKW HFC CHW' },
    TWL: { zh: '荃湾线', en: 'Tsuen Wan line', run: 'CEN ADM:1.5 TST JOR YMT MOK PRE SSP CSW LCK MEF LAK KWF KWH TWH TSW' },
    KTL: { zh: '观塘线', en: 'Kwun Tong line', run: 'WHA HOM:1.5 YMT MOK PRE SKM KOT LOF WTS DIH CHH KOB NTK KWT LAT YAT TIK' },
    TKL: { zh: '将军澳线', en: 'Tseung Kwan O line', run: 'NOP QUB:2 YAT TIK TKO HAH POA', branch: 'TKO:1.5 LHP' },
    TCL: { zh: '东涌线', en: 'Tung Chung line', run: 'HOK:1.5 KOW OLY NAC:1.5 LAK:1.5 TSY:4 SUN:2.5 TUC' },
    DRL: { zh: '迪士尼线', en: 'Disneyland Resort line', run: 'SUN:2 DIS' },
    EAL: { zh: '东铁线', en: 'East Rail line', run: 'ADM EXC:2 HUH:1.5 MKK:1.5 KOT:2.5 TAW:1.5 SHT FOT:1.5 UNI:2.5 TAP TWO:2 FAN SHS:2 LOW', branch: 'SHS:3 LMC' },
    TML: { zh: '屯马线', en: 'Tuen Ma line', run: 'WKS MOS HEO TSH SHM CIO STW CKT TAW HIK:1.5 DIH KAT SUW TKW HOM HUH ETS AUS NAC:1.5 MEF:2.5 TWW:5 KSR:2 YUL LOP TIS:1.5 SIH TUM' },
    SIL: { zh: '南港岛线', en: 'South Island line', run: 'ADM:2 OCP WCH LET SOH' },
    AEL: { zh: '机场快线', en: 'Airport Express', run: 'HOK:1.5 KOW:4 TSY:6 AIR', only: 'air' }
  };

  /* ---------- where visitors arrive ---------- */
  var STARTS = {
    wk: { zh: '香港西九龙站', en: 'West Kowloon station', by: 'High-speed train', byZh: '高铁', fromZh: '高铁站', fromEn: 'the high-speed train', walk: { AUS: 1.5, KOW: 2.5, JOR: 6.5 } },
    lw: { zh: '罗湖口岸', en: 'Lo Wu border', by: 'Lo Wu border', byZh: '过关', fromZh: '罗湖口岸', fromEn: 'the Lo Wu border', at: 'LOW' },
    lmc: { zh: '福田口岸', en: 'Futian Port', by: 'Futian Port (Lok Ma Chau)', byZh: '过关', fromZh: '福田口岸', fromEn: 'Futian Port', at: 'LMC' },
    air: { zh: '香港国际机场', en: 'Hong Kong Airport', by: 'Airport', byZh: '飞机', fromZh: '机场', fromEn: 'the airport', at: 'AIR' }
  };

  // two pairs of stations joined by an indoor walkway
  var LINKS = [['HOK', 'CEN', 4.5], ['TST', 'ETS', 3]];
  var CHANGE = 2.5;

  /* ---------- build the graph once ---------- */
  var edges = {}; // edges[station] = [{to, line, cost}]
  var order = {}; // order[line] = [[codes of the main run], [codes of the branch]]
  function add(a, b, line, cost) { (edges[a] = edges[a] || []).push({ to: b, line: line, cost: cost }); }
  Object.keys(LINES).forEach(function (id) {
    order[id] = [];
    [LINES[id].run, LINES[id].branch].forEach(function (run) {
      if (!run) return;
      var seq = run.split(' ').map(function (s) { var p = s.split(':'); return { c: p[0], w: p[1] ? +p[1] : 1 }; });
      order[id].push(seq.map(function (s) { return s.c; }));
      for (var i = 0; i < seq.length - 1; i++) { add(seq[i].c, seq[i + 1].c, id, seq[i].w); add(seq[i + 1].c, seq[i].c, id, seq[i].w); }
    });
  });
  LINKS.forEach(function (l) { add(l[0], l[1], 'walk', l[2]); add(l[1], l[0], 'walk', l[2]); });

  function station(code) { var n = NAMES[code]; return n ? { code: code, zh: n[0], en: n[1] } : null; }

  // the platform sign to follow: the last station(s) in the direction of travel
  function direction(line, from, to) {
    var o = order[line], main = o[0], br = o[1], end;
    if (br && br.indexOf(to) > 0) end = [br[br.length - 1]];
    else {
      var a = main.indexOf(from), b = main.indexOf(to);
      if (a < 0) a = main.indexOf(br[0]);          // coming off the branch
      if (b < a) end = [main[0]];
      else {
        end = [main[main.length - 1]];
        // before the fork both trains will do
        if (br && b <= main.indexOf(br[0])) end.push(br[br.length - 1]);
      }
    }
    return { zh: end.map(function (c) { return NAMES[c][0]; }).join('或'), en: end.map(function (c) { return NAMES[c][1]; }).join(' or ') };
  }

  /* ---------- shortest sensible way from a start to a station ---------- */
  function route(startId, target) {
    var S = STARTS[startId] || STARTS.wk, best = {}, queue = [];
    if (!NAMES[target]) return null;
    function push(st, line, cost, prev, step) {
      var k = st + '|' + line;
      if (best[k] && best[k].cost <= cost) return;
      best[k] = { st: st, line: line, cost: cost, prev: prev, step: step, done: false };
      queue.push(best[k]);
    }
    if (S.at) push(S.at, '', 0, null, { t: 'start' });
    else Object.keys(S.walk).forEach(function (c) { push(c, '', S.walk[c], null, { t: 'startwalk', to: c }); });
    var end = null;
    while (queue.length) {
      queue.sort(function (a, b) { return a.cost - b.cost; });
      var n = queue.shift();
      if (n.done || best[n.st + '|' + n.line] !== n) continue;
      n.done = true;
      if (n.st === target) { end = n; break; }
      (edges[n.st] || []).forEach(function (e) {
        if (LINES[e.line] && LINES[e.line].only && LINES[e.line].only !== startId) return;
        if (e.line === 'walk') return push(e.to, 'walk', n.cost + e.cost, n, { t: 'link', from: n.st, to: e.to });
        var change = n.line && n.line !== 'walk' && n.line !== e.line ? CHANGE : 0;
        push(e.to, e.line, n.cost + e.cost + change, n, { t: 'ride', line: e.line, from: n.st, to: e.to });
      });
    }
    if (!end) return null;
    var steps = [], p = end;
    while (p) { steps.unshift(p.step); p = p.prev; }
    // join single hops on the same line into one ride
    var legs = [];
    steps.forEach(function (s) {
      var last = legs[legs.length - 1];
      if (s.t === 'startwalk') legs.push({ t: 'startwalk', to: station(s.to) });
      else if (s.t === 'link') legs.push({ t: 'link', from: station(s.from), to: station(s.to) });
      else if (s.t === 'ride') {
        if (last && last.t === 'ride' && last.line === s.line) { last.to = station(s.to); last.stops++; }
        else legs.push({ t: 'ride', line: s.line, zh: LINES[s.line].zh, en: LINES[s.line].en, from: station(s.from), to: station(s.to), stops: 1 });
      }
    });
    var rides = legs.filter(function (l) { return l.t === 'ride'; });
    rides.forEach(function (l) { l.dir = direction(l.line, l.from.code, l.to.code); });
    // the stations a visitor has to notice: where they get on, where they change, where they get off
    var nodes = [], first = legs[0];
    if (S.at) nodes.push({ st: station(S.at), role: 'on' });
    else nodes.push({ st: first.to, role: 'on' });
    rides.forEach(function (r, i) {
      var li = legs.indexOf(r), next = legs[li + 1];
      nodes.push({ st: r.to, role: i === rides.length - 1 && !next ? 'off' : 'change', stops: r.stops, line: r });
      if (next && next.t === 'link') nodes.push({ st: next.to, role: i === rides.length - 1 ? 'off' : 'change', link: true });
    });
    if (nodes.length === 1) nodes[0].role = 'off';
    return {
      start: startId in STARTS ? startId : 'wk', from: S, to: station(target), legs: legs, nodes: nodes,
      stops: rides.reduce(function (n, r) { return n + r.stops; }, 0), rides: rides.length, changes: Math.max(0, rides.length - 1)
    };
  }

  /* ---------- districts: id, Simplified Chinese, English, usual station ---------- */
  var D = [
    ['Hong Kong Island'],
    ['central', '中环', 'Central', 'CEN'], ['sheungwan', '上环', 'Sheung Wan', 'SHW'], ['syp', '西营盘', 'Sai Ying Pun', 'SYP'], ['ktown', '坚尼地城', 'Kennedy Town', 'KET'],
    ['peak', '山顶', 'The Peak', 'CEN'], ['admiralty', '金钟', 'Admiralty', 'ADM'], ['wanchai', '湾仔', 'Wan Chai', 'WAC'], ['cwb', '铜锣湾', 'Causeway Bay', 'CAB'],
    ['taihang', '大坑', 'Tai Hang', 'TIH'], ['tinhau', '天后', 'Tin Hau', 'TIH'], ['northpoint', '北角', 'North Point', 'NOP'], ['quarrybay', '鲗鱼涌', 'Quarry Bay', 'QUB'],
    ['taikoo', '太古', 'Tai Koo', 'TAK'], ['saiwanho', '西湾河', 'Sai Wan Ho', 'SWH'], ['skw', '筲箕湾', 'Shau Kei Wan', 'SKW'], ['chaiwan', '柴湾', 'Chai Wan', 'CHW'],
    ['wch', '黄竹坑', 'Wong Chuk Hang', 'WCH'], ['aberdeen', '香港仔', 'Aberdeen', 'WCH'], ['apleichau', '鸭脷洲', 'Ap Lei Chau', 'LET'], ['stanley', '赤柱', 'Stanley', 'CEN'], ['sheko', '石澳', 'Shek O', 'SKW'],
    ['Kowloon'],
    ['tst', '尖沙咀', 'Tsim Sha Tsui', 'TST'], ['westkowloon', '西九龙', 'West Kowloon', 'KOW'], ['jordan', '佐敦', 'Jordan', 'JOR'], ['ymt', '油麻地', 'Yau Ma Tei', 'YMT'],
    ['mongkok', '旺角', 'Mong Kok', 'MOK'], ['princeedward', '太子', 'Prince Edward', 'PRE'], ['ssp', '深水埗', 'Sham Shui Po', 'SSP'], ['skm', '石硖尾', 'Shek Kip Mei', 'SKM'],
    ['csw', '长沙湾', 'Cheung Sha Wan', 'CSW'], ['lck', '荔枝角', 'Lai Chi Kok', 'LCK'], ['meifoo', '美孚', 'Mei Foo', 'MEF'], ['kowloontong', '九龙塘', 'Kowloon Tong', 'KOT'],
    ['kowlooncity', '九龙城', 'Kowloon City', 'SUW'], ['wts', '黄大仙', 'Wong Tai Sin', 'WTS'], ['diamondhill', '钻石山', 'Diamond Hill', 'DIH'], ['kaitak', '启德', 'Kai Tak', 'KAT'],
    ['tkw', '土瓜湾', 'To Kwa Wan', 'TKW'], ['hunghom', '红磡', 'Hung Hom', 'HUH'], ['whampoa', '黄埔', 'Whampoa', 'WHA'], ['homantin', '何文田', 'Ho Man Tin', 'HOM'],
    ['kowloonbay', '九龙湾', 'Kowloon Bay', 'KOB'], ['ngautaukok', '牛头角', 'Ngau Tau Kok', 'NTK'], ['kwuntong', '观塘', 'Kwun Tong', 'KWT'], ['leiyuemun', '鲤鱼门', 'Lei Yue Mun', 'YAT'],
    ['New Territories'],
    ['tsuenwan', '荃湾', 'Tsuen Wan', 'TSW'], ['kwaifong', '葵芳', 'Kwai Fong', 'KWF'], ['tsingyi', '青衣', 'Tsing Yi', 'TSY'], ['shatin', '沙田', 'Sha Tin', 'SHT'],
    ['taiwai', '大围', 'Tai Wai', 'TAW'], ['fotan', '火炭', 'Fo Tan', 'FOT'], ['maonshan', '马鞍山', 'Ma On Shan', 'MOS'], ['taipo', '大埔', 'Tai Po', 'TAP'],
    ['fanling', '粉岭', 'Fanling', 'FAN'], ['sheungshui', '上水', 'Sheung Shui', 'SHS'], ['yuenlong', '元朗', 'Yuen Long', 'YUL'], ['tsw', '天水围', 'Tin Shui Wai', 'TIS'],
    ['tuenmun', '屯门', 'Tuen Mun', 'TUM'], ['saikung', '西贡', 'Sai Kung', 'HAH'], ['tko', '将军澳', 'Tseung Kwan O', 'TKO'],
    ['Islands'],
    ['tungchung', '东涌', 'Tung Chung', 'TUC'], ['taio', '大澳', 'Tai O', 'TUC'], ['muiwo', '梅窝', 'Mui Wo', 'CEN'], ['cheungchau', '长洲', 'Cheung Chau', 'CEN'],
    ['lamma', '南丫岛', 'Lamma Island', 'CEN'], ['pengchau', '坪洲', 'Peng Chau', 'CEN'], ['db', '愉景湾', 'Discovery Bay', 'SUN']
  ];
  var districts = [], byId = {}, region = '';
  D.forEach(function (d) {
    if (d.length === 1) { region = d[0]; return; }
    var o = { id: d[0], zh: d[1], en: d[2], st: d[3], region: region };
    districts.push(o); byId[o.id] = o;
  });

  VN.net = {
    station: station, route: route, starts: STARTS, lines: LINES,
    stations: Object.keys(NAMES).filter(function (c) { return c !== 'AIR' && c !== 'LOW' && c !== 'LMC'; }).map(station).sort(function (a, b) { return a.en < b.en ? -1 : 1; }),
    districts: districts, district: function (id) { return byId[id] || null; }
  };
})(window.VN = window.VN || {});
;
/* words.js */
/* VisitorNotes: a word list, English to Simplified Chinese, for the things people come for.
   A name is translated only if every word in it is known. Otherwise the owner's own words are kept and the page says so.
   English puts the describing word first and so does Chinese, which is why joining works: "osmanthus" + "latte" = 桂花拿铁. */
(function (VN) {
  'use strict';
  var LIST = [
    // coffee, tea and other drinks
    'coffee=咖啡; latte=拿铁; cappuccino=卡布奇诺; flat white=澳白; americano=美式咖啡; espresso=意式浓缩; mocha=摩卡; piccolo=短笛拿铁',
    'pour over=手冲咖啡; pour over coffee=手冲咖啡; hand drip coffee=手冲咖啡; hand drip=手冲咖啡; drip coffee=滴滤咖啡; filter coffee=滤泡咖啡; cold brew=冷萃咖啡; cold brew coffee=冷萃咖啡; dirty=Dirty咖啡; long black=长黑咖啡; decaf=低因',
    'iced latte=冰拿铁; iced coffee=冰咖啡; hot chocolate=热巧克力; matcha=抹茶; hojicha=焙茶; chai=印度香料茶; tea=茶; green tea=绿茶; black tea=红茶; oolong tea=乌龙茶; oolong=乌龙; jasmine tea=茉莉花茶; milk tea=奶茶; hong kong milk tea=港式奶茶; silk stocking milk tea=丝袜奶茶; bubble tea=珍珠奶茶; fruit tea=水果茶; herbal tea=凉茶; flower tea=花茶',
    'lemon tea=柠檬茶; iced lemon tea=冻柠茶; lemon coffee=柠檬咖啡; lemonade=柠檬水; yuanyang=鸳鸯; yuenyeung=鸳鸯; yin yang=鸳鸯; ovaltine=阿华田; soy milk=豆浆; soya milk=豆浆; juice=果汁; orange juice=橙汁; smoothie=奶昔; milkshake=奶昔; soda=苏打水; sparkling water=气泡水; coconut water=椰子水; sugarcane juice=甘蔗汁; oat milk=燕麦奶; tonic=汤力水; espresso tonic=汤力浓缩咖啡; coffee tasting=咖啡品鉴; tea tasting=品茶',
    // breakfast, bread, cake
    'toast=吐司; french toast=西多士; egg=鸡蛋; scrambled eggs=滑蛋; scrambled egg=滑蛋; fried egg=煎蛋; poached egg=水波蛋; omelette=煎蛋卷; sandwich=三明治; toastie=热压三明治; bagel=贝果; croissant=可颂; almond croissant=杏仁可颂; bun=包; pineapple bun=菠萝包; cocktail bun=鸡尾包; egg tart=蛋挞; bread=面包; sourdough=酸面包; sourdough bread=酸面包; baguette=法棍; brioche=布里欧修; focaccia=佛卡夏; pastry=酥皮点心; danish=丹麦酥; salt bread=盐面包; shio pan=盐面包; roll=卷; cinnamon roll=肉桂卷; swiss roll=瑞士卷; scone=司康; muffin=玛芬; cookie=曲奇; biscuit=饼干; brownie=布朗尼; financier=费南雪; canele=可露丽; madeleine=玛德琳; macaron=马卡龙; donut=甜甜圈; doughnut=甜甜圈',
    'cake=蛋糕; cheesecake=芝士蛋糕; basque cheesecake=巴斯克芝士蛋糕; chiffon cake=戚风蛋糕; mille crepe=千层蛋糕; mille crepe cake=千层蛋糕; tiramisu=提拉米苏; tart=挞; pie=派; apple pie=苹果派; pudding=布丁; panna cotta=意式奶冻; mousse=慕斯; souffle=舒芙蕾; pancake=松饼; souffle pancake=舒芙蕾松饼; waffle=华夫饼; crepe=可丽饼; cake of the day=今日蛋糕; ice cream=冰淇淋; gelato=意式冰淇淋; soft serve=软冰淇淋; shaved ice=刨冰; dessert=甜品; affogato=阿芙佳朵; jelly=果冻; parfait=芭菲; mochi=麻薯; birthday cake=生日蛋糕',
    // Hong Kong sweets and street food
    'egg waffle=鸡蛋仔; eggette=鸡蛋仔; bubble waffle=鸡蛋仔; mango pomelo sago=杨枝甘露; sago=西米露; tofu pudding=豆腐花; beancurd dessert=豆腐花; double skin milk=双皮奶; steamed milk pudding=炖奶; ginger milk=姜撞奶; ginger milk curd=姜撞奶; red bean soup=红豆沙; black sesame soup=芝麻糊; sesame soup=芝麻糊; walnut soup=核桃糊; sweet soup=糖水; glutinous rice balls=汤圆; put chai ko=钵仔糕; egg roll=蛋卷; fish ball=鱼蛋; curry fish ball=咖喱鱼蛋; siu mai=烧卖; stinky tofu=臭豆腐; pan fried bun=生煎包',
    // meals
    'noodle=面; noodles=面; noodle soup=汤面; wonton=云吞; wonton noodle=云吞面; wonton noodles=云吞面; beef brisket=牛腩; beef brisket noodles=牛腩面; beef noodles=牛肉面; dry noodles=捞面; cart noodles=车仔面; rice noodle=米粉; rice noodles=米粉; rice noodle roll=肠粉; cheung fun=肠粉; beef ho fun=干炒牛河; beef chow fun=干炒牛河; ramen=拉面; udon=乌冬面; soba=荞麦面; tonkotsu ramen=豚骨拉面; instant noodles=公仔面; macaroni=通心粉; macaroni soup=汤通心粉; pasta=意面; spaghetti=意面; carbonara=培根蛋面; lasagna=千层面; gnocchi=意式土豆团子; risotto=意式烩饭; pizza=披萨; burger=汉堡; steak=牛排; fries=薯条; salad=沙拉; soup=汤; fish and chips=炸鱼薯条; fried chicken=炸鸡; roast chicken=烤鸡; wrap=卷饼; taco=塔可; ceviche=酸橘汁腌鱼',
    'rice=饭; fried rice=炒饭; claypot rice=煲仔饭; clay pot rice=煲仔饭; rice bowl=盖饭; donburi=丼饭; congee=粥; dumpling=饺子; dumplings=饺子; soup dumpling=小笼包; xiaolongbao=小笼包; dim sum=点心; har gow=虾饺; shrimp dumpling=虾饺; shrimp dumplings=虾饺; barbecue pork=叉烧; bbq pork=叉烧; char siu=叉烧; char siu bun=叉烧包; char siu rice=叉烧饭; roast goose=烧鹅; roast goose rice=烧鹅饭; roast duck=烤鸭; roast pork=烧肉; crispy pork=脆皮烧肉; soy sauce chicken=豉油鸡; hainanese chicken=海南鸡; hainanese chicken rice=海南鸡饭; white cut chicken=白切鸡; pork chop=猪排; pork chop bun=猪扒包; pork chop rice=猪排饭; hot pot=火锅; steamed fish=清蒸鱼; typhoon shelter crab=避风塘炒蟹; sweet and sour pork=咕噜肉; mapo tofu=麻婆豆腐; satay=沙爹; curry=咖喱; laksa=叻沙; pho=越南河粉; pad thai=泰式炒河粉; tom yum=冬阴功; tom yum soup=冬阴功汤; green curry=绿咖喱; sushi=寿司; sashimi=刺身; tempura=天妇罗; omakase=厨师发办; yakitori=日式烤鸡串; tapas=西班牙小吃; paella=西班牙海鲜饭; falafel=炸鹰嘴豆丸子; hummus=鹰嘴豆泥; shakshuka=北非蛋; brunch=早午餐; breakfast=早餐; lunch=午餐; dinner=晚餐; afternoon tea=下午茶; creme brulee=焦糖布丁; set=套餐; breakfast set=早餐套餐; lunch set=午市套餐; set lunch=午市套餐; dinner set=晚市套餐; tasting menu=品尝菜单; vegetarian set=素食套餐',
    // what it is made of, how it is made
    'beef=牛肉; pork=猪肉; chicken=鸡肉; duck=鸭肉; lamb=羊肉; fish=鱼; salmon=三文鱼; tuna=金枪鱼; prawn=虾; shrimp=虾; crab=蟹; lobster=龙虾; oyster=生蚝; scallop=扇贝; squid=鱿鱼; ham=火腿; bacon=培根; sausage=香肠; spam=午餐肉; luncheon meat=午餐肉; tofu=豆腐; mushroom=蘑菇; tomato=番茄; potato=土豆; sweet potato=红薯; pumpkin=南瓜; avocado=牛油果; truffle=松露; cheese=芝士; butter=黄油; garlic=蒜香; onion=洋葱; scallion=葱香; spring onion=葱香; chilli=辣椒; spicy=香辣; pepper=黑胡椒; satay beef=沙爹牛肉; vegetable=蔬菜; vegan=纯素; vegetarian=素食; corn=玉米; miso=味噌; wagyu=和牛; sesame=芝麻; black sesame=黑芝麻',
    'osmanthus=桂花; rose=玫瑰; jasmine=茉莉; lavender=薰衣草; lychee=荔枝; mango=芒果; strawberry=草莓; blueberry=蓝莓; lemon=柠檬; lime=青柠; yuzu=柚子; orange=橙子; grapefruit=西柚; pomelo=柚子; peach=桃子; pear=梨; apple=苹果; banana=香蕉; grape=葡萄; pineapple=菠萝; passion fruit=百香果; passionfruit=百香果; watermelon=西瓜; durian=榴莲; coconut=椰子; pandan=班兰; ube=紫薯; taro=芋头; red bean=红豆; mung bean=绿豆; chestnut=栗子; almond=杏仁; hazelnut=榛子; pistachio=开心果; peanut=花生; walnut=核桃; chocolate=巧克力; dark chocolate=黑巧克力; white chocolate=白巧克力; vanilla=香草; caramel=焦糖; salted caramel=海盐焦糖; brown sugar=黑糖; honey=蜂蜜; maple=枫糖; cinnamon=肉桂; ginger=姜; tangerine peel=陈皮; earl grey=伯爵茶; sea salt=海盐; milk=牛奶; cream=奶油; yogurt=酸奶; yoghurt=酸奶; oat=燕麦; genmaicha=玄米茶; fig=无花果; cherry=樱桃; raspberry=树莓; plum=梅子',
    'iced=冰; hot=热; cold=冷; fresh=鲜; homemade=自制; house made=自制; handmade=手工; grilled=烤; roasted=烤; roast=烤; baked=焗; steamed=蒸; fried=炸; deep fried=炸; pan fried=香煎; stir fried=炒; braised=红烧; slow cooked=慢煮; smoked=烟熏; crispy=脆皮; soft=软; mini=迷你; small=小份; large=大份; double=双份; seasonal=时令; daily=每日; classic=经典; traditional=传统; hong kong style=港式; hong kong=香港; japanese=日式; korean=韩式; thai=泰式; vietnamese=越式; italian=意式; french=法式; taiwanese=台式; sichuan=川味; cantonese=广式; private=私人; half day=半天; full day=全天; one day=一日; evening=晚间; night=夜间; morning=上午; afternoon=下午; sunset=日落; sunrise=日出; weekend=周末; beginner=新手; beginners=新手; kids=儿童; children=儿童; family=亲子; couple=双人; solo=单人; group=小组',
    // hair and nails
    'haircut=剪发; hair cut=剪发; cut=剪发; cut and blow dry=剪发加吹风; wash and cut=洗剪吹; wash cut and blow dry=洗剪吹; short hair cut=短发修剪; short haircut=短发修剪; fringe trim=修刘海; trim=修剪; blow dry=吹发造型; hair wash=洗发; scalp wash=头皮清洁; head spa=头部SPA; hair spa=头发护理; perm=烫发; digital perm=热烫; colour=染发; color=染发; hair colour=染发; hair color=染发; balayage=手刷染; highlights=挑染; bleach=漂发; hair treatment=头发护理; treatment=护理; styling=造型; hair styling=头发造型; beard trim=修胡子; shave=剃须; hot towel shave=热毛巾剃须; mens=男士; womens=女士; men=男士; women=女士',
    'manicure=美甲; pedicure=足部美甲; gel manicure=甲油胶美甲; gel nails=甲油胶美甲; gel=甲油胶; nail art=美甲彩绘; hand painted nails=手绘美甲; hand painted=手绘; press on nails=穿戴甲; nail extension=延长甲; nail extensions=延长甲; cat eye nails=猫眼美甲; cat eye=猫眼; french nails=法式美甲; nail care=指甲护理; removal=卸甲; simple=简约',
    // rooms
    'room=房; single room=单人房; double room=双人房; twin room=双床房; family room=家庭房; triple room=三人房; suite=套房; studio=开间; dormitory bed=床位; dorm bed=床位; bunk bed=上下铺床位; bed=床位; loft=复式房; sea view=海景; harbour view=海景; harbor view=海景; city view=城景; mountain view=山景; street view=街景; garden view=花园景; rooftop=天台; balcony=阳台; room with balcony=带阳台的房间; standard=标准; deluxe=豪华; quiet=安静的',
    // classes, workshops, outdoors
    'pottery=陶艺; ceramics=陶艺; ceramic=陶瓷; pottery class=陶艺课; pottery workshop=陶艺体验; wheel throwing=拉坯; wheel throwing class=拉坯课; hand building=手捏陶艺; mug=杯子; cup=杯子; bowl=碗; plate=盘子; leather=皮革; leather craft=皮具手作; candle=蜡烛; candle making=蜡烛手作; perfume=香水; perfume making=调香; soap making=手工皂; silver ring=银戒指; silver ring making=银戒指手作; ring=戒指; jewellery=首饰; jewelry=首饰; jewellery making=首饰手作; flower arranging=插花; calligraphy=书法; painting=绘画; oil painting=油画; watercolour=水彩; watercolor=水彩; tufting=簇绒; weaving=编织; knitting=编织; embroidery=刺绣; sewing=缝纫; printmaking=版画; letterpress=活版印刷; mahjong=麻将; mahjong tile=麻将牌; mahjong tile painting=手绘麻将牌; neon=霓虹灯; cooking=烹饪; cooking class=烹饪课; baking=烘焙; baking class=烘焙课; dim sum class=点心课; latte art=咖啡拉花; latte art class=咖啡拉花课; class=课; course=课程; workshop=体验课; lesson=课; session=体验',
    'tour=导览; walking tour=步行导览; food tour=美食导览; night tour=夜游; photo walk=摄影散步; walk=散步; city walk=城市漫步; hike=徒步; hiking=徒步; guided hike=徒步带队; kayak=皮划艇; kayaking=皮划艇; kayak tour=皮划艇体验; paddle board=桨板; paddle boarding=桨板; sup=桨板; surfing=冲浪; surf lesson=冲浪课; snorkelling=浮潜; snorkeling=浮潜; diving=潜水; sailing=帆船; boat trip=出海; boat tour=乘船游览; junk boat=中式帆船; cycling=骑行; bike tour=骑行; bike rental=自行车租借; climbing=攀岩; bouldering=抱石; yoga=瑜伽; yoga class=瑜伽课; camping=露营; stargazing=观星; escape room=密室逃脱; board games=桌游; tasting=品鉴; trip=行程; tram=电车; ferry=渡轮; island=离岛; beach=海滩; harbour=海港; harbor=海港'
  ];
  var dict = {}, longest = 1;
  LIST.join('; ').split('; ').forEach(function (p) {
    var k = p.split('=');
    dict[k[0]] = k[1];
    longest = Math.max(longest, k[0].split(' ').length);
  });
  var NUM = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6 };
  var SKIP = { a: 1, an: 1, the: 1, our: 1, 's': 1, your: 1 };

  function look(words) {
    var k = words.join(' ');
    if (dict[k]) return dict[k];
    var last = words[words.length - 1], head = words.slice(0, -1);
    var forms = [last.replace(/ies$/, 'y'), last.replace(/es$/, ''), last.replace(/s$/, '')];
    for (var i = 0; i < forms.length; i++) {
      k = head.concat(forms[i]).join(' ');
      if (forms[i] !== last && dict[k]) return dict[k];
    }
    return '';
  }

  /* returns {zh, full}: full is false when at least one word is unknown, and then zh is the owner's own text */
  VN.sayInChinese = function (text) {
    var raw = String(text == null ? '' : text).trim();
    if (!raw) return { zh: '', full: true, empty: true };
    if (VN.hasChinese(raw)) return { zh: VN.toSimplified(raw), full: true, own: true };
    var t = raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’`]/g, '');
    t = t.replace(/&|\+/g, ' and ').replace(/[-_,./()]/g, ' ').replace(/\s+/g, ' ').trim();
    var w = t.split(' '), out = '', i = 0;
    if (!t || w.length > 14) return { zh: raw, full: false };
    while (i < w.length) {
      if (SKIP[w[i]]) { i++; continue; }
      // "2 hour", "two-hour", "90 minute"
      var n = NUM[w[i]] || (/^\d{1,3}$/.test(w[i]) ? +w[i] : 0), unit = w[i + 1] || '';
      if (n && /^(hours?|hr|hrs)$/.test(unit)) { out += n + '小时'; i += 2; continue; }
      if (n && /^(minutes?|mins?)$/.test(unit)) { out += n + '分钟'; i += 2; continue; }
      if (n && /^(persons?|people)$/.test(unit)) { out += n + '人'; i += 2; continue; }
      var hit = '', len = 0;
      for (var k = Math.min(longest, w.length - i); k > 0 && !hit; k--) { hit = look(w.slice(i, i + k)); len = k; }
      if (hit) { out += hit; i += len; continue; }
      if (out && i < w.length - 1 && w[i] === 'with') { out += '配'; i++; continue; }
      if (out && i < w.length - 1 && w[i] === 'and') { out += '加'; i++; continue; }
      return { zh: raw, full: false, word: w[i] };
    }
    return out ? { zh: out, full: true } : { zh: raw, full: false };
  };
  VN.wordCount = Object.keys(dict).length;
})(window.VN = window.VN || {});
;