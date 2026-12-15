const Flashcards = {
    start(root, { onExit, speak, quiet, initialTopic, chooseTopic, topics, level, levelName, renderPicture }) {
        const arrow = `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20">
            <path d="M13 4L7 10l6 6" fill="none" stroke="currentColor" stroke-width="3"
                stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        const flip = `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
            <path d="M4 10a8.3 8.3 0 0 1 15-3l1 2m0-5v5h-5m5 5a8.3 8.3 0 0 1-15 3l-1-2m0 5v-5h5"
                fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"
                stroke-linejoin="round"/></svg>`;
        root.innerHTML = `
            <div class="fc-panel">
                <div class="fc-heading">
                    <button type="button" class="fc-exit" aria-label="返回章节">${arrow}返回</button>
                    <h1>单词翻翻卡<small>${levelName}</small></h1>
                    <span class="fc-count"></span>
                </div>
                <div class="fc-topics" role="group" aria-label="单词主题">
                    <button class="fc-prev-topic">${arrow}上一组</button>
                    <button class="fc-topic" aria-haspopup="dialog"></button>
                    <button class="fc-next-topic">下一组${arrow}</button>
                </div>
                <button type="button" class="fc-card" aria-live="polite" aria-atomic="true"></button>
                <div class="fc-controls">
                    <button type="button" class="fc-prev">${arrow}上一张</button>
                    <button type="button" class="fc-play">
                        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M2 8h4l7-5v18l-7-5H2z"/>
                            <path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"
                                d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>
                        </svg>听发音
                    </button>
                    <button type="button" class="fc-next">下一张${arrow}</button>
                </div>
                <div class="fc-notice" role="status"></div>
            </div>`;

        const panel = root.firstElementChild;
        const topicButton = panel.querySelector('.fc-topic');
        const count = panel.querySelector('.fc-count');
        const card = panel.querySelector('.fc-card');
        const notice = panel.querySelector('.fc-notice');
        let deck, index, topic;

        function showCard() {
            quiet();
            const { picture, word, meaning } = deck[index];
            count.textContent = `${index + 1} / ${deck.length}`;
            notice.textContent = '';
            // 换词时直接展示新卡片的正面，避免从上一张的背面翻回时露出释义。
            card.innerHTML = `
                <span class="fc-sheet">
                    <span class="fc-face" aria-hidden="false">
                        <span class="fc-picture" aria-hidden="true"></span>
                        <strong lang="en">${word}</strong>
                        <span class="fc-prompt">${flip}点一下看中文</span>
                    </span>
                    <span class="fc-face fc-reverse" aria-hidden="true">
                        <span class="fc-picture" aria-hidden="true"></span>
                        <strong>${meaning}</strong>
                        <span class="fc-prompt">${flip}点一下看英文</span>
                    </span>
                </span>`;
            for (const face of card.querySelectorAll('.fc-picture')) renderPicture(face, picture);
        }

        function move(step) {
            index = (index + step + deck.length) % deck.length;
            showCard();
        }

        function selectTopic(next) {
            if (next === topic) return;
            topic = next;
            topicButton.textContent = `${topic.picture} ${topic.name}`;
            deck = EnglishQuestions.wordPool(level, topic.name);
            index = 0;
            showCard();
        }
        function changeTopic(step) {
            selectTopic(topics[(topics.indexOf(topic) + step + topics.length) % topics.length]);
        }
        topicButton.onclick = () => chooseTopic(topic, selectTopic);
        panel.querySelector('.fc-prev-topic').onclick = () => changeTopic(-1);
        panel.querySelector('.fc-next-topic').onclick = () => changeTopic(1);

        card.onclick = () => {
            const sheet = card.firstElementChild;
            const flipped = sheet.classList.toggle('flipped');
            sheet.firstElementChild.setAttribute('aria-hidden', String(flipped));
            sheet.lastElementChild.setAttribute('aria-hidden', String(!flipped));
        };
        panel.querySelector('.fc-prev').onclick = () => move(-1);
        panel.querySelector('.fc-next').onclick = () => move(1);
        panel.querySelector('.fc-play').onclick = () => {
            const current = deck[index];
            notice.textContent = '';
            speak(current.word, () => {
                if (deck[index] === current) notice.textContent = '听不到发音？请打开声音或稍后再试';
            });
        };

        function cleanup() {
            panel.remove();
        }
        function exit() {
            cleanup();
            onExit();
        }
        panel.querySelector('.fc-exit').onclick = exit;
        panel.onkeydown = event => {
            if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault();
                move(event.key === 'ArrowLeft' ? -1 : 1);
            } else if (event.key === 'Escape') {
                event.preventDefault();
                exit();
            }
        };
        selectTopic(initialTopic);
        card.focus({ preventScroll: true });
        return cleanup;
    }
};
