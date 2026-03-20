// ============================================================
// PAGE NAVIGATION
// ============================================================
function switchPage(fromId, toId) {
    const fromPage = document.getElementById(fromId);
    const toPage = document.getElementById(toId);
    if (!fromPage || !toPage) return;
    fromPage.classList.add('fade-out');
    setTimeout(() => {
        fromPage.classList.remove('active-page', 'fade-out');
        fromPage.style.display = 'none';
        toPage.style.display = 'flex';
        toPage.classList.add('active-page', 'fade-in');
        // Scroll to top of new page
        toPage.scrollTop = 0;
        const scrollContent = toPage.querySelector('.page-scroll-content');
        if (scrollContent) scrollContent.scrollTop = 0;
        if (toId === 'page-2') initGalleryAnimations();
        if (toId === 'page-3') initLetterPage();
        if (toId === 'page-4') initPuzzle();
        if (toId === 'page-5') initSparkleBg();
        if (toId === 'page-6') initFarewellPage();
        setTimeout(() => toPage.classList.remove('fade-in'), 350);
    }, 350);
}

// ============================================================
// PAGE 1: CONFETTI + BALLOONS
// ============================================================
function initConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    resize(); window.addEventListener('resize', resize);
    const colors = ['#22d3ee','#10b981','#3b82f6','#fbbf24','#06b6d4','#0ea5e9','#34d399','#60a5fa','#a78bfa','#fb923c','#2dd4bf','#818cf8'];
    const particles = [];
    for (let i = 0; i < 70; i++) {
        particles.push({ x: Math.random()*canvas.width, y: Math.random()*canvas.height-canvas.height, w: Math.random()*8+4, h: Math.random()*6+3, color: colors[Math.floor(Math.random()*colors.length)], speedY: Math.random()*2+1, speedX: Math.random()*2-1, rotation: Math.random()*360, rotSpeed: Math.random()*6-3, wobble: Math.random()*Math.PI*2, wobbleSpeed: Math.random()*0.05+0.02 });
    }
    function draw() {
        ctx.clearRect(0,0,canvas.width,canvas.height);
        particles.forEach(p => {
            p.y += p.speedY; p.wobble += p.wobbleSpeed;
            p.x += p.speedX + Math.sin(p.wobble)*0.5;
            p.rotation += p.rotSpeed;
            if (p.y > canvas.height+20) { p.y = -20; p.x = Math.random()*canvas.width; }
            ctx.save(); ctx.translate(p.x,p.y); ctx.rotate((p.rotation*Math.PI)/180);
            ctx.fillStyle = p.color; ctx.globalAlpha = 0.85;
            ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h); ctx.restore();
        });
        requestAnimationFrame(draw);
    }
    draw();
}

function createBalloons() {
    const container = document.getElementById('balloons-container');
    if (!container) return;
    const colors = [
        'linear-gradient(135deg,#22d3ee,#06b6d4)','linear-gradient(135deg,#10b981,#059669)',
        'linear-gradient(135deg,#3b82f6,#2563eb)','linear-gradient(135deg,#fbbf24,#f59e0b)',
        'linear-gradient(135deg,#60a5fa,#3b82f6)','linear-gradient(135deg,#34d399,#10b981)',
        'linear-gradient(135deg,#a78bfa,#7c3aed)','linear-gradient(135deg,#2dd4bf,#14b8a6)',
        'linear-gradient(135deg,#fb923c,#ea580c)',
    ];
    function spawn() {
        const b = document.createElement('div'); b.classList.add('balloon');
        const c = colors[Math.floor(Math.random()*colors.length)];
        const s = Math.random()*20+35;
        b.style.background=c; b.style.width=s+'px'; b.style.height=(s*1.2)+'px';
        b.style.left=Math.random()*90+5+'%';
        b.style.animationDuration=(Math.random()*8+10)+'s';
        b.style.animationDelay=(Math.random()*2)+'s';
        const shine=document.createElement('div'); shine.classList.add('balloon-shine');
        b.appendChild(shine); container.appendChild(b);
        const dur=parseFloat(b.style.animationDuration)*1000+parseFloat(b.style.animationDelay)*1000+500;
        setTimeout(()=>b.remove(),dur);
    }
    for(let i=0;i<10;i++) setTimeout(()=>spawn(),i*400);
    setInterval(spawn,1800);
}

// ============================================================
// PAGE 2: GALLERY
// ============================================================
function initGalleryAnimations() {}

// ============================================================
// PAGE 3: LETTER / ENVELOPE
// ============================================================
let letterPageInitialized = false;
function initLetterPage() {
    if (letterPageInitialized) return;
    letterPageInitialized = true;
    initLetterStars();
    const envelope = document.getElementById('envelope');
    const envelopeContainer = document.getElementById('envelope-container');
    const letterContainer = document.getElementById('letter-container');
    envelopeContainer.addEventListener('click', () => {
        if (envelope.classList.contains('opened')) return;
        envelope.classList.add('opened');
        setTimeout(() => {
            envelopeContainer.style.transition = 'all 0.8s cubic-bezier(0.34,1.56,0.64,1)';
            envelopeContainer.style.transform = 'translateY(-30px) scale(0.6)';
            envelopeContainer.style.opacity = '0';
            setTimeout(() => {
                envelopeContainer.style.display = 'none';
                letterContainer.style.display = 'flex';
                letterContainer.style.flexDirection = 'column';
                letterContainer.style.alignItems = 'center';
            }, 600);
        }, 800);
    });
}

function initLetterStars() {
    const canvas = document.getElementById('stars-letter-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    const stars = [];
    for (let i=0;i<80;i++) {
        stars.push({ x:Math.random()*canvas.width, y:Math.random()*canvas.height, size:Math.random()*2+0.5, alpha:Math.random(), alphaSpeed:Math.random()*0.015+0.003, alphaDir:1, color:['#22d3ee','#10b981','#3b82f6','#fff'][Math.floor(Math.random()*4)] });
    }
    function draw() {
        ctx.clearRect(0,0,canvas.width,canvas.height);
        stars.forEach(s => {
            s.alpha+=s.alphaSpeed*s.alphaDir;
            if(s.alpha>=1){s.alpha=1;s.alphaDir=-1}
            if(s.alpha<=0.1){s.alpha=0.1;s.alphaDir=1}
            ctx.beginPath(); ctx.arc(s.x,s.y,s.size,0,Math.PI*2);
            ctx.fillStyle=s.color; ctx.globalAlpha=s.alpha*0.7; ctx.fill();
            if(s.size>1.2){ctx.beginPath();ctx.arc(s.x,s.y,s.size*3,0,Math.PI*2);const g=ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,s.size*3);g.addColorStop(0,`rgba(34,211,238,${s.alpha*0.2})`);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.globalAlpha=1;ctx.fill()}
        });
        ctx.globalAlpha=1;
        requestAnimationFrame(draw);
    }
    draw();
}

// ============================================================
// PAGE 4: PUZZLE
// ============================================================
let puzzleInitialized=false; let moveCount=0; const GRID=3; let tiles=[]; let emptyIndex=GRID*GRID-1;

function initPuzzle() {
    if(puzzleInitialized) return; puzzleInitialized=true;
    const board=document.getElementById('puzzle-board'); if(!board) return;
    tiles=[]; for(let i=0;i<GRID*GRID;i++) tiles.push(i);
    do{shuffleArray(tiles)}while(!isSolvable(tiles)||isSolved(tiles));
    emptyIndex=tiles.indexOf(GRID*GRID-1); moveCount=0; updateMoveCount();
    requestAnimationFrame(()=>{const boardSize=board.offsetWidth||270;renderBoard(board,boardSize)});
    window.addEventListener('resize',()=>{const boardSize=board.offsetWidth||270;renderBoard(board,boardSize)});
    const hintBtn=document.getElementById('hint-btn');
    if(hintBtn) hintBtn.addEventListener('click',handleHint);
}
function shuffleArray(arr){for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}}
function isSolvable(arr){let inv=0;const flat=arr.filter(v=>v!==GRID*GRID-1);for(let i=0;i<flat.length;i++)for(let j=i+1;j<flat.length;j++)if(flat[i]>flat[j])inv++;if(GRID%2===1)return inv%2===0;const eRow=Math.floor(arr.indexOf(GRID*GRID-1)/GRID);return(inv+eRow)%2===1}
function isSolved(arr){for(let i=0;i<arr.length;i++)if(arr[i]!==i)return false;return true}
function renderBoard(board,boardSize){
    board.innerHTML=''; const tileSize=(boardSize-(GRID+1)*4)/GRID;
    tiles.forEach((val,idx)=>{
        const tile=document.createElement('div'); tile.classList.add('puzzle-tile');
        if(val===GRID*GRID-1){tile.classList.add('empty')}
        else{const row=Math.floor(val/GRID);const col=val%GRID;tile.style.backgroundImage='url(thanoj-puzzle.jpeg)';tile.style.backgroundPosition=`-${col*tileSize}px -${row*tileSize}px`;tile.style.backgroundSize=`${boardSize-8}px ${boardSize-8}px`}
        tile.addEventListener('click',()=>handleTileClick(idx,board,boardSize));board.appendChild(tile);
    });
}
function handleTileClick(idx,board,boardSize){
    const row=Math.floor(idx/GRID),col=idx%GRID;const eRow=Math.floor(emptyIndex/GRID),eCol=emptyIndex%GRID;
    if((Math.abs(row-eRow)+Math.abs(col-eCol))!==1)return;
    [tiles[idx],tiles[emptyIndex]]=[tiles[emptyIndex],tiles[idx]];emptyIndex=idx;moveCount++;updateMoveCount();
    renderBoard(board,boardSize);if(isSolved(tiles))setTimeout(()=>onPuzzleSolved(),400);
}
function updateMoveCount(){const el=document.getElementById('move-count');if(el)el.textContent=moveCount}

let cachedSolution=null,cachedStateKey=null;
function getStateKey(){return tiles.join(',')}
function solvePuzzleBFS(){
    const target=[];for(let i=0;i<GRID*GRID;i++)target.push(i);const targetStr=target.join(',');
    const startStr=tiles.join(',');if(startStr===targetStr)return[];
    const queue=[{tiles:[...tiles],empty:emptyIndex,moves:[]}];const visited=new Set();visited.add(startStr);
    while(queue.length>0){
        const cur=queue.shift();const row=Math.floor(cur.empty/GRID);const col=cur.empty%GRID;
        const nb=[];if(row>0)nb.push(cur.empty-GRID);if(row<GRID-1)nb.push(cur.empty+GRID);if(col>0)nb.push(cur.empty-1);if(col<GRID-1)nb.push(cur.empty+1);
        for(const n of nb){const nt=[...cur.tiles];[nt[cur.empty],nt[n]]=[nt[n],nt[cur.empty]];const key=nt.join(',');if(key===targetStr)return[...cur.moves,n];if(!visited.has(key)){visited.add(key);queue.push({tiles:nt,empty:n,moves:[...cur.moves,n]})}}
    }
    return[];
}
function handleHint(){
    if(isSolved(tiles))return;const board=document.getElementById('puzzle-board');if(!board)return;
    const boardSize=board.offsetWidth||270;const currentKey=getStateKey();
    if(!cachedSolution||cachedSolution.length===0||cachedStateKey!==currentKey){
        const hintBtn=document.getElementById('hint-btn');if(hintBtn){hintBtn.disabled=true;hintBtn.textContent='⏳ Solving...'}
        setTimeout(()=>{cachedSolution=solvePuzzleBFS();cachedStateKey=currentKey;if(hintBtn){hintBtn.disabled=false;hintBtn.textContent='💡 Hint'}executeHintMove(board,boardSize)},50);
    }else{executeHintMove(board,boardSize)}
}
function executeHintMove(board,boardSize){
    if(!cachedSolution||cachedSolution.length===0)return;
    const nextMove=cachedSolution.shift();cachedStateKey=null;
    [tiles[nextMove],tiles[emptyIndex]]=[tiles[emptyIndex],tiles[nextMove]];emptyIndex=nextMove;moveCount++;updateMoveCount();
    renderBoard(board,boardSize);cachedStateKey=getStateKey();if(isSolved(tiles))setTimeout(()=>onPuzzleSolved(),400);
}
function onPuzzleSolved(){
    const ps=document.getElementById('puzzle-section'),cs=document.getElementById('celebration-section');if(!ps||!cs)return;
    ps.style.transition='all 0.6s ease';ps.style.opacity='0';ps.style.transform='scale(0.9)';
    setTimeout(()=>{ps.style.display='none';cs.style.display='block';initFireworks();initCelebrationBalloons()},600);
}

// ===== FIREWORKS =====
function initFireworks(){
    const canvas=document.getElementById('fireworks-canvas');if(!canvas)return;const ctx=canvas.getContext('2d');
    canvas.width=window.innerWidth;canvas.height=window.innerHeight;
    const palette=['#22d3ee','#10b981','#3b82f6','#fbbf24','#06b6d4','#0ea5e9','#00bfff','#34d399','#60a5fa','#a78bfa','#2dd4bf','#fb923c','#fff','#e0f2fe'];
    const rockets=[],particles=[];let frameCount=0;
    function randColor(){return palette[Math.floor(Math.random()*palette.length)]}
    function Rocket(){this.x=canvas.width*0.1+Math.random()*canvas.width*0.8;this.y=canvas.height;this.targetY=Math.random()*canvas.height*0.42+60;this.speed=Math.random()*5+7;this.color=randColor();this.trail=[];this.size=Math.random()*2+2.5}
    function Particle(x,y,color,type){this.x=x;this.y=y;this.type=type||'circle';this.color=color;const angle=Math.random()*Math.PI*2;const spd=this.type==='ring'?Math.random()*2+4:Math.random()*9+2;this.vx=Math.cos(angle)*spd;this.vy=Math.sin(angle)*spd-Math.random()*2;this.alpha=1;this.decay=Math.random()*0.018+0.012;this.size=this.type==='ring'?Math.random()*4+4:Math.random()*6+2;this.gravity=this.type==='ring'?0.02:0.09}
    function drawStar(x,y,r,color,alpha){ctx.globalAlpha=alpha;ctx.fillStyle=color;ctx.beginPath();for(let i=0;i<5;i++){const oa=(i*4*Math.PI)/5-Math.PI/2;const ia=oa+Math.PI/5;if(i===0)ctx.moveTo(x+r*Math.cos(oa),y+r*Math.sin(oa));else ctx.lineTo(x+r*Math.cos(oa),y+r*Math.sin(oa));ctx.lineTo(x+r*0.42*Math.cos(ia),y+r*0.42*Math.sin(ia))}ctx.closePath();ctx.fill()}
    function spawnExplosion(x,y,baseColor){if(particles.length>200)return;const burst=[baseColor,randColor(),randColor()];const total=60+Math.floor(Math.random()*25);for(let j=0;j<total;j++){const c=burst[j%burst.length];const t=j<8?'star':j<15?'ring':'circle';particles.push(new Particle(x,y,c,t))}}
    function update(){
        frameCount++;ctx.fillStyle='rgba(0,0,0,0.13)';ctx.fillRect(0,0,canvas.width,canvas.height);
        if(frameCount%20===0){const n=1+Math.floor(Math.random()*2);for(let b=0;b<n;b++)rockets.push(new Rocket())}
        for(let i=rockets.length-1;i>=0;i--){const f=rockets[i];f.trail.push({x:f.x,y:f.y});if(f.trail.length>10)f.trail.shift();f.y-=f.speed;f.trail.forEach((t,idx)=>{const ratio=idx/f.trail.length;ctx.beginPath();ctx.arc(t.x,t.y,f.size*ratio,0,Math.PI*2);ctx.fillStyle=f.color;ctx.globalAlpha=ratio*0.75;ctx.fill()});ctx.globalAlpha=1;if(f.y<=f.targetY){spawnExplosion(f.x,f.y,f.color);rockets.splice(i,1)}}
        for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.x+=p.vx;p.y+=p.vy;p.vy+=p.gravity;p.vx*=0.98;p.alpha-=p.decay;if(p.alpha<=0){particles.splice(i,1);continue}const a=Math.max(0,p.alpha);if(p.type==='star'){drawStar(p.x,p.y,p.size,p.color,a)}else if(p.type==='ring'){ctx.globalAlpha=a*0.7;ctx.strokeStyle=p.color;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(p.x,p.y,p.size*(1.5+(1-a)*3),0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1}else{ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle=p.color;ctx.globalAlpha=a;ctx.fill()}}
        ctx.globalAlpha=1;requestAnimationFrame(update);
    }
    for(let k=0;k<3;k++)setTimeout(()=>rockets.push(new Rocket()),k*200);update();
}
function initCelebrationBalloons(){
    const page=document.getElementById('page-4');if(!page)return;
    const colors=['linear-gradient(135deg,#22d3ee,#06b6d4)','linear-gradient(135deg,#10b981,#059669)','linear-gradient(135deg,#fbbf24,#f59e0b)','linear-gradient(135deg,#3b82f6,#2563eb)','linear-gradient(135deg,#60a5fa,#3b82f6)','linear-gradient(135deg,#2dd4bf,#14b8a6)'];
    let container=page.querySelector('.balloons-container');
    if(!container){container=document.createElement('div');container.classList.add('balloons-container');container.style.zIndex='3';page.appendChild(container)}
    function spawn(){const b=document.createElement('div');b.classList.add('balloon');const c=colors[Math.floor(Math.random()*colors.length)];const s=Math.random()*20+35;b.style.background=c;b.style.width=s+'px';b.style.height=(s*1.2)+'px';b.style.left=Math.random()*90+5+'%';b.style.animationDuration=(Math.random()*8+10)+'s';b.style.animationDelay=(Math.random()*1)+'s';const shine=document.createElement('div');shine.classList.add('balloon-shine');b.appendChild(shine);container.appendChild(b);const dur=parseFloat(b.style.animationDuration)*1000+parseFloat(b.style.animationDelay)*1000+500;setTimeout(()=>b.remove(),dur)}
    for(let i=0;i<8;i++)setTimeout(()=>spawn(),i*300);setInterval(spawn,2000);
}

// ============================================================
// PAGE 5: SPARKLE BACKGROUND
// ============================================================
function initSparkleBg(){
    const canvas=document.getElementById('sparkle-canvas');if(!canvas)return;const ctx=canvas.getContext('2d');
    canvas.width=window.innerWidth;canvas.height=window.innerHeight;
    const sparkles=[];
    for(let i=0;i<60;i++){sparkles.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,size:Math.random()*3+1,alpha:Math.random(),alphaSpeed:Math.random()*0.02+0.005,alphaDir:1})}
    function draw(){
        ctx.clearRect(0,0,canvas.width,canvas.height);
        sparkles.forEach(s=>{s.alpha+=s.alphaSpeed*s.alphaDir;if(s.alpha>=1){s.alpha=1;s.alphaDir=-1}if(s.alpha<=0.1){s.alpha=0.1;s.alphaDir=1}ctx.beginPath();ctx.arc(s.x,s.y,s.size,0,Math.PI*2);ctx.fillStyle=`rgba(34,211,238,${s.alpha*0.6})`;ctx.fill();if(s.size>2){ctx.beginPath();ctx.arc(s.x,s.y,s.size*3,0,Math.PI*2);const g=ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,s.size*3);g.addColorStop(0,`rgba(34,211,238,${s.alpha*0.2})`);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fill()}});
        requestAnimationFrame(draw);
    }
    draw();
}

// ============================================================
// PAGE 6: FAREWELL
// ============================================================
function initFarewellPage(){initStars();createFloatingElements()}
function initStars(){
    const canvas=document.getElementById('stars-canvas');if(!canvas)return;const ctx=canvas.getContext('2d');
    canvas.width=window.innerWidth;canvas.height=window.innerHeight;
    const stars=[];for(let i=0;i<180;i++){stars.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,radius:Math.random()*1.8+0.3,alpha:Math.random(),alphaSpeed:Math.random()*0.008+0.002,alphaDir:1})}
    function draw(){
        ctx.clearRect(0,0,canvas.width,canvas.height);
        stars.forEach(s=>{s.alpha+=s.alphaSpeed*s.alphaDir;if(s.alpha>=1){s.alpha=1;s.alphaDir=-1}if(s.alpha<=0.1){s.alpha=0.1;s.alphaDir=1}ctx.beginPath();ctx.arc(s.x,s.y,s.radius,0,Math.PI*2);ctx.fillStyle=`rgba(255,255,255,${s.alpha})`;ctx.fill();if(s.radius>1.2){ctx.beginPath();ctx.arc(s.x,s.y,s.radius*3,0,Math.PI*2);const g=ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,s.radius*3);g.addColorStop(0,`rgba(100,200,255,${s.alpha*0.3})`);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fill()}});
        requestAnimationFrame(draw);
    }
    draw();
}
function createFloatingElements(){
    const container=document.getElementById('floating-elements');if(!container)return;
    const bColors=['rgba(0,100,180,.5)','rgba(0,150,200,.4)','rgba(16,185,129,.45)','rgba(59,130,246,.35)'];
    function spawnHeart(){const h=document.createElement('div');h.classList.add('floating-heart');h.style.fontSize=(Math.random()*18+14)+'px';h.style.left=Math.random()*100+'%';h.style.animationDuration=(Math.random()*8+10)+'s';h.style.animationDelay=(Math.random()*2)+'s';h.innerHTML=['💙','⚡','🔥','💯','🤝','✨'][Math.floor(Math.random()*6)];container.appendChild(h);setTimeout(()=>h.remove(),20000)}
    function spawnBalloon(){const b=document.createElement('div');b.classList.add('floating-balloon-p6');b.style.background=bColors[Math.floor(Math.random()*bColors.length)];b.style.left=Math.random()*100+'%';const sc=Math.random()*0.6+0.7;b.style.width=(30*sc)+'px';b.style.height=(38*sc)+'px';b.style.animationDuration=(Math.random()*10+12)+'s';b.style.animationDelay=(Math.random()*3)+'s';container.appendChild(b);setTimeout(()=>b.remove(),25000)}
    function spawnSparkle(){const isCross=Math.random()>0.5;const s=document.createElement('div');s.classList.add(isCross?'sparkle-cross':'sparkle');s.style.left=Math.random()*100+'%';s.style.top=Math.random()*100+'%';s.style.animationDuration=(Math.random()*3+2)+'s';s.style.animationDelay=(Math.random()*2)+'s';if(isCross){const sz=Math.random()*8+8;s.style.width=sz+'px';s.style.height=sz+'px'}container.appendChild(s);setTimeout(()=>s.remove(),8000)}
    for(let i=0;i<8;i++)spawnHeart();for(let i=0;i<5;i++)spawnBalloon();for(let i=0;i<15;i++)spawnSparkle();
    setInterval(spawnHeart,2000);setInterval(spawnBalloon,3500);setInterval(spawnSparkle,1200);
}

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    initConfetti(); createBalloons();
    function resizeAllCanvases() { document.querySelectorAll('canvas').forEach(c => { if(c.id){c.width=window.innerWidth;c.height=window.innerHeight} }) }
    window.addEventListener('resize', resizeAllCanvases);
    window.addEventListener('orientationchange', () => { setTimeout(resizeAllCanvases, 200); });
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.action-btn, .cta-button');
        if (!btn) return;
        const ripple = document.createElement('span'); ripple.classList.add('btn-ripple');
        const rect = btn.getBoundingClientRect(); const size = Math.max(rect.width, rect.height);
        ripple.style.width=size+'px'; ripple.style.height=size+'px';
        ripple.style.left=(e.clientX-rect.left-size/2)+'px'; ripple.style.top=(e.clientY-rect.top-size/2)+'px';
        btn.appendChild(ripple); setTimeout(()=>ripple.remove(),600);
    });
    const openNoteBtn = document.getElementById('open-note-btn');
    if (openNoteBtn) {
        openNoteBtn.addEventListener('click', () => {
            openNoteBtn.style.transform = 'scale(0.95)';
            setTimeout(() => { openNoteBtn.style.transform = ''; }, 150);
            setTimeout(() => {
                alert('💙 Bro, you are the most intelligent friend anyone could ever ask for! 🔥⚡ Never forget how amazing you are. I\'m always here for you, no matter what! Happy Birthday once again, Thanoj! 🎂🥳🤝💯');
            }, 300);
        });
    }
});
