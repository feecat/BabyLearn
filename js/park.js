// 各课程共用本机的星星记录和声音设置。禁用存储时，当前页面仍能练习。
const Park = (() => {
    function read(key) {
        try { return JSON.parse(localStorage.getItem(key)) || {}; }
        catch { return {}; }
    }

    function save(key, data) {
        try { localStorage.setItem(key, JSON.stringify(data)); }
        catch { /* 部分隐私浏览模式不允许写入。 */ }
    }

    const icons = {
        volume: '<path fill="currentColor" stroke="none" d="M2 9Q2 8 3 8H6L11 4Q13 2 13 5V19Q13 22 11 20L6 16H3Q2 16 2 15Z"/><path d="M16 8Q19 12 16 16M19 5Q25 12 19 19"/>',
        mute: '<path d="M2 8H6L12 3V21L6 16H2Z" fill="currentColor"/><path d="M16 9L22 15M22 9L16 15"/>',
        back: '<path d="M10 5L3 12L10 19M4 12H21"/>',
        next: '<path d="M9 5L16 12L9 19"/>',
        close: '<path d="M6 6L18 18M6 18L18 6"/>',
        light: '<path d="M9 17Q9 16 7 14A7 7 0 1 1 17 14Q15 16 15 17ZM10 21H14M12 17V12"/>',
        timer: '<circle cx="12" cy="14" r="8"/><path d="M12 14L15 11M10 2H14M19 5L21 7"/>'
    };
    function icon(name) {
        return `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
    }

    const header = document.querySelector('#topbar');
    header.innerHTML = `
        <a class="brand" href="index.html"><img src="assets/mascot.svg" alt="">学习乐园</a>
        <button class="star-total" aria-haspopup="dialog" title="我的星星">
            <img src="assets/star.svg" alt=""><b></b>${icon('next')}
        </button>
        <button class="sound-toggle round"></button>`;
    const starButton = header.querySelector('.star-total');
    const soundButton = header.querySelector('.sound-toggle');
    const daily = document.querySelector('#daily-goal');
    const key = 'babylearn_stars';
    const day = () => new Date().toDateString();
    let stats = read(key);
    const today = () => stats.date === day() ? stats.today || 0 : 0;

    function drawStats() {
        starButton.querySelector('b').textContent = stats.total || 0;
        starButton.setAttribute('aria-label', `我的星星，共 ${stats.total || 0} 颗`);
        if (!daily) return;
        const earned = Math.min(today(), 10);
        document.querySelector('#goal-name').textContent = earned === 10 ? '目标达成' : '今日目标';
        document.querySelector('#today').textContent = earned;
        document.querySelector('#goal-stars').innerHTML = Array.from({length: 10}, (_, i) =>
            `<i class="${i < earned ? 'earned' : ''}"></i>`).join('');
    }

    function earn(subject) {
        const latest = read(key);
        if (latest.total > (stats.total || 0)) stats = latest;
        stats = {
            ...stats, total: (stats.total || 0) + 1, today: today() + 1,
            date: day(), [subject]: (stats[subject] || 0) + 1
        };
        save(key, stats);
        drawStats();
        if (starButton.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
            starButton.animate([{transform: 'scale(1)'}, {transform: 'scale(1.18)'}, {transform: 'scale(1)'}], 430);
        }
    }

    const records = document.createElement('dialog');
    records.className = 'panel';
    records.setAttribute('aria-labelledby', 'records-title');
    document.body.append(records);
    function openRecords() {
        const left = 10 - today();
        records.innerHTML = `
            <form method="dialog"><button class="round" aria-label="关闭">${icon('close')}</button></form>
            <img src="assets/mascot.svg" width="86" alt="">
            <h2 id="records-title">我的星星</h2>
            <p>每答对一题或配对一组泡泡，就能点亮一颗星星。</p>
            <div class="record-count">今天收集了 <strong></strong> 颗星星</div>
            <p>${left > 0 ? `再收集 ${left} 颗，就能达成今日目标！` : '完成了今天的目标，真棒！'}</p>
            <div class="record-grid">
                <div class="math">趣味数学<b></b></div>
                <div class="english">快乐英语<b></b></div>
            </div>
            <small>累计星星保存在当前浏览器中</small>`;
        records.querySelector('strong').textContent = today();
        records.querySelector('.math b').textContent = stats.math || 0;
        records.querySelector('.english b').textContent = stats.english || 0;
        records.showModal();
    }
    starButton.onclick = openRecords;
    if (daily) daily.onclick = openRecords;
    drawStats();
    // 从缓存返回或同时打开两门课时，保持各页的设置和记录一致。
    function sync() {
        stats = read(key);
        muted = read('babylearn_sound').muted === true;
        if (muted) quiet();
        drawStats();
        drawSound();
    }
    window.addEventListener('pageshow', event => { if (event.persisted) sync(); });
    window.addEventListener('storage', sync);

    let muted = read('babylearn_sound').muted === true;
    const sounds = {
        right: 'right_answer', wrong: 'wrong_answer', complete: 'lesson_complete',
        mid: 'mid_lesson_energy_sd_v5_short', neutral: 'neutral_answer'
    };
    let audio, speech, speechTimer;
    function quiet() {
        audio?.pause();
        audio = null;
        clearTimeout(speechTimer);
        if (speech) {
            speech = null;
            window.speechSynthesis.cancel();
        }
    }
    function play(src, onUnavailable) {
        quiet();
        if (muted) return onUnavailable?.();
        const clip = new Audio(src);
        audio = clip;
        clip.play().catch(() => {
            // 翻页或停止上一段声音引发的中断不属于播放失败。
            if (clip === audio) onUnavailable?.();
        });
    }
    function sound(name) {
        play(`audio/${sounds[name]}.mp3`);
    }

    // 直接根据文本合成。未安装英语语音或合成失败时，改用离线音频。
    function speak(text, fallbackSrc, onUnavailable) {
        quiet();
        if (muted) return onUnavailable?.();
        const synth = window.speechSynthesis;
        const fallback = () => play(fallbackSrc, onUnavailable);
        if (!synth || !window.SpeechSynthesisUtterance) return fallback();

        try {
            const voices = synth.getVoices();
            const english = voices.filter(v => /^en(?:[-_]|$)/i.test(v.lang));
            // 部分浏览器第一次调用时列表尚为空，此时由 lang 指定英语。
            if (voices.length && !english.length) return fallback();
            const local = english.filter(v => v.localService);
            const candidates = local.length ? local : english;
            const voice = candidates.find(v => /^en[-_]US$/i.test(v.lang)) || candidates[0];
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = voice?.lang || 'en-US';
            if (voice) utterance.voice = voice;
            utterance.rate = 0.82;
            speech = utterance;
            utterance.onstart = () => {
                if (speech === utterance) clearTimeout(speechTimer);
            };
            utterance.onend = () => {
                if (speech !== utterance) return;
                clearTimeout(speechTimer);
                speech = null;
            };
            // 快速切卡、重播或静音时，忽略上一条朗读的迟到事件。
            utterance.onerror = () => {
                if (speech === utterance) fallback();
            };
            speechTimer = setTimeout(utterance.onerror, 2500);
            synth.speak(utterance);
        } catch {
            fallback();
        }
    }

    function drawSound() {
        soundButton.innerHTML = icon(muted ? 'mute' : 'volume');
        soundButton.title = muted ? '开启声音' : '关闭声音';
        soundButton.setAttribute('aria-label', soundButton.title);
    }
    drawSound();
    soundButton.onclick = () => {
        muted = !muted;
        save('babylearn_sound', { muted });
        drawSound();
        if (muted) quiet();
        else sound('neutral');
    };

    window.addEventListener('pagehide', quiet);

    return { icon, earn, sound, speak, quiet, read, save, get muted() { return muted; } };
})();
