const chapters = [
  {
    id: 'snowfall', label: '初雪', kicker: '01  /  FIRST SNOW', title: '把第一片雪，\n送给你。',
    text: '秀秀，想把今年的第一份温柔送给你。\n愿你走过的每一程，都有人惦记、有人陪。',
    action: '接住雪花', reveal: '如果可以，这个冬天我还想成为那个给你暖手的人。',
    art: '<div class="snow-crystal">❄</div>', caption: 'THE FIRST SNOW IS YOURS'
  },
  {
    id: 'tree', label: '星灯', kicker: '02  /  CHRISTMAS WISHES', title: '三盏灯，\n三个关于你的心愿。',
    text: '树上的星星很多，可我第一眼想到的还是你。\n点亮三颗挂在树上的心愿球，看看我偷偷许了什么。',
    action: '点亮一颗心愿球', caption: 'THREE LITTLE WISHES'
  },
  {
    id: 'cocoa', label: '小屋', kicker: '03  /  A WARM LITTLE PLACE', title: '给你留一个\n暖和的位置。',
    text: '在最冷的季节里，想给你留一杯热可可，\n还想留一点安静的时间，听你慢慢说话。',
    action: '收下热可可', reveal: '你出现的时候，好像连冬天都学会了温柔。',
    art: '<div class="cup"><span class="steam one"></span><span class="steam two"></span><span class="steam three"></span><span class="cup-heart">♡</span></div>', caption: 'A PLACE BESIDE ME'
  },
  {
    id: 'gift', label: '礼物', kicker: '04  /  A SPECIAL GIFT', title: '圣诞老人，\n有个秘密。',
    text: '我替圣诞老人藏了一份小礼物。\n里面只有一句，我很想认真告诉你的话。',
    action: '拆开礼物', reveal: '愿你岁岁平安，日日欢喜。\n也愿往后漫长的岁月里，我有幸陪你走过春夏秋冬。',
    art: '<div class="gift"><span class="gift-heart">♡</span><div class="gift-lid"></div><div class="gift-bow">∞</div></div>', caption: 'SEALED WITH LOVE'
  },
  {
    id: 'star', label: '许愿', kicker: '05  /  UNDER THE SAME STARS', title: '明年的圣诞，\n也想祝福你。',
    text: '听说平安夜把愿望交给星星，就能被记住很久。\n这一次，想请你帮我把这颗星送上夜空。',
    action: '把愿望送上夜空', reveal: '希望下一个圣诞节，我还能对你说圣诞快乐。\n最好，是当面说。',
    art: '<div class="star">✦</div>', caption: 'MEET ME UNDER THE STARS'
  }
];

const wishes = [
  '愿秀秀总有笑得很开心的理由。',
  '愿你的烦恼少一点，幸运多一点。',
  '愿我有机会陪你度过更多普通而温柔的日子。'
];
const whispers = [
  '秀秀，我发现自己有点偏心。好看的雪、好听的话、还有今天的所有好运气，我总想多留一点给你。',
  '如果我突然问你冷不冷，你别嫌我啰嗦。其实我只是想找个理由，多关心你一点。',
  '要是圣诞老人只能满足我一个愿望，我希望秀秀今年快乐，明年也快乐。然后，我能离你近一点。',
  '我不太会说特别漂亮的话。可是喜欢你这件事，每次想起来，心里都软软的。',
  '偷偷告诉你，这封信藏得最不好的，可能就是我对你的喜欢。'
];
const $ = id => document.getElementById(id);
const completed = new Set();
const litWishes = new Set();
const sceneSections = [$('cover'), $('journey'), $('letter')];
let current = 0;
let whisperIndex = 0;

function showSection(active, sceneName) {
  sceneSections.forEach(section => { section.hidden = section !== active; });
  $('world').dataset.scene = sceneName;
  window.scrollTo(0, 0);
}

function renderNavigation() {
  $('chapter-nav').replaceChildren();
  chapters.forEach((chapter, index) => {
    const button = document.createElement('button');
    button.className = 'chapter-dot';
    button.innerHTML = `<b>${String(index + 1).padStart(2, '0')}</b><span>${chapter.label}</span>`;
    button.disabled = index !== 0 && !completed.has(index - 1);
    if (completed.has(index)) button.classList.add('completed');
    if (index === current) button.setAttribute('aria-current', 'step');
    button.addEventListener('click', () => renderChapter(index));
    $('chapter-nav').append(button);
  });
}

function renderChapter(index) {
  current = index;
  const chapter = chapters[index];
  showSection($('journey'), chapter.id);
  $('chapter-kicker').textContent = chapter.kicker;
  $('chapter-title').textContent = chapter.title;
  $('chapter-text').textContent = chapter.text;
  $('interact').textContent = chapter.action;
  $('next').innerHTML = index === chapters.length - 1 ? '拆开最后一封信 <span aria-hidden="true">♡</span>' : '去下一站 <span aria-hidden="true">→</span>';
  $('progress').textContent = `第 ${index + 1} / ${chapters.length} 站`;
  $('previous').textContent = index === 0 ? '← 回到来信' : '← 上一站';
  $('chapter-art').classList.remove('revealed');
  const tree = `<div class="tree"><span class="tree-log"></span><span class="tree-branch one"></span><span class="tree-branch two"></span><span class="tree-branch three"></span><span class="tree-star">✦</span><span class="tree-garland"></span><span class="tree-garland lower"></span>${['乐','暖','伴'].map((label, i) => `<button class="wish" aria-label="点亮${label}心愿" aria-pressed="${litWishes.has(i)}" data-wish="${i}">${label}</button>`).join('')}</div>`;
  $('chapter-art').innerHTML = `<div class="art-frame"><div class="art-starlight" aria-hidden="true"><span>✧</span><span>✦</span><span>✧</span><span>✦</span></div>${chapter.id === 'tree' ? tree : chapter.art}<span class="art-label">${chapter.caption}</span></div>`;
  $('reveal').hidden = true;
  $('interact').hidden = false;
  $('next').hidden = true;
  if (chapter.id === 'tree') {
    $('chapter-art').querySelectorAll('.wish').forEach(button => {
      button.addEventListener('click', () => lightWish(Number(button.dataset.wish), button));
    });
    updateWishes();
  } else if (completed.has(index)) {
    revealChapter(false);
  }
  renderNavigation();
  $('chapter-title').focus({ preventScroll: true });
}

function revealChapter(animate = true) {
  completed.add(current);
  $('reveal').textContent = chapters[current].reveal;
  $('reveal').hidden = false;
  $('interact').hidden = true;
  $('next').hidden = false;
  $('chapter-art').classList.add('revealed');
  renderNavigation();
  if (animate) {
    burstAround($('chapter-art'), current === 3 ? 'heart' : 'star');
    $('next').focus({ preventScroll: true });
  }
}

function updateWishes() {
  const list = document.createElement('ul');
  list.className = 'wish-summary';
  litWishes.forEach(index => {
    const item = document.createElement('li');
    item.textContent = `✧  ${wishes[index]}`;
    list.append(item);
  });
  $('reveal').replaceChildren(list);
  $('reveal').hidden = litWishes.size === 0;
  const allLit = litWishes.size === wishes.length;
  $('interact').hidden = allLit;
  $('next').hidden = !allLit;
  if (allLit) {
    completed.add(current);
    renderNavigation();
  }
}

function lightWish(index, button) {
  if (litWishes.has(index)) {
    burstAround(button, 'star', 7);
    return;
  }
  litWishes.add(index);
  button.setAttribute('aria-pressed', 'true');
  burstAround(button, 'star', 10);
  updateWishes();
  if (litWishes.size === wishes.length) $('next').focus({ preventScroll: true });
}

function showCover() {
  showSection($('cover'), 'cover');
  $('start').focus({ preventScroll: true });
}

function showLetter() {
  showSection($('letter'), 'letter');
  $('letter-title').focus({ preventScroll: true });
  burst(window.innerWidth / 2, window.innerHeight / 3, 'heart', 18);
}

$('start').addEventListener('click', () => renderChapter(0));
$('home').addEventListener('click', event => { event.preventDefault(); showCover(); });
$('restart').addEventListener('click', showCover);
$('previous').addEventListener('click', () => current === 0 ? showCover() : renderChapter(current - 1));
$('interact').addEventListener('click', () => {
  if (chapters[current].id !== 'tree') {
    revealChapter();
    return;
  }
  const index = wishes.findIndex((_, i) => !litWishes.has(i));
  if (index >= 0) lightWish(index, $('chapter-art').querySelector(`[data-wish="${index}"]`));
});
$('next').addEventListener('click', () => current === chapters.length - 1 ? showLetter() : renderChapter(current + 1));
$('read-again').addEventListener('click', () => {
  completed.clear();
  litWishes.clear();
  $('hug-note').hidden = true;
  showCover();
});
$('hug').addEventListener('click', () => {
  $('hug-note').hidden = false;
  burstAround($('hug'), 'heart', 20);
});

function showWhisper() {
  $('secret-text').textContent = whispers[whisperIndex];
  $('secret-count').textContent = `${whisperIndex + 1}/${whispers.length}`;
}
$('whisper').addEventListener('click', () => { showWhisper(); $('secret').showModal(); });
$('close-secret').addEventListener('click', () => $('secret').close());
$('more-secret').addEventListener('click', () => { whisperIndex = (whisperIndex + 1) % whispers.length; showWhisper(); });
$('secret').addEventListener('click', event => { if (event.target === $('secret')) $('secret').close(); });

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function burst(x, y, kind = 'star', count = 12) {
  if (reducedMotion.matches) return;
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('span');
    particle.className = 'spark';
    particle.textContent = kind === 'heart' ? (i % 2 ? '♡' : '♥') : (i % 2 ? '✧' : '✦');
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    const angle = (i / count) * Math.PI * 2;
    const radius = 30 + Math.random() * 105;
    particle.style.setProperty('--dx', `${Math.cos(angle) * radius}px`);
    particle.style.setProperty('--dy', `${Math.sin(angle) * radius}px`);
    particle.style.fontSize = `${10 + Math.random() * 17}px`;
    $('spark-layer').append(particle);
    particle.addEventListener('animationend', () => particle.remove(), { once: true });
  }
}
function burstAround(element, kind, count) {
  const rect = element.getBoundingClientRect();
  burst(rect.left + rect.width / 2, rect.top + rect.height / 2, kind, count);
}
$('world').addEventListener('pointerdown', event => {
  if (event.target.closest('button, a, dialog, article')) return;
  if (event.target.closest('.cover') && !event.target.closest('.cover-copy')) burst(event.clientX, event.clientY, 'star', 9);
});

const canvas = $('snow');
const ctx = canvas.getContext('2d');
let width = 0, height = 0, flakes = [];
function resizeSnow() {
  width = window.innerWidth;
  height = window.innerHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  flakes = Array.from({ length: Math.min(115, Math.round(width * height / 7500)) }, () => ({
    x: Math.random() * width, y: Math.random() * height,
    radius: .55 + Math.random() * 2, speed: .22 + Math.random() * .7,
    opacity: .2 + Math.random() * .5, drift: Math.random() * 6.28
  }));
}
function drawSnow() {
  ctx.clearRect(0, 0, width, height);
  for (const flake of flakes) {
    ctx.fillStyle = `rgba(255, 245, 220, ${flake.opacity})`;
    ctx.beginPath();
    ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
    ctx.fill();
    if (!reducedMotion.matches) {
      flake.y += flake.speed;
      flake.drift += .007;
      flake.x += Math.sin(flake.drift) * .28;
      if (flake.y > height + 4) { flake.y = -4; flake.x = Math.random() * width; }
    }
  }
  requestAnimationFrame(drawSnow);
}
resizeSnow();
window.addEventListener('resize', resizeSnow);
drawSnow();
