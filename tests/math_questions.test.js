const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createProblem, createQueue, getOptions } = require('../js/math_questions.js');

const arithmetic = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '×': (a, b) => a * b,
    '÷': (a, b) => a / b
};

function checkComparison(q, limit) {
    function value(side) {
        const [a, op, b] = side.split(' ');
        const result = op ? arithmetic[op](Number(a), Number(b)) : Number(a);
        assert.ok(Number.isInteger(result) && result >= 0 && result <= limit, q.text);
        return result;
    }
    const [left, right] = q.text.split(' ◯ ').map(value);
    assert.equal(q.answer, left === right ? '=' : left > right ? '>' : '<', q.text);
    assert.equal(q.solution, q.text.replace('◯', q.answer));
    assert.deepEqual(getOptions(q).sort(), ['<', '=', '>']);
}

function checkEquation(q, options, limit) {
    // 将每个选项独立代回题面，避免用生成器给出的答案验证它自己。
    const valid = options.filter(option => {
        const [a, op, b, eq, c] = q.text.replace('?', option).split(' ');
        return eq === '=' && arithmetic[op](Number(a), Number(b)) === Number(c);
    });
    assert.deepEqual(valid, [q.answer], q.text);
    assert.equal(q.solution, q.text.replace('?', q.answer));
    assert.match(q.solution, /^\d+ [+×÷-] \d+ = \d+$/);
    const [a, b, c] = q.solution.match(/\d+/g).map(Number);
    if (/[×÷]/.test(q.text)) {
        const [first, second, product] = q.text.includes('×') ? [a, b, c] : [b, c, a];
        assert.ok(first > 0 && second > 0 && first <= limit && second <= limit, q.text);
        assert.ok(product <= 100, q.text);
    } else {
        assert.ok(Math.max(a, b, c) <= limit, q.text);
    }
}

function checkPicture(q) {
    const { fruit, left, op, right } = q.picture;
    if (q.type === 'count') {
        assert.equal(q.text, fruit.repeat(left));
        assert.equal(q.answer, String(left));
    } else {
        assert.equal(q.text, `${fruit.repeat(left)} ${op} ${fruit.repeat(right)} = ?`);
        const value = arithmetic[op](left, right);
        assert.equal(q.answer, String(value));
        assert.equal(q.solution, `${left} ${op} ${right} = ${value}`);
    }
}

function checkQuestion(q, limit) {
    assert.ok(q.hint && q.solution);
    if (q.type === 'compare') return checkComparison(q, limit);
    const options = getOptions(q);
    assert.equal(options.length, 4);
    assert.equal(new Set(options).size, 4);
    assert.ok(options.includes(q.answer));
    for (const option of options) {
        assert.equal(typeof option, 'string');
        assert.match(option, /^(0|[1-9]\d{0,2})$/);
        assert.ok(Number(option) <= q.maxAnswer);
    }
    if (q.type === 'math') checkEquation(q, options, limit);
    else checkPicture(q);
}

test('全部 18 个章节都能用整数或比较符号作答，且没有连续重复的题目', t => {
    let seed = 42;
    t.mock.method(Math, 'random', () => {
        seed = (1664525 * seed + 1013904223) >>> 0;
        return seed / 2 ** 32;
    });
    const limits = [10, 10, 20, 10, 10, 10, 20, 20, 20, 100, 100, 100, 10, 10, 10, 20, 20, 20];
    for (let ch = -1; ch <= 16; ch++) {
        const queue = createQueue(ch, 100);
        assert.equal(queue.length, 100);
        for (const [i, q] of queue.entries()) {
            checkQuestion(q, limits[ch + 1]);
            if (i > 0) assert.notEqual(q.text, queue[i - 1].text);
        }
    }
});

test('即使随机数固定在边界，0 和 100 也能生成包含正确答案的四个选项', t => {
    const random = t.mock.method(Math, 'random', () => 1 - Number.EPSILON);
    const zero = createProblem(3);
    assert.equal(zero.answer, '0');
    assert.deepEqual(getOptions(zero).sort(), ['0', '1', '2', '3']);
    const hundred = createProblem(11);
    assert.equal(hundred.answer, '100');
    assert.deepEqual(getOptions(hundred).sort(), ['100', '97', '98', '99']);
    random.mock.mockImplementation(() => 0);
    assert.deepEqual(getOptions(zero).sort(), ['0', '1', '2', '3']);
    for (const ch of [4, 7, 10, 13, 16]) {
        const queue = createQueue(ch, 100);
        for (const q of queue) checkQuestion(q, q.maxAnswer ?? 100);
    }
});

test('短题组覆盖三种比较符号和混合运算的不同填空位置', () => {
    assert.deepEqual(createQueue(1, 3).map(q => q.answer).sort(), ['<', '=', '>']);
    for (const ch of [4, 7, 10, 13, 16]) {
        const mixed = createQueue(ch, ch < 11 ? 8 : 6);
        const forms = mixed.filter(q => q.type === 'math').map(q => q.text.replace(/\d+/g, 'n'));
        assert.equal(forms.length, 6);
        assert.equal(new Set(forms).size, 6);
        if (ch < 11) assert.equal(mixed.filter(q => q.type === 'compare').length, 2);
    }
});
