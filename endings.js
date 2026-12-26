(() => {
  'use strict';

  // =========================================================
  // 35 種結局資料表（2 種警察取締好結局 + 33 種專屬惡搞壞結局）
  // tier: 0 = 一階段敗北 | 1 = 二階段前期敗北 | 2 = 二階段後期敗北
  // =========================================================
  const NORMAL_ENDINGS = {
    regular: {
      id: 'win_police',
      code: 'END-00',
      badge: '正常好結局（鬧太久，警察取締）',
      title: '《凌晨三點的警笛聲》',
      desc: '從兩點鬧到三點，聲響大到整條街都醒了。巡邏警察手電筒一照：「半夜拿五寸釘追著古蹟神木跑，毀損公物加妨害安寧，跟我回警局！」神木默默把樹根插回土裡裝作沒事。',
      art: 'police_regular',
    },
    boss: {
      id: 'win_police_boss',
      code: 'END-TRUE',
      badge: '隱藏真結局（擊退黑影）',
      title: '《黑影落網・真相只有一個》',
      desc: '一整隊警察包圍神社把全身塗黑的犯人押上警車（還在喊「我只是抽到小吉啊！」）。神木瀟灑甩甩樹葉，深藏功與名。',
      art: 'police_boss',
    },
  };

  const BAD_ENDINGS = {
    hanger: [
      { id: 'hanger_0', code: 'BAD-01A', title: '《移動曬衣架》', desc: '來不及拔根，全身被釘滿 300 支塑膠衣架，隔天住持直接把你的樹枝拿來曬袈裟。', art: 'hanger_0' },
      { id: 'hanger_1', code: 'BAD-01B', title: '《衣架迴力鏢絆倒》', desc: '逃跑時被折返的衣架精準勾住樹冠，當場空中體操摔進賽錢箱卡死。', art: 'hanger_1' },
      { id: 'hanger_2', code: 'BAD-01C', title: '《收納強迫症標本》', desc: '被抓到後強迫把全身樹葉按顏色折成豆腐干，神木尊嚴徹底歸零。', art: 'hanger_2' },
    ],
    lemon: [
      { id: 'lemon_0', code: 'BAD-02A', title: '《檸檬漬神木》', desc: '原地被擠滿三公升鮮榨檸檬汁，引來全鎮流浪狗半夜狂舔樹皮。', art: 'lemon_0' },
      { id: 'lemon_1', code: 'BAD-02B', title: '《酥脆炸牛蒡》', desc: '踩到酸液滑進敵人自備的攜帶式油鍋，樹根被裹粉炸成酥脆限定版。', art: 'lemon_1' },
      { id: 'lemon_2', code: 'BAD-02C', title: '《居酒屋看板樹》', desc: '確認你沒沾檸檬後把你扛去居酒屋門口，掛上「絕不主動擠檸檬」招牌。', art: 'lemon_2' },
    ],
    architect: [
      { id: 'architect_0', code: 'BAD-03A', title: '《強制理平頭》', desc: '掏出電鋸把多出的三片葉子修掉，整棵樹變成完美的幾何正方體盆栽。', art: 'architect_0' },
      { id: 'architect_1', code: 'BAD-03B', title: '《水平儀封印》', desc: '被量出兩條樹根腳長短不一，當場強制裝上水平儀與增高墊動彈不得。', art: 'architect_1' },
      { id: 'architect_2', code: 'BAD-03C', title: '《不規則肉圓美術館》', desc: '看你逃太狼狽突然靈感爆發，把你塞進水泥模子做成不規則肉圓地基。', art: 'architect_2' },
    ],
    read_msg: [
      { id: 'read_msg_0', code: 'BAD-04A', title: '《訊息便利貼樹》', desc: '樹幹被釘滿三百張「在嗎？」，連路過烏鴉看了都覺得壓力山大不敢停。', art: 'read_msg_0' },
      { id: 'read_msg_1', code: 'BAD-04B', title: '《24H 客服神木》', desc: '被巨大「已讀」氣泡壓住，每 10 秒必須點頭回「我在」才能呼吸。', art: 'read_msg_1' },
      { id: 'read_msg_2', code: 'BAD-04C', title: '《Threads 公審主角》', desc: '力竭時被拍下狼狽逃跑影片上網公審：「這棵樹也已讀我三分鐘！」一夜社死。', art: 'read_msg_2' },
    ],
    tea_10cc: [
      { id: 'tea_10cc_0', code: 'BAD-05A', title: '《空瓶風鈴》', desc: '全身被釘滿 50 個只剩 10cc 的麥茶瓶，風一吹就響起超吵塑膠瓶交響樂。', art: 'tea_10cc_0' },
      { id: 'tea_10cc_1', code: 'BAD-05B', title: '《滑壘進超商》', desc: '踩到最後一口麥茶一路滑出鳥居，直接滑進山下超商飲料冷藏櫃卡住。', art: 'tea_10cc_1' },
      { id: 'tea_10cc_2', code: 'BAD-05C', title: '《終身洗瓶工》', desc: '被抓回租屋處，敵人把整年份空瓶全塞給你，規定洗完才能回神社。', art: 'tea_10cc_2' },
    ],
    spoiler: [
      { id: 'spoiler_0', code: 'BAD-06A', title: '《劇透立牌》', desc: '樹幹被刻滿 100 本經典推理小說兇手名字，從此沒遊客敢靠近這棵樹。', art: 'spoiler_0' },
      { id: 'spoiler_1', code: 'BAD-06B', title: '《精裝書乾燥標本》', desc: '被整套精裝推理全集砸暈，醒來發現自己被夾進書裡做成植物標本。', art: 'spoiler_1' },
      { id: 'spoiler_2', code: 'BAD-06C', title: '《強制 1200 頁讀書會》', desc: '被綁住從第 1 頁聽他劇透完整本長篇小說，聽到樹皮全部龜裂。', art: 'spoiler_2' },
    ],
    boba: [
      { id: 'boba_0', code: 'BAD-07A', title: '《巨型釋迦樹》', desc: '全身被彈性珍珠打滿凹洞，隔天香客還以為神社改種特大號釋迦。', art: 'boba_0' },
      { id: 'boba_1', code: 'BAD-07B', title: '《卡杯底封印》', desc: '被塞進特大號手搖飲料杯底部，怎麼掙扎都像最後一顆珍珠出不來。', art: 'boba_1' },
      { id: 'boba_2', code: 'BAD-07C', title: '《神木 Q 彈波霸》', desc: '敵人吸不到珍珠氣瘋，直接把你切塊煮黑糖，明天飲料店推出限定新品。', art: 'boba_2' },
    ],
    pudding: [
      { id: 'pudding_0', code: 'BAD-08A', title: '《半撕樹皮強迫症》', desc: '樹皮被故意只撕一半留成三角形，害神木自己越看越躁鬱當場氣暈。', art: 'pudding_0' },
      { id: 'pudding_1', code: 'BAD-08B', title: '《焦糖神木琥珀》', desc: '踩進焦糖池凝固，三百萬年後考古學家挖出「史前布丁口味神木」。', art: 'pudding_1' },
      { id: 'pudding_2', code: 'BAD-08C', title: '《倒扣大布丁》', desc: '被巨型布丁杯倒扣蓋住，隔天住持一掀開發現神木變成ㄉㄨㄞ ㄉㄨㄞ焦糖味。', art: 'pudding_2' },
    ],
    pineapple_bun: [
      { id: 'pineapple_bun_0', code: 'BAD-09A', title: '《鴿子自助餐》', desc: '全身黏滿菠蘿皮碎屑，被清晨的鴿子軍團當成特大號麵包啃到剩牙籤。', art: 'pineapple_bun_0' },
      { id: 'pineapple_bun_1', code: 'BAD-09B', title: '《發酵箱巨無霸》', desc: '被塞進攜帶式發酵箱膨脹兩倍大，變成「冰火菠蘿神木」卡在鳥居中間。', art: 'pineapple_bun_1' },
      { id: 'pineapple_bun_2', code: 'BAD-09C', title: '《麵包店代排工具樹》', desc: '看你很會站，直接把你種在麵包店門口第一位，每天幫他搶最後三個麵包。', art: 'pineapple_bun_2' },
    ],
    hotpot: [
      { id: 'hotpot_0', code: 'BAD-10A', title: '《邪教火鍋料》', desc: '樹冠插滿香菜、樹幹鑲滿三色豆、樹根泡芋泥，連路過惡靈都搖頭繞道。', art: 'hotpot_0' },
      { id: 'hotpot_1', code: 'BAD-10B', title: '《滾燙芋泥沼澤》', desc: '掉進煮沸融化的芋泥鍋，整棵樹吸飽湯汁變軟，徹底失去硬漢尊嚴。', art: 'hotpot_1' },
      { id: 'hotpot_2', code: 'BAD-10C', title: '《特調湯底試吃員》', desc: '被綁在電磁爐旁強迫喝完三大鍋「香菜三色豆芋頭鍋」，靈魂直接升天。', art: 'hotpot_2' },
    ],
    shadow_culprit: [
      { id: 'shadow_culprit_0', code: 'BAD-XXA', title: '《柯南開場受害者》', desc: '來不及拔根就倒下，隔天響起經典 BGM，戴眼鏡小學生說「這不是自殺」。', art: 'shadow_0' },
      { id: 'shadow_culprit_1', code: 'BAD-XXB', title: '《魚線鳥居密室》', desc: '被密室魚線五花大綁吊在鳥居上，警方研究三小時搞不懂樹怎麼爬上去的。', art: 'shadow_1' },
      { id: 'shadow_culprit_2', code: 'BAD-XXC', title: '《大吉作弊工具樹》', desc: '差點撐到警察來仍被制服，從此每天被迫幫黑影把籤筒裡「大吉」以外的籤全藏起來。', art: 'shadow_2' },
    ],
  };

  // =========================================================
  // 結局收集存檔管理
  // =========================================================
  const STORAGE_KEY = 'ushi_unlocked_endings_v1';

  function getUnlockedSet() {
    try {
      return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));
    } catch {
      return new Set();
    }
  }

  function unlockEnding(id) {
    const s = getUnlockedSet();
    s.add(id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...s]));
    return s;
  }

  function getAllEndingsList() {
    const i18n = window.UshiI18n;
    const loc = (e) => (i18n ? i18n.localizeEnding(e) : e);
    const lang = i18n ? i18n.getLang() : 'zh';
    const anyEnemy = { ja: 'どの参拝者でも（男女版あり）', en: 'Any worshipper (male/female art)', zh: '任一參拜者（男女版圖）' }[lang];
    const bossEnemy = { ja: '【隠しボス】犯人の黒影', en: '[Hidden Boss] The Shadow Culprit', zh: '隱藏大魔王・犯人黑影' }[lang];

    const list = [
      { ...loc(NORMAL_ENDINGS.regular), enemyName: anyEnemy },
      { ...loc(NORMAL_ENDINGS.boss), enemyName: bossEnemy },
    ];
    const nameMapZh = {
      hanger: '丟衣架復仇者',
      lemon: '唐揚雞原教旨主義者',
      architect: '對稱強迫症建築師',
      read_msg: '已讀三分鐘玻璃心',
      tea_10cc: '10cc 麥茶室友',
      spoiler: '被劇透的推理書蟲',
      boba: '最後一顆珍珠怨靈',
      pudding: '布丁封膜偏執狂',
      pineapple_bun: '最後一顆菠蘿麵包早鳥',
      hotpot: '火鍋原則份子',
      shadow_culprit: '隱藏大魔王・犯人黑影',
    };
    const tiers = i18n ? i18n.t('tierLabels') : ['一階段敗北', '二階段前期敗北', '二階段後期敗北'];
    Object.entries(BAD_ENDINGS).forEach(([enemyId, arr]) => {
      const eName = i18n ? i18n.localizeEnemy({ id: enemyId, name: nameMapZh[enemyId] }).name : nameMapZh[enemyId];
      arr.forEach((e, idx) => {
        const le = loc(e);
        list.push({ ...le, enemyName: eName, badge: `${eName}｜${tiers[idx]}` });
      });
    });
    return list;
  }

  // =========================================================
  // 35 張專屬搞笑漫畫圖卡繪製引擎（Canvas 2D）
  // =========================================================
  function drawMiniTree(ctx, x, y, scale = 1, mood = 'dead', opts = {}) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // 樹幹
    ctx.fillStyle = opts.trunkColor || '#6b4226';
    ctx.strokeStyle = '#1f140d';
    ctx.lineWidth = 4;
    ctx.fillRect(-24, -10, 48, 66);
    ctx.strokeRect(-24, -10, 48, 66);

    // 樹冠
    if (!opts.noCanopy) {
      ctx.fillStyle = opts.canopyColor || '#1e6b3a';
      if (opts.cubeCanopy) {
        ctx.fillRect(-46, -74, 92, 72);
        ctx.strokeRect(-46, -74, 92, 72);
      } else {
        ctx.beginPath();
        ctx.arc(0, -40, 42, 0, Math.PI * 2);
        ctx.arc(-28, -26, 26, 0, Math.PI * 2);
        ctx.arc(28, -26, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // 表情
    ctx.strokeStyle = '#111';
    ctx.fillStyle = '#fff';
    ctx.lineWidth = 3;
    if (mood === 'dead') {
      // X_X 眼神死
      ctx.beginPath();
      ctx.moveTo(-14, 6); ctx.lineTo(-4, 16); ctx.moveTo(-4, 6); ctx.lineTo(-14, 16);
      ctx.moveTo(4, 6); ctx.lineTo(14, 16); ctx.moveTo(14, 6); ctx.lineTo(4, 16);
      ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 32, 8, Math.PI, 0); ctx.stroke();
    } else if (mood === 'smug') {
      // 裝沒事得意臉
      ctx.beginPath(); ctx.arc(-10, 12, 5, 0, Math.PI * 2); ctx.arc(10, 12, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#111';
      ctx.beginPath(); ctx.arc(-10, 12, 2, 0, Math.PI * 2); ctx.arc(10, 12, 2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(0, 22, 10, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    } else if (mood === 'panic') {
      ctx.beginPath(); ctx.arc(-10, 12, 7, 0, Math.PI * 2); ctx.arc(10, 12, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#111';
      ctx.beginPath(); ctx.arc(-10, 12, 2, 0, Math.PI * 2); ctx.arc(10, 12, 2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#7f1d1d';
      ctx.beginPath(); ctx.ellipse(0, 30, 10, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  function drawSpeechBubble(ctx, x, y, text, bg = '#fff', fg = '#111') {
    ctx.save();
    ctx.font = '900 14px "Noto Sans TC", sans-serif';
    const tw = ctx.measureText(text).width;
    const padX = 12, bw = tw + padX * 2, bh = 30;
    ctx.fillStyle = bg;
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(x - bw / 2, y - bh / 2, bw, bh, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y + 1);
    ctx.restore();
  }

  function drawComicBackdrop(ctx, w, h, topCol, botCol, rays = true) {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, topCol);
    grad.addColorStop(1, botCol);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    if (rays) {
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      for (let i = 0; i < 16; i++) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        const a1 = (i * Math.PI * 2) / 16;
        const a2 = a1 + Math.PI / 28;
        ctx.lineTo(Math.cos(a1) * 400, Math.sin(a1) * 400);
        ctx.lineTo(Math.cos(a2) * 400, Math.sin(a2) * 400);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // 地面
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillRect(0, h - 42, w, 42);
  }

  // 圖片快取：若有真實插畫 PNG（assets/endings/<id>.png），優先繪製插畫並加上漫畫金框與編號！
  const imgCache = {};

  function drawCardFrameAndCode(ctx, w, h, code) {
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 5;
    ctx.strokeRect(2.5, 2.5, w - 5, h - 5);

    ctx.fillStyle = 'rgba(0,0,0,0.78)';
    ctx.fillRect(10, h - 30, 92, 22);
    ctx.fillStyle = '#ffd166';
    ctx.font = '900 12px monospace';
    ctx.fillText(code, 18, h - 15);
  }

  function drawEndingCard(canvas, ending) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    const imgId = ending.imgId || ending.id;
    const cached = imgCache[imgId];
    if (cached && cached.status === 'loaded') {
      ctx.clearRect(0, 0, w, h);
      // Cover 滿版裁切繪製，不變形
      const img = cached.img;
      const scale = Math.max(w / img.width, h / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      drawCardFrameAndCode(ctx, w, h, ending.code);
      return;
    }

    // 先畫塗鴉保底，同時嘗試背景載入專屬 PNG 插畫
    drawProceduralEndingCard(canvas, ending);

    if (!cached) {
      const img = new Image();
      imgCache[imgId] = { status: 'loading', img };
      img.onload = () => {
        imgCache[imgId].status = 'loaded';
        drawEndingCard(canvas, ending);
      };
      img.onerror = () => {
        if (img.src.endsWith('.jpg')) {
          img.src = `assets/endings/${imgId}.png`;
        } else {
          imgCache[imgId].status = 'missing';
        }
      };
      img.src = `assets/endings/${imgId}.jpg`;
    }
  }

  function drawProceduralEndingCard(canvas, ending) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const art = ending.art;

    // 1. 警察取締好結局（深夜，鬧太久被取締）
    if (art === 'police_regular' || art === 'police_boss') {
      drawComicBackdrop(ctx, w, h, '#0f172a', '#1e3a8a', true);
      // 深夜月亮
      ctx.fillStyle = '#fef9c3';
      ctx.beginPath(); ctx.arc(w - 60, 52, 24, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#16213f';
      ctx.beginPath(); ctx.arc(w - 48, 44, 20, 0, Math.PI * 2); ctx.fill();
      // 警車
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#111'; ctx.lineWidth = 4;
      ctx.fillRect(215, 118, 170, 62); ctx.strokeRect(215, 118, 170, 62);
      ctx.fillStyle = '#111'; ctx.fillRect(215, 152, 170, 28);
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(240, 126, 52, 22); ctx.fillRect(306, 126, 52, 22);
      // 紅藍警燈
      ctx.fillStyle = '#ef4444'; ctx.fillRect(274, 102, 24, 16);
      ctx.fillStyle = '#3b82f6'; ctx.fillRect(298, 102, 24, 16);
      // 車輪
      ctx.fillStyle = '#111';
      ctx.beginPath(); ctx.arc(252, 184, 16, 0, Math.PI * 2); ctx.arc(348, 184, 16, 0, Math.PI * 2); ctx.fill();
      // 被上銬的參拜者/黑影
      ctx.fillStyle = art === 'police_boss' ? '#09090d' : '#f8fafc';
      ctx.fillRect(162, 128, 34, 52); ctx.strokeRect(162, 128, 34, 52);
      ctx.beginPath(); ctx.arc(179, 114, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // 神木默默插回土裡裝沒事
      drawMiniTree(ctx, 86, 134, 0.95, 'smug');
      drawSpeechBubble(ctx, 86, 38, '我只是一棵普通的樹…', '#fff');
      drawSpeechBubble(ctx, 300, 44, art === 'police_boss' ? '嗚咿嗚咿！我只是抽到小吉啊！' : '嗚咿嗚咿！毀損古蹟現行犯！', '#fee2e2', '#991b1b');
    }

    // 2. 丟衣架復仇者 (3 種)
    else if (art.startsWith('hanger_')) {
      drawComicBackdrop(ctx, w, h, '#0ea5e9', '#1e3a8a', true);
      if (art === 'hanger_0') {
        drawMiniTree(ctx, w / 2, 135, 1.0, 'dead');
        // 樹上掛滿藍色衣架＋袈裟
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
        [-70, -35, 35, 70].forEach((dx) => {
          ctx.beginPath(); ctx.moveTo(w / 2 + dx, 80); ctx.lineTo(w / 2 + dx - 18, 98); ctx.lineTo(w / 2 + dx + 18, 98); ctx.closePath(); ctx.stroke();
          ctx.fillStyle = '#f97316'; ctx.fillRect(w / 2 + dx - 14, 98, 28, 36);
        });
        drawSpeechBubble(ctx, w / 2, 34, '住持：「這棵曬衣架真好用！」', '#fef08a');
      } else if (art === 'hanger_1') {
        // 塞進賽錢箱
        ctx.fillStyle = '#78350f'; ctx.strokeStyle = '#111'; ctx.lineWidth = 4;
        ctx.fillRect(130, 124, 200, 74); ctx.strokeRect(130, 124, 200, 74);
        ctx.fillStyle = '#fef08a'; ctx.font = '900 22px sans-serif'; ctx.fillText('賽 錢 箱', 188, 170);
        drawMiniTree(ctx, 230, 96, 0.72, 'panic');
        drawSpeechBubble(ctx, 230, 32, '衣架迴力鏢精準命中！！', '#fff');
      } else {
        drawMiniTree(ctx, 150, 135, 0.9, 'dead', { noCanopy: true });
        // 折成豆腐干的樹葉堆
        for (let i = 0; i < 4; i++) {
          ctx.fillStyle = i % 2 ? '#16a34a' : '#22c55e';
          ctx.strokeStyle = '#111'; ctx.lineWidth = 3;
          ctx.fillRect(260, 165 - i * 24, 92, 22); ctx.strokeRect(260, 165 - i * 24, 92, 22);
        }
        drawSpeechBubble(ctx, 290, 44, '樹葉全部折成豆腐干！', '#e0f2fe');
      }
    }

    // 3. 唐揚雞原教旨主義者 (3 種)
    else if (art.startsWith('lemon_')) {
      drawComicBackdrop(ctx, w, h, '#eab308', '#854d0e', true);
      if (art === 'lemon_0') {
        drawMiniTree(ctx, 230, 135, 0.95, 'dead', { canopyColor: '#facc15' });
        drawSpeechBubble(ctx, 115, 160, '汪！好香！', '#fff');
        drawSpeechBubble(ctx, 345, 160, '汪汪！檸檬味！', '#fff');
        drawSpeechBubble(ctx, 230, 34, '鮮榨 3 公升檸檬汁醃漬完成', '#fef9c3');
      } else if (art === 'lemon_1') {
        // 大油鍋
        ctx.fillStyle = '#334155'; ctx.strokeStyle = '#111'; ctx.lineWidth = 4;
        ctx.fillRect(110, 130, 240, 68); ctx.strokeRect(110, 130, 240, 68);
        ctx.fillStyle = '#f59e0b'; ctx.fillRect(116, 134, 228, 20);
        drawMiniTree(ctx, 230, 112, 0.85, 'panic', { trunkColor: '#d97706', canopyColor: '#b45309' });
        drawSpeechBubble(ctx, 230, 34, '滋滋滋——酥脆炸神木牛蒡！', '#ffedd5');
      } else {
        drawMiniTree(ctx, 230, 135, 0.95, 'dead');
        ctx.fillStyle = '#fff'; ctx.strokeStyle = '#b91c1c'; ctx.lineWidth = 4;
        ctx.fillRect(110, 128, 240, 46); ctx.strokeRect(110, 128, 240, 46);
        ctx.fillStyle = '#b91c1c'; ctx.font = '900 16px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('本店唐揚雞絕不主動擠檸檬', 230, 157);
        ctx.textAlign = 'start';
        drawSpeechBubble(ctx, 230, 34, '居酒屋原味認證招牌！', '#fef08a');
      }
    }

    // 4. 對稱強迫症建築師 (3 種)
    else if (art.startsWith('architect_')) {
      drawComicBackdrop(ctx, w, h, '#334155', '#0f172a', false);
      // 建築藍圖格線
      ctx.strokeStyle = 'rgba(56,189,248,0.22)'; ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 24) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
      for (let gy = 0; gy < h; gy += 24) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }
      if (art === 'architect_0') {
        drawMiniTree(ctx, 230, 140, 1.0, 'dead', { cubeCanopy: true });
        drawSpeechBubble(ctx, 230, 34, '90° 完美對稱正方體盆栽！', '#e0f2fe');
      } else if (art === 'architect_1') {
        drawMiniTree(ctx, 230, 125, 0.9, 'panic');
        // 綠色水平儀橫在頭上
        ctx.fillStyle = '#84cc16'; ctx.strokeStyle = '#111'; ctx.lineWidth = 3;
        ctx.fillRect(120, 44, 220, 22); ctx.strokeRect(120, 44, 220, 22);
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(230, 55, 7, 0, Math.PI * 2); ctx.fill();
        drawSpeechBubble(ctx, 230, 200, '兩條樹根腳誤差 0.00mm！', '#ecfccb');
      } else {
        // 不規則肉圓建築！
        ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#111'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.ellipse(230, 146, 130, 56, 0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        drawMiniTree(ctx, 230, 130, 0.65, 'dead');
        drawSpeechBubble(ctx, 230, 36, '2026 巨作：《不規則肉圓美術館》', '#fff');
      }
    }

    // 5. 已讀三分鐘玻璃心 (3 種)
    else if (art.startsWith('read_msg_')) {
      drawComicBackdrop(ctx, w, h, '#2563eb', '#1e1b4b', true);
      if (art === 'read_msg_0') {
        drawMiniTree(ctx, 230, 138, 0.95, 'dead');
        [['在嗎？', 165, 95], ['在嗎？', 295, 95], ['在嗎？', 210, 140], ['？', 275, 145]].forEach(([t, bx, by]) => {
          ctx.fillStyle = '#fef08a'; ctx.fillRect(bx - 24, by - 14, 48, 28);
          ctx.fillStyle = '#111'; ctx.font = '700 12px sans-serif'; ctx.fillText(t, bx - 18, by + 4);
        });
        drawSpeechBubble(ctx, 230, 32, '貼滿 300 張「在嗎？」便利貼', '#fff');
      } else if (art === 'read_msg_1') {
        drawMiniTree(ctx, 230, 155, 0.82, 'panic');
        drawSpeechBubble(ctx, 230, 68, '已讀 3 分鐘！！！快回我！！！', '#ef4444', '#fff');
      } else {
        // 手機螢幕公審 Threads
        ctx.fillStyle = '#111'; ctx.fillRect(140, 20, 180, 198);
        ctx.fillStyle = '#fff'; ctx.fillRect(150, 34, 160, 170);
        drawMiniTree(ctx, 230, 126, 0.62, 'panic');
        ctx.fillStyle = '#111'; ctx.font = '900 12px sans-serif';
        ctx.fillText('@玻璃心：這棵樹已讀我！', 158, 54);
        ctx.fillStyle = '#ef4444'; ctx.fillText('❤️ 99.9萬  💬 8.7萬', 165, 194);
      }
    }

    // 6. 10cc 麥茶室友 (3 種)
    else if (art.startsWith('tea_10cc_')) {
      drawComicBackdrop(ctx, w, h, '#d97706', '#451a03', true);
      if (art === 'tea_10cc_0') {
        drawMiniTree(ctx, 230, 138, 0.95, 'dead');
        [-64, -28, 28, 64].forEach((dx) => {
          ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillRect(230 + dx - 8, 92, 16, 36);
          ctx.fillStyle = '#92400e'; ctx.fillRect(230 + dx - 8, 122, 16, 6);
        });
        drawSpeechBubble(ctx, 230, 32, '叮叮咚咚！50 支 10cc 空瓶風鈴', '#fef3c7');
      } else if (art === 'tea_10cc_1') {
        ctx.fillStyle = '#e0f2fe'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 5;
        ctx.fillRect(120, 26, 220, 178); ctx.strokeRect(120, 26, 220, 178);
        drawMiniTree(ctx, 230, 138, 0.85, 'panic');
        drawSpeechBubble(ctx, 230, 44, '超商飲料冷藏櫃新商品：$35', '#fff');
      } else {
        drawMiniTree(ctx, 145, 138, 0.85, 'dead');
        for (let i = 0; i < 6; i++) {
          ctx.fillStyle = 'rgba(255,255,255,0.8)';
          ctx.fillRect(235 + (i % 3) * 34, 110 + Math.floor(i / 3) * 44, 22, 38);
        }
        drawSpeechBubble(ctx, 260, 40, '洗完這 365 支空瓶再回神社！', '#fef3c7');
      }
    }

    // 7. 被劇透的推理書蟲 (3 種)
    else if (art.startsWith('spoiler_')) {
      drawComicBackdrop(ctx, w, h, '#6d28d9', '#1e1b4b', true);
      if (art === 'spoiler_0') {
        drawMiniTree(ctx, 230, 138, 0.95, 'dead');
        drawSpeechBubble(ctx, 230, 142, '兇手是管家／博士／隔壁老王', '#111', '#facc15');
        drawSpeechBubble(ctx, 230, 34, '觀光客：「別看那棵劇透樹！」', '#fff');
      } else if (art === 'spoiler_1') {
        ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = 6;
        ctx.fillRect(95, 55, 270, 140); ctx.strokeRect(95, 55, 270, 140);
        drawMiniTree(ctx, 230, 138, 0.78, 'dead');
        drawSpeechBubble(ctx, 230, 32, '《世界推理全集》神木乾燥標本', '#ede9fe');
      } else {
        drawMiniTree(ctx, 140, 138, 0.85, 'panic');
        drawSpeechBubble(ctx, 305, 86, '第 842 頁兇手又反轉了！', '#fff');
        drawSpeechBubble(ctx, 305, 136, '然後第 1109 頁其實是雙胞胎…', '#fef08a');
      }
    }

    // 8. 最後一顆珍珠怨靈 (3 種)
    else if (art.startsWith('boba_')) {
      drawComicBackdrop(ctx, w, h, '#be185d', '#3b0764', true);
      if (art === 'boba_0') {
        drawMiniTree(ctx, 230, 138, 0.95, 'dead');
        ctx.fillStyle = '#111';
        for (let i = 0; i < 14; i++) {
          ctx.beginPath(); ctx.arc(195 + (i % 4) * 22, 84 + Math.floor(i / 4) * 26, 7, 0, Math.PI * 2); ctx.fill();
        }
        drawSpeechBubble(ctx, 230, 32, '香客：「神社什麼時候種釋迦了？」', '#fce7f3');
      } else if (art === 'boba_1') {
        // 特大號手搖杯
        ctx.fillStyle = 'rgba(255,245,230,0.85)'; ctx.strokeStyle = '#111'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(150, 42); ctx.lineTo(310, 42); ctx.lineTo(285, 198); ctx.lineTo(175, 198); ctx.closePath(); ctx.fill(); ctx.stroke();
        drawMiniTree(ctx, 230, 148, 0.68, 'panic');
        drawSpeechBubble(ctx, 230, 32, '卡在杯底吸不出來！！', '#fff');
      } else {
        ctx.fillStyle = '#451a03'; ctx.beginPath(); ctx.ellipse(230, 165, 120, 42, 0, 0, Math.PI * 2); ctx.fill();
        drawMiniTree(ctx, 230, 125, 0.78, 'dead', { trunkColor: '#292524', canopyColor: '#1c1917' });
        drawSpeechBubble(ctx, 230, 34, '新品上市：黑糖神木 Q 彈波霸 $75', '#fef08a');
      }
    }

    // 9. 布丁封膜偏執狂 (3 種)
    else if (art.startsWith('pudding_')) {
      drawComicBackdrop(ctx, w, h, '#ca8a04', '#713f12', true);
      if (art === 'pudding_0') {
        drawMiniTree(ctx, 230, 138, 0.95, 'panic');
        // 樹幹上殘留一半三角形封膜
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.beginPath(); ctx.moveTo(206, 128); ctx.lineTo(254, 128); ctx.lineTo(206, 182); ctx.closePath(); ctx.fill();
        drawSpeechBubble(ctx, 230, 32, '封膜留一半好煩啊！！氣暈！！', '#fef9c3');
      } else if (art === 'pudding_1') {
        // 焦糖琥珀
        ctx.fillStyle = 'rgba(245,158,11,0.72)'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.ellipse(230, 128, 110, 82, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        drawMiniTree(ctx, 230, 138, 0.8, 'dead');
        drawSpeechBubble(ctx, 230, 32, '三百萬年後出土：布丁神木琥珀', '#fff');
      } else {
        // 倒扣焦糖大布丁
        ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#111'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(155, 86); ctx.lineTo(305, 86); ctx.lineTo(335, 192); ctx.lineTo(125, 192); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#78350f'; ctx.fillRect(155, 74, 150, 24);
        drawSpeechBubble(ctx, 230, 36, 'ㄉㄨㄞ ㄉㄨㄞ！焦糖神木布丁！', '#fef9c3');
      }
    }

    // 10. 最後一顆菠蘿麵包早鳥 (3 種)
    else if (art.startsWith('pineapple_bun_')) {
      drawComicBackdrop(ctx, w, h, '#ea580c', '#7c2d12', true);
      if (art === 'pineapple_bun_0') {
        drawMiniTree(ctx, 230, 138, 0.9, 'panic', { canopyColor: '#f59e0b' });
        drawSpeechBubble(ctx, 110, 82, '咕咕咕！開飯啦！', '#fff');
        drawSpeechBubble(ctx, 355, 82, '咕咕！酥脆菠蘿皮！', '#fff');
      } else if (art === 'pineapple_bun_1') {
        drawMiniTree(ctx, 230, 142, 1.38, 'panic', { canopyColor: '#f59e0b' });
        drawSpeechBubble(ctx, 230, 32, '發酵過度！卡在鳥居中間了！', '#ffedd5');
      } else {
        drawMiniTree(ctx, 165, 138, 0.9, 'dead');
        ctx.fillStyle = '#fff'; ctx.strokeStyle = '#111'; ctx.lineWidth = 3;
        ctx.fillRect(265, 78, 125, 110); ctx.strokeRect(265, 78, 125, 110);
        ctx.fillStyle = '#ea580c'; ctx.font = '900 16px sans-serif'; ctx.fillText('菠蘿麵包屋', 284, 108);
        drawSpeechBubble(ctx, 165, 34, '每天 05:00 代排第一位…', '#fef08a');
      }
    }

    // 11. 火鍋原則份子 (3 種)
    else if (art.startsWith('hotpot_')) {
      drawComicBackdrop(ctx, w, h, '#dc2626', '#450a0a', true);
      if (art === 'hotpot_0') {
        drawMiniTree(ctx, 230, 138, 0.95, 'dead', { canopyColor: '#22c55e' });
        // 三色豆＋芋頭點綴
        [[212, 136, '#facc15'], [230, 146, '#ef4444'], [246, 138, '#22c55e'], [230, 178, '#a855f7']].forEach(([px, py, c]) => {
          ctx.fillStyle = c; ctx.beginPath(); ctx.arc(px, py, 9, 0, Math.PI * 2); ctx.fill();
        });
        drawSpeechBubble(ctx, 230, 32, '香菜＋三色豆＋芋頭邪教神木！', '#fee2e2');
      } else if (art === 'hotpot_1') {
        ctx.fillStyle = '#9333ea'; ctx.beginPath(); ctx.ellipse(230, 174, 150, 36, 0, 0, Math.PI * 2); ctx.fill();
        drawMiniTree(ctx, 230, 145, 0.85, 'dead');
        drawSpeechBubble(ctx, 230, 34, '咕嚕咕嚕…融化芋泥沼澤…', '#f3e8ff');
      } else {
        drawMiniTree(ctx, 155, 138, 0.85, 'panic');
        ctx.fillStyle = '#334155'; ctx.fillRect(245, 124, 120, 62);
        ctx.fillStyle = '#a855f7'; ctx.fillRect(252, 128, 106, 16);
        drawSpeechBubble(ctx, 300, 56, '把這三鍋特調湯底喝完！！', '#fee2e2', '#991b1b');
      }
    }

    // 12. 隱藏大魔王：犯人黑影 (3 種)
    else if (art.startsWith('shadow_')) {
      drawComicBackdrop(ctx, w, h, '#18181b', '#09090b', true);
      if (art === 'shadow_0') {
        drawMiniTree(ctx, 230, 145, 0.9, 'dead');
        // 黃色犯罪現場封鎖線
        ctx.fillStyle = '#facc15';
        ctx.save(); ctx.translate(0, 110); ctx.rotate(-0.08);
        ctx.fillRect(-10, 0, w + 20, 24);
        ctx.fillStyle = '#111'; ctx.font = '900 13px sans-serif';
        ctx.fillText('KEEP OUT  犯罪現場  KEEP OUT  犯罪現場  KEEP OUT', 10, 17);
        ctx.restore();
        drawSpeechBubble(ctx, 230, 36, '眼鏡小學生：「這不是自殺！」', '#fff');
      } else if (art === 'shadow_1') {
        // 紅色鳥居＋魚線吊著神木
        ctx.fillStyle = '#b91c1c';
        ctx.fillRect(90, 44, 280, 18); ctx.fillRect(120, 44, 20, 154); ctx.fillRect(320, 44, 20, 154);
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(230, 62); ctx.lineTo(230, 105); ctx.stroke();
        drawMiniTree(ctx, 230, 142, 0.72, 'panic');
        drawSpeechBubble(ctx, 230, 28, '魚線鳥居密室懸案！', '#e0f2fe');
      } else {
        drawMiniTree(ctx, 165, 138, 0.88, 'dead');
        ctx.fillStyle = '#b45309'; ctx.fillRect(265, 96, 86, 92);
        ctx.fillStyle = '#fef08a'; ctx.font = '900 18px sans-serif'; ctx.fillText('大吉', 288, 86);
        drawSpeechBubble(ctx, 245, 34, '黑影：「把非大吉的籤全藏起來！」', '#ef4444', '#fff');
      }
    }

    // 漫畫外框與結局編號戳章
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 5;
    ctx.strokeRect(2.5, 2.5, w - 5, h - 5);

    ctx.fillStyle = 'rgba(0,0,0,0.78)';
    ctx.fillRect(10, h - 30, 92, 22);
    ctx.fillStyle = '#ffd166';
    ctx.font = '900 12px monospace';
    ctx.fillText(ending.code, 18, h - 15);
  }

  window.UshiEndings = {
    NORMAL_ENDINGS,
    BAD_ENDINGS,
    getUnlockedSet,
    unlockEnding,
    getAllEndingsList,
    drawEndingCard,
  };
})();
