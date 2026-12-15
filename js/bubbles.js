// 凑十泡泡。每轮从互补的数对组盘，任意消除一对后，剩下的仍然能全部配完。
const Bubbles = {
    start(root, { onExit, onMatch, sound }) {
        root.innerHTML = `
            <div class="bubble-panel">
                <div class="bubble-heading">
                    <button type="button" class="bubble-back" aria-label="返回章节">
                        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20">
                            <path d="M13 4L7 10l6 6" fill="none" stroke="currentColor"
                                stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>返回
                    </button>
                    <h1 tabindex="-1">凑十泡泡</h1>
                    <span class="bubble-round"></span>
                </div>
                <div class="bubble-pool">
                    <div class="bubble-equation" aria-hidden="true">
                        <span>?</span> + <span>?</span> = <strong>10</strong>
                    </div>
                    <div class="bubble-dots" aria-hidden="true">${'<i></i>'.repeat(10)}</div>
                    <p class="bubble-hint" role="status"></p>
                    <div class="bubble-grid" role="group" aria-label="选择数字泡泡"></div>
                    <div class="bubble-result" hidden>
                        <img src="assets/mascot.svg" alt="">
                        <h2>所有泡泡都配对啦！</h2>
                        <p></p>
                        <button type="button">再玩一次</button>
                    </div>
                </div>
            </div>`;
        const panel = root.firstElementChild;
        const heading = panel.querySelector('h1');
        const roundLabel = panel.querySelector('.bubble-round');
        const equation = panel.querySelectorAll('.bubble-equation span');
        const dots = panel.querySelectorAll('.bubble-dots i');
        const hint = panel.querySelector('.bubble-hint');
        const grid = panel.querySelector('.bubble-grid');
        const result = panel.querySelector('.bubble-result');
        const replay = result.querySelector('button');
        let rounds, round, first, missed, remaining, transition;

        function shuffle(values) {
            for (let i = values.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [values[i], values[j]] = [values[j], values[i]];
            }
            return values;
        }

        function play() {
            const small = shuffle([1, 2, 3, 4]);
            // 前两轮练全五种搭配，第三轮混合复习。
            rounds = [small.slice(0, 2), [...small.slice(2), 5], shuffle([1, 2, 3, 4, 5]).slice(0, 4)];
            round = 0;
            result.hidden = true;
            grid.hidden = false;
            showRound();
        }

        function showRound() {
            const pairs = rounds[round];
            remaining = pairs.length;
            roundLabel.textContent = `第 ${round + 1} / ${rounds.length} 轮`;
            grid.style.setProperty('--pairs', pairs.length);
            grid.replaceChildren();
            const numbers = shuffle(pairs.flatMap(n => [n, 10 - n]));
            for (const number of numbers) {
                const bubble = document.createElement('button');
                bubble.type = 'button';
                bubble.value = number;
                bubble.textContent = number;
                bubble.setAttribute('aria-pressed', 'false');
                bubble.onclick = event => choose(bubble, event.detail === 0);
                grid.append(bubble);
            }
            showSum(0, 0, '点两个泡泡，让它们加起来等于 10');
            heading.focus({ preventScroll: true });
        }

        function showSum(a, b, message, wrong = false) {
            equation[0].textContent = a || '?';
            equation[1].textContent = b || '?';
            dots.forEach((dot, i) => {
                dot.className = i < a ? 'filled' : i < a + b ? 'added' : '';
            });
            hint.classList.toggle('mistake', wrong);
            hint.textContent = message;
        }

        function choose(bubble, keyboard) {
            if (!remaining || bubble.disabled) return;
            missed?.classList.remove('missed');
            missed = null;
            const number = Number(bubble.value);
            if (!first || first === bubble) {
                first = first ? null : bubble;
                bubble.setAttribute('aria-pressed', String(Boolean(first)));
                if (first) showSum(number, 0, `${number} 加几等于 10？数数还有几个空位`);
                else showSum(0, 0, '点两个泡泡，让它们加起来等于 10');
                return;
            }

            const a = Number(first.value);
            const sum = a + number;
            if (sum !== 10) {
                missed = bubble;
                missed.classList.add('missed');
                const tip = sum < 10 ? '换个大一点的数吧' : '换个小一点的数吧';
                showSum(a, 0, `${a} + ${number} = ${sum}，${tip}`, true);
                sound('wrong');
                return;
            }

            remaining--;
            first.setAttribute('aria-pressed', 'false');
            first.disabled = bubble.disabled = true;
            first = null;
            const praise = remaining ? '真棒！再找一对' : '这一轮完成啦！';
            showSum(a, number, `${a} + ${number} = 10，${praise}`);
            onMatch();
            sound('right');
            if (remaining) {
                if (keyboard) grid.querySelector('button:enabled').focus({ preventScroll: true });
                return;
            }

            transition = setTimeout(() => {
                if (panel.parentNode !== root) return;
                round++;
                if (round < rounds.length) return showRound();
                grid.hidden = true;
                result.hidden = false;
                const total = rounds.flat().length;
                result.querySelector('p').textContent = `配对成功 ${total} 次，获得 ${total} 颗星星！`;
                replay.focus({ preventScroll: true });
                sound('complete');
            }, 900);
        }

        function cleanup() {
            clearTimeout(transition);
            panel.remove();
        }

        panel.querySelector('.bubble-back').onclick = () => {
            cleanup();
            onExit();
        };
        replay.onclick = play;
        panel.onkeydown = event => {
            if (event.ctrlKey || event.altKey || event.metaKey) return;
            if (event.repeat && ['Enter', ' '].includes(event.key)) event.preventDefault();
            if (!event.repeat && /^[1-9]$/.test(event.key)) {
                // 两个 5 必须选不同泡泡。
                const candidate = [...grid.children].find(button =>
                    !button.disabled && button !== first && button.value === event.key);
                if (candidate) choose(candidate, true);
            }
        };
        play();
        return cleanup;
    }
};
