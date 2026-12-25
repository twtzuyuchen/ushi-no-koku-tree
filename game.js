(() => {
  'use strict';

  // =========================================================
  // 1. 10 種基本怨念敵人 + 1 位隱藏大魔王（犯人黑影）資料表
  // =========================================================
  const ENEMY_ROSTER = [
    {
      id: 'hanger',
      gender: 'female',
      name: '丟衣架復仇者',
      motive: '「我只是沒把衣架收好，他竟然對我翻白眼！！」',
      moveName: '【衣架迴力鏢】＋【分身包夾】',
      moveDesc: '甩出折返衣架＋分身從死角包夾突襲',
      robeColor: '#f8f9fa',
    },
    {
      id: 'lemon',
      gender: 'male',
      name: '唐揚雞原教旨主義者',
      motive: '「他連問都沒問，就把檸檬汁擠在整盤唐揚雞上…我明明想先吃原味的！！」',
      moveName: '【暴走檸檬酸液】＋【延遲檸檬炸彈】',
      moveDesc: '拋物線檸檬酸液池＋落地延遲爆炸',
      robeColor: '#fffbeb',
    },
    {
      id: 'architect',
      gender: 'male',
      name: '對稱強迫症建築師',
      motive: '「建築就是要對稱！客戶竟然要我設計不規則肉圓型！」',
      moveName: '【絕對對稱落磚陣】＋【召喚圖紙小弟】',
      moveDesc: '對稱落磚＋召喚小弟追著啃樹皮',
      robeColor: '#f1f5f9',
    },
    {
      id: 'read_msg',
      gender: 'male',
      name: '已讀三分鐘玻璃心',
      motive: '「我傳『在嗎？』給他，他已讀了整整三分鐘才回『怎麼了』！這個花心渣！」',
      moveName: '【連環訊息轟炸】＋【分身包夾】',
      moveDesc: '追蹤手機連環轟炸＋分身四面包夾（還會瞬移）',
      robeColor: '#eff6ff',
    },
    {
      id: 'tea_10cc',
      gender: 'male',
      name: '10cc 麥茶室友',
      motive: '「室友每次喝麥茶都故意留最後一口放回冰箱，只為了不想洗空瓶子！！！」',
      moveName: '【最後一口打滑池】＋【旋轉寶特瓶彈幕】',
      moveDesc: '蛇行空瓶＋打滑池＋旋轉全方位彈幕',
      robeColor: '#fef3c7',
    },
    {
      id: 'spoiler',
      gender: 'male',
      name: '被劇透的推理書蟲',
      motive: '「我剛翻到第 12 頁，他在旁邊瞄了一眼說：『喔這本兇手是管家啦！』」',
      moveName: '【劇透音波砲】＋【召喚書本小弟】',
      moveDesc: '音波環＋砸推理小說＋召喚書本小弟',
      robeColor: '#f5f3ff',
    },
    {
      id: 'boba',
      gender: 'female',
      name: '最後一顆珍珠怨靈',
      motive: '「我吸了十五分鐘，最後一顆珍珠一直卡在杯底吸不上來，店員一定對我下咒了！」',
      moveName: '【吸管珍珠機關槍】＋【旋轉珍珠彈幕】',
      moveDesc: '反彈珍珠連射＋旋轉全方位彈幕',
      robeColor: '#fdf2f8',
    },
    {
      id: 'pudding',
      gender: 'female',
      name: '布丁封膜偏執狂',
      motive: '「他把布丁封膜撕成三角形留一半黏在杯緣，我看著那片塑膠整晚睡不著！！」',
      moveName: '【焦糖黏液封印】＋【延遲布丁炸彈】',
      moveDesc: '布丁焦糖沼＋落地延遲爆炸',
      robeColor: '#fef9c3',
    },
    {
      id: 'pineapple_bun',
      gender: 'male',
      name: '最後一顆菠蘿麵包早鳥',
      motive: '「我排了四十分鐘！前面那個人買走最後三個菠蘿麵包還回頭對我笑！！」',
      moveName: '【菠蘿皮碎屑風暴】＋【旋轉菠蘿彈幕】',
      moveDesc: '菠蘿麵包雨＋碎屑散射＋旋轉全方位彈幕',
      robeColor: '#ffedd5',
    },
    {
      id: 'hotpot',
      gender: 'male',
      name: '火鍋原則份子',
      motive: '「他竟然把香菜、三色豆跟芋頭都丟進火鍋！！」',
      moveName: '【禁果三寶熱湯砲】＋【延遲火鍋炸彈】',
      moveDesc: '拋丟禁果三寶＋落地延遲爆炸',
      robeColor: '#fef2f2',
    },
  ];

  const HIDDEN_BOSS = {
    id: 'shadow_culprit',
    gender: 'male',
    isHiddenBoss: true,
    name: '【隱藏大魔王】犯人黑影',
    motive: '「我其實沒有仇人……只是上次抽籤抽到『小吉』不是『大吉』，氣到決定釘爆這棵神木！結果你長腳跑了？很沒面子欸！」',
    moveName: '【魚線密室】＋【分身包夾】＋【真假紅圈瞬移】＋【360°噴釘】',
    moveDesc: '全身漆黑的柯南標準犯人，連分身包夾都使出來了！',
    robeColor: '#050507',
  };

  // =========================================================
  // 2. Web Audio API 合成音效
  // =========================================================
  class SoundFX {
    constructor() {
      this.ctx = null;
    }
    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    }
    tone(freq, type, duration, vol = 0.15, slideTo = null) {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    }
    dodge() {
      // 俏皮彈性扭腰音效（boing-whoosh!）
      this.tone(240, 'sine', 0.12, 0.18, 560);
      setTimeout(() => this.tone(480, 'triangle', 0.1, 0.12, 340), 75);
    }
    hit() {
      this.tone(140, 'sawtooth', 0.22, 0.25, 55);
      this.tone(420, 'square', 0.08, 0.1, 200);
    }
    unroot() {
      this.tone(90, 'sawtooth', 0.45, 0.25, 220);
      setTimeout(() => this.tone(320, 'sine', 0.18, 0.3, 880), 260);
    }
    shake() {
      this.tone(180, 'triangle', 0.25, 0.2, 90);
      setTimeout(() => this.tone(440, 'sine', 0.15, 0.1, 160), 70);
    }
    nailShot() { this.tone(720, 'sawtooth', 0.08, 0.08, 260); }
    fakeSqueak() {
      this.tone(420, 'sine', 0.09, 0.14, 620);
      setTimeout(() => this.tone(540, 'sine', 0.1, 0.12, 340), 90);
    }
    switchWhoosh() {
      this.tone(300, 'triangle', 0.12, 0.18, 920);
    }
    candleLaunch() { this.tone(240, 'triangle', 0.24, 0.16, 620); }
    teleportOut() { this.tone(680, 'sine', 0.18, 0.16, 180); }
    teleportSlam() { this.tone(110, 'sawtooth', 0.28, 0.28, 42); }
    bossAlarm() {
      [220, 196, 220, 165].forEach((f, i) => setTimeout(() => this.tone(f, 'sawtooth', 0.22, 0.2), i * 180));
    }
    win() {
      // 警察警笛嗚咿嗚咿！
      [660, 880, 660, 880].forEach((f, i) => setTimeout(() => this.tone(f, 'sawtooth', 0.18, 0.12), i * 160));
    }
  }
  const sfx = new SoundFX();

  // =========================================================
  // 3. 程式繪製紙片人 2D 貼圖（委派給獨立的 enemies_art.js 高解析造型）
  // =========================================================
  function drawEnemyOnCtx(ctx, w, h, enemy, pose = 'idle') {
    if (window.UshiEnemyArt) {
      window.UshiEnemyArt.drawEnemyOnCtx(ctx, w, h, enemy, pose);
    }
  }

  function makeCanvasTexture(width, height, drawFn) {
    const c = document.createElement('canvas');
    c.width = width;
    c.height = height;
    drawFn(c.getContext('2d'), width, height);
    const tex = new THREE.CanvasTexture(c);
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearFilter;
    return tex;
  }

  const enemySpriteImgCache = {};

  function buildEnemyTextures(enemy) {
    const texSet = {
      idle: makeCanvasTexture(320, 400, (ctx, w, h) => drawEnemyOnCtx(ctx, w, h, enemy, 'idle')),
      windup: makeCanvasTexture(320, 400, (ctx, w, h) => drawEnemyOnCtx(ctx, w, h, enemy, 'windup')),
      spotted: makeCanvasTexture(320, 400, (ctx, w, h) => drawEnemyOnCtx(ctx, w, h, enemy, 'spotted')),
      snuffed: makeCanvasTexture(320, 400, (ctx, w, h) => drawEnemyOnCtx(ctx, w, h, enemy, 'snuffed')),
      spit: makeCanvasTexture(320, 400, (ctx, w, h) => drawEnemyOnCtx(ctx, w, h, enemy, 'spit')),
      teleport: makeCanvasTexture(320, 400, (ctx, w, h) => drawEnemyOnCtx(ctx, w, h, enemy, 'teleport')),
    };

    // 若 assets/enemies/<id>.png 存在，自動升級替換成高質感去背立繪！
    const applyLoadedSprite = (img) => {
      const spriteTex = new THREE.Texture(img);
      spriteTex.needsUpdate = true;
      spriteTex.magFilter = THREE.LinearFilter;
      spriteTex.minFilter = THREE.LinearFilter;
      Object.keys(texSet).forEach((k) => { texSet[k] = spriteTex; });
      if (p1Attacker && currentEnemy.id === enemy.id) p1Attacker.sprite.material.map = spriteTex;
      if (boss && currentEnemy.id === enemy.id) boss.sprite.material.map = spriteTex;
    };

    const cached = enemySpriteImgCache[enemy.id];
    if (cached && cached.status === 'loaded') {
      applyLoadedSprite(cached.img);
    } else if (!cached) {
      const img = new Image();
      enemySpriteImgCache[enemy.id] = { status: 'loading', img };
      img.onload = () => {
        enemySpriteImgCache[enemy.id].status = 'loaded';
        applyLoadedSprite(img);
      };
      img.onerror = () => { enemySpriteImgCache[enemy.id].status = 'missing'; };
      img.src = `assets/enemies/${enemy.id}.png`;
    }

    return texSet;
  }

  function createTreeFaceTexture(angry = false) {
    return makeCanvasTexture(256, 256, (ctx, w, h) => {
      ctx.strokeStyle = '#2b1b12';
      ctx.fillStyle = '#fff';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.ellipse(w * 0.34, h * 0.45, 24, angry ? 18 : 22, 0, 0, Math.PI * 2);
      ctx.ellipse(w * 0.66, h * 0.45, 24, angry ? 18 : 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#111';
      ctx.beginPath();
      ctx.arc(w * 0.36, h * 0.46, 8, 0, Math.PI * 2);
      ctx.arc(w * 0.64, h * 0.46, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1e3a1e';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (angry) {
        ctx.moveTo(w * 0.18, h * 0.28); ctx.lineTo(w * 0.44, h * 0.38);
        ctx.moveTo(w * 0.82, h * 0.28); ctx.lineTo(w * 0.56, h * 0.38);
      } else {
        ctx.moveTo(w * 0.2, h * 0.32); ctx.lineTo(w * 0.44, h * 0.32);
        ctx.moveTo(w * 0.56, h * 0.32); ctx.lineTo(w * 0.8, h * 0.32);
      }
      ctx.stroke();
      ctx.strokeStyle = '#2b1b12';
      ctx.lineWidth = 10;
      ctx.beginPath();
      if (angry) {
        ctx.fillStyle = '#7f1d1d';
        ctx.ellipse(w * 0.5, h * 0.72, 34, 22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.moveTo(w * 0.36, h * 0.72); ctx.lineTo(w * 0.64, h * 0.69);
        ctx.stroke();
      }
    });
  }

  function createStrawDollTexture() {
    return makeCanvasTexture(96, 128, (ctx, w) => {
      ctx.fillStyle = '#d4a373';
      ctx.strokeStyle = '#5c4033';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(w / 2, 28, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillRect(w / 2 - 14, 44, 28, 44); ctx.strokeRect(w / 2 - 14, 44, 28, 44);
      ctx.beginPath();
      ctx.moveTo(14, 58); ctx.lineTo(w - 14, 58);
      ctx.moveTo(w / 2 - 8, 88); ctx.lineTo(w / 2 - 14, 118);
      ctx.moveTo(w / 2 + 8, 88); ctx.lineTo(w / 2 + 14, 118);
      ctx.stroke();
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(w / 2 - 10, 62); ctx.lineTo(w / 2 + 12, 62); ctx.stroke();
    });
  }

  const TEX3D = window.UshiTextures3D.createAllTextures();
  window.UshiTextures3D.drawFgStrawDoll(document.getElementById('fg-doll-canvas'));

  const STATIC_TEX = {
    tree_calm: TEX3D.treeCalm,
    tree_angry: TEX3D.treeAngry,
    doll: createStrawDollTexture(),
  };

  let currentEnemy = ENEMY_ROSTER[0];
  let ENEMY_TEX = buildEnemyTextures(currentEnemy);

  // =========================================================
  // 4. Three.js 大型 3D 神社境內（76×76 完整神社規模！）
  // =========================================================
  const container = document.getElementById('canvas-container');
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x090f20);
  scene.fog = new THREE.FogExp2(0x090f20, 0.014);

  const camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.1, 220);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  container.appendChild(renderer.domElement);

  function handleResize() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener('resize', handleResize);
  handleResize();

  const hemiLight = new THREE.HemisphereLight(0x8aa8ff, 0x243829, 1.2);
  scene.add(hemiLight);
  const moonLight = new THREE.DirectionalLight(0xc7dcff, 1.35);
  moonLight.position.set(22, 40, 26);
  scene.add(moonLight);
  const shrineGlow = new THREE.PointLight(0xffcb69, 1.25, 26);
  shrineGlow.position.set(0, 4.2, 6);
  scene.add(shrineGlow);

  const moonMesh = new THREE.Mesh(
    new THREE.SphereGeometry(4.4, 24, 24),
    new THREE.MeshBasicMaterial({ color: 0xfff8dc })
  );
  moonMesh.position.set(36, 38, -68);
  scene.add(moonMesh);

  // 月亮柔和光暈＋滿天星斗深夜天空球體
  const moonHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: TEX3D.glow, color: 0xfff3b0, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending }));
  moonHalo.position.copy(moonMesh.position);
  moonHalo.scale.set(28, 28, 1);
  scene.add(moonHalo);

  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(140, 24, 16),
    new THREE.MeshBasicMaterial({ map: TEX3D.sky, side: THREE.BackSide, fog: false })
  );
  scene.add(skyDome);

  const ARENA_HALF = 37;
  // 繪本風苔蘚落葉地面
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(140, 140),
    new THREE.MeshStandardMaterial({ map: TEX3D.ground, roughness: 0.94 })
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  // 中央御神木圓形石砌廣場
  const plaza = new THREE.Mesh(
    new THREE.CircleGeometry(6.4, 32),
    new THREE.MeshStandardMaterial({ map: TEX3D.stone, roughness: 0.88 })
  );
  plaza.rotation.x = -Math.PI / 2;
  plaza.position.y = 0.03;
  scene.add(plaza);

  // 青苔石板參道（南北＋東西）
  const stonePathMat = new THREE.MeshStandardMaterial({ map: TEX3D.stonePath, roughness: 0.85 });
  const mainPath = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 66), stonePathMat);
  mainPath.rotation.x = -Math.PI / 2;
  mainPath.position.set(0, 0.025, 5);
  scene.add(mainPath);

  const crossPathMat = new THREE.MeshStandardMaterial({ map: TEX3D.stonePath.clone(), roughness: 0.85 });
  crossPathMat.map.needsUpdate = true;
  crossPathMat.map.repeat.set(1, 8);
  const crossPath = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 54), crossPathMat);
  crossPath.rotation.x = -Math.PI / 2;
  crossPath.rotation.z = Math.PI / 2;
  crossPath.position.set(0, 0.022, -4);
  scene.add(crossPath);

  const obstacles = []; // { x, z, radius, type }
  const landmarks = []; // 給小地圖繪製用

  // 朱紅漆木紋鳥居（三連鳥居参道！）
  function createTorii(x, z, scale = 1) {
    const g = new THREE.Group();
    const redMat = new THREE.MeshStandardMaterial({ map: TEX3D.toriiWood, roughness: 0.45 });
    const darkMat = new THREE.MeshStandardMaterial({ map: TEX3D.roofTile, roughness: 0.65 });
    const pillarGeo = new THREE.CylinderGeometry(0.32 * scale, 0.42 * scale, 6.0 * scale, 12);
    const span = 2.9 * scale;
    const pL = new THREE.Mesh(pillarGeo, redMat); pL.position.set(-span, 3.0 * scale, 0);
    const pR = new THREE.Mesh(pillarGeo, redMat); pR.position.set(span, 3.0 * scale, 0);
    const baseGeo = new THREE.CylinderGeometry(0.52 * scale, 0.6 * scale, 0.65 * scale, 10);
    const bL = new THREE.Mesh(baseGeo, darkMat); bL.position.set(-span, 0.32 * scale, 0);
    const bR = new THREE.Mesh(baseGeo, darkMat); bR.position.set(span, 0.32 * scale, 0);
    const topBeam = new THREE.Mesh(new THREE.BoxGeometry(8.2 * scale, 0.56 * scale, 0.72 * scale), darkMat);
    topBeam.position.set(0, 5.9 * scale, 0);
    const subBeam = new THREE.Mesh(new THREE.BoxGeometry(6.8 * scale, 0.38 * scale, 0.46 * scale), redMat);
    subBeam.position.set(0, 4.9 * scale, 0);
    g.add(pL, pR, bL, bR, topBeam, subBeam);
    g.position.set(x, 0, z);
    scene.add(g);
    obstacles.push({ x: x - span, z, radius: 0.65 * scale });
    obstacles.push({ x: x + span, z, radius: 0.65 * scale });
    landmarks.push({ kind: 'torii', x, z, w: span * 2, h: 1.2 });
  }
  createTorii(0, 12.5, 1.0);
  createTorii(0, 22.5, 1.1);
  createTorii(0, 33.0, 1.25);

  // 北側大型拜殿＋暖光障子門＋瓦片屋頂＋賽錢箱
  const shrineHall = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ map: TEX3D.shrineWall, roughness: 0.78 });
  const roofMat = new THREE.MeshStandardMaterial({ map: TEX3D.roofTile, roughness: 0.62 });
  const hallBase = new THREE.Mesh(new THREE.BoxGeometry(18, 1.2, 9), new THREE.MeshStandardMaterial({ map: TEX3D.stone }));
  hallBase.position.set(0, 0.6, 0);
  const hallBody = new THREE.Mesh(new THREE.BoxGeometry(16, 5.4, 7.2), woodMat);
  hallBody.position.set(0, 3.9, 0);
  const hallRoof = new THREE.Mesh(new THREE.ConeGeometry(13.5, 4.2, 4), roofMat);
  hallRoof.rotation.y = Math.PI / 4;
  hallRoof.position.set(0, 8.6, 0);
  const saisen = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.3, 1.4), new THREE.MeshStandardMaterial({ map: TEX3D.bark }));
  saisen.position.set(0, 1.4, 5.2);
  const hallRope = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 7.6, 10), new THREE.MeshStandardMaterial({ color: 0xe9c46a }));
  hallRope.rotation.z = Math.PI / 2;
  hallRope.position.set(0, 5.2, 3.8);
  const hallLight = new THREE.PointLight(0xffb703, 1.8, 24);
  hallLight.position.set(0, 4.5, 5.5);
  shrineHall.add(hallBase, hallBody, hallRoof, saisen, hallRope, hallLight);
  shrineHall.position.set(0, 0, -29);
  scene.add(shrineHall);
  obstacles.push({ x: 0, z: -29, radius: 6.2 });
  landmarks.push({ kind: 'hall', x: 0, z: -29, w: 18, h: 9 });

  // 社務所（北東）與神樂殿（北西）
  function createPavilion(x, z, w, d, roofCol, labelKind) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, 3.4, d), woodMat);
    body.position.y = 1.7;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.85, 2.2, 4), new THREE.MeshStandardMaterial({ map: TEX3D.roofTile, color: roofCol }));
    roof.rotation.y = Math.PI / 4;
    roof.position.y = 4.4;
    g.add(body, roof);
    g.position.set(x, 0, z);
    scene.add(g);
    obstacles.push({ x, z, radius: Math.max(w, d) * 0.55 });
    landmarks.push({ kind: labelKind, x, z, w, h: d });
  }
  createPavilion(21, -22, 8.5, 5.5, 0x94a3b8, 'office');
  createPavilion(-21, -22, 7.0, 5.0, 0xdc2626, 'kagura');

  // 東側手水舍（淨手亭）
  const chozuya = new THREE.Group();
  const czRoof = new THREE.Mesh(new THREE.ConeGeometry(4.4, 1.8, 4), roofMat);
  czRoof.rotation.y = Math.PI / 4; czRoof.position.y = 4.1;
  const basin = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.0, 1.6), new THREE.MeshStandardMaterial({ map: TEX3D.stone }));
  basin.position.y = 0.5;
  const water = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshBasicMaterial({ map: TEX3D.water }));
  water.rotation.x = -Math.PI / 2; water.position.y = 1.02;
  [[-2.0, -1.6], [2.0, -1.6], [-2.0, 1.6], [2.0, 1.6]].forEach(([px, pz]) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 3.4, 8), new THREE.MeshStandardMaterial({ map: TEX3D.bark }));
    p.position.set(px, 1.7, pz);
    chozuya.add(p);
  });
  chozuya.add(czRoof, basin, water);
  chozuya.position.set(17, 0, 8);
  scene.add(chozuya);
  obstacles.push({ x: 17, z: 8, radius: 2.6 });
  landmarks.push({ kind: 'chozuya', x: 17, z: 8, w: 5, h: 4 });

  // 西側波光月光神池＋朱紅太鼓橋
  const pond = new THREE.Mesh(
    new THREE.CircleGeometry(7.2, 28),
    new THREE.MeshStandardMaterial({ map: TEX3D.water, roughness: 0.18, metalness: 0.35 })
  );
  pond.rotation.x = -Math.PI / 2;
  pond.position.set(-20, 0.03, 7);
  scene.add(pond);
  const bridge = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 0.4, 11.5),
    new THREE.MeshStandardMaterial({ map: TEX3D.toriiWood })
  );
  bridge.position.set(-20, 0.45, 7);
  scene.add(bridge);
  obstacles.push({ x: -25, z: 7, radius: 2.2 });
  obstacles.push({ x: -15, z: 7, radius: 2.2 });
  landmarks.push({ kind: 'pond', x: -20, z: 7, w: 14, h: 14 });

  // 風化花崗岩石燈籠＋暖色光暈 Sprite（共 12 座！）
  function createLantern(x, z, withLight = true) {
    const g = new THREE.Group();
    const stoneMat = new THREE.MeshStandardMaterial({ map: TEX3D.stone, roughness: 0.88 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.58, 1.5, 6), stoneMat); base.position.y = 0.75;
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 0.65), new THREE.MeshBasicMaterial({ color: 0xffe082 })); lamp.position.y = 1.85;
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.8, 0.55, 6), stoneMat); cap.position.y = 2.45;
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: TEX3D.glow, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending }));
    halo.position.y = 1.85;
    halo.scale.set(3.2, 3.2, 1);
    g.add(base, lamp, cap, halo);
    if (withLight) {
      const light = new THREE.PointLight(0xffb703, 1.35, 13);
      light.position.y = 1.85;
      g.add(light);
    }
    g.position.set(x, 0, z);
    scene.add(g);
    obstacles.push({ x, z, radius: 0.9 });
  }
  [
    [-4.8, 7.5, true], [4.8, 7.5, true],
    [-4.8, 17.5, true], [4.8, 17.5, true],
    [-4.8, 28.0, false], [4.8, 28.0, false],
    [-8.5, -9.5, true], [8.5, -9.5, true],
    [-12.5, -18.5, false], [12.5, -18.5, false],
    [25.0, -4.0, true], [-11.0, 18.0, false],
  ].forEach(([x, z, lit]) => createLantern(x, z, lit));

  // 境內石牆玉垣＋外圍繪本杉木林
  const wallMat = new THREE.MeshStandardMaterial({ map: TEX3D.stone, roughness: 0.9 });
  [
    [0, -ARENA_HALF - 0.6, ARENA_HALF * 2 + 1.2, 0.8],
    [0, ARENA_HALF + 0.6, ARENA_HALF * 2 + 1.2, 0.8],
    [-ARENA_HALF - 0.6, 0, 0.8, ARENA_HALF * 2 + 1.2],
    [ARENA_HALF + 0.6, 0, 0.8, ARENA_HALF * 2 + 1.2],
  ].forEach(([x, z, w, d]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 1.8, d), wallMat);
    m.position.set(x, 0.9, z);
    scene.add(m);
  });

  const bgTrunkGeo = new THREE.CylinderGeometry(0.45, 0.7, 5, 8);
  const bgConeGeo = new THREE.ConeGeometry(2.9, 9.8, 8);
  const bgTrunkMat = new THREE.MeshStandardMaterial({ map: TEX3D.bark });
  const bgLeafMat = new THREE.MeshStandardMaterial({ map: TEX3D.foliage, color: 0x6ba87c });
  for (let i = 0; i < 48; i++) {
    const side = i % 4;
    const t = ((Math.floor(i / 4) + 0.5) / 12 - 0.5) * (ARENA_HALF * 2 + 10);
    const offset = ARENA_HALF + 4.5 + (i % 3) * 3.2;
    let tx = 0, tz = 0;
    if (side === 0) { tx = t; tz = -offset; }
    else if (side === 1) { tx = t; tz = offset; }
    else if (side === 2) { tx = -offset; tz = t; }
    else { tx = offset; tz = t; }
    if (side === 1 && Math.abs(tx) < 6) continue; // 留出南側鳥居入口
    const g = new THREE.Group();
    const tr = new THREE.Mesh(bgTrunkGeo, bgTrunkMat); tr.position.y = 2.5;
    const lf = new THREE.Mesh(bgConeGeo, bgLeafMat); lf.position.y = 8.2;
    g.add(tr, lf);
    g.position.set(tx, 0, tz);
    const sc = 0.85 + (i % 5) * 0.14;
    g.scale.set(sc, sc, sc);
    scene.add(g);
  }

  const fireflyGeo = new THREE.BufferGeometry();
  const ffPos = new Float32Array(140 * 3);
  for (let i = 0; i < 140; i++) {
    ffPos[i * 3] = (Math.random() - 0.5) * 72;
    ffPos[i * 3 + 1] = 0.8 + Math.random() * 6.5;
    ffPos[i * 3 + 2] = (Math.random() - 0.5) * 72;
  }
  fireflyGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
  const fireflies = new THREE.Points(fireflyGeo, new THREE.PointsMaterial({ color: 0xffe066, size: 0.16, transparent: true, opacity: 0.72 }));
  scene.add(fireflies);

  // =========================================================
  // 5. 御神木玩家角色（貼圖化樹皮＋3D 賽璐璐描邊＋接地陰影！）
  // =========================================================
  const treeGroup = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ map: TEX3D.bark, roughness: 0.88 });
  const leafMat = new THREE.MeshStandardMaterial({ map: TEX3D.foliage, roughness: 0.8 });
  const outlineMat = new THREE.MeshBasicMaterial({ color: 0x0c0a09, side: THREE.BackSide });

  const trunkGeo = new THREE.CylinderGeometry(0.76, 1.08, 3.2, 14);
  const trunk = new THREE.Mesh(trunkGeo, trunkMat);
  trunk.position.y = 1.8;
  const trunkOut = new THREE.Mesh(trunkGeo, outlineMat);
  trunkOut.position.y = 1.8; trunkOut.scale.set(1.07, 1.02, 1.07);
  treeGroup.add(trunk, trunkOut);

  const addCanopyBlob = (r, x, y, z) => {
    const geo = new THREE.DodecahedronGeometry(r, 1);
    const m = new THREE.Mesh(geo, leafMat); m.position.set(x, y, z);
    const o = new THREE.Mesh(geo, outlineMat); o.position.set(x, y, z); o.scale.setScalar(1.06);
    treeGroup.add(m, o);
  };
  addCanopyBlob(1.95, 0, 3.9, 0);
  addCanopyBlob(1.35, -1.15, 3.5, 0.5);
  addCanopyBlob(1.35, 1.15, 3.6, -0.3);

  const rope = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.14, 8, 22), new THREE.MeshStandardMaterial({ color: 0xe9c46a, roughness: 0.7 }));
  rope.rotation.x = Math.PI / 2; rope.position.y = 1.65;
  treeGroup.add(rope);

  // 注連繩下懸掛 4 片白色紙垂（神道閃電紙）
  const shideMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, side: THREE.DoubleSide });
  [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach((ang) => {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.48), shideMat);
    s.position.set(Math.sin(ang) * 1.02, 1.32, Math.cos(ang) * 1.02);
    s.rotation.y = ang;
    treeGroup.add(s);
  });

  const faceMat = new THREE.MeshBasicMaterial({ map: STATIC_TEX.tree_calm, transparent: true });
  const facePlane = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 1.45), faceMat);
  facePlane.position.set(0, 2.38, 0.92);
  treeGroup.add(facePlane);

  // 神木接地陰影
  const treeShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 3.4),
    new THREE.MeshBasicMaterial({ map: TEX3D.shadow, transparent: true, depthWrite: false })
  );
  treeShadow.rotation.x = -Math.PI / 2;
  treeShadow.position.y = 0.04;
  treeGroup.add(treeShadow);

  const legGeo = new THREE.CylinderGeometry(0.18, 0.12, 0.95, 8);
  const legL = new THREE.Mesh(legGeo, trunkMat); legL.position.set(-0.42, 0.45, 0); legL.visible = false;
  const legR = new THREE.Mesh(legGeo, trunkMat); legR.position.set(0.42, 0.45, 0); legR.visible = false;
  treeGroup.add(legL, legR);

  const stuckDollsGroup = new THREE.Group();
  treeGroup.add(stuckDollsGroup);
  scene.add(treeGroup);

  function stickDollOnTree() {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: STATIC_TEX.doll, transparent: true }));
    const angle = Math.random() * Math.PI * 2;
    sp.position.set(Math.cos(angle) * 0.98, 1.2 + Math.random() * 1.3, Math.sin(angle) * 0.98);
    sp.scale.set(0.65, 0.85, 1);
    stuckDollsGroup.add(sp);
  }

  // =========================================================
  // 6. UI 與無傷連勝紀錄（連勝 5 場且含 1 次無傷觸發隱藏大魔王）
  // =========================================================
  const UI = {
    hud: document.getElementById('hud'),
    hp: document.getElementById('hp-hearts'),
    streakHud: document.getElementById('streak-hud'),
    enemyNameHud: document.getElementById('enemy-name-hud'),
    phaseBadge: document.getElementById('phase-badge'),
    clock: document.getElementById('clock-display'),
    meterLabel: document.getElementById('meter-label'),
    meterFill: document.getElementById('meter-fill'),
    scoreText: document.getElementById('score-text'),
    fgDoll: document.getElementById('fg-doll'),
    fgTreeWaist: document.getElementById('fg-tree-waist'),
    fgRopeBar: document.querySelector('.fg-rope-bar'),
    waistPop: document.getElementById('waist-pop'),
    dodgePrompt: document.getElementById('dodge-prompt'),
    bossCallout: document.getElementById('boss-callout'),
    minimap: document.getElementById('minimap'),
    toastArea: document.getElementById('toast-area'),
    skillBar: document.getElementById('skill-bar'),
    skillShake: document.getElementById('skill-shake'),
    shakeCd: document.getElementById('shake-cd'),
    unrootBanner: document.getElementById('unroot-banner'),
    introScreen: document.getElementById('intro-screen'),
    introCard: document.getElementById('intro-card'),
    introBadge: document.getElementById('intro-badge'),
    introPortrait: document.getElementById('intro-portrait'),
    introName: document.getElementById('intro-name'),
    introMotive: document.getElementById('intro-motive'),
    introMove: document.getElementById('intro-move'),
    btnIntroGo: document.getElementById('btn-intro-go'),
    titleScreen: document.getElementById('title-screen'),
    endScreen: document.getElementById('end-screen'),
    endBadge: document.getElementById('end-badge'),
    endTitle: document.getElementById('end-title'),
    endDesc: document.getElementById('end-desc'),
    endStats: document.getElementById('end-stats'),
    endingCanvas: document.getElementById('ending-card-canvas'),
    galleryScreen: document.getElementById('gallery-screen'),
    galleryGrid: document.getElementById('gallery-grid'),
    galleryProgress: document.getElementById('gallery-progress'),
    galleryCountTitle: document.getElementById('gallery-count-title'),
    galleryCountEnd: document.getElementById('gallery-count-end'),
    btnGalleryTitle: document.getElementById('btn-gallery-title'),
    btnGalleryEnd: document.getElementById('btn-gallery-end'),
    btnGalleryClose: document.getElementById('btn-gallery-close'),
    endTransition: document.getElementById('end-transition'),
    endTransitionPortrait: document.getElementById('end-transition-portrait'),
    endTransitionName: document.getElementById('end-transition-name'),
    endTransitionLine: document.getElementById('end-transition-line'),
    endTransitionSkip: document.getElementById('end-transition-skip'),
    btnStart: document.getElementById('btn-start'),
    btnRestart: document.getElementById('btn-restart'),
  };

  // 連勝追蹤：連續 5 勝且其中至少 1 次無傷 → 暗示轉場 → 下一場隱藏大魔王
  const WIN_STREAK_KEY = 'ushi_win_streak_v1';
  let winStreak = loadWinStreak();
  let lastEnemyId = '';

  function loadWinStreak() {
    try {
      const s = JSON.parse(localStorage.getItem(WIN_STREAK_KEY) || 'null');
      if (s) return { wins: +s.wins || 0, perfects: +s.perfects || 0, bossPending: !!s.bossPending };
    } catch (e) { /* 舊存檔相容往下走 */ }
    // 舊版 ushi_nodmg_streak 是無傷連勝，換算成連勝＋無傷次數帶入
    const old = Number(localStorage.getItem('ushi_nodmg_streak') || '0');
    return { wins: old, perfects: old, bossPending: false };
  }
  function saveWinStreak() {
    localStorage.setItem(WIN_STREAK_KEY, JSON.stringify(winStreak));
    localStorage.setItem('ushi_nodmg_streak', String(winStreak.wins));
    const st = loadStats();
    if (winStreak.wins > st.bestStreak) { st.bestStreak = winStreak.wins; saveStats(st); }
    refreshStreakUI();
  }

  const STATS_KEY = 'ushi_stats_v1';
  function loadStats() {
    try {
      return Object.assign(
        { plays: 0, wins: 0, losses: 0, perfects: 0, bossWins: 0, bestStreak: 0, lastResult: '', lastEnemy: '', lastAt: '' },
        JSON.parse(localStorage.getItem(STATS_KEY) || '{}')
      );
    } catch (e) {
      return { plays: 0, wins: 0, losses: 0, perfects: 0, bossWins: 0, bestStreak: 0, lastResult: '', lastEnemy: '', lastAt: '' };
    }
  }
  function saveStats(st) { localStorage.setItem(STATS_KEY, JSON.stringify(st)); }

  const I18N = window.UshiI18n;
  const T = (k, ...a) => (I18N ? I18N.t(k, ...a) : k);

  // 支援網址參數 ?lang=ja 或 ?lang=zh 直接指定語系
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  if (urlLang && I18N) I18N.setLang(urlLang);

  function applyStaticI18n() {
    if (!I18N) return;
    document.getElementById('btn-lang').textContent = T('langBtn');
    document.getElementById('title-main').textContent = T('gameTitle');
    document.getElementById('title-sub').textContent = T('gameSubtitle');
    document.getElementById('move-desc').innerHTML = T('moveDesc');
    document.getElementById('btn-records-title').textContent = T('btnRecords');
    document.getElementById('records-tag').textContent = T('recordsTag');
    document.getElementById('records-title').textContent = T('recordsTitle');
    document.getElementById('btn-records-close').textContent = T('btnClose');
    UI.btnStart.textContent = T('btnStart');
    UI.btnRestart.textContent = T('btnRestart');
    document.getElementById('share-label').textContent = T('shareLabel');
    document.getElementById('btn-share-copy').textContent = T('shareCopy');
    document.getElementById('btn-share-download').textContent = T('shareDownload');
    document.getElementById('pause-title').textContent = T('pauseTitle');
    document.getElementById('pause-sub').textContent = T('pauseSub');
    document.getElementById('btn-resume').textContent = T('btnResume');
    document.getElementById('btn-pause-restart').textContent = T('btnPauseRestart');
    document.getElementById('btn-pause-title').textContent = T('btnPauseTitle');
    UI.btnGalleryClose.textContent = T('btnClose');
    UI.btnIntroGo.textContent = T('btnIntroGo');
    document.querySelector('#hud .hud-label').textContent = T('hpLabel');
    document.querySelector('.fg-doll-label').textContent = T('fgDollLabel');
    UI.waistPop.textContent = T('waistPop');
    document.querySelector('.tip-pill').textContent = T('tipP2');
    document.querySelector('.banner-sub').textContent = T('unrootSub');
    document.querySelector('.banner-main').textContent = T('unrootMain');
    document.querySelector('.banner-action').textContent = T('unrootAction');
    document.querySelector('#gallery-screen .tag').textContent = T('galleryTag');
    UI.skillShake.innerHTML = `<span class="key-cap">SPACE</span> ${T('skillShakeLabel')} <span id="shake-cd">${T('skillReady')}</span>`;
    UI.shakeCd = document.getElementById('shake-cd');
    refreshStreakUI();
    refreshGalleryCounts();
  }

  document.getElementById('btn-lang').addEventListener('click', () => {
    if (!I18N) return;
    I18N.toggleLang();
    applyStaticI18n();
  });

  function refreshStreakUI() {
    if (winStreak.bossPending) {
      UI.streakHud.textContent = T('streakBossHud');
    } else {
      UI.streakHud.textContent = T('streakNormal', winStreak.wins, winStreak.perfects);
    }
  }
  applyStaticI18n();

  function showToast(text, isHit = false) {
    const el = document.createElement('div');
    el.className = isHit ? 'toast toast-hit' : 'toast';
    el.textContent = text;
    UI.toastArea.appendChild(el);
    setTimeout(() => el.remove(), 1450);
  }

  let paused = false;
  function setPaused(v) {
    if (v && state.mode !== 'phase1' && state.mode !== 'phase2') return;
    paused = v;
    document.getElementById('pause-screen').classList.toggle('hidden', !paused);
    document.getElementById('btn-pause').textContent = paused ? '▶' : '⏸';
  }
  function togglePause() { setPaused(!paused); }
  document.getElementById('btn-pause').addEventListener('click', togglePause);
  document.getElementById('btn-resume').addEventListener('click', () => setPaused(false));
  document.getElementById('btn-pause-restart').addEventListener('click', () => { setPaused(false); startRunIntro(); });
  document.getElementById('btn-pause-title').addEventListener('click', () => {
    setPaused(false);
    clearEntities();
    state.mode = 'title';
    UI.hud.classList.add('hidden');
    UI.minimap.classList.add('hidden');
    UI.skillBar.classList.add('hidden');
    UI.fgTreeWaist.classList.add('hidden');
    UI.dodgePrompt.classList.add('hidden');
    hideFgDoll();
    treeGroup.visible = true;
    UI.titleScreen.classList.remove('hidden');
  });

  const keys = {};
  // 遊戲按鍵一律 preventDefault：方向鍵/空白鍵不捲動頁面（itch iframe 內也要擋，
  // 否則捲動會鏈到外層頁面，整頁上下左右跑、遊戲畫面不見）
  const GAME_KEYS = new Set([
    'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
    'KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'Enter', 'Escape', 'KeyP',
    'PageUp', 'PageDown', 'Home', 'End',
  ]);
  window.addEventListener('keydown', (e) => {
    if (GAME_KEYS.has(e.code)) e.preventDefault();
    keys[e.code] = true;
    if (e.code === 'Escape' || e.code === 'KeyP') {
      if (paused || state.mode === 'phase1' || state.mode === 'phase2') { togglePause(); return; }
    }
    if (paused) return;
    if (state.mode === 'endtransition') {
      finishEndTransition();
    } else if (state.mode === 'intro') {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        beginPhase1FromIntro();
      }
    } else if (state.mode === 'phase1') {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') triggerPhase1Dodge('left');
      if (e.code === 'ArrowRight' || e.code === 'KeyD') triggerPhase1Dodge('right');
    } else if (state.mode === 'phase2') {
      if (e.code === 'Space') {
        e.preventDefault();
        triggerCanopyShake();
      }
    }
  });
  window.addEventListener('keyup', (e) => {
    if (GAME_KEYS.has(e.code)) e.preventDefault();
    keys[e.code] = false;
  });
  // 點遊戲畫面時確保焦點在遊戲文件內，按鍵不外溢到外層頁面
  window.addEventListener('pointerdown', () => { window.focus(); });

  const PHASE1_TARGET_DODGES = 5;
  const PHASE2_DURATION = 45;

  let state = {
    mode: 'title', // title | intro | phase1 | transition | phase2 | end
    hp: 5,
    maxHp: 5,
    dodges: 0,
    bossAttacksSurvived: 0,
    phase2Timer: PHASE2_DURATION,
    invuln: 0,
    shakeCooldown: 0,
    cameraShake: 0,
    leanX: 0,
    leanTarget: 0,
    leanTimer: 0,
    leanVel: 0,
    waistDir: 0,
    transTimer: 0,
  };

  const cursers = [];
  const projectiles = [];
  const hazards = []; // 地面緩速池 / 魚線 / 音波環
  const tpRings = []; // 瞬移紅圈（隱藏大魔王有真假 3 個紅圈）
  const clones = []; // 分身包夾（預警後朝玩家突進）
  const minions = []; // 召喚小弟（緩慢追擊玩家）
  let boss = null;

  const shakeWave = new THREE.Mesh(
    new THREE.RingGeometry(0.6, 1.2, 32),
    new THREE.MeshBasicMaterial({ color: 0x7ae582, side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
  );
  shakeWave.rotation.x = -Math.PI / 2;
  shakeWave.position.y = 0.12;
  shakeWave.visible = false;
  let shakeWaveTimer = 0;
  scene.add(shakeWave);

  function clearTpRings() {
    tpRings.forEach((r) => scene.remove(r.mesh));
    tpRings.length = 0;
  }

  function clearEntities() {
    cursers.forEach((c) => scene.remove(c.sprite));
    cursers.length = 0;
    if (boss) { scene.remove(boss.sprite); boss = null; }
    projectiles.forEach((p) => scene.remove(p.mesh));
    projectiles.length = 0;
    hazards.forEach((h) => { scene.remove(h.mesh); if (h.ring) scene.remove(h.ring); });
    hazards.length = 0;
    clones.forEach((c) => { scene.remove(c.sprite); if (c.ring) scene.remove(c.ring); });
    clones.length = 0;
    minions.forEach((m) => scene.remove(m.sprite));
    minions.length = 0;
    clearTpRings();
    shakeWave.visible = false;
    UI.bossCallout.classList.add('hidden');
    while (stuckDollsGroup.children.length) stuckDollsGroup.remove(stuckDollsGroup.children[0]);
  }

  function updateHUD() {
    UI.hp.textContent = '🪵'.repeat(Math.max(0, state.hp)) + '🕳️'.repeat(Math.max(0, state.maxHp - state.hp));
    UI.scoreText.textContent = T('scoreText', state.dodges, state.bossAttacksSurvived);
    UI.enemyNameHud.textContent = T('enemyPrefix', currentEnemy.name);

    if (state.mode === 'phase1') {
      UI.phaseBadge.textContent = T('phase1Badge');
      UI.clock.textContent = '02:00 AM';
      UI.meterLabel.textContent = T('meterP1', state.dodges, PHASE1_TARGET_DODGES);
      UI.meterFill.style.width = `${Math.min(100, (state.dodges / PHASE1_TARGET_DODGES) * 100)}%`;
    } else if (state.mode === 'phase2') {
      UI.phaseBadge.textContent = currentEnemy.isHiddenBoss ? T('phase2BossBadge') : T('phase2Badge');
      const elapsedRatio = 1 - Math.max(0, state.phase2Timer) / PHASE2_DURATION;
      const mins = Math.min(60, Math.floor(15 + elapsedRatio * 45));
      UI.clock.textContent = mins >= 60 ? '03:00 AM' : `02:${String(mins).padStart(2, '0')} AM`;
      UI.meterLabel.textContent = T('meterP2');
      UI.meterFill.style.width = `${Math.min(100, elapsedRatio * 100)}%`;

      if (state.shakeCooldown <= 0) {
        UI.skillShake.className = 'skill-pill ready';
        UI.shakeCd.textContent = T('skillReady');
      } else {
        UI.skillShake.className = 'skill-pill cooling';
        UI.shakeCd.textContent = `${state.shakeCooldown.toFixed(1)}s`;
      }
    }
  }

  // =========================================================
  // 7. 第一階段：紅旗白旗式「虛招心理戰」
  //    3 種招式：real（真出招）| fake_hold（假動作不敲）| switch_side（臨陣換邊）
  // =========================================================
  let p1Attacker = null;
  let p1AttackCount = 0;
  function hideFgDoll() { UI.fgDoll.className = 'hidden'; }

  function spawnPhase1Attacker() {
    const side = Math.random() < 0.5 ? 'left' : 'right';
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ENEMY_TEX.idle, transparent: true }));
    sp.scale.set(2.3, 2.9, 1);
    sp.position.set(0, 1.45, 11.5);
    scene.add(sp);

    // 第 1 招固定真出招讓玩家抓節奏，之後隨機混入「不敲虛招」與「臨陣換邊」！
    let pattern = 'real';
    if (p1AttackCount > 0) {
      const r = Math.random();
      const fakeChance = currentEnemy.isHiddenBoss ? 0.36 : 0.30;
      const switchChance = currentEnemy.isHiddenBoss ? 0.30 : 0.25;
      if (r < fakeChance) pattern = 'fake_hold';
      else if (r < fakeChance + switchChance) pattern = 'switch_side';
    }
    p1AttackCount++;

    const bossFast = currentEnemy.isHiddenBoss ? 0.10 : 0;
    p1Attacker = {
      sprite: sp,
      side,
      pattern, // real | fake_hold | switch_side
      stage: 'approach', // approach | place_doll | strike_window | fake_window | recover
      timer: 0,
      resolved: false,
      placeDuration: Math.max(0.48, 0.84 - state.dodges * 0.04 - bossFast),
      strikeWindow: Math.max(0.52, 0.84 - state.dodges * 0.04 - bossFast),
    };
    cursers.push(p1Attacker);
  }

  function triggerWaistSway(dir, strength = 2.5, duration = 0.6) {
    state.leanTarget = dir === 'left' ? -strength : strength;
    state.leanTimer = duration;
    state.waistDir = dir === 'left' ? -1 : 1;
    UI.waistPop.textContent = T('waistPop');
    UI.waistPop.classList.remove('hidden', 'pop-anim');
    void UI.waistPop.offsetWidth;
    UI.waistPop.classList.add('pop-anim');
    UI.waistPop.style.left = dir === 'left' ? '30%' : '70%';
    clearTimeout(triggerWaistSway._t);
    triggerWaistSway._t = setTimeout(() => UI.waistPop.classList.add('hidden'), 580);
  }

  function triggerPhase1Dodge(dir) {
    if (!p1Attacker || state.leanTimer > 0.14) return;

    if (p1Attacker.stage === 'place_doll') {
      triggerWaistSway(dir, 1.5, 0.3);
      showToast(T('toastTooEarly'));
      return;
    }

    // 虛招不敲階段：只要玩家手癢亂動就中計扣血！
    if (p1Attacker.stage === 'fake_window' && !p1Attacker.resolved) {
      p1Attacker.resolved = true;
      p1Attacker.stage = 'recover';
      p1Attacker.timer = 0.65;
      triggerWaistSway(dir, 2.1, 0.5);
      UI.dodgePrompt.classList.add('hidden');
      hideFgDoll();
      takeDamage(T('toastBaitedFake'));
      return;
    }

    // 真出招（含換邊後的真出招）判定！
    if (p1Attacker.stage === 'strike_window' && !p1Attacker.resolved) {
      const targetDir = p1Attacker.side === 'left' ? 'right' : 'left';
      triggerWaistSway(dir, 2.7, 0.62);

      if (dir === targetDir) {
        p1Attacker.resolved = true;
        p1Attacker.stage = 'recover';
        p1Attacker.timer = 0.65;
        p1Attacker.sprite.material.map = ENEMY_TEX.spotted;
        UI.dodgePrompt.classList.add('hidden');
        UI.fgDoll.classList.add('whiffed');

        state.dodges++;
        sfx.dodge();
        showToast(T('toastPerfectDodge'));
        if (state.dodges >= PHASE1_TARGET_DODGES) {
          const tryTransition = () => {
            if (state.mode !== 'phase1') return;
            if (paused) { setTimeout(tryTransition, 300); return; }
            startTransitionToPhase2();
          };
          setTimeout(tryTransition, 380);
        }
      } else {
        p1Attacker.resolved = true;
        p1Attacker.stage = 'recover';
        p1Attacker.timer = 0.6;
        UI.dodgePrompt.classList.add('hidden');
        hideFgDoll();
        takeDamage(T('toastWrongSide'));
      }
      return;
    }

    triggerWaistSway(dir, 1.9, 0.4);
    sfx.dodge();
  }

  function updatePhase1(dt) {
    // 彈性 S 型扭腰彈簧物理（帶過衝回彈，超級魔性！）
    if (state.leanTimer > 0) {
      state.leanTimer -= dt;
      if (state.leanTimer <= 0) state.leanTarget = 0;
    }
    const stiffness = 195;
    const damping = 8.5;
    if (!Number.isFinite(state.leanVel)) state.leanVel = 0;
    if (!Number.isFinite(state.leanX)) state.leanX = 0;
    const acc = (state.leanTarget - state.leanX) * stiffness - state.leanVel * damping;
    state.leanVel += acc * dt;
    state.leanX += state.leanVel * dt;

    // 扭腰弧線：側甩時身體微幅下沉＋大幅度 S 型扭轉
    const swayMag = Math.abs(state.leanX);
    const hipDip = -Math.min(0.45, swayMag * 0.2);
    const shakeX = (Math.random() - 0.5) * state.cameraShake;
    const shakeY = (Math.random() - 0.5) * state.cameraShake;
    camera.position.set(state.leanX + shakeX, 1.85 + hipDip + shakeY, 0.7);
    camera.lookAt(state.leanX * 0.15, 1.62 + hipDip * 0.5, 10);
    // 用 rotateZ 疊加 S 型扭腰傾角（才不會覆蓋 lookAt(+Z) 的 π 導致上下顛倒！）
    camera.rotateZ(-state.leanX * 0.23);

    // 同步前景注連繩與樹枝的騷包扭動！
    if (UI.fgRopeBar) {
      const shiftPct = -50 + state.leanX * 19;
      const tiltDeg = state.leanX * 15;
      const squishY = 1 + swayMag * 0.14;
      const stretchX = 1 + swayMag * 0.07;
      UI.fgRopeBar.style.transform = `translateX(${shiftPct}%) rotate(${tiltDeg}deg) scale(${stretchX}, ${squishY})`;
      UI.fgRopeBar.querySelectorAll('.shide').forEach((el) => {
        el.style.transform = `rotate(${-state.leanVel * 8}deg) translateY(${Math.abs(state.leanVel) * 1.6}px)`;
      });
      // 樹枝跟著甩＋速度線殘影，扭腰一眼可見（不擋中央判讀區）
      const branchL = document.querySelector('.branch-left');
      const branchR = document.querySelector('.branch-right');
      if (branchL) branchL.style.transform = `translate(${state.leanX * 46}px, ${swayMag * 14}px) rotate(${state.leanX * 16}deg)`;
      if (branchR) branchR.style.transform = `translate(${state.leanX * 46}px, ${swayMag * 14}px) rotate(${state.leanX * 16}deg)`;
      const lineOpacity = Math.min(0.9, Math.abs(state.leanVel) * 0.16);
      document.querySelectorAll('.speed-lines').forEach((el) => { el.style.opacity = lineOpacity; });
    }

    if (!p1Attacker) { spawnPhase1Attacker(); return; }
    const a = p1Attacker;
    if (a.stage === 'approach') {
      a.sprite.position.z -= dt * 8.4;
      a.sprite.position.y = 1.45 + Math.abs(Math.sin(performance.now() * 0.014)) * 0.14;
      if (a.sprite.position.z <= 4.7) {
        a.sprite.position.z = 4.7;
        a.stage = 'place_doll';
        a.timer = a.placeDuration;
        UI.fgDoll.className = a.side === 'left' ? 'side-left' : 'side-right';
        UI.dodgePrompt.className = '';
        UI.dodgePrompt.textContent = a.side === 'left' ? T('p1PrepareLeft') : T('p1PrepareRight');
      }
    } else if (a.stage === 'place_doll') {
      a.timer -= dt;
      const leanOffset = a.side === 'left' ? -0.35 : 0.35;
      a.sprite.position.x += (leanOffset - a.sprite.position.x) * Math.min(1, dt * 8);
      if (a.timer <= 0) {
        if (a.pattern === 'fake_hold') {
          // 虛招①：騙你的！不敲！
          a.stage = 'fake_window';
          a.timer = 0.85;
          a.sprite.material.map = ENEMY_TEX.teleport; // 奸笑臉
          UI.fgDoll.classList.add('fake-smirk');
          UI.dodgePrompt.className = 'fake-hold';
          UI.dodgePrompt.textContent = T('p1FakeHold');
          sfx.fakeSqueak();
        } else if (a.pattern === 'switch_side') {
          // 虛招②：臨陣換邊偷襲！瞬間把草人甩到另一邊再敲！
          a.side = a.side === 'left' ? 'right' : 'left';
          a.stage = 'strike_window';
          a.timer = a.strikeWindow + 0.18; // 多給一點點反應時間讓換邊手感超爽
          a.sprite.material.map = ENEMY_TEX.windup;
          a.sprite.position.x = a.side === 'left' ? -0.55 : 0.55;
          UI.fgDoll.className = `${a.side === 'left' ? 'side-left' : 'side-right'} striking`;
          UI.dodgePrompt.className = 'switch-strike';
          UI.dodgePrompt.textContent = a.side === 'left' ? T('p1SwitchLeft') : T('p1SwitchRight');
          sfx.switchWhoosh();
        } else {
          // 正常真出招！
          a.stage = 'strike_window';
          a.timer = a.strikeWindow;
          a.sprite.material.map = ENEMY_TEX.windup;
          UI.fgDoll.classList.add('striking');
          UI.dodgePrompt.className = 'strike-now';
          UI.dodgePrompt.textContent = a.side === 'left' ? T('p1StrikeLeft') : T('p1StrikeRight');
          sfx.nailShot();
        }
      }
    } else if (a.stage === 'fake_window') {
      a.timer -= dt;
      a.sprite.position.y = 1.48 + Math.sin(performance.now() * 0.025) * 0.05;
      if (a.timer <= 0 && !a.resolved) {
        // 忍住完全沒動 → 成功看穿虛招！
        a.resolved = true;
        a.stage = 'recover';
        a.timer = 0.55;
        a.sprite.material.map = ENEMY_TEX.spotted;
        UI.dodgePrompt.classList.add('hidden');
        hideFgDoll();
        state.dodges++;
        sfx.dodge();
        showToast(T('toastSawFake'));
        if (state.dodges >= PHASE1_TARGET_DODGES) {
          setTimeout(() => { if (state.mode === 'phase1') startTransitionToPhase2(); }, 350);
        }
      }
    } else if (a.stage === 'strike_window') {
      a.timer -= dt;
      a.sprite.position.y = 1.52 + Math.sin(performance.now() * 0.06) * 0.09;
      if (a.timer <= 0 && !a.resolved) {
        a.resolved = true;
        a.stage = 'recover';
        a.timer = 0.55;
        UI.dodgePrompt.classList.add('hidden');
        hideFgDoll();
        takeDamage(T('toastTooSlow'));
      }
    } else if (a.stage === 'recover') {
      a.timer -= dt;
      a.sprite.position.z += dt * 4.2;
      if (a.timer <= 0) {
        hideFgDoll();
        scene.remove(a.sprite);
        const idx = cursers.indexOf(a);
        if (idx >= 0) cursers.splice(idx, 1);
        p1Attacker = null;
      }
    }
  }

  // =========================================================
  // 8. 轉場動畫：拔根！鏡頭平滑飛升成第三人稱
  // =========================================================
  const transStartPos = new THREE.Vector3();
  const transEndPos = new THREE.Vector3(0, 15.5, 14.5);
  // 第二階段鏡頭焦點（死區＋緩動跟隨，避免畫面跟著玩家上下左右晃）
  const camFocus = new THREE.Vector3(0, 0, 0);

  function startTransitionToPhase2() {
    state.mode = 'transition';
    state.transTimer = 0;
    UI.dodgePrompt.classList.add('hidden');
    UI.fgTreeWaist.classList.add('hidden');
    hideFgDoll();
    UI.unrootBanner.classList.remove('hidden');
    sfx.unroot();

    treeGroup.visible = true;
    faceMat.map = STATIC_TEX.tree_angry;
    legL.visible = true;
    legR.visible = true;
    transStartPos.copy(camera.position);
    cursers.forEach((c) => { c.sprite.material.map = ENEMY_TEX.spotted; });
  }

  function updateTransition(dt) {
    state.transTimer += dt;
    const t = Math.min(1, state.transTimer / 2.0);
    const ease = 1 - Math.pow(1 - t, 3);

    treeGroup.position.y = Math.sin(Math.min(1, t * 2) * Math.PI) * 1.4;
    treeGroup.rotation.z = Math.sin(t * 28) * (1 - t) * 0.25;
    camera.position.lerpVectors(transStartPos, transEndPos, ease);
    camera.position.x += (Math.random() - 0.5) * (1 - t) * 0.35;
    camera.lookAt(treeGroup.position.x, 1.2, treeGroup.position.z);

    if (t >= 1) {
      treeGroup.position.y = 0;
      treeGroup.rotation.z = 0;
      UI.unrootBanner.classList.add('hidden');
      UI.skillBar.classList.remove('hidden');
      UI.minimap.classList.remove('hidden');
      cursers.forEach((c) => scene.remove(c.sprite));
      cursers.length = 0;
      p1Attacker = null;

      state.mode = 'phase2';
      camFocus.set(treeGroup.position.x, 0, treeGroup.position.z);
      state.phase2Timer = PHASE2_DURATION;
      state.shakeCooldown = 0;
      spawnPhase2Boss();
      showToast(T('toastP2Start', currentEnemy.name));
    }
  }

  // =========================================================
  // 9. 第二階段：1v1 專屬白爛招式 Boss 戰
  // =========================================================
  function showBossCallout(text, duration = 1.7) {
    UI.bossCallout.textContent = text;
    UI.bossCallout.classList.remove('hidden');
    clearTimeout(showBossCallout._t);
    showBossCallout._t = setTimeout(() => UI.bossCallout.classList.add('hidden'), duration * 1000);
  }

  function spawnPhase2Boss() {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ENEMY_TEX.idle, transparent: true }));
    sp.scale.set(currentEnemy.isHiddenBoss ? 2.6 : 2.35, currentEnemy.isHiddenBoss ? 3.25 : 2.95, 1);
    sp.position.set(0, 1.55, 6.5);
    scene.add(sp);

    boss = {
      sprite: sp,
      action: 'chase',
      timer: 1.0,
      subTimer: 0,
      burstLeft: 0,
      lastAttack: '',
      tpTarget: new THREE.Vector3(),
      spinAngle: 0,
    };
  }

  function spawnPuddle(x, z, color, radius = 2.1, life = 6.0) {
    const mesh = new THREE.Mesh(
      new THREE.CircleGeometry(radius, 24),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.62 })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.05, z);
    scene.add(mesh);
    hazards.push({ kind: 'puddle', mesh, x, z, radius, life });
  }

  function spawnTripwire() {
    // 隱藏大魔王專用：柯南密室魚線！在庭院中拉起一條發亮魚線
    const horiz = Math.random() < 0.5;
    const pos = (Math.random() - 0.5) * 14;
    const geo = horiz ? new THREE.BoxGeometry(24, 0.14, 0.14) : new THREE.BoxGeometry(0.14, 0.14, 24);
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 }));
    mesh.position.set(horiz ? 0 : pos, 0.75, horiz ? pos : 0);
    scene.add(mesh);
    hazards.push({ kind: 'wire', mesh, horiz, pos, life: 5.5 });
  }

  function spawnShockRing(x, z, color = 0xc084fc) {
    const mesh = new THREE.Mesh(
      new THREE.RingGeometry(0.6, 1.05, 36),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.14, z);
    scene.add(mesh);
    hazards.push({ kind: 'shockring', mesh, x, z, radius: 0.8, speed: 7.4, life: 2.0, hit: false });
  }

  const EMOJI_TEX_CACHE = {};
  function emojiTexture(emoji) {
    if (!EMOJI_TEX_CACHE[emoji]) {
      EMOJI_TEX_CACHE[emoji] = makeCanvasTexture(128, 128, (ctx) => {
        ctx.font = '96px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(emoji, 64, 70);
      });
    }
    return EMOJI_TEX_CACHE[emoji];
  }

  // behavior: straight | arc（拋物線，落地可留緩速池）| homing（弱追蹤）| zigzag（蛇行）
  function spawnProjectile({ kind, from, dir, speed, color = 0xe2e8f0, life = 3.5, radius = 0.25, bounce = false, boomerang = false, emoji = null, behavior = 'straight', vy = 0, puddleColor = null, scale = 1.05 }) {
    let mesh;
    if (emoji) {
      mesh = new THREE.Sprite(new THREE.SpriteMaterial({ map: emojiTexture(emoji), transparent: true }));
      mesh.scale.set(scale, scale, 1);
    } else if (kind === 'candle') {
      mesh = new THREE.Group();
      const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.65, 8), new THREE.MeshBasicMaterial({ color: 0xfffbeb }));
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.42, 8), new THREE.MeshBasicMaterial({ color: 0xff6b00 }));
      flame.position.y = 0.45;
      mesh.add(wax, flame);
      mesh.rotation.x = Math.PI / 2;
    } else if (kind === 'hanger') {
      mesh = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.09, 6, 3), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
      mesh.rotation.x = Math.PI / 2;
    } else if (kind === 'orb') {
      mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 10, 10), new THREE.MeshBasicMaterial({ color }));
    } else {
      mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.02, 0.95, 6), new THREE.MeshBasicMaterial({ color }));
      mesh.rotation.x = Math.PI / 2;
      mesh.rotation.z = -Math.atan2(dir.x, dir.z);
    }
    mesh.position.set(from.x, 1.35, from.z);
    scene.add(mesh);
    speed *= 1.08; // 二階段整體彈速再提升
    const d = dir.clone().normalize();
    projectiles.push({
      kind, mesh, dir: d, speed, life, maxLife: life, bounce, boomerang,
      behavior, vy, puddleColor, age: 0,
      perp: new THREE.Vector3(-d.z, 0, d.x),
      spin: (Math.random() < 0.5 ? -1 : 1) * (2.5 + Math.random() * 2),
    });
  }

  // 從天而降型招式（建築師落磚、菠蘿麵包雨）：先紅圈預警，再砸下
  function spawnDrop(emoji, x, z, delay = 0.55) {
    x = THREE.MathUtils.clamp(x, -ARENA_HALF + 1, ARENA_HALF - 1);
    z = THREE.MathUtils.clamp(z, -ARENA_HALF + 1, ARENA_HALF - 1);
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 1.05, 28),
      new THREE.MeshBasicMaterial({ color: 0xff3b30, side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.07, z);
    scene.add(ring);
    const mesh = new THREE.Sprite(new THREE.SpriteMaterial({ map: emojiTexture(emoji), transparent: true }));
    mesh.scale.set(1.25, 1.25, 1);
    mesh.position.set(x, 9.5, z);
    mesh.visible = false;
    scene.add(mesh);
    hazards.push({ kind: 'drop', mesh, ring, x, z, y: 9.5, vy: 0, delay, life: 3.2 });
  }

  function spawnMouthNailFan(fromPos, targetPos, count = 5) {
    const vel = state.playerVel || { x: 0, z: 0 };
    const lead = Math.min(0.7, Math.hypot(targetPos.x - fromPos.x, targetPos.z - fromPos.z) / 10) * 0.55;
    const baseAngle = Math.atan2(targetPos.x + vel.x * lead - fromPos.x, targetPos.z + vel.z * lead - fromPos.z);
    const half = (count - 1) / 2;
    for (let i = 0; i < count; i++) {
      const ang = baseAngle + (i - half) * 0.2;
      spawnProjectile({ kind: 'nail', from: fromPos, dir: new THREE.Vector3(Math.sin(ang), 0, Math.cos(ang)), speed: 10.2, color: 0xe2e8f0 });
    }
    sfx.nailShot();
  }

  function spawnCandleMissile(fromPos, offsetAngle) {
    const toPlayer = new THREE.Vector3().subVectors(treeGroup.position, fromPos);
    const baseAng = Math.atan2(toPlayer.x, toPlayer.z) + offsetAngle;
    spawnProjectile({ kind: 'candle', from: fromPos, dir: new THREE.Vector3(Math.sin(baseAng), 0, Math.cos(baseAng)), speed: 6.5, life: 4.5 });
    sfx.candleLaunch();
  }

  function triggerSignatureAttack() {
    const id = currentEnemy.id;
    boss.action = 'signature';
    boss.timer = 2.0;
    boss.burstLeft = 3;
    boss.subTimer = 0.2;
    boss.sprite.material.map = ENEMY_TEX.spit;
    showBossCallout(`${currentEnemy.moveName}`);

    if (id === 'spoiler') {
      // 劇透擴散音波環
      boss.burstLeft = 2;
      boss.subTimer = 0.2;
    } else if (id === 'shadow_culprit') {
      // 隱藏大魔王：同時拉魚線 + 360° 旋轉口噴鋼釘！
      spawnTripwire();
      spawnTripwire();
      boss.timer = 2.6;
      boss.burstLeft = 10;
      boss.subTimer = 0.16;
      showBossCallout(T('calloutShadowSig'));
    }
  }

  function fireSignatureBurst() {
    const id = currentEnemy.id;
    const from = boss.sprite.position;
    // 預判瞄準：朝玩家移動方向前方打，逼玩家變向
    const vel = state.playerVel || { x: 0, z: 0 };
    const distToPlayer = Math.hypot(treeGroup.position.x - from.x, treeGroup.position.z - from.z);
    const lead = Math.min(0.85, distToPlayer / 9) * 0.62;
    const aimX = treeGroup.position.x + vel.x * lead;
    const aimZ = treeGroup.position.z + vel.z * lead;
    const baseAng = Math.atan2(aimX - from.x, aimZ - from.z);
    const dirAt = (off) => new THREE.Vector3(Math.sin(baseAng + off), 0, Math.cos(baseAng + off));
    const px = treeGroup.position.x, pz = treeGroup.position.z;

    if (id === 'hanger') {
      // 衣架迴力鏢：飛出去還會折返偷襲背後
      [-0.35, 0, 0.35].forEach((off) => {
        spawnProjectile({ kind: 'hanger', from, dir: dirAt(off), speed: 9.6, life: 3.4, boomerang: true });
      });
      sfx.candleLaunch();
    } else if (id === 'lemon') {
      // 拋物線檸檬：落地爆開酸液緩速池
      for (let i = -2; i <= 2; i++) {
        spawnProjectile({ kind: 'lemon', emoji: '🍋', from, dir: dirAt(i * 0.2), speed: 7.3, life: 3.2, behavior: 'arc', vy: 5.2, puddleColor: i === 0 ? 0xfacc15 : null });
      }
      sfx.candleLaunch();
    } else if (id === 'architect') {
      // 絕對對稱落磚：以玩家為中心左右對稱砸下（紅圈預警）
      [[0, 0], [-2.6, 0], [2.6, 0], [0, -2.6], [0, 2.6]].forEach(([ox, oz], i) => {
        spawnDrop('🧱', px + ox, pz + oz, 0.45 + i * 0.06);
      });
      sfx.teleportOut();
    } else if (id === 'read_msg') {
      // 追蹤手機＋訊息泡泡：不回訊息就追到天涯海角
      spawnProjectile({ kind: 'phone', emoji: '📱', from, dir: dirAt(0), speed: 7.6, life: 4.2, behavior: 'homing', scale: 1.15 });
      [-0.4, 0.4].forEach((off) => {
        spawnProjectile({ kind: 'bubble', emoji: '💬', from, dir: dirAt(off), speed: 10.6, life: 3.2 });
      });
      sfx.nailShot();
    } else if (id === 'tea_10cc') {
      // 蛇行空寶特瓶＋麥茶緩速地毯
      spawnPuddle(px, pz, 0xb45309, 2.5);
      spawnProjectile({ kind: 'bottle', emoji: '🍾', from, dir: dirAt(0), speed: 9.6, life: 3.6, behavior: 'zigzag', scale: 1.15 });
      spawnProjectile({ kind: 'bottle', emoji: '🧴', from, dir: dirAt(0.3), speed: 9.0, life: 3.6, behavior: 'zigzag' });
      sfx.candleLaunch();
    } else if (id === 'spoiler') {
      // 劇透音波環＋厚重推理小說拋物線砸人
      spawnShockRing(from.x, from.z, 0xc084fc);
      spawnProjectile({ kind: 'book', emoji: '📖', from, dir: dirAt(0), speed: 7.5, life: 3.2, behavior: 'arc', vy: 5.6, scale: 1.3 });
      showToast(T('toastSpoilerShout'));
      sfx.teleportSlam();
    } else if (id === 'boba') {
      // 彈性珍珠撞牆/燈籠反彈
      [-0.3, 0, 0.3].forEach((off) => {
        spawnProjectile({ kind: 'pearl', emoji: '🟤', from, dir: dirAt(off), speed: 9.7, life: 5.0, bounce: true, scale: 0.85 });
      });
      sfx.nailShot();
    } else if (id === 'pudding') {
      // 拋物線布丁：落地化成焦糖減速沼
      [-0.25, 0, 0.25].forEach((off, i) => {
        spawnProjectile({ kind: 'pudding', emoji: '🍮', from, dir: dirAt(off), speed: 7.5, life: 3.2, behavior: 'arc', vy: 5.4, puddleColor: i === 1 ? 0x92400e : null, scale: 1.15 });
      });
      sfx.candleLaunch();
    } else if (id === 'pineapple_bun') {
      // 菠蘿麵包雨（落點預警）＋外皮碎屑散射
      for (let i = 0; i < 5; i++) {
        spawnDrop('🍞', px + (Math.random() - 0.5) * 6.5, pz + (Math.random() - 0.5) * 6.5, 0.42 + i * 0.08);
      }
      for (let i = -2; i <= 2; i++) {
        spawnProjectile({ kind: 'crumb', emoji: '✨', from, dir: dirAt(i * 0.18), speed: 9.5, life: 3.0, scale: 0.7 });
      }
      sfx.nailShot();
    } else if (id === 'hotpot') {
      // 拋丟火鍋禁果三寶：落地化成芋泥減速池
      const foods = ['🌿', '🫛', '🥔', '🌽', '🥕'];
      foods.forEach((food, i) => {
        spawnProjectile({ kind: 'food', emoji: food, from, dir: dirAt((i - 2) * 0.2), speed: 7.5, life: 3.2, behavior: 'arc', vy: 5.4, puddleColor: i === 2 ? 0xa855f7 : null });
      });
      sfx.candleLaunch();
    } else if (id === 'shadow_culprit') {
      // 360° 螺旋加特林（隱藏大魔王強化版）
      boss.spinAngle += 0.55;
      for (let k = 0; k < 4; k++) {
        const ang = boss.spinAngle + (k * Math.PI) / 2;
        spawnProjectile({ kind: 'nail', from, dir: new THREE.Vector3(Math.sin(ang), 0, Math.cos(ang)), speed: 9.8, color: 0xef4444 });
      }
      sfx.nailShot();
    }
  }

  // 第二招式（每位敵人專屬型態，讓打法真的不一樣）
  const SECONDARY_ATTACK = {
    hanger: 'clone', read_msg: 'clone', shadow_culprit: 'clone',
    boba: 'spiral', tea_10cc: 'spiral', pineapple_bun: 'spiral',
    lemon: 'bomb', pudding: 'bomb', hotpot: 'bomb',
    architect: 'minion', spoiler: 'minion',
  };
  const SPIRAL_EMOJI = { boba: '🟤', tea_10cc: '🧴', pineapple_bun: '🍞' };
  const BOMB_EMOJI = { lemon: '🍋', pudding: '🍮', hotpot: '🍲' };
  const MINION_EMOJI = { architect: '📐', spoiler: '📚' };

  function triggerCloneAttack() {
    boss.action = 'clone';
    boss.timer = 2.2;
    boss.sprite.material.map = ENEMY_TEX.windup;
    showBossCallout(T('calloutClone'));
    sfx.teleportOut();
    const count = currentEnemy.isHiddenBoss ? 4 : 3;
    const baseAng = Math.random() * Math.PI * 2;
    for (let i = 0; i < count; i++) {
      const ang = baseAng + (i / count) * Math.PI * 2;
      const x = THREE.MathUtils.clamp(treeGroup.position.x + Math.sin(ang) * 7.5, -ARENA_HALF + 1.5, ARENA_HALF - 1.5);
      const z = THREE.MathUtils.clamp(treeGroup.position.z + Math.cos(ang) * 7.5, -ARENA_HALF + 1.5, ARENA_HALF - 1.5);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ENEMY_TEX.idle, transparent: true, opacity: 0.72, color: 0x9db4ff }));
      sp.scale.set(2.1, 2.65, 1);
      sp.position.set(x, 1.5, z);
      scene.add(sp);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.7, 1.15, 28),
        new THREE.MeshBasicMaterial({ color: 0x818cf8, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(x, 0.08, z);
      scene.add(ring);
      clones.push({ sprite: sp, ring, phase: 'windup', timer: 0.85 + i * 0.22, dir: new THREE.Vector3(), life: 3.2 });
    }
  }

  function triggerSpiralAttack() {
    boss.action = 'spiral';
    boss.timer = 2.4;
    boss.burstLeft = 15;
    boss.subTimer = 0.1;
    boss.sprite.material.map = ENEMY_TEX.spit;
    showBossCallout(T('calloutSpiral'));
  }

  function fireSpiralBurst() {
    boss.spinAngle += 0.52;
    const emoji = SPIRAL_EMOJI[currentEnemy.id] || '✨';
    for (let k = 0; k < 2; k++) {
      const ang = boss.spinAngle + k * Math.PI;
      spawnProjectile({ kind: 'spiral', emoji, from: boss.sprite.position, dir: new THREE.Vector3(Math.sin(ang), 0, Math.cos(ang)), speed: 7.6, life: 3.6, scale: 0.85 });
    }
    sfx.nailShot();
  }

  function triggerBombAttack() {
    boss.action = 'bomb';
    boss.timer = 1.7;
    boss.sprite.material.map = ENEMY_TEX.spit;
    showBossCallout(T('calloutBomb'));
    sfx.candleLaunch();
    const vel = state.playerVel || { x: 0, z: 0 };
    const cx = treeGroup.position.x + vel.x * 0.55;
    const cz = treeGroup.position.z + vel.z * 0.55;
    const emoji = BOMB_EMOJI[currentEnemy.id] || '💣';
    [[0, 0], [-3.1, 1.4], [3.1, 1.4], [0, -3.4], [-2.2, -2.2]].forEach(([ox, oz], i) => {
      const x = THREE.MathUtils.clamp(cx + ox, -ARENA_HALF + 1, ARENA_HALF - 1);
      const z = THREE.MathUtils.clamp(cz + oz, -ARENA_HALF + 1, ARENA_HALF - 1);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(1.55, 2.15, 32),
        new THREE.MeshBasicMaterial({ color: 0xff3b30, side: THREE.DoubleSide, transparent: true, opacity: 0.75 })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(x, 0.07, z);
      scene.add(ring);
      const mesh = new THREE.Sprite(new THREE.SpriteMaterial({ map: emojiTexture(emoji), transparent: true }));
      mesh.scale.set(1.35, 1.35, 1);
      mesh.position.set(x, 0.85, z);
      scene.add(mesh);
      hazards.push({ kind: 'bomb', mesh, ring, x, z, radius: 2.15, delay: 1.15 + i * 0.14, life: 3.0 });
    });
  }

  function triggerMinionAttack() {
    boss.action = 'minion';
    boss.timer = 1.8;
    boss.sprite.material.map = ENEMY_TEX.windup;
    showBossCallout(T('calloutMinion'));
    sfx.teleportOut();
    const emoji = MINION_EMOJI[currentEnemy.id] || '👾';
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.random();
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: emojiTexture(emoji), transparent: true }));
      sp.scale.set(1.5, 1.5, 1);
      sp.position.set(
        THREE.MathUtils.clamp(boss.sprite.position.x + Math.sin(ang) * 3.2, -ARENA_HALF + 1.5, ARENA_HALF - 1.5),
        0.95,
        THREE.MathUtils.clamp(boss.sprite.position.z + Math.cos(ang) * 3.2, -ARENA_HALF + 1.5, ARENA_HALF - 1.5)
      );
      scene.add(sp);
      minions.push({ sprite: sp, life: 9.0, speed: 3.7 + Math.random() * 0.5, wobble: Math.random() * Math.PI * 2 });
    }
  }

  function pickNextBossAttack() {
    // 專屬招是絕對主體：招牌招 78%＋專屬第二招 14%，共通招各壓到 3%
    // 瞬移只留給黑影與已讀男（2%），其他敵人完全不用
    const canTeleport = currentEnemy.isHiddenBoss || currentEnemy.id === 'read_msg';
    const weights = [
      ['signature', 0.78],
      ['secondary', 0.14],
      ['spit_nails', 0.03],
      ['candle_missiles', 0.03],
      ...(canTeleport ? [['teleport_hide', 0.02]] : []),
    ].filter(([m]) => !(m === 'secondary' && boss.lastAttack === 'secondary'));
    const totalW = weights.reduce((sum, [, w]) => sum + w, 0);
    let roll = Math.random() * totalW;
    let chosen = weights[weights.length - 1][0];
    for (const [m, w] of weights) { roll -= w; if (roll <= 0) { chosen = m; break; } }
    boss.lastAttack = chosen;
    state.bossAttacksSurvived++;

    if (chosen === 'signature') {
      triggerSignatureAttack();
    } else if (chosen === 'secondary') {
      const kind = SECONDARY_ATTACK[currentEnemy.id] || 'clone';
      if (kind === 'clone') triggerCloneAttack();
      else if (kind === 'spiral') triggerSpiralAttack();
      else if (kind === 'bomb') triggerBombAttack();
      else triggerMinionAttack();
    } else if (chosen === 'spit_nails') {
      boss.action = 'spit_nails';
      boss.timer = 2.0;
      boss.burstLeft = 3;
      boss.subTimer = 0.22;
      boss.sprite.material.map = ENEMY_TEX.spit;
      showBossCallout(T('calloutSpit'));
    } else if (chosen === 'candle_missiles') {
      boss.action = 'candle_missiles';
      boss.timer = currentEnemy.isHiddenBoss ? 2.2 : 1.6;
      boss.burstLeft = currentEnemy.isHiddenBoss ? 6 : 3;
      boss.subTimer = 0.18;
      boss.sprite.material.map = ENEMY_TEX.snuffed;
      showBossCallout(currentEnemy.isHiddenBoss ? T('calloutCandleBoss') : T('calloutCandle'));
    } else if (chosen === 'teleport_hide') {
      boss.action = 'teleport_hide';
      boss.timer = 0.95;
      boss.sprite.material.map = ENEMY_TEX.teleport;
      boss.sprite.visible = false;
      clearTpRings();

      boss.tpTarget.set(treeGroup.position.x, 0, treeGroup.position.z);
      const createRing = (x, z, isReal) => {
        const mesh = new THREE.Mesh(
          new THREE.RingGeometry(0.4, 2.5, 32),
          new THREE.MeshBasicMaterial({ color: 0xff2a2a, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
        );
        mesh.rotation.x = -Math.PI / 2;
        mesh.position.set(x, 0.06, z);
        scene.add(mesh);
        tpRings.push({ mesh, isReal });
      };
      createRing(boss.tpTarget.x, boss.tpTarget.z, true);
      if (currentEnemy.isHiddenBoss) {
        createRing(THREE.MathUtils.clamp(boss.tpTarget.x + 4.5, -11, 11), THREE.MathUtils.clamp(boss.tpTarget.z - 3, -11, 11), false);
        createRing(THREE.MathUtils.clamp(boss.tpTarget.x - 4.5, -11, 11), THREE.MathUtils.clamp(boss.tpTarget.z + 3, -11, 11), false);
        showBossCallout(T('calloutTpBoss'));
      } else {
        showBossCallout(T('calloutTp'));
      }
      sfx.teleportOut();
    }
  }

  function triggerCanopyShake() {
    if (state.shakeCooldown > 0) return;
    state.shakeCooldown = 4.0;
    state.cameraShake = 0.42;
    sfx.shake();

    shakeWave.position.set(treeGroup.position.x, 0.12, treeGroup.position.z);
    shakeWave.scale.set(1, 1, 1);
    shakeWave.visible = true;
    shakeWaveTimer = 0.35;

    let cleared = 0;
    for (let i = projectiles.length - 1; i >= 0; i--) {
      const p = projectiles[i];
      if (Math.hypot(p.mesh.position.x - treeGroup.position.x, p.mesh.position.z - treeGroup.position.z) < 5.8) {
        scene.remove(p.mesh);
        projectiles.splice(i, 1);
        cleared++;
      }
    }

    let stunnedBoss = false;
    if (boss && boss.sprite.visible && boss.sprite.position.distanceTo(treeGroup.position) < 5.2) {
      boss.action = 'stunned';
      boss.timer = 2.0;
      boss.sprite.material.map = ENEMY_TEX.spotted;
      clearTpRings();
      stunnedBoss = true;
    }

    for (let i = clones.length - 1; i >= 0; i--) {
      if (clones[i].sprite.position.distanceTo(treeGroup.position) < 6.2) {
        scene.remove(clones[i].sprite); scene.remove(clones[i].ring); clones.splice(i, 1); cleared++;
      }
    }
    for (let i = minions.length - 1; i >= 0; i--) {
      if (minions[i].sprite.position.distanceTo(treeGroup.position) < 6.2) {
        scene.remove(minions[i].sprite); minions.splice(i, 1); cleared++;
      }
    }
    if (stunnedBoss) showToast(T('toastStunBoss'));
    else if (cleared > 0) showToast(T('toastCleared', cleared));
    else showToast(T('toastShakeEmpty'));
  }

  function updatePhase2(dt) {
    state.phase2Timer -= dt;
    if (state.phase2Timer < 15 && !state.enrageShown) {
      state.enrageShown = true;
      showToast(T('toastEnrage'), true);
      showBossCallout(T('toastEnrage'), 2.0);
    }
    if (state.shakeCooldown > 0) state.shakeCooldown -= dt;
    if (state.phase2Timer <= 0) { endGame(true); return; }

    if (shakeWaveTimer > 0) {
      shakeWaveTimer -= dt;
      const s = 1 + (1 - shakeWaveTimer / 0.35) * 4.5;
      shakeWave.scale.set(s, s, 1);
      if (shakeWaveTimer <= 0) shakeWave.visible = false;
    }

    // 檢查玩家是否踩在緩速池上
    let inSlowPuddle = false;
    for (let i = hazards.length - 1; i >= 0; i--) {
      const h = hazards[i];
      h.life -= dt;
      if (h.kind === 'puddle') {
        if (Math.hypot(treeGroup.position.x - h.x, treeGroup.position.z - h.z) < h.radius) inSlowPuddle = true;
      } else if (h.kind === 'wire') {
        const distToWire = h.horiz ? Math.abs(treeGroup.position.z - h.pos) : Math.abs(treeGroup.position.x - h.pos);
        if (distToWire < 0.65) {
          takeDamage(T('toastTripwire'));
          h.life = 0;
        }
      } else if (h.kind === 'drop') {
        if (h.delay > 0) {
          h.delay -= dt;
          const pulse = 1 + Math.sin(performance.now() * 0.03) * 0.15;
          h.ring.scale.set(pulse, pulse, 1);
          if (h.delay <= 0) h.mesh.visible = true;
        } else {
          h.vy += 26 * dt;
          h.y -= h.vy * dt;
          h.mesh.position.y = h.y;
          h.mesh.material.rotation += dt * 3;
          if (h.y <= 0.45) {
            if (Math.hypot(treeGroup.position.x - h.x, treeGroup.position.z - h.z) < 1.25) {
              takeDamage(T('toastProjHit', currentEnemy.name));
            }
            scene.remove(h.ring);
            h.life = 0;
          }
        }
      } else if (h.kind === 'bomb') {
        h.delay -= dt;
        const blink = h.delay < 0.45 ? (Math.sin(performance.now() * 0.09) > 0 ? 1 : 0.25) : 0.75;
        h.ring.material.opacity = blink;
        const pulse = 1 + Math.sin(performance.now() * 0.025) * 0.07;
        h.ring.scale.set(pulse, pulse, 1);
        h.mesh.position.y = 0.85 + Math.abs(Math.sin(performance.now() * 0.02)) * 0.18;
        if (h.delay <= 0) {
          spawnShockRing(h.x, h.z, 0xff6b00);
          state.cameraShake = Math.max(state.cameraShake, 0.35);
          sfx.teleportSlam();
          if (Math.hypot(treeGroup.position.x - h.x, treeGroup.position.z - h.z) < h.radius) {
            takeDamage(T('toastBombHit'));
          }
          scene.remove(h.ring);
          h.life = 0;
        }
      } else if (h.kind === 'shockring') {
        h.radius += h.speed * dt;
        h.mesh.scale.set(h.radius, h.radius, 1);
        const d = Math.hypot(treeGroup.position.x - h.x, treeGroup.position.z - h.z);
        if (!h.hit && Math.abs(d - h.radius) < 0.75) {
          h.hit = true;
          takeDamage(T('toastShockring'));
        }
      }
      if (h.life <= 0) {
        scene.remove(h.mesh);
        hazards.splice(i, 1);
      }
    }

    // 玩家移動
    let mx = 0, mz = 0;
    if (keys['KeyW'] || keys['ArrowUp']) mz -= 1;
    if (keys['KeyS'] || keys['ArrowDown']) mz += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) mx -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) mx += 1;

    if (mx !== 0 || mz !== 0) {
      const len = Math.hypot(mx, mz);
      mx /= len; mz /= len;
      let speed = Math.max(6.2, 8.2 - (state.maxHp - state.hp) * 0.28);
      if (inSlowPuddle) speed *= 0.55;
      treeGroup.position.x = THREE.MathUtils.clamp(treeGroup.position.x + mx * speed * dt, -ARENA_HALF + 1.2, ARENA_HALF - 1.2);
      treeGroup.position.z = THREE.MathUtils.clamp(treeGroup.position.z + mz * speed * dt, -ARENA_HALF + 1.2, ARENA_HALF - 1.2);

      obstacles.forEach((ob) => {
        const dx = treeGroup.position.x - ob.x, dz = treeGroup.position.z - ob.z;
        const d = Math.hypot(dx, dz), minDist = ob.radius + 0.95;
        if (d < minDist && d > 0.001) {
          treeGroup.position.x = ob.x + (dx / d) * minDist;
          treeGroup.position.z = ob.z + (dz / d) * minDist;
        }
      });

      state.playerVel = { x: mx * speed, z: mz * speed };
      treeGroup.rotation.y = Math.atan2(mx, mz);
      const runCycle = performance.now() * 0.022;
      legL.rotation.x = Math.sin(runCycle) * 0.85;
      legR.rotation.x = -Math.sin(runCycle) * 0.85;
      treeGroup.position.y = Math.abs(Math.sin(runCycle)) * 0.22;
    } else {
      state.playerVel = { x: 0, z: 0 };
      legL.rotation.x *= 0.8; legR.rotation.x *= 0.8; treeGroup.position.y *= 0.8;
    }

    // 第二階段鏡頭：死區＋緩動跟隨
    // 玩家在死區內移動鏡頭完全不動；超出死區焦點才平滑追上，
    // lookAt 焦點而非玩家，避免整個畫面跟著玩家上下左右滑。
    const DEAD_X = 6.5, DEAD_Z = 4.5;
    const pdx = treeGroup.position.x - camFocus.x;
    const pdz = treeGroup.position.z - camFocus.z;
    let targetFocusX = camFocus.x, targetFocusZ = camFocus.z;
    if (pdx > DEAD_X) targetFocusX = treeGroup.position.x - DEAD_X;
    else if (pdx < -DEAD_X) targetFocusX = treeGroup.position.x + DEAD_X;
    if (pdz > DEAD_Z) targetFocusZ = treeGroup.position.z - DEAD_Z;
    else if (pdz < -DEAD_Z) targetFocusZ = treeGroup.position.z + DEAD_Z;
    targetFocusX = THREE.MathUtils.clamp(targetFocusX, -ARENA_HALF + 9, ARENA_HALF - 9);
    targetFocusZ = THREE.MathUtils.clamp(targetFocusZ, -ARENA_HALF + 9, ARENA_HALF - 9);
    const camSmooth = 1 - Math.exp(-dt * 2.4);
    camFocus.x += (targetFocusX - camFocus.x) * camSmooth;
    camFocus.z += (targetFocusZ - camFocus.z) * camSmooth;
    // 震屏只作暫時偏移，不寫回鏡頭基準位置，避免抖動累積
    const shakeAmp = state.cameraShake * 0.55;
    camera.position.set(
      camFocus.x + (Math.random() - 0.5) * shakeAmp,
      15.5 + (Math.random() - 0.5) * shakeAmp,
      camFocus.z + 14.5
    );
    camera.lookAt(camFocus.x, 1.2, camFocus.z);

    // 繪製右下角神社境內小地圖
    drawMinimap();

    // Boss AI
    if (boss) {
      boss.timer -= dt;
      const dx = treeGroup.position.x - boss.sprite.position.x;
      const dz = treeGroup.position.z - boss.sprite.position.z;
      const dist = Math.hypot(dx, dz);

      if (boss.action === 'chase') {
        boss.sprite.material.map = ENEMY_TEX.idle;
        const chaseSpd = (currentEnemy.isHiddenBoss ? 7.0 : 6.3) + (state.phase2Timer < 15 ? 0.45 : 0);
        if (dist > 0.1) {
          boss.sprite.position.x += (dx / dist) * chaseSpd * dt;
          boss.sprite.position.z += (dz / dist) * chaseSpd * dt;
          boss.sprite.position.y = 1.55 + Math.abs(Math.sin(performance.now() * 0.016)) * 0.18;
        }
        if (dist < 1.5) {
          takeDamage(T('toastMeleeHit'));
          boss.sprite.position.x -= (dx / Math.max(0.1, dist)) * 3.2;
          boss.sprite.position.z -= (dz / Math.max(0.1, dist)) * 3.2;
        }
        if (boss.timer <= 0) pickNextBossAttack();
      } else if (boss.action === 'signature') {
        boss.sprite.position.y = 1.6 + Math.sin(performance.now() * 0.06) * 0.14;
        boss.subTimer -= dt;
        if (boss.burstLeft > 0 && boss.subTimer <= 0) {
          fireSignatureBurst();
          boss.burstLeft--;
          boss.subTimer = currentEnemy.isHiddenBoss ? 0.18 : 0.36;
        }
        if (boss.timer <= 0) { boss.action = 'chase'; boss.timer = state.phase2Timer < 15 ? 0.55 : 0.8; }
      } else if (boss.action === 'spit_nails') {
        boss.sprite.position.y = 1.55 + Math.sin(performance.now() * 0.05) * 0.1;
        boss.subTimer -= dt;
        if (boss.burstLeft > 0 && boss.subTimer <= 0) {
          spawnMouthNailFan(boss.sprite.position, treeGroup.position, currentEnemy.isHiddenBoss ? 9 : 7);
          boss.burstLeft--;
          boss.subTimer = 0.42;
        }
        if (boss.timer <= 0) { boss.action = 'chase'; boss.timer = state.phase2Timer < 15 ? 0.55 : 0.8; }
      } else if (boss.action === 'candle_missiles') {
        boss.sprite.position.y = 1.65 + Math.sin(performance.now() * 0.07) * 0.22;
        boss.subTimer -= dt;
        if (boss.burstLeft > 0 && boss.subTimer <= 0) {
          spawnCandleMissile(boss.sprite.position, (boss.burstLeft - 2) * 0.55);
          boss.burstLeft--;
          boss.subTimer = currentEnemy.isHiddenBoss ? 0.22 : 0.28;
        }
        if (boss.timer <= 0) { boss.action = 'chase'; boss.timer = 0.9; }
      } else if (boss.action === 'teleport_hide') {
        if (boss.timer > 0.45) {
          boss.tpTarget.lerp(new THREE.Vector3(treeGroup.position.x, 0, treeGroup.position.z), Math.min(1, dt * 6));
          const realRing = tpRings.find((r) => r.isReal);
          if (realRing) realRing.mesh.position.set(boss.tpTarget.x, 0.06, boss.tpTarget.z);
        }
        const pulse = 0.92 + Math.sin(performance.now() * 0.03) * 0.12;
        tpRings.forEach((r) => r.mesh.scale.set(pulse, pulse, 1));
        if (boss.timer <= 0) {
          boss.sprite.position.set(boss.tpTarget.x, 1.55, boss.tpTarget.z);
          boss.sprite.visible = true;
          boss.sprite.material.map = ENEMY_TEX.windup;
          clearTpRings();
          state.cameraShake = 0.48;
          sfx.teleportSlam();
          if (Math.hypot(treeGroup.position.x - boss.tpTarget.x, treeGroup.position.z - boss.tpTarget.z) < 2.6) {
            takeDamage(T('toastTpHit'));
          } else {
            showToast(T('toastTpDodge'));
          }
          boss.action = 'teleport_slam';
          boss.timer = 0.72;
        }
      } else if (boss.action === 'spiral') {
        boss.sprite.position.y = 1.6 + Math.sin(performance.now() * 0.08) * 0.16;
        boss.subTimer -= dt;
        if (boss.burstLeft > 0 && boss.subTimer <= 0) {
          fireSpiralBurst();
          boss.burstLeft--;
          boss.subTimer = 0.13;
        }
        if (boss.timer <= 0) { boss.action = 'chase'; boss.timer = state.phase2Timer < 15 ? 0.55 : 0.8; }
      } else if (boss.action === 'clone' || boss.action === 'bomb' || boss.action === 'minion') {
        boss.sprite.position.y = 1.6 + Math.sin(performance.now() * 0.05) * 0.12;
        if (boss.timer <= 0) { boss.action = 'chase'; boss.timer = state.phase2Timer < 15 ? 0.55 : 0.85; }
      } else if (boss.action === 'teleport_slam' || boss.action === 'stunned') {
        if (boss.timer <= 0) { boss.action = 'chase'; boss.timer = 0.85; }
      }
    }

    // 分身更新：預警閃爍後鎖定玩家當下位置突進（可橫移閃開）
    for (let i = clones.length - 1; i >= 0; i--) {
      const c = clones[i];
      c.life -= dt;
      if (c.phase === 'windup') {
        c.timer -= dt;
        c.sprite.material.opacity = Math.sin(performance.now() * 0.04) > 0 ? 0.85 : 0.35;
        const pulse = 1 + Math.sin(performance.now() * 0.03) * 0.18;
        c.ring.scale.set(pulse, pulse, 1);
        if (c.timer <= 0) {
          c.phase = 'dash';
          c.dir.set(treeGroup.position.x - c.sprite.position.x, 0, treeGroup.position.z - c.sprite.position.z).normalize();
          scene.remove(c.ring);
          sfx.candleLaunch();
        }
      } else {
        c.sprite.material.opacity = 0.8;
        c.sprite.position.addScaledVector(c.dir, 11.5 * dt);
        c.sprite.position.y = 1.5 + Math.abs(Math.sin(performance.now() * 0.03)) * 0.15;
        if (Math.hypot(c.sprite.position.x - treeGroup.position.x, c.sprite.position.z - treeGroup.position.z) < 1.15) {
          takeDamage(T('toastCloneHit'));
          c.life = 0;
        }
      }
      if (c.life <= 0 || Math.abs(c.sprite.position.x) > ARENA_HALF || Math.abs(c.sprite.position.z) > ARENA_HALF) {
        scene.remove(c.sprite);
        if (c.ring) scene.remove(c.ring);
        clones.splice(i, 1);
      }
    }

    // 召喚小弟更新：緩慢追擊，碰到就啃一口後消失（搖樹冠可震散）
    for (let i = minions.length - 1; i >= 0; i--) {
      const m = minions[i];
      m.life -= dt;
      m.wobble += dt * 6;
      const mdx = treeGroup.position.x - m.sprite.position.x;
      const mdz = treeGroup.position.z - m.sprite.position.z;
      const md = Math.hypot(mdx, mdz);
      if (md > 0.1) {
        m.sprite.position.x += (mdx / md) * m.speed * dt + Math.sin(m.wobble) * 0.9 * dt;
        m.sprite.position.z += (mdz / md) * m.speed * dt + Math.cos(m.wobble) * 0.9 * dt;
      }
      m.sprite.position.y = 0.95 + Math.abs(Math.sin(m.wobble * 1.6)) * 0.25;
      m.sprite.material.rotation = Math.sin(m.wobble) * 0.25;
      if (md < 1.15) {
        takeDamage(T('toastMinionHit'));
        m.life = 0;
      }
      if (m.life <= 0) { scene.remove(m.sprite); minions.splice(i, 1); }
    }

    // 飛彈更新
    for (let i = projectiles.length - 1; i >= 0; i--) {
      const p = projectiles[i];
      p.life -= dt;

      p.age += dt;
      if (p.kind === 'candle' || p.behavior === 'homing') {
        const desired = new THREE.Vector3(treeGroup.position.x - p.mesh.position.x, 0, treeGroup.position.z - p.mesh.position.z).normalize();
        p.dir.lerp(desired, Math.min(1, dt * (p.kind === 'candle' ? 2.4 : 1.8))).normalize();
        if (p.kind === 'candle') p.mesh.rotation.z = -Math.atan2(p.dir.x, p.dir.z);
      } else if (p.boomerang) {
        p.mesh.rotation.z += dt * 14;
        if (p.life < p.maxLife * 0.5 && boss) {
          const back = new THREE.Vector3(boss.sprite.position.x - p.mesh.position.x, 0, boss.sprite.position.z - p.mesh.position.z).normalize();
          p.dir.lerp(back, Math.min(1, dt * 4.5)).normalize();
        }
      }

      p.mesh.position.addScaledVector(p.dir, p.speed * dt);
      if (p.behavior === 'zigzag') {
        p.mesh.position.addScaledVector(p.perp, Math.sin(p.age * 9) * 3.4 * dt);
      }
      if (p.behavior === 'arc') {
        p.vy -= 11 * dt;
        p.mesh.position.y += p.vy * dt;
        if (p.mesh.position.y <= 0.4) {
          if (p.puddleColor !== null && p.puddleColor !== undefined) {
            spawnPuddle(p.mesh.position.x, p.mesh.position.z, p.puddleColor, 2.0, 5.0);
          }
          scene.remove(p.mesh);
          projectiles.splice(i, 1);
          continue;
        }
      }
      if (p.mesh.isSprite) p.mesh.material.rotation += p.spin * dt;

      if (p.bounce) {
        if (Math.abs(p.mesh.position.x) > ARENA_HALF - 0.5) p.dir.x *= -1;
        if (Math.abs(p.mesh.position.z) > ARENA_HALF - 0.5) p.dir.z *= -1;
      }

      // 石燈籠掩體阻擋（反彈珍珠會彈開）
      let hitOb = false;
      for (const ob of obstacles) {
        if (Math.hypot(p.mesh.position.x - ob.x, p.mesh.position.z - ob.z) < ob.radius + 0.25) {
          if (p.bounce) { p.dir.negate(); }
          else { hitOb = true; }
          break;
        }
      }
      if (hitOb) { scene.remove(p.mesh); projectiles.splice(i, 1); continue; }

      if (p.mesh.position.y < 2.6 && Math.hypot(p.mesh.position.x - treeGroup.position.x, p.mesh.position.z - treeGroup.position.z) < 1.05) {
        takeDamage(T('toastProjHit', currentEnemy.name));
        scene.remove(p.mesh);
        projectiles.splice(i, 1);
        continue;
      }
      if (p.life <= 0) { scene.remove(p.mesh); projectiles.splice(i, 1); }
    }
  }

  function takeDamage(msg) {
    if (state.invuln > 0 || paused) return;
    state.hp--;
    state.invuln = 1.1;
    state.cameraShake = 0.9;
    sfx.hit();
    stickDollOnTree();
    showToast(`💥 ${msg}`, true);
    // 紅閃＋HP 跳動，讓玩家不可能沒發現被打中
    const flash = document.getElementById('hit-flash');
    flash.classList.remove('hidden');
    flash.style.animation = 'none';
    void flash.offsetWidth;
    flash.style.animation = '';
    clearTimeout(takeDamage._flashT);
    takeDamage._flashT = setTimeout(() => flash.classList.add('hidden'), 460);
    UI.hp.classList.remove('hp-pop');
    void UI.hp.offsetWidth;
    UI.hp.classList.add('hp-pop');
    updateHUD();
    if (state.hp <= 0) endGame(false);
  }

  // =========================================================
  // 10. 隨機抽角 → 動機獨白卡片 → 開始遊戲 / 結算
  // =========================================================
  let introAutoTimer = null;

  function pickEnemyForRun() {
    const raw = winStreak.bossPending
      ? HIDDEN_BOSS
      : (() => {
          const pool = ENEMY_ROSTER.filter((e) => e.id !== lastEnemyId);
          const chosen = pool[Math.floor(Math.random() * pool.length)];
          lastEnemyId = chosen.id;
          return chosen;
        })();
    return I18N ? I18N.localizeEnemy(raw) : raw;
  }

  function startRunIntro() {
    setPaused(false);
    sfx.init();
    clearEntities();

    currentEnemy = pickEnemyForRun();
    ENEMY_TEX = buildEnemyTextures(currentEnemy);
    state.mode = 'intro';

    const pCtx = UI.introPortrait.getContext('2d');
    const cachedPortrait = enemySpriteImgCache[currentEnemy.id];
    const drawPortraitImg = (img) => {
      pCtx.clearRect(0, 0, UI.introPortrait.width, UI.introPortrait.height);
      const s = Math.min(UI.introPortrait.width / img.width, UI.introPortrait.height / img.height);
      const dw = img.width * s, dh = img.height * s;
      pCtx.drawImage(img, (UI.introPortrait.width - dw) / 2, (UI.introPortrait.height - dh) / 2, dw, dh);
    };
    if (cachedPortrait && cachedPortrait.status === 'loaded') {
      drawPortraitImg(cachedPortrait.img);
    } else {
      drawEnemyOnCtx(pCtx, UI.introPortrait.width, UI.introPortrait.height, currentEnemy, 'idle');
      if (cachedPortrait && cachedPortrait.status === 'loading') {
        const prevOnload = cachedPortrait.img.onload;
        cachedPortrait.img.onload = () => {
          if (prevOnload) prevOnload();
          if (state.mode === 'intro' && currentEnemy.id === currentEnemy.id) drawPortraitImg(cachedPortrait.img);
        };
      }
    }

    UI.introName.textContent = currentEnemy.name;
    UI.introMotive.textContent = currentEnemy.motive;
    UI.introMove.textContent = T('introMovePrefix', currentEnemy.moveName, currentEnemy.moveDesc);

    if (currentEnemy.isHiddenBoss) {
      UI.introCard.classList.add('boss-intro');
      UI.introBadge.textContent = T('introBadgeBoss');
      sfx.bossAlarm();
    } else {
      UI.introCard.classList.remove('boss-intro');
      UI.introBadge.textContent = T('introBadgeNormal', winStreak.wins, winStreak.perfects);
    }

    UI.titleScreen.classList.add('hidden');
    UI.endScreen.classList.add('hidden');
    UI.hud.classList.add('hidden');
    UI.introScreen.classList.remove('hidden');

    clearTimeout(introAutoTimer);
  }

  function beginPhase1FromIntro() {
    clearTimeout(introAutoTimer);
    const stPlay = loadStats(); stPlay.plays++; saveStats(stPlay);
    UI.introScreen.classList.add('hidden');

    state = {
      mode: 'phase1',
      hp: 5,
      maxHp: 5,
      dodges: 0,
      bossAttacksSurvived: 0,
      phase2Timer: PHASE2_DURATION,
      invuln: 0,
      shakeCooldown: 0,
      cameraShake: 0,
      leanX: 0,
      leanTarget: 0,
      leanTimer: 0,
      leanVel: 0,
      waistDir: 0,
      transTimer: 0,
    };

    treeGroup.position.set(0, 0, 0);
    treeGroup.rotation.set(0, 0, 0);
    treeGroup.visible = false;
    faceMat.map = STATIC_TEX.tree_calm;
    legL.visible = false;
    legR.visible = false;
    p1Attacker = null;
    p1AttackCount = 0;

    UI.unrootBanner.classList.add('hidden');
    UI.skillBar.classList.add('hidden');
    UI.minimap.classList.add('hidden');
    UI.dodgePrompt.classList.add('hidden');
    UI.fgTreeWaist.classList.remove('hidden');
    UI.waistPop.classList.add('hidden');
    hideFgDoll();
    UI.hud.classList.remove('hidden');
    refreshStreakUI();
    updateHUD();
    showToast(T('toastP1Start', currentEnemy.name));
  }

  function refreshGalleryCounts() {
    if (!window.UshiEndings) return;
    const count = window.UshiEndings.getUnlockedSet().size;
    UI.btnGalleryTitle.textContent = T('btnGallery', count);
    UI.btnGalleryEnd.textContent = T('btnGallery', count);
  }

  function openGallery() {
    if (!window.UshiEndings) return;
    const unlocked = window.UshiEndings.getUnlockedSet();
    const all = window.UshiEndings.getAllEndingsList();
    UI.galleryProgress.textContent = T('galleryUnlocked', unlocked.size, all.length);
    UI.galleryGrid.innerHTML = '';

    all.forEach((e) => {
      const card = document.createElement('div');
      if (unlocked.has(e.id)) {
        card.className = 'gallery-item';
        const c = document.createElement('canvas');
        c.width = 460;
        c.height = 215;
        window.UshiEndings.drawEndingCard(c, e);
        card.appendChild(c);
        const t = document.createElement('div');
        t.className = 'gallery-item-title';
        t.textContent = e.title;
        const sub = document.createElement('div');
        sub.className = 'gallery-item-sub';
        sub.textContent = e.badge || e.enemyName;
        card.appendChild(t);
        card.appendChild(sub);
        card.title = T('galleryTapHint');
        card.addEventListener('click', () => openGalleryDetail(e));
      } else {
        card.className = 'gallery-item locked';
        card.innerHTML = `<div class="gallery-item-title">🔒 ${e.code}</div><div class="gallery-item-sub">${e.badge || T('lockedLabel')}</div>`;
        card.addEventListener('click', () => showToast(T('galleryLockedHint')));
      }
      UI.galleryGrid.appendChild(card);
    });

    UI.galleryScreen.classList.remove('hidden');
  }

  function openGalleryDetail(e) {
    document.getElementById('gallery-detail-badge').textContent = `${e.code}｜${e.badge || e.enemyName}`;
    document.getElementById('gallery-detail-title').textContent = e.title;
    document.getElementById('gallery-detail-desc').textContent = e.desc;
    document.getElementById('btn-gallery-detail-close').textContent = T('btnClose');
    window.UshiEndings.drawEndingCard(document.getElementById('gallery-detail-canvas'), e);
    document.getElementById('gallery-detail-screen').classList.remove('hidden');
  }
  function closeGalleryDetail() {
    document.getElementById('gallery-detail-screen').classList.add('hidden');
  }
  document.getElementById('btn-gallery-detail-close').addEventListener('click', closeGalleryDetail);
  document.getElementById('gallery-detail-screen').addEventListener('click', (ev) => {
    if (ev.target.id === 'gallery-detail-screen') closeGalleryDetail();
  });
  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') closeGalleryDetail();
  });

  UI.btnGalleryTitle.addEventListener('click', openGallery);
  UI.btnGalleryEnd.addEventListener('click', openGallery);
  UI.btnGalleryClose.addEventListener('click', () => UI.galleryScreen.classList.add('hidden'));
  refreshGalleryCounts();

  function openRecords() {
    const st = loadStats();
    const endingsCount = window.UshiEndings ? window.UshiEndings.getUnlockedSet().size : 0;
    const endingsTotal = window.UshiEndings ? window.UshiEndings.getAllEndingsList().length : 35;
    const decided = st.wins + st.losses;
    const winRate = decided ? `${Math.round((st.wins / decided) * 100)}%` : '—';
    const last = st.lastResult
      ? `${st.lastResult === 'win' ? T('recWin') : T('recLoss')}｜${st.lastEnemy}`
      : T('recNone');
    const rows = [
      [T('recPlays'), st.plays],
      [T('recWins'), st.wins],
      [T('recLosses'), st.losses],
      [T('recWinRate'), winRate],
      [T('recPerfects'), st.perfects],
      [T('recStreakNow'), winStreak.bossPending ? T('recBossPending') : T('streakShort', winStreak.wins, winStreak.perfects)],
      [T('recStreakBest'), st.bestStreak],
      [T('recBossWins'), st.bossWins],
      [T('recEndings'), `${endingsCount} / ${endingsTotal}`],
      [T('recLast'), last],
    ];
    document.getElementById('records-table').innerHTML = rows
      .map(([k, v]) => `<div class="records-row"><span class="records-key">${k}</span><span class="records-val">${v}</span></div>`)
      .join('');
    document.getElementById('records-screen').classList.remove('hidden');
  }
  document.getElementById('btn-records-title').addEventListener('click', openRecords);
  document.getElementById('btn-records-close').addEventListener('click', () =>
    document.getElementById('records-screen').classList.add('hidden'));

  function drawMinimap() {
    const ctx = UI.minimap.getContext('2d');
    const mw = UI.minimap.width;
    const mh = UI.minimap.height;
    ctx.clearRect(0, 0, mw, mh);

    const toMap = (wx, wz) => [
      ((wx + ARENA_HALF) / (ARENA_HALF * 2)) * (mw - 12) + 6,
      ((wz + ARENA_HALF) / (ARENA_HALF * 2)) * (mh - 12) + 6,
    ];

    // 參道十字線
    ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
    const [cx, cy] = toMap(0, 0);
    ctx.fillRect(cx - 3, 6, 6, mh - 12);
    ctx.fillRect(10, cy - 6, mw - 20, 4);

    // 神社地標
    landmarks.forEach((lm) => {
      const [lx, ly] = toMap(lm.x, lm.z);
      if (lm.kind === 'pond') {
        ctx.fillStyle = 'rgba(56, 189, 248, 0.55)';
        ctx.beginPath(); ctx.arc(lx, ly, 10, 0, Math.PI * 2); ctx.fill();
      } else if (lm.kind === 'torii') {
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(lx - 7, ly - 1.5, 14, 3);
      } else if (lm.kind === 'hall') {
        ctx.fillStyle = '#d97706';
        ctx.fillRect(lx - 13, ly - 5, 26, 10);
      } else {
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(lx - 5, ly - 4, 10, 8);
      }
    });

    // Boss 紅點
    if (boss && boss.sprite.visible) {
      const [bx, by] = toMap(boss.sprite.position.x, boss.sprite.position.z);
      ctx.fillStyle = '#ff3b30';
      ctx.beginPath(); ctx.arc(bx, by, 4.5, 0, Math.PI * 2); ctx.fill();
    }

    // 玩家神木綠點
    const [px, py] = toMap(treeGroup.position.x, treeGroup.position.z);
    ctx.fillStyle = '#4ade80';
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  let endTransitionTimer = null;
  let pendingEnd = null;

  // 結算前先轉場：敗北是敵人得意台詞，勝利是警察取締；達成連勝條件再加暗示轉場
  function endGame(won) {
    if (state.mode === 'end' || state.mode === 'endtransition') return;
    setPaused(false);
    const diedInPhase = state.mode;
    state.mode = 'endtransition';
    pendingEnd = { won, diedInPhase };
    UI.hud.classList.add('hidden');
    UI.minimap.classList.add('hidden');
    UI.fgTreeWaist.classList.add('hidden');
    UI.dodgePrompt.classList.add('hidden');
    UI.skillBar.classList.add('hidden');
    UI.bossCallout.classList.add('hidden');
    hideFgDoll();

    transitionStage = 'result';
    UI.endTransition.classList.toggle('win', won);
    UI.endTransition.classList.remove('omen');
    UI.endTransitionPortrait.style.display = won ? 'none' : '';
    if (!won) UI.endTransitionPortrait.src = `assets/enemies/${currentEnemy.id}.png`;
    UI.endTransitionName.textContent = won ? T('winTransitionName') : currentEnemy.name;
    UI.endTransitionLine.textContent = won ? T('winTransitionLine') : T(`defeat_${currentEnemy.id}`);
    UI.endTransitionSkip.textContent = T('transitionSkip');
    UI.endTransition.classList.remove('hidden');
    if (!won) { sfx.teleportSlam(); setTimeout(() => sfx.fakeSqueak(), 350); }

    clearTimeout(endTransitionTimer);
    endTransitionTimer = setTimeout(finishEndTransition, won ? 1900 : 2300);
  }

  let transitionStage = 'result';

  // 結算連勝：回傳是否觸發暗示轉場（連勝 5 場且含 1 次無傷）
  function settleStreak(won) {
    if (currentEnemy.isHiddenBoss || !won) {
      winStreak = { wins: 0, perfects: 0, bossPending: false };
      saveWinStreak();
      return false;
    }
    winStreak.wins++;
    if (state.hp === state.maxHp) winStreak.perfects++;
    let omen = false;
    if (winStreak.wins >= 5 && winStreak.perfects >= 1 && !winStreak.bossPending) {
      winStreak.bossPending = true;
      omen = true;
    }
    saveWinStreak();
    return omen;
  }

  function showOmenTransition() {
    UI.endTransition.classList.remove('win');
    UI.endTransition.classList.add('omen');
    UI.endTransitionPortrait.style.display = '';
    UI.endTransitionPortrait.src = 'assets/enemies/shadow_culprit.png';
    UI.endTransitionName.textContent = T('omenName');
    UI.endTransitionLine.textContent = T('omenLine');
    UI.endTransitionSkip.textContent = T('transitionSkip');
    UI.endTransition.classList.remove('hidden');
    sfx.bossAlarm();
    clearTimeout(endTransitionTimer);
    endTransitionTimer = setTimeout(finishEndTransition, 2600);
  }

  function finishEndTransition() {
    if (!pendingEnd) return;
    clearTimeout(endTransitionTimer);
    if (transitionStage === 'result') {
      const omen = settleStreak(pendingEnd.won);
      if (omen) {
        transitionStage = 'omen';
        showOmenTransition();
        return;
      }
    }
    transitionStage = 'result';
    const { won, diedInPhase } = pendingEnd;
    pendingEnd = null;
    UI.endTransition.classList.add('hidden');
    UI.endTransition.classList.remove('omen');
    showEndScreen(won, diedInPhase);
  }
  UI.endTransition.addEventListener('click', finishEndTransition);

  function showEndScreen(won, diedInPhase) {
    state.mode = 'end';
    UI.endScreen.classList.remove('hidden');

    let endingObj;
    const perfect = won && state.hp === state.maxHp;

    const stEnd = loadStats();
    if (won) stEnd.wins++; else stEnd.losses++;
    if (perfect) stEnd.perfects++;
    if (won && currentEnemy.isHiddenBoss) stEnd.bossWins++;
    stEnd.lastResult = won ? 'win' : 'loss';
    stEnd.lastEnemy = currentEnemy.name;
    stEnd.lastAt = new Date().toISOString();
    saveStats(stEnd);

    if (won) {
      sfx.win();
      const rawWin = currentEnemy.isHiddenBoss
        ? window.UshiEndings.NORMAL_ENDINGS.boss
        : { ...window.UshiEndings.NORMAL_ENDINGS.regular,
            imgId: currentEnemy.gender === 'female' ? 'win_police' : 'win_police_male' };
      endingObj = I18N ? I18N.localizeEnding(rawWin) : rawWin;
    } else {
      let tier = 0;
      if (diedInPhase === 'phase2') {
        tier = state.phase2Timer > PHASE2_DURATION * 0.45 ? 1 : 2;
      }
      const list = window.UshiEndings.BAD_ENDINGS[currentEnemy.id] || window.UshiEndings.BAD_ENDINGS.hanger;
      const locItem = I18N ? I18N.localizeEnding(list[tier]) : list[tier];
      const tierLabels = T('tierLabels');
      endingObj = { ...locItem, badge: `${currentEnemy.name}｜${tierLabels[tier]}` };
    }

    window.UshiEndings.unlockEnding(endingObj.id);
    refreshGalleryCounts();
    window.UshiEndings.drawEndingCard(UI.endingCanvas, endingObj);

    lastEndingTitle = endingObj.title;
    lastShare = {
      code: endingObj.code, title: endingObj.title, badge: endingObj.badge,
      imgId: endingObj.imgId || endingObj.id, ending: endingObj,
      enemyName: currentEnemy.name,
      hp: Math.max(0, state.hp), maxHp: state.maxHp,
      won, perfect,
      wins: winStreak.wins, perfects: winStreak.perfects,
      gallery: window.UshiEndings.getUnlockedSet().size,
      galleryTotal: window.UshiEndings.getAllEndingsList().length,
    };
    UI.endBadge.textContent = endingObj.badge;
    UI.endTitle.textContent = endingObj.title;
    UI.endDesc.textContent = won && perfect && !currentEnemy.isHiddenBoss
      ? `${endingObj.desc}${T('perfectBonus', winStreak.wins)}`
      : endingObj.desc;

    UI.endStats.innerHTML = `
      <div class="stat-card"><div class="stat-val">${currentEnemy.name}</div><div class="stat-lbl">${T('statOpponent')}</div></div>
      <div class="stat-card"><div class="stat-val">${Math.max(0, state.hp)} / ${state.maxHp}</div><div class="stat-lbl">${T('statHp')}</div></div>
      <div class="stat-card"><div class="stat-val">${T('streakShort', winStreak.wins, winStreak.perfects)}</div><div class="stat-lbl">${T('statStreak')}</div></div>
    `;
  }

  // 社群分享（結局卡）：文案帶成績、分享圖、連結統一指向 itch 正式頁
  const GAME_URL = 'https://yahikoashs.itch.io/ushi-no-koku-tree';
  let lastEndingTitle = '';
  let lastShare = null;

  function shareData() {
    return lastShare || {
      code: 'END-00', title: lastEndingTitle, badge: '', imgId: 'win_police', ending: null,
      enemyName: currentEnemy ? currentEnemy.name : '', hp: 0, maxHp: 5,
      won: false, perfect: false, wins: winStreak.wins, perfects: winStreak.perfects,
      gallery: window.UshiEndings ? window.UshiEndings.getUnlockedSet().size : 0,
      galleryTotal: 35,
    };
  }

  function shareUrls() {
    const d = shareData();
    const text = T('shareText', d);
    const shortText = T('shareTextShort', d);
    const encText = encodeURIComponent(text);
    const encUrl = encodeURIComponent(GAME_URL);
    return {
      text, shortText, data: d,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encUrl}&quote=${encText}`,
      threads: `https://www.threads.net/intent/post?text=${encodeURIComponent(`${text}\n${GAME_URL}`)}`,
      x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shortText)}&url=${encUrl}`,
    };
  }

  function shareFeedback(msg) {
    const feedback = document.getElementById('share-feedback');
    feedback.textContent = msg;
    clearTimeout(shareFeedback._t);
    shareFeedback._t = setTimeout(() => { feedback.textContent = ''; }, 6000);
  }

  async function copyShareText(feedbackKey) {
    const { text } = shareUrls();
    try {
      await navigator.clipboard.writeText(`${text}\n${GAME_URL}`);
      shareFeedback(T(feedbackKey));
    } catch (e) {
      shareFeedback(`${text} ${GAME_URL}`);
    }
  }

  // 結局分享圖：1200×675，結局圖＋標題＋成績排版成一張卡
  function loadEndingImage(imgId) {
    return new Promise((resolve) => {
      const img = new Image();
      const timer = setTimeout(() => resolve(null), 4000);
      img.onload = () => { clearTimeout(timer); resolve(img); };
      img.onerror = () => {
        if (img.src.endsWith('.jpg')) img.src = `assets/endings/${imgId}.png`;
        else { clearTimeout(timer); resolve(null); }
      };
      img.src = `assets/endings/${imgId}.jpg`;
    });
  }

  async function buildShareCardCanvas() {
    const d = shareData();
    const W = 1200, H = 675;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#111a30'); grad.addColorStop(1, '#0a0f1e');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, W - 6, H - 6);

    const font = (w, px) => `${w} ${px}px "Noto Sans TC", "Hiragino Sans", sans-serif`;
    // 頁首：遊戲名＋結局編號
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffd166'; ctx.font = font(900, 34); ctx.textAlign = 'left';
    ctx.fillText(`🌲 ${T('gameTitle')}`, 44, 46);
    ctx.textAlign = 'right'; ctx.font = font(900, 30);
    ctx.fillText(d.code, W - 44, 46);

    // 結局圖（cover 裁切；載不到圖就用結局卡 canvas 保底）
    const ix = 44, iy = 82, iw = W - 88, ih = 344;
    ctx.save();
    ctx.beginPath(); ctx.roundRect(ix, iy, iw, ih, 16); ctx.clip();
    const img = await loadEndingImage(d.imgId);
    if (img) {
      const scale = Math.max(iw / img.width, ih / img.height);
      ctx.drawImage(img, ix + (iw - img.width * scale) / 2, iy + (ih - img.height * scale) / 2,
        img.width * scale, img.height * scale);
    } else {
      ctx.drawImage(UI.endingCanvas, ix, iy, iw, ih);
    }
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,209,102,0.85)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(ix, iy, iw, ih, 16); ctx.stroke();

    // 結局標題
    ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff'; ctx.font = font(900, 52);
    ctx.fillText(d.title, W / 2, iy + ih + 48, W - 120);

    // 成績排：對手／樹皮／連勝／圖鑑
    const stats = [
      [d.enemyName, T('statOpponent')],
      [`${d.hp} / ${d.maxHp}${d.perfect ? ' ✨' : ''}`, T('statHp')],
      [T('streakShort', d.wins, d.perfects), T('statStreak')],
      [`${d.gallery} / ${d.galleryTotal}`, T('recEndings')],
    ];
    const bw = (W - 88 - 3 * 18) / 4, by = iy + ih + 92, bh = 78;
    stats.forEach(([val, lbl], i) => {
      const x = 44 + i * (bw + 18);
      ctx.fillStyle = 'rgba(255,255,255,0.07)';
      ctx.beginPath(); ctx.roundRect(x, by, bw, bh, 14); ctx.fill();
      ctx.fillStyle = '#ffd166'; ctx.font = font(900, 31);
      ctx.fillText(String(val), x + bw / 2, by + 28, bw - 16);
      ctx.fillStyle = '#cbd5e1'; ctx.font = font(700, 21);
      ctx.fillText(lbl, x + bw / 2, by + 58, bw - 16);
    });

    // 頁尾：挑釁句＋連結
    ctx.fillStyle = '#e2e8f0'; ctx.font = font(800, 27);
    ctx.fillText(`${T('shareCardChallenge')}  ${GAME_URL.replace('https://', '')}`, W / 2, H - 34, W - 100);
    return canvas;
  }

  async function buildShareCardFile() {
    const canvas = await buildShareCardCanvas();
    const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
    const d = shareData();
    return new File([blob], `ushi-ending-${d.code}.png`, { type: 'image/png' });
  }

  async function downloadShareCard(feedbackKey = 'shareDownloaded') {
    if (feedbackKey) shareFeedback(T(feedbackKey));
    const file = await buildShareCardFile();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(file);
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    return file;
  }

  document.querySelectorAll('.share-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const kind = btn.dataset.share;
      const urls = shareUrls();
      if (kind === 'facebook' || kind === 'threads' || kind === 'x') {
        // 桌面網頁 intent 無法附圖：文案帶成績＋連結預覽，提示可下載結局卡手動附圖
        window.open(urls[kind], '_blank', 'noopener,width=680,height=640');
        shareFeedback(T('shareAttachHint'));
      } else if (kind === 'instagram') {
        // IG 優先帶結局卡圖走系統分享；不支援檔案分享就下載圖＋複製文案
        let shared = false;
        if (navigator.share) {
          try {
            const file = await buildShareCardFile();
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
              await navigator.share({ title: T('gameTitle'), text: `${urls.text}\n${GAME_URL}`, files: [file] });
              shared = true;
            }
          } catch (e) { if (e && e.name === 'AbortError') shared = true; }
          if (!shared) {
            try {
              await navigator.share({ title: T('gameTitle'), text: urls.text, url: GAME_URL });
              shared = true;
            } catch (e) { if (e && e.name === 'AbortError') shared = true; }
          }
        }
        if (!shared) {
          await downloadShareCard(null);
          copyShareText('shareIgCopied');
        }
      } else if (kind === 'download') {
        await downloadShareCard();
      } else if (kind === 'copy') {
        copyShareText('shareCopied');
      }
    });
  });

  UI.btnStart.addEventListener('click', startRunIntro);
  UI.btnRestart.addEventListener('click', startRunIntro);
  UI.btnIntroGo.addEventListener('click', beginPhase1FromIntro);

  // 支援 ?previewEnding=<id> 直接預覽任一張結局圖卡（不寫入存檔）
  const previewParam = new URLSearchParams(window.location.search).get('previewEnding');
  if (previewParam && window.UshiEndings) {
    const found = window.UshiEndings.getAllEndingsList().find((e) => e.id === previewParam);
    if (found) {
      UI.titleScreen.classList.add('hidden');
      UI.endScreen.classList.remove('hidden');
      UI.endBadge.textContent = found.badge || found.enemyName;
      UI.endTitle.textContent = found.title;
      UI.endDesc.textContent = found.desc;
      window.UshiEndings.drawEndingCard(UI.endingCanvas, found);
      lastEndingTitle = found.title;
      lastShare = {
        code: found.code, title: found.title, badge: found.badge,
        imgId: found.imgId || found.id, ending: found,
        enemyName: found.enemyName, hp: 5, maxHp: 5,
        won: found.code.startsWith('END'), perfect: false,
        wins: winStreak.wins, perfects: winStreak.perfects,
        gallery: window.UshiEndings.getUnlockedSet().size,
        galleryTotal: window.UshiEndings.getAllEndingsList().length,
      };
      UI.endStats.innerHTML = `
        <div class="stat-card"><div class="stat-val">${found.code}</div><div class="stat-lbl">${T('statCode')}</div></div>
        <div class="stat-card"><div class="stat-val">${found.enemyName}</div><div class="stat-lbl">${T('statEnemy')}</div></div>
        <div class="stat-card"><div class="stat-val">${T('statPreview')}</div><div class="stat-lbl">${T('statPreviewSub')}</div></div>
      `;
    }
  }

  if (new URLSearchParams(window.location.search).get('debug') === '1') {
    window.__ushiDebug = {
      getState: () => state,
      getEnemy: () => currentEnemy,
      startRunIntro, beginPhase1FromIntro, endGame, takeDamage,
      forcePhase2: () => { beginPhase1FromIntro(); state.dodges = PHASE1_TARGET_DODGES; startTransitionToPhase2(); },
      signature: () => { if (boss) triggerSignatureAttack(); },
      projectiles: () => projectiles.map((p) => p.kind),
      hazards: () => hazards.map((h) => h.kind),
      clones: () => clones.length,
      minions: () => minions.length,
      bossAction: () => (boss ? boss.action : null),
      pickAttack: () => { if (boss) pickNextBossAttack(); return boss ? boss.action : null; },
      secondary: () => { if (!boss) return null; const k = SECONDARY_ATTACK[currentEnemy.id]; if (k === 'clone') triggerCloneAttack(); else if (k === 'spiral') triggerSpiralAttack(); else if (k === 'bomb') triggerBombAttack(); else triggerMinionAttack(); return k; },
      setHp: (v) => { state.hp = v; state.invuln = 0; },
      shareUrls, buildShareCardCanvas, downloadShareCard, togglePause, isPaused: () => paused,
    };
  }

  let lastTime = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = paused ? 0 : Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (state.invuln > 0) state.invuln -= dt;
    if (state.cameraShake > 0) state.cameraShake = Math.max(0, state.cameraShake - dt * 2.2);
    fireflies.rotation.y += dt * 0.04;

    if (state.mode === 'title' || state.mode === 'intro') {
      treeGroup.visible = true;
      const t = now * 0.0003;
      camera.position.set(Math.sin(t) * 26, 14, Math.cos(t) * 26);
      camera.lookAt(0, 2, -2);
    } else if (state.mode === 'phase1') {
      updatePhase1(dt);
      updateHUD();
    } else if (state.mode === 'transition') {
      updateTransition(dt);
    } else if (state.mode === 'phase2') {
      updatePhase2(dt);
      updateHUD();
      // 無敵時間神木閃爍提示
      treeGroup.visible = state.invuln <= 0 || Math.floor(now / 90) % 2 === 0;
    }

    renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);
})();
