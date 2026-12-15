// 与页面、计时器和答题模式无关，选择题和输入题共用同一份题目。
const MathQuestions = (() => {
    const fruits = ['🍎', '🍊', '🍓', '🍐', '🍋', '🍑', '🍏', '🍍'];
    const signs = ['<', '=', '>'];
    const rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1));

    function shuffle(items) {
        const result = items.slice();
        for (let i = result.length - 1; i > 0; i--) {
            const j = rand(0, i);
            [result[i], result[j]] = [result[j], result[i]];
        }
        return result;
    }

    // 一轮抽完才重新洗牌。跨轮也不连续抽到同一个值。
    function cycle(items) {
        let bag = [];
        let last;
        return () => {
            if (!bag.length) {
                bag = shuffle(items);
                const end = bag.length - 1;
                if (end > 0 && last === bag[end]) {
                    [bag[0], bag[end]] = [bag[end], bag[0]];
                }
            }
            last = bag.pop();
            return last;
        };
    }

    function picture(left, op = '', right = 0) {
        const fruit = fruits[rand(0, fruits.length - 1)];
        const text = fruit.repeat(left);
        const data = { picture: { fruit, left, op, right }, maxAnswer: 10 };
        if (!op) {
            return {
                ...data, type: 'count', text, answer: String(left),
                solution: `一共有 ${left} 个水果`,
                hint: '从左往右，一个水果数一次，别漏掉哦！'
            };
        }
        const answer = String(op === '+' ? left + right : left - right);
        return {
            ...data, type: 'picture', answer,
            text: `${text} ${op} ${fruit.repeat(right)} = ?`,
            solution: `${left} ${op} ${right} = ${answer}`,
            hint: op === '+' ? '把两边的水果放在一起数。' : '从左边拿走右边那么多，还剩几个？'
        };
    }

    function compare(limit, sign, form) {
        const small = rand(1, limit - 1);
        const large = sign === '=' ? small : rand(small + 1, limit);
        const [left, right] = sign === '>' ? [large, small] : [small, large];
        let text = `${left} ◯ ${right}`;
        if (form === 'sum') {
            const a = rand(0, left);
            text = `${a} + ${left - a} ◯ ${right}`;
        } else if (form === 'both') {
            const a = rand(left, limit);
            const b = rand(0, right);
            text = `${a} - ${a - left} ◯ ${b} + ${right - b}`;
        }
        return {
            type: 'compare', text, answer: sign, solution: text.replace('◯', sign),
            hint: form ? '先算出两边的数，再比一比谁大。' : '开口朝大数，尖尖对小数，一样大就用等号。'
        };
    }

    function hintFor(a, op, b, c, blank) {
        const known = blank === 0 ? b : a;
        if (op === '+') {
            if (blank !== 2) return `从总数 ${c} 里减去 ${known}，还差多少？`;
            const small = Math.min(a, b);
            const large = Math.max(a, b);
            if (small === 0) return '加上 0，原来的数不变。';
            if (small >= 10) return `从 ${large} 开始，先加 ${Math.floor(small / 10)} 个十，再加 ${small % 10} 个一。`;
            return `从 ${large} 开始，往后数 ${small} 步。`;
        }
        if (op === '-') {
            if (blank === 0) return `把剩下的 ${c} 和拿走的 ${b} 加起来。`;
            if (blank === 1) return `从 ${a} 里减去剩下的 ${c}，看看拿走了多少。`;
            if (b === 0) return '减去 0，原来的数不变。';
            if (b >= 10) return `从 ${a} 开始，先减 ${Math.floor(b / 10)} 个十，再减 ${b % 10} 个一。`;
            return `从 ${a} 开始，往回数 ${b} 步。`;
        }
        if (op === '×') {
            if (blank !== 2) return `把 ${c} 平均分成 ${known} 份，每份是多少？`;
            if (a === 1 || b === 1) return '一个数乘 1，还是它自己。';
            return `想一想，${Math.min(a, b)} 个 ${Math.max(a, b)} 加起来是多少？`;
        }
        if (blank === 0) return `每份有 ${c} 个，一共有 ${b} 份，试试乘法吧！`;
        if (blank === 1) return `把 ${a} 个分成每份 ${c} 个，能分几份？`;
        return `想一想，${b} 乘几等于 ${a}？`;
    }

    // 先构造完整等式，再遮住其中一个数字。乘法和除法都从两个正整数因数出发。
    function equation(op, blank, n, limit) {
        let numbers;
        let maxAnswer = limit;
        if (op === '+' || op === '-') {
            const part = rand(0, n);
            numbers = op === '+' ? [n - part, part, n] : [n, part, n - part];
        } else {
            const factor = rand(1, Math.min(limit, Math.floor(100 / n)));
            numbers = op === '×' ? [n, factor, n * factor] : [n * factor, n, factor];
            if (blank === (op === '×' ? 2 : 0)) maxAnswer = 100;
        }
        const [a, b, c] = numbers;
        const answer = String(numbers[blank]);
        numbers[blank] = '?';
        return {
            type: 'math', answer, maxAnswer,
            text: `${numbers[0]} ${op} ${numbers[1]} = ${numbers[2]}`,
            solution: `${a} ${op} ${b} = ${c}`,
            hint: hintFor(a, op, b, c, blank)
        };
    }

    // 每个题型用 [运算符, 空格位置] 表示，位置从左到右依次为 0、1、2。
    const mixedAdd = [['+', 0], ['+', 1], ['+', 2], ['-', 0], ['-', 1], ['-', 2], ['sum'], ['both']];
    const mixedMultiply = [['×', 0], ['×', 1], ['×', 2], ['÷', 0], ['÷', 1], ['÷', 2]];
    const chapters = {
        2: [10, [['+', 2]]], 3: [10, [['-', 2]]], 4: [10, mixedAdd],
        5: [20, [['+', 2]]], 6: [20, [['-', 2]]], 7: [20, mixedAdd],
        8: [100, [['+', 2]]], 9: [100, [['-', 2]]], 10: [100, mixedAdd],
        11: [10, [['×', 2]]], 12: [10, [['÷', 2]]], 13: [10, mixedMultiply],
        14: [20, [['×', 2]]], 15: [20, [['÷', 2]]], 16: [20, mixedMultiply]
    };

    function createQueue(ch, count) {
        ch = Number(ch);
        const drawSign = cycle(signs);
        if (ch === -1) {
            const drawOp = cycle(['+', '-']);
            return Array.from({ length: count }, () => {
                if (drawOp() === '+') return picture(rand(1, 5), '+', rand(1, 5));
                const left = rand(3, 8);
                return picture(left, '-', rand(1, left));
            });
        }
        if (ch === 0) {
            const drawCount = cycle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
            return Array.from({ length: count }, () => picture(drawCount()));
        }
        if (ch === 1) return Array.from({ length: count }, () => compare(20, drawSign()));

        const [limit, forms] = chapters[ch];
        const drawForm = cycle(forms);
        const drawNumber = cycle(Array.from({ length: limit }, (_, i) => i + 1));
        return Array.from({ length: count }, () => {
            const [op, blank] = drawForm();
            if (op === 'sum' || op === 'both') return compare(limit, drawSign(), op);
            return equation(op, blank, drawNumber(), limit);
        });
    }

    function getOptions(q) {
        if (q.type === 'compare') return shuffle(signs);

        // 从有限集合中抽取，答案为 0 或上限时也有三个不同的干扰项。
        const min = q.type === 'count' || /[×÷]/.test(q.text) ? 1 : 0;
        const near = [-3, -2, -1, 1, 2, 3]
            .map(offset => Number(q.answer) + offset)
            .filter(n => n >= min && n <= (q.maxAnswer ?? 100));
        const distractors = shuffle(near).slice(0, 3).map(String);
        return shuffle([q.answer, ...distractors]);
    }

    return { createProblem: ch => createQueue(ch, 1)[0], createQueue, getOptions };
})();

if (typeof module !== 'undefined') module.exports = MathQuestions;
