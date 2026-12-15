const EnglishQuestions = (() => {
    const node = typeof module !== 'undefined';
    const vocabulary = node ? require('./english_vocabulary.js') : EnglishVocabulary;
    const { phrases, dialogs } = node ? require('./english_sentences.js') : EnglishSentences;
    const { stories, cloze } = node ? require('./english_reading.js') : EnglishReading;
    const words = Object.entries(vocabulary).flatMap(([category, entries]) =>
        entries.map(([word, meaning, picture, clue, level]) => ({ word, meaning, picture, category, clue, level }))
    );
    const lower = Array.from('abcdefghijklmnopqrstuvwxyz');
    const upper = lower.map(letter => letter.toUpperCase());
    const letterModes = ['letters', 'sequence', 'soundLetters'];
    const wordModes = ['pictures', 'words', 'listen', 'spell', 'build', 'dictation'];
    const sentences = {
        phrases, listenPhrase: phrases, arrange: phrases.filter(item => item.text.includes(' ')),
        cloze, dialogs, reading: stories
    };

    // 0 表示跨级混合。同一套筛选条件用于翻卡、出题和备选项。
    function byLevel(items, level) {
        return level ? items.filter(item => item.level === level) : items;
    }
    function wordPool(level, category = '') {
        const pool = byLevel(words, level);
        return category ? pool.filter(item => item.category === category) : pool;
    }
    function topicsFor(level) {
        const covers = { 颜色: '🎨', 数字: '🔢', 形状: '🔷', 方位: '🧭', 数学: '➕' };
        return Object.keys(vocabulary).map(name => {
            const entries = wordPool(level, name);
            return { name, picture: covers[name] || vocabulary[name][0][2], size: entries.length };
        }).filter(topic => topic.size);
    }

    function shuffled(items) {
        const deck = [...items];
        for (let i = deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [deck[i], deck[j]] = [deck[j], deck[i]];
        }
        return deck;
    }

    function choices(answer, pool) {
        const others = shuffled(pool.filter(option => option !== answer));
        return shuffled([answer, ...others.slice(0, 3)]);
    }

    function tiles(parts) {
        const mix = shuffled(parts);
        // 短词或双词句也要真正打乱。按索引保留重复的字母或单词。
        if (mix.every((part, i) => part === parts[i])) mix.push(mix.shift());
        return mix;
    }

    function letterHint(answer, alphabet) {
        const index = alphabet.indexOf(answer);
        if (index === 0) return `字母表的第一位，排在 ${alphabet[1]} 前面。`;
        if (index === 25) return `字母表的最后一位，排在 ${alphabet[24]} 后面。`;
        return `唱一唱字母歌，它在 ${alphabet[index - 1]} 和 ${alphabet[index + 1]} 之间。`;
    }

    function letterQuestion(ch, letter, askUpper, level) {
        const capital = letter.toUpperCase();
        const alphabet = askUpper ? upper : lower;
        const answer = askUpper ? capital : letter;
        const other = askUpper ? letter : capital;
        const index = alphabet.indexOf(answer);
        // 进阶多辨认相邻字母。
        const pool = level === 3 ? alphabet.slice(Math.max(0, index - 3), index + 4) : alphabet;
        const common = {
            level, answer, options: choices(answer, pool), speak: capital,
            hint: letterHint(answer, alphabet), solution: `${capital} ↔ ${letter}`
        };
        if (ch === 'sequence') {
            const first = Math.max(0, Math.min(23, index - 1));
            const trio = alphabet.slice(first, first + 3);
            if (level === 3) trio.reverse();
            const solution = trio.join('  ');
            return {
                ...common, text: solution.replace(answer, '?'), blank: '?', solution, afterOnly: true,
                instruction: level === 3 ? '倒着读字母表，补全这一组' : '按字母表的顺序补一补'
            };
        }
        if (ch === 'soundLetters') {
            return {
                ...common, text: '', reveal: other,
                instruction: askUpper ? '听一听，选出大写字母' : '听一听，选出小写字母'
            };
        }
        return { ...common, text: other, instruction: askUpper ? '找出对应的大写字母' : '找出对应的小写字母' };
    }

    function sentenceQuestion(ch, item) {
        const { text, hint, meaning, level, answer } = item;
        const base = { text, hint, speak: text, level };
        if (ch === 'reading' || ch === 'dialogs') {
            return {
                ...base, answer, options: shuffled([answer, ...item.wrong]),
                instruction: item.question || '对方这样说，怎么回答？',
                solution: ch === 'dialogs' ? answer + '  ' + item.solution : item.solution,
                reply: ch === 'dialogs' ? answer : null
            };
        }
        if (ch === 'cloze') {
            return {
                ...base, answer, cue: meaning, blank: '____', afterOnly: true, instruction: '根据中文，选出缺少的单词',
                text: text.replace(new RegExp('\\b' + answer + '\\b'), '____'),
                options: shuffled([answer, ...item.wrong]), solution: text + '  ' + meaning
            };
        }
        if (ch === 'arrange') {
            const sentence = text.replace(/[.!?]$/, '');
            return {
                ...base, text: '', cue: meaning, answer: sentence, tiles: tiles(sentence.split(' ')),
                instruction: '按原句顺序，点单词组成句子', solution: text + '  ' + meaning
            };
        }
        // 让选项使用相同的句末标点，避免孩子只看问号就能猜对。
        const similar = phrases.filter(p => p.level === level && p.meaning.endsWith(meaning.slice(-1)));
        return {
            ...base, text: ch === 'listenPhrase' ? '' : text,
            reveal: ch === 'listenPhrase' ? text : null,
            instruction: ch === 'listenPhrase' ? '听句子，选出中文意思' : '这句话是什么意思？',
            options: choices(meaning, similar.map(p => p.meaning)),
            answer: meaning, solution: text + '  ' + meaning
        };
    }

    function wordQuestion(ch, { word, meaning, picture, category, clue, level }) {
        const common = { speak: word, solution: `${word} · ${meaning}`, hint: clue, level, category };
        if (ch === 'build') {
            return {
                ...common, picture, meaning, text: '', answer: word, tiles: tiles([...word]),
                instruction: '点字母，拼出完整单词',
                hint: `开头是 ${word[0]}，结尾是 ${word.at(-1)}，一共 ${word.length} 个字母。`
            };
        }
        if (ch === 'spell') {
            const index = Math.floor(Math.random() * word.length);
            const answer = word[index];
            return {
                ...common, picture, meaning, blank: '_',
                text: word.slice(0, index) + '_' + word.slice(index + 1),
                instruction: '补上缺少的字母', options: choices(answer, lower), answer,
                hint: letterHint(answer, lower)
            };
        }
        const group = wordPool(level, category);
        if (ch === 'pictures' || ch === 'dictation') {
            return {
                ...common, text: ch === 'pictures' ? picture : '', answer: word,
                reveal: ch === 'dictation' ? meaning : null,
                instruction: ch === 'pictures' ? '看图，选出对应的单词' : '听发音，找出对应的单词',
                options: choices(word, group.map(item => item.word)),
                hint: `这是${meaning}，单词有 ${word.length} 个字母，以 ${word[0]} 开头。`
            };
        }
        if (ch === 'listen') {
            return {
                ...common, text: '', answer: picture, reveal: word,
                instruction: '听单词，选出对应的图片',
                options: choices(picture, group.map(item => item.picture))
            };
        }
        return {
            ...common, text: word, answer: meaning, instruction: '这个单词是什么意思？',
            options: choices(meaning, group.map(item => item.meaning))
        };
    }

    function createQueue(ch, count, category = '', level = 0) {
        if (![0, 1, 2, 3].includes(level)) throw new RangeError('未知的英语级别');
        if (!Number.isSafeInteger(count) || count < 0) throw new RangeError('题数应为非负整数');
        const letters = letterModes.includes(ch);
        const isWord = wordModes.includes(ch);
        if (!letters && !isWord && !Object.hasOwn(sentences, ch)) throw new RangeError('未知的英语章节');
        const pool = letters ? lower : isWord ? wordPool(level, category) : byLevel(sentences[ch], level);
        if (!pool.length) throw new RangeError('未知的单词主题');

        // 每轮遍历全部素材，换轮时避开上一题。字母配对在下一轮交换方向。
        const upperFirst = letters && new Set(shuffled(lower).slice(0, 13));
        const queue = [];
        let previous;
        for (let round = 0; queue.length < count; round++) {
            const deck = shuffled(pool);
            if (deck.length > 1 && deck[0] === previous) [deck[0], deck[1]] = [deck[1], deck[0]];
            for (const item of deck) {
                if (letters) {
                    const grade = level || (queue.length % 3) + 1;
                    let askUpper = upperFirst.has(item) === (round % 2 === 0);
                    if (ch !== 'letters' && grade < 3) askUpper = grade === 1;
                    if (ch === 'letters' && level === 1) askUpper = round % 2 === 1;
                    queue.push(letterQuestion(ch, item, askUpper, grade));
                } else if (isWord) {
                    queue.push(wordQuestion(ch, item));
                } else {
                    queue.push(sentenceQuestion(ch, item));
                }
                previous = item;
                if (queue.length === count) break;
            }
        }
        return queue;
    }

    function audioPath(text) {
        const filename = text.toLowerCase().replace(/'/g, '').replace(/[^a-z]+/g, '-').replace(/-$/, '');
        return `audio/en/${filename}.mp3`;
    }

    const speechTexts = [...new Set([
        ...upper, ...words.map(item => item.word), ...phrases.map(item => item.text),
        ...dialogs.flatMap(item => [item.text, item.answer]), ...cloze.map(item => item.text),
        ...stories.map(item => item.text)
    ])];
    return {
        createQueue, audioPath, speechTexts, topicsFor, wordPool, topics: topicsFor(0),
        words, phrases, dialogs, stories, cloze
    };
})();

if (typeof module !== 'undefined') module.exports = EnglishQuestions;
