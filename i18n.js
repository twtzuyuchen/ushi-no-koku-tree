(() => {
  'use strict';

  const LANG_KEY = 'ushi_game_lang_v1';
  let currentLang = localStorage.getItem(LANG_KEY) || (navigator.language && navigator.language.toLowerCase().startsWith('ja') ? 'ja' : 'zh');

  const UI_TEXT = {
    zh: {
      pageTitle: '丑時神木大逃亡 — Ushi-no-Koku Tree Escape',
      titleTag: 'itch.io HTML5 3D 原型（10 種隨機怨念敵人＋隱藏大魔王）',
      gameTitle: '丑時神木大逃亡',
      gameSubtitle: '半夜兩點睡得好好的，又有人抱著鼻屎大的理由來釘我？！',
      p1Title: '第一階段（第一人稱・紅旗白旗虛招戰）',
      p1Desc: '敵人會出「假動作不敲」跟「臨陣換邊」！看清真出招再按 <kbd>A</kbd>/<kbd>D</kbd> 或 <kbd>←</kbd>/<kbd>→</kbd> 瞬閃！',
      p2Title: '第二階段（第三人稱 1v1 Boss 戰）',
      p2Desc: '拔根用 <kbd>WASD</kbd> 狂奔！閃避嘴噴鋼釘、甩頭蠟燭飛彈與瞬移重鎚，撐到 03:00！',
      btnStart: '開始午夜求生',
      btnRestart: '再來一晚',
      btnGallery: (n) => `結局圖鑑 (${n}/35)`,
      btnClose: '關閉',
      galleryTag: '結局收集圖鑑',
      galleryUnlocked: (n, total) => `已解鎖：${n} / ${total}`,
      lockedLabel: '尚未解鎖',
      hpLabel: '樹皮耐久度 (HP)',
      streakNormal: (n) => `無傷連勝：${n} / 3`,
      streakBossHud: '⚠️ 隱藏大魔王降臨中！',
      streakTitleNormal: (n) => `🔥 目前無傷連勝：${n} / 3（連續 3 次無傷通關引出隱藏大魔王！）`,
      streakTitleBoss: '⚠️ 無傷連勝 3 / 3 達成！！下一場【隱藏大魔王・犯人黑影】即將降臨！！',
      enemyPrefix: (name) => `對手：${name}`,
      phase1Badge: '第一階段：固定第一人稱（忍耐中）',
      phase2Badge: '第二階段：1v1 丑時白爛大亂鬥！',
      phase2BossBadge: '⚠️ 隱藏大魔王・犯人黑影戰！',
      meterP1: (d, t) => `忍耐極限（${d}/${t}）`,
      meterP2: '距離天亮 (03:00)',
      scoreText: (d, b) => `閃避 ${d} 次｜撐過白爛招 ${b} 回`,
      fgDollLabel: '草人貼上！',
      waistPop: '扭～♪',
      skillShakeLabel: '搖晃樹冠（掃飛鋼釘＆吹熄蠟燭飛彈）',
      skillReady: '就緒！',
      tipP2: '🔥 1v1 宿命對決：閃過所有白爛招式撐到 03:00 天亮！',
      unrootSub: '忍耐到達極限…',
      unrootMain: '夠了！！老子不演了！！',
      unrootAction: '【 拔 根 逃 亡 】',
      introBadgeNormal: (n) => `今晚隨機登場的參拜者（無傷連勝 ${n}/3）`,
      introBadgeBoss: '⚠️ 連續 3 次無傷通關觸發！隱藏大魔王降臨！',
      introMovePrefix: (name, desc) => `招牌白爛招：${name}（${desc}）`,
      btnIntroGo: '開始應戰！(Enter / 空白鍵)',
      p1PrepareLeft: '草人貼在左邊… 注意虛招！',
      p1PrepareRight: '草人貼在右邊… 注意虛招！',
      p1StrikeLeft: '⚡ 敲下去啦！快按 D / → 閃到右邊！',
      p1StrikeRight: '⚡ 敲下去啦！快按 A / ← 閃到左邊！',
      p1FakeHold: '😏 騙你的！不敲～（不要動！）',
      p1SwitchLeft: '🔄 其實是左邊啦！快按 D / → 閃到右邊！',
      p1SwitchRight: '🔄 其實是右邊啦！快按 A / ← 閃到左邊！',
      toastTooEarly: '太早動了！等他出招再反應！',
      toastPerfectDodge: '完美瞬閃！鐵鎚直接敲空氣！',
      toastSawFake: '看穿虛招！不動如山 +1！',
      toastBaitedFake: '被虛招騙到了！！手滑自投羅網！',
      toastWrongSide: '閃錯邊了！自己撞上五寸釘！',
      toastTooSlow: '慢了一步！五寸釘直接敲進樹幹！',
      toastP1Start: (name) => `${name} 逼近中！等出招瞬間再閃！`,
      toastP2Start: (name) => `${name}：「樹長腳跑了？！那我也不演了！！」`,
      toastSpoilerShout: '「兇手就是管家啦！！！」',
      toastStunBoss: '松果暴擊！把參拜者砸暈 2 秒！',
      toastCleared: (n) => `狂風樹冠！掃飛了 ${n} 發白爛飛彈！`,
      toastShakeEmpty: '搖晃樹冠！',
      toastTripwire: '被犯人的密室魚線絆倒了！！',
      toastShockring: '被劇透音波震到樹葉狂掉！！',
      toastMeleeHit: '被參拜者貼身敲了一鎚！',
      toastTpHit: '瞬移重鎚命中！痛爆了！',
      toastTpDodge: '好險！差點被瞬移砸成木屑！',
      toastProjHit: (name) => `中了${name}的白爛攻擊！！`,
      calloutSpit: '【秘技・口含五寸釘機關槍！】',
      calloutCandle: '【秘技・甩頭蠟燭誘導飛彈！】',
      calloutCandleBoss: '【終極奧義・九連蠟燭全彈發射！！】',
      calloutTp: '【秘技・丑時瞬身重鎚！！】',
      calloutTpBoss: '【黑影分身・真假紅圈瞬移重鎚！！】',
      calloutShadowSig: '【密室魚線＋360° 口噴五寸釘加特林！！】',
      tierLabels: ['一階段原地慘案', '二階段前期慘案', '黎明前終極魔改'],
      perfectBonus: (n) => `（✨ 完美無傷！連勝 ${n}/3）`,
      statOpponent: '本晚對手',
      statHp: '剩餘樹皮耐久',
      statStreak: '目前無傷連勝',
      statCode: '結局編號',
      statEnemy: '對應敵人',
      statPreview: '預覽模式',
      statPreviewSub: '不影響存檔',
      langBtn: '🌐 日本語に切替',
    },
    ja: {
      pageTitle: '丑の刻・御神木大脱走 — Ushi-no-Koku Tree Escape',
      titleTag: 'itch.io HTML5 3D プロトタイプ（ランダム怨念敵10種＋隠しボス）',
      gameTitle: '丑の刻・御神木大脱走',
      gameSubtitle: '午前2時に熟睡してたのに、また鼻クソレベルの恨みで釘を打たれる！？',
      p1Title: '第1フェーズ（一人称・旗揚げフェイント戦）',
      p1Desc: '「打たないフリ」や「直前スイッチ」に騙されるな！本気を見極めて <kbd>A</kbd>/<kbd>D</kbd> or <kbd>←</kbd>/<kbd>→</kbd> 回避！',
      p2Title: '第2フェーズ（三人称 1v1 ボス戦）',
      p2Desc: '抜根して <kbd>WASD</kbd> で爆走！口から釘＆ロウソク弾＆瞬移をかわして 03:00 まで耐えろ！',
      btnStart: '深夜のサバイバル開始',
      btnRestart: 'もう一晩やる',
      btnGallery: (n) => `エンディング図鑑 (${n}/35)`,
      btnClose: '閉じる',
      galleryTag: 'エンディング収集図鑑',
      galleryUnlocked: (n, total) => `解放済み：${n} / ${total}`,
      lockedLabel: '未解放',
      hpLabel: '樹皮の耐久度 (HP)',
      streakNormal: (n) => `ノーダメ連勝：${n} / 3`,
      streakBossHud: '⚠️ 隠しボス降臨中！',
      streakTitleNormal: (n) => `🔥 現在のノーダメ連勝：${n} / 3（3連勝で隠しボス出現！）`,
      streakTitleBoss: '⚠️ ノーダメ3連勝達成！！次戦【隠しボス・犯人の黒影】降臨！！',
      enemyPrefix: (name) => `相手：${name}`,
      phase1Badge: '第1フェーズ：一人称（必死に木のフリ）',
      phase2Badge: '第2フェーズ：1v1 境内ドタバタ鬼ごっこ！',
      phase2BossBadge: '⚠️ 隠しボス・犯人の黒影戦！',
      meterP1: (d, t) => `我慢の限界（${d}/${t}）`,
      meterP2: '夜明け (03:00) まで',
      scoreText: (d, b) => `回避 ${d} 回｜珍技耐え ${b} 回`,
      fgDollLabel: 'わら人形ペタッ！',
      waistPop: 'くねっ♪',
      skillShakeLabel: '枝葉を揺らす（釘＆ロウソク弾を一掃）',
      skillReady: '準備OK！',
      tipP2: '🔥 1v1 宿命の対決：珍技を全部かわして午前3時の夜明けまで逃げ切れ！',
      unrootSub: '我慢の限界に達した…',
      unrootMain: 'もう我慢ならん！！',
      unrootAction: '【 抜 根 逃 走 】',
      introBadgeNormal: (n) => `今夜ランダム登場の参拝者（ノーダメ連勝 ${n}/3）`,
      introBadgeBoss: '⚠️ ノーダメ3連勝達成！隠しボス降臨！',
      introMovePrefix: (name, desc) => `看板珍技：${name}（${desc}）`,
      btnIntroGo: '迎え撃つ！(Enter / Space)',
      p1PrepareLeft: '左側にわら人形… フェイントに注意！',
      p1PrepareRight: '右側にわら人形… フェイントに注意！',
      p1StrikeLeft: '⚡ 打つぞ！D / → で右へ瞬間回避！',
      p1StrikeRight: '⚡ 打つぞ！A / ← で左へ瞬間回避！',
      p1FakeHold: '😏 嘘だよーん！打たない！（動くな！）',
      p1SwitchLeft: '🔄 実は左側でしたー！D / → で右へ回避！',
      p1SwitchRight: '🔄 実は右側でしたー！A / ← で左へ回避！',
      toastTooEarly: '動くのが早すぎる！見極めてから回避しろ！',
      toastPerfectDodge: '完璧な回避！ハンマー空振り乙！',
      toastSawFake: 'フェイント見切った！不動如山 +1！',
      toastBaitedFake: 'フェイントに引っかかった！！勝手に動いて被弾！',
      toastWrongSide: '逆方向に避けた！自分から釘に刺さりに行った！',
      toastTooSlow: '遅かった！五寸釘が樹皮に直撃！',
      toastP1Start: (name) => `${name} が接近中！出招の瞬間に回避せよ！`,
      toastP2Start: (name) => `${name}「木に足が生えて逃げた！？こっちも本気出すぞ！！」`,
      toastSpoilerShout: '「犯人は執事だーー！！！」',
      toastStunBoss: '松ぼっくり直撃！参拝者を2秒スタンさせた！',
      toastCleared: (n) => `強風ブロー！珍弾幕を ${n} 発吹き飛ばした！`,
      toastShakeEmpty: '枝葉を揺らした！',
      toastTripwire: '犯人の密室テグスに引っかかった！！',
      toastShockring: 'ネタバレ音波で葉っぱが吹き飛んだ！！',
      toastMeleeHit: '密着ハンマー直撃！痛っ！',
      toastTpHit: 'テレポートハンマー直撃！木くずになる！',
      toastTpDodge: 'あぶねっ！瞬移ハンマーを間一髪で回避！',
      toastProjHit: (name) => `${name}の珍攻撃が命中！！`,
      calloutSpit: '【秘技・口から五寸釘マシンガン！】',
      calloutCandle: '【秘技・頭ロウソク誘導ミサイル！】',
      calloutCandleBoss: '【最終奥義・九連ロウソク全弾発射！！】',
      calloutTp: '【秘技・丑の刻テレポートハンマー！！】',
      calloutTpBoss: '【黒影分身・偽赤円テレポート重鎚！！】',
      calloutShadowSig: '【密室テグス＋360° 口から五寸釘ガトリング！！】',
      tierLabels: ['第1フェーズ敗北', '第2フェーズ序盤敗北', '夜明け直前の悲劇'],
      perfectBonus: (n) => `（✨ ノーダメ達成！連勝 ${n}/3）`,
      statOpponent: '今夜の相手',
      statHp: '残り樹皮耐久',
      statStreak: 'ノーダメ連勝',
      statCode: 'END番号',
      statEnemy: '担当の敵',
      statPreview: 'プレビュー',
      statPreviewSub: 'セーブ影響なし',
      langBtn: '🌐 切換繁體中文',
    },
  };

  const ENEMIES_JA = {
    hanger: {
      name: 'ハンガー復讐者',
      motive: '「ハンガーを片付けなかっただけで、あいつ白い目で見てきやがった！！」',
      moveName: '【ハンガーブーメラン】',
      moveDesc: 'プラハンガーを投擲、折り返して背後も狙う',
    },
    lemon: {
      name: '唐揚げレモン過激派',
      motive: '「断りもなく唐揚げ全部にレモンかけやがった…最初はそのまま食べたかったのに！！」',
      moveName: '【暴走レモン酸汁】',
      moveDesc: '酸っぱいレモン汁弾＋地面に減速酸プール',
    },
    architect: {
      name: '左右対称ガチ勢建築家',
      motive: '「建築はシンメトリーが命！なのに客が不規則な肉圓（バーワン）型にしろとか言い出した！」',
      moveName: '【絶対対称レーザー】',
      moveDesc: '8方向に完全対称の測量レッドネイル連射',
    },
    read_msg: {
      name: '既読3分ガラスハート',
      motive: '「『今ヒマ？』って送ったのに既読から3分も放置しやがった！この浮気クズ野郎！」',
      moveName: '【連投メッセージ爆撃】',
      moveDesc: '光る「今ヒマ？」「？」弾幕を高速連射',
    },
    tea_10cc: {
      name: '麦茶10cc残しルームメイト',
      motive: '「空ボトル洗いたくないからって、毎回麦茶をひと口だけ残して冷蔵庫に戻しやがる！！！」',
      moveName: '【最後の一口スリップ池】',
      moveDesc: '10cc麦茶の減速プール＋空ボトル投擲',
    },
    spoiler: {
      name: 'ネタバレ被害者の推理オタ',
      motive: '「まだ12ページ目なのに横から覗いて『あ、犯人は執事だよ』って言い放ちやがった！！」',
      moveName: '【ネタバレ音波砲】',
      moveDesc: '犯人の名前を叫んで全体拡散の衝撃波リング放出',
    },
    boba: {
      name: 'タピオカ最後の一粒怨霊',
      motive: '「15分も吸ってるのに最後の一粒だけ底から吸えない！店員に呪われたに違いない！」',
      moveName: '【ストロータピオカ乱射】',
      moveDesc: '太ストローから壁や灯籠で跳ね返る弾力タピオカ連射',
    },
    pudding: {
      name: 'プリンのフタ偏執狂',
      motive: '「プリンのフタを三角形に半分だけ残しやがって…気になって一晩中眠れなかったんだぞ！！」',
      moveName: '【カラメル粘液封印】',
      moveDesc: 'ベタベタのカラメル弾＋減速トラップ',
    },
    pineapple_bun: {
      name: 'ラストメロンパン行列勢',
      motive: '「40分も並んだのに！前の奴が残り3個のメロンパンを買い占めてニヤッと笑ったんだ！！」',
      moveName: '【メロンパン皮クズ嵐】',
      moveDesc: 'サクサクの皮クズ弾幕雨を全方位に撒き散らす',
    },
    hotpot: {
      name: '鍋の掟ガチ勢',
      motive: '「あいつ…パクチーとミックスベジタブルとタロイモを全部鍋にブチ込みやがった！！」',
      moveName: '【禁断三種・熱湯鍋砲】',
      moveDesc: 'パクチー＆三色豆散弾＋溶けたタロイモ沼',
    },
    shadow_culprit: {
      name: '【隠しボス】犯人の黒影',
      motive: '「別に恨みなんてない…こないだおみくじで『大吉』じゃなく『小吉』が出た腹いせに御神木を釘漬けにしてやる！てか木が走るなよ！」',
      moveName: '【密室テグス】＋【偽赤円瞬移】＋【360°釘乱射】＋【九連ロウソク】',
      moveDesc: '全身真っ黒の定番犯人！あらゆる珍技が超強化！',
    },
  };

  const ENDINGS_JA = {
    win_police: {
      badge: 'ノーマルGOODエンド（03:00 夜明け）',
      title: '《午前3時のパトカーサイレン》',
      desc: '巡回警官の懐中電灯が照らす！「深夜に五寸釘で御神木を追い回すのは器物損壊罪だ、署まで来い！」御神木はそっと根を土に戻し何事もなかった顔をした。',
    },
    win_police_boss: {
      badge: '隠しTRUEエンド（黒影撃退）',
      title: '《黒影逮捕・真実はいつもひとつ》',
      desc: '警官隊が神社を包囲し全身真っ黒の犯人を確保（「小吉だっただけなのにぃ！」）。御神木は爽やかに枝葉を揺らし、伝説となった。',
    },
    hanger_0: { title: '《移動式物干しハンガー》', desc: '抜根する間もなく300本のハンガーを打ち込まれ、翌朝から住職の袈裟干し場にされた。' },
    hanger_1: { title: '《ブーメラン賽銭箱ダイブ》', desc: '折り返したハンガーに枝を引っ掛けられ、空中回転して賽銭箱にスッポリ挟まった。' },
    hanger_2: { title: '《整理整頓ガチ標本》', desc: '捕まった挙げ句、全身の葉っぱを色別に四角く畳まされ、御神木のプライドはゼロに。' },
    lemon_0: { title: '《レモン漬け御神木》', desc: 'その場で生レモン汁3リットルを搾られ、町中の野良犬が毎晩樹皮を舐めに来る羽目に。' },
    lemon_1: { title: '《サクサク揚げゴボウ木》', desc: '酸汁で滑って携帯フライヤーにダイブ。根っこに衣をつけられ限定唐揚げメニュー入り。' },
    lemon_2: { title: '《居酒屋の看板木》', desc: 'レモン無しを確認した敵に居酒屋前へ運ばれ、「勝手にレモン掛けません」の看板に。' },
    architect_0: { title: '《強制角刈りキューブ》', desc: '左に3枚多い葉っぱをチェーンソーで刈られ、完全な立方体トピアリーに改造された。' },
    architect_1: { title: '《水準器ガチ封印》', desc: '左右の根の長さが違うと計測され、頭に水準器とシークレットブーツを装着され動けず。' },
    architect_2: { title: '《不規則肉圓美術館》', desc: '逃げる姿に謎のインスピレーションを得た建築家により、肉圓型美術館の柱にされた。' },
    read_msg_0: { title: '《付箋だらけの掲示板木》', desc: '幹に300枚の「今ヒマ？」付箋を貼られ、カラスすら圧に耐えきれず寄り付かなくなった。' },
    read_msg_1: { title: '《24時間即レス神木》', desc: '巨大な既読マークに押し潰され、10秒ごとに「います！」と頷かないと息ができない体に。' },
    read_msg_2: { title: '《SNS晒し炎上バズ》', desc: '力尽きた瞬間を撮られ「この木も3分既読無視してきた」と投稿され一夜でデジタルタトゥー。' },
    tea_10cc_0: { title: '《空ボトル風鈴ツリー》', desc: '10ccだけ残った麦茶ボトルを50本釘付けにされ、風が吹くたび騒音公害を撒き散らす木に。' },
    tea_10cc_1: { title: '《コンビニ冷蔵棚スライディング》', desc: '麦茶で滑って鳥居を飛び出し、麓のコンビニの飲料ケースにそのまま陳列されてしまった。' },
    tea_10cc_2: { title: '《終身ペットボトル洗い係》', desc: '敵のアパートに連行され、1年分の空ボトルを全部洗い終わるまで神社に帰れなくなった。' },
    spoiler_0: { title: '《ネタバレ刻印ツリー》', desc: '幹に名作ミステリー100作品の真犯人名を彫られ、誰も目を合わせない呪いの木になった。' },
    spoiler_1: { title: '《ハードカバー押し花標本》', desc: '推理小説全集に押し潰され、気づけば分厚い単行本の間に挟まれた巨大押し花標本に。' },
    spoiler_2: { title: '《強制1200ページ読書会》', desc: '縛り上げられて1ページ目から結末まで延々とネタバレ解説を聞かされ樹皮がひび割れた。' },
    boba_0: { title: '《巨大バンレイシ（釈迦頭）》', desc: '弾力タピオカを全身に撃ち込まれ、翌朝の参拝客に「神社に巨大な釈迦頭が生えた」と誤解。' },
    boba_1: { title: '《カップの底・完全封印》', desc: '特大ドリンクカップの底に詰め込まれ、最後の一粒と同じく永遠に脱出できなくなった。' },
    boba_2: { title: '《黒糖御神木タピオカ》', desc: 'キレた敵にサイコロ状に刻まれて黒糖煮にされ、翌日ドリンク店の限定トッピングに。' },
    pudding_0: { title: '《樹皮ハーフめくり地獄》', desc: '樹皮をわざと三角形に半分だけ剥がされ、御神木自身も気になって悶絶・気絶した。' },
    pudding_1: { title: '《カラメル神木アンバー》', desc: 'カラメル沼でそのまま固まり、300万年後の考古学者に「古代プリン神木」として発掘された。' },
    pudding_2: { title: '《プッチン巨大プリン》', desc: '特大プリンカップを逆さに被せられ、翌朝住職が外すとプルプル揺れるカラメル味に。' },
    pineapple_bun_0: { title: '《ハト軍団バイキング》', desc: 'メロンパンの皮クズまみれになり、早朝のハト軍団に特大パンと間違われツマヨウジ状態に。' },
    pineapple_bun_1: { title: '《発酵しすぎ鳥居詰まり》', desc: '携帯発酵器に入れられ2倍に膨張、「巨大メロンパン神木」として鳥居にガッチリ挟まった。' },
    pineapple_bun_2: { title: '《パン屋代行並び要員》', desc: '立ちっぱなしが得意とバレてパン屋の前に移植され、毎朝先頭でメロンパン確保係に。' },
    hotpot_0: { title: '《邪道鍋トッピング神木》', desc: '枝にパクチー、幹にミックスベジタブル、根に溶けタロイモを盛られ悪霊すらドン引き。' },
    hotpot_1: { title: '《沸騰タロイモ泥沼》', desc: 'ドロドロに溶けたタロイモ鍋に転落し、出汁を吸い込んでフニャフニャの軟弱木になった。' },
    hotpot_2: { title: '《特製闇鍋テイスティング》', desc: 'IHコンロ横に縛られ「パクチー三色豆タロイモ鍋」を3杯完食させられ魂が昇天した。' },
    shadow_culprit_0: { title: '《アニメ冒頭の定番被害者》', desc: '抜根前に釘漬けにされ、翌朝お馴染みのBGMと共にメガネの小学生が「これは他殺だ」と断言。' },
    shadow_culprit_1: { title: '《テグス鳥居密室事件》', desc: '密室テグスで鳥居に吊るされ、警察が「どうやって木が登ったんだ」と3時間頭を抱えた。' },
    shadow_culprit_2: { title: '《大吉イカサマ協力木》', desc: '夜明け直前に捕まり、毎朝おみくじ箱から「大吉」以外を全部隠す共犯者にされてしまった。' },
  };

  function getLang() { return currentLang; }

  function setLang(lang) {
    currentLang = lang === 'ja' ? 'ja' : 'zh';
    localStorage.setItem(LANG_KEY, currentLang);
    document.documentElement.lang = currentLang === 'ja' ? 'ja' : 'zh-Hant';
    document.title = UI_TEXT[currentLang].pageTitle;
  }

  function toggleLang() {
    setLang(currentLang === 'zh' ? 'ja' : 'zh');
    return currentLang;
  }

  function t(key, ...args) {
    const val = UI_TEXT[currentLang][key];
    return typeof val === 'function' ? val(...args) : val;
  }

  function localizeEnemy(enemy) {
    if (currentLang !== 'ja' || !ENEMIES_JA[enemy.id]) return enemy;
    return { ...enemy, ...ENEMIES_JA[enemy.id] };
  }

  function localizeEnding(ending) {
    if (currentLang !== 'ja' || !ENDINGS_JA[ending.id]) return ending;
    return { ...ending, ...ENDINGS_JA[ending.id] };
  }

  // 初始化語系
  setLang(currentLang);

  window.UshiI18n = {
    getLang,
    setLang,
    toggleLang,
    t,
    localizeEnemy,
    localizeEnding,
  };
})();
