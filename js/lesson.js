// 两门课程共用答题、计时、计分和错题重练流程。
const $ = selector => document.querySelector(selector);
const isMath = Course.subject === 'math';
const storageKey = Course.subject + '_game_settings';
const saved = Park.read(storageKey);
const counts = [5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
const seconds = Array.from({ length: 12 }, (_, i) => (i + 1) * 5);
const config = {
    count: counts.includes(saved.count) ? saved.count : 10,
    mode: isMath && saved.mode === 'input' ? 'input' : 'choice',
    countdownEnabled: saved.countdownEnabled === true,
    countdownSeconds: seconds.includes(saved.countdownSeconds) ? saved.countdownSeconds : 10
};

const setup = $('#setup-screen');
const quiz = $('#game-screen');
const result = $('#result-screen');
const extra = $(Course.extraRoot);
let launcher;

function show(screen) {
    for (const view of [setup, quiz, result, extra]) view.hidden = view !== screen;
    if (screen === setup) {
        launcher?.focus({ preventScroll: true });
        launcher?.scrollIntoView({ block: 'nearest' });
    } else {
        window.scrollTo(0, 0);
    }
}

function setupLessons() {
    $('.back-home').insertAdjacentHTML('afterbegin', Park.icon('back'));
    $('#settings').innerHTML = `
        <div class="control-row">
            每轮题数
            <div class="stepper">
                <button id="less" aria-label="减少题数">−</button>
                <output id="q-count-display"></output>
                <button id="more" aria-label="增加题数">+</button>
            </div>
        </div>
        ${isMath ? `<div class="control-row">答题方式
            <div class="mode">
                <button id="mode-choice">选择题</button>
                <button id="mode-input">键盘输入</button>
            </div>
        </div>` : ''}
        <label class="control-row">每题时间
            <select id="countdown-toggle">
                <option value="0">不限时</option>
                ${seconds.map(n => `<option value="${n}">${n} 秒</option>`).join('')}
            </select>
        </label>`;
    function refresh() {
        $('#q-count-display').textContent = config.count;
        $('#less').disabled = config.count === counts[0];
        $('#more').disabled = config.count === counts[counts.length - 1];
        $('#countdown-toggle').value = config.countdownEnabled ? config.countdownSeconds : 0;
        if (isMath) {
            $('#mode-choice').setAttribute('aria-pressed', config.mode === 'choice');
            $('#mode-input').setAttribute('aria-pressed', config.mode === 'input');
        }
    }
    function update(values) {
        Object.assign(config, values);
        Park.save(storageKey, config);
        refresh();
    }
    $('#less').onclick = () => update({ count: counts[counts.indexOf(config.count) - 1] });
    $('#more').onclick = () => update({ count: counts[counts.indexOf(config.count) + 1] });
    if (isMath) {
        $('#mode-choice').onclick = () => update({ mode: 'choice' });
        $('#mode-input').onclick = () => update({ mode: 'input' });
    }
    $('#countdown-toggle').onchange = event => {
        const n = Number(event.target.value);
        update({ countdownEnabled: n !== 0, countdownSeconds: n || config.countdownSeconds });
    };
    refresh();
    Course.setupSettings?.($('#settings'));

    for (const [section, chapters] of Course.chapters) {
        const heading = document.createElement('h2');
        heading.textContent = section;
        const grid = document.createElement('div');
        grid.className = 'chapter-grid';
        $('#chapters').append(heading, grid);
        for (const [id, title, subtitle, image] of chapters) {
            const button = document.createElement('button');
            button.className = 'chapter-card';
            button.dataset.chapter = id;
            button.innerHTML = `
                <span class="chapter-icon" aria-hidden="true">${image}</span>
                <span>${title}<small>${subtitle}</small></span>
                ${Park.icon('next')}`;
            button.onclick = () => {
                launcher = button;
                game.start(id, title);
            };
            grid.append(button);
        }
    }
    $('#extra').onclick = () => {
        launcher = $('#extra');
        show(extra);
        Course.startExtra(extra, () => {
            Park.quiet();
            show(setup);
        });
    };
}

quiz.innerHTML = `
    <header id="game-header">
        <button id="leave" class="back">${Park.icon('back')}返回</button>
        <h1 tabindex="-1"></h1>
        <span class="streak"><img src="assets/star.svg" alt="">连对 <b>0</b></span>
    </header>
    <div class="progress-row">
        <span id="position"></span>
        <div class="track"><div id="progress"></div></div>
        <span id="time" hidden>${Park.icon('timer')}<b></b> 秒</span>
    </div>
    <div id="question-text" aria-live="polite"></div>
    <div id="helper">
        <button id="hint" aria-expanded="false" aria-controls="hint-text">${Park.icon('light')}小提示</button>
        <span id="hint-text" hidden></span>
    </div>
    <div id="options-area"></div>
    <div id="input-area" hidden>
        <output id="user-input-display" aria-label="你的答案"></output>
        <div id="keypad-area"></div>
        <button class="primary" id="submit-btn">确认答案</button>
    </div>
    <div id="feedback" hidden>
        <div role="status">
            <strong id="feedback-title"></strong>
            <span id="feedback-detail"></span>
            <small id="feedback-tip"></small>
        </div>
        <button id="next-btn" class="primary"></button>
    </div>`;

class Lesson {
    constructor() {
        $('#leave').onclick = () => this.exit();
        $('#submit-btn').onclick = () => this.submit();
        $('#next-btn').onclick = () => this.nextQuestion();
        $('#hint').onclick = () => {
            const hint = $('#hint-text');
            hint.hidden = !hint.hidden;
            $('#hint').setAttribute('aria-expanded', !hint.hidden);
        };
        document.addEventListener('keydown', event => {
            if (quiz.hidden || $('dialog[open]') || event.ctrlKey || event.metaKey || event.altKey) return;
            if (event.repeat && event.key === 'Enter') return event.preventDefault();
            if (this.locked) return;
            if (this.current.tiles) return this.tileKey?.(event);
            if (config.mode !== 'input') return;
            if (this.keys.includes(event.key)) {
                event.preventDefault();
                this.input(event.key);
                // 实体键盘输入后回车可直接确认。Tab 选中的其他按钮仍保留原生回车行为。
                if (this.value) $('#submit-btn').focus({ preventScroll: true });
            }
        });
    }

    start(chapter, name, retry = null) {
        Park.quiet();
        this.chapter = chapter;
        this.title = name;
        this.queue = retry || Course.questions(chapter, config.count);
        this.reviewing = Boolean(retry);
        this.index = this.streak = this.best = this.score = 0;
        this.mistakes = [];
        show(quiz);
        $('#game-header h1').textContent = retry ? '错题重练' : name;
        this.loadQuestion();
    }

    loadQuestion() {
        this.locked = false;
        this.value = '';
        this.current = this.queue[this.index];
        const q = this.current;
        quiz.dataset.chapter = this.chapter;
        $('#position').textContent = `${this.index + 1} / ${this.queue.length}`;
        this.progress(this.index);
        $('#helper').hidden = false;
        $('#hint').setAttribute('aria-expanded', 'false');
        $('#hint-text').hidden = $('#feedback').hidden = true;
        $('#hint-text').textContent = q.hint;
        Course.render(q, $('#question-text'), this.chapter);
        const choosing = config.mode === 'choice';
        $('#options-area').hidden = !choosing;
        $('#input-area').hidden = choosing;
        if (choosing) this.renderChoices(q);
        else this.renderKeypad(q);
        $('#game-header h1').focus({ preventScroll: true });
        $('#time').hidden = !config.countdownEnabled || this.reviewing;
        if (!$('#time').hidden) this.startCountdown();
        window.scrollTo(0, 0);
    }

    progress(done) {
        $('#progress').style.width = (done / this.queue.length * 100) + '%';
        $('.streak b').textContent = this.streak;
    }

    renderChoices(q) {
        const options = $('#options-area');
        options.replaceChildren();
        options.classList.toggle('compare', q.type === 'compare');
        if (q.tiles) {
            this.tileKey = Course.renderTiles(q, options, value => this.checkAnswer(value));
            return;
        }
        for (const value of Course.options(q)) {
            const button = document.createElement('button');
            button.className = 'btn-choice';
            button.textContent = value;
            Course.decorateChoice?.(button, value, this.chapter);
            button.onclick = () => this.checkAnswer(value);
            options.append(button);
        }
    }

    renderKeypad(q) {
        $('#options-area').replaceChildren();
        $('#keypad-area').hidden = $('#submit-btn').hidden = false;
        this.compare = q.type === 'compare';
        this.keys = this.compare ? ['<', '=', '>', 'Backspace'] : [...'1234567890', 'Backspace'];
        $('#user-input-display').textContent = '';
        $('#submit-btn').disabled = true;
        const keypad = $('#keypad-area');
        keypad.replaceChildren();
        keypad.classList.toggle('compare', this.compare);
        for (const key of this.keys) {
            const button = document.createElement('button');
            button.textContent = key === 'Backspace' ? '⌫' : key;
            if (key === 'Backspace') button.setAttribute('aria-label', '删除');
            button.onclick = () => this.input(key);
            keypad.append(button);
        }
    }

    input(key) {
        if (this.locked) return;
        if (key === 'Backspace') this.value = this.value.slice(0, -1);
        else if (this.compare || this.value === '0') this.value = key;
        else if (this.value.length < 3) this.value += key;
        $('#user-input-display').textContent = this.value;
        $('#submit-btn').disabled = !this.value;
    }

    submit() {
        if (this.value) this.checkAnswer(this.value);
    }

    startCountdown() {
        let remaining = config.countdownSeconds * 1000;
        let previous = performance.now();
        this.resetClock = () => { previous = performance.now(); };
        document.addEventListener('visibilitychange', this.resetClock);
        const tick = () => {
            const now = performance.now();
            if (!document.hidden && !$('dialog[open]')) remaining -= now - previous;
            previous = now;
            $('#time b').textContent = Math.max(0, Math.ceil(remaining / 1000));
            $('#time').classList.toggle('danger', remaining <= 3000);
            if (remaining <= 0) this.checkAnswer(null);
        };
        this.timer = setInterval(tick, 100);
        tick();
    }

    stopCountdown() {
        clearInterval(this.timer);
        document.removeEventListener('visibilitychange', this.resetClock);
    }

    checkAnswer(value) {
        if (this.locked || quiz.hidden) return;
        this.locked = true;
        this.stopCountdown();
        const q = this.current;
        const correct = value === q.answer;
        if (correct) {
            this.score++;
            this.streak++;
            this.best = Math.max(this.streak, this.best);
            Park.earn(Course.subject);
        } else {
            this.streak = 0;
            this.mistakes.push(q);
        }
        Park.sound(correct ? 'right' : 'wrong');
        this.progress(this.index + 1);
        for (const button of document.querySelectorAll('.btn-choice')) {
            button.disabled = true;
            if (button.textContent === q.answer) button.classList.add('correct');
            else if (button.textContent === value) button.classList.add('incorrect');
        }
        for (const fruit of document.querySelectorAll('.fruits button')) fruit.disabled = true;
        if (q.tiles) {
            for (const button of document.querySelectorAll('#options-area button')) button.disabled = true;
            this.tileKey = null;
        }
        Course.afterAnswer?.(q);
        $('#helper').hidden = true;
        $('#keypad-area').hidden = $('#submit-btn').hidden = true;
        $('#feedback').hidden = false;
        $('#feedback').className = correct ? 'success' : 'try-again';
        $('#feedback-title').textContent = correct
            ? (this.streak > 1 ? `连续答对 ${this.streak} 题！` : '答对啦！')
            : (value === null ? '时间到，看看答案吧' : '差一点，再看看吧');
        $('#feedback-detail').textContent = q.solution;
        $('#feedback-tip').hidden = correct;
        $('#feedback-tip').textContent = correct ? '' : q.hint;
        $('#next-btn').textContent = this.index + 1 === this.queue.length ? '看成绩' : '下一题';
        $('#next-btn').focus({ preventScroll: true });
        if ($('#feedback').getBoundingClientRect().bottom > window.innerHeight) {
            $('#feedback').scrollIntoView({ block: 'nearest' });
        }
    }

    nextQuestion() {
        if (!this.locked || quiz.hidden) return;
        Park.quiet();
        this.index++;
        if (this.index === this.queue.length) return this.finish();
        this.loadQuestion();
    }

    finish() {
        show(result);
        const perfect = this.mistakes.length === 0;
        result.innerHTML = `
            <img src="assets/mascot.svg" alt="">
            <h1 tabindex="-1">${perfect ? '全部答对啦！' : '挑战完成！'}</h1>
            <p>${this.reviewing ? '错题重练' : this.title}</p>
            <div class="result-stats">
                <div>答对题数<strong id="final-score">${this.score} / ${this.queue.length}</strong></div>
                <div>最高连对<strong>${this.best}</strong></div>
                <div>收集星星<strong>+${this.score}</strong></div>
            </div>
            <button id="retry" class="primary" ${perfect ? 'hidden' : ''}>重练 ${this.mistakes.length} 道错题</button>
            <button id="again" class="${perfect ? 'primary' : 'secondary'}">再玩一轮</button>
            <button class="back">${Park.icon('back')}返回章节</button>`;
        $('#result-screen h1').focus({ preventScroll: true });
        $('#retry').onclick = () => this.start(this.chapter, this.title, this.mistakes);
        $('#again').onclick = () => this.start(this.chapter, this.title);
        $('#result-screen .back').onclick = () => this.exit();
        Park.sound(this.score / this.queue.length >= 0.9 ? 'complete' : 'mid');
        if (this.score) {
            for (let i = 0; i < 36; i++) {
                const confetti = document.createElement('i');
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.animationDelay = Math.random() * 1.2 + 's';
                result.append(confetti);
            }
        }
    }

    exit() {
        this.stopCountdown();
        Park.quiet();
        show(setup);
    }
}

const game = new Lesson();
setupLessons();
