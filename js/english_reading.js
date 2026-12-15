const EnglishReading = {
    stories: [
        // 第一级：读两句话，找出人物、事物和特征。
        {
            level: 1, text: 'I have a cat. It is black.',
            question: '小猫是什么颜色的？', answer: '黑色', wrong: ['白色', '黄色', '灰色'],
            solution: '第二句的 It 指小猫，black 说明它是黑色的。',
            hint: '找一找第二句里表示颜色的词。'
        },
        {
            level: 1, text: 'This is my bag. A book is in it.',
            question: '文中说包里有什么？', answer: '一本书', wrong: ['一支笔', '一把尺子', '一顶帽子'],
            solution: 'in it 表示在包里，放在里面的是 a book，也就是一本书。',
            hint: '看看第二句开头提到了什么东西。'
        },
        {
            level: 1, text: 'Ben has two kites. Both are red.',
            question: '本有几只风筝？', answer: '两只', wrong: ['一只', '三只', '四只'],
            solution: 'two kites 是两只风筝，它们都是红色的。',
            hint: '读一读 kites 前面的数字。'
        },
        {
            level: 1, text: 'Amy is happy. Today is her birthday.',
            question: '艾米今天为什么开心？', answer: '今天是她的生日', wrong: ['今天去春游', '今天要放假', '今天搬新家'],
            solution: 'her birthday 是她的生日。艾米开心是因为今天是她的生日。',
            hint: '第二句告诉你今天是个什么日子。'
        },
        {
            level: 1, text: 'Dad is in the kitchen. He is cooking.',
            question: '爸爸在哪里做饭？', answer: '厨房', wrong: ['客厅', '卧室', '花园'],
            solution: '第一句的 in the kitchen 表示在厨房里，爸爸正在那里做饭。',
            hint: '第一句里，in 后面跟着一个地点。'
        },
        {
            level: 1, text: 'I see a duck. It can swim.',
            question: '文中提到小鸭会做什么？', answer: '游泳', wrong: ['跳舞', '飞翔', '跑步'],
            solution: 'It can swim 是说小鸭会游泳，swim 就是游泳。',
            hint: '看看 can 后面跟着哪个动作。'
        },
        {
            level: 1, text: 'The sun is up. It is morning.',
            question: '现在是什么时候？', answer: '早上', wrong: ['中午', '下午', '夜里'],
            solution: '太阳升起来了，第二句的 morning 告诉我们现在是早上。',
            hint: '想想刚起床时，怎么用英语向家人问好。'
        },
        {
            level: 1, text: 'I like milk. Mom likes juice.',
            question: '妈妈喜欢喝什么？', answer: '果汁', wrong: ['牛奶', '茶', '水'],
            solution: '喜欢牛奶的是我。Mom likes juice 说的是妈妈喜欢果汁。',
            hint: '先找到 Mom，再看看她喜欢哪种饮品。'
        },
        {
            level: 1, text: 'Max is tired. He goes to bed.',
            question: '马克斯为什么去睡觉？', answer: '他累了', wrong: ['他饿了', '他渴了', '他冷了'],
            solution: 'tired 表示疲倦。马克斯去睡觉，是因为他累了。',
            hint: '第一句描述了马克斯的感觉。'
        },
        {
            level: 1, text: 'My ball is big. Your ball is small.',
            question: '文中说你的球是什么样的？', answer: '小小的', wrong: ['大大的', '重重的', '软软的'],
            solution: 'Your ball 是你的球，small 说明它小小的。大球才是我的。',
            hint: '分清 My 和 Your，想想哪个表示你的。'
        },
        {
            level: 1, text: 'Mom drives a bus. She takes me to school.',
            question: '妈妈开的是哪种车？', answer: '公交车', wrong: ['卡车', '出租车', '小汽车'],
            solution: 'drives a bus 说的是开公交车，妈妈开车送我上学。',
            hint: '第一句里，drives 后面跟着车的名字。'
        },
        {
            level: 1, text: 'A turtle is on a rock. It crawls slowly.',
            question: '乌龟是怎么移动的？', answer: '慢慢地爬', wrong: ['飞快地跑', '一蹦一跳', '不停地滚'],
            solution: 'slowly 表示慢慢地，乌龟在石头上慢慢地爬。',
            hint: '第二句的最后一个词告诉你速度有多快。'
        },
        {
            level: 1, text: 'We walk on the beach. I find a shell.',
            question: '在沙滩上，我找到了什么？', answer: '贝壳', wrong: ['海星', '石头', '螃蟹'],
            solution: 'find a shell 就是找到一个贝壳。',
            hint: '看看 find 后面跟着什么海边的小东西。'
        },
        {
            level: 1, text: 'I have some soup. I use a spoon.',
            question: '我用什么喝汤？', answer: '勺子', wrong: ['筷子', '叉子', '吸管'],
            solution: 'use a spoon 是使用勺子，我用勺子喝汤。',
            hint: '想想哪件餐具能舀起一口汤。'
        },
        {
            level: 1, text: 'Look at the moon. It is round tonight.',
            question: '今晚的月亮是什么形状？', answer: '圆形', wrong: ['月牙形', '三角形', '方形'],
            solution: 'round 表示圆形。今晚的月亮像一个圆盘。',
            hint: '第二句里有个词说出了月亮的形状。'
        },
        {
            level: 1, text: 'Kim plays the drum. It is loud.',
            question: '鼓声听起来怎么样？', answer: '很响亮', wrong: ['很轻柔', '很微弱', '没有声音'],
            solution: 'loud 说明鼓声很响亮，远处也容易听见。',
            hint: '留意第二句里描述声音大小的词。'
        },
        {
            level: 1, text: 'It is snowing. I put on my gloves.',
            question: '下雪了，我戴上了什么？', answer: '手套', wrong: ['围巾', '帽子', '耳罩'],
            solution: 'put on my gloves 是戴上我的手套，让小手暖和起来。',
            hint: '想想冬天戴在手上的东西叫什么。'
        },
        {
            level: 1, text: 'This is our farm. We grow corn.',
            question: '我们在农场种什么？', answer: '玉米', wrong: ['水稻', '小麦', '土豆'],
            solution: 'grow corn 就是种玉米，corn 是玉米。',
            hint: '第二句里，grow 后面跟着一种农作物。'
        },
        {
            level: 1, text: 'My bike is new. It has a bell.',
            question: '新自行车上装了什么？', answer: '车铃', wrong: ['篮子', '小旗', '镜子'],
            solution: '第二句的 It 指自行车，a bell 是一个车铃。',
            hint: '想想骑车时能发出叮铃声的东西。'
        },
        {
            level: 1, text: 'A bee lands on a flower. The flower is purple.',
            question: '蜜蜂落在哪种颜色的花上？', answer: '紫色', wrong: ['粉色', '橙色', '蓝色'],
            solution: '第二句描述的是花，purple 表示紫色。',
            hint: '找到描述 flower 的那句话，读读最后一个词。'
        },
        {
            level: 1, text: 'Here is my pillow. It feels soft.',
            question: '我的枕头摸起来怎么样？', answer: '软软的', wrong: ['硬硬的', '湿湿的', '粗粗的'],
            solution: 'feels soft 是摸起来软软的，枕头一定很舒服。',
            hint: '用手摸一摸枕头，想想 hard 的反义词。'
        },
        {
            level: 1, text: 'I smell bread. Dad is baking it.',
            question: '谁正在烤面包？', answer: '爸爸', wrong: ['妈妈', '爷爷', '姐姐'],
            solution: 'Dad 是爸爸，第二句中的 it 指刚才闻到香味的面包。',
            hint: '看看第二句开头出现了哪位家人。'
        },
        {
            level: 1, text: 'The clock says six. It is dinner time.',
            question: '文中的晚饭时间是几点？', answer: '六点', wrong: ['五点', '七点', '八点'],
            solution: '时钟显示 six，也就是六点，该吃晚饭啦。',
            hint: '第一句末尾有一个表示时间的数字。'
        },
        {
            level: 1, text: 'Zoe has a crayon. She draws a star.',
            question: '佐伊用蜡笔画了什么？', answer: '星星', wrong: ['爱心', '太阳', '彩虹'],
            solution: 'draws a star 是画一颗星星，蜡笔是用来画画的。',
            hint: '找找动作 draws 后面出现的图案。'
        },

        // 第二级：在三句话中跟踪人物、地点和动作。
        {
            level: 2, text: 'Mia has a dog. Its name is Spot. Spot sleeps under her desk.',
            question: '小狗在哪里睡觉？', answer: '书桌下面', wrong: ['书桌上面', '门后面', '床旁边'],
            solution: 'Spot 是小狗的名字。under her desk 说明它睡在米娅的书桌下面。',
            hint: '先找到小狗的名字，再找出它睡觉的地方。'
        },
        {
            level: 2, text: 'Leo has three apples. He gives one to Jo. He eats another one.',
            question: '利奥还剩几个苹果？', answer: '一个', wrong: ['两个', '三个', '一个也没有'],
            solution: '起初有三个苹果，利奥送出一个，又吃掉一个，还剩一个。',
            hint: '每读完一句，想一想利奥手里还剩几个苹果。'
        },
        {
            level: 2, text: 'It is cold outside. Ava puts on her coat. She walks to school.',
            question: '艾娃是怎么去学校的？', answer: '步行', wrong: ['骑自行车', '坐公交车', '坐小汽车'],
            solution: '最后一句的 walks to school 表示步行去学校。',
            hint: '找找穿上外套后，艾娃做了什么动作。'
        },
        {
            level: 2, text: 'Tom likes fish. His dad likes rice. They both like eggs.',
            question: '文中说汤姆和爸爸都喜欢吃什么？', answer: '鸡蛋', wrong: ['鱼', '米饭', '面包'],
            solution: 'both 表示两个人都喜欢，最后一句说他们都喜欢鸡蛋。',
            hint: '前两句分开说，最后一句把两个人放在一起说。'
        },
        {
            level: 2, text: 'Anna opens a box. She sees a toy train. It is a gift from her dad.',
            question: '谁送给安娜一辆玩具火车？', answer: '爸爸', wrong: ['妈妈', '老师', '朋友'],
            solution: 'a gift from her dad 是爸爸送的礼物。盒子里的玩具火车是爸爸送给安娜的。',
            hint: '礼物是谁送的？看看 from 后面写了谁。'
        },
        {
            level: 2, text: 'A rabbit finds a carrot in the garden. It takes the carrot home. It shares it with a friend.',
            question: '小兔在哪里找到胡萝卜？', answer: '花园里', wrong: ['家里', '森林里', '河边'],
            solution: '第一句的 in the garden 说明小兔在花园里找到胡萝卜，后来才把它带回家。',
            hint: '分清找到胡萝卜的地方和小兔后来去的地方。'
        },
        {
            level: 2, text: 'The bell rings. The children close their books. They go outside to play.',
            question: '铃响后，孩子们先做了什么？', answer: '合上书', wrong: ['出去玩', '打开书', '排好队'],
            solution: '铃响后，孩子们先合上书，再出去玩。close their books 就是合上书。',
            hint: '铃声响起后，紧接着的一句写了什么？'
        },
        {
            level: 2, text: 'Nina goes to the park on Monday. She rides her bike on Tuesday. She reads at home on Wednesday.',
            question: '妮娜哪天骑自行车？', answer: '星期二', wrong: ['星期一', '星期三', '星期四'],
            solution: 'rides her bike 是骑自行车，同一句的 on Tuesday 说明那天是星期二。',
            hint: '找到 bike，再读读它后面的星期名称。'
        },
        {
            level: 2, text: 'My shoes are wet. I take them off. I put them by the door.',
            question: '脱下来的鞋放在哪里？', answer: '门边', wrong: ['床下', '窗台上', '椅子上'],
            solution: '两处 them 都指湿鞋子，by the door 说明鞋子最后放在门边。',
            hint: '最后一句的 them 指什么？接着往后读。'
        },
        {
            level: 2, text: 'Jack draws a house. He paints the roof red. He paints the door blue.',
            question: '画中房子的哪一部分是红色的？', answer: '屋顶', wrong: ['门', '窗户', '墙'],
            solution: 'paints the roof red 表示把屋顶涂成红色。门涂的是蓝色。',
            hint: '在写着 red 的那句话中找房子的部位。'
        },
        {
            level: 2, text: 'A puppy runs through the mud. Its paws get dirty. Rosa washes them in a tub.',
            question: '罗莎给小狗洗了哪里？', answer: '爪子', wrong: ['尾巴', '耳朵', '肚子'],
            solution: 'paws 是小狗的爪子。爪子沾上了泥，所以罗莎帮它洗干净。',
            hint: '最后一句的 them 指前一句弄脏的部位。'
        },
        {
            level: 2, text: 'Ken writes a postcard to his aunt. He puts a stamp on it. He drops it into a mailbox.',
            question: '肯把邮票贴在了哪里？', answer: '明信片上', wrong: ['信封上', '包裹上', '邮箱上'],
            solution: 'it 指肯写的 postcard，他把邮票贴在明信片上，再把它投进邮箱。',
            hint: '找到 stamp，看看前一句提到了哪样东西。'
        },
        {
            level: 2, text: 'Maya buys a loaf of bread. She gets some cheese, too. At home she makes a sandwich.',
            question: '除了面包，玛雅还买了什么？', answer: '奶酪', wrong: ['火腿', '黄油', '生菜'],
            solution: '第二句的 too 表示也，Maya 还买了 cheese，也就是奶酪。',
            hint: '找到 too 所在的句子，看看她又买了什么。'
        },
        {
            level: 2, text: 'We visit an aquarium. A shark swims above us. Tiny fish hide behind a rock.',
            question: '在水族馆里，小鱼藏在哪里？', answer: '岩石后面', wrong: ['鲨鱼下面', '水草中间', '我们上方'],
            solution: 'hide behind a rock 表示藏在岩石后面。在我们上方游的是鲨鱼。',
            hint: '找到 Tiny fish，再看 hide 后面的方位词。'
        },
        {
            level: 2, text: 'It is time for the school show. Ali sings a song. His friend plays the guitar.',
            question: '在学校演出时，阿里的朋友负责什么？', answer: '弹吉他', wrong: ['唱歌', '吹小号', '拉小提琴'],
            solution: 'Ali 唱歌，His friend 指阿里的朋友，负责弹吉他。',
            hint: '分清谁在唱歌，再找 friend 后面的乐器名称。'
        },
        {
            level: 2, text: 'I plant a seed in a pot. I set the pot by the window. A little leaf grows out of the soil.',
            question: '我把花盆放到了哪里？', answer: '窗边', wrong: ['屋顶上', '院子里', '门外'],
            solution: '第二句的 set the pot by the window 说的是把花盆放到窗边。',
            hint: '第一句说种子种在哪儿，下一句才说花盆放在哪儿。'
        },
        {
            level: 2, text: 'We camp in the woods. I sleep in a tent. My dog sleeps outside the tent.',
            question: '露营时，小狗睡在哪里？', answer: '帐篷外面', wrong: ['帐篷里面', '车子里面', '树屋里'],
            solution: '我睡在帐篷里，小狗睡在帐篷外面。outside 表示在外面。',
            hint: '对比后两句，找出和 in 方向不同的词。'
        },
        {
            level: 2, text: 'The traffic light is red. We wait on the sidewalk. When it turns green, we cross the street.',
            question: '等红灯的时候，大家站在哪里？', answer: '人行道上', wrong: ['马路中间', '桥上', '商店里'],
            solution: 'wait on the sidewalk 是在人行道上等，绿灯亮了大家才过街。',
            hint: '中间一句写的是等待时所在的位置。'
        },
        {
            level: 2, text: 'Eva makes a paper lantern. She paints a gold fish on it. Dad hangs it by the gate.',
            question: '伊娃在灯笼上画了什么图案？', answer: '一条金色的鱼', wrong: ['一轮明月', '一只红鸟', '一朵金花'],
            solution: 'paints a gold fish 说明她画了一条金色的鱼。爸爸后来把灯笼挂在大门旁。',
            hint: '找到表示画画的 paints，再读它后面的颜色和图案。'
        },
        {
            level: 2, text: 'The train stops at a village. Two people get off. A boy with a guitar gets on.',
            question: '火车停靠村庄时，谁上了车？', answer: '带吉他的男孩', wrong: ['背书包的女孩', '两位乘客', '提箱子的老人'],
            solution: 'get off 表示下车，get on 表示上车。上车的是带吉他的男孩。',
            hint: '比较 get off 和 get on，哪个表示上车？'
        },
        {
            level: 2, text: 'Luna builds a sandcastle. A wave knocks it down. She builds a bigger one farther from the sea.',
            question: '露娜第二次在哪里堆沙堡？', answer: '离海更远的地方', wrong: ['离海更近的地方', '原来的位置', '浅水里'],
            solution: '海浪冲倒了第一个沙堡。farther from the sea 表示她换到了离海更远的地方。',
            hint: '看看最后一句中，farther 描述的距离怎样变了。'
        },
        {
            level: 2, text: 'A nurse visits our class. She shows us how to wash our hands. We practice with soap and water.',
            question: '护士到班里教大家做什么？', answer: '洗手', wrong: ['刷牙', '梳头', '整理书桌'],
            solution: 'how to wash our hands 是怎样洗手，同学们还用水和肥皂练习了。',
            hint: '看看同学们用 soap 和 water 练习了什么动作。'
        },
        {
            level: 2, text: 'Eric gets a puzzle for his birthday. He works on it all afternoon. His neighbor finds the last piece.',
            question: '谁找到了最后一块拼图？', answer: '邻居', wrong: ['埃里克本人', '爸爸', '老师'],
            solution: '埃里克拼了一下午，找到最后一块拼图的却是他的邻居。neighbor 就是邻居。',
            hint: '找一找 last piece 所在的句子，看看谁做了 finds 这个动作。'
        },
        {
            level: 2, text: 'A baker makes rolls at dawn. She sells them in the morning. At noon, only one roll is left.',
            question: '到了中午，面包卷还剩多少？', answer: '只剩一个', wrong: ['还剩两个', '还剩一半', '全卖完了'],
            solution: 'At noon 是在中午，only one roll is left 说明面包卷只剩一个。',
            hint: '按时间顺序读到 noon，看看 left 前面的数量。'
        },

        // 第三级：联系前后文，推断顺序、原因和结果。
        {
            level: 3, text: 'The path is dry when Ben goes inside. Later, he sees puddles on the path. The sky is still gray.',
            question: '本进屋后，外面最可能发生了什么？', answer: '下了一场雨', wrong: ['刮起了沙尘', '起了大雾', '天气放晴了'],
            solution: '小路先是干的，后来出现了水洼，天还是灰蒙蒙的。看来很可能下了一场雨。',
            hint: '比较一下 dry 和 puddles 描述的路面有什么变化。'
        },
        {
            level: 3, text: 'Four children are in a line. Lily is first. Jay stands right behind Lily. Amy stands right behind Jay.',
            question: '从队伍最前面数，艾米排第几？', answer: '第三', wrong: ['第一', '第二', '第四'],
            solution: '莉莉排第一，杰紧跟在莉莉后面排第二，艾米紧跟着杰排第三。',
            hint: '画四个空格，从 Lily 开始。right behind 表示紧跟在后面。'
        },
        {
            level: 3, text: 'Sam packs a towel and a swimsuit. He puts on his goggles. Then he jumps into a pool.',
            question: '山姆准备参加哪项活动？', answer: '游泳', wrong: ['踢足球', '滑雪', '打网球'],
            solution: '山姆带了毛巾和泳衣，戴上泳镜，还跳进了池子。这些都是去游泳的线索。',
            hint: '想想看，哪项活动会同时用到泳衣和护目镜？'
        },
        {
            level: 3, text: 'It is dark in the room. Kate flips the switch, but the light stays off. She uses a flashlight to find her book.',
            question: '凯特为什么要用手电筒找书？', answer: '房间的灯没亮', wrong: ['她想玩捉迷藏', '她要去露营', '书在院子里'],
            solution: '凯特按了开关，可是房间的灯没亮，她只好用手电筒照明。',
            hint: '注意 but 后面的内容，按下开关后发生了什么？'
        },
        {
            level: 3, text: 'There are four boxes. Only the green box has a bell inside. Mom shakes one box and hears a ring.',
            question: '妈妈摇的是哪一个盒子？', answer: '绿色盒子', wrong: ['蓝色盒子', '黄色盒子', '红色盒子'],
            solution: '只有绿色盒子里有铃铛。妈妈摇盒子听见了铃声，所以摇的是绿色盒子。',
            hint: 'only 表示只有。哪件东西摇一摇会发出铃声？'
        },
        {
            level: 3, text: 'Today is Tuesday. Our school trip is in two days. I put my camera in my bag.',
            question: '学校安排在星期几出游？', answer: '星期四', wrong: ['星期二', '星期三', '星期五'],
            solution: '今天是星期二，in two days 表示两天后。过一天是星期三，再过一天就是星期四。',
            hint: '在日历上找到 Tuesday，再按文中的天数往后数。'
        },
        {
            level: 3, text: 'The school bus leaves at eight every morning. Today Ben wakes up at nine. He runs to the bus stop, but no one is there.',
            question: '本为什么没有赶上校车？', answer: '他起床时车已开走', wrong: ['他忘记了书包', '他坐错了车', '他走错了车站'],
            solution: '校车早上八点出发，本九点才醒来。他起床时车已开走，自然赶不上了。',
            hint: '把校车出发的时间和本醒来的时间放在一起比一比。'
        },
        {
            level: 3, text: 'Mom cuts an apple into four pieces. Jo eats one piece. Pat eats one more piece than Jo. Mom gets the rest.',
            question: '妈妈最后分到几块苹果？', answer: '一块', wrong: ['两块', '三块', '没有分到'],
            solution: '乔吃一块，帕特比乔多吃一块，也就是两块。四块吃掉三块，留给妈妈的就剩一块。',
            hint: 'one more than 表示比对方多一个。先算出帕特吃了几块。'
        },
        {
            level: 3, text: 'Lucy puts an ice cube in a bowl. She leaves it in the hot sun. When she comes back, there is only water in the bowl.',
            question: '碗里的冰块怎么了？', answer: '受热融化了', wrong: ['变得更硬了', '掉到地上了', '被露西吃掉了'],
            solution: '冰块在太阳下晒着，后来碗里只剩下水，说明冰块受热融化了。',
            hint: '想一想冰块遇到热会有什么变化。'
        },
        {
            level: 3, text: 'Dan picks a book from a shelf. A woman scans his card. She asks him to bring the book back next week.',
            question: '丹现在最可能在哪里？', answer: '图书馆', wrong: ['书店', '邮局', '电影院'],
            solution: '丹挑了一本书，工作人员扫了他的卡，还让他下周把书还回来。这很像在图书馆借书。',
            hint: '想想在哪儿拿走一本书，过些日子还要把它送回来。'
        },
        {
            level: 3, text: 'The red scarf is longer than the blue one. The yellow scarf is shorter than the blue one. May picks the longest scarf.',
            question: '梅选了哪条围巾？', answer: '红色的', wrong: ['蓝色的', '黄色的', '三条都没选'],
            solution: '红围巾比蓝围巾长，黄围巾又比蓝围巾短。梅要最长的那条，所以选了红色的。',
            hint: '把蓝围巾放在中间，找一找哪条比它更长。'
        },
        {
            level: 3, text: 'At noon, my shadow is short. By sunset, it stretches across the grass. I am still the same height.',
            question: '从中午到日落，发生了什么变化？', answer: '影子变长了', wrong: ['我长高了', '草地变小了', '影子消失了'],
            solution: '中午影子很短，日落时却伸到了草地另一头。我的身高没变，影子变长了。',
            hint: '比较 short 和 stretches across the grass 描述的样子。'
        },
        {
            level: 3, text: 'Three friends share a pizza. They each eat two slices. There are two slices left on the plate.',
            question: '没开吃之前，披萨一共切成了几片？', answer: '八片', wrong: ['四片', '六片', '十片'],
            solution: '三个朋友每人吃两片，一共吃了六片。加上盘子里剩的两片，原来有八片。',
            hint: 'each 表示每个人。先算吃掉的，再加上剩下的。'
        },
        {
            level: 3, text: 'I buy a ticket and find my seat. The lights go out. A cartoon starts on a huge screen, and I open my popcorn.',
            question: '我最可能要做什么？', answer: '看电影', wrong: ['乘火车', '看球赛', '坐飞机'],
            solution: '买票入座后，灯灭了，大屏幕开始播放动画片。我还带了爆米花，看来是来看电影的。',
            hint: '把大屏幕、动画片和爆米花这三条线索连起来。'
        },
        {
            level: 3, text: 'The wind blows my hat into a pond. I cannot reach it from the bank. Dad uses a long net to get it back.',
            question: '爸爸为什么要用长柄网？', answer: '帽子离岸太远', wrong: ['帽子破了', '风把网吹走了', '我想捕蝴蝶'],
            solution: 'from the bank 是从岸边。帽子离岸太远，伸手够不到，爸爸才用长柄网把它捞回来。',
            hint: '第二句中的 cannot reach 说明遇到了什么困难？'
        },
        {
            level: 3, text: 'A mouse wants the cheese on the top shelf. It climbs onto a stool, then a box. At last it can reach the cheese.',
            question: '老鼠爬上凳子后，接着爬到了哪里？', answer: '箱子上', wrong: ['地板上', '凳子下面', '窗台上'],
            solution: '老鼠先上了凳子，then a box 表示接着又爬到箱子上，终于够到了奶酪。',
            hint: 'then 是接下来的意思。找找这个词后面紧跟着什么。'
        },
        {
            level: 3, text: 'It rains at the park. The swings are wet, but the slide is dry. A wide roof covers only the slide.',
            question: '为什么秋千湿了，滑梯却是干的？', answer: '上面有顶棚', wrong: ['有人擦过秋千', '滑梯搬进屋了', '公园没有秋千'],
            solution: '只有滑梯上面有顶棚，雨水不容易落上去，所以秋千湿了，滑梯却是干的。',
            hint: '最后一句里的 only 说明哪样东西得到了特别的保护？'
        },
        {
            level: 3, text: 'A hen sits on an egg. One day a small crack appears. Then a tiny beak pokes through the shell.',
            question: '接下来最可能发生什么？', answer: '小鸡破壳而出', wrong: ['母鸡飞上屋顶', '蛋壳变得更厚', '蛋滚进河里'],
            solution: '蛋壳上有了裂缝，小尖嘴也伸了出来。这些迹象说明我们快要看到小鸡破壳而出了。',
            hint: '想想蛋壳里为什么会伸出一张小尖嘴。'
        },
        {
            level: 3, text: 'Molly leaves home at seven. The walk to school takes half an hour. Class begins at eight.',
            question: '莫莉走到学校后，离上课还有多久？', answer: '半小时', wrong: ['一小时', '两小时', '马上就上课'],
            solution: '七点出门，走半小时就到学校，那时是七点半。八点上课，所以还要等半小时。',
            hint: '先算到校时间，再和上课时间比较。'
        },
        {
            level: 3, text: 'Dad mixes flour, eggs and milk. He pours a little batter into a pan. When bubbles appear, he flips the pancake.',
            question: '爸爸看到什么才给薄饼翻面？', answer: '表面冒出小泡泡', wrong: ['面粉用完了', '牛奶洒出来了', '锅已经凉了'],
            solution: 'When bubbles appear 表示表面冒出小泡泡时，爸爸这才给薄饼翻面。',
            hint: '看看 when 后面写了什么变化。'
        },
        {
            level: 3, text: 'One train goes to the beach. The other goes to the mountains. We pack a bucket and a shovel to build sandcastles.',
            question: '我们应该坐哪一趟火车？', answer: '去海滩的那趟', wrong: ['去山区的那趟', '两趟都要坐', '两趟都不合适'],
            solution: '我们带上小桶和铲子，是要去堆沙堡，所以应该坐去海滩的那趟火车。',
            hint: '读读最后一句，我们带上小桶和铲子是为了做什么？'
        },
        {
            level: 3, text: 'The art club meets every Friday. Today is the day after the club meeting. We hang our paintings in the hall.',
            question: '大家星期几把画挂到大厅里？', answer: '星期六', wrong: ['星期四', '星期五', '星期日'],
            solution: '美术社每周五活动。the day after 表示后一天，所以挂画这天是星期六。',
            hint: '先找到社团活动的日子，再往后数一天。'
        },
        {
            level: 3, text: 'Ned lends his green pen to Kim. Kim gives it to Lee by mistake. Lee sees the name Ned on the pen and returns it.',
            question: '李怎么知道这支笔原来属于谁？', answer: '笔上写着名字', wrong: ['金告诉了他', '他认出了笔袋', '老师贴了通知'],
            solution: '笔上写着名字 Ned，李因此知道这支笔属于内德。',
            hint: '最后一句说李在笔上看到了什么？'
        },
        {
            level: 3, text: 'Our team needs one more goal to tie the game. Just before the whistle, Jo scores. The game ends with no more goals.',
            question: '比赛最后的结果如何？', answer: '两队打平', wrong: ['我们赢了一球', '我们输了一球', '我们输了两球'],
            solution: '我们只差一球就能追平，乔正好进了一球，后来没人再进球，所以两队打平。',
            hint: 'tie the game 表示追平比分。乔进球后还有人得分吗？'
        }
    ],

    cloze: [
        // 第一级：根据中文意思补全常用词。
        {
            level: 1, text: 'I have a red apple.', answer: 'red', wrong: ['blue', 'green', 'yellow'],
            meaning: '我有一个红苹果。', hint: '苹果前面少了一个表示颜色的词。'
        },
        {
            level: 1, text: 'The cat is under the bed.', answer: 'under', wrong: ['on', 'by', 'behind'],
            meaning: '猫在床底下。', hint: '想象小猫钻到了床的下方。'
        },
        {
            level: 1, text: 'I drink milk.', answer: 'milk', wrong: ['water', 'juice', 'tea'],
            meaning: '我喝牛奶。', hint: '这种白色的饮品来自奶牛。'
        },
        {
            level: 1, text: 'I see three birds.', answer: 'three', wrong: ['two', 'four', 'five'],
            meaning: '我看见三只鸟。', hint: '用英语从一数到三，听听最后一个数。'
        },
        {
            level: 1, text: 'The sun is hot.', answer: 'hot', wrong: ['cold', 'big', 'bright'],
            meaning: '太阳很热。', hint: '要选一个和 cold 意思相反的词。'
        },
        {
            level: 1, text: 'The duck can swim.', answer: 'swim', wrong: ['fly', 'run', 'jump'],
            meaning: '这只鸭子会游泳。', hint: '想想小鸭在水里划着脚前进的动作。'
        },
        {
            level: 1, text: 'This is my nose.', answer: 'nose', wrong: ['ear', 'mouth', 'hand'],
            meaning: '这是我的鼻子。', hint: '闻花香时会用到它。'
        },
        {
            level: 1, text: 'I like bananas.', answer: 'bananas', wrong: ['apples', 'pears', 'peaches'],
            meaning: '我喜欢香蕉。', hint: '选出那种黄色、弯弯的水果。'
        },
        {
            level: 1, text: 'I can sing.', answer: 'sing', wrong: ['read', 'write', 'dance'],
            meaning: '我会唱歌。', hint: '这个动作要用嗓子唱出旋律。'
        },
        {
            level: 1, text: 'My bag is big.', answer: 'big', wrong: ['small', 'heavy', 'blue'],
            meaning: '我的包很大。', hint: '找一个和 small 意思相反的词。'
        },
        {
            level: 1, text: 'Please sit down.', answer: 'down', wrong: ['up', 'here', 'still'],
            meaning: '请坐下。', hint: '站起来是 stand up，坐下时身体往哪个方向动？'
        },
        {
            level: 1, text: 'Open the door, please.', answer: 'door', wrong: ['window', 'book', 'box'],
            meaning: '请把门打开。', hint: '有人来敲门了，打开什么才能请他进来？'
        },
        {
            level: 1, text: 'A frog can jump.', answer: 'jump', wrong: ['swim', 'sing', 'sleep'],
            meaning: '青蛙会跳。', hint: '后腿一蹬，身体就离开了地面。选出这个动作。'
        },
        {
            level: 1, text: 'My socks are yellow.', answer: 'socks', wrong: ['shoes', 'gloves', 'pants'],
            meaning: '我的袜子是黄色的。', hint: '穿上鞋之前，脚上通常先穿什么？'
        },
        {
            level: 1, text: 'I see a white rabbit.', answer: 'rabbit', wrong: ['mouse', 'kitten', 'puppy'],
            meaning: '我看见一只白兔。', hint: '找找有长耳朵、走起路来一蹦一跳的动物。'
        },
        {
            level: 1, text: 'This lemon is sour.', answer: 'sour', wrong: ['sweet', 'salty', 'bitter'],
            meaning: '这个柠檬很酸。', hint: '想想咬一口柠檬，酸得眯起眼睛的感觉。'
        },
        {
            level: 1, text: 'I can draw a fish.', answer: 'draw', wrong: ['catch', 'feed', 'cook'],
            meaning: '我会画一条鱼。', hint: '手里拿着画笔，想把小鱼变到纸上。'
        },
        {
            level: 1, text: 'That train is long.', answer: 'long', wrong: ['short', 'fast', 'slow'],
            meaning: '那列火车很长。', hint: '这里说的是长度。车厢一节接一节，一眼望不到头。'
        },
        {
            level: 1, text: 'The baby has tiny feet.', answer: 'feet', wrong: ['ears', 'eyes', 'hands'],
            meaning: '宝宝的脚小小的。', hint: '一只脚叫 foot，两只脚的说法会变。'
        },
        {
            level: 1, text: 'I love my family.', answer: 'family', wrong: ['class', 'school', 'team'],
            meaning: '我爱我的家人。', hint: '想想全家福里都有谁。哪个词能把他们都包括进去？'
        },
        {
            level: 1, text: 'Please close the window.', answer: 'window', wrong: ['gate', 'box', 'book'],
            meaning: '请把窗户关上。', hint: '它装在墙上，打开就能让风吹进屋里。'
        },
        {
            level: 1, text: 'The bus is full.', answer: 'full', wrong: ['empty', 'new', 'clean'],
            meaning: '公交车坐满了人。', hint: '每个座位都有人，车里已经没有空位了。'
        },
        {
            level: 1, text: 'We play in the park.', answer: 'park', wrong: ['yard', 'room', 'sand'],
            meaning: '我们在公园里玩。', hint: '这里有草坪、小路，常常还有秋千和滑梯。'
        },
        {
            level: 1, text: 'My hands are clean.', answer: 'clean', wrong: ['dirty', 'cold', 'wet'],
            meaning: '我的双手很干净。', hint: '小手洗掉了泥巴。找找 dirty 的反义词。'
        },
        {
            level: 1, text: 'I hear a bird.', answer: 'hear', wrong: ['see', 'draw', 'feed'],
            meaning: '我听见了鸟叫声。', hint: '这个动作要用耳朵来完成。'
        },
        {
            level: 1, text: 'I need a towel.', answer: 'towel', wrong: ['comb', 'brush', 'cup'],
            meaning: '我需要一条毛巾。', hint: '洗完脸后，用什么把脸上的水擦干？'
        },
        {
            level: 1, text: 'A cow eats grass.', answer: 'grass', wrong: ['corn', 'rice', 'bread'],
            meaning: '牛吃草。', hint: '想想牧场上铺满地面的绿色植物。'
        },
        {
            level: 1, text: 'The toy is broken.', answer: 'broken', wrong: ['new', 'small', 'round'],
            meaning: '玩具坏了。', hint: '小车的轮子掉了，需要修一修。'
        },
        {
            level: 1, text: 'We eat lunch at noon.', answer: 'lunch', wrong: ['breakfast', 'dinner', 'fruit'],
            meaning: '我们在中午吃午饭。', hint: '找出早饭和晚饭之间的那一餐。'
        },
        {
            level: 1, text: 'I see five stars.', answer: 'five', wrong: ['six', 'seven', 'eight'],
            meaning: '我看见五颗星星。', hint: '伸出一只手，用英语数一数手指。'
        },

        // 第二级：在常见场景中练习搭配和词形。
        {
            level: 2, text: 'The boys are playing soccer.', answer: 'are', wrong: ['am', 'is', 'be'],
            meaning: '男孩们正在踢足球。', hint: 'boys 指不止一个男孩，想想 they 后面用哪个词。'
        },
        {
            level: 2, text: 'She has a little sister.', answer: 'has', wrong: ['have', 'having', 'is'],
            meaning: '她有一个妹妹。', hint: '说我有时用 I have，换成 she，表示有的词也要变。'
        },
        {
            level: 2, text: 'I brush my teeth every morning.', answer: 'teeth', wrong: ['hair', 'hands', 'ears'],
            meaning: '我每天早上刷牙。', hint: '一颗牙叫 tooth，刷牙时要刷很多颗。'
        },
        {
            level: 2, text: 'We go to school by bus.', answer: 'by', wrong: ['on', 'with', 'in'],
            meaning: '我们坐公交车上学。', hint: '表示出行方式时，这个词可以直接放在 bus 和 train 前。'
        },
        {
            level: 2, text: 'There is an egg on the plate.', answer: 'an', wrong: ['a', 'many', 'two'],
            meaning: '盘子里有一个鸡蛋。', hint: 'egg 的第一个音是元音，想一想表示一个时该用哪个词。'
        },
        {
            level: 2, text: 'My birthday is in June.', answer: 'in', wrong: ['on', 'at', 'to'],
            meaning: '我的生日在六月。', hint: '只说月份，没有说具体是哪一天。'
        },
        {
            level: 2, text: 'The baby is sleeping now.', answer: 'sleeping', wrong: ['sleep', 'sleeps', 'slept'],
            meaning: '宝宝现在正在睡觉。', hint: '看到 is 和 now，想想正在做的动作通常用什么结尾。'
        },
        {
            level: 2, text: 'I feel hungry after school.', answer: 'hungry', wrong: ['thirsty', 'cold', 'tired'],
            meaning: '放学后我觉得饿。', hint: '肚子咕咕叫，想找东西吃，这是什么感觉？'
        },
        {
            level: 2, text: 'These are my shoes.', answer: 'my', wrong: ['me', 'I', 'mine'],
            meaning: '这些是我的鞋。', hint: '表示我的，后面还紧跟着 shoes，要选能直接放在名词前的词。'
        },
        {
            level: 2, text: 'Can you help me, please?', answer: 'help', wrong: ['see', 'hear', 'find'],
            meaning: '请问你能帮帮我吗？', hint: '遇到难题时，你会请朋友搭把手。'
        },
        {
            level: 2, text: 'She wears a coat in winter.', answer: 'winter', wrong: ['spring', 'summer', 'fall'],
            meaning: '她在冬天穿大衣。', hint: '这是秋天过后、春天到来之前的季节。'
        },
        {
            level: 2, text: 'Turn left at the corner.', answer: 'left', wrong: ['right', 'around', 'back'],
            meaning: '在拐角处向左转。', hint: '指方向时，这个词和 right 正好相反。'
        },
        {
            level: 2, text: 'The bakery is between two shops.', answer: 'between', wrong: ['above', 'behind', 'near'],
            meaning: '面包店在两家商店之间。', hint: '一家商店在左边，另一家在右边，面包店在中间。'
        },
        {
            level: 2, text: 'My uncle fixes bikes on weekends.', answer: 'fixes', wrong: ['fix', 'fixing', 'sells'],
            meaning: '我叔叔周末修自行车。', hint: '说的是叔叔一个人的习惯。fix 用在这里，词尾要加两个字母。'
        },
        {
            level: 2, text: 'Please pass me the salt.', answer: 'pass', wrong: ['show', 'buy', 'sell'],
            meaning: '请把盐递给我。', hint: '餐桌上，想请身边的人把盐从他手里递到你手里。'
        },
        {
            level: 2, text: 'Our music class starts at nine.', answer: 'at', wrong: ['on', 'in', 'of'],
            meaning: '我们的音乐课九点开始。', hint: '这里说的是钟表上的具体时刻。'
        },
        {
            level: 2, text: 'We listen to a story after lunch.', answer: 'listen', wrong: ['look', 'speak', 'walk'],
            meaning: '午饭后我们听故事。', hint: '用耳朵认真听，这个动作常和后面的 to 搭配。'
        },
        {
            level: 2, text: 'The children are flying kites.', answer: 'flying', wrong: ['making', 'buying', 'painting'],
            meaning: '孩子们正在放风筝。', hint: '风筝已经飞上天了，想想英语里用哪个动作来描述放风筝。'
        },
        {
            level: 2, text: 'Please wait for me at the gate.', answer: 'for', wrong: ['on', 'to', 'of'],
            meaning: '请在大门口等我。', hint: '表示等待某人时，wait 和 me 中间要加一个词。'
        },
        {
            level: 2, text: 'Dad cuts the pear into pieces.', answer: 'pieces', wrong: ['slices', 'strips', 'bowls'],
            meaning: '爸爸把梨切成小块。', hint: '切好以后，一个完整的梨变成了许多小块。'
        },
        {
            level: 2, text: 'My sister reads every evening.', answer: 'reads', wrong: ['read', 'reading', 'reader'],
            meaning: '我姐姐每天晚上都看书。', hint: 'every evening 表示经常做的事。主语是姐姐一个人，动词词尾要变化。'
        },
        {
            level: 2, text: 'The little girl is afraid of spiders.', answer: 'afraid', wrong: ['proud', 'fond', 'full'],
            meaning: '小女孩害怕蜘蛛。', hint: '看见蜘蛛就想躲起来，选出表示这种感觉的词。'
        },
        {
            level: 2, text: 'We need two bottles of water.', answer: 'bottles', wrong: ['bottle', 'cups', 'drops'],
            meaning: '我们需要两瓶水。', hint: 'two 后面的容器名称要用复数，还要看清是瓶还是杯。'
        },
        {
            level: 2, text: 'This warm scarf belongs to her.', answer: 'her', wrong: ['she', 'hers', 'he'],
            meaning: '这条暖和的围巾属于她。', hint: 'to 后面表示她，要用和 me 作用相同的词。'
        },
        {
            level: 2, text: 'Anna practices the piano on Sundays.', answer: 'on', wrong: ['in', 'for', 'by'],
            meaning: '安娜每逢星期天练钢琴。', hint: '说星期几做某件事时，星期名称前通常用哪个词？'
        },
        {
            level: 2, text: 'We always wear helmets on our bikes.', answer: 'helmets', wrong: ['boots', 'scarves', 'watches'],
            meaning: '我们骑自行车时总是戴头盔。', hint: '找出骑车时能保护头部的装备。'
        },
        {
            level: 2, text: 'This suitcase is too heavy for me.', answer: 'heavy', wrong: ['light', 'small', 'old'],
            meaning: '这个行李箱对我来说太重了。', hint: '提起箱子很费力，这里说的是它的重量。'
        },
        {
            level: 2, text: 'Please put the toys back on the shelf.', answer: 'back', wrong: ['up', 'away', 'down'],
            meaning: '请把玩具放回架子上。', hint: '玩具原来就在架子上，哪个词表示回到原处？'
        },
        {
            level: 2, text: 'The farmer feeds the chickens daily.', answer: 'feeds', wrong: ['washes', 'counts', 'draws'],
            meaning: '农民每天给鸡喂食。', hint: '想想每天把谷粒撒给小鸡吃的动作。'
        },
        {
            level: 2, text: 'We buy fresh fruit at the market.', answer: 'market', wrong: ['cinema', 'station', 'pool'],
            meaning: '我们在市场买新鲜水果。', hint: '摊位排成一行，蔬菜水果摆满筐。找找这个地方的名称。'
        },

        // 第三级：通过时间、比较和前后句的关系选择用词。
        {
            level: 3, text: 'I put on my boots because it is raining.', answer: 'because', wrong: ['but', 'if', 'so'],
            meaning: '我穿上靴子，因为正在下雨。', hint: '后半句在解释我为什么穿靴子。'
        },
        {
            level: 3, text: 'Ben is taller than his friend Tom.', answer: 'taller', wrong: ['tall', 'tallest', 'shorter'],
            meaning: '本比他的朋友汤姆高。', hint: '看到 than 就知道在比较两个人，注意谁更高。'
        },
        {
            level: 3, text: 'We went to the zoo yesterday.', answer: 'went', wrong: ['go', 'goes', 'going'],
            meaning: '我们昨天去了动物园。', hint: 'yesterday 说明已经去过了，想想 go 的过去式。'
        },
        {
            level: 3, text: 'The blue bag is mine, and the red one is yours.', answer: 'yours', wrong: ['your', 'you', 'my'],
            meaning: '蓝色的包是我的，红色的是你的。', hint: '和 mine 一样，空格里的词要能单独表示物品属于谁。'
        },
        {
            level: 3, text: 'I wash my hands before I eat.', answer: 'before', wrong: ['after', 'while', 'until'],
            meaning: '我吃饭前洗手。', hint: '想一想，洗手和吃饭这两个动作哪个在前？'
        },
        {
            level: 3, text: 'Take an umbrella if it rains.', answer: 'if', wrong: ['but', 'so', 'because'],
            meaning: '如果下雨，就带一把伞。', hint: '还不知道会不会下雨，后半句提出了一个条件。'
        },
        {
            level: 3, text: 'I was reading when the bell rang.', answer: 'was', wrong: ['were', 'am', 'be'],
            meaning: '铃响的时候，我正在看书。', hint: 'rang 表示铃声已经响过。说过去正在做的事，还要看主语是 I。'
        },
        {
            level: 3, text: 'Sara can ride a bike, but she cannot swim.', answer: 'cannot', wrong: ['can', 'must', 'will'],
            meaning: '萨拉会骑自行车，但她不会游泳。', hint: 'but 前后形成转折，后半句要表示她还不会做这件事。'
        },
        {
            level: 3, text: 'There are fewer apples than oranges.', answer: 'fewer', wrong: ['more', 'many', 'much'],
            meaning: '苹果的数量比橙子少。', hint: '苹果可以一个一个数，要比较的是数量，而且苹果更少。'
        },
        {
            level: 3, text: 'How often do you play tennis?', answer: 'often', wrong: ['long', 'many', 'much'],
            meaning: '你多久打一次网球？', hint: '如果回答是每周两次，问的就是做这件事的频率。'
        },
        {
            level: 3, text: 'I want to learn how to skate.', answer: 'how', wrong: ['what', 'where', 'when'],
            meaning: '我想学怎样滑冰。', hint: '想学的是做这件事的方法，和时间、地点无关。'
        },
        {
            level: 3, text: 'Sam finished his homework, so he can play now.', answer: 'so', wrong: ['because', 'if', 'or'],
            meaning: '山姆做完了作业，所以现在可以玩了。', hint: '前半句说原因，后半句说接下来有什么结果。'
        },
        {
            level: 3, text: 'The soup is too hot to eat yet.', answer: 'too', wrong: ['very', 'much', 'enough'],
            meaning: '汤太烫了，还不能喝。', hint: '哪个词和后面的 to 搭配，表示程度过了头，暂时做不到？'
        },
        {
            level: 3, text: 'A blue whale is much larger than a seal.', answer: 'larger', wrong: ['large', 'largest', 'smaller'],
            meaning: '蓝鲸比海豹大得多。', hint: 'than 提醒我们在比较体型。想一想 large 表示更大时怎么变。'
        },
        {
            level: 3, text: 'I forgot my lunch, so Dad brought it to school.', answer: 'brought', wrong: ['bring', 'brings', 'bringing'],
            meaning: '我忘带午饭了，爸爸就把它送到了学校。', hint: 'forgot 说明事情已经发生，要选 bring 的过去式。'
        },
        {
            level: 3, text: 'We stayed inside until the storm ended.', answer: 'until', wrong: ['after', 'since', 'because'],
            meaning: '我们一直待在屋里，直到暴风雨结束。', hint: '这个词要标出待在屋里的结束时间。'
        },
        {
            level: 3, text: 'Would you like another slice of pizza?', answer: 'another', wrong: ['other', 'any', 'both'],
            meaning: '你想再来一片披萨吗？', hint: '已经吃过一片了，现在问还要不要再来一片。'
        },
        {
            level: 3, text: 'I found a coin while I was digging in the sand.', answer: 'while', wrong: ['after', 'before', 'unless'],
            meaning: '我正在挖沙的时候，发现了一枚硬币。', hint: '找到硬币的那一刻，挖沙的动作还在进行。'
        },
        {
            level: 3, text: 'The cake smells good, but it tastes awful.', answer: 'awful', wrong: ['delicious', 'sweet', 'fresh'],
            meaning: '蛋糕闻着香，吃起来却很难吃。', hint: 'but 表示转折。选一个表示味道很糟糕的词。'
        },
        {
            level: 3, text: 'We should speak quietly in the library.', answer: 'quietly', wrong: ['quiet', 'loudly', 'noisy'],
            meaning: '我们在图书馆里应该轻声说话。', hint: '要修饰说话的动作，还要表示声音很轻。'
        },
        {
            level: 3, text: 'Nina taught herself to play chess.', answer: 'herself', wrong: ['himself', 'myself', 'yourself'],
            meaning: '妮娜自学了国际象棋。', hint: '教的人和学的人都是妮娜。哪一个词表示她自己？'
        },
        {
            level: 3, text: 'Have you ever seen a shooting star?', answer: 'seen', wrong: ['see', 'saw', 'seeing'],
            meaning: '你曾经见过流星吗？', hint: 'Have you ever 后面要用 see 的过去分词。'
        },
        {
            level: 3, text: 'Please return this book by Friday.', answer: 'return', wrong: ['borrow', 'write', 'finish'],
            meaning: '请最迟在星期五归还这本书。', hint: '书已经借到手了，现在要把它交还给原来的主人。'
        },
        {
            level: 3, text: 'We missed the first train and caught the next one.', answer: 'caught', wrong: ['catch', 'catches', 'catching'],
            meaning: '我们错过了第一趟火车，赶上了下一趟。', hint: '前面的 missed 是过去式，后面也要用 catch 的过去式。'
        },
        {
            level: 3, text: 'The museum is closed every Monday.', answer: 'closed', wrong: ['open', 'busy', 'crowded'],
            meaning: '博物馆每周一闭馆。', hint: '周一去参观，会发现大门关着，游客不能进去。'
        },
        {
            level: 3, text: 'There is enough room for everyone in the tent.', answer: 'enough', wrong: ['little', 'no', 'less'],
            meaning: '帐篷里有足够的空间容纳所有人。', hint: '大家都能进去，说明空间够用。'
        },
        {
            level: 3, text: 'This is the most exciting part of the story.', answer: 'most', wrong: ['more', 'much', 'least'],
            meaning: '这是整个故事中最激动人心的部分。', hint: '这里和故事里的其他部分都比过了，要说最精彩的那一段。'
        },
        {
            level: 3, text: 'I will call you as soon as I arrive.', answer: 'soon', wrong: ['long', 'well', 'far'],
            meaning: '我一到就给你打电话。', hint: '到达后马上就打电话。两个 as 中间要填一个表示很快的词。'
        },
        {
            level: 3, text: 'The little bird can now fly without any help.', answer: 'without', wrong: ['with', 'for', 'from'],
            meaning: '这只小鸟现在不需要任何帮助就能飞了。', hint: '小鸟已经能独自飞行，哪个词表示没有？'
        },
        {
            level: 3, text: 'We planted trees to protect the riverbank.', answer: 'protect', wrong: ['cross', 'visit', 'reach'],
            meaning: '我们种树是为了保护河岸。', hint: '树根能抓住泥土，让河岸不容易被水冲走。'
        }
    ]
};

if (typeof module !== 'undefined') module.exports = EnglishReading;
