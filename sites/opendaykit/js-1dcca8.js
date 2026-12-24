/* zh.js */
/* zh.js: everyday Traditional characters and their Simplified forms (1,907 pairs).
   Used for two things: the search finds the same answer whether a parent types 校車 or 校车,
   and a text written in Traditional Chinese gets a Simplified draft, marked "to check".
   Character pairs taken from OpenCC (https://github.com/BYVoid/OpenCC), Apache License 2.0. */
(function (root) {
  'use strict';
  var PAIRS = [
    '內内 勻匀 弔吊 戶户 冊册 朮术 氾泛 丟丢 亙亘 兇凶 吒咤 汙污 汎泛 佇伫 佔占 佈布 兌兑 別别 刪删 吳吴 呂吕 吶呐 囪囱 壯壮 夾夹 妝妆 決决 沖冲 沒没 災灾',
    '禿秃 見见 貝贝 車车 並并 亞亚 來来 併并 侖仑 兒儿 兩两 協协 卹恤 姍姗 屆届 岡冈 彿佛 拋抛 拚拼 於于 昇升 東东 歿殁 況况 爭争 狀状 秈籼 糾纠 羋芈 臥卧',
    '軋轧 長长 門门 俠侠 侶侣 係系 侷局 兗兖 冑胄 剎刹 剋克 則则 勁劲 卻却 奐奂 姦奸 屍尸 帥帅 彥彦 後后 恆恒 柵栅 枴拐 洶汹 洩泄 為为 牴抵 盃杯 紂纣 紅红',
    '紀纪 紉纫 紇纥 約约 紆纡 苧苎 計计 訂订 訃讣 貞贞 負负 軍军 軌轨 閂闩 韋韦 頁页 風风 飛飞 倖幸 倆俩 們们 倀伥 個个 倫伦 倉仓 凍冻 剛刚 剝剥 員员 娛娱',
    '孫孙 宮宫 峽峡 島岛 峴岘 師师 庫库 徑径 恥耻 悅悦 挾挟 時时 晉晋 書书 氣气 涇泾 浹浃 烏乌 狹狭 狽狈 畝亩 皰疱 祕秘 紡纺 紗纱 紋纹 純纯 紐纽 紕纰 級级',
    '紜纭 納纳 紙纸 紛纷 脅胁 脈脉 芻刍 荊荆 茲兹 衹只 記记 訐讦 討讨 訌讧 訕讪 訊讯 託托 訓训 訖讫 豈岂 財财 貢贡 軒轩 軔轫 迴回 釘钉 針针 釗钊 釙钋 閃闪',
    '陣阵 陝陕 陘陉 陞升 隻只 飢饥 馬马 鬥斗 乾干 偽伪 偉伟 偵侦 側侧 務务 動动 區区 參参 啞哑 問问 唸念 國国 堅坚 堊垩 執执 夠够 婁娄 婦妇 專专 將将 屜屉',
    '崢峥 崑昆 崙仑 崗岗 帶带 帳帐 張张 強强 彫雕 從从 徠徕 悽凄 悵怅 捲卷 捱挨 掃扫 掛挂 捫扪 掄抡 掙挣 採采 捨舍 敗败 啟启 敘叙 斬斩 晝昼 桿杆 棄弃 梔栀',
    '條条 梟枭 殺杀 氫氢 涼凉 淺浅 淵渊 淒凄 淚泪 淪沦 淨净 牽牵 猙狰 現现 產产 畢毕 異异 眾众 硃朱 絆绊 絃弦 統统 紮扎 紹绍 紼绋 絀绌 細细 紳绅 組组 終终',
    '紲绁 紱绂 缽钵 習习 脣唇 脫脱 脩修 莢荚 莖茎 莊庄 莧苋 處处 術术 袞衮 覓觅 規规 訪访 訝讶 訣诀 訥讷 許许 設设 訟讼 訛讹 訢䜣 販贩 責责 貫贯 貨货 貪贪',
    '貧贫 軛轭 軟软 這这 連连 逕径 釵钗 釦扣 釣钓 釧钏 釩钒 閉闭 陳陈 陸陆 陰阴 頂顶 頃顷 魚鱼 鳥鸟 鹵卤 麥麦 傢家 備备 傑杰 傖伧 傘伞 凱凯 剴剀 創创 勞劳',
    '勝胜 勛勋 喪丧 單单 喲哟 喚唤 喬乔 喫吃 圍围 堯尧 場场 報报 堝埚 壺壶 媧娲 尋寻 嵐岚 幀帧 幃帏 幾几 廁厕 廂厢 廄厩 復复 惡恶 悶闷 愜惬 惻恻 惱恼 揀拣',
    '揮挥 換换 揚扬 棗枣 棟栋 棧栈 棲栖 欽钦 殘残 殼壳 氬氩 湧涌 湊凑 減减 渦涡 湯汤 測测 渾浑 渙涣 無无 猶犹 琺珐 畫画 痙痉 痠酸 發发 盜盗 睏困 硯砚 稈秆',
    '稅税 筆笔 筍笋 絞绞 結结 絨绒 絕绝 絲丝 絡络 給给 絢绚 絰绖 絳绛 肅肃 腎肾 脹胀 菸烟 華华 菴庵 萊莱 萇苌 虛虚 視视 註注 詠咏 評评 詞词 証证 詁诂 詔诏',
    '詛诅 詐诈 詆诋 訴诉 診诊 訶诃 詖诐 貯贮 貼贴 貳贰 貽贻 賁贲 費费 賀贺 貴贵 買买 貶贬 貿贸 貸贷 軻轲 軸轴 軼轶 週周 進进 郵邮 鄉乡 鈔钞 鈕钮 鈣钙 鈉钠',
    '鈞钧 鈍钝 鈐钤 鈑钣 閔闵 閏闰 開开 閑闲 間间 閒闲 閎闳 隊队 階阶 陽阳 雲云 韌韧 項项 順顺 須须 飪饪 飯饭 飩饨 飲饮 飭饬 馮冯 馭驭 黃黄 亂乱 傭佣 債债',
    '傳传 僅仅 傾倾 傷伤 傯偬 剷铲 勢势 匯汇 嗎吗 嗇啬 嗚呜 嗆呛 園园 圓圆 塗涂 塚冢 塊块 塢坞 塒埘 塋茔 奧奥 媽妈 媼媪 幹干 廈厦 弒弑 彙汇 愛爱 慄栗 慍愠',
    '愾忾 愴怆 愷恺 損损 搶抢 搖摇 搗捣 暉晖 暈晕 暘旸 會会 業业 極极 楊杨 楨桢 楓枫 歲岁 毀毁 溝沟 滅灭 溼湿 溫温 準准 滄沧 煙烟 煩烦 煉炼 煬炀 煥焕 爺爷',
    '獅狮 琿珲 當当 盞盏 睞睐 睜睁 祿禄 萬万 稜棱 稟禀 節节 筧笕 粵粤 經经 絹绢 綑捆 綁绑 綏绥 絛绦 義义 羨羡 聖圣 腸肠 腳脚 腫肿 腦脑 葷荤 葦苇 葉叶 萵莴',
    '虜虏 號号 蛻蜕 蜆蚬 補补 裝装 裡里 裊袅 詫诧 該该 詳详 試试 詩诗 詰诘 誇夸 詼诙 詣诣 誠诚 話话 誅诛 詭诡 詢询 詮诠 詬诟 賊贼 資资 賈贾 賄贿 貲赀 賃赁',
    '賂赂 賅赅 跡迹 較较 載载 軾轼 輊轾 農农 運运 遊游 達达 違违 過过 鄒邹 鈷钴 鉗钳 鈸钹 鈽钸 鉀钾 鈾铀 鉛铅 鉋铇 鉤钩 鉑铂 鈴铃 鉉铉 鉍铋 鉅巨 鈹铍 鈿钿',
    '鉚铆 閘闸 隕陨 雋隽 電电 預预 頑顽 頓顿 頊顼 頒颁 頌颂 飼饲 飴饴 飽饱 飾饰 馳驰 馱驮 馴驯 鳩鸠 僥侥 僕仆 僑侨 僱雇 劃划 匱匮 厭厌 嘗尝 嘔呕 嘆叹 嘍喽',
    '嘖啧 嗶哔 團团 圖图 塵尘 墊垫 塹堑 壽寿 夥伙 夢梦 奪夺 奩奁 嫗妪 寧宁 實实 寢寝 對对 屢屡 嶄崭 嶇岖 幣币 幗帼 彆别 徹彻 態态 慣惯 慟恸 慚惭 慘惨 摟搂',
    '摺折 摑掴 摻掺 暢畅 榮荣 槓杠 構构 槍枪 榦干 氳氲 滾滚 漬渍 漢汉 滿满 滯滞 漸渐 漲涨 漣涟 滬沪 漁渔 滲渗 滌涤 滷卤 熒荧 爾尔 犖荦 獄狱 瑤瑶 瑣琐 瑪玛',
    '瘧疟 瘍疡 瘋疯 瘓痪 盡尽 監监 碩硕 禎祯 禍祸 種种 稱称 窪洼 窩窝 箋笺 箏筝 箇个 綻绽 綰绾 綜综 綽绰 綾绫 綠绿 緊紧 綴缀 網网 綱纲 綺绮 綢绸 綿绵 綵彩',
    '綸纶 維维 緒绪 緇缁 綬绶 罰罚 聞闻 臺台 與与 蓆席 蒞莅 蓋盖 蓀荪 蒐搜 蒼苍 蝕蚀 製制 誦诵 誌志 語语 誣诬 認认 誡诫 誤误 說说 誥诰 誨诲 誘诱 誑诳 誚诮',
    '貍狸 賓宾 賑赈 賒赊 趙赵 趕赶 輔辅 輒辄 輕轻 輓挽 遠远 遜逊 遙遥 遞递 鉸铰 銀银 銅铜 銘铭 銖铢 鉻铬 銓铨 銜衔 銨铵 銑铣 閡阂 閨闺 閩闽 閣阁 閥阀 閤合',
    '際际 頗颇 領领 颯飒 颱台 餃饺 餅饼 餌饵 餉饷 駁驳 骯肮 鳴鸣 鳶鸢 鳳凤 麼么 齊齐 億亿 儀仪 價价 儂侬 儈侩 儉俭 凜凛 劇剧 劉刘 劍剑 劊刽 厲厉 嘮唠 嘩哗',
    '噓嘘 噴喷 嘯啸 嘰叽 墳坟 墜坠 墮堕 嫻娴 嬋婵 嫵妩 嬌娇 嬈娆 寬宽 審审 寫写 層层 嶔嵚 幟帜 廢废 廚厨 廟庙 廝厮 廣广 廠厂 彈弹 徵征 慶庆 慮虑 憂忧 慼戚',
    '慫怂 慾欲 憐怜 憫悯 憚惮 憤愤 憮怃 摯挚 撲扑 撈捞 撐撑 撥拨 撓挠 撫抚 撳揿 敵敌 數数 暫暂 樣样 槨椁 樁桩 樞枢 標标 樓楼 槳桨 樂乐 樅枞 樑梁 歐欧 歎叹',
    '殤殇 毆殴 漿浆 潑泼 潔洁 澆浇 潛潜 潰溃 潤润 澗涧 潯浔 熱热 犛牦 獎奖 瑩莹 瘡疮 皚皑 皺皱 盤盘 確确 碼码 穀谷 窯窑 窮穷 範范 締缔 練练 緯纬 緻致 緘缄',
    '緬缅 緝缉 編编 緣缘 線线 緞缎 緩缓 綞缍 緙缂 緲缈 緹缇 罵骂 罷罢 膠胶 膚肤 蓮莲 蔭荫 蔣蒋 蔔卜 蔥葱 蝦虾 蝸蜗 蝨虱 衛卫 衝冲 複复 誼谊 諒谅 談谈 諄谆',
    '誕诞 請请 諸诸 課课 諉诿 諂谄 調调 誰谁 論论 諍诤 誶谇 誹诽 諛谀 豎竖 豬猪 賠赔 賞赏 賦赋 賤贱 賬账 賭赌 賢贤 賣卖 賜赐 質质 賡赓 踐践 輝辉 輛辆 輟辍',
    '輩辈 輦辇 輪轮 輜辎 輞辋 輥辊 適适 遷迁 鄰邻 鄭郑 鄧邓 醃腌 鋅锌 銻锑 銷销 鋪铺 銬铐 鋤锄 鋁铝 銳锐 銼锉 鋒锋 鋇钡 鋰锂 閭闾 閱阅 鞏巩 頡颉 頜颌 颳刮',
    '養养 餓饿 餒馁 餘余 駝驼 駐驻 駟驷 駛驶 駑驽 駕驾 駒驹 駙驸 髮发 鬧闹 魷鱿 魯鲁 鴆鸩 鴉鸦 麩麸 齒齿 儘尽 儔俦 儐傧 儕侪 冪幂 劑剂 勳勋 噹当 噸吨 噥哝',
    '噯嗳 墾垦 壇坛 奮奋 學学 導导 憲宪 憑凭 憊惫 懍懔 憶忆 戰战 擁拥 擋挡 撻挞 據据 擄掳 擇择 撿捡 擔担 撾挝 曆历 曉晓 曄晔 曇昙 樸朴 樺桦 橫横 樹树 橢椭',
    '橋桥 機机 橈桡 歷历 澱淀 濃浓 澤泽 濁浊 澦滪 澠渑 熾炽 燉炖 燒烧 燈灯 燙烫 燜焖 獨独 璣玑 甌瓯 瘺瘘 盧卢 瞞瞒 磚砖 磧碛 禦御 積积 穎颖 穌稣 窺窥 簑蓑',
    '築筑 篤笃 篩筛 縊缢 縑缣 縈萦 縛缚 縣县 縞缟 縝缜 縉缙 縐绉 膩腻 興兴 艙舱 蕩荡 蕭萧 蕪芜 螞蚂 螢萤 褲裤 親亲 覦觎 諦谛 諺谚 諫谏 諱讳 謀谋 諜谍 諧谐',
    '諮咨 諾诺 謁谒 謂谓 諷讽 諭谕 諳谙 諶谌 諼谖 貓猫 賴赖 踴踊 輻辐 輯辑 輸输 輳辏 辦办 選选 遲迟 遼辽 遺遗 鄴邺 錠锭 錶表 鋸锯 錳锰 錯错 錢钱 鋼钢 錫锡',
    '錄录 錚铮 錐锥 錦锦 錡锜 錕锟 錮锢 錙锱 閻阎 隨随 險险 霑沾 靜静 靦腼 頰颊 頸颈 頻频 頷颔 頭头 頹颓 頤颐 館馆 餞饯 餛馄 餡馅 餚肴 駭骇 駢骈 駱骆 鬨哄',
    '鮑鲍 鴕鸵 鴣鸪 鴦鸯 鴨鸭 鴒鸰 鴛鸳 龍龙 龜龟 優优 償偿 儲储 勵励 嚀咛 嚐尝 嚇吓 壓压 壎埙 嬰婴 嬪嫔 嬤嬷 尷尴 屨屦 嶼屿 嶺岭 嶽岳 嶸嵘 幫帮 彌弥 應应',
    '懇恳 戲戏 擊击 擠挤 擰拧 擬拟 擱搁 斂敛 斃毙 曖暧 檔档 檢检 檜桧 櫛栉 檣樯 殮殓 氈毡 濘泞 濱滨 濟济 濛蒙 濤涛 濫滥 澀涩 濕湿 濰潍 營营 燦灿 燭烛 燬毁',
    '燴烩 牆墙 獰狞 獲获 環环 璦瑷 癆痨 療疗 盪荡 矯矫 磯矶 禪禅 簍篓 篠筿 糞粪 糝糁 縮缩 績绩 繆缪 縷缕 縲缧 繃绷 縫缝 總总 縱纵 繅缫 縴纤 縹缥 縵缦 聲声',
    '聰聪 聯联 聳耸 膿脓 膽胆 臉脸 膾脍 臨临 舉举 艱艰 薑姜 薔蔷 薊蓟 虧亏 螻蝼 蟈蝈 褻亵 褸褛 覬觊 謎谜 謗谤 謙谦 講讲 謊谎 謠谣 謝谢 謄誊 謐谧 谿溪 賺赚',
    '賽赛 購购 賻赙 趨趋 轄辖 輾辗 轂毂 轅辕 輿舆 還还 邁迈 醣糖 醞酝 醜丑 鍍镀 鎂镁 錨锚 鍵键 鍊炼 鍥锲 鍋锅 錘锤 鍾钟 鍬锹 鍛锻 鍰锾 鍚钖 鍔锷 闊阔 闋阕',
    '闌阑 闈闱 闆板 隱隐 隸隶 雖虽 韓韩 顆颗 颶飓 餵喂 騁骋 駿骏 鮮鲜 鮫鲛 鮪鲔 鮭鲑 鴻鸿 鴿鸽 點点 齋斋 叢丛 嚕噜 嚮向 壙圹 壘垒 嬸婶 懣懑 擴扩 擲掷 擾扰',
    '攆撵 擺摆 擻擞 擷撷 斷断 檳槟 櫃柜 檻槛 檸柠 檮梼 檯台 歟欤 歸归 殯殡 瀉泻 瀋沈 濾滤 瀆渎 濺溅 瀏浏 燻熏 燼烬 燾焘 獷犷 獵猎 璿璇 甕瓮 癘疠 癒愈 瞼睑',
    '礎础 禮礼 穡穑 穢秽 穠秾 竄窜 竅窍 簫箫 簞箪 簣篑 簡简 糧粮 織织 繕缮 繞绕 繚缭 繡绣 繒缯 罈坛 翹翘 職职 聶聂 臍脐 臏膑 舊旧 薩萨 藍蓝 薺荠 薹苔 薦荐',
    '蟯蛲 蟬蝉 蟲虫 覲觐 觴觞 謨谟 謹谨 謬谬 謫谪 豐丰 贅赘 蹣蹒 蹤踪 蹟迹 蹕跸 軀躯 轉转 轍辙 邇迩 醫医 醬酱 釐厘 鎔镕 鎊镑 鎖锁 鎢钨 鎳镍 鎮镇 鎬镐 鎰镒',
    '鎘镉 鎚锤 闔阖 闖闯 闐阗 闕阙 離离 雜杂 雙双 雛雏 雞鸡 鞦秋 額额 顏颜 題题 顎颚 顓颛 颺飏 餾馏 餿馊 騎骑 鬆松 魎魉 鯊鲨 鯉鲤 鯽鲫 鯀鲧 鵑鹃 鵝鹅 鵠鹄',
    '鼕冬 嚥咽 壞坏 壟垄 壢坜 寵宠 龐庞 廬庐 懲惩 懷怀 懶懒 攏拢 曠旷 櫥橱 櫝椟 櫚榈 櫓橹 瀟潇 瀨濑 瀝沥 瀕濒 瀘泸 爍烁 牘牍 犢犊 獸兽 獺獭 璽玺 瓊琼 疇畴',
    '癟瘪 癡痴 矇蒙 礙碍 禱祷 穫获 穩稳 簾帘 簽签 繫系 繭茧 繹绎 繩绳 繪绘 羅罗 繳缴 羶膻 臘腊 藝艺 藪薮 藥药 蟻蚁 蠅蝇 蠍蝎 襠裆 襖袄 譁哗 譜谱 識识 證证',
    '譚谭 譎谲 譏讥 譙谯 贈赠 贊赞 蹺跷 轔辚 轎轿 辭辞 邊边 醱酦 鏡镜 鏑镝 鏟铲 鏃镞 鏈链 鏜镗 鏝镘 鏢镖 鏍镙 鏘锵 鏤镂 鏗铿 鏨錾 關关 隴陇 難难 霧雾 韜韬',
    '韻韵 類类 願愿 顛颠 颼飕 饅馒 饉馑 騖骛 騙骗 鬍胡 鯨鲸 鯧鲳 鯖鲭 鯛鲷 鶉鹑 鵡鹉 鵲鹊 鵪鹌 鵬鹏 麗丽 麴曲 勸劝 嚨咙 嚶嘤 嚴严 孃娘 寶宝 懸悬 懺忏 攔拦',
    '攙搀 朧胧 櫬榇 瀾澜 瀰弥 瀲潋 爐炉 獻献 瓏珑 癢痒 癥症 礦矿 礪砺 礬矾 礫砾 竇窦 競竞 籌筹 籃篮 糰团 辮辫 繽缤 繼继 罌罂 臚胪 艦舰 藹蔼 藺蔺 蘆芦 蘋苹',
    '蘇苏 蘊蕴 蠔蚝 襤褴 覺觉 觸触 議议 譯译 譟噪 譫谵 贏赢 贍赡 躉趸 躂跶 釋释 鐘钟 鐃铙 鏽锈 闡阐 飄飘 饒饶 饑饥 騫骞 騰腾 騷骚 鰓鳃 鰍鳅 鹹咸 麵面 黨党',
    '齟龃 齣出 齡龄 儷俪 儸㑩 囁嗫 囀啭 囂嚣 屬属 懼惧 懾慑 攝摄 攜携 斕斓 櫻樱 欄栏 殲歼 爛烂 犧牺 瓔璎 癩癞 矓眬 纏缠 續续 蘭兰 蘚藓 蠣蛎 蠟蜡 襪袜 襬摆',
    '覽览 譴谴 護护 譽誉 贓赃 躊踌 躍跃 躋跻 轟轰 辯辩 鐮镰 鐳镭 鐵铁 鐺铛 鐸铎 鐲镯 鐫镌 闢辟 響响 顧顾 顥颢 饗飨 驅驱 驃骠 驀蓦 騾骡 髏髅 鰭鳍 鰥鳏 鶯莺',
    '鶴鹤 鷂鹞 齜龇 齦龈 齧啮 儼俨 儻傥 囈呓 囉啰 孿孪 巔巅 巒峦 彎弯 攤摊 權权 歡欢 灑洒 灘滩 玀猡 疊叠 癮瘾 癬癣 籠笼 籟籁 聾聋 聽听 臟脏 襲袭 襯衬 讀读',
    '贖赎 贗赝 躑踯 躓踬 轡辔 酈郦 鑄铸 鑑鉴 鑒鉴 霽霁 韃鞑 韁缰 顫颤 驕骄 驍骁 髒脏 鬚须 鱉鳖 鰱鲢 鰾鳔 鰻鳗 鷓鹧 鷗鸥 鼴鼹 齬龉 齪龊 龔龚 囌苏 巖岩 戀恋',
    '攣挛 攪搅 曬晒 瓚瓒 竊窃 籤签 纓缨 纖纤 纔才 臢臜 蘿萝 蠱蛊 變变 邐逦 邏逻 鑣镳 鑠铄 靨靥 顯显 饜餍 驚惊 驛驿 驗验 體体 鱔鳝 鱗鳞 鱖鳜 鷥鸶 黴霉 囑嘱',
    '壩坝 攬揽 癱瘫 癲癫 羈羁 蠶蚕 讓让 讒谗 讖谶 艷艳 贛赣 釀酿 靂雳 靈灵 靄霭 韆千 顰颦 驟骤 鬢鬓 魘魇 鱟鲎 鷹鹰 鷺鹭 鹼碱 鹽盐 齷龌 齲龋 廳厅 欖榄 灣湾',
    '籬篱 籮箩 蠻蛮 觀观 躡蹑 釁衅 鑲镶 鑰钥 顱颅 饞馋 髖髋 黌黉 灤滦 矚瞩 讚赞 鑷镊 韉鞯 驢驴 驥骥 纜缆 讜谠 躪躏 釅酽 鑽钻 鑾銮 鑼锣 鱷鳄 鱸鲈 黷黩 豔艳',
    '鑿凿 鸚鹦 驪骊 鬱郁 鸛鹳 鸞鸾 籲吁 裏里 峯峰 羣群 麪面 綫线 衞卫 牀床 啓启 鋭锐 衆众'
  ].join(' ');
  var map = {};
  PAIRS.split(' ').forEach(function (p) { map[p[0]] = p[1]; });
  /* words that change as a word when a Hong Kong text is rewritten for Mandarin readers */
  var WORDS = [['幼稚園', '幼儿园'], ['幼兒園', '幼儿园'], ['課室', '教室'], ['午膳', '午餐'], ['茶點', '点心'], ['巴士', '公交车'], ['校巴', '校车'], ['褓姆車', '保姆车'], ['保母車', '保姆车'], ['輪候', '排队等候'], ['網頁', '网页'], ['電郵', '电子邮件'], ['短訊', '短信'], ['資訊', '信息'], ['小朋友', '孩子'], ['颱風', '台风'], ['單張', '传单'], ['冷氣', '空调'], ['洗手間', '洗手间'], ['手推車', '婴儿车'], ['嬰兒車', '婴儿车'], ['尿片', '纸尿裤'], ['戒片', '戒尿布'], ['升降機', '电梯'], ['港鐵', '地铁']];
  function simp(s) { var o = ''; s = String(s == null ? '' : s); for (var i = 0; i < s.length; i++) o += map[s[i]] || s[i]; return o; }
  function draft(s) { s = String(s == null ? '' : s); WORDS.forEach(function (w) { s = s.split(w[0]).join(w[1]); }); return simp(s).replace(/「/g, '“').replace(/」/g, '”').replace(/『/g, '‘').replace(/』/g, '’'); }
  root.Zh = { simp: simp, draft: draft, isHan: function (s) { return /[\u3400-\u9fff]/.test(s); } };
})(typeof window === 'undefined' ? globalThis : window);
;
/* rules.js */
/* rules.js: the thinking part of the kit. No screen code here, only fixed rules:
   dates, ages, which class and when, free places, search, calendar files, CSV.
   Dates are plain strings, 2027-01-12, and are counted in whole days, so no time zone can shift them. */
(function (root) {
  'use strict';

  /* ---------- dates ---------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(y, m, d) { return y + '-' + pad(m) + '-' + pad(d); }
  function parts(s) { var a = String(s).split('-'); return { y: +a[0], m: +a[1], d: +a[2] || 1 }; }
  function lastDay(y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); }
  function safe(y, m, d) { return iso(y, m, Math.min(d, lastDay(y, m))); }
  function num(s) { var q = parts(s); return Math.round(Date.UTC(q.y, q.m - 1, q.d) / 864e5); }
  function fromNum(n) { var t = new Date(n * 864e5); return iso(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()); }
  function add(s, n) { return fromNum(num(s) + n); }
  function diff(a, b) { return num(b) - num(a); }
  function dow(s) { return (num(s) + 4) % 7; }                       /* 0 = Sunday */
  function addMonths(s, k) { var q = parts(s), t = q.y * 12 + q.m - 1 + k; return safe(Math.floor(t / 12), t % 12 + 1, q.d); }
  function today() { var t = new Date(); return iso(t.getFullYear(), t.getMonth() + 1, t.getDate()); }
  function dayOf(ts) { var t = new Date(ts); return iso(t.getFullYear(), t.getMonth() + 1, t.getDate()); }

  /* ---------- ages ---------- */
  /* whole months lived on a day: someone born on 1 January is 32 months old on 1 September two years later */
  function monthsOld(birth, on) {
    if (birth > on) return -1;
    var a = parts(birth), b = parts(on), k = (b.y - a.y) * 12 + b.m - a.m;
    while (addMonths(birth, k) > on) k--;
    return k;
  }

  /* ---------- which class, and when ---------- */
  function sorted(school) { return school.classes.slice().sort(function (a, b) { return (a.y * 12 + a.m) - (b.y * 12 + b.m); }); }
  function countDay(school, year) { return safe(year, school.cutM, school.cutD); }          /* the day the age is counted on */
  function startDay(school, year) { return safe(year, school.startM, 1); }
  /* the class for a child in the school year that starts in `year`: a class, 'young' or 'old' */
  function classFor(school, birth, year) {
    var list = sorted(school), age = monthsOld(birth, countDay(school, year)), hit = null;
    if (!list.length) return 'none';
    list.forEach(function (c) { if (age >= c.y * 12 + c.m) hit = c; });
    var last = list[list.length - 1];
    if (hit === last && age >= last.y * 12 + last.m + 12) return 'old';
    return hit || 'young';
  }
  function nextStart(school, now) { var y = parts(now).y; return startDay(school, y) >= now ? y : y + 1; }

  /* the whole answer for a parent. day is only needed when the birth month sits on the line. */
  function findClass(school, by, bm, bd, now) {
    var ny = nextStart(school, now), first = iso(by, bm, 1), last = safe(by, bm, 31);
    if (first > now) return { state: 'future' };
    function tag(c) { return typeof c === 'string' ? c : c.id; }
    var birth = bd ? safe(by, bm, bd) : first, y;
    /* the line: do the first and the last day of the month lead to a different class or year?
       Then ask the parent one more thing: up to which day of the month. */
    if (!bd) {
      var A = join(first), B = join(last);
      if (A.year !== B.year || tag(A.cls) !== tag(B.cls)) { var d = 1, x; while (d < parts(last).d && (x = join(iso(by, bm, d + 1))).year === A.year && tag(x.cls) === tag(A.cls)) d++; return { state: 'line', upTo: d, a: A, b: B, last: parts(last).d }; }
    }
    function join(b) {
      for (var k = ny; k <= ny + 9; k++) { var c = classFor(school, b, k); if (c === 'old') return { state: 'old', year: k, cls: 'old', age: monthsOld(b, countDay(school, k)) }; if (typeof c !== 'string') return { state: 'ok', year: k, cls: c, age: monthsOld(b, countDay(school, k)) }; if (c === 'none') return { state: 'none', cls: 'none' }; }
      return { state: 'none', cls: 'none' };
    }
    var low = bd ? birth : last;                                  /* only the month is known: speak of the youngest the child can be */
    var res = join(birth); res.birth = birth; res.count = countDay(school, res.year || ny); res.next = ny; if (res.year) res.age = monthsOld(low, res.count);
    if (res.state === 'none') return res;
    res.young = res.year > ny;                                    /* too young for the next start */
    if (res.young) res.ageNext = monthsOld(low, countDay(school, ny));
    if (school.midYear) { var c0 = classFor(school, birth, ny - 1); if (typeof c0 !== 'string' && c0 === classFor(school, low, ny - 1) && now >= startDay(school, ny - 1)) res.now = c0; }
    res.path = [];                                                /* the years that follow */
    for (y = res.year; y <= res.year + 9; y++) { var cc = classFor(school, birth, y); if (cc === 'old') { res.path.push({ year: y, cls: 'primary' }); break; } if (typeof cc !== 'string') res.path.push({ year: y, cls: cc }); }
    return res;
  }

  /* ---------- visit times and free places ---------- */
  function isClosed(school, day) { return school.closed.some(function (c) { return c.from && c.to && day >= c.from && day <= c.to; }); }
  /* the next day the school is open after `day` (Saturday and Sunday are not school days) */
  function nextSchoolDay(school, day) { for (var i = 1; i < 60; i++) { var d = add(day, i), w = dow(d); if (w !== 0 && w !== 6 && !isClosed(school, d)) return d; } return add(day, 1); }
  function heads(f) { return (f.ad || 0) + (f.ki || 0); }
  function keyOf(v) { return v.type + '|' + v.date + '|' + v.time; }
  /* how much of a visit time is taken by families on the list */
  function taken(families, key, unit, skip) {
    var t = 0; families.forEach(function (f) { if (f.id !== skip && f.visit && keyOf(f.visit) === key && f.step !== 'notnow') t += unit === 'family' ? 1 : heads(f); }); return t;
  }
  function slots(school, families, from, days, skip) {
    var out = [];
    for (var i = 0; i <= days; i++) {
      var day = add(from, i), w = dow(day), q = parts(day);
      if (isClosed(school, day)) continue;
      school.times.forEach(function (t) {
        var hit = t.rep === 'once' ? t.date === day : t.rep === 'month' ? (w === t.dow && Math.ceil(q.d / 7) === t.nth) : w === t.dow;
        if (!hit || !t.time) return;
        var type = typeById(school, t.type); if (!type) return;
        var v = { type: t.type, date: day, time: t.time, mins: t.mins, cap: t.places, unit: type.unit };
        v.key = keyOf(v); if (out.some(function (o) { return o.key === v.key; })) return;
        v.taken = taken(families, v.key, v.unit, skip); v.free = Math.max(0, v.cap - v.taken); out.push(v);
      });
    }
    return out.sort(function (a, b) { return a.date + a.time < b.date + b.time ? -1 : a.date + a.time > b.date + b.time ? 1 : 0; });
  }
  function typeById(school, id) { return school.types.filter(function (t) { return t.id === id; })[0]; }
  function endTime(time, mins) { var a = time.split(':'), m = +a[0] * 60 + +a[1] + (+mins || 0); m = Math.min(m, 23 * 60 + 59); return pad(Math.floor(m / 60)) + ':' + pad(m % 60); }

  /* ---------- search: the same answer for bus, 校車, 校车 or navette ---------- */
  var STOP = {}; ('a an and are at be by can do does for from have how i if in is it my of on or our the there to we what when where which who will with you your kid kids son daughter ' +
    'au aux avec ce ces comment dans de des du elle en est et il ils je la le les ma mes mon nos notre nous ou par pas pour quand que quel quelle quelles quels qui sa se ses son sont sur un une votre vos vous y a t l d s n j c qu est-ce avez faire fait enfant enfants fils fille ' +
    'school child children please tell about like need want would could should ecole maternelle').split(' ').forEach(function (w) { STOP[w] = 1; });
  var HANSTOP = /[的了吗嗎呢吧啊呀嘛我你您们們他她它有没沒是系係在和与與及或会會要想请請问問什么麼甚怎样樣哪几幾多少可以能不个個这這那之为為嘅咗喺哋啲咩点點孩子小朋友学学校]/g;
  function fold(s) {
    s = String(s == null ? '' : s); try { s = s.normalize('NFKC').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { s = s.toLowerCase(); }
    s = s.replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[’'`]/g, ' ');
    return root.Zh ? root.Zh.simp(s) : s;
  }
  function latin(s) { return (fold(s).match(/[a-z0-9]+/g) || []); }
  function han(s) { return (fold(s).match(/[\u3400-\u9fff]+/g) || []); }
  function stem(w) { return w.length > 4 ? w.replace(/(ies)$/, 'y').replace(/(es|s|x)$/, '') : w.length === 4 ? w.replace(/s$/, '') : w; }
  /* one typing mistake is fine in a word of five letters or more, two in a long word */
  function near(a, b) {
    if (a === b) return true; var max = Math.min(a.length, b.length) >= 8 ? 2 : Math.min(a.length, b.length) >= 5 ? 1 : 0;
    if (!max || Math.abs(a.length - b.length) > max || a[0] !== b[0]) return false;
    var prev = [], cur, i, j, before = null; for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (before && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], before[j - 2] + 1);
      }
      before = prev; prev = cur;
    }
    return prev[b.length] <= max;
  }
  var LANGS = ['en', 'tc', 'sc', 'fr'];
  function indexOf(a) {                                             /* prepared once for each answer, again when it changes */
    var stamp = JSON.stringify([a.q, a.a, a.keys]); if (a._ix && a._ix.stamp === stamp) return a._ix;
    var keys = [], qw = {}, tw = {}, qh = '', th = '';
    String(a.keys || '').split(/[,，、;；\n]+/).forEach(function (k) { k = fold(k).trim(); if (k) keys.push({ raw: k, words: latin(k).map(stem), han: han(k).join('') }); });
    LANGS.forEach(function (l) {
      latin(a.q[l]).forEach(function (w) { if (!STOP[w]) qw[stem(w)] = 1; }); latin(a.a[l]).forEach(function (w) { if (!STOP[w] && w.length > 3) tw[stem(w)] = 1; });
      qh += '|' + han(a.q[l]).join('|'); th += '|' + han(a.a[l]).join('|');
    });
    var ix = { stamp: stamp, keys: keys, qw: qw, tw: tw, qh: qh, th: th };
    Object.defineProperty(a, '_ix', { value: ix, writable: true, configurable: true, enumerable: false }); return ix;
  }
  function score(a, q) {
    var ix = indexOf(a), s = 0, words = q.words, cover = 0, strong = false;   /* strong: a keyword or the question itself was hit */
    words.forEach(function (w, i) {
      var best = 0;
      ix.keys.forEach(function (k) {
        k.words.forEach(function (kw, ki) {
          var v = 0, whole = k.words.length === 1;
          if (kw === w) v = whole ? 12 : 7; else if (w.length >= 3 && kw.indexOf(w) === 0) v = whole ? 8 : 5; else if (kw.length >= 4 && w.indexOf(kw) === 0) v = 7; else if (near(w, kw)) v = whole ? 8 : 5;
          if (v && !whole && k.words.every(function (x) { return words.indexOf(x) >= 0; })) v = 13;
          if (STOP[kw] && v < 13) v = 0;
          if (v > best) best = v;
        });
      });
      if (best < 5) { if (ix.qw[w]) best = 5; else if (w.length >= 4 && Object.keys(ix.qw).some(function (x) { return x.indexOf(w) === 0 || near(x, w); })) best = 4; else if (ix.tw[w]) best = Math.max(best, 1.5); }
      if (best >= 4) strong = true; if (best) cover++; s += best;
    });
    if (!strong) s = Math.min(s, 1.5); if (words.length > 1 && cover) s *= 0.55 + 0.45 * cover / words.length;
    if (q.han) {
      var h = 0; ix.keys.forEach(function (k) { if (!k.han) return; var v = 0; if (q.han.indexOf(k.han) >= 0) v = 8 + Math.min(6, k.han.length * 2); else if (q.han.length >= 1 && k.han.indexOf(q.han) >= 0) v = 7 + (q.han.length > 1 ? 2 : 0); if (v > h) h = v; });
      if (q.core.length >= 2) { var hit = 0, hitT = 0, t = 0; for (var i = 0; i < q.core.length - 1; i++) { var bi = q.core.substr(i, 2); t++; if (ix.qh.indexOf(bi) >= 0) hit++; else if (ix.th.indexOf(bi) >= 0) hitT++; } if (hit) h = Math.max(h, 3 + 5 * hit / t); else if (hitT) h = Math.max(h, 1.5); }
      s += h;
    }
    return s;
  }
  /* returns [{a, score}], best first; an empty list means: the school has not answered this yet */
  function search(text, answers) {
    var words = latin(text).filter(function (w) { return !STOP[w]; }).map(stem), h = han(text).join('');
    var q = { words: words, han: h, core: h.replace(HANSTOP, '') };
    if (!words.length && !h) return [];
    var r = answers.map(function (a) { return { a: a, score: score(a, q) }; }).filter(function (x) { return x.score >= 4; }).sort(function (x, y) { return y.score - x.score; });
    return r.length ? r.filter(function (x) { return x.score >= r[0].score * 0.45; }).slice(0, 4) : [];
  }

  /* ---------- files ---------- */
  function icsText(s) { return String(s == null ? '' : s).replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1'); }
  function bytes(ch) { var k = ch.codePointAt(0); return k < 0x80 ? 1 : k < 0x800 ? 2 : k < 0x10000 ? 3 : 4; }
  function foldLine(l) { var out = '', len = 0; Array.from(l).forEach(function (ch) { var b = bytes(ch); if (len + b > 73) { out += '\r\n '; len = 1; } out += ch; len += b; }); return out; }
  /* Hong Kong is eight hours ahead of UTC all year, so the times are written in UTC and every calendar shows them right */
  function utc(date, time) { var q = parts(date), t = time.split(':'), d = new Date(Date.UTC(q.y, q.m - 1, q.d, +t[0] - 8, +t[1])); return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + 'T' + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + '00Z'; }
  function ics(events, name) {
    var t = new Date(), stamp = t.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''), L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//OpenDayKit//Visits//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
    if (name) L.push('X-WR-CALNAME:' + icsText(name));
    events.forEach(function (e) {
      L.push('BEGIN:VEVENT', 'UID:' + e.uid + '@opendaykit', 'DTSTAMP:' + stamp, 'DTSTART:' + utc(e.date, e.time), 'DTEND:' + utc(e.date, endTime(e.time, e.mins)), 'SUMMARY:' + icsText(e.title));
      if (e.place) L.push('LOCATION:' + icsText(e.place));
      if (e.text) L.push('DESCRIPTION:' + icsText(e.text));
      if (e.remind) L.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsText(e.title), 'TRIGGER:-P1D', 'END:VALARM');
      L.push('END:VEVENT');
    });
    L.push('END:VCALENDAR'); return L.map(foldLine).join('\r\n') + '\r\n';
  }
  /* a cell that starts like a formula gets an apostrophe, so a spreadsheet never runs what a stranger typed */
  function cell(v) { v = String(v == null ? '' : v); if (/^[=@\t\r]/.test(v) || (/^[+\-]/.test(v) && !/^[+\-]?[\d\s().-]+$/.test(v))) v = "'" + v; return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  function csv(rows) { return '\ufeff' + rows.map(function (r) { return r.map(cell).join(','); }).join('\r\n') + '\r\n'; }

  root.Rules = {
    LANGS: LANGS, pad: pad, iso: iso, parts: parts, safe: safe, lastDay: lastDay, add: add, diff: diff, dow: dow, addMonths: addMonths, today: today, dayOf: dayOf,
    monthsOld: monthsOld, classes: sorted, countDay: countDay, startDay: startDay, classFor: classFor, nextStart: nextStart, findClass: findClass,
    isClosed: isClosed, nextSchoolDay: nextSchoolDay, heads: heads, keyOf: keyOf, taken: taken, slots: slots, typeById: typeById, endTime: endTime,
    search: search, fold: fold, ics: ics, csv: csv, icsText: icsText
  };
})(typeof window === 'undefined' ? globalThis : window);
;
/* lang-en.js */
/* lang-en.js: every word of the tool in English. The other three files have the same keys. */
(function (root) {
  'use strict';
  var M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], D = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'], R = root.Rules;
  function s(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  var f = {
    join: ', ', gap: ' ', year: function (y) { return y; }, monthName: function (m, sh) { return (sh ? MS : M)[m - 1]; }, weekday: function (d) { return D[d].slice(0, 3); }, weekdayLong: function (d) { return D[d]; },
    date: function (i, how) { var q = R.parts(i), d = R.dow(i); return how === 'short' ? D[d].slice(0, 3) + ' ' + q.d + ' ' + MS[q.m - 1] : D[d] + ' ' + q.d + ' ' + M[q.m - 1]; }, fullDate: function (i) { var q = R.parts(i); return q.d + ' ' + M[q.m - 1] + ' ' + q.y; },
    dayMonth: function (d, m) { return d + ' ' + M[m - 1]; }, month: function (y, m) { return M[m - 1] + ' ' + y; }, monthShort: function (y, m) { return MS[m - 1] + ' ' + y; },
    time: function (t) { var a = t.split(':'), h = +a[0]; return (h % 12 || 12) + ':' + a[1] + (h < 12 ? ' am' : ' pm'); },
    age: function (n) { var y = Math.floor(n / 12), m = n % 12; return !y ? s(m, 'month', 'months') : s(y, 'year', 'years') + (m ? ' and ' + s(m, 'month', 'months') : ''); }, monthsOnly: function (n) { return s(n, 'month', 'months'); },
    people: function (a, k) { return s(a, 'adult', 'adults') + (k ? ' and ' + s(k, 'child', 'children') : ''); },
    span: function (ms) { var h = Math.floor(ms / 36e5), d = Math.floor(h / 24); return d ? [d, d === 1 ? 'day' : 'days'] : [h < 1 ? '< 1' : h, h <= 1 ? 'hour' : 'hours']; }
  };
  root.L10N = root.L10N || {};
  root.L10N.en = {
    name: 'English', f: f, title: '{school}: visits and questions | OpenDayKit', skip: 'Skip to the open room',
    family: 'Family', school: 'School', sideLabel: 'Whose side of the house', langLabel: 'Language', sample: 'Sample data',
    sampleNote: 'This school and these families are invented. What you type stays in this browser.', clear: 'Clear my data', watch: 'Watch the tour',
    footBy: 'This demo keeps everything in your browser. For a school, we add one shared list online, with a login for staff.', footHome: 'What it costs and who builds it', footNot: 'Not affiliated with WhatsApp.',
    family_class: 'Which class?', family_hall: 'Book a visit', family_library: 'Questions', family_door: 'My visit', family_office: 'Staff',
    school_class: 'Classes', school_hall: 'Visit times', school_library: 'Answers', school_door: 'Day sheet', school_office: 'Families',
    nWaiting: function (v) { return v.n + ' waiting for you'; }, nowSchool: 'You are now on the school’s side.', undo: 'Undo', close: 'Close', cancel: 'Cancel', save: 'Save', 'delete': 'Delete', done: 'Done', remove: 'Remove', copy: 'Copy', copied: 'Copied', copyNo: 'Your browser did not allow copying. Select the text and copy it by hand.', saved: 'File saved', removed: 'Removed', deleted: 'Deleted', keepIt: 'Keep it',
    clearH: 'Clear my data?', clearP: 'This deletes everything you typed or changed in this browser and brings the sample back.', clearYes: 'Yes, clear it', cleared: 'Cleared. You are back to the sample.',
    primary: 'primary school', primaryShort: 'Primary', month: 'Month', year: 'Year',

    clsH: 'Which class, and when?', birth: 'Child’s birth month', clsIn: 'Your child can join', clsAge: 'On {date} your child will be at least {age} old.', clsYoung: 'For {when} your child is still too young.', clsNow: 'Joining before then? {cls} takes children during the year if there is a place.',
    lineAsk: 'This month is right on the line. When was your child born?', lineOn: 'On {day}', lineBy: 'By {day}', lineFrom: '{day} or later', lineH: 'One more thing to know', lineP: 'Your child’s class depends on the day. Choose one of the two.',
    oldH: 'Old enough for primary school', oldP: 'On {date} your child will be at least {age} old. The oldest class here is {cls}.', future: 'That month is still to come. Choose a month up to today.', noClasses: 'The school has not set up its classes yet.',
    stairs: 'The years that follow', rule: 'The school’s rule: {cls} children must be at least {age} old on {date}.', toHall: 'Choose a visit', toAsk: 'Ask the school',

    hallH: 'Book a visit', moveH: 'Choose another time', hallFor: 'For {cls}, {when}.', kind: 'What kind of visit?', day: 'Which day?', left: function (v) { return v.n === 1 ? '1 place' : v.n + ' places'; }, free: 'Free', full: 'Full', moreDays: 'More days', who: 'Who is coming?', adults: 'Adults', kids: 'Children', fewer: 'Fewer: {what}', more: 'More: {what}',
    details: 'Your details', fillSample: 'Fill in a sample', parent: 'Your name', child: 'Child’s first name', how: 'Where should the school answer?', wa: 'WhatsApp', mail: 'Email', number: 'WhatsApp number', email: 'Email address', oneQ: 'One question for the school, if you have one', knows: 'The school already answers this:',
    kept: 'The school keeps your name, your number or email, your child’s first name and birth month, and this visit. It deletes them after {n} months. You can delete them yourself at any time.', book: 'Book this visit', pickDay: 'Choose a day that is free.', tooMany: function (v) { return v.n === 1 ? 'Only 1 place is left at this time.' : 'Only ' + v.n + ' places are left at this time.'; }, noTimes: 'No visit times are open at the moment. Send the school a question and it will write to you.', already: 'You have a visit: {when}.', seeVisit: 'See my visit', changeTime: 'Change the time', moveIt: 'Move my visit', keepOld: 'Keep the old time',
    errParent: 'Write your name.', errParent2: 'Write the parent’s name.', errChild: 'Write the child’s first name. A nickname is fine.', errPhone: 'Write a phone number with at least 8 digits.', errMail: 'Write an email address, like name@example.com.',

    noVisitH: 'No visit booked yet', noVisitP: 'Your visit, with the calendar file and the way here, will stand in this room.', askedH: 'The school has your question', askedP: 'You have no visit booked. You can still choose one.', doorH: 'Your visit is booked', mins: '{n} minutes', isWaiting: 'The school has your booking and will confirm by {how}.', isConfirmed: 'The school has confirmed your visit by {how}.',
    ics: 'Add to my calendar', icsDone: 'Calendar file saved. Open it to add the visit.', icsTitle: '{type} at {school}', cancelVisit: 'Cancel', cancelH: 'Cancel your visit?', cancelP: 'Your places go to another family.', cancelYes: 'Yes, cancel it', cancelled: 'Your visit is cancelled', bring: 'What to bring', way: 'How to get here', rainH: 'Bad weather?', rainP: 'If the school has to close, it writes to you.', rainBtn: 'What happens in a rainstorm',
    knowH: 'What the school knows about you', knowP: '{child}, born in {birth}. {parent}, {to}. Your visit and your questions. Nothing else, and it is deleted after {n} months.', delUs: 'Delete everything about us', delH: 'Delete everything about you?', delP: 'Your visit is cancelled and your names, number and questions leave the school’s list for good.', delYes: 'Yes, delete it',

    libH: 'Ask a question', libP: 'Write it your way, in any of the four languages', libEx: 'Is there a school bus?', tries: 'Try:', mostAsked: 'Asked most often', noAnswer: 'The school has not answered this yet.', noAnswerP: 'Send your question. It goes on the school’s list, and the answer will be here for the next family too.', notIt: 'Not what you wanted to know?', sendQ: 'Send this question to the school', whoAsks: 'Who is asking, and where should the answer go?', sentH: 'Your question is on the school’s list.', sentP: 'The school will answer by {how}.', onlyIn: 'The school has written this answer in {lang} only.', unchecked: 'The school has not checked this translation yet.',
    in_en: 'English', in_tc: 'Traditional Chinese', in_sc: 'Simplified Chinese', in_fr: 'French',

    tab_list: 'Families', tab_numbers: 'Numbers', tab_data: 'Data', steps: 'Families by step', step_asked: 'Asked', step_booked: 'Visit booked', step_visited: 'Visited', step_offered: 'Place offered', step_accepted: 'Accepted', step_notnow: 'Not now',
    waitH: function (v) { return v.n === 1 ? '1 family is waiting for you' : v.n + ' families are waiting for you'; }, waitP: 'The one that has waited longest is first.', waitNone: 'No family is waiting', waitNoneP: 'When a family books or asks something, it stands here until you answer.', allH: 'All families ({n})', emptyStep: 'No family is at this step.', show_wait: 'Waiting', show_all: 'All', addFam: 'Add a family', dueH: 'Also to do today',
    do_confirm: 'Confirm in {lang}', do_remind: 'Remind in {lang}', do_thanks: 'Thank in {lang}', do_offer: 'Offer a place', do_invite: 'Invite in {lang}', do_answer: 'Send the answer in {lang}', do_weather: 'Write in {lang}', do_write: 'Write the answer', do_came: 'They came', do_accept: 'They accepted',
    k_invite: 'Invite to a visit', k_answer: 'Answer the question', k_confirm: 'Confirm the visit', k_remind: 'Remind the day before', k_thanks: 'Thank after the visit', k_offer: 'Offer a place', k_wait: 'Waiting list', k_weather: 'Closed by bad weather',
    msgTo: 'To {parent}, in {lang}. Change what you like.', msgLabel: 'Message', openWa: 'Open in WhatsApp', openMail: 'Open in email', markSent: 'Mark as sent', youSend: 'You press send yourself. The tool never sends on its own.', smpWa: 'This family is a sample, so WhatsApp asks you which chat to use. You press send yourself.', smpMail: 'This family is a sample, so the address leads nowhere. You press send yourself.', sameIn: 'The same message in English', sentNote: 'Marked as sent to {child}’s family',
    writeIn: 'Write to them in {lang}', clsWord: 'Class', langWord: 'Language', visitWord: 'Visit', noVisitYet: 'None booked', qWord: 'Question', stepWord: 'Step', note: 'Note for colleagues', history: 'What happened', delFam: 'Delete this family', delFamH: 'Delete {child} and family?', delFamP: 'Their names, contact, visit and questions leave the list.', moved: '{child}: {step}', missedNote: '{child}’s family is back at “Asked”',
    log_asked: 'Wrote to the school', log_booked: 'Booked a visit', log_moved: 'Moved the visit', log_cancelled: 'Cancelled the visit', log_missed: 'Did not come', log_visited: 'Visited', log_offered: 'Place offered', log_accepted: 'Accepted', log_notnow: 'Not now', log_confirm: 'Visit confirmed', log_remind: 'Reminder sent', log_thanks: 'Thanked', log_wait: 'Put on the waiting list', log_invite: 'Invited to a visit', log_answer: 'Question answered', log_weather: 'Told about the closure',
    addFamP: 'For a family that phoned or walked in.', parentName: 'Parent’s name', how2: 'Answer by', addIt: 'Add to the list', added: '{child} is on the list',
    numH: 'The numbers', lastDays: 'Last {n} days', num_booked: function (v) { return v.n === 1 ? 'visit booked' : 'visits booked'; }, num_visited: function (v) { return v.n === 1 ? 'family came' : 'families came'; }, num_offered: function (v) { return v.n === 1 ? 'place offered' : 'places offered'; }, num_accepted: function (v) { return v.n === 1 ? 'place accepted' : 'places accepted'; },
    avgWait: 'A family waited {t} for your answer on average.', avgNone: 'You have not answered a family in this time.', selfServe: function (v) { return v.n === 1 ? 'Parents opened a ready answer once.' : 'Parents opened a ready answer ' + v.n + ' times.'; }, topH: 'What parents look up', topNone: 'No answer was opened in this time.', langsH: 'Languages of the families', langsP: 'One block is one family on the list.',
    dataH: 'Your data', csvH: 'Take the list with you', csvP: function (v) { return 'A spreadsheet file with ' + (v.n === 1 ? '1 family' : 'all ' + v.n + ' families') + '. It opens in Excel or Numbers.'; }, csvBtn: 'Save as CSV', keepH: 'Keep it short', keepP: 'The list holds a first name, a birth month, a parent’s name, one contact, visits and questions. No ID number, no photo, no home address.', keepFor: 'Delete a family after', delOld: function (v) { return 'Delete ' + v.n + (v.n === 1 ? ' old family' : ' old families'); }, noOld: 'No family on the list is older than that.', setupH: 'Your set-up as a file', setupP: 'Classes, visit times and answers, without any family. Send it to us and your own kit starts from it.', setupSave: 'Save my set-up', setupOpen: 'Open a set-up file', setupBad: 'This is not a set-up file from OpenDayKit.', setupOk: 'Your set-up is open', clearP2: 'Back to the sample school. Everything you typed is deleted.',
    c_child: 'Child', c_birth: 'Birth month', c_start: 'Start', c_by: 'Contact by', c_to: 'Contact', c_type: 'Kind of visit', c_date: 'Visit date', c_time: 'Time', c_wait: 'Days waiting',

    door_sheet: 'Day sheet', door_details: 'About the school', sheetNone: 'Nobody is expected', sheetNoneP: 'When a family books, the list for that day stands here.', seeTimes: 'See the visit times', sheetSum: function (v) { return s(v.f, 'family', 'families') + ', ' + s(v.p, 'person', 'people'); }, prevDay: 'Day before', nextDay: 'Next day', printIt: 'Print', arrived: 'Arrived', arrivedBtn: 'Arrived', missedBtn: 'Did not come', here: 'Here', people: 'People', p_notes: 'Question or note', hello: 'Say hello',
    stormH: 'Does the school have to close?', stormP: 'Write to every family of the day in its own language.', stormBtn: function (v) { return 'Write to ' + (v.n === 1 ? '1 family' : 'all ' + v.n + ' families'); }, stormH2: 'The school is closed', stormP2: 'Each message cancels the visit and lists the next free times.', stormDone: 'Every family of the day has been told.',

    setClsH: 'Classes and age rule', setClsP: 'Parents get their answer from this. Change it and it changes for them at once.', cutLabel: 'Age is counted on', startLabel: 'School starts in', dayWord: 'Day', weekdayWord: 'Day', midYear: 'Children can also join during the year', atLeast: 'At least this old', yearsWord: 'Years', monthsWord: 'Months', otherNames: 'Name in each language', addCls: 'Add a class', tryRule: 'Try it with a birth month', setsH: 'Start from a ready set', setsP: 'You can change every line afterwards.', set_hk: 'Hong Kong, N1 to K3', set_uk: 'British names', set_fr: 'French names', setDone: 'Classes replaced',
    setHallH: 'Visits coming up', takenOf: '{n} of {of} places taken', bookedOne: 'Booked', noTimes2: 'No visit in the next twelve weeks. Add a time below.', who2: 'Who', allIcs: 'Calendar file with all visits', timesH: 'Your visit times', timesP: 'Parents only see these, and only while there are places.', kindWord: 'Kind', repeat: 'Repeats', rep_week: 'Every week', rep_month: function (v) { return ['First', 'Second', 'Third', 'Fourth'][v.n - 1] + ' of the month'; }, rep_once: 'Once', dateWord: 'Date', startsAt: 'Starts at', minsWord: 'Minutes', placesWord: 'Places', oneFam: 'One family', addTime: 'Add a time', closedH: 'Days without visits', closedP: 'Holidays and staff days.', from: 'From', until: 'Until', addClosed: 'Add days', maxPeople: 'Most people per family', notice: 'Book at least … days ahead',
    openQH: function (v) { return v.n === 1 ? '1 question has no answer yet' : v.n + ' questions have no answer yet'; }, openQNone: 'Every question has an answer', openQNoneP: 'When a parent asks something new, it stands here.', openQP: 'Write the answer once. The next parent who asks finds it.', waits: 'waiting for {t}', answersH: 'Your answers ({n})', answersP: 'Tap one to change it. Each language shows whether someone at your school has checked it.', onlyCheck: 'To check ({n})', addAns: 'Add an answer', allChecked: 'Everything is checked.',
    mk_ok: 'checked', mk_check: 'to check', mk_none: 'missing', newAnsH: 'Write the answer', editAnsH: 'Change the answer', aWord: 'Answer', fromTc: 'Make a draft from the Traditional Chinese', factsHint: '{x} stands for a number from below.', writeOnce: 'One language is enough. Parents who read another one see this text until you add a translation.', checkedBy: 'Someone at our school has read this translation', factsH: 'Numbers in this answer, the same in all four languages', keysWord: 'Words parents may type', keysHint: 'Separate them with commas, in any language.', errAns: 'Write the question and the answer in at least one language.', savedAns: 'Answer saved',
    detH: 'About the school', detP: 'Parents see this on their page and in your messages.', sd_name: 'Name of the school', sd_address: 'Address', sd_way: 'How to get there', sd_bring: 'What to bring, one thing per line', draftDone: 'Draft made. Please check it.',

    subject: 'Your visit to {school}',
    msg: {
      invite: 'Hello {parent},\nThank you for writing to {school}.\n{child} could join {cls} in {start}.\n\nThe next free visits:\n{slots}\n\nTell us which one suits you.\n{school}',
      answer: 'Hello {parent},\nYou asked: “{question}”\n\n{answer}\n\nIf anything is unclear, reply to this message.\n{school}',
      confirm: 'Hello {parent},\nYour visit is confirmed.\n\n{type}\n{date}, {time}\n{people}\n{address}\n\nPlease bring:\n{bring}\n\nIf you need another time, reply to this message.\n{school}',
      remind: 'Hello {parent},\nWe look forward to seeing you and {child} on {date} at {time}.\n\n{address}\n{way}\n\nIf {child} is not well, stay at home and tell us. We will find another day.\n{school}',
      thanks: 'Hello {parent},\nThank you for visiting us with {child}.\n{child} could join {cls} in {start}. If you would like a place, reply “yes” and we will tell you the next step.\nYou can also ask us anything here.\n{school}',
      offer: 'Hello {parent},\nWe are happy to offer {child} a place in {cls} from {start}.\nPlease tell us by {deadline} if you accept. A simple “yes” is enough, and we will send you the registration papers.\n{school}',
      wait: 'Hello {parent},\n{cls} is full for {start}. {child} is on our waiting list.\nWe write to you as soon as a place opens. You do not need to do anything.\nIf your plans change, reply to this message.\n{school}',
      weather: 'Hello {parent},\nThe school is closed on {date} because of the weather, so your visit at {time} cannot take place. Please stay safe.\n\nThe next free visits:\n{slots}\n\nTell us which one suits you.\n{school}'
    },
    tourName: 'Tour', tourPause: 'Pause', tourPlay: 'Play', tourNext: 'Next', tourBack: 'Back', tourSkip: 'Skip the tour', tourPaused: 'Paused', tourStep: 'Step {i} of {n}',
    tour: ['A parent opens your school’s page. This school is invented.', 'One tap, and the whole page speaks their language.', 'They choose a birth month. Your own age rule finds the class.', 'They pick a time that is really free and say who is coming.', 'Booked. They get a calendar file, what to bring and the way.', 'A question? 校車, bus or navette finds the same answer.', 'Your side: every family on one list, the longest wait first.', 'One tap writes the message in the family’s language.', 'For your colleague at the door: a list to print.'],
    tourEndH: 'Your turn', tourEndP: 'Everything you saw works. Try it with your own details.', tourEndFamily: 'Try it as a parent', tourEndSchool: 'Try it as the school', tourEndHome: 'Prices and contact', tourAgain: 'Watch again'
  };
})(typeof window === 'undefined' ? globalThis : window);
;