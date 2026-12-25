(() => {
  'use strict';

  // =========================================================
  // 11 位敵人完全獨立客製化造型繪製模組（320×380 高解析紙片人）
  // 座標系基於 256×320 設計，自動縮放適配任意 canvas 尺寸
  // =========================================================
  function drawEnemyOnCtx(ctx, w, h, enemy, pose = 'idle') {
    ctx.save();
    ctx.clearRect(0, 0, w, h);
    ctx.scale(w / 256, h / 320);

    const id = enemy.id;
    const isShadow = id === 'shadow_culprit';

    // 1. 腳下陰影與專屬光環
    ctx.fillStyle = isShadow ? 'rgba(220, 38, 38, 0.35)' : 'rgba(0,0,0,0.34)';
    ctx.beginPath();
    ctx.ellipse(128, 302, 60, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    if (isShadow) {
      // 犯人黑影：紫紅殺氣光環
      const aura = ctx.createRadialGradient(128, 160, 20, 128, 160, 118);
      aura.addColorStop(0, 'rgba(239, 68, 68, 0.35)');
      aura.addColorStop(0.6, 'rgba(88, 28, 135, 0.22)');
      aura.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 20, 256, 290);
    } else if (id === 'read_msg') {
      // 玻璃心：漂浮藍色「已讀」氣泡背景
      ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.beginPath(); ctx.roundRect(14, 70, 54, 24, 8); ctx.fill();
      ctx.beginPath(); ctx.roundRect(188, 92, 54, 24, 8); ctx.fill();
      ctx.fillStyle = '#bae6fd'; ctx.font = '900 11px sans-serif';
      ctx.fillText('已讀 3m', 19, 86);
      ctx.fillText('在嗎？', 196, 108);
    } else if (id === 'hotpot') {
      // 火鍋原則份子：滾燙蒸汽背景
      ctx.strokeStyle = 'rgba(255, 180, 140, 0.45)';
      ctx.lineWidth = 4;
      [68, 188].forEach((sx) => {
        ctx.beginPath();
        ctx.moveTo(sx, 240);
        ctx.bezierCurveTo(sx - 12, 200, sx + 12, 160, sx, 120);
        ctx.stroke();
      });
    }

    // 2. 身體與專屬服裝輪廓
    drawBodyAndOutfit(ctx, id, isShadow);

    // 3. 頭部、專屬髮型與臉部
    drawHeadAndHair(ctx, id, isShadow);

    // 4. 臉部表情（配合 pose: idle / windup / spotted / spit / teleport）
    drawFaceExpression(ctx, id, isShadow, pose);

    // 5. 頭頂五德鐵環、蠟燭與角色專屬頭飾
    drawHeadgearAndCandles(ctx, id, isShadow, pose);

    // 6. 左手稻草人 + 右手角色專屬武器！
    drawHeldProps(ctx, id, isShadow, pose);

    // 7. 驚嚇符號
    if (pose === 'spotted') {
      ctx.font = '900 44px sans-serif';
      ctx.fillStyle = '#ffd166';
      ctx.strokeStyle = '#b91c1c';
      ctx.lineWidth = 6;
      ctx.strokeText('！？', 152, 58);
      ctx.fillText('！？', 152, 58);
    }

    ctx.restore();
  }

  function drawBodyAndOutfit(ctx, id, isShadow) {
    ctx.lineWidth = 5.5;
    ctx.strokeStyle = isShadow ? '#ef4444' : '#1f2937';

    if (isShadow) {
      // 柯南標準精壯剪影輪廓（寬肩細腰）
      ctx.fillStyle = '#07070b';
      ctx.beginPath();
      ctx.moveTo(76, 134);
      ctx.lineTo(180, 134);
      ctx.lineTo(170, 224);
      ctx.lineTo(184, 298);
      ctx.lineTo(140, 298);
      ctx.lineTo(128, 248);
      ctx.lineTo(116, 298);
      ctx.lineTo(72, 298);
      ctx.lineTo(86, 224);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      return;
    }

    // 基礎白衣本體（依角色微調版型與顏色）
    const baseColors = {
      hanger: '#f8fafc',
      lemon: '#fffbeb',
      architect: '#f1f5f9',
      read_msg: '#dbeafe',
      tea_10cc: '#fef3c7',
      spoiler: '#ede9fe',
      boba: '#fff7ed',
      pudding: '#fef9c3',
      pineapple_bun: '#ffedd5',
      hotpot: '#fef2f2',
    };
    ctx.fillStyle = baseColors[id] || '#f8f9fa';
    ctx.beginPath();
    ctx.moveTo(84, 134);
    ctx.lineTo(172, 134);
    ctx.lineTo(186, 296);
    ctx.lineTo(70, 296);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 角色專屬服飾層
    if (id === 'hanger') {
      // 家政條紋圍裙
      ctx.fillStyle = '#fbcfe8';
      ctx.fillRect(92, 168, 72, 114);
      ctx.strokeRect(92, 168, 72, 114);
      ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 3;
      for (let x = 104; x <= 156; x += 14) {
        ctx.beginPath(); ctx.moveTo(x, 170); ctx.lineTo(x, 280); ctx.stroke();
      }
      // 粉紅橡膠手套（左右手袖口）
      ctx.fillStyle = '#f472b6'; ctx.strokeStyle = '#1f2937'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(70, 186, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(186, 186, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (id === 'lemon') {
      // 居酒屋深藍法被＋「原味」徽章
      ctx.fillStyle = '#1e3a8a';
      ctx.fillRect(82, 136, 92, 132);
      ctx.strokeRect(82, 136, 92, 132);
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.arc(128, 206, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1e3a8a'; ctx.font = '900 20px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('原味', 128, 213); ctx.textAlign = 'start';
    } else if (id === 'architect') {
      // 建築師西裝剪裁＋紅領結＋對稱鈕扣
      ctx.fillStyle = '#1e293b';
      ctx.beginPath(); ctx.moveTo(84, 134); ctx.lineTo(128, 198); ctx.lineTo(172, 134); ctx.lineTo(182, 294); ctx.lineTo(74, 294); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.moveTo(104, 134); ctx.lineTo(128, 196); ctx.lineTo(152, 134); ctx.closePath(); ctx.fill();
      // 紅領結
      ctx.fillStyle = '#dc2626';
      ctx.beginPath(); ctx.moveTo(128, 154); ctx.lineTo(110, 144); ctx.lineTo(110, 164); ctx.closePath();
      ctx.moveTo(128, 154); ctx.lineTo(146, 144); ctx.lineTo(146, 164); ctx.closePath(); ctx.fill();
      // 背後建築藍圖捲筒
      ctx.fillStyle = '#38bdf8'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 4;
      ctx.save(); ctx.translate(168, 152); ctx.rotate(0.45);
      ctx.fillRect(-10, -45, 20, 72); ctx.strokeRect(-10, -45, 20, 72);
      ctx.restore();
    } else if (id === 'read_msg') {
      // 寬大帽T拉繩＋胸口巨大未讀紅點
      ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(114, 140); ctx.lineTo(110, 184); ctx.moveTo(142, 140); ctx.lineTo(146, 184); ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.arc(128, 214, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = '900 18px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('99+', 128, 220); ctx.textAlign = 'start';
    } else if (id === 'tea_10cc') {
      // 條紋睡衣內搭＋空寶特瓶項鍊
      ctx.strokeStyle = '#60a5fa'; ctx.lineWidth = 5;
      for (let y = 152; y <= 284; y += 22) {
        ctx.beginPath(); ctx.moveTo(80, y); ctx.lineTo(176, y); ctx.stroke();
      }
      // 掛在胸口的迷你 10cc 空瓶
      ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.strokeStyle = '#1f2937'; ctx.lineWidth = 3;
      ctx.fillRect(118, 174, 20, 38); ctx.strokeRect(118, 174, 20, 38);
      ctx.fillStyle = '#92400e'; ctx.fillRect(119, 204, 18, 7);
    } else if (id === 'spoiler') {
      // 福爾摩斯偵探格子斗篷
      ctx.fillStyle = '#92400e';
      ctx.beginPath(); ctx.moveTo(82, 136); ctx.lineTo(174, 136); ctx.lineTo(192, 220); ctx.lineTo(64, 220); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#fcd34d'; ctx.lineWidth = 2.5;
      for (let x = 84; x <= 172; x += 22) { ctx.beginPath(); ctx.moveTo(x, 138); ctx.lineTo(x, 218); ctx.stroke(); }
      for (let y = 156; y <= 204; y += 22) { ctx.beginPath(); ctx.moveTo(74, y); ctx.lineTo(182, y); ctx.stroke(); }
    } else if (id === 'boba') {
      // 黑糖虎紋手搖杯衣＋底部一堆黑珍珠！
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.moveTo(78, 210); ctx.quadraticCurveTo(104, 232, 128, 212); ctx.quadraticCurveTo(154, 236, 178, 210);
      ctx.lineTo(184, 294); ctx.lineTo(72, 294); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#18181b';
      for (let i = 0; i < 10; i++) {
        ctx.beginPath(); ctx.arc(88 + (i % 5) * 20, 268 + Math.floor(i / 5) * 16, 7.5, 0, Math.PI * 2); ctx.fill();
      }
    } else if (id === 'pudding') {
      // 焦糖淋醬披肩＋胸口黏著撕一半的三角形封膜！
      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.moveTo(84, 134); ctx.lineTo(172, 134); ctx.lineTo(176, 176);
      ctx.quadraticCurveTo(158, 198, 144, 174); ctx.quadraticCurveTo(128, 206, 112, 174); ctx.quadraticCurveTo(96, 196, 80, 176);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // 殘留一半三角形封膜
      ctx.fillStyle = 'rgba(255,255,255,0.82)'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(104, 214); ctx.lineTo(154, 214); ctx.lineTo(104, 260); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (id === 'pineapple_bun') {
      // 金黃菠蘿格紋酥皮裝甲
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(88, 152, 80, 126); ctx.strokeRect(88, 152, 80, 126);
      ctx.strokeStyle = '#92400e'; ctx.lineWidth = 3;
      for (let d = -80; d <= 120; d += 22) {
        ctx.beginPath(); ctx.moveTo(88, 152 + d); ctx.lineTo(168, 232 + d); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(168, 152 + d); ctx.lineTo(88, 232 + d); ctx.stroke();
      }
    } else if (id === 'hotpot') {
      // 紅圍裙寫大「鍋」字
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(88, 160, 80, 124); ctx.strokeRect(88, 160, 80, 124);
      ctx.fillStyle = '#fef08a'; ctx.font = '900 40px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('鍋', 128, 232); ctx.textAlign = 'start';
    }
  }

  function drawHeadAndHair(ctx, id, isShadow) {
    if (isShadow) {
      ctx.fillStyle = '#07070b';
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(128, 98, 38, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      return;
    }

    // 專屬髮型底層
    if (id === 'hotpot') {
      // 怒髮衝冠火焰紅髮！
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(82, 110); ctx.lineTo(72, 66); ctx.lineTo(98, 76); ctx.lineTo(114, 44);
      ctx.lineTo(128, 70); ctx.lineTo(146, 44); ctx.lineTo(160, 76); ctx.lineTo(186, 66); ctx.lineTo(174, 110);
      ctx.closePath(); ctx.fill();
    } else if (id === 'boba') {
      // 雙珍珠丸子頭！
      ctx.fillStyle = '#18181b';
      ctx.beginPath(); ctx.arc(84, 72, 20, 0, Math.PI * 2); ctx.arc(172, 72, 20, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(128, 98, 40, 0, Math.PI * 2); ctx.fill();
    } else if (id === 'pudding') {
      // 焦糖鮑伯頭
      ctx.fillStyle = '#78350f';
      ctx.beginPath(); ctx.arc(128, 98, 43, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(85, 98, 86, 38);
    } else if (id === 'hanger') {
      // 捲髮包頭＋左右粉紅髮捲
      ctx.fillStyle = '#334155';
      ctx.beginPath(); ctx.arc(128, 98, 42, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f472b6'; ctx.strokeStyle = '#111'; ctx.lineWidth = 3;
      ctx.fillRect(74, 82, 16, 28); ctx.strokeRect(74, 82, 16, 28);
      ctx.fillRect(166, 82, 16, 28); ctx.strokeRect(166, 82, 16, 28);
    } else if (id === 'architect') {
      // 50/50 完美中分銀灰菁英髮型
      ctx.fillStyle = '#475569';
      ctx.beginPath(); ctx.arc(128, 98, 41, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = '#111827';
      ctx.beginPath(); ctx.arc(128, 98, 41, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(87, 98, 82, 46);
    }

    // 臉部膚色（玻璃心偏藍光蒼白、菠蘿早鳥紅溫爆氣！）
    const skinCol = id === 'read_msg' ? '#dbeafe' : id === 'pineapple_bun' ? '#fca5a5' : '#fde2c8';
    ctx.fillStyle = skinCol;
    ctx.beginPath(); ctx.ellipse(128, 102, 29, 32, 0, 0, Math.PI * 2); ctx.fill();

    // 角色臉上額外特徵（呆毛、中分劉海、鉢巻、眼鏡、吸管）
    if (id === 'architect') {
      // 完美中分劉海＋對稱小鬍子
      ctx.fillStyle = '#475569';
      ctx.beginPath(); ctx.moveTo(128, 70); ctx.lineTo(96, 92); ctx.lineTo(98, 72); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(128, 70); ctx.lineTo(160, 92); ctx.lineTo(158, 72); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(114, 112, 11, 4); ctx.fillRect(131, 112, 11, 4);
    } else if (id === 'lemon') {
      // 居酒屋必勝白頭帶
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#111'; ctx.lineWidth = 3;
      ctx.fillRect(96, 74, 64, 12); ctx.strokeRect(96, 74, 64, 12);
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(128, 80, 5, 0, Math.PI * 2); ctx.fill();
    } else if (id === 'tea_10cc') {
      // 巨型亂翹呆毛
      ctx.strokeStyle = '#111827'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(128, 60); ctx.quadraticCurveTo(148, 36, 160, 56); ctx.stroke();
    } else if (id === 'read_msg') {
      // 暴哭淚痕＋重黑眼圈
      ctx.fillStyle = '#60a5fa';
      ctx.fillRect(112, 104, 7, 22); ctx.fillRect(137, 104, 7, 22);
    }
  }

  function drawFaceExpression(ctx, id, isShadow, pose) {
    ctx.lineWidth = 4;
    if (isShadow) {
      // 柯南犯人經典銳利白眼＋鋸齒奸笑！
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.ellipse(115, 96, 10, 6, 0.28, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(141, 96, 10, 6, -0.28, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.arc(116, 96, 3.2, 0, Math.PI * 2); ctx.arc(140, 96, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(128, 114, 16, 0.08 * Math.PI, 0.92 * Math.PI); ctx.closePath(); ctx.fill();
      return;
    }

    ctx.strokeStyle = '#111';
    ctx.fillStyle = '#111';

    if (pose === 'spotted') {
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(117, 98, 8, 0, Math.PI * 2); ctx.arc(139, 98, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#111';
      ctx.beginPath(); ctx.arc(117, 98, 3, 0, Math.PI * 2); ctx.arc(139, 98, 3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(128, 118, 8, 11, 0, 0, Math.PI * 2); ctx.fill();
    } else if (pose === 'spit') {
      ctx.beginPath(); ctx.moveTo(108, 89); ctx.lineTo(124, 95); ctx.moveTo(148, 89); ctx.lineTo(132, 95); ctx.stroke();
      ctx.beginPath(); ctx.arc(117, 98, 3.5, 0, Math.PI * 2); ctx.arc(139, 98, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#7f1d1d';
      ctx.beginPath(); ctx.ellipse(128, 119, 14, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e2e8f0'; ctx.fillRect(120, 115, 16, 4);
    } else if (pose === 'teleport') {
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.arc(117, 99, 6, 0, Math.PI * 2); ctx.arc(139, 99, 6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(114, 118); ctx.quadraticCurveTo(128, 128, 142, 118); ctx.stroke();
    } else if (id === 'spoiler') {
      // 反光厚重推理宅眼鏡！
      ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(116, 98, 11, 0, Math.PI * 2); ctx.arc(140, 98, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(111, 93); ctx.lineTo(120, 102); ctx.moveTo(135, 93); ctx.lineTo(144, 102); ctx.stroke();
      ctx.strokeStyle = '#111';
      ctx.beginPath(); ctx.moveTo(118, 119); ctx.quadraticCurveTo(128, 125, 138, 119); ctx.stroke();
    } else if (id === 'pineapple_bun') {
      // 紅血絲暴走雙眼
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(116, 98, 8, 0, Math.PI * 2); ctx.arc(140, 98, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.arc(116, 98, 3.5, 0, Math.PI * 2); ctx.arc(140, 98, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#7f1d1d';
      ctx.beginPath(); ctx.rect(115, 114, 26, 10); ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(108, 91); ctx.lineTo(124, 97); ctx.moveTo(148, 91); ctx.lineTo(132, 97); ctx.stroke();
      ctx.beginPath(); ctx.arc(117, 100, 3.5, 0, Math.PI * 2); ctx.arc(139, 100, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(118, 119); ctx.lineTo(138, 119); ctx.stroke();
    }

    // 珍奶怨靈嘴叼粗吸管
    if (id === 'boba') {
      ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(134, 119); ctx.lineTo(166, 136); ctx.stroke();
    }
    // 建築師單片眼鏡
    if (id === 'architect') {
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(139, 100, 10, 0, Math.PI * 2); ctx.stroke();
    }
  }

  function drawHeadgearAndCandles(ctx, id, isShadow, pose) {
    // 五德鐵環
    ctx.strokeStyle = isShadow ? '#ef4444' : '#4b5563';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.ellipse(128, 66, 38, 9, 0, 0, Math.PI * 2); ctx.stroke();

    // 角色專屬頭飾
    if (id === 'hanger') {
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(128, 22); ctx.lineTo(84, 54); ctx.lineTo(172, 54); ctx.closePath(); ctx.stroke();
    } else if (id === 'lemon') {
      ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#ca8a04'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(128, 56, 22, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (id === 'architect') {
      // 發光綠色水平儀
      ctx.fillStyle = '#84cc16'; ctx.strokeStyle = '#111'; ctx.lineWidth = 3;
      ctx.fillRect(84, 46, 88, 14); ctx.strokeRect(84, 46, 88, 14);
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(128, 53, 4.5, 0, Math.PI * 2); ctx.fill();
    } else if (id === 'tea_10cc') {
      // 倒插 2L 寶特瓶
      ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 3;
      ctx.fillRect(112, 16, 32, 46); ctx.strokeRect(112, 16, 32, 46);
      ctx.fillStyle = '#92400e'; ctx.fillRect(114, 52, 28, 8);
    } else if (id === 'boba') {
      // 珍奶杯蓋＋巨大粉紅吸管
      ctx.fillStyle = '#f472b6'; ctx.fillRect(92, 50, 72, 10);
      ctx.fillStyle = '#ec4899'; ctx.fillRect(122, 14, 12, 44);
    } else if (id === 'pudding') {
      // 倒扣大布丁＋焦糖頂
      ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#111'; ctx.lineWidth = 3;
      ctx.fillRect(106, 34, 44, 28); ctx.strokeRect(106, 34, 44, 28);
      ctx.fillStyle = '#78350f'; ctx.fillRect(106, 28, 44, 10);
    } else if (id === 'pineapple_bun') {
      // 頭頂三顆金黃菠蘿麵包
      [96, 128, 160].forEach((bx) => {
        ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(bx, 50, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
    } else if (id === 'hotpot') {
      // 沸騰小火鍋＋香菜葉＋紫芋頭
      ctx.fillStyle = '#334155'; ctx.strokeStyle = '#111'; ctx.lineWidth = 3;
      ctx.fillRect(94, 34, 68, 28); ctx.strokeRect(94, 34, 68, 28);
      ctx.fillStyle = '#ef4444'; ctx.fillRect(98, 30, 60, 8);
      ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(112, 26, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#a855f7'; ctx.beginPath(); ctx.arc(144, 26, 8, 0, Math.PI * 2); ctx.fill();
    }

    // 三根蠟燭（玻璃心改三支發光手機！）
    const candleXs = [102, 128, 154];
    candleXs.forEach((cx) => {
      if (id === 'read_msg') {
        ctx.fillStyle = '#0f172a'; ctx.fillRect(cx - 7, 30, 14, 30);
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(cx - 5, 33, 10, 22);
      } else {
        ctx.fillStyle = '#fffbeb';
        ctx.fillRect(cx - 4, 34, 8, 28);
      }
      if (pose !== 'snuffed') {
        ctx.fillStyle = isShadow ? '#ef4444' : '#ff9f1c';
        ctx.beginPath(); ctx.ellipse(cx, 22, 6, 11, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff3b0';
        ctx.beginPath(); ctx.ellipse(cx, 24, 3, 6, 0, 0, Math.PI * 2); ctx.fill();
      }
    });
  }

  function drawHeldProps(ctx, id, isShadow, pose) {
    // 左手稻草人
    ctx.fillStyle = '#d4a373';
    ctx.strokeStyle = '#5c4033';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(62, 174, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillRect(54, 186, 16, 28); ctx.strokeRect(54, 186, 16, 28);

    // 右手角色專屬武器！
    const raiseY = pose === 'windup' ? -44 : 0;
    ctx.save();
    ctx.translate(0, raiseY);

    if (id === 'hanger') {
      // 巨型藍色塑膠衣架
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(198, 130); ctx.lineTo(174, 172); ctx.lineTo(224, 172); ctx.closePath(); ctx.stroke();
    } else if (id === 'architect') {
      // 巨型金屬丁字尺
      ctx.fillStyle = '#94a3b8'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 4;
      ctx.fillRect(190, 126, 14, 84); ctx.strokeRect(190, 126, 14, 84);
      ctx.fillRect(172, 120, 50, 14); ctx.strokeRect(172, 120, 50, 14);
    } else if (id === 'read_msg') {
      // 巨大裂屏智慧手機
      ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
      ctx.fillRect(178, 132, 34, 58); ctx.strokeRect(178, 132, 34, 58);
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(182, 138, 26, 44);
    } else if (id === 'tea_10cc') {
      // 巨大 2L 麥茶空瓶當球棒
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.strokeStyle = '#1f2937'; ctx.lineWidth = 4;
      ctx.fillRect(182, 122, 30, 74); ctx.strokeRect(182, 122, 30, 74);
      ctx.fillStyle = '#92400e'; ctx.fillRect(184, 184, 26, 10);
    } else if (id === 'spoiler') {
      // 1200 頁精裝推理磚頭書
      ctx.fillStyle = '#7c2d12'; ctx.strokeStyle = '#111'; ctx.lineWidth = 4;
      ctx.fillRect(176, 132, 42, 54); ctx.strokeRect(176, 132, 42, 54);
      ctx.fillStyle = '#fde047'; ctx.font = '900 16px sans-serif'; ctx.fillText('推理', 180, 165);
    } else if (id === 'pudding') {
      // 巨型銀色甜點湯匙
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(186, 206); ctx.lineTo(204, 142); ctx.stroke();
      ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(208, 132, 14, 20, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (id === 'hotpot') {
      // 巨型火鍋撈網湯勺
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(184, 208); ctx.lineTo(204, 146); ctx.stroke();
      ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(208, 134, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (isShadow) {
      // 犯人黑影：血紅重鎚＋發亮密室魚線！
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(184, 194); ctx.lineTo(234, 118); ctx.stroke();
      ctx.strokeStyle = '#1f2937'; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(180, 206); ctx.lineTo(206, 146); ctx.stroke();
      ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
      ctx.fillRect(188, 124, 40, 22); ctx.strokeRect(188, 124, 40, 22);
    } else {
      // 經典五寸釘鐵鎚（唐揚雞/珍奶/菠蘿早鳥）
      ctx.strokeStyle = '#8b5a2b'; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(180, 206); ctx.lineTo(206, 146); ctx.stroke();
      ctx.fillStyle = pose === 'windup' ? '#ef4444' : '#6b7280';
      ctx.strokeStyle = '#111'; ctx.lineWidth = 4;
      ctx.fillRect(188, 126, 36, 20); ctx.strokeRect(188, 126, 36, 20);
    }

    ctx.restore();
  }

  window.UshiEnemyArt = { drawEnemyOnCtx };
})();
