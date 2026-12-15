const levels = [
    { id: 1, name: '启蒙', icon: '🌱', detail: '常用短词和简单问候' },
    { id: 2, name: '基础', icon: '🌿', detail: '日常表达和场景问答' },
    { id: 3, name: '进阶', icon: '🌳', detail: '复杂拼写和故事推理' },
    { id: 0, name: '综合', icon: '🌈', detail: '混合复习三个级别' }
];

// 组合图和抽象符号旁加上中文，避免把猜图的难度混进听力题里。
const byPicture = new Map(EnglishQuestions.words.map(item => [item.picture, item]));
const captionedTopics = new Set([
    '颜色', '家庭', '动作', '天气', '感受', '职业', '工具', '科技', '旅行',
    '形状', '方位', '节日', '数学', '童话', '购物', '健康'
]);
const captionedWords = new Set([
    'pet', 'rat', 'ox', 'face', 'hair', 'arm', 'pea', 'towel', 'hike',
    'note', 'song', 'paper', 'page', 'blocks', 'marble', 'paddle', 'game', 'nest', 'hatch',
    'wing', 'blackbird', 'phoenix', 'jar', 'skate', 'ski', 'net'
]);
const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('en') : null;
function renderPicture(container, picture, withCaption = false) {
    const { word, category, meaning } = byPicture.get(picture);
    const icon = document.createElement('span');
    icon.textContent = picture;
    icon.className = 'word-icon';
    const swatch = /^#[0-9a-f]{6}$/i.test(picture);
    const units = segmenter ? [...segmenter.segment(picture)].length : [...picture].length;
    if (swatch) {
        icon.classList.add('swatch');
        icon.style.backgroundColor = picture;
    } else if (category === '数字') {
        icon.classList.add('numeral');
    } else if (units > 1) {
        icon.style.fontSize = (units === 2 ? 0.78 : units === 3 ? 0.57 : 0.44) + 'em';
    }
    if (picture === '▭') icon.style.transform = 'scaleX(1.4)';
    container.replaceChildren(icon);
    if (!withCaption) return;
    container.setAttribute('lang', 'zh-CN');
    container.setAttribute('aria-label', meaning);
    if (captionedTopics.has(category) || captionedWords.has(word) || (units > 1 && category !== '数字')) {
        container.dataset.caption = meaning;
    }
}

function chooseTopic(current, select, includeAll = false) {
    const dialog = document.createElement('dialog');
    dialog.id = 'word-topics';
    dialog.className = 'panel';
    dialog.setAttribute('aria-labelledby', 'topic-title');
    dialog.innerHTML = `
        <form method="dialog"><button class="round" aria-label="关闭">${Park.icon('close')}</button></form>
        <h2 id="topic-title">选择单词主题</h2>
        <p>${Course.level.name} · ${Course.topics.length} 个主题 · ${Course.allWords.size} 个单词</p>
        <div class="topic-grid"></div>`;
    const grid = dialog.querySelector('.topic-grid');
    for (const topic of includeAll ? [Course.allWords, ...Course.topics] : Course.topics) {
        const button = document.createElement('button');
        button.innerHTML = `<span aria-hidden="true">${topic.picture}</span>${topic.name || '全部主题'}`;
        button.setAttribute('aria-pressed', topic === current);
        if (!topic.name) button.className = 'all-topics';
        button.onclick = () => {
            dialog.close();
            select(topic);
        };
        grid.append(button);
    }
    dialog.onclose = () => dialog.remove();
    document.body.append(dialog);
    dialog.showModal();
    grid.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: 'nearest' });
}

// 拼词和组句按卡片位置记录选择，两个相同的字母也能分别点选和撤回。
function renderTiles(q, root, submit) {
    const word = Boolean(q.picture);
    const picked = [];
    root.innerHTML = `
        <div class="assembly">
            <output lang="en" class="assembled" aria-label="你的答案"></output>
            <div class="tile-bank" lang="en"></div>
            <div class="tile-actions">
                <button class="undo">撤回</button>
                <button class="clear">重排</button>
                <button class="primary">确认答案</button>
            </div>
        </div>`;
    const output = root.querySelector('output');
    const bank = root.querySelector('.tile-bank');
    const undo = root.querySelector('.undo');
    const clear = root.querySelector('.clear');
    const confirm = root.querySelector('.primary');
    const answer = () => picked.map(i => q.tiles[i]).join(word ? '' : ' ');

    function update() {
        output.textContent = picked.length ? answer() : (word ? '在下面选字母' : '在下面选单词');
        output.classList.toggle('empty', !picked.length);
        undo.disabled = clear.disabled = !picked.length;
        confirm.disabled = picked.length < q.tiles.length;
        for (let i = 0; i < bank.children.length; i++) bank.children[i].disabled = picked.includes(i);
    }
    q.tiles.forEach((text, index) => {
        const button = document.createElement('button');
        button.textContent = text;
        button.onclick = () => { picked.push(index); update(); };
        bank.append(button);
    });
    undo.onclick = () => { picked.pop(); update(); };
    clear.onclick = () => { picked.length = 0; update(); };
    confirm.onclick = () => submit(answer());
    update();
    return event => {
        if (event.key === 'Backspace') {
            event.preventDefault();
            undo.click();
        } else if (word && /^[a-z]$/i.test(event.key)) {
            event.preventDefault();
            const key = event.key.toLowerCase();
            const button = [...bank.children].find(b => !b.disabled && b.textContent === key);
            button?.click();
            if (!confirm.disabled) confirm.focus({ preventScroll: true });
        }
    };
}

const Course = {
    subject: 'english',
    chapters: [
        ['字母与发音', [
            ['letters', '字母配对', '大写和小写找朋友', 'Aa'],
            ['sequence', '字母排队', '找出队伍中缺的字母', '🔤'],
            ['soundLetters', '听音辨字母', '听听是哪个字母', '🎧']
        ]],
        ['看图与识词', [
            ['pictures', '看图选词', '图片用英语怎么说', '🍎'],
            ['words', '单词小侦探', '找出单词的中文意思', '🔎'],
            ['listen', '听音选图', '听单词，找图片', '🐳']
        ]],
        ['听力与拼写', [
            ['dictation', '听音选词', '听发音，认单词', '🔊'],
            ['spell', '单词补字母', '补上缺少的字母', '✏️'],
            ['build', '拼出单词', '排列打乱的字母', '🧩']
        ]],
        ['句子与表达', [
            ['phrases', '日常短句', '读懂常用表达', '💬'],
            ['cloze', '句子填空', '让句子完整又通顺', '📝'],
            ['arrange', '连词成句', '把单词排成一句话', '🚂']
        ]],
        ['对话与阅读', [
            ['listenPhrase', '听句选义', '听句子，选中文', '🎵'],
            ['dialogs', '情景对话', '怎样回答小伙伴', '🙋'],
            ['reading', '故事阅读', '读故事，找线索', '📖']
        ]]
    ],
    extraRoot: '#flashcards',
    setupSettings(container) {
        const control = document.createElement('div');
        control.className = 'control-row';
        control.innerHTML = '单词主题<button id="word-filter" aria-haspopup="dialog"></button>';
        container.append(control);
        const filter = control.querySelector('button');
        const levelBar = document.getElementById('levels');
        const saved = Park.read('english_topic');
        const badge = document.createElement('span');
        badge.className = 'level-badge';
        document.querySelector('.progress-row').prepend(badge);

        const selectTopic = topic => {
            this.topic = topic;
            filter.textContent = `${topic.picture} ${topic.name || '全部'} · ${topic.size} 词`;
            Park.save('english_topic', { name: topic.name, level: this.level.id });
        };
        const selectLevel = level => {
            this.level = level;
            this.topics = EnglishQuestions.topicsFor(level.id);
            this.allWords = { name: '', picture: '📚', size: EnglishQuestions.wordPool(level.id).length };
            for (const b of levelBar.children) b.setAttribute('aria-pressed', Number(b.value) === level.id);
            badge.textContent = level.name;
            const name = this.topic?.name ?? saved.name;
            selectTopic(this.topics.find(t => t.name === name) || this.allWords);
        };
        for (const level of levels) {
            const button = document.createElement('button');
            button.value = level.id;
            button.innerHTML = `<span aria-hidden="true">${level.icon}</span>
                <strong>${level.id ? 'L' + level.id + ' ' : ''}${level.name}</strong><small>${level.detail}</small>`;
            button.onclick = () => selectLevel(level);
            levelBar.append(button);
        }
        selectLevel(levels.find(l => l.id === saved.level) || levels[0]);
        filter.onclick = () => chooseTopic(this.topic, selectTopic, true);
    },
    speak(text, onUnavailable) {
        Park.speak(text, EnglishQuestions.audioPath(text), onUnavailable);
    },
    startExtra(root, onExit) {
        Flashcards.start(root, {
            onExit, speak: this.speak, quiet: Park.quiet, topics: this.topics,
            level: this.level.id, levelName: this.level.name,
            initialTopic: this.topic.name ? this.topic : this.topics[0], chooseTopic, renderPicture
        });
    },
    questions(chapter, count) {
        return EnglishQuestions.createQueue(chapter, count, this.topic.name, this.level.id);
    },
    options: q => q.options,
    decorateChoice(button, value, chapter) {
        if (chapter === 'listen') renderPicture(button, value, true);
    },
    renderTiles,
    render(q, container, chapter) {
        const label = q.reveal ? '听一听' : chapter === 'reading' ? '听故事' :
            chapter === 'dialogs' ? '听对方说' : chapter === 'arrange' || chapter === 'cloze' ? '听原句' : '听发音';
        container.innerHTML = `
            <p></p>
            <div class="expression" lang="en"></div>
            <div class="speech">
                <button class="listen">${Park.icon('volume')}${label}</button>
                <button class="reveal" hidden>看提示</button>
            </div>
            <small class="voice-status" role="status"></small>`;
        container.querySelector('p').textContent = q.instruction;
        const expression = container.querySelector('.expression');
        if (chapter === 'pictures') renderPicture(expression, q.text, true);
        else expression.textContent = q.text;
        if (q.picture || q.cue) {
            const cue = document.createElement('span');
            if (q.picture) {
                renderPicture(cue, q.picture);
                cue.append(' ' + q.meaning);
            } else cue.textContent = q.cue;
            cue.className = 'cue';
            expression.before(cue);
        }
        const play = container.querySelector('.listen');
        const reveal = container.querySelector('.reveal');
        const showPrompt = () => {
            expression.textContent = q.reveal;
            if (chapter === 'dictation') expression.lang = 'zh-CN';
            reveal.hidden = true;
        };
        const status = container.querySelector('.voice-status');
        const say = text => {
            status.textContent = '';
            this.speak(text, () => {
                status.textContent = '声音已关闭或设备暂时无法朗读';
                if (q.reveal) showPrompt();
            });
        };
        play.onclick = () => say(q.speak);
        container.querySelector('.speech').hidden = Boolean(q.afterOnly);
        if (q.reply) {
            const reply = document.createElement('button');
            reply.className = 'listen reply';
            reply.innerHTML = Park.icon('volume') + '听回答';
            reply.hidden = true;
            reply.onclick = () => say(q.reply);
            play.after(reply);
        }
        if (q.reveal) {
            reveal.hidden = false;
            reveal.textContent = chapter === 'listen' ? '显示单词' : chapter === 'listenPhrase' ? '显示句子' : '看提示';
            reveal.onclick = showPrompt;
            if (Park.muted) showPrompt();
        }
    },
    afterAnswer(q) {
        // 作答后才能听缺失的字母、填空原句或对话的回应。
        if (q.afterOnly) document.querySelector('#question-text .speech').hidden = false;
        if (q.reply) document.querySelector('#question-text .reply').hidden = false;
        if (q.blank) {
            const [before, after] = q.text.split(q.blank);
            const completed = document.createElement('span');
            const answer = document.createElement('mark');
            answer.textContent = q.answer;
            completed.append(before, answer, after);
            document.querySelector('#question-text .expression').replaceChildren(completed);
        }
        if (q.reveal) {
            document.querySelector('#question-text .reveal').hidden = true;
            const expression = document.querySelector('#question-text .expression');
            expression.lang = 'en';
            expression.textContent = q.speak;
        }
    }
};
