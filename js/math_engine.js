const Course = {
    subject: 'math',
    chapters: [
        ['数字基础', [
            [0, '数水果', '数一数有几个', '🍎'],
            [-1, '看图加减', '水果变多还是变少', '🍓'],
            [1, '比大小', '认识 >、< 和 =', '⚖️']
        ]],
        ['加减运算', [10, 20, 100].flatMap((n, i) => [
            [2 + i * 3, n + ' 以内加法', '合起来有多少', '+'],
            [3 + i * 3, n + ' 以内减法', '还剩下多少', '−'],
            [4 + i * 3, n + ' 以内加减', '填空和比大小', '±']
        ])],
        ['乘除运算', [10, 20].flatMap((n, i) => [
            [11 + i * 3, '乘法' + (i ? '进阶' : '入门'), '因数不超过 ' + n, '×'],
            [12 + i * 3, '除法' + (i ? '进阶' : '入门'), '除数和商不超过 ' + n, '÷'],
            [13 + i * 3, '乘除填空' + (i ? '进阶' : '入门'), '因数不超过 ' + n, '×÷']
        ])]
    ],
    extraRoot: '#bubble-game',
    startExtra(root, onExit) {
        Bubbles.start(root, { onExit, onMatch: () => Park.earn('math'), sound: Park.sound });
    },
    questions: MathQuestions.createQueue,
    options: MathQuestions.getOptions,
    render(q, container) {
        const instructions = {
            count: '一共有几个水果？可以点着数哦',
            picture: q.picture?.op === '+' ? '合起来有几个水果？' : '拿走右边的水果，还剩几个？',
            compare: '比一比，填上正确的符号',
            math: '问号里应该填几？'
        };
        container.innerHTML = `<p>${instructions[q.type]}</p><div class="expression"></div>`;
        const row = container.querySelector('.expression');
        if (q.picture) {
            const { left, right, op, fruit } = q.picture;
            row.classList.add('pictured');
            row.append(this.fruits(left, fruit));
            if (op) row.append(op === '-' ? '−' : '+', this.fruits(right, fruit), '=', this.blank());
        } else {
            const [left, right] = q.text.split(q.type === 'compare' ? '◯' : '?');
            row.classList.toggle('long', q.text.length > 11);
            row.append(left.replace('-', '−'), this.blank(), right.replace('-', '−'));
        }
    },
    blank() {
        const blank = document.createElement('span');
        blank.className = 'blank';
        blank.textContent = '?';
        return blank;
    },
    fruits(n, fruit) {
        const group = document.createElement('div');
        group.className = 'fruits';
        group.style.setProperty('--columns', Math.min(n, n > 6 ? Math.ceil(n / 2) : n > 3 ? 3 : n));
        for (let i = 0; i < n; i++) {
            const item = document.createElement('button');
            item.textContent = fruit;
            item.setAttribute('aria-pressed', 'false');
            item.onclick = () => item.setAttribute('aria-pressed', item.getAttribute('aria-pressed') !== 'true');
            group.append(item);
        }
        return group;
    }
};
