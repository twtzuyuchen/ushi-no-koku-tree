(() => {
  'use strict';

  // =========================================================
  // 日系動漫繪本風 3D 材質生成模組（零外部圖片依賴、秒開載入）
  // =========================================================
  function makeTex(w, h, drawFn, repeatX = 1, repeatY = 1) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    drawFn(c.getContext('2d'), w, h);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    return tex;
  }

  function createAllTextures() {
    // 1. 深夜神社苔蘚泥土與落葉地面
    const ground = makeTex(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#18271c';
      ctx.fillRect(0, 0, w, h);
      // 有機苔蘚與泥土斑塊
      for (let i = 0; i < 240; i++) {
        const x = Math.random() * w, y = Math.random() * h;
        const r = 10 + Math.random() * 34;
        ctx.fillStyle = i % 3 === 0 ? 'rgba(34, 58, 38, 0.45)' : i % 3 === 1 ? 'rgba(22, 32, 24, 0.5)' : 'rgba(56, 46, 32, 0.25)';
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
      // 細草與落葉筆觸
      for (let i = 0; i < 320; i++) {
        const x = Math.random() * w, y = Math.random() * h;
        ctx.strokeStyle = i % 4 === 0 ? 'rgba(130, 95, 50, 0.4)' : 'rgba(65, 110, 72, 0.35)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (Math.random() - 0.5) * 10, y - 5 - Math.random() * 8); ctx.stroke();
      }
    }, 14, 14);

    // 2. 青苔石板參道（濕潤月光反光＋石縫）
    const stonePath = makeTex(256, 512, (ctx, w, h) => {
      ctx.fillStyle = '#252e3a';
      ctx.fillRect(0, 0, w, h);
      const rows = 8, cols = 3;
      const rh = h / rows, cw = w / cols;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const offset = (r % 2) * (cw * 0.35);
          const x = (c * cw + offset) % w;
          const shade = 68 + ((r * 17 + c * 31) % 24);
          ctx.fillStyle = `rgb(${shade}, ${shade + 8}, ${shade + 20})`;
          ctx.strokeStyle = '#141a24';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.roundRect(x + 3, r * rh + 3, cw - 6, rh - 6, 5);
          ctx.fill();
          ctx.stroke();
          // 濕潤月光高光
          ctx.fillStyle = 'rgba(190, 218, 255, 0.08)';
          ctx.fillRect(x + 8, r * rh + 8, cw - 20, 8);
        }
      }
      // 石縫間青苔
      for (let i = 0; i < 45; i++) {
        ctx.fillStyle = 'rgba(42, 95, 52, 0.45)';
        ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, 4 + Math.random() * 9, 0, Math.PI * 2); ctx.fill();
      }
    }, 1, 10);

    // 3. 粗獷動漫樹皮紋理（神木與四周杉木用）
    const bark = makeTex(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#5a3921';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 42; i++) {
        const x = (i / 42) * w;
        ctx.strokeStyle = i % 2 === 0 ? '#3b2313' : '#734a2c';
        ctx.lineWidth = 3 + (i % 4) * 2;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.bezierCurveTo(x + 8, h * 0.33, x - 8, h * 0.66, x, h);
        ctx.stroke();
      }
    }, 2, 2);

    // 4. 繪本風樹冠葉簇紋理
    const foliage = makeTex(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#184a2a';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 160; i++) {
        const x = Math.random() * w, y = Math.random() * h;
        const r = 10 + Math.random() * 18;
        ctx.fillStyle = i % 3 === 0 ? '#246b3b' : i % 3 === 1 ? '#123820' : '#318248';
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
    }, 2, 2);

    // 5. 朱紅漆木紋（鳥居＆太鼓橋）
    const toriiWood = makeTex(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 36; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(120, 12, 12, 0.32)' : 'rgba(248, 113, 113, 0.14)';
        ctx.fillRect(i * 7, 0, 4, h);
      }
      // 底部微舊化
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, 'rgba(255,220,180,0.08)');
      g.addColorStop(1, 'rgba(20,5,5,0.35)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }, 1, 1);

    // 6. 神社障子木格與木板牆（拜殿／社務所／神樂殿）
    const shrineWall = makeTex(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#4f321f';
      ctx.fillRect(0, 0, w, h);
      // 暖光障子拉門格子
      ctx.fillStyle = 'rgba(255, 224, 150, 0.72)';
      ctx.fillRect(28, 36, w - 56, h - 72);
      ctx.strokeStyle = '#3b2212';
      ctx.lineWidth = 6;
      ctx.strokeRect(28, 36, w - 56, h - 72);
      ctx.lineWidth = 3;
      for (let gx = 28; gx <= w - 28; gx += 28) {
        ctx.beginPath(); ctx.moveTo(gx, 36); ctx.lineTo(gx, h - 36); ctx.stroke();
      }
      for (let gy = 36; gy <= h - 36; gy += 32) {
        ctx.beginPath(); ctx.moveTo(28, gy); ctx.lineTo(w - 28, gy); ctx.stroke();
      }
    }, 2, 1);

    // 7. 日式屋瓦紋理
    const roofTile = makeTex(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 3;
      for (let y = 0; y < h; y += 22) {
        for (let x = 0; x < w; x += 28) {
          ctx.fillStyle = (y / 22) % 2 ? '#293548' : '#1f293d';
          ctx.beginPath(); ctx.arc(x + 14, y + 12, 14, 0, Math.PI); ctx.fill(); ctx.stroke();
        }
      }
    }, 4, 3);

    // 8. 風化花崗岩石材（石燈籠＆石牆）
    const stone = makeTex(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#64748b';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 450; i++) {
        const s = 70 + Math.floor(Math.random() * 65);
        ctx.fillStyle = `rgb(${s},${s + 4},${s + 10})`;
        ctx.fillRect(Math.random() * w, Math.random() * h, 4, 4);
      }
      ctx.fillStyle = 'rgba(40, 88, 52, 0.35)';
      ctx.fillRect(0, h - 42, w, 42);
    }, 1, 1);

    // 9. 月光神池水波
    const water = makeTex(256, 256, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 12, w / 2, h / 2, w / 2);
      g.addColorStop(0, '#164e63');
      g.addColorStop(1, '#082f49');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.25)';
      ctx.lineWidth = 3;
      for (let i = 0; i < 16; i++) {
        ctx.beginPath();
        ctx.ellipse(Math.random() * w, Math.random() * h, 18 + Math.random() * 24, 6, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }, 1, 1);

    // 10. 柔和暖色燈籠光暈 & 接地陰影圓盤
    const glow = makeTex(128, 128, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(255, 224, 130, 0.85)');
      g.addColorStop(0.4, 'rgba(255, 168, 38, 0.32)');
      g.addColorStop(1, 'rgba(255, 140, 0, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });

    const shadow = makeTex(128, 128, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(0, 0, 0, 0.62)');
      g.addColorStop(0.65, 'rgba(0, 0, 0, 0.28)');
      g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });

    // 11. 滿天星斗深夜天空球體貼圖
    const sky = makeTex(1024, 512, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#050816');
      g.addColorStop(0.55, '#0f1b38');
      g.addColorStop(1, '#1c2b4a');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      // 柔和夜雲
      for (let i = 0; i < 28; i++) {
        ctx.fillStyle = 'rgba(100, 130, 195, 0.08)';
        ctx.beginPath();
        ctx.ellipse(Math.random() * w, 80 + Math.random() * 240, 70 + Math.random() * 90, 18 + Math.random() * 18, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      // 閃爍星點
      for (let i = 0; i < 260; i++) {
        const alpha = 0.35 + Math.random() * 0.65;
        ctx.fillStyle = `rgba(255, 248, 220, ${alpha})`;
        const r = Math.random() < 0.15 ? 2.2 : 1.2;
        ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h * 0.72, r, 0, Math.PI * 2); ctx.fill();
      }
    });

    // 12. 動漫風格神木臉（跟封面圖一樣超有戲的流汗／暴怒臉！）
    function makeAnimeTreeFace(angry) {
      return makeTex(256, 256, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        // 樹皮皺紋
        ctx.strokeStyle = '#2d190c';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(56, 60); ctx.quadraticCurveTo(128, 48, 200, 60);
        ctx.moveTo(72, 222); ctx.quadraticCurveTo(128, 232, 184, 222);
        ctx.stroke();

        // 巨大流汗動漫眼
        ctx.fillStyle = '#fff';
        ctx.strokeStyle = '#1f1208';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.ellipse(86, 112, 28, angry ? 25 : 22, 0, 0, Math.PI * 2);
        ctx.ellipse(170, 112, 28, angry ? 25 : 22, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();

        // 小瞳孔（超驚慌／死魚眼）
        ctx.fillStyle = '#111';
        ctx.beginPath();
        ctx.arc(92, 114, angry ? 7 : 8, 0, Math.PI * 2);
        ctx.arc(164, 114, angry ? 7 : 8, 0, Math.PI * 2);
        ctx.fill();

        // 濃密樹枝眉毛
        ctx.strokeStyle = '#2b180b';
        ctx.lineWidth = 12;
        ctx.beginPath();
        if (angry) {
          ctx.moveTo(50, 74); ctx.lineTo(112, 92);
          ctx.moveTo(206, 74); ctx.lineTo(144, 92);
        } else {
          ctx.moveTo(54, 84); ctx.quadraticCurveTo(86, 76, 112, 86);
          ctx.moveTo(144, 86); ctx.quadraticCurveTo(170, 76, 202, 84);
        }
        ctx.stroke();

        // 嘴巴
        ctx.lineWidth = 7;
        if (angry) {
          ctx.fillStyle = '#7f1d1d';
          ctx.beginPath(); ctx.ellipse(128, 178, 46, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          // 牙齒與舌頭
          ctx.fillStyle = '#fff';
          ctx.fillRect(92, 152, 72, 12);
          ctx.fillStyle = '#ef4444';
          ctx.beginPath(); ctx.ellipse(128, 196, 24, 10, 0, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.beginPath(); ctx.moveTo(96, 174); ctx.quadraticCurveTo(128, 166, 160, 176); ctx.stroke();
        }

        // 經典動漫大冷汗！
        ctx.fillStyle = '#bae6fd';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(214, 78);
        ctx.quadraticCurveTo(228, 106, 214, 116);
        ctx.quadraticCurveTo(200, 106, 214, 78);
        ctx.fill(); ctx.stroke();
      });
    }

    return {
      ground,
      stonePath,
      bark,
      foliage,
      toriiWood,
      shrineWall,
      roofTile,
      stone,
      water,
      glow,
      shadow,
      sky,
      treeCalm: makeAnimeTreeFace(false),
      treeAngry: makeAnimeTreeFace(true),
    };
  }

  // 第一階段前景「手繪動漫稻草人＋寒光五寸釘」繪製函式
  function drawFgStrawDoll(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.scale(w / 140, h / 190);

    // 稻草編織質感漸層
    const strawGrad = ctx.createLinearGradient(30, 0, 110, 180);
    strawGrad.addColorStop(0, '#f0cc8b');
    strawGrad.addColorStop(0.5, '#d4a359');
    strawGrad.addColorStop(1, '#9c6b30');

    ctx.strokeStyle = '#3b220c';
    ctx.lineWidth = 5;
    ctx.lineJoin = 'round';

    // 雙腳
    ctx.fillStyle = strawGrad;
    ctx.beginPath();
    ctx.moveTo(52, 128); ctx.lineTo(38, 178); ctx.lineTo(58, 178); ctx.lineTo(66, 132); ctx.closePath();
    ctx.moveTo(88, 128); ctx.lineTo(102, 178); ctx.lineTo(82, 178); ctx.lineTo(74, 132); ctx.closePath();
    ctx.fill(); ctx.stroke();

    // 雙手橫樑
    ctx.beginPath();
    ctx.roundRect(10, 68, 120, 24, 10);
    ctx.fill(); ctx.stroke();

    // 身體
    ctx.beginPath();
    ctx.roundRect(46, 56, 48, 82, 12);
    ctx.fill(); ctx.stroke();

    // 頭部（頂部稻草鬚）
    ctx.beginPath();
    ctx.ellipse(70, 36, 24, 24, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(58, 14); ctx.lineTo(52, 4);
    ctx.moveTo(70, 12); ctx.lineTo(70, 2);
    ctx.moveTo(82, 14); ctx.lineTo(88, 4);
    ctx.stroke();

    // 稻草絲線與麻繩綁結
    ctx.strokeStyle = '#7c4f1d';
    ctx.lineWidth = 2.5;
    for (let sx = 54; sx <= 86; sx += 8) {
      ctx.beginPath(); ctx.moveTo(sx, 62); ctx.lineTo(sx, 132); ctx.stroke();
    }
    ctx.strokeStyle = '#4a2b10';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(46, 62); ctx.lineTo(94, 62); // 脖子麻繩
    ctx.moveTo(46, 124); ctx.lineTo(94, 124); // 腰部麻繩
    ctx.stroke();

    // 寒光閃閃的五寸釘（斜插在胸口，附帶紅光危險感！）
    ctx.save();
    ctx.shadowColor = 'rgba(255, 60, 40, 0.95)';
    ctx.shadowBlur = 14;
    ctx.fillStyle = '#cbd5e1';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(36, 94); ctx.lineTo(108, 86); ctx.lineTo(116, 93); ctx.lineTo(108, 100); ctx.lineTo(36, 102); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // 釘頭
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(30, 88, 10, 20); ctx.strokeRect(30, 88, 10, 20);
    // 金屬高光
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(44, 94); ctx.lineTo(102, 90); ctx.stroke();
    ctx.restore();

    ctx.restore();
  }

  window.UshiTextures3D = { createAllTextures, drawFgStrawDoll };
})();
