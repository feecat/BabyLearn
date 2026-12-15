const { test } = require('node:test');
const assert = require('node:assert/strict');
const {
    words, topics, topicsFor, wordPool, phrases, dialogs, stories, cloze, createQueue, audioPath, speechTexts
} = require('../js/english_questions.js');
const fs = require('node:fs');
const path = require('node:path');

test('语音清单完整，自动生成的文件名无冲突', () => {
    const texts = ['letters', 'words', 'phrases', 'dialogs', 'reading', 'cloze'].flatMap(ch =>
        createQueue(ch, words.length).flatMap(q => q.reply ? [q.speak, q.reply] : [q.speak]));
    assert.deepEqual(new Set(speechTexts), new Set(texts));
    assert.equal(new Set(speechTexts.map(audioPath)).size, speechTexts.length);
});

test('随附离线音频均对应有效词条，新增词条也可只使用实时语音合成', () => {
    const dir = path.join(__dirname, '..', 'audio', 'en');
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.mp3'));
    const paths = new Set(speechTexts.map(audioPath));
    assert.ok(files.length >= 1268);
    for (const file of files) {
        assert.ok(paths.has('audio/en/' + file), file);
        assert.ok(fs.statSync(path.join(dir, file)).size > 0, file);
    }
});

test('单词卡按主题分组，单词、中文和图片一一对应', () => {
    const groups = new Map();
    const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });
    for (const { word, meaning, picture, category, clue, level } of words) {
        assert.match(word, /^[a-z]+$/);
        assert.match(meaning, /\p{Script=Han}/u);
        assert.match(clue, /\p{Script=Han}/u);
        assert.ok([1, 2, 3].includes(level));
        if (category === '颜色') assert.match(picture, /^#[0-9A-F]{6}$/i);
        else if (category === '数字') assert.match(picture, /^(0|[1-9]\d*)$/);
        else {
            const length = [...segmenter.segment(picture)].length;
            assert.ok(length >= 1 && length <= 5, picture);
        }
        groups.set(category, (groups.get(category) || 0) + 1);
    }
    assert.ok(groups.size >= 40);
    assert.ok(words.length >= 720);
    for (const { name, size } of topics) {
        assert.equal(size, groups.get(name));
        assert.ok(size >= 18);
    }
    for (const key of ['word', 'meaning', 'picture']) {
        assert.equal(new Set(words.map(card => card[key])).size, words.length);
    }
});

const pools = {
    letters: 26, sequence: 26, soundLetters: 26, pictures: words.length, words: words.length,
    listen: words.length, spell: words.length, dictation: words.length, phrases: phrases.length,
    listenPhrase: phrases.length, dialogs: dialogs.length, reading: stories.length, cloze: cloze.length
};
for (const [ch, size] of Object.entries(pools)) {
    test(`${ch} 每题有唯一正确选项，轮内不重复，轮间不连出`, () => {
        const queue = createQueue(ch, 2 * size + 1);
        assert.equal(queue.length, 2 * size + 1);
        for (let start = 0; start < queue.length; start += size) {
            const round = queue.slice(start, start + size);
            assert.equal(new Set(round.map(q => q.speak)).size, round.length);
        }
        for (const [i, q] of queue.entries()) {
            assert.notEqual(q.speak, queue[i - 1]?.speak);
            assert.equal(typeof q.text, 'string');
            assert.ok(q.text || q.reveal);
            for (const value of [q.speak, q.hint, q.instruction, q.solution, ...q.options]) {
                assert.ok(typeof value === 'string' && value.trim());
            }
            assert.equal(q.options.length, 4);
            assert.equal(new Set(q.options).size, 4);
            assert.ok(q.options.includes(q.answer));
        }
    });
}

for (const level of [0, 1, 2, 3]) {
    test(`级别 ${level} 的翻卡和六种单词练习按主题出题，选项不串组`, () => {
        assert.equal(topicsFor(level).length, topics.length);
        const modes = { pictures: 'word', words: 'meaning', listen: 'picture', dictation: 'word', spell: null, build: null };
        for (const { name, size } of topicsFor(level)) {
            const cards = words.filter(item => item.category === name && (!level || item.level === level));
            assert.deepEqual(wordPool(level, name), cards);
            assert.equal(size, cards.length);
            assert.ok(size >= (level ? 6 : 18));
            for (const [chapter, key] of Object.entries(modes)) {
                const queue = createQueue(chapter, size * 2, name, level);
                const inGroup = new Set(cards.map(card => card.word));
                for (const start of [0, size]) {
                    assert.deepEqual(new Set(queue.slice(start, start + size).map(q => q.speak)), inGroup);
                }
                assert.notEqual(queue[size - 1].speak, queue[size].speak);
                if (key) {
                    const pool = cards.map(card => card[key]);
                    for (const q of queue) assert.ok(q.options.every(option => pool.includes(option)));
                }
            }
        }
    });
}

test('每一级都有独立的单词、短句、对话、填空和阅读，选择主题不影响句子练习', () => {
    for (const level of [1, 2, 3]) {
        assert.ok(wordPool(level).length >= 240);
        for (const [ch, source, minimum] of [
            ['phrases', phrases, 60], ['listenPhrase', phrases, 60], ['arrange', phrases.filter(p => p.text.includes(' ')), 58],
            ['dialogs', dialogs, 30], ['cloze', cloze, 30], ['reading', stories, 24]
        ]) {
            const expected = source.filter(item => item.level === level).map(item => item.text);
            assert.ok(expected.length >= minimum);
            const queue = createQueue(ch, expected.length, '海洋', level);
            assert.deepEqual(new Set(queue.map(q => q.speak)), new Set(expected));
            for (const q of queue) {
                assert.equal(q.level, level);
                if (ch === 'cloze') assert.equal(q.text.replace(q.blank, q.answer), q.speak);
                if (ch === 'reading') assert.ok(q.solution.includes(q.answer));
                if (ch === 'dialogs') assert.equal(q.reply, q.answer);
                if (ch === 'listenPhrase' || ch === 'phrases') {
                    const translations = phrases.filter(p => p.level === level).map(p => p.meaning);
                    assert.ok(q.options.every(value => translations.includes(value)));
                }
            }
        }
    }
});

test('拼词和组句保留重复字母或单词，题面打乱且能复原', () => {
    for (const ch of ['build', 'arrange']) {
        for (const q of createQueue(ch, words.length)) {
            const source = ch === 'build' ? q.speak : q.speak.replace(/[.!?]$/, '');
            const parts = source.split(ch === 'build' ? '' : ' ');
            assert.equal(q.answer, source);
            assert.notDeepEqual(q.tiles, parts);
            assert.deepEqual([...q.tiles].sort(), parts.sort());
        }
    }
});

test('各级字母表都覆盖 26 个字母，听音和正倒序填空能还原题面', () => {
    for (const level of [1, 2, 3]) {
        const sequence = createQueue('sequence', 26, '', level);
        assert.equal(new Set(sequence.map(q => q.speak)).size, 26);
        for (const q of sequence) {
            assert.equal(q.text.replace(q.blank, q.answer), q.solution);
            const codes = q.solution.split(/\s+/).map(c => c.charCodeAt(0));
            assert.equal(codes[1] - codes[0], level === 3 ? -1 : 1);
            assert.equal(codes[2] - codes[1], level === 3 ? -1 : 1);
        }
        for (const q of createQueue('soundLetters', 26, '', level)) {
            assert.equal(q.answer.toUpperCase(), q.speak);
            assert.notEqual(q.answer, q.reveal);
        }
    }
});

test('字母题完整覆盖大小写互认，干扰项大小写一致', () => {
    const queue = createQueue('letters', 52);
    assert.equal(new Set(queue.map(q => q.text)).size, 52);
    for (const { text, speak, answer, options } of queue) {
        assert.equal(speak, text.toUpperCase());
        const capital = text === speak;
        assert.equal(answer, capital ? text.toLowerCase() : text.toUpperCase());
        for (const option of options) assert.match(option, capital ? /^[a-z]$/ : /^[A-Z]$/);
    }
});

test('看图、词义、听力和拼写题都能从同一张单词卡还原答案', () => {
    for (const ch of ['pictures', 'words', 'listen', 'spell']) {
        for (const q of createQueue(ch, words.length)) {
            const { word, meaning, picture } = words.find(item => item.word === q.speak);
            assert.ok(q.solution.includes(word) && q.solution.includes(meaning));
            if (ch === 'spell') {
                assert.equal(q.picture, picture);
                assert.equal(q.meaning, meaning);
                assert.match(q.text, /^[a-z]*_[a-z]*$/);
                assert.equal(q.text.replace(q.blank, q.answer), word);
            } else {
                const pairs = { pictures: [picture, word], words: [word, meaning], listen: ['', picture] };
                assert.deepEqual([q.text, q.answer], pairs[ch]);
            }
        }
    }
});

test('短句提供英文朗读和中文释义', () => {
    for (const q of createQueue('phrases', phrases.length)) {
        assert.equal(q.speak, q.text);
        assert.match(q.answer, /\p{Script=Han}/u);
        for (const option of q.options) assert.ok(option.endsWith(q.answer.slice(-1)));
        assert.ok(q.solution.includes(q.text) && q.solution.includes(q.answer));
    }
});

test('非法章节和题数不会启动出题循环', () => {
    assert.throws(() => createQueue('invalid', 10), RangeError);
    assert.throws(() => createQueue('words', 10, '未收录主题'), RangeError);
    assert.throws(() => createQueue('words', 10, '', 4), RangeError);
    for (const count of [Infinity, 1.5, -1]) {
        assert.throws(() => createQueue('words', count), RangeError);
    }
    assert.deepEqual(createQueue('words', 0), []);
});
