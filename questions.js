const QUESTIONS = [
 {
  "id": "1.7",
  "l": 1,
  "q": "For an autonomous hospital robot, which PEAS item is a performance measure?",
  "o": [
   "The robot camera",
   "Number of medications delivered correctly",
   "Hospital corridors",
   "Motorized wheels"
  ],
  "a": 1,
  "r": {
   "nov": 1,
   "rev": "L1 · Q7 · p.4"
  },
  "g": "",
  "w": "",
  "x": "عدد الأدوية اللي وصلت صح بيقيس النتيجة. الكاميرا بتلاحظ، والعجل بيتحرك، والممر جزء من البيئة."
 },
 {
  "id": "1.8",
  "l": 1,
  "q": "In a self-driving ambulance, a LiDAR scanner is classified as which PEAS component?",
  "o": [
   "Actuator",
   "Performance measure",
   "Sensor",
   "Environment"
  ],
  "a": 2,
  "r": {
   "nov": 2,
   "rev": "L1 · Q8 · p.4"
  },
  "g": "",
  "w": "",
  "x": "الـ LiDAR بيقيس المسافات ويدخلها للنظام، فوظيفته استشعار."
 },
 {
  "id": "1.9",
  "l": 1,
  "q": "A robot navigating among moving patients and staff operates in an environment that is:",
  "o": [
   "Static",
   "Dynamic",
   "Fully observable by definition",
   "Episodic by definition"
  ],
  "a": 1,
  "r": {
   "nov": 3,
   "rev": "L1 · Q9 · p.4"
  },
  "g": "",
  "w": "",
  "x": "المرضى والطاقم ممكن يتحركوا أثناء قرار الروبوت، فالبيئة متغيرة."
 },
 {
  "id": "1.10",
  "l": 1,
  "q": "An agent independently classifies each scanned X-ray without previous images affecting later decisions operates in a ____ environment.",
  "o": [
   "Sequential",
   "Dynamic",
   "Episodic",
   "Multi-agent"
  ],
  "a": 2,
  "r": {
   "nov": 4,
   "rev": "L1 · Q10 · p.4"
  },
  "g": "",
  "w": "",
  "x": "كل أشعة بتتصنف لوحدها. القرار ده مش بيغيّر نتيجة الأشعة اللي بعدها."
 },
 {
  "id": "nov5",
  "l": 1,
  "q": "The deterministic environment is one in which ____",
  "o": [
   "The agent receives no percepts",
   "Probability guides the next state",
   "The environment cannot change randomly",
   "The next state depends only on the current state and action"
  ],
  "a": 3,
  "r": {
   "nov": 5
  },
  "g": "",
  "w": "",
  "x": "التعريف الأدق إن الحالة الحالية مع الفعل بيحددوا حالة تالية واحدة. ثبات البيئة أثناء التفكير خاصية تانية."
 },
 {
  "id": "2.8",
  "l": 2,
  "q": "The ____ search can find the best depth limit by gradually increasing it until a goal is found.",
  "o": [
   "Depth-limited",
   "Iterative deepening",
   "Depth-first",
   "Bidirectional"
  ],
  "a": 1,
  "r": {
   "apr": 6,
   "rev": "L2 · Q8 · p.12",
   "nov": 6,
   "jan": 21,
   "bs": 6
  },
  "g": "",
  "w": "",
  "x": "البحث بالتعميق التكراري بيشغّل بحثًا محدود العمق بحدود 0 ثم 1 ثم 2 لحد ما يوصل."
 },
 {
  "id": "2.11",
  "l": 2,
  "q": "Which algorithm uses a FIFO frontier so the shallowest discovered node is expanded first?",
  "o": [
   "Breadth-first search",
   "Depth-first search",
   "Greedy search",
   "Hill climbing"
  ],
  "a": 0,
  "r": {
   "nov": 7,
   "rev": "L2 · Q11 · p.13"
  },
  "g": "",
  "w": "",
  "x": "الأقدم في الطابور هو أول واحد هيخرج. ده بيخلي البحث بالعرض يختار الأقل عمقًا."
 },
 {
  "id": "3.11",
  "l": 3,
  "q": "Which search selects a node using only h(n)?",
  "o": [
   "A* search",
   "Uniform-cost",
   "Iterative deepening",
   "Greedy best-first"
  ],
  "a": 3,
  "r": {
   "nov": 8,
   "rev": "L3 · Q11 · p.22"
  },
  "g": "",
  "w": "",
  "x": "لما ترتّب بالتخمين وحده بتختار العقدة اللي شكلها أقرب للهدف، وده Greedy."
 },
 {
  "id": "3.12",
  "l": 3,
  "q": "Which expression gives the A* priority value for a node n?",
  "o": [
   "f(n)=h(n)−g(n)",
   "f(n)=g(n)+h(n)",
   "f(n)=g(n)×h(n)",
   "f(n)=g(n) only"
  ],
  "a": 1,
  "r": {
   "nov": 9,
   "rev": "L3 · Q12 · p.22",
   "n24": 2,
   "s24": 2
  },
  "g": "",
  "w": "",
  "x": "الأولوية بتساوي اللي دفعته لحد دلوقتي زائد تقدير اللي باقي للوصول للهدف."
 },
 {
  "id": "2.12",
  "l": 2,
  "q": "____ means that the algorithm is guaranteed to find the best solution.",
  "o": [
   "Completeness",
   "Optimality",
   "Efficiency",
   "Complexity"
  ],
  "a": 1,
  "r": {
   "nov": 10,
   "rev": "L2 · Q12 · p.13",
   "m24": 19
  },
  "g": "",
  "w": "",
  "x": "كلمة best معناها أفضل حل متاح بحسب معيار التكلفة، وده تعريف الأمثلية."
 },
 {
  "id": "2.13",
  "l": 2,
  "q": "Using DFS from S with successors considered alphabetically, what is the order of visits until G is reached?",
  "o": [
   "S, B, D, G",
   "S, A, D, G",
   "S, A, C, F, G",
   "S, A, C, D, G"
  ],
  "a": 2,
  "r": {
   "nov": 11,
   "rev": "L2 · Q13 · p.13"
  },
  "g": "nov",
  "w": "",
  "x": "من S اختار A قبل B، وبعدها C قبل D، ومن C توصل لـ F ثم G."
 },
 {
  "id": "2.14",
  "l": 2,
  "q": "Using depth-limited search with limit 2, what is the order of visited nodes? (S is at depth 0)",
  "o": [
   "S, A, C, F, G",
   "S, B, D, F, G",
   "S, A, B, C, D, E",
   "S, A, C, D, B, E"
  ],
  "a": 3,
  "r": {
   "nov": 12,
   "rev": "L2 · Q14 · p.13"
  },
  "g": "nov",
  "w": "",
  "x": "عند العمق 2 افحص C وD من غير توسيع، وارجع لـ B. عدّي D لأنها اتزارت في نفس العمق، فاضل E بس."
 },
 {
  "id": "3.13",
  "l": 3,
  "q": "Using greedy best-first search from S, which sequence of nodes is selected until G?",
  "o": [
   "S, B, E, G",
   "S, A, C, F, G",
   "S, B, D, F, G",
   "S, A, D, G"
  ],
  "a": 0,
  "r": {
   "nov": 13,
   "rev": "L3 · Q13 · p.23"
  },
  "g": "nov",
  "w": "",
  "x": "الأصغر من S هو B بقيمة 6 ثم E بقيمة 3 ثم G بقيمة صفر."
 },
 {
  "id": "3.14",
  "l": 3,
  "q": "What is the total path cost using greedy best-first?",
  "o": [
   "A",
   "12",
   "11",
   "D"
  ],
  "a": 1,
  "r": {
   "nov": 14,
   "rev": "L3 · Q14 · p.23"
  },
  "g": "nov",
  "w": "",
  "x": "خد الحواف على طريق البحث الجشع S → B → E → G واجمع 5 + 4 + 3 = 12."
 },
 {
  "id": "3.15",
  "l": 3,
  "q": "After expanding S, what are the A* f-values of A and B?",
  "o": [
   "f(A)=8, f(B)=6",
   "f(A)=10, f(B)=11",
   "f(A)=2, f(B)=5",
   "f(A)=12, f(B)=10"
  ],
  "a": 1,
  "r": {
   "nov": 15,
   "rev": "L3 · Q15 · p.23"
  },
  "g": "nov",
  "w": "",
  "x": "عند A الناتج 2 + 8 = 10 وعند B الناتج 5 + 6 = 11."
 },
 {
  "id": "3.16",
  "l": 3,
  "q": "Using A*, which node is expanded immediately after A?",
  "o": [
   "C",
   "D",
   "B",
   "E"
  ],
  "a": 0,
  "r": {
   "nov": 16,
   "rev": "L3 · Q16 · p.23"
  },
  "g": "nov",
  "w": "",
  "x": "بعد A تبقى C بقيمة 2+3+5 = 10، بينما B=11 وD=12. الأصغر C."
 },
 {
  "id": "nov17",
  "l": 3,
  "q": "Using A*, with ties in f broken alphabetically, what is the order of visited nodes up to G?",
  "o": [
   "S, A, B, C, D, F, G",
   "S, B, D, F, G",
   "S, A, C, F, G",
   "S, A, B, E, G",
   "S, A, C, B, D, F, G"
  ],
  "a": 4,
  "r": {
   "nov": 17
  },
  "g": "nov",
  "w": "الاختيار E مضاف لأن ترتيب الزيارة الصحيح مش موجود في الورقة.",
  "x": "بعد A بيكون C=10 وB=11. بعد C بيتعادل B وF عند 11، فنزور B ونحسّن D إلى 11 قبل F. نختار F ثم G. الاختيار C بيوصف المسار النهائي فقط."
 },
 {
  "id": "nov18",
  "l": 3,
  "q": "Using A* search, which sequence of nodes is selected until G? Interpret the listed routes as the final path.",
  "o": [
   "S → B → D → F → G",
   "S → A → D → G",
   "S → A → C → F → G",
   "S → B → E → G"
  ],
  "a": 2,
  "r": {
   "nov": 18
  },
  "g": "nov",
  "w": "صياغة الأصل تحتمل الزيارة، لكن الاختيارات مسارات. هنا مطلوب المسار النهائي.",
  "x": "ارجع من G إلى الأب F ثم C ثم A ثم S. التكلفة 2 + 3 + 4 + 2 = 11. ترتيب الزيارة مختلف وبيشمل كمان B وD."
 },
 {
  "id": "3.17",
  "l": 3,
  "q": "Replace ONLY h(B) with 7. For node B, the heuristic is:",
  "o": [
   "Admissible and consistent",
   "Admissible but not consistent",
   "Consistent but not admissible",
   "Neither admissible nor consistent"
  ],
  "a": 1,
  "r": {
   "nov": 19,
   "rev": "L3 · Q17 · p.23"
  },
  "g": "nov",
  "w": "",
  "x": "أفضل طريق من B تكلفته 7 عبر D ثم F أو عبر E. التقدير الجديد 7 مقبول، لكن 7 > 2 + h(D) = 6 فمش متسق."
 },
 {
  "id": "3.18",
  "l": 3,
  "q": "Replace ONLY h(C) with 7. For node C, the heuristic is:",
  "o": [
   "Admissible and consistent",
   "Admissible but not consistent",
   "Consistent but not admissible",
   "Neither admissible nor consistent"
  ],
  "a": 3,
  "r": {
   "nov": 20,
   "rev": "L3 · Q18 · p.23"
  },
  "g": "nov",
  "w": "",
  "x": "المتبقي الحقيقي من C يساوي 4+2=6. التخمين 7 أكبر من 6 وكمان بيخالف شرط الحافة مع F."
 },
 {
  "id": "4.13",
  "l": 4,
  "q": "What is the value of MAX node D?",
  "o": [
   "-4",
   "0",
   "-9",
   "4"
  ],
  "a": 1,
  "r": {
   "nov": 21,
   "rev": "L4 · Q13 · p.33"
  },
  "g": "tn",
  "w": "",
  "x": "أكبر قيمة بين −4 وصفر و−9 هي صفر. خليك مركز مع الإشارة."
 },
 {
  "id": "4.14",
  "l": 4,
  "q": "What is the value of MIN node C?",
  "o": [
   "-3",
   "-7",
   "8",
   "5"
  ],
  "a": 0,
  "r": {
   "nov": 22,
   "rev": "L4 · Q14 · p.33"
  },
  "g": "tn",
  "w": "",
  "x": "احسب F وG أولًا. أكبر قيمتين في الفرعين هما −3 و8، والأصغر بينهم −3."
 },
 {
  "id": "4.15",
  "l": 4,
  "q": "What is the value of the root A?",
  "o": [
   "6",
   "-9",
   "0",
   "8"
  ],
  "a": 2,
  "r": {
   "nov": 23,
   "rev": "L4 · Q15 · p.33"
  },
  "g": "tn",
  "w": "",
  "x": "العقدة B قيمتها صفر وC قيمتها −3. الجذر يختار صفر."
 },
 {
  "id": "4.16",
  "l": 4,
  "q": "Which leaves are pruned in subtree B?",
  "o": [
   "0 and -9",
   "5, -7 and 3",
   "3",
   "-7 and 3"
  ],
  "a": 3,
  "r": {
   "nov": 24,
   "rev": "L4 · Q16 · p.33"
  },
  "g": "tn",
  "w": "",
  "x": "بعد D أصبح حد B العلوي صفرًا. أول ورقة تحت E قيمتها 5، فمش محتاج تقرأ −7 و3."
 },
 {
  "id": "4.17",
  "l": 4,
  "q": "Which leaves are pruned in subtree C?",
  "o": [
   "-4 and -3",
   "2, 8 and 5",
   "-3",
   "8 and 5"
  ],
  "a": 1,
  "r": {
   "nov": 25,
   "rev": "L4 · Q17 · p.33"
  },
  "g": "tn",
  "w": "",
  "x": "بعد الفرع الأيسر عند الجذر α=0. لما F ترجع −3، فرع C مش هيحسّن القرار، فنقطع G بكل أوراقه."
 },
 {
  "id": "6.5",
  "l": 6,
  "q": "Standard hill climbing stops when:",
  "o": [
   "It finds any unvisited state",
   "No neighboring state has a higher value",
   "The root node is reached",
   "Every state has been evaluated"
  ],
  "a": 1,
  "r": {
   "nov": 26,
   "rev": "L6 · Q5 · p.40"
  },
  "g": "",
  "w": "",
  "x": "بتوقف لما مفيش جار بيحسّن الدرجة الحالية."
 },
 {
  "id": "6.6",
  "l": 6,
  "q": "A plateau in the hill-climbing landscape is a region where:",
  "o": [
   "All states have different evaluations",
   "Neighboring states have equal evaluation values",
   "Only one global maximum is present",
   "Path costs are zero"
  ],
  "a": 1,
  "r": {
   "nov": 27,
   "rev": "L6 · Q6 · p.41"
  },
  "g": "",
  "w": "",
  "x": "الجزء الأفقي في الرسم معناه إن جيرانه بنفس التقييم."
 },
 {
  "id": "6.7",
  "l": 6,
  "q": "Which of the following is NOT a variant of hill climbing?",
  "o": [
   "Steepest-first",
   "Random-restart",
   "Stochastic",
   "First-choice"
  ],
  "a": 0,
  "r": {
   "nov": 28,
   "rev": "L6 · Q7 · p.41"
  },
  "g": "",
  "w": "",
  "x": "الأسماء التلاتة في سلايد المتغيرات هي Stochastic وFirst-choice وRandom-restart. الاسم المعتاد للأسلوب الأساسي هو Steepest-ascent."
 },
 {
  "id": "6.8",
  "l": 6,
  "q": "Hill climbing may fail to reach the global maximum because it:",
  "o": [
   "Must store all explored paths",
   "Always explores every successor chain",
   "Automatically backtracks",
   "May stop at a local maximum without considering distant states"
  ],
  "a": 3,
  "r": {
   "nov": 29,
   "rev": "L6 · Q8 · p.41"
  },
  "g": "",
  "w": "",
  "x": "الخوارزمية بتقارن بالجيران بس. ممكن تقف في قمة صغيرة وفيه قمة أعلى بعيد."
 },
 {
  "id": "nov30",
  "l": 6,
  "q": "Initial route 2 → 3 → 4 → 1. Which route is selected next by hill climbing? Swap adjacent cities and minimize the open route cost.",
  "o": [
   "3 → 2 → 4 → 1",
   "2 → 3 → 1 → 4",
   "1 → 3 → 4 → 2",
   "2 → 4 → 3 → 1"
  ],
  "a": 1,
  "r": {
   "nov": 30
  },
  "g": "tsp",
  "w": "افترضنا مسارًا مفتوحًا مثل مثال المحاضرة، وإلا تتغير المقارنة.",
  "x": "بنفس طريقة مثال المحاضرة 6، اجمع 3 حواف من غير الرجوع للبداية. تكلفة المسار الأصلي 22. تكاليف الجيران A وB وD هي 23 و16 و19. هنختار B لأن 13 + 2 + 1 = 16."
 },
 {
  "id": "1.11",
  "l": 1,
  "q": "In a robot designed to clean your house, which component of PEAS represents the robot's cleaning brushes?",
  "o": [
   "Performance measure",
   "Environment",
   "Actuators",
   "Sensors"
  ],
  "a": 2,
  "r": {
   "jan": 1,
   "rev": "L1 · Q11 · p.5",
   "bs": 1
  },
  "g": "",
  "w": "",
  "x": "الفرشة بتنفذ فعل التنظيف في العالم، فدي Actuator (أداة تنفيذ)."
 },
 {
  "id": "1.12",
  "l": 1,
  "q": "An autonomous taxi driver environment is a ____ environment.",
  "o": [
   "Episodic",
   "Static",
   "Stochastic",
   "Fully observable"
  ],
  "a": 2,
  "r": {
   "jan": 2,
   "rev": "L1 · Q12 · p.5",
   "bs": 2
  },
  "g": "",
  "w": "",
  "x": "في الشارع تصرفات السواقين مش مضمونة، فنتيجة نفس الفعل ممكن تختلف."
 },
 {
  "id": "1.14",
  "l": 1,
  "q": "____ are observations that allow the agent to infer the world state.",
  "o": [
   "Performance measure",
   "Actuators",
   "Environment",
   "Sensors"
  ],
  "a": 3,
  "r": {
   "jan": 20,
   "rev": "L1 · Q14 · p.5",
   "bs": 3,
   "jun": 1,
   "m23": 6,
   "m24": 6
  },
  "g": "",
  "w": "صياغة السؤال غير دقيقة، راجع الفرق بين الجهاز والإشارة.",
  "x": "المطلوب في مفتاح الورقة Sensors. بدقة، المستشعر هو الجهاز والملاحظة اللي بيستقبلها الوكيل اسمها Percept."
 },
 {
  "id": "1.13",
  "l": 1,
  "q": "If the next state of the environment is completely determined by the current state and the action executed by the agent then it is ____",
  "o": [
   "fully observable",
   "deterministic",
   "static",
   "sequential"
  ],
  "a": 1,
  "r": {
   "jan": 3,
   "rev": "L1 · Q13 · p.5",
   "bs": 4
  },
  "g": "",
  "w": "",
  "x": "لما الحالة الحالية والفعل يحددوا النتيجة بالكامل تبقى البيئة حتمية."
 },
 {
  "id": "bs5",
  "l": 1,
  "q": "Which of the following is an episodic environment?",
  "o": [
   "chess",
   "taxi driver",
   "spam filter",
   "tic-tac-toe"
  ],
  "a": 2,
  "r": {
   "bs": 5
  },
  "g": "",
  "w": "",
  "x": "كل رسالة بتتصنف لوحدها من غير تأثير على اللي بعدها، فالموقف مستقل."
 },
 {
  "id": "bs7",
  "l": 2,
  "q": "Which of the following search algorithms is an example of uninformed search?",
  "o": [
   "A* search",
   "Best-First Search",
   "Depth-First Search",
   "Greedy Best-First Search"
  ],
  "a": 2,
  "r": {
   "bs": 7,
   "jun": 3
  },
  "g": "",
  "w": "",
  "x": "الـ DFS بيعتمد على العمق من غير أي تخمين للهدف."
 },
 {
  "id": "2.2",
  "l": 2,
  "q": "Which data structure is used to implement Depth-First search?",
  "o": [
   "Stack",
   "Queue",
   "Heap",
   "All of them"
  ],
  "a": 0,
  "r": {
   "med": 8,
   "rev": "L2 · Q2 · p.11",
   "p1": 8,
   "bs": 8,
   "jun": 4
  },
  "g": "",
  "w": "",
  "x": "الـ Stack (مكدّس) بيطلع آخر عنصر دخل الأول، فتكمل في أعمق فرع."
 },
 {
  "id": "6.2",
  "l": 6,
  "q": "In hill climbing, a state is a local maximum if:",
  "o": [
   "It has a neighbor with a higher value",
   "It has no neighbor with a higher value",
   "It has no neighbor with a lower value",
   "It is the first state visited"
  ],
  "a": 1,
  "r": {
   "apr": 9,
   "rev": "L6 · Q2 · p.40",
   "bs": 9,
   "jun": 5
  },
  "g": "",
  "w": "",
  "x": "في التعظيم لو مفيش جار أعلى منك وصلت لقمة محلية، حتى لو فيه قمة أبعد أعلى."
 },
 {
  "id": "6.3",
  "l": 6,
  "q": "Which technique is commonly used to reduce getting stuck in local maxima?",
  "o": [
   "Depth-first search",
   "Random-restart",
   "Backtracking",
   "A* search"
  ],
  "a": 1,
  "r": {
   "apr": 10,
   "rev": "L6 · Q3 · p.40",
   "bs": 10
  },
  "g": "",
  "w": "",
  "x": "البداية العشوائية الجديدة ممكن تحطك في منطقة تؤدي لقمة مختلفة."
 },
 {
  "id": "bs11",
  "l": 6,
  "q": "A plateau in hill climbing is:",
  "o": [
   "A state that is worse than all neighbors",
   "The highest point globally among all neighbors",
   "A guaranteed sign of a local maximum",
   "A flat area where neighbor states have the same evaluation value"
  ],
  "a": 3,
  "r": {
   "bs": 11,
   "jun": 6
  },
  "g": "",
  "w": "",
  "x": "المنطقة المسطحة فيها الجيران بنفس قيمة دالة التقييم، فمفيش تحسن مباشر."
 },
 {
  "id": "6.4",
  "l": 6,
  "q": "Hill climbing can get stuck at a local maximum because it:",
  "o": [
   "Tries all paths before choosing",
   "Uses backtracking",
   "Never allows downward moves",
   "Stores all visited states"
  ],
  "a": 2,
  "r": {
   "apr": 12,
   "rev": "L6 · Q4 · p.40",
   "bs": 12
  },
  "g": "",
  "w": "",
  "x": "الخوارزمية العادية بترفض النزول، حتى لو النزول مؤقت وبعده قمة أعلى."
 },
 {
  "id": "6.9",
  "l": 6,
  "q": "In genetic algorithms, the Roulette Wheel algorithm performs the ____ operation.",
  "o": [
   "encoding",
   "selection",
   "evaluation",
   "crossover"
  ],
  "a": 1,
  "r": {
   "jan": 5,
   "rev": "L6 · Q9 · p.41",
   "bs": 13,
   "jun": 7
  },
  "g": "",
  "w": "",
  "x": "عجلة الروليت بتختار الآباء باحتمالات مرتبطة بنسبة اللياقة."
 },
 {
  "id": "6.10",
  "l": 6,
  "q": "____ is the genetic operator that introduces random changes in an individual's genetic material.",
  "o": [
   "Mutation",
   "Crossover",
   "Elitism",
   "Selection"
  ],
  "a": 0,
  "r": {
   "jan": 6,
   "rev": "L6 · Q10 · p.41",
   "bs": 14,
   "jun": 8
  },
  "g": "",
  "w": "",
  "x": "تغيير بت عشوائي اسمه Mutation (طفرة)، وبيزود تنوع السكان."
 },
 {
  "id": "6.11",
  "l": 6,
  "q": "____ is the genetic operator that combines genetic material from two parents to create offspring.",
  "o": [
   "Mutation",
   "Cross-over",
   "Encoding",
   "Selection"
  ],
  "a": 1,
  "r": {
   "jan": 7,
   "rev": "L6 · Q11 · p.41",
   "bs": 15,
   "jun": 9
  },
  "g": "",
  "w": "",
  "x": "دمج جزء من كل أب بيدي أبناء جدد بعملية Crossover (العبور)."
 },
 {
  "id": "bs16",
  "l": 6,
  "q": "A fitness function is used to:",
  "o": [
   "Encode chromosomes into bits",
   "Determine how good a solution/individual is",
   "Decide the population size",
   "Choose the crossover point only"
  ],
  "a": 1,
  "r": {
   "bs": 16,
   "jun": 10
  },
  "g": "",
  "w": "",
  "x": "دالة اللياقة بتحول جودة كل فرد لدرجة نقدر نقارن بيها الأفراد."
 },
 {
  "id": "bs17",
  "l": 6,
  "q": "Which is a correct order of the main GA steps (typical loop)?",
  "o": [
   "Mutation → Selection → Fitness → Crossover",
   "Crossover → Fitness → Mutation → Selection",
   "Selection → Mutation → Crossover → Fitness",
   "Fitness → Selection → Crossover → Mutation"
  ],
  "a": 3,
  "r": {
   "bs": 17,
   "jun": 11
  },
  "g": "",
  "w": "",
  "x": "بنقيّم الأفراد، نختار الآباء، ندمج الجينات ثم نعمل طفرات قبل الجيل التالي."
 },
 {
  "id": "bs18",
  "l": 6,
  "q": "Elitism means:",
  "o": [
   "Keeping the best individuals unchanged",
   "Only the best individuals reproduce",
   "Mutating the best individual every time",
   "Doing crossover only on low-fitness individuals"
  ],
  "a": 0,
  "r": {
   "bs": 18,
   "jun": 12
  },
  "g": "",
  "w": "",
  "x": "احتفظ بأفضل الأفراد زي ما هم عشان متفقدهمش في التعديلات العشوائية."
 },
 {
  "id": "7.2",
  "l": 7,
  "q": "A sentence is ____ if and only if it is true in every possible interpretation.",
  "o": [
   "Satisfiable",
   "Unsatisfiable",
   "Valid",
   "Invalid"
  ],
  "a": 2,
  "r": {
   "jan": 12,
   "rev": "L7 · Q2 · p.48",
   "bs": 22,
   "jun": 13
  },
  "g": "",
  "w": "",
  "x": "لو الجملة صحيحة في كل صفوف جدول الصدق فهي Valid (صادقة دائمًا)."
 },
 {
  "id": "bs23",
  "l": 7,
  "q": "The expression (A ∨ ¬A) is:",
  "o": [
   "valid",
   "invalid",
   "unsatisfiable",
   "None of the mentioned"
  ],
  "a": 0,
  "r": {
   "bs": 23,
   "jun": 14
  },
  "g": "",
  "w": "",
  "x": "مهما كانت قيمة A، واحدة من A أو نفيها هتكون صحيحة."
 },
 {
  "id": "bs24",
  "l": 7,
  "q": "Which is the most precise classification of (A ∧ ¬A)?",
  "o": [
   "Valid",
   "Invalid",
   "Unsatisfiable",
   "None of the mentioned"
  ],
  "a": 2,
  "r": {
   "bs": 24,
   "jun": 15
  },
  "g": "",
  "w": "",
  "x": "التناقض مش بس غير صالح في كل النماذج، ده مفيش ولا نموذج بيخليه صحيح. علشان كده اختار الوصف الأدق."
 },
 {
  "id": "bs25",
  "l": 7,
  "q": "The expression (A ⇒ B) is equivalent to ____",
  "o": [
   "B ∧ A",
   "¬A ∨ B",
   "B ∧ ¬A",
   "¬B ∨ A"
  ],
  "a": 1,
  "r": {
   "bs": 25
  },
  "g": "",
  "w": "",
  "x": "الشرط بيفشل فقط لما A صح وB غلط. نفي A أو تحقق B بيدي نفس جدول الصدق."
 },
 {
  "id": "bs26",
  "l": 7,
  "q": "What does the set {A, B} entail?",
  "o": [
   "B",
   "A ∧ B",
   "A ∨ B",
   "All of the mentioned"
  ],
  "a": 3,
  "r": {
   "bs": 26,
   "jun": 16
  },
  "g": "",
  "w": "",
  "x": "لما A وB صحيحتين، يبقى B صحيحة، والاقتران والفصل كمان صحيحين."
 },
 {
  "id": "bs27",
  "l": 7,
  "q": "What does the set {A ⇒ B} entail?",
  "o": [
   "B",
   "A ∧ B",
   "A ∨ ¬A",
   "None of the mentioned"
  ],
  "a": 2,
  "r": {
   "bs": 27,
   "jun": 17
  },
  "g": "",
  "w": "",
  "x": "الشرط وحده مش بيأكد إن B حصلت. لكن A أو نفيها صحيحة في أي نموذج."
 },
 {
  "id": "bs28",
  "l": 7,
  "q": "What does the set {A ∨ ¬A} entail?",
  "o": [
   "B",
   "A ∧ B",
   "A ∨ B",
   "None of the mentioned"
  ],
  "a": 3,
  "r": {
   "bs": 28,
   "jun": 18
  },
  "g": "",
  "w": "",
  "x": "القاعدة صادقة دايمًا. جرّب A وB الاتنين خطأ، هتلاقي أول 3 نتائج خاطئة رغم صحة القاعدة."
 },
 {
  "id": "bs29",
  "l": 8,
  "q": "Predicting whether an email is spam or not spam is which type of ML problem?",
  "o": [
   "Regression",
   "Classification",
   "Clustering",
   "Reinforcement learning"
  ],
  "a": 1,
  "r": {
   "bs": 29,
   "jun": 25
  },
  "g": "",
  "w": "",
  "x": "المطلوب اختيار فئة من اتنين، فده تصنيف ثنائي."
 },
 {
  "id": "bs30",
  "l": 8,
  "q": "Which of the following scenarios best fits unsupervised learning?",
  "o": [
   "Predicting future stock prices",
   "Predicting student grades",
   "Grouping customers by purchasing behavior",
   "Detecting the sentiment of product reviews"
  ],
  "a": 2,
  "r": {
   "bs": 30,
   "jun": 26
  },
  "g": "",
  "w": "",
  "x": "تجميع العملاء حسب التشابه من غير إجابات جاهزة مثال على Clustering (التجميع)."
 },
 {
  "id": "bs31",
  "l": 8,
  "q": "Which of the following is an example of a regression problem?",
  "o": [
   "Detecting whether a tumor is malignant or benign",
   "Sorting emails into folders",
   "Classifying handwritten digits (0–9)",
   "Predicting tomorrow's temperature"
  ],
  "a": 3,
  "r": {
   "bs": 31,
   "jun": 27
  },
  "g": "",
  "w": "",
  "x": "درجة الحرارة قيمة مستمرة. حتى الأرقام المكتوبة بخط اليد في الاختيار التاني فئات منفصلة."
 },
 {
  "id": "bs32",
  "l": 8,
  "q": "Which of the following is a categorical feature?",
  "o": [
   "Age",
   "Height",
   "Gender",
   "Temperature"
  ],
  "a": 2,
  "r": {
   "bs": 32,
   "jun": 28
  },
  "g": "",
  "w": "",
  "x": "الفئة هنا وصف من غير قيمة عددية مستمرة."
 },
 {
  "id": "bs33",
  "l": 8,
  "q": "A feature that can take an infinite number of possible values within a range is called a ____ feature.",
  "o": [
   "Discrete",
   "Continuous",
   "Nominal",
   "Ordinal"
  ],
  "a": 1,
  "r": {
   "bs": 33,
   "jun": 29
  },
  "g": "",
  "w": "",
  "x": "بين أي قيمتين في المدى ممكن توجد قيم تانية، فالمتغير مستمر."
 },
 {
  "id": "bs34",
  "l": 8,
  "q": "The feature \"Customer satisfaction rating: 1-3\" is best classified as a ____ feature.",
  "o": [
   "Discrete",
   "Continuous",
   "Nominal",
   "Ordinal"
  ],
  "a": 3,
  "r": {
   "bs": 34,
   "jun": 30
  },
  "g": "",
  "w": "",
  "x": "الرضا بيعبّر عن مستويات مترتبة. الأرقام بتحدد ترتيب الفئات."
 },
 {
  "id": "8.3",
  "l": 8,
  "q": "____ is a type of ML in which the agent interacts with an environment and learns through rewards or penalties.",
  "o": [
   "Supervised",
   "Unsupervised",
   "Reinforcement",
   "Semi-supervised"
  ],
  "a": 2,
  "r": {
   "jan": 19,
   "rev": "L8 · Q3 · p.55",
   "bs": 35,
   "jun": 31
  },
  "g": "",
  "w": "",
  "x": "التعلم بالتعزيز بيتعلم من مكافآت وعقوبات ناتجة عن تفاعله مع البيئة."
 },
 {
  "id": "bs36",
  "l": 8,
  "q": "Overfitting occurs when a model performs ____",
  "o": [
   "Well on both training and testing",
   "Well on training data but poorly on test",
   "Poorly on both training and testing",
   "Poorly on training data but well on test"
  ],
  "a": 1,
  "r": {
   "bs": 36,
   "jun": 32
  },
  "g": "",
  "w": "",
  "x": "أداء قوي على التدريب وضعيف على الاختبار معناه ضعف التعميم بسبب فرط التعلّم."
 },
 {
  "id": "bs37",
  "l": 8,
  "q": "What is the Euclidean distance between S (8, 3.2) and (2, 2.4)?",
  "o": [
   "√(36 + 0.64)",
   "√(36 + 0.16)",
   "√(64 + 0.64)",
   "√(64 + 0.16)"
  ],
  "a": 0,
  "r": {
   "bs": 37
  },
  "g": "students",
  "w": "",
  "x": "الفروق 6 و0.8، فالمسافة √(36 + 0.64) ≈ 6.053."
 },
 {
  "id": "bs38",
  "l": 8,
  "q": "What is the distance between S (8, 3.2) and (6, 3.0)?",
  "o": [
   "√(2 + 0.04)",
   "√(4 + 0.16)",
   "√(4 + 0.04)",
   "√(2 + 0.16)"
  ],
  "a": 2,
  "r": {
   "bs": 38
  },
  "g": "students",
  "w": "",
  "x": "مربع فرق الساعات 4 ومربع فرق المعدل 0.04، فالمسافة ≈ 2.010."
 },
 {
  "id": "bs39",
  "l": 8,
  "q": "What is the distance between S (8, 3.2) and (10, 3.6)?",
  "o": [
   "√(4 + 0.04)",
   "√(4 + 0.16)",
   "√(2 + 0.16)",
   "√(2 + 0.04)"
  ],
  "a": 1,
  "r": {
   "bs": 39
  },
  "g": "students",
  "w": "",
  "x": "الفروق 2 و0.4، فالمسافة √4.16 ≈ 2.040."
 },
 {
  "id": "bs40",
  "l": 8,
  "q": "What is the distance between S (8, 3.2) and (9, 2.8)?",
  "o": [
   "√(0 + 0.04)",
   "√(1 + 0.04)",
   "√(0 + 0.16)",
   "√(1 + 0.16)"
  ],
  "a": 3,
  "r": {
   "bs": 40
  },
  "g": "students",
  "w": "",
  "x": "فرق الساعات 1 وفرق المعدل 0.4، فالمسافة √1.16 ≈ 1.077."
 },
 {
  "id": "bs41",
  "l": 8,
  "q": "Using K = 1, what grade will Student S be predicted to get?",
  "o": [
   "A",
   "B",
   "C",
   "No prediction"
  ],
  "a": 0,
  "r": {
   "bs": 41
  },
  "g": "students",
  "w": "",
  "x": "أقرب طالب هو (7,3.3) بمسافة √1.01 ≈ 1.005، ودرجته A."
 },
 {
  "id": "bs42",
  "l": 8,
  "q": "Using K = 3, what grade will Student S be predicted to get?",
  "o": [
   "A",
   "B",
   "C",
   "No prediction"
  ],
  "a": 1,
  "r": {
   "bs": 42
  },
  "g": "students",
  "w": "",
  "x": "أقرب تلاتة بالترتيب A ثم B ثم B. الأغلبية B حتى لو الأقرب وحده A."
 },
 {
  "id": "bs43",
  "l": 8,
  "q": "What is the formula to calculate Precision?",
  "o": [
   "TP / (TP + FP)",
   "TP / (TP + FN)",
   "TN / (TN + FP)",
   "(TP + TN) / (TP + FP + FN + TN)"
  ],
  "a": 0,
  "r": {
   "bs": 43,
   "jun": 33
  },
  "g": "",
  "w": "",
  "x": "الـ Precision نسبة الصحيح من كل المتوقع إيجابيًا. المقام TP + FP."
 },
 {
  "id": "bs44",
  "l": 8,
  "q": "What is the formula to calculate Recall?",
  "o": [
   "TP / (TP + FP)",
   "TP / (TP + FN)",
   "TN / (TN + FP)",
   "(TP + TN) / (TP + FP + FN + TN)"
  ],
  "a": 1,
  "r": {
   "bs": 44,
   "jun": 34
  },
  "g": "",
  "w": "",
  "x": "الـ Recall نسبة المكتشف من كل الإيجابيين الحقيقيين. المقام TP + FN."
 },
 {
  "id": "bs45",
  "l": 8,
  "q": "The false positive (FP) value is the number of cases where the model predicts ____ and the actual is ____",
  "o": [
   "Negative, Negative",
   "Negative, Positive",
   "Positive, Positive",
   "Positive, Negative"
  ],
  "a": 3,
  "r": {
   "bs": 45,
   "jun": 35
  },
  "g": "",
  "w": "",
  "x": "رتّبها زي السؤال. التوقع إيجابي والحقيقة سلبية."
 },
 {
  "id": "bs46",
  "l": 8,
  "q": "The false negative value is ____",
  "o": [
   "8",
   "3",
   "2",
   "17"
  ],
  "a": 2,
  "r": {
   "bs": 46,
   "jun": 36
  },
  "g": "tumor",
  "w": "",
  "x": "دور على صف Malignant الحقيقي وعمود Benign المتوقع. التقاطع يساوي 2."
 },
 {
  "id": "bs47",
  "l": 8,
  "q": "What is the Accuracy of the model?",
  "o": [
   "0.667",
   "0.889",
   "0.727",
   "0.833"
  ],
  "a": 3,
  "r": {
   "bs": 47,
   "jun": 37
  },
  "g": "tumor",
  "w": "",
  "x": "اجمع القطر الصحيح واقسم على الكل. (8 + 17) ÷ 30 ≈ 0.833."
 },
 {
  "id": "bs48",
  "l": 8,
  "q": "What is the Precision of the model?",
  "o": [
   "0.667",
   "0.889",
   "0.727",
   "0.8"
  ],
  "a": 2,
  "r": {
   "bs": 48,
   "jun": 38
  },
  "g": "tumor",
  "w": "",
  "x": "اقسم 8 على مجموع عمود Malignant. الناتج 8/11 ≈ 0.727."
 },
 {
  "id": "bs49",
  "l": 8,
  "q": "What is the Recall of the model?",
  "o": [
   "0.667",
   "0.8",
   "0.727",
   "0.833"
  ],
  "a": 1,
  "r": {
   "bs": 49,
   "jun": 39
  },
  "g": "tumor",
  "w": "",
  "x": "اقسم 8 على مجموع صف Malignant. الناتج 8/10 = 0.8."
 },
 {
  "id": "bs50",
  "l": 8,
  "q": "What is the F1-score of the model?",
  "o": [
   "0.707",
   "0.889",
   "0.761",
   "0.818"
  ],
  "a": 2,
  "r": {
   "bs": 50,
   "jun": 40
  },
  "g": "tumor",
  "w": "",
  "x": "بالتعويض 2TP / (2TP + FP + FN) = 16/21 ≈ 0.7619. بالتقريب 0.762، وأقرب اختيار في الورقة 0.761."
 },
 {
  "id": "1.1",
  "l": 1,
  "q": "In a PEAS description for a vacuum drone that cleans ceilings, the Performance measure would include:",
  "o": [
   "Number of walls detected",
   "Amount of dust removed per minute",
   "Battery model",
   "Height of the ceiling"
  ],
  "a": 1,
  "r": {
   "med": 1,
   "rev": "L1 · Q1 · p.3",
   "apr": 1,
   "p1": 1
  },
  "g": "",
  "w": "",
  "x": "المقياس بيقولك الروبوت نجح قد إيه. كمية التراب اللي شالها في الدقيقة بتقيس الإنجاز والسرعة مع بعض."
 },
 {
  "id": "1.2",
  "l": 1,
  "q": "In a delivery drone, which PEAS component represents the GPS receiver?",
  "o": [
   "Performance measure",
   "Environment",
   "Actuators",
   "Sensors"
  ],
  "a": 3,
  "r": {
   "med": 2,
   "rev": "L1 · Q2 · p.4",
   "apr": 2,
   "p1": 2
  },
  "g": "",
  "w": "",
  "x": "الـ GPS بيستقبل بيانات عشان يعرف موقع الدرون. أي جهاز بيدخل معلومة للوكيل يبقى Sensor (مستشعر)."
 },
 {
  "id": "1.3",
  "l": 1,
  "q": "A vacuum-cleaner robot operating while people walk around is typically a ____ environment.",
  "o": [
   "Static",
   "Deterministic",
   "Dynamic",
   "Episodic"
  ],
  "a": 2,
  "r": {
   "med": 3,
   "rev": "L1 · Q3 · p.4",
   "apr": 3,
   "p1": 3
  },
  "g": "",
  "w": "",
  "x": "الناس بتتحرك والروبوت لسه بيقرر. لو البيئة بتتغير أثناء التفكير فهي Dynamic (متغيرة)."
 },
 {
  "id": "1.4",
  "l": 1,
  "q": "A face recognition agent that labels each face independently is a ____ environment.",
  "o": [
   "Episodic",
   "Sequential",
   "Partially observable",
   "Multi-agent"
  ],
  "a": 0,
  "r": {
   "med": 4,
   "rev": "L1 · Q4 · p.4",
   "apr": 4,
   "p1": 4
  },
  "g": "",
  "w": "",
  "x": "كل صورة مستقلة. تصنيف الوش الحالي ملوش تأثير على القرار اللي بعده، وده معنى Episodic (مواقف مستقلة)."
 },
 {
  "id": "1.5",
  "l": 1,
  "q": "A deterministic environment is one in which:",
  "o": [
   "The environment cannot change randomly",
   "The next state depends only on the current state and action",
   "Probability guides the next state",
   "The agent receives no percepts"
  ],
  "a": 1,
  "r": {
   "med": 5,
   "rev": "L1 · Q5 · p.4",
   "apr": 5,
   "p1": 5
  },
  "g": "",
  "w": "",
  "x": "التعريف الأدق إن الحالة الحالية مع الفعل بيحددوا حالة تالية واحدة. ثبات البيئة أثناء التفكير خاصية تانية."
 },
 {
  "id": "2.1",
  "l": 2,
  "q": "Which of the following search algorithms is an example of uninformed search?",
  "o": [
   "A* search",
   "Depth-First Search (DFS)",
   "Best-First Search",
   "Greedy search"
  ],
  "a": 1,
  "r": {
   "med": 7,
   "rev": "L2 · Q1 · p.11",
   "apr": 7,
   "jan": 18,
   "p1": 7
  },
  "g": "",
  "w": "",
  "x": "الـ DFS بيمشي في أعمق فرع متاح من غير تقدير المسافة المتبقية للهدف."
 },
 {
  "id": "2.9",
  "l": 2,
  "q": "Which data structure is used to implement Breadth-First search?",
  "o": [
   "Stack",
   "Queue",
   "Heap",
   "All of them"
  ],
  "a": 1,
  "r": {
   "apr": 8,
   "rev": "L2 · Q9 · p.12"
  },
  "g": "",
  "w": "",
  "x": "الـ Queue (طابور) بيخرج الأقدم الأول، فبتخلص المستوى قبل ما تنزل للي بعده."
 },
 {
  "id": "med11",
  "l": 3,
  "q": "What conditions must the heuristic satisfy to guarantee A* search optimality?",
  "o": [
   "Admissibility",
   "Consistency",
   "Both A and B",
   "None of the mentioned"
  ],
  "a": 2,
  "r": {
   "med": 11,
   "apr": 11,
   "p1": 11
  },
  "g": "",
  "w": "الصياغة عامة. التصحيح هنا حسب مفتاح الملف.",
  "x": "مفتاح الميد اختار الاتنين. في بحث الشجرة يكفي عدم المبالغة، ومع إغلاق العقد دون إعادة فتحها يكفي الاتساق لأنه يضمن عدم المبالغة عند h(G)=0."
 },
 {
  "id": "6.1",
  "l": 6,
  "q": "In local search, a plateau is a region where ____",
  "o": [
   "local maximum exists",
   "terminal state exists",
   "neighboring states have equal value",
   "global maximum exists"
  ],
  "a": 2,
  "r": {
   "med": 13,
   "rev": "L6 · Q1 · p.40",
   "apr": 13,
   "p1": 13
  },
  "g": "",
  "w": "",
  "x": "الـ Plateau منطقة مسطحة. مفيش فرق في قيمة التقييم بين الجيران، فالاتجاه الأفضل مش واضح."
 },
 {
  "id": "2.10",
  "l": 2,
  "q": "Using DFS, what is the order of visited nodes until the goal is reached?",
  "o": [
   "S, A, D, E, F, G",
   "S, D, E, F, G",
   "S, A, B, C, E, F, G",
   "S, A, B, E, F, G"
  ],
  "a": 2,
  "r": {
   "apr": 14,
   "rev": "L2 · Q10 · p.12"
  },
  "g": "apr",
  "w": "",
  "x": "بعد S وA وB، تزور C وتلاقي الفرع مقفول، فترجع لـ B وتكمل E ثم F ثم G. في المسار النهائي احذف C."
 },
 {
  "id": "3.5",
  "l": 3,
  "q": "Using Greedy Best-First Search, what is the order of visited nodes until the goal?",
  "o": [
   "S, D, E, F, G",
   "S, D, A, E, F, G",
   "S, D, A",
   "S, A, D, E, F, G"
  ],
  "a": 0,
  "r": {
   "apr": 15,
   "rev": "L3 · Q5 · p.21"
  },
  "g": "apr",
  "w": "",
  "x": "التخمينات على الطريق المختار 9 ثم 7 ثم 3.5 ثم صفر. كل مرة بنختار أقل h في القائمة."
 },
 {
  "id": "3.6",
  "l": 3,
  "q": "Using Greedy Best-First Search, which node is expanded immediately after S?",
  "o": [
   "A",
   "B",
   "D",
   "E"
  ],
  "a": 2,
  "r": {
   "apr": 16,
   "rev": "L3 · Q6 · p.21"
  },
  "g": "apr",
  "w": "",
  "x": "التخمين عند D يساوي 9 وعند A يساوي 10. البحث الجشع بيتجاهل تكلفة الحافة."
 },
 {
  "id": "3.7",
  "l": 3,
  "q": "In A*, what are the f-values of nodes A and D when first generated from S?",
  "o": [
   "f(A)=10, f(D)=9",
   "f(A)=13, f(D)=13",
   "f(A)=3, f(D)=4",
   "f(A)=11, f(D)=11"
  ],
  "a": 1,
  "r": {
   "apr": 17,
   "rev": "L3 · Q7 · p.21"
  },
  "g": "apr",
  "w": "",
  "x": "اجمع تكلفة الوصول والتخمين. f(A)=3+10=13 وf(D)=4+9=13."
 },
 {
  "id": "3.8",
  "l": 3,
  "q": "Using A* and ties broken left-to-right, which node is expanded immediately after S?",
  "o": [
   "A",
   "B",
   "D",
   "E"
  ],
  "a": 0,
  "r": {
   "apr": 18,
   "rev": "L3 · Q8 · p.22"
  },
  "g": "apr",
  "w": "التعادل هنا حسب ترتيب الأبناء A قبل D في الشيت.",
  "x": "الاتنين قيمتهم 13. حسب ترتيب الرسم في الشيت بنعتبر A الأول عند التعادل."
 },
 {
  "id": "apr19",
  "l": 3,
  "q": "Using A*, what is the order of expanded nodes until the goal is selected? Break ties in order of insertion, generating A before D.",
  "o": [
   "S, A, B, C, E, F, G",
   "S, A, B, E, F, G",
   "S, D, E, F, G",
   "S, A, D, E, F, G",
   "S, A, D, B, E, F, G"
  ],
  "a": 4,
  "r": {
   "apr": 19
  },
  "g": "apr",
  "w": "الورقة لم تحدد كل التعادلات. أضفنا قاعدة الأقدم والاختيار E. بالتعادل الأبجدي الترتيب S A B D E F G.",
  "x": "من S كل من A وD قيمته 13. بعد A بنختار D الأقدم، وبعدها B قبل E بنفس القاعدة. تكلفة C مع التخمين 15 فبنختار F ثم G بقيمة 13.5. المسار S → D → E → F → G."
 },
 {
  "id": "3.9",
  "l": 3,
  "q": "Using A*, what final path is returned?",
  "o": [
   "S A D E F G",
   "S D E F G",
   "S A B E F G",
   "S A B C"
  ],
  "a": 1,
  "r": {
   "apr": 20,
   "rev": "L3 · Q9 · p.22"
  },
  "g": "apr",
  "w": "",
  "x": "التكلفة من S عن طريق D أقل من المرور على A. عند تحسين E بنحدّث الأب، فنرجع من G إلى F ثم E ثم D ثم S، والتكلفة 13.5."
 },
 {
  "id": "4.7",
  "l": 4,
  "q": "The minimax value of node E is:",
  "o": [
   "2",
   "5",
   "3",
   "7"
  ],
  "a": 2,
  "r": {
   "apr": 21,
   "rev": "L4 · Q7 · p.32"
  },
  "g": "ta",
  "w": "",
  "x": "العقدة E من نوع MAX، فتختار 3 من 2 و3."
 },
 {
  "id": "4.8",
  "l": 4,
  "q": "The minimax value of node C is:",
  "o": [
   "0",
   "4",
   "5",
   "2"
  ],
  "a": 0,
  "r": {
   "apr": 22,
   "rev": "L4 · Q8 · p.32"
  },
  "g": "ta",
  "w": "",
  "x": "الابن G قيمته صفر والابن H قيمته 5. أقلهم عند C يساوي صفر."
 },
 {
  "id": "4.9",
  "l": 4,
  "q": "The minimax value of node B is:",
  "o": [
   "2",
   "5",
   "7",
   "3"
  ],
  "a": 3,
  "r": {
   "apr": 23,
   "rev": "L4 · Q9 · p.32"
  },
  "g": "ta",
  "w": "",
  "x": "تحت B عندك E=3 وF=7، فـ MIN تختار 3."
 },
 {
  "id": "4.10",
  "l": 4,
  "q": "The minimax value of node A is:",
  "o": [
   "0",
   "2",
   "3",
   "7"
  ],
  "a": 2,
  "r": {
   "apr": 24,
   "rev": "L4 · Q10 · p.32"
  },
  "g": "ta",
  "w": "",
  "x": "قيم الأبناء B=3 وC=0 وD=2. أعلى قيمة مضمونة للجذر هي 3."
 },
 {
  "id": "4.11",
  "l": 4,
  "q": "Which move should MAX choose from the root A?",
  "o": [
   "A→B",
   "A→C",
   "A→D",
   "A→H"
  ],
  "a": 0,
  "r": {
   "apr": 25,
   "rev": "L4 · Q11 · p.32"
  },
  "g": "ta",
  "w": "",
  "x": "أكبر قيمة جاية من B، لأن 3 أكبر من 0 و2."
 },
 {
  "id": "4.12",
  "l": 4,
  "q": "Using alpha-beta, which subtree can be pruned after evaluating G=0 under C?",
  "o": [
   "I",
   "H",
   "O",
   "D"
  ],
  "a": 1,
  "r": {
   "apr": 26,
   "rev": "L4 · Q12 · p.32"
  },
  "g": "ta",
  "w": "",
  "x": "بعد B بقى α=3. عند C أول ابن رجع صفر، فـ β=0 ونقدر نتخطى H بالكامل."
 },
 {
  "id": "3.10",
  "l": 3,
  "q": "The heuristic {h(A)=4, h(B)=1, h(G)=0} is:",
  "o": [
   "Consistent but not admissible",
   "admissible but not consistent",
   "admissible and consistent",
   "Not admissible and not consistent"
  ],
  "a": 1,
  "r": {
   "apr": 30,
   "rev": "L3 · Q10 · p.22"
  },
  "g": "hb",
  "w": "",
  "x": "التقديرات لا تتجاوز 5 و3، لكن على الحافة A → B شرط الاتساق مكسور لأن 4 > 2 + 1."
 },
 {
  "id": "1.6",
  "l": 1,
  "q": "In the ____ agent, goals alone are not enough to generate high-quality behavior in most environments.",
  "o": [
   "Reflex",
   "Planning",
   "Goal-based",
   "Cost-based"
  ],
  "a": 3,
  "r": {
   "med": 6,
   "rev": "L1 · Q6 · p.4",
   "p1": 6
  },
  "g": "",
  "w": "",
  "x": "لو طريقين بيوصلوا لنفس الهدف، لازم تقارن الزمن أو التكلفة. عشان كده محتاج مقياس منفعة أو تكلفة."
 },
 {
  "id": "3.1",
  "l": 3,
  "q": "A* search combines ____",
  "o": [
   "uniform-cost and breadth-first search",
   "greedy search and iterative deepening",
   "breadth-first search and iterative deepening",
   "uniform-cost and greedy search"
  ],
  "a": 3,
  "r": {
   "med": 9,
   "rev": "L3 · Q1 · p.20",
   "jan": 4,
   "p1": 9
  },
  "g": "",
  "w": "",
  "x": "خوارزمية A* بتجمع التكلفة الفعلية g اللي بيستخدمها UCS والتخمين h اللي بيستخدمه Greedy."
 },
 {
  "id": "3.2",
  "l": 3,
  "q": "Greedy Best-First Search uses the evaluation function:",
  "o": [
   "f(n) = g(n)",
   "f(n) = h(n)",
   "f(n) = g(n) + h(n)",
   "f(n) = h(n) − g(n)"
  ],
  "a": 1,
  "r": {
   "med": 10,
   "rev": "L3 · Q2 · p.20",
   "p1": 10,
   "m23": 18
  },
  "g": "",
  "w": "",
  "x": "البحث الجشع بيختار أقل تقدير متبقّي h، مهما كانت تكلفة الوصول للعقدة."
 },
 {
  "id": "2.3",
  "l": 2,
  "q": "____ means that the algorithm is guaranteed to find a solution when there is one.",
  "o": [
   "Completeness",
   "Optimality",
   "Time complexity",
   "Space complexity"
  ],
  "a": 0,
  "r": {
   "med": 12,
   "rev": "L2 · Q3 · p.11",
   "jan": 24,
   "p1": 12
  },
  "g": "",
  "w": "",
  "x": "لو عندك ضمان تلاقي حل لما يكون موجود، دي Completeness (الاكتمال). ضمان أفضل حل اسمه Optimality."
 },
 {
  "id": "2.4",
  "l": 2,
  "q": "What is g(n) at the start node S?",
  "o": [
   "9",
   "7",
   "0",
   "10"
  ],
  "a": 2,
  "r": {
   "med": 14,
   "rev": "L2 · Q4 · p.11",
   "p1": 14
  },
  "g": "med",
  "w": "",
  "x": "القيمة g هي اللي دفعته من البداية. عند S لسه متحركتش، حتى لو h(S)=9."
 },
 {
  "id": "2.5",
  "l": 2,
  "q": "What is the actual cost from S → B?",
  "o": [
   "7",
   "2",
   "9",
   "11"
  ],
  "a": 1,
  "r": {
   "med": 15,
   "rev": "L2 · Q5 · p.12",
   "p1": 15
  },
  "g": "med",
  "w": "",
  "x": "اقرأ الرقم على الحافة من S إلى B وهو 2. الرقم 7 عند B تقدير المتبقي."
 },
 {
  "id": "2.6",
  "l": 2,
  "q": "Using Depth-First search, what is the sequence of visited nodes (expanded alphabetically)?",
  "o": [
   "SCG",
   "SBCDEG",
   "SBCD",
   "SBEFG"
  ],
  "a": 3,
  "r": {
   "med": 16,
   "rev": "L2 · Q6 · p.12",
   "p1": 16
  },
  "g": "med",
  "w": "",
  "x": "ابدأ بـ B، ثم E. عند E اختار F قبل G أبجديًا، ومنها وصل لـ G."
 },
 {
  "id": "med17",
  "l": 2,
  "q": "Using depth-limited search with limit = 2, what is the sequence of visited nodes? Start at depth 0. Visit successors alphabetically.",
  "o": [
   "SCG",
   "SBCD",
   "SBECD",
   "SBEFG",
   "SBECG"
  ],
  "a": 4,
  "r": {
   "med": 17,
   "p1": 17
  },
  "g": "med",
  "w": "الاختيار E مضاف للتصحيح. المفتاح المرفق مختلف.",
  "x": "وصلنا لـ E عند العمق 2 فرجعنا. من C تقدر تزور G عند العمق 2 وتختبر الهدف قبل القطع. المفتاح المرفق اختار C، لكنه فوت الحافة C → G."
 },
 {
  "id": "2.7",
  "l": 2,
  "q": "Using uniform-cost search, what is the sequence of visited nodes?",
  "o": [
   "SBCDEG",
   "SCBEDFG",
   "SBCD",
   "SBEG"
  ],
  "a": 1,
  "r": {
   "med": 18,
   "rev": "L2 · Q7 · p.12",
   "p1": 18
  },
  "g": "med",
  "w": "",
  "x": "رتّب حسب g. بعد S هنختار C=1 ثم B=2 ثم E=9. عند التكلفة 10 يسبق D العقدة F أبجديًا، ثم G=11."
 },
 {
  "id": "3.3",
  "l": 3,
  "q": "Using Greedy Best-First search, what is the sequence of visited nodes?",
  "o": [
   "SCG",
   "SBCDEG",
   "SBCD",
   "SBEG"
  ],
  "a": 3,
  "r": {
   "med": 19,
   "rev": "L3 · Q3 · p.20",
   "p1": 19
  },
  "g": "med",
  "w": "",
  "x": "عند التعادل بين B وD بقيمة 7 نختار B أبجديًا. بعدها E ثم G لأن التخمين بيقل إلى 1 ثم 0."
 },
 {
  "id": "med20",
  "l": 3,
  "q": "Using A* search, what is the sequence of visited nodes? Break ties alphabetically.",
  "o": [
   "SCG",
   "SBCDEG",
   "SBCD",
   "SBECFG"
  ],
  "a": 3,
  "r": {
   "med": 20,
   "p1": 20
  },
  "g": "med",
  "w": "استخدمنا h(E)=1 كما في صورة الورقة وحل ملف التدريب. في رسم الشيت h(E)=2، وساعتها الترتيب الأبجدي S B C E F G.",
  "x": "بعد S بنختار B بقيمة 9، ثم E بقيمة 10. بعدها C وF وG قيمتهم 11، فنفك التعادل أبجديًا. المسار النهائي S → B → E → G وتكلفته 11."
 },
 {
  "id": "4.1",
  "l": 4,
  "q": "The minimax value of node B is:",
  "o": [
   "3",
   "2",
   "1",
   "6"
  ],
  "a": 2,
  "r": {
   "med": 21,
   "rev": "L4 · Q1 · p.31",
   "p1": 21
  },
  "g": "tm",
  "w": "",
  "x": "العقدة B بتلعب MIN، فاختار أصغر ورقة من 3 و2 و1."
 },
 {
  "id": "4.2",
  "l": 4,
  "q": "The minimax value of node C is:",
  "o": [
   "7",
   "8",
   "9",
   "6"
  ],
  "a": 0,
  "r": {
   "med": 22,
   "rev": "L4 · Q2 · p.31",
   "p1": 22
  },
  "g": "tm",
  "w": "",
  "x": "العقدة C بتقلل المكسب. أصغر قيمة بين 7 و8 و9 هي 7."
 },
 {
  "id": "4.3",
  "l": 4,
  "q": "The minimax value of node D is:",
  "o": [
   "4",
   "5",
   "6",
   "7"
  ],
  "a": 0,
  "r": {
   "med": 23,
   "rev": "L4 · Q3 · p.31",
   "p1": 23
  },
  "g": "tm",
  "w": "",
  "x": "تحت D القيم 4 و6 و5، وأصغرهم 4."
 },
 {
  "id": "4.4",
  "l": 4,
  "q": "The minimax value of node A is:",
  "o": [
   "4",
   "5",
   "6",
   "7"
  ],
  "a": 3,
  "r": {
   "med": 24,
   "rev": "L4 · Q4 · p.31",
   "p1": 24
  },
  "g": "tm",
  "w": "",
  "x": "بعد حساب B=1 وC=7 وD=4، الجذر MAX هياخد الأكبر وهو 7."
 },
 {
  "id": "4.5",
  "l": 4,
  "q": "What move will be selected by MAX using minimax?",
  "o": [
   "A",
   "B",
   "C",
   "D"
  ],
  "a": 2,
  "r": {
   "med": 25,
   "rev": "L4 · Q5 · p.31",
   "p1": 25
  },
  "g": "tm",
  "w": "",
  "x": "قارن الفروع الثلاثة. C تضمن 7 مقابل 1 و4 للفرعين الباقيين."
 },
 {
  "id": "4.6",
  "l": 4,
  "q": "The nodes that alpha-beta prunes are:",
  "o": [
   "F and G",
   "I and J",
   "L and M",
   "I, J, L, and M"
  ],
  "a": 2,
  "r": {
   "med": 26,
   "rev": "L4 · Q6 · p.31",
   "p1": 26
  },
  "g": "tm",
  "w": "",
  "x": "بعد C وصل α إلى 7. أول ورقة عند D قيمتها 4 فبقى β ≤ α، اقطع L وM."
 },
 {
  "id": "3.4",
  "l": 3,
  "q": "The heuristic h(A)=4, h(B)=3, h(G)=0 is:",
  "o": [
   "Consistent but not admissible",
   "admissible but not consistent",
   "admissible and consistent",
   "Not admissible and not consistent"
  ],
  "a": 2,
  "r": {
   "med": 30,
   "rev": "L3 · Q4 · p.21",
   "p1": 27
  },
  "g": "ha",
  "w": "",
  "x": "أقل تكلفة من A هي 5 ومن B هي 3. كمان 4 ≤ 2 + 3 و4 ≤ 6 و3 ≤ 3. يبقى التقدير مقبول ومتسق."
 },
 {
  "id": "jun2",
  "l": 1,
  "q": "Which of the following is a dynamic environment?",
  "o": [
   "Chess",
   "Taxi driver",
   "Spam filter",
   "Tic-tac-toe"
  ],
  "a": 1,
  "r": {
   "jun": 2
  },
  "g": "",
  "w": "",
  "x": "حركة الطريق مستمرة حتى أثناء تفكير السائق، فالبيئة متغيرة."
 },
 {
  "id": "jun19",
  "l": 8,
  "q": "____ are the input variables or attributes used by the model to make predictions.",
  "o": [
   "Features",
   "Labels",
   "Models",
   "Training set"
  ],
  "a": 0,
  "r": {
   "jun": 19
  },
  "g": "",
  "w": "",
  "x": "الخصائص هي اللي بتدخل للنموذج زي الساعات والمعدل. الدرجة اللي بيتوقعها هي الهدف."
 },
 {
  "id": "jun20",
  "l": 8,
  "q": "____ is a subset of the data used to evaluate the model’s final performance.",
  "o": [
   "Features",
   "Training set",
   "Testing set",
   "Measure matrix"
  ],
  "a": 2,
  "r": {
   "jun": 20
  },
  "g": "",
  "w": "",
  "x": "بنحجز بيانات اختبار بعيد عن التدريب وضبط المعاملات عشان نقيس التعميم في الآخر."
 },
 {
  "id": "8.1",
  "l": 8,
  "q": "To predict continuous values, ____ can be used as a machine learning model.",
  "o": [
   "Classification",
   "Regression",
   "Clustering",
   "None of the mentioned"
  ],
  "a": 1,
  "r": {
   "jan": 15,
   "rev": "L8 · Q1 · p.55",
   "jun": 21
  },
  "g": "",
  "w": "",
  "x": "لو الناتج عدد مستمر زي سعر أو حرارة، فالمسألة Regression (انحدار)."
 },
 {
  "id": "8.2",
  "l": 8,
  "q": "Which type of machine learning requires labeled data?",
  "o": [
   "Unsupervised",
   "Reinforcement",
   "Supervised",
   "Semi-supervised"
  ],
  "a": 2,
  "r": {
   "jan": 17,
   "rev": "L8 · Q2 · p.55",
   "jun": 22
  },
  "g": "",
  "w": "",
  "x": "التعلم الخاضع للإشراف بيتدرب على أمثلة ومعاها الإجابات الصحيحة."
 },
 {
  "id": "jun23",
  "l": 8,
  "q": "Teaching the model to recognize patterns and make predictions based on input features is known as ____",
  "o": [
   "Data acquisition",
   "Model training",
   "Model testing",
   "Model deployment"
  ],
  "a": 1,
  "r": {
   "jun": 23
  },
  "g": "",
  "w": "",
  "x": "مرحلة تعديل النموذج عشان يتعلم العلاقات من الأمثلة هي التدريب."
 },
 {
  "id": "8.5",
  "l": 8,
  "q": "In binary classification, what is a false positive?",
  "o": [
   "Correctly predicting negative",
   "Predicting positive when it is actually negative",
   "Correctly predicting positive",
   "Predicting negative when it is actually positive"
  ],
  "a": 1,
  "r": {
   "jan": 23,
   "rev": "L8 · Q5 · p.55",
   "jun": 24
  },
  "g": "",
  "w": "",
  "x": "كلمة Positive تعني التوقع إيجابي، وFalse معناها التوقع غلط، فالحقيقة سلبية."
 },
 {
  "id": "6.12",
  "l": 6,
  "q": "State 1 is ____",
  "o": [
   "Local maximum",
   "Global maximum",
   "Plateau",
   "Fixed state"
  ],
  "a": 1,
  "r": {
   "jan": 8,
   "rev": "L6 · Q12 · p.41"
  },
  "g": "hill",
  "w": "",
  "x": "النقطة 1 أعلى نقطة في الرسم كله، فهي القمة العامة."
 },
 {
  "id": "6.13",
  "l": 6,
  "q": "State 2 is ____",
  "o": [
   "Local maximum",
   "Global maximum",
   "Plateau",
   "Fixed state"
  ],
  "a": 0,
  "r": {
   "jan": 9,
   "rev": "L6 · Q13 · p.42"
  },
  "g": "hill",
  "w": "",
  "x": "النقطة 2 أعلى من جيرانها لكن أقل من النقطة 1، فهي قمة محلية."
 },
 {
  "id": "6.14",
  "l": 6,
  "q": "State 3 is ____",
  "o": [
   "Local maximum",
   "Global maximum",
   "Plateau",
   "Fixed state"
  ],
  "a": 2,
  "r": {
   "jan": 10,
   "rev": "L6 · Q14 · p.42"
  },
  "g": "hill",
  "w": "",
  "x": "النقطة 3 على سطح أفقي. الوصف المتاح Plateau، وبالتحديد كتف له مخرج لأعلى."
 },
 {
  "id": "7.1",
  "l": 7,
  "q": "In the knowledge-based agent, the operation ____ adds a new sentence to the knowledge base.",
  "o": [
   "Infer",
   "Tell",
   "Ask",
   "Query"
  ],
  "a": 1,
  "r": {
   "jan": 11,
   "rev": "L7 · Q1 · p.48"
  },
  "g": "",
  "w": "",
  "x": "عملية TELL بتضيف جملة للقاعدة، وASK بتسأل عن معلومة."
 },
 {
  "id": "7.3",
  "l": 7,
  "q": "A sentence is ____ if it is true in no interpretation.",
  "o": [
   "Satisfiable",
   "Unsatisfiable",
   "Valid",
   "Invalid"
  ],
  "a": 1,
  "r": {
   "jan": 13,
   "rev": "L7 · Q3 · p.49"
  },
  "g": "",
  "w": "",
  "x": "لو مفيش أي توزيع قيم يحققها فهي Unsatisfiable (مستحيلة التحقق)."
 },
 {
  "id": "7.4",
  "l": 7,
  "q": "A knowledge-based agent includes a knowledge base and ____",
  "o": [
   "an inference system",
   "a search system",
   "a location system",
   "an approval system"
  ],
  "a": 0,
  "r": {
   "jan": 14,
   "rev": "L7 · Q4 · p.49"
  },
  "g": "",
  "w": "",
  "x": "قاعدة المعرفة بتخزن الجمل. نظام الاستدلال بيستنتج منها جمل جديدة."
 },
 {
  "id": "6.15",
  "l": 6,
  "q": "Hill-Climbing often gets stuck for:",
  "o": [
   "Local maxima or minima",
   "Shoulders",
   "Plateaux",
   "All of the mentioned"
  ],
  "a": 3,
  "r": {
   "jan": 16,
   "rev": "L6 · Q15 · p.42"
  },
  "g": "",
  "w": "",
  "x": "القمة المحلية والسطح المستوي والكتف ممكن يوقفوا البحث اللي بيشترط تحسّنًا فوريًا."
 },
 {
  "id": "8.4",
  "l": 8,
  "q": "What is the main goal of a classification model?",
  "o": [
   "To predict continuous values",
   "To assign labels to categories",
   "To reduce dimensionality",
   "To group similar points into clusters"
  ],
  "a": 1,
  "r": {
   "jan": 22,
   "rev": "L8 · Q4 · p.55"
  },
  "g": "",
  "w": "",
  "x": "التصنيف بيختار فئة محددة لكل مثال، زي مزعج أو عادي."
 },
 {
  "id": "2.15",
  "l": 2,
  "q": "____ determines how much memory is needed to perform the search.",
  "o": [
   "Completeness",
   "Optimality",
   "Time complexity",
   "Space complexity"
  ],
  "a": 3,
  "r": {
   "jan": 25,
   "rev": "L2 · Q15 · p.13"
  },
  "g": "",
  "w": "",
  "x": "عدد العقد اللي لازم تفضل مخزنة في نفس اللحظة بيقيس تعقيد المساحة."
 },
 {
  "id": "1.15",
  "l": 1,
  "q": "Taxi-driving actions such as choosing steering angles make the environment:",
  "o": [
   "Discrete",
   "Deterministic",
   "Fully observable",
   "Continuous"
  ],
  "a": 3,
  "r": {
   "practice": 1,
   "rev": "L1 · Q15 · p.5"
  },
  "g": "",
  "w": "",
  "x": "زاوية الدركسيون ممكن تاخد قيم بينية كتير على مدى مستمر."
 },
 {
  "id": "1.16",
  "l": 1,
  "q": "Which pair of capabilities is added in the Total Turing Test?",
  "o": [
   "Computer vision and robotics",
   "NLP and knowledge representation",
   "Automated reasoning and machine learning",
   "Machine learning and NLP"
  ],
  "a": 0,
  "r": {
   "practice": 2,
   "rev": "L1 · Q16 · p.5"
  },
  "g": "",
  "w": "",
  "x": "الاختبار الكامل بيضيف إدراك الأشياء بالنظر والتعامل المادي معاها، فمحتاج رؤية حاسوبية وروبوتات."
 },
 {
  "id": "1.17",
  "l": 1,
  "q": "In Searle's Chinese Room argument, the position that a machine only simulates the ability to understand Chinese is called:",
  "o": [
   "Total AI",
   "Weak AI",
   "Rational AI",
   "Strong AI"
  ],
  "a": 1,
  "r": {
   "practice": 3,
   "rev": "L1 · Q17 · p.5"
  },
  "g": "",
  "w": "",
  "x": "في تجربة الغرفة الصينية، تقليد الإجابات بالقواعد يمثل Weak AI. الفهم الحقيقي ادعاء أقوى."
 },
 {
  "id": "1.18",
  "l": 1,
  "q": "A rational agent is an agent that:",
  "o": [
   "behaves exactly like a human, including mistakes",
   "acts to achieve its goals optimally given available information and resources",
   "always selects the lowest immediate cost action",
   "never makes mistakes because it knows the complete state"
  ],
  "a": 1,
  "r": {
   "practice": 4,
   "rev": "L1 · Q18 · p.5"
  },
  "g": "",
  "w": "",
  "x": "العقلانية معناها تعظيم الأداء المتوقع في حدود المعلومات والموارد المتاحة للوكيل."
 },
 {
  "id": "1.19",
  "l": 1,
  "q": "Which of the following is a performance measure of a spam filter?",
  "o": [
   "Minimizing false positives and false negatives",
   "Incoming messages and account information",
   "Marking messages as spam or deleting them",
   "The user's email account and server"
  ],
  "a": 0,
  "r": {
   "practice": 5,
   "rev": "L1 · Q19 · p.5"
  },
  "g": "",
  "w": "",
  "x": "نجاح فلتر البريد بيتقاس بعدد أخطائه في الاتجاهين، حجب رسالة سليمة أو تمرير رسالة مزعجة."
 },
 {
  "id": "1.20",
  "l": 1,
  "q": "In the PEAS description of a part-picking robot, the jointed arm and hand are the:",
  "o": [
   "Sensors",
   "Environment",
   "Performance measure",
   "Actuators"
  ],
  "a": 3,
  "r": {
   "practice": 6,
   "rev": "L1 · Q20 · p.6"
  },
  "g": "",
  "w": "",
  "x": "الذراع واليد بيغيروا مكان القطعة فعليًا، فهما أدوات تنفيذ."
 },
 {
  "id": "1.21",
  "l": 1,
  "q": "Which of the following environments is the most clearly partially observable?",
  "o": [
   "A tic-tac-toe game on a visible grid",
   "An automated taxi driving among other cars",
   "A chess game where both players see the board",
   "A crossword puzzle"
  ],
  "a": 1,
  "r": {
   "practice": 7,
   "rev": "L1 · Q21 · p.6"
  },
  "g": "",
  "w": "",
  "x": "العربية شايفة الطريق لكن متعرفش نوايا السواقين، فالملاحظة جزئية."
 },
 {
  "id": "1.22",
  "l": 1,
  "q": "Which of the following environments is stochastic?",
  "o": [
   "The vacuum-cleaner world",
   "Backgammon",
   "A game of chess",
   "A crossword puzzle"
  ],
  "a": 1,
  "r": {
   "practice": 8,
   "rev": "L1 · Q22 · p.6"
  },
  "g": "",
  "w": "",
  "x": "رمية النرد عنصر عشوائي في الطاولة بيغيّر النتيجة."
 },
 {
  "id": "1.23",
  "l": 1,
  "q": "Chess played with a clock is classified as:",
  "o": [
   "Semi-dynamic",
   "Episodic",
   "Fully dynamic",
   "Fully static"
  ],
  "a": 0,
  "r": {
   "practice": 9,
   "rev": "L1 · Q23 · p.6"
  },
  "g": "",
  "w": "",
  "x": "وضع القطع ثابت وقت التفكير لكن الساعة بتأثر على الأداء. دي بيئة شبه متغيرة."
 },
 {
  "id": "1.24",
  "l": 1,
  "q": "Which agent type decides based on the hypothesized consequences of its actions, and needs a model of how the world evolves?",
  "o": [
   "Reflex agent",
   "Random agent",
   "Interface agent",
   "Planning agent"
  ],
  "a": 3,
  "r": {
   "practice": 10,
   "rev": "L1 · Q24 · p.6"
  },
  "g": "",
  "w": "",
  "x": "وكيل التخطيط بيستخدم نموذج يتنبأ بنتيجة كل حركة قبل تنفيذها."
 },
 {
  "id": "1.25",
  "l": 1,
  "q": "Whether the rules of the environment (transition model and rewards) are known is strictly a property of:",
  "o": [
   "The number of agents",
   "The physical environment itself",
   "The size of the state space",
   "The agent's state of knowledge"
  ],
  "a": 3,
  "r": {
   "practice": 11,
   "rev": "L1 · Q25 · p.6"
  },
  "g": "",
  "w": "",
  "x": "معروف أو مجهول بيوصف معرفة الوكيل بقوانين العالم، حتى لو بيشوف الحالة كاملة."
 },
 {
  "id": "1.26",
  "l": 1,
  "q": "A crossword puzzle solver works in an environment that is ____",
  "o": [
   "Static",
   "Stochastic",
   "Semi-dynamic",
   "Dynamic"
  ],
  "a": 0,
  "r": {
   "rev": "L1 · Q26 · p.6",
   "own": "L1 · Q26"
  },
  "g": "",
  "w": "",
  "x": "الكلمات المتقاطعة بتفضل زي ما هي وإنت بتفكر، بافتراض إن مفيش مؤقت."
 },
 {
  "id": "1.27",
  "l": 1,
  "q": "Which of the following is an example of an interface agent?",
  "o": [
   "A warehouse robot",
   "A part-picking robot",
   "A recommender system",
   "An autonomous taxi"
  ],
  "a": 2,
  "r": {
   "rev": "L1 · Q27 · p.6",
   "own": "L1 · Q27"
  },
  "g": "",
  "w": "",
  "x": "نظام التوصيات بيتعامل مع المستخدم من خلال الواجهة ويقترح محتوى مناسب."
 },
 {
  "id": "1.28",
  "l": 1,
  "q": "An agent that chooses its action based only on the current percept, ignoring future consequences, is a ____ agent.",
  "o": [
   "Planning",
   "Utility-based",
   "Goal-based",
   "Reflex"
  ],
  "a": 3,
  "r": {
   "rev": "L1 · Q28 · p.7",
   "own": "L1 · Q28",
   "m23": 9,
   "m24": 9
  },
  "g": "",
  "w": "",
  "x": "الوكيل الانعكاسي البسيط بيطبّق قاعدة على المدخل الحالي من غير تخطيط للمستقبل."
 },
 {
  "id": "1.29",
  "l": 1,
  "q": "For an intelligent tutoring system, which item is the BEST performance measure?",
  "o": [
   "The keyboard used by the student",
   "The screen that shows exercises",
   "The set of students",
   "The students' improvement in test scores"
  ],
  "a": 3,
  "r": {
   "rev": "L1 · Q29 · p.7",
   "own": "L1 · Q29"
  },
  "g": "",
  "w": "",
  "x": "تحسن درجات الطلبة بيوضح مدى نجاح التدريس. الأجهزة بتحدد إزاي النظام بيتفاعل."
 },
 {
  "id": "1.30",
  "l": 1,
  "q": "Which capability is NOT required by the original (not total) Turing Test?",
  "o": [
   "Natural language processing",
   "Machine learning",
   "Knowledge representation",
   "Robotics"
  ],
  "a": 3,
  "r": {
   "rev": "L1 · Q30 · p.7",
   "own": "L1 · Q30"
  },
  "g": "",
  "w": "",
  "x": "الاختبار النصي بيتطلب لغة ومعرفة واستدلال وتعلم. الروبوتات مطلوبة في النسخة الكاملة."
 },
 {
  "id": "2.16",
  "l": 2,
  "q": "Which of the following is NOT part of the formal definition of a search problem?",
  "o": [
   "Path cost",
   "Initial state",
   "Heuristic function",
   "Transition model"
  ],
  "a": 2,
  "r": {
   "practice": 12,
   "rev": "L2 · Q16 · p.13"
  },
  "g": "",
  "w": "",
  "x": "وصف المشكلة فيه بداية وأفعال وانتقال واختبار هدف وتكلفة. دالة التخمين إضافة للبحث الموجّه."
 },
 {
  "id": "2.17",
  "l": 2,
  "q": "In the 8-puzzle formulation, the actions are defined as:",
  "o": [
   "Swapping any two tiles",
   "Moving the blank left, right, up, or down",
   "Rotating a row",
   "Placing a tile at random"
  ],
  "a": 1,
  "r": {
   "practice": 13,
   "rev": "L2 · Q17 · p.14"
  },
  "g": "",
  "w": "",
  "x": "بتحرك الخانة الفاضية لمكان ملاصق أفقي أو رأسي لو الحركة مسموحة."
 },
 {
  "id": "2.18",
  "l": 2,
  "q": "In the general search algorithm, the frontier (fringe) holds:",
  "o": [
   "Goal states found so far",
   "Nodes already expanded",
   "Only nodes on the final path",
   "Nodes generated but not yet expanded"
  ],
  "a": 3,
  "r": {
   "practice": 14,
   "rev": "L2 · Q18 · p.14"
  },
  "g": "",
  "w": "",
  "x": "الـ Frontier هي قائمة الانتظار للعقد اللي اتولدت ولسه دورها مجاش. بعد التوسيع بتروح لـ Explored."
 },
 {
  "id": "2.19",
  "l": 2,
  "q": "Breadth-first search keeps its frontier as a:",
  "o": [
   "FIFO queue",
   "Priority queue by g(n)",
   "LIFO stack",
   "Priority queue by h(n)"
  ],
  "a": 0,
  "r": {
   "practice": 15,
   "rev": "L2 · Q19 · p.14"
  },
  "g": "",
  "w": "",
  "x": "فكرة FIFO إن اللي دخل الأول يخرج الأول، وده ترتيب البحث بالعرض."
 },
 {
  "id": "2.20",
  "l": 2,
  "q": "Which resource is the bigger problem for breadth-first search in practice?",
  "o": [
   "Memory",
   "Processor clock speed",
   "Execution time",
   "Cost of each step"
  ],
  "a": 0,
  "r": {
   "practice": 16,
   "rev": "L2 · Q20 · p.14"
  },
  "g": "",
  "w": "",
  "x": "البحث بالعرض بيخزّن مستوى كامل تقريبًا. عدد العقد بيكبر أُسّيًا مع العمق."
 },
 {
  "id": "2.21",
  "l": 2,
  "q": "The time complexity of depth-first search is:",
  "o": [
   "O(b^(d/2))",
   "O(bᵐ)",
   "O(bᵈ)",
   "O(b·m)"
  ],
  "a": 1,
  "r": {
   "practice": 17,
   "rev": "L2 · Q21 · p.14"
  },
  "g": "",
  "w": "",
  "x": "لو لكل عقدة b أبناء وأقصى عمق m، ممكن تزور لحد رتبة bᵐ عقدة."
 },
 {
  "id": "2.22",
  "l": 2,
  "q": "Iterative deepening search is attractive because it combines:",
  "o": [
   "Bidirectional speed with UCS memory",
   "A* heuristic with BFS memory",
   "Greedy speed with A* optimality",
   "DFS memory use with BFS completeness"
  ],
  "a": 3,
  "r": {
   "practice": 18,
   "rev": "L2 · Q22 · p.14"
  },
  "g": "",
  "w": "",
  "x": "بتكرر DFS لحدود أعمق، فبتحتفظ بذاكرته القليلة وتوصل لأقرب عمق حل مع تفرع محدود."
 },
 {
  "id": "2.23",
  "l": 2,
  "q": "Bidirectional search has time and space complexity of:",
  "o": [
   "O(bᵈ)",
   "O(b^(2d))",
   "O(b^(d/2))",
   "O(b^(d−1))"
  ],
  "a": 2,
  "r": {
   "practice": 19,
   "rev": "L2 · Q23 · p.14"
  },
  "g": "",
  "w": "",
  "x": "كل اتجاه بيدور تقريبًا لنص العمق d/2 بافتراض تفرع متقارب، فالتكلفة بترتيب b^(d/2)."
 },
 {
  "id": "2.24",
  "l": 2,
  "q": "Uniform-cost search behaves exactly like breadth-first search when:",
  "o": [
   "The depth limit is infinite",
   "All step costs are equal",
   "All step costs are different",
   "The branching factor is 1"
  ],
  "a": 1,
  "r": {
   "practice": 20,
   "rev": "L2 · Q24 · p.14"
  },
  "g": "",
  "w": "",
  "x": "مع تكلفة خطوة موجبة ثابتة، ترتيب التكلفة هو ترتيب العمق مع نفس قاعدة التعادل."
 },
 {
  "id": "2.25",
  "l": 2,
  "q": "Using depth-first search, the sequence of visited nodes until G is:",
  "o": [
   "S, A, D, E, B, F, C, H, I, G",
   "S, A, B, C, D, E, F, H, I, G",
   "S, A, D, E, G",
   "S, B, F, C, H, I, A, D, E, G"
  ],
  "a": 2,
  "r": {
   "practice": 22,
   "rev": "L2 · Q25 · p.15"
  },
  "g": "search",
  "w": "",
  "x": "تزور D الأول وتلاقيه مسدود. ترجع وتدخل E ثم G. المسار نفسه S → A → E → G."
 },
 {
  "id": "2.26",
  "l": 2,
  "q": "Using depth-limited search with limit ℓ = 2 from S, the result is:",
  "o": [
   "Failure: no goal node in the tree",
   "A solution S, A, E, G with cost 11",
   "Cutoff (G is deeper than the limit)",
   "Goal found after 5 nodes"
  ],
  "a": 2,
  "r": {
   "practice": 23,
   "rev": "L2 · Q26 · p.15"
  },
  "g": "search",
  "w": "",
  "x": "جذر الشجرة عمقه صفر، والهدف عند عمق 3. الحد 2 قطع البحث قبل الوصول ليه."
 },
 {
  "id": "2.27",
  "l": 2,
  "q": "Iterative deepening runs DLS with ℓ = 0,1,2,3. The total number of nodes visited, counting repeats, until G is found is:",
  "o": [
   "18",
   "14",
   "10",
   "19"
  ],
  "a": 3,
  "r": {
   "practice": 24,
   "rev": "L2 · Q27 · p.15"
  },
  "g": "search",
  "w": "",
  "x": "عدّ الزيارات في كل لفة حتى لو مكررة. 1 + 4 + 9 + 5 = 19."
 },
 {
  "id": "2.28",
  "l": 2,
  "q": "Using uniform-cost search, the sequence of visited nodes until G is:",
  "o": [
   "S, B, C, A, H, D, F, I, E, G",
   "S, B, F, C, H, I, A, D, E, G",
   "S, B, C, A, D, F, H, I, E, G",
   "S, A, B, C, D, E, F, H, I, G"
  ],
  "a": 0,
  "r": {
   "practice": 25,
   "rev": "L2 · Q28 · p.15"
  },
  "g": "search",
  "w": "",
  "x": "رتّب على مجموع تكلفة الطريق. B=1 وC=3 وA=4 وH=5 وD=6 وF=7 وI=8 وE=9 وأخيرًا G=11."
 },
 {
  "id": "2.29",
  "l": 2,
  "q": "The path cost of the solution path from S to G in this tree is:",
  "o": [
   "7",
   "13",
   "9",
   "11"
  ],
  "a": 3,
  "r": {
   "practice": 26,
   "rev": "L2 · Q29 · p.15"
  },
  "g": "search",
  "w": "",
  "x": "اجمع تكلفة حواف المسار S → A → E → G فقط. 4 + 5 + 2 = 11."
 },
 {
  "id": "3.19",
  "l": 3,
  "q": "In informed search, h(n) is defined as:",
  "o": [
   "Number of nodes expanded before n",
   "Exact cost paid to reach n",
   "Estimated cost of the cheapest path from n to a goal",
   "Depth of n"
  ],
  "a": 2,
  "r": {
   "practice": 27,
   "rev": "L3 · Q19 · p.24"
  },
  "g": "",
  "w": "",
  "x": "الـ h تقدير أقل تكلفة من العقدة للهدف، والـ g تكلفة الوصول للعقدة من البداية."
 },
 {
  "id": "3.20",
  "l": 3,
  "q": "Best-first search selects for expansion the node with:",
  "o": [
   "The most recent successor",
   "The lowest value of f(n)",
   "The highest value of f(n)",
   "The greatest depth"
  ],
  "a": 1,
  "r": {
   "practice": 28,
   "rev": "L3 · Q20 · p.24"
  },
  "g": "",
  "w": "",
  "x": "في صيغة تقليل التكلفة اختار العقدة صاحبة أصغر قيمة تقييم f."
 },
 {
  "id": "3.21",
  "l": 3,
  "q": "A* search should terminate when:",
  "o": [
   "Any node with h=0 is generated",
   "The goal is first added to the frontier",
   "The frontier has one node",
   "The goal node is dequeued for expansion"
  ],
  "a": 3,
  "r": {
   "practice": 29,
   "rev": "L3 · Q21 · p.24"
  },
  "g": "",
  "w": "",
  "x": "أول توليد للهدف ممكن يكون بطريق أغلى. توقف لما ييجي دوره ويتسحب بأقل أولوية."
 },
 {
  "id": "3.22",
  "l": 3,
  "q": "Which statement about heuristics is correct?",
  "o": [
   "Every consistent heuristic is also admissible",
   "Every admissible heuristic is also consistent",
   "No heuristic can be both",
   "Consistency only concerns the goal value"
  ],
  "a": 0,
  "r": {
   "practice": 30,
   "rev": "L3 · Q22 · p.24"
  },
  "g": "",
  "w": "",
  "x": "مع h(goal)=0، طبّق شرط الاتساق على كل حافة في المسار الأمثل، هتلاقي التخمين لا يتجاوز تكلفته."
 },
 {
  "id": "3.23",
  "l": 3,
  "q": "If h(n)=0 for every node, A* behaves like:",
  "o": [
   "Depth-first search",
   "Hill climbing",
   "Uniform-cost search",
   "Greedy best-first"
  ],
  "a": 2,
  "r": {
   "practice": 31,
   "rev": "L3 · Q23 · p.24"
  },
  "g": "",
  "w": "",
  "x": "لو h صفر يبقى f = g، وده ترتيب البحث بالتكلفة الموحدة."
 },
 {
  "id": "3.24",
  "l": 3,
  "q": "Greedy best-first tree search is incomplete because it:",
  "o": [
   "never expands nodes with h=0",
   "can get stuck in loops between promising nodes",
   "ignores the heuristic",
   "uses g(n) twice"
  ],
  "a": 1,
  "r": {
   "practice": 32,
   "rev": "L3 · Q24 · p.24"
  },
  "g": "",
  "w": "",
  "x": "من غير كشف الحالات المتكررة ممكن ترجع لنفس العقد ذات التخمين الصغير في حلقة."
 },
 {
  "id": "3.25",
  "l": 3,
  "q": "If a heuristic overestimates the true cost, A* may:",
  "o": [
   "Return a solution that is not optimal",
   "Fail to terminate on a finite graph",
   "Return the optimal solution but use more memory",
   "Expand fewer nodes and stay optimal"
  ],
  "a": 0,
  "r": {
   "practice": 33,
   "rev": "L3 · Q25 · p.24"
  },
  "g": "",
  "w": "",
  "x": "المبالغة ممكن تأخر توسيع طريق أرخص لحد ما تختار هدفًا أعلى تكلفة."
 },
 {
  "id": "3.26",
  "l": 3,
  "q": "h1 = number of misplaced tiles for the start state is:",
  "o": [
   "4",
   "5",
   "6",
   "3"
  ],
  "a": 0,
  "r": {
   "practice": 34,
   "rev": "L3 · Q26 · p.25"
  },
  "g": "puzzle",
  "w": "",
  "x": "قارن كل رقم بمكانه في الهدف وتجاهل الفراغ. الأرقام اللي اتحركت هي 2 و8 و1 و6."
 },
 {
  "id": "3.27",
  "l": 3,
  "q": "h2 = sum of Manhattan distances for the start state is:",
  "o": [
   "4",
   "7",
   "6",
   "5"
  ],
  "a": 3,
  "r": {
   "practice": 35,
   "rev": "L3 · Q27 · p.25"
  },
  "g": "puzzle",
  "w": "",
  "x": "اجمع المسافة الأفقية والرأسية لكل رقم من مكانه المطلوب. 1 + 2 + 1 + 1 = 5."
 },
 {
  "id": "3.28",
  "l": 3,
  "q": "Using Greedy Best-First search, the sequence of visited nodes is:",
  "o": [
   "S, C, G",
   "S, C, B, D, G",
   "S, A, D, G",
   "S, B, D, G"
  ],
  "a": 0,
  "r": {
   "practice": 36,
   "rev": "L3 · Q28 · p.25"
  },
  "g": "gp",
  "w": "",
  "x": "أقل تخمين بعد S عند C وهو 1، ومنه G بتخمين صفر."
 },
 {
  "id": "3.29",
  "l": 3,
  "q": "The cost of the path found by Greedy is:",
  "o": [
   "10",
   "11",
   "9",
   "8"
  ],
  "a": 2,
  "r": {
   "practice": 37,
   "rev": "L3 · Q29 · p.25"
  },
  "g": "gp",
  "w": "",
  "x": "تكلفة المسار الجشع 5 + 4 = 9، وفيه طريق أفضل عبر B وD بتكلفة 8."
 },
 {
  "id": "3.30",
  "l": 3,
  "q": "Using A*, the sequence of visited nodes is:",
  "o": [
   "S, C, B, D, G",
   "S, A, B, C, D, G",
   "S, B, D, G",
   "S, C, G"
  ],
  "a": 0,
  "r": {
   "practice": 38,
   "rev": "L3 · Q30 · p.26"
  },
  "g": "gp",
  "w": "",
  "x": "بعد S اختار C بقيمة 6. اتولد G بقيمة 9 لكن B ثم D قيمتهم 7. حدّث G إلى 8. المسار S → B → D → G."
 },
 {
  "id": "3.31",
  "l": 3,
  "q": "The true cost h*(A) from A to G is:",
  "o": [
   "3",
   "6",
   "5",
   "7"
  ],
  "a": 2,
  "r": {
   "practice": 39,
   "rev": "L3 · Q31 · p.26"
  },
  "g": "gc",
  "w": "",
  "x": "الطريق المباشر تكلفته 6، والمرور بـ B تكلفته 2+3=5، فالأقل 5."
 },
 {
  "id": "3.32",
  "l": 3,
  "q": "The heuristic h(S)=6, h(A)=4, h(B)=3, h(G)=0 is:",
  "o": [
   "Neither admissible nor consistent",
   "Admissible and consistent",
   "Consistent but not admissible",
   "Admissible but not consistent"
  ],
  "a": 3,
  "r": {
   "practice": 40,
   "rev": "L3 · Q32 · p.26"
  },
  "g": "gc",
  "w": "",
  "x": "القيم الحقيقية S=6 وA=5 وB=3. التقديرات مقبولة، لكن 6 > 1 + 4 على الحافة S → A."
 },
 {
  "id": "4.18",
  "l": 4,
  "q": "In a two-player zero-sum game, the final utilities of the two players:",
  "o": [
   "Add up to the number of moves",
   "Are always zero",
   "Have equal absolute value and opposite signs",
   "Are random"
  ],
  "a": 2,
  "r": {
   "practice": 41,
   "rev": "L4 · Q18 · p.33"
  },
  "g": "",
  "w": "",
  "x": "مجموع العائدين صفر. لو كسبت 5 يبقى الخصم خسر 5."
 },
 {
  "id": "4.19",
  "l": 4,
  "q": "Time and space complexity of minimax are respectively:",
  "o": [
   "O(bᵐ) and O(bᵐ)",
   "O(m^b) and O(b·m)",
   "O(bᵐ) and O(b·m)",
   "O(b·m) and O(bᵐ)"
  ],
  "a": 2,
  "r": {
   "practice": 42,
   "rev": "L4 · Q19 · p.34"
  },
  "g": "",
  "w": "",
  "x": "زي البحث العميق، بتزور الشجرة لعمق m وبتخزن المسار وإخوته، فالمساحة O(bm)."
 },
 {
  "id": "4.20",
  "l": 4,
  "q": "In alpha-beta pruning, β is:",
  "o": [
   "The best (lowest) value found so far for MIN",
   "The maximum depth",
   "The best (highest) value found so far for MAX",
   "The number of pruned branches"
  ],
  "a": 0,
  "r": {
   "practice": 43,
   "rev": "L4 · Q20 · p.34"
  },
  "g": "",
  "w": "",
  "x": "الـ β حد علوي لأفضل قيمة يقبلها MIN على المسار الحالي، وبينقص أو يفضل ثابت."
 },
 {
  "id": "4.21",
  "l": 4,
  "q": "The initial values and the pruning condition are:",
  "o": [
   "α=0, β=0; prune when α=1",
   "α=+∞, β=−∞; prune when α≥β",
   "α=−∞, β=+∞; prune when α<β",
   "α=−∞, β=+∞; prune when α≥β"
  ],
  "a": 3,
  "r": {
   "practice": 44,
   "rev": "L4 · Q21 · p.34"
  },
  "g": "",
  "w": "",
  "x": "ابدأ بأوسع مجال ممكن واقطع بمجرد α ≥ β، حتى عند التساوي."
 },
 {
  "id": "4.22",
  "l": 4,
  "q": "Compared with minimax, alpha-beta pruning:",
  "o": [
   "May return a different move",
   "Needs an admissible heuristic",
   "Returns the same move but may evaluate fewer nodes",
   "Evaluates the same number of nodes"
  ],
  "a": 2,
  "r": {
   "practice": 45,
   "rev": "L4 · Q22 · p.34"
  },
  "g": "",
  "w": "",
  "x": "الفرع المقطوع مش هيغيّر قرار الجذر. ترتيب الزيارة بيحدد حجم التوفير."
 },
 {
  "id": "4.23",
  "l": 4,
  "q": "The minimax value of node E is:",
  "o": [
   "6",
   "5",
   "9",
   "3"
  ],
  "a": 2,
  "r": {
   "practice": 46,
   "rev": "L4 · Q23 · p.34"
  },
  "g": "tp",
  "w": "",
  "x": "العقدة E بتختار الأكبر من 6 و9، حتى لو بعض الأوراق تتقطع في خوارزمية تانية."
 },
 {
  "id": "4.24",
  "l": 4,
  "q": "The value of root A and the move MAX selects are:",
  "o": [
   "9, move to B",
   "5, move to B",
   "2, move to C",
   "5, move to C"
  ],
  "a": 1,
  "r": {
   "practice": 47,
   "rev": "L4 · Q24 · p.34"
  },
  "g": "tp",
  "w": "",
  "x": "تحت B القيم 5 و9 فترجع 5. وتحت C القيم 2 و7 فترجع 2. الجذر يختار B."
 },
 {
  "id": "4.25",
  "l": 4,
  "q": "With alpha-beta (left to right), which part is pruned?",
  "o": [
   "The whole subtree B",
   "Leaf 9 and the subtree rooted at G",
   "Only leaf 4",
   "Both leaves 6 and 9"
  ],
  "a": 1,
  "r": {
   "practice": 48,
   "rev": "L4 · Q25 · p.35"
  },
  "g": "tp",
  "w": "",
  "x": "عند E أول ورقة 6 أكبر من حد B وهو 5، فنقطع 9. وعند C قيمة F=2 أقل من 5، فنقطع G."
 },
 {
  "id": "4.26",
  "l": 4,
  "q": "The value of A and the best move are:",
  "o": [
   "6, move to C",
   "4, move to C",
   "6, move to D",
   "5, move to B"
  ],
  "a": 2,
  "r": {
   "practice": 49,
   "rev": "L4 · Q26 · p.35"
  },
  "g": "tu",
  "w": "",
  "x": "القيم الصغرى للفروع B وC وD بالترتيب 5 و4 و6، فيختار الجذر D."
 },
 {
  "id": "4.27",
  "l": 4,
  "q": "Alpha-beta prunes which leaves?",
  "o": [
   "10 and 12",
   "8 and 7 under B",
   "9 and 6 under D",
   "Leaf 4 only"
  ],
  "a": 0,
  "r": {
   "practice": 50,
   "rev": "L4 · Q27 · p.35"
  },
  "g": "tu",
  "w": "",
  "x": "بعد B عندنا 5. أول ورقة في C قيمتها 4، فلا داعي لفحص 10 و12."
 },
 {
  "id": "4.28",
  "l": 4,
  "q": "How many of the 9 leaves are evaluated by alpha-beta?",
  "o": [
   "5",
   "7",
   "9",
   "6"
  ],
  "a": 1,
  "r": {
   "practice": 51,
   "rev": "L4 · Q28 · p.35"
  },
  "g": "tu",
  "w": "",
  "x": "اتقرأت 3 أوراق من B وورقة واحدة من C والتلاتة من D. المجموع 7."
 },
 {
  "id": "4.29",
  "l": 4,
  "q": "MAX root with two MIN children: B has leaves (4, 6) and C has leaves (3, 9). Which leaf is pruned?",
  "o": [
   "3",
   "No leaf is pruned",
   "6",
   "9"
  ],
  "a": 3,
  "r": {
   "rev": "L4 · Q29 · p.35",
   "own": "L4 · Q29"
  },
  "g": "",
  "w": "",
  "x": "الفرع B بيضمن 4. أول ورقة تحت C قيمتها 3، فباقي الفرع مش هيحسّن الاختيار."
 },
 {
  "id": "4.30",
  "l": 4,
  "q": "MAX root with three MIN children having leaves (5, 2), (8, 6), (4, 7). The root value is ____",
  "o": [
   "4",
   "2",
   "8",
   "6"
  ],
  "a": 3,
  "r": {
   "rev": "L4 · Q30 · p.35",
   "own": "L4 · Q30"
  },
  "g": "",
  "w": "",
  "x": "القيم الصغرى هي 2 و6 و4، وأكبر واحدة 6."
 },
 {
  "id": "6.16",
  "l": 6,
  "q": "A key advantage of local search algorithms is that they:",
  "o": [
   "Require a goal test and path cost",
   "Guarantee the global optimum",
   "Keep the complete path",
   "Use very little memory"
  ],
  "a": 3,
  "r": {
   "practice": 52,
   "rev": "L6 · Q16 · p.42"
  },
  "g": "",
  "w": "",
  "x": "البحث المحلي العادي بيحتفظ بالحالة الحالية ويقارن جيرانها من غير تخزين شجرة كاملة."
 },
 {
  "id": "6.17",
  "l": 6,
  "q": "Local search algorithms are mainly useful for:",
  "o": [
   "Adversarial games",
   "Problems needing the full path",
   "Problems needing goal test and path cost",
   "Optimization problems with an objective function"
  ],
  "a": 3,
  "r": {
   "practice": 53,
   "rev": "L6 · Q17 · p.42"
  },
  "g": "",
  "w": "",
  "x": "الهدف تحسين قيمة دالة على الحالات، زي تقليل طول جولة بين مدن."
 },
 {
  "id": "6.18",
  "l": 6,
  "q": "Hill climbing stops when:",
  "o": [
   "The frontier becomes empty",
   "The depth limit is reached",
   "No neighbor is better than the current state",
   "The path is recorded"
  ],
  "a": 2,
  "r": {
   "practice": 54,
   "rev": "L6 · Q18 · p.42"
  },
  "g": "",
  "w": "",
  "x": "لو أفضل جار مش أحسن من الوضع الحالي، النسخة القياسية بتقف."
 },
 {
  "id": "6.19",
  "l": 6,
  "q": "Random-restart hill climbing works by:",
  "o": [
   "Generating random successors until a better one",
   "Restarting from a new initial state when stuck",
   "Re-evaluating the same state",
   "Choosing randomly among uphill moves"
  ],
  "a": 1,
  "r": {
   "practice": 55,
   "rev": "L6 · Q19 · p.42"
  },
  "g": "",
  "w": "",
  "x": "بدل الوقوف عند نفس القمة، ابدأ محاولة من حالة عشوائية جديدة."
 },
 {
  "id": "6.20",
  "l": 6,
  "q": "Which variant chooses at random from among the uphill moves?",
  "o": [
   "Random-restart",
   "First-choice",
   "Stochastic",
   "Basic"
  ],
  "a": 2,
  "r": {
   "practice": 56,
   "rev": "L6 · Q20 · p.42"
  },
  "g": "",
  "w": "",
  "x": "الاختيار العشوائي من الحركات الصاعدة هو Stochastic. في First-choice بنقبل أول تحسّن نلاقيه."
 },
 {
  "id": "6.21",
  "l": 6,
  "q": "The flat area B (upward progress still possible) is a:",
  "o": [
   "Shoulder",
   "Flat local maximum",
   "Local maximum",
   "Global maximum"
  ],
  "a": 0,
  "r": {
   "practice": 57,
   "rev": "L6 · Q21 · p.43"
  },
  "g": "land",
  "w": "",
  "x": "الـ Shoulder (كتف) جزء مستوٍ لكن بعد المشي عليه ممكن تطلع أعلى."
 },
 {
  "id": "6.22",
  "l": 6,
  "q": "Hill climbing starting at 'Start' will terminate at:",
  "o": [
   "Point C",
   "Point A, a local but not global maximum",
   "Point B",
   "Point D"
  ],
  "a": 1,
  "r": {
   "practice": 58,
   "rev": "L6 · Q22 · p.43"
  },
  "g": "land",
  "w": "",
  "x": "من نقطة البداية أول قمة هي A. للوصول لـ C لازم تنزل الأول، وده غير متاح هنا."
 },
 {
  "id": "6.23",
  "l": 6,
  "q": "h = number of attacking pairs (same row or diagonal). h for this state is:",
  "o": [
   "4",
   "2",
   "3",
   "1"
  ],
  "a": 1,
  "r": {
   "practice": 59,
   "rev": "L6 · Q23 · p.43"
  },
  "g": "queens",
  "w": "",
  "x": "عدّ كل زوج مرة واحدة. العمودان 1 و3 في نفس الصف، و3 و4 على قطر واحد."
 },
 {
  "id": "6.24",
  "l": 6,
  "q": "Start tour 1-3-2-4 (cost 22), neighbors by swapping adjacent cities, minimize cost. The first move is to:",
  "o": [
   "Stay at 1-3-2-4",
   "3-1-2-4, cost 18",
   "1-3-4-2, cost 18",
   "1-2-3-4, cost 14"
  ],
  "a": 3,
  "r": {
   "practice": 60,
   "rev": "L6 · Q24 · p.44"
  },
  "g": "tsp2",
  "w": "",
  "x": "الجولة 1 → 2 → 3 → 4 → 1 تكلفتها 3+4+2+5=14. البديلان الآخران تكلفتهما 18."
 },
 {
  "id": "6.25",
  "l": 6,
  "q": "A complete local search algorithm is one that ____",
  "o": [
   "never terminates",
   "uses no memory at all",
   "always finds the global optimum",
   "always finds a goal if one exists"
  ],
  "a": 3,
  "r": {
   "rev": "L6 · Q25 · p.44",
   "sf": 25
  },
  "g": "",
  "w": "",
  "x": "الاكتمال ضمان إيجاد هدف لو موجود. ضمان أفضل هدف هو الأمثلية."
 },
 {
  "id": "6.26",
  "l": 6,
  "q": "Hill climbing is sometimes called ____ because it takes a good neighbor without thinking ahead.",
  "o": [
   "heuristic tree search",
   "exhaustive search",
   "optimal local search",
   "greedy local search"
  ],
  "a": 3,
  "r": {
   "rev": "L6 · Q26 · p.44",
   "sf": 26,
   "n24": 3,
   "s24": 3
  },
  "g": "",
  "w": "",
  "x": "الاختيار مبني على أحسن جار متاح دلوقتي من غير النظر لخطوات أبعد."
 },
 {
  "id": "6.27",
  "l": 6,
  "q": "Problems in which the path to the goal is irrelevant can be solved using ____",
  "o": [
   "uniform-cost search",
   "local search",
   "iterative deepening search",
   "breadth-first search"
  ],
  "a": 1,
  "r": {
   "rev": "L6 · Q27 · p.44",
   "sf": 27
  },
  "g": "",
  "w": "",
  "x": "لو المهم هو جودة الحالة النهائية، تقدر تحسّنها محليًا من غير تخزين الطريق."
 },
 {
  "id": "6.28",
  "l": 6,
  "q": "Copying the best chromosome unchanged to the new population is called ____",
  "o": [
   "Crossover",
   "Encoding",
   "Elitism",
   "Mutation"
  ],
  "a": 2,
  "r": {
   "rev": "L6 · Q28 · p.44",
   "own": "L6 · Q28"
  },
  "g": "",
  "w": "",
  "x": "الـ Elitism بيحافظ على أفضل أفراد الجيل من غير تعديل عشان الحل القوي ميضيعش."
 },
 {
  "id": "6.29",
  "l": 6,
  "q": "For F(x)=15x−x², the fitness of chromosome 0110 is:",
  "o": [
   "50",
   "56",
   "36",
   "54"
  ],
  "a": 3,
  "r": {
   "rev": "L6 · Q29 · p.44",
   "own": "L6 · Q29"
  },
  "g": "",
  "w": "",
  "x": "العدد 0110 يساوي 6. عوّض 15×6 − 6² = 90 − 36 = 54."
 },
 {
  "id": "7.5",
  "l": 7,
  "q": "The process of deriving new sentences from existing sentences is called ____",
  "o": [
   "TELL",
   "Perception",
   "Encoding",
   "Inference"
  ],
  "a": 3,
  "r": {
   "rev": "L7 · Q5 · p.49",
   "own": "L7 · Q5"
  },
  "g": "",
  "w": "",
  "x": "استخراج نتيجة جديدة من معلومات متاحة اسمه Inference (استدلال)."
 },
 {
  "id": "7.6",
  "l": 7,
  "q": "A knowledge base is a set of ____ expressed in a formal language.",
  "o": [
   "heuristics",
   "search nodes",
   "sentences",
   "percepts only"
  ],
  "a": 2,
  "r": {
   "rev": "L7 · Q6 · p.49",
   "own": "L7 · Q6"
  },
  "g": "",
  "w": "",
  "x": "المعرفة بتتكتب على هيئة جمل بلغة رسمية، منها حقائق وقواعد."
 },
 {
  "id": "7.7",
  "l": 7,
  "q": "In the Wumpus world, \"Breeze\" is classified as which PEAS component?",
  "o": [
   "An actuator",
   "A performance measure",
   "A sensor percept",
   "An agent goal"
  ],
  "a": 2,
  "r": {
   "rev": "L7 · Q7 · p.49",
   "own": "L7 · Q7"
  },
  "g": "",
  "w": "",
  "x": "النسمة إشارة بيحس بيها الوكيل لما يكون فيه حفرة مجاورة. في تصنيف PEAS بتدخل مع المستشعرات."
 },
 {
  "id": "7.8",
  "l": 7,
  "q": "Which of the following is an actuator of the Wumpus agent?",
  "o": [
   "Glitter",
   "Shoot",
   "Stench",
   "Scream"
  ],
  "a": 1,
  "r": {
   "rev": "L7 · Q8 · p.49",
   "own": "L7 · Q8"
  },
  "g": "",
  "w": "",
  "x": "إطلاق السهم فعل بينفذه الوكيل في البيئة، بعكس سماع الصرخة."
 },
 {
  "id": "7.9",
  "l": 7,
  "q": "The penalty for using the arrow in the Wumpus world is:",
  "o": [
   "−1",
   "−100",
   "−1000",
   "−10"
  ],
  "a": 3,
  "r": {
   "rev": "L7 · Q9 · p.49",
   "own": "L7 · Q9"
  },
  "g": "",
  "w": "",
  "x": "في مقياس أداء عالم Wumpus استخدام السهم بيخصم عشر نقاط."
 },
 {
  "id": "7.10",
  "l": 7,
  "q": "The Wumpus world is NOT fully observable because:",
  "o": [
   "actions have random outcomes",
   "the Wumpus moves randomly",
   "the agent has only local perception",
   "it is continuous"
  ],
  "a": 2,
  "r": {
   "rev": "L7 · Q10 · p.49",
   "own": "L7 · Q10"
  },
  "g": "",
  "w": "",
  "x": "الوكيل بيحس بإشارات محلية من مكانه ومبيشوفش الخريطة كلها."
 },
 {
  "id": "7.11",
  "l": 7,
  "q": "Which description of the Wumpus world is correct?",
  "o": [
   "Episodic, static, continuous",
   "Stochastic, dynamic, discrete",
   "Deterministic, dynamic, continuous",
   "Deterministic, static, discrete"
  ],
  "a": 3,
  "r": {
   "rev": "L7 · Q11 · p.49",
   "own": "L7 · Q11"
  },
  "g": "",
  "w": "",
  "x": "العالم القياسي حتمي وثابت أثناء التفكير، ومقسّم لخانات وأفعال محددة."
 },
 {
  "id": "7.12",
  "l": 7,
  "q": "If there is no breeze in [1,1], then we can conclude:",
  "o": [
   "P2,2 is true",
   "P1,2 ∨ P2,1",
   "P1,2 ∧ P2,1",
   "¬P1,2 ∧ ¬P2,1"
  ],
  "a": 3,
  "r": {
   "rev": "L7 · Q12 · p.50",
   "own": "L7 · Q12"
  },
  "g": "",
  "w": "",
  "x": "غياب النسمة معناه عدم وجود حفرة في أي خانة ملاصقة أفقيًا أو رأسيًا. عند الركن فيه جاران بس."
 },
 {
  "id": "7.13",
  "l": 7,
  "q": "Which is NOT one of the four general knowledge representation types in the lecture?",
  "o": [
   "Semantic networks",
   "Genetic chromosomes",
   "Frames",
   "Production rules"
  ],
  "a": 1,
  "r": {
   "rev": "L7 · Q13 · p.50",
   "own": "L7 · Q13"
  },
  "g": "",
  "w": "",
  "x": "أنواع التمثيل في المحاضرة هي المنطق وقواعد الإنتاج والشبكات الدلالية والإطارات. الكروموسومات تخص البحث الجيني."
 },
 {
  "id": "7.14",
  "l": 7,
  "q": "The rules that define the truth of a sentence in a world are its ____",
  "o": [
   "semantics",
   "clauses",
   "actuators",
   "syntax"
  ],
  "a": 0,
  "r": {
   "rev": "L7 · Q14 · p.50",
   "own": "L7 · Q14"
  },
  "g": "",
  "w": "",
  "x": "الـ Semantics بتحدد المعنى وقيمة الصدق، والـ Syntax بتحدد شكل الجملة الصحيح."
 },
 {
  "id": "7.15",
  "l": 7,
  "q": "In the model P1,2=false, P2,2=false, P3,1=true, the sentence ¬P1,2 ∧ (P2,2 ∨ P3,1) is:",
  "o": [
   "Undetermined",
   "False",
   "Unsatisfiable",
   "True"
  ],
  "a": 3,
  "r": {
   "rev": "L7 · Q15 · p.50",
   "own": "L7 · Q15"
  },
  "g": "",
  "w": "",
  "x": "عوّض بالقيم. ¬False ∧ (False ∨ True) = True ∧ True = True."
 },
 {
  "id": "7.16",
  "l": 7,
  "q": "P ⇒ Q is FALSE only when:",
  "o": [
   "both are false",
   "P is true and Q is false",
   "P is false and Q is true",
   "both are true"
  ],
  "a": 1,
  "r": {
   "rev": "L7 · Q16 · p.50",
   "own": "L7 · Q16"
  },
  "g": "",
  "w": "",
  "x": "الشرط بيفشل في حالة واحدة، إن المقدمة تتحقق والنتيجة متتحققش."
 },
 {
  "id": "7.17",
  "l": 7,
  "q": "KB ⊨ α holds if and only if:",
  "o": [
   "α is true in all models where KB is true",
   "KB is true in all models of α",
   "α is true in at least one model of KB",
   "α and KB share no models"
  ],
  "a": 0,
  "r": {
   "rev": "L7 · Q17 · p.50",
   "own": "L7 · Q17"
  },
  "g": "",
  "w": "",
  "x": "راجع الصفوف اللي فيها KB صحيحة فقط. لو النتيجة صحيحة في كل صف منهم يبقى فيه استلزام."
 },
 {
  "id": "7.18",
  "l": 7,
  "q": "In terms of model sets, KB ⊨ α means:",
  "o": [
   "M(KB) ∩ M(α) = ∅",
   "M(KB) = ∅",
   "M(α) ⊆ M(KB)",
   "M(KB) ⊆ M(α)"
  ],
  "a": 3,
  "r": {
   "rev": "L7 · Q18 · p.50",
   "own": "L7 · Q18"
  },
  "g": "",
  "w": "",
  "x": "كل نموذج محقق لقاعدة المعرفة لازم يحقق النتيجة، فمجموعة نماذج KB جزء من مجموعة نماذج النتيجة."
 },
 {
  "id": "7.19",
  "l": 7,
  "q": "With 7 proposition symbols, the number of models to enumerate is:",
  "o": [
   "14",
   "128",
   "64",
   "49"
  ],
  "a": 1,
  "r": {
   "rev": "L7 · Q19 · p.50",
   "own": "L7 · Q19"
  },
  "g": "",
  "w": "",
  "x": "كل رمز ليه احتمالان مستقلان. عدد الصفوف 2⁷ = 128."
 },
 {
  "id": "7.20",
  "l": 7,
  "q": "The sentence P ∨ ¬P is:",
  "o": [
   "invalid in every model",
   "unsatisfiable",
   "satisfiable but not valid",
   "valid"
  ],
  "a": 3,
  "r": {
   "rev": "L7 · Q20 · p.50",
   "own": "L7 · Q20"
  },
  "g": "",
  "w": "",
  "x": "يا إما P صادقة يا إما نفيها صادق. الوصل بـ OR يضمن الصدق في كل الحالات."
 },
 {
  "id": "7.21",
  "l": 7,
  "q": "The sentence P ∧ ¬P is:",
  "o": [
   "valid",
   "satisfiable",
   "unsatisfiable",
   "a Horn fact"
  ],
  "a": 2,
  "r": {
   "rev": "L7 · Q21 · p.51",
   "own": "L7 · Q21"
  },
  "g": "",
  "w": "",
  "x": "مستحيل P ونفيها يتحققوا مع بعض في نفس الصف."
 },
 {
  "id": "7.22",
  "l": 7,
  "q": "The sentence P ∨ Q is:",
  "o": [
   "unsatisfiable",
   "satisfiable but not valid",
   "valid",
   "true in no interpretation"
  ],
  "a": 1,
  "r": {
   "rev": "L7 · Q22 · p.51",
   "own": "L7 · Q22"
  },
  "g": "",
  "w": "",
  "x": "الجملة صحيحة لو واحد على الأقل صحيح، لكنها كاذبة لو الاتنين غلط. إذن ممكنة ومش دائمة."
 },
 {
  "id": "7.23",
  "l": 7,
  "q": "From (α ⇒ β) and α we infer β. This rule is:",
  "o": [
   "De Morgan",
   "Modus Ponens",
   "Contraposition",
   "And-Elimination"
  ],
  "a": 1,
  "r": {
   "rev": "L7 · Q23 · p.51",
   "own": "L7 · Q23"
  },
  "g": "",
  "w": "",
  "x": "لما تكون المقدمة والشرط موجودين، استنتج النتيجة مباشرة بقاعدة إثبات المقدم."
 },
 {
  "id": "7.24",
  "l": 7,
  "q": "Resolving (A ∨ B) with (¬B ∨ C) gives:",
  "o": [
   "A ∨ C",
   "B ∨ C",
   "the empty clause",
   "A ∧ C"
  ],
  "a": 0,
  "r": {
   "rev": "L7 · Q24 · p.51",
   "own": "L7 · Q24"
  },
  "g": "",
  "w": "",
  "x": "احذف B ونفيها من الجملتين واجمع الباقي بفصل منطقي، فيتبقى A ∨ C."
 },
 {
  "id": "7.25",
  "l": 7,
  "q": "¬(A ∨ B) is equivalent to:",
  "o": [
   "A ∧ B",
   "¬A ∨ ¬B",
   "¬A ∧ ¬B",
   "¬A ∨ B"
  ],
  "a": 2,
  "r": {
   "rev": "L7 · Q25 · p.51",
   "own": "L7 · Q25"
  },
  "g": "",
  "w": "",
  "x": "بقانون دي مورجان، نفي OR يحوّلها إلى AND مع نفي كل طرف."
 },
 {
  "id": "7.26",
  "l": 7,
  "q": "The CNF of A ⇒ B is:",
  "o": [
   "¬A ∨ B",
   "¬A ∧ B",
   "A ∧ ¬B",
   "A ∨ ¬B"
  ],
  "a": 0,
  "r": {
   "rev": "L7 · Q26 · p.51",
   "own": "L7 · Q26"
  },
  "g": "",
  "w": "",
  "x": "احذف السهم بنفي الطرف الأول ووصله بالتاني باستخدام OR."
 },
 {
  "id": "7.27",
  "l": 7,
  "q": "The CNF of A ⇔ B is:",
  "o": [
   "(A ∨ B) ∧ (¬A ∨ ¬B)",
   "(A ∧ B) ∨ (¬A ∧ ¬B)",
   "(¬A ∨ B) ∧ (¬B ∨ A)",
   "¬A ∨ B"
  ],
  "a": 2,
  "r": {
   "rev": "L7 · Q27 · p.51",
   "own": "L7 · Q27"
  },
  "g": "",
  "w": "",
  "x": "التكافؤ معناه شرط في الاتجاهين، وبعد فك السهمين اربط الجملتين بـ AND."
 },
 {
  "id": "7.28",
  "l": 7,
  "q": "Which sentence is already in CNF?",
  "o": [
   "¬(A ∧ B)",
   "(A ∨ ¬B) ∧ (B ∨ C)",
   "(A ∧ B) ∨ C",
   "A ⇒ (B ∨ C)"
  ],
  "a": 1,
  "r": {
   "rev": "L7 · Q28 · p.51",
   "own": "L7 · Q28"
  },
  "g": "",
  "w": "",
  "x": "كل قوس عبارة عن OR بين متغيرات أو نفيها، والأقواس مربوطة بـ AND."
 },
 {
  "id": "7.29",
  "l": 7,
  "q": "To prove KB ⊨ α by resolution, we show that ____ is unsatisfiable.",
  "o": [
   "KB ∧ α",
   "KB ∧ ¬α",
   "KB ∨ α",
   "¬KB ∧ α"
  ],
  "a": 1,
  "r": {
   "rev": "L7 · Q29 · p.51",
   "own": "L7 · Q29"
  },
  "g": "",
  "w": "",
  "x": "ضيف نفي المطلوب لقاعدة المعرفة. لو وصلت لتناقض يبقى المطلوب لازم يكون صحيحًا."
 },
 {
  "id": "7.30",
  "l": 7,
  "q": "If resolution produces the empty clause, then:",
  "o": [
   "α is valid without the KB",
   "KB does not entail α",
   "we need more symbols",
   "KB entails α"
  ],
  "a": 3,
  "r": {
   "rev": "L7 · Q30 · p.52",
   "own": "L7 · Q30"
  },
  "g": "",
  "w": "",
  "x": "الجملة الفارغة تناقض. لو نتجت بعد إضافة نفي المطلوب، فقاعدة المعرفة تستلزم المطلوب."
 },
 {
  "id": "8.6",
  "l": 8,
  "q": "An agent is learning if it:",
  "o": [
   "follows fixed rules only",
   "stores all percepts without using them",
   "acts randomly",
   "improves its performance on future tasks after observations"
  ],
  "a": 3,
  "r": {
   "rev": "L8 · Q6 · p.56",
   "own": "L8 · Q6"
  },
  "g": "",
  "w": "",
  "x": "المعيار إن الأداء يتحسن في المهام الجاية نتيجة الملاحظات والخبرة."
 },
 {
  "id": "8.7",
  "l": 8,
  "q": "Machine learning is the set of tasks in which a computer makes decisions based on ____",
  "o": [
   "random choice",
   "hand-written rules only",
   "hardware",
   "data"
  ],
  "a": 3,
  "r": {
   "rev": "L8 · Q7 · p.56",
   "own": "L8 · Q7"
  },
  "g": "",
  "w": "",
  "x": "الخوارزمية بتتعلم الأنماط من البيانات عشان تتخذ قرار على مدخل جديد."
 },
 {
  "id": "8.8",
  "l": 8,
  "q": "Grouping customers into clusters without predefined labels is:",
  "o": [
   "Supervised learning",
   "Regression",
   "Reinforcement learning",
   "Unsupervised learning"
  ],
  "a": 3,
  "r": {
   "rev": "L8 · Q8 · p.56",
   "own": "L8 · Q8"
  },
  "g": "",
  "w": "",
  "x": "تجميع العملاء من غير فئات جاهزة مثال على التعلم غير الخاضع للإشراف."
 },
 {
  "id": "8.9",
  "l": 8,
  "q": "Predicting the price of a house from its size is a ____ problem.",
  "o": [
   "regression",
   "classification",
   "clustering",
   "reinforcement"
  ],
  "a": 0,
  "r": {
   "rev": "L8 · Q9 · p.56",
   "own": "L8 · Q9"
  },
  "g": "",
  "w": "",
  "x": "سعر البيت قيمة رقمية مستمرة، وده انحدار."
 },
 {
  "id": "8.10",
  "l": 8,
  "q": "Deciding whether a bank should give a loan is a ____ problem.",
  "o": [
   "search",
   "classification",
   "regression",
   "clustering"
  ],
  "a": 1,
  "r": {
   "rev": "L8 · Q10 · p.56",
   "own": "L8 · Q10"
  },
  "g": "",
  "w": "",
  "x": "القرار قبول أو رفض، يعني اختيار بين فئتين."
 },
 {
  "id": "8.11",
  "l": 8,
  "q": "Which statement describes deep learning?",
  "o": [
   "It needs manual feature engineering",
   "It is best for very small datasets",
   "It needs little computation",
   "It extracts features automatically using neural networks"
  ],
  "a": 3,
  "r": {
   "rev": "L8 · Q11 · p.56",
   "own": "L8 · Q11"
  },
  "g": "",
  "w": "",
  "x": "الشبكة متعددة الطبقات بتتعلم تمثيلات للبيانات وتستخرج الخصائص تدريجيًا."
 },
 {
  "id": "8.12",
  "l": 8,
  "q": "Which step comes immediately after data acquisition?",
  "o": [
   "Model training",
   "Model testing",
   "Data cleaning",
   "Model deployment"
  ],
  "a": 2,
  "r": {
   "rev": "L8 · Q12 · p.56",
   "own": "L8 · Q12"
  },
  "g": "",
  "w": "",
  "x": "بعد جمع البيانات بننضف الأخطاء والقيم الناقصة قبل التدريب."
 },
 {
  "id": "8.13",
  "l": 8,
  "q": "The target variable that a supervised model predicts is called the:",
  "o": [
   "feature",
   "label",
   "parameter",
   "test set"
  ],
  "a": 1,
  "r": {
   "rev": "L8 · Q13 · p.56",
   "own": "L8 · Q13"
  },
  "g": "",
  "w": "",
  "x": "المدخلات Features والهدف اللي عايزين نتوقعه هو Label."
 },
 {
  "id": "8.14",
  "l": 8,
  "q": "\"Education level\" (High School < Bachelor < Master) is a ____ feature.",
  "o": [
   "text",
   "nominal categorical",
   "ordinal categorical",
   "continuous numerical"
  ],
  "a": 2,
  "r": {
   "rev": "L8 · Q14 · p.56",
   "own": "L8 · Q14"
  },
  "g": "",
  "w": "",
  "x": "المستويات الدراسية فئات ليها ترتيب منطقي، لكن الفرق بينها مش مسافة رقمية ثابتة."
 },
 {
  "id": "8.15",
  "l": 8,
  "q": "\"Number of children\" is a ____ feature.",
  "o": [
   "continuous numerical",
   "nominal",
   "ordinal",
   "discrete numerical"
  ],
  "a": 3,
  "r": {
   "rev": "L8 · Q15 · p.57",
   "own": "L8 · Q15"
  },
  "g": "",
  "w": "",
  "x": "عدد الأطفال قابل للعد بقيم صحيحة، فمتغير عددي منفصل."
 },
 {
  "id": "8.16",
  "l": 8,
  "q": "Stock prices recorded over time are ____ features.",
  "o": [
   "time-series",
   "text",
   "nominal",
   "image"
  ],
  "a": 0,
  "r": {
   "rev": "L8 · Q16 · p.57",
   "own": "L8 · Q16"
  },
  "g": "",
  "w": "",
  "x": "الترتيب الزمني جزء من معنى أسعار السهم المتتابعة، فدي سلسلة زمنية."
 },
 {
  "id": "8.17",
  "l": 8,
  "q": "A model with 99% training accuracy and 60% test accuracy is most likely:",
  "o": [
   "well generalized",
   "underfitting",
   "overfitting",
   "unsupervised"
  ],
  "a": 2,
  "r": {
   "rev": "L8 · Q17 · p.57",
   "own": "L8 · Q17"
  },
  "g": "",
  "w": "",
  "x": "الفرق الكبير لصالح التدريب مع ضعف الاختبار علامة إن النموذج حفظ تفاصيل التدريب."
 },
 {
  "id": "8.18",
  "l": 8,
  "q": "A model has learned too little to capture the underlying pattern, even in training. This leads to ____",
  "o": [
   "elitism",
   "underfitting",
   "high recall",
   "overfitting"
  ],
  "a": 1,
  "r": {
   "rev": "L8 · Q18 · p.57",
   "own": "L8 · Q18"
  },
  "g": "",
  "w": "",
  "x": "التعلم القليل ممكن يسيب النموذج عاجز عن تمثيل النمط حتى في التدريب. قلة البيانات وحدها لا تحسم التشخيص."
 },
 {
  "id": "8.19",
  "l": 8,
  "q": "The distance measure used in the lecture's KNN is:",
  "o": [
   "Manhattan distance",
   "step cost",
   "Hamming distance",
   "Euclidean distance"
  ],
  "a": 3,
  "r": {
   "rev": "L8 · Q19 · p.57",
   "own": "L8 · Q19"
  },
  "g": "",
  "w": "",
  "x": "المسافة الإقليدية هي الجذر التربيعي لمجموع مربعات الفروق بين الخصائص."
 },
 {
  "id": "8.20",
  "l": 8,
  "q": "Why is K preferably an odd number?",
  "o": [
   "To make training faster",
   "To remove noise features",
   "To avoid ties",
   "To reduce memory"
  ],
  "a": 2,
  "r": {
   "rev": "L8 · Q20 · p.57",
   "own": "L8 · Q20"
  },
  "g": "",
  "w": "",
  "x": "في تصنيف ثنائي بأصوات متساوية الوزن، العدد الفردي يمنع التعادل. مع أكتر من فئتين ممكن يحصل تعادل."
 },
 {
  "id": "8.21",
  "l": 8,
  "q": "With K=5, the neighbours are 3 of class A and 2 of class B. The new point is assigned to:",
  "o": [
   "neither class",
   "class A",
   "both classes",
   "class B"
  ],
  "a": 1,
  "r": {
   "rev": "L8 · Q21 · p.57",
   "own": "L8 · Q21"
  },
  "g": "",
  "w": "",
  "x": "التصويت بالأغلبية. الفئة A ليها 3 أصوات من 5."
 },
 {
  "id": "8.22",
  "l": 8,
  "q": "The distance between (1,2) and (4,6) is:",
  "o": [
   "3.5",
   "25",
   "5",
   "7"
  ],
  "a": 2,
  "r": {
   "rev": "L8 · Q22 · p.57",
   "own": "L8 · Q22"
  },
  "g": "",
  "w": "",
  "x": "الفرق الأفقي 3 والرأسي 4. الجذر التربيعي لـ 9 + 16 يساوي 5."
 },
 {
  "id": "8.23",
  "l": 8,
  "q": "TP=40, TN=30, FP=20, FN=10. Accuracy =",
  "o": [
   "0.70",
   "0.80",
   "0.57",
   "0.67"
  ],
  "a": 0,
  "r": {
   "rev": "L8 · Q23 · p.57",
   "own": "L8 · Q23"
  },
  "g": "",
  "w": "",
  "x": "الصح كله على إجمالي الحالات. (40 + 30) ÷ 100 = 0.70."
 },
 {
  "id": "8.24",
  "l": 8,
  "q": "TP=40, TN=30, FP=20, FN=10. Precision =",
  "o": [
   "0.80",
   "0.70",
   "0.60",
   "0.67"
  ],
  "a": 3,
  "r": {
   "rev": "L8 · Q24 · p.58",
   "own": "L8 · Q24"
  },
  "g": "",
  "w": "",
  "x": "من كل اللي توقعهم إيجابيين، كام واحد صح؟ 40 ÷ (40 + 20) ≈ 0.67."
 },
 {
  "id": "8.25",
  "l": 8,
  "q": "TP=40, TN=30, FP=20, FN=10. Recall =",
  "o": [
   "0.70",
   "0.60",
   "0.80",
   "0.67"
  ],
  "a": 2,
  "r": {
   "rev": "L8 · Q25 · p.58",
   "own": "L8 · Q25"
  },
  "g": "",
  "w": "",
  "x": "من كل الإيجابيين الحقيقيين، اكتشف كام واحد؟ 40 ÷ (40 + 10) = 0.80."
 },
 {
  "id": "8.26",
  "l": 8,
  "q": "If Precision = 0.5 and Recall = 1.0, F1 is about:",
  "o": [
   "0.50",
   "0.67",
   "1.50",
   "0.75"
  ],
  "a": 1,
  "r": {
   "rev": "L8 · Q26 · p.58",
   "own": "L8 · Q26"
  },
  "g": "",
  "w": "",
  "x": "المتوسط التوافقي 2 × 0.5 × 1 ÷ (0.5 + 1) ≈ 0.67."
 },
 {
  "id": "8.27",
  "l": 8,
  "q": "For a problem with 4 classes, the confusion matrix size is:",
  "o": [
   "2 × 2",
   "4 × 2",
   "4 × 4",
   "1 × 4"
  ],
  "a": 2,
  "r": {
   "rev": "L8 · Q27 · p.58",
   "own": "L8 · Q27"
  },
  "g": "",
  "w": "",
  "x": "لكل فئة صف للحقيقة وعمود للتوقع، يبقى 4 صفوف في 4 أعمدة."
 },
 {
  "id": "8.28",
  "l": 8,
  "q": "Accuracy is a good measure when:",
  "o": [
   "one class is very rare",
   "classes are nearly balanced",
   "there are no labels",
   "the output is continuous"
  ],
  "a": 1,
  "r": {
   "rev": "L8 · Q28 · p.58",
   "own": "L8 · Q28"
  },
  "g": "",
  "w": "",
  "x": "لو الفئات متقاربة الحجم وتكلفة الأخطاء متقاربة، الدقة الكلية بتدي صورة مفيدة."
 },
 {
  "id": "8.29",
  "l": 8,
  "q": "Which metric is the harmonic mean of precision and recall?",
  "o": [
   "Fitness",
   "Accuracy",
   "F1-score",
   "Error rate"
  ],
  "a": 2,
  "r": {
   "rev": "L8 · Q29 · p.58",
   "own": "L8 · Q29"
  },
  "g": "",
  "w": "",
  "x": "المتوسط التوافقي بيدي وزن للقياس الأضعف. F1 = 2PR / (P + R)."
 },
 {
  "id": "8.30",
  "l": 8,
  "q": "In a medical test, a sick patient predicted as healthy is a:",
  "o": [
   "True Negative",
   "True Positive",
   "False Positive",
   "False Negative"
  ],
  "a": 3,
  "r": {
   "rev": "L8 · Q30 · p.58",
   "own": "L8 · Q30"
  },
  "g": "",
  "w": "",
  "x": "الحقيقة إيجابية والتوقع سلبي، فالحالة إيجابية فاتت على النموذج."
 },
 {
  "id": "practice21",
  "l": 2,
  "q": "Using BFS, what is the sequence of visited nodes until G is selected? Test the goal when removed from the queue.",
  "o": [
   "S, A, B, C, D, E, F, H, I, G",
   "S, A, D, E, B, F, C, H, I, G",
   "S, A, D, E, G",
   "S, B, C, A, H, D, F, I, E, G"
  ],
  "a": 0,
  "r": {
   "practice": 21
  },
  "g": "search",
  "w": "",
  "x": "اقرأ كل مستوى من الشمال لليمين. في المستوى التاني D E F H I وبعد كده G في العمق 3."
 },
 {
  "id": "quiz1",
  "l": 2,
  "q": "Every plan in a scheduling problem costs one unit per action. Which search guarantees a plan with the fewest actions when the branching factor is finite?",
  "o": [
   "Depth-first search",
   "Breadth-first search",
   "Greedy best-first search with an arbitrary heuristic",
   "Hill climbing"
  ],
  "a": 1,
  "r": {
   "quiz": 1
  },
  "g": "",
  "w": "",
  "x": "مع تكلفة ثابتة لكل حركة، أول هدف بأقل عمق هو الأقل في عدد الحركات."
 },
 {
  "id": "quiz2",
  "l": 3,
  "q": "An action from U to V costs 4, and h(V) = 3. What is the largest h(U) that satisfies the consistency inequality for this action?",
  "o": [
   "3",
   "7",
   "4",
   "6"
  ],
  "a": 1,
  "r": {
   "quiz": 2
  },
  "g": "",
  "w": "",
  "x": "طبق شرط الاتساق h(U) ≤ 4 + 3. أكبر تقدير مسموح على الحافة دي هو 7."
 },
 {
  "id": "quiz3",
  "l": 2,
  "q": "A route planner knows the start and goal locations and can generate predecessors of any location. Which search strategy runs from both ends and looks for a meeting point?",
  "o": [
   "Bidirectional search",
   "Uniform-cost search",
   "Depth-limited search",
   "Iterative deepening search"
  ],
  "a": 0,
  "r": {
   "quiz": 3
  },
  "g": "",
  "w": "",
  "x": "ابدأ من البداية والهدف في نفس الوقت، لحد ما الجبهتين يتقابلوا."
 },
 {
  "id": "quiz4",
  "l": 3,
  "q": "A* has four frontier entries with (g, h) pairs P = (6, 5), Q = (3, 6), R = (8, 2), and T = (2, 10). Which entry is expanded next?",
  "o": [
   "P",
   "R",
   "Q",
   "T"
  ],
  "a": 2,
  "r": {
   "quiz": 4
  },
  "g": "",
  "w": "",
  "x": "اجمع كل زوج. قيم P وQ وR وT بالترتيب 11 و9 و10 و12، فالأولوية لـ Q."
 },
 {
  "id": "quiz5",
  "l": 1,
  "q": "An elevator accepts new calls while planning its stops. Which property captures the arrival of calls during planning?",
  "o": [
   "Static",
   "Episodic",
   "Dynamic",
   "Fully observable"
  ],
  "a": 2,
  "r": {
   "quiz": 5
  },
  "g": "",
  "w": "",
  "x": "طلبات جديدة بتظهر أثناء التخطيط، فالبيئة متغيرة."
 },
 {
  "id": "quiz6",
  "l": 1,
  "q": "A warehouse robot can see only the aisle it currently occupies. Which property describes its access to the current warehouse state?",
  "o": [
   "Partially observable",
   "Fully observable",
   "Deterministic",
   "Episodic"
  ],
  "a": 0,
  "r": {
   "quiz": 6
  },
  "g": "",
  "w": "",
  "x": "الرؤية محدودة بممر واحد ومبتغطيش حالة المخزن كلها."
 },
 {
  "id": "quiz7",
  "l": 1,
  "q": "A scanner classifies each submitted image, and its decision has no effect on later submissions. How is the task structured?",
  "o": [
   "Sequential",
   "Multi-agent",
   "Continuous",
   "Episodic"
  ],
  "a": 3,
  "r": {
   "quiz": 7
  },
  "g": "",
  "w": "",
  "x": "قرار كل صورة مستقل عن الصور اللي بعدها، فكل واحدة موقف منفصل."
 },
 {
  "id": "quiz8",
  "l": 6,
  "q": "Which strategy gives hill climbing another chance to find a better solution after it stops at a local maximum?",
  "o": [
   "Repeat the run from the same state with the same tie rules",
   "Remove all improving moves",
   "Start another run from a randomly chosen state",
   "Set the neighbor scores equal to the current score"
  ],
  "a": 2,
  "r": {
   "quiz": 8
  },
  "g": "",
  "w": "",
  "x": "تغيير مكان البداية ممكن يفتح طريق لقمة أعلى. تكرار نفس الشروط غالبًا هيوصلك لنفس المكان."
 },
 {
  "id": "quiz9",
  "l": 2,
  "q": "Uniform-cost search has a goal entry of cost 14 and a non-goal entry of cost 8 on its frontier. What should it do next?",
  "o": [
   "Return the cost-14 goal immediately",
   "Expand the cost-8 entry",
   "Discard the cost-14 goal",
   "Expand the shallower entry regardless of cost"
  ],
  "a": 1,
  "r": {
   "quiz": 9
  },
  "g": "",
  "w": "",
  "x": "اختار أصغر g قبل اختبار الهدف. الطريق اللي تكلفته 8 ممكن يوصل لهدف بأقل من 14."
 },
 {
  "id": "quiz10",
  "l": 2,
  "q": "A search frontier currently contains B, C, and D in that order. Breadth-first search expands B and generates E followed by F. What is the new frontier?",
  "o": [
   "E, F, C, D",
   "C, D, E, F",
   "F, E, C, D",
   "C, E, D, F"
  ],
  "a": 1,
  "r": {
   "quiz": 10
  },
  "g": "",
  "w": "",
  "x": "شيل B من المقدمة، سيب C وD في مكانهم، وضيف E وF في آخر الطابور."
 },
 {
  "id": "quiz11",
  "l": 2,
  "q": "One goal can be reached in two actions with costs 6 and 5. Another can be reached in three actions with costs 2, 2, and 3. These are the only goal paths. With positive action costs, what would breadth-first search and uniform-cost search return?",
  "o": [
   "Both return the two-action path.",
   "Both return the three-action path.",
   "Breadth-first returns the two-action path, and uniform-cost returns the three-action path.",
   "Breadth-first returns the three-action path, and uniform-cost returns the two-action path."
  ],
  "a": 2,
  "r": {
   "quiz": 11
  },
  "g": "",
  "w": "",
  "x": "البحث بالعرض بيركز على خطوتين مقابل تلاتة. التكلفة الموحدة بتقارن 11 مقابل 7 فتختار التلات خطوات."
 },
 {
  "id": "quiz12",
  "l": 1,
  "q": "Two routes both reach the destination. Which agent architecture ranks them using a score that combines travel time and fuel use?",
  "o": [
   "Utility-based agent",
   "Simple reflex agent",
   "Goal-based agent using only arrival as its criterion",
   "Random agent"
  ],
  "a": 0,
  "r": {
   "quiz": 12
  },
  "g": "",
  "w": "",
  "x": "الوصول متحقق للطريقين. مقياس المنفعة بيقارن الزمن والوقود عشان يفضّل طريق على التاني."
 },
 {
  "id": "quiz13",
  "l": 4,
  "q": "A MIN position has two possible moves. Each hands control to MAX, and the respective payoff pairs are (4, 12) and (8, 9). What value does MIN back up?",
  "o": [
   "9",
   "4",
   "8",
   "12"
  ],
  "a": 0,
  "r": {
   "quiz": 13
  },
  "g": "",
  "w": "",
  "x": "خد أكبر قيمة في كل زوج الأول، 12 و9. بعدين MIN تختار الأصغر 9."
 },
 {
  "id": "quiz14",
  "l": 6,
  "q": "Steepest-ascent hill climbing maximizes a score. The current score is 12, and three neighbors have scores 13, 18, and 15. What happens next?",
  "o": [
   "It stays at score 12",
   "It moves to score 18",
   "It moves to score 13",
   "It moves to score 15"
  ],
  "a": 1,
  "r": {
   "quiz": 14
  },
  "g": "",
  "w": "",
  "x": "في نسخة اختيار أفضل جار، أعلى تحسّن من 12 هو 18."
 },
 {
  "id": "quiz15",
  "l": 3,
  "q": "An edge X → Y costs 4. The true remaining costs are 7 from X and 3 from Y. Let h(X)=7 and h(Y)=2. Assume the other estimates are admissible. How should this heuristic be classified?",
  "o": [
   "Admissible and consistent",
   "Consistent but inadmissible",
   "Admissible but inconsistent",
   "Neither admissible nor consistent"
  ],
  "a": 2,
  "r": {
   "quiz": 15
  },
  "g": "",
  "w": "تصحيح لبيانات الكويز. الأصل قال إن أقصر تكلفة من X هي 8 رغم وجود طريق تكلفته 4 + 3. عدّلنا المثال للحفاظ على الفكرة.",
  "x": "التخمينان ≤ التكلفة الحقيقية، لكن 7 > 4 + 2. ده مثال على تخمين مقبول وغير متسق."
 },
 {
  "id": "quiz16",
  "l": 4,
  "q": "A MAX root can choose X or Y. After X, MIN chooses between payoffs 6 and 10. After Y, MIN chooses between 7 and 8. What is the root's minimax value?",
  "o": [
   "6",
   "7",
   "8",
   "10"
  ],
  "a": 1,
  "r": {
   "quiz": 16
  },
  "g": "",
  "w": "",
  "x": "الخصم بيضمنلك 6 من X أو 7 من Y. اختار الأكبر 7."
 },
 {
  "id": "quiz17",
  "l": 3,
  "q": "A frontier entry has h = 2, while two others have h = 4 and h = 5. Which priority change would make Greedy Best-First Search select the current h = 4 entry next?",
  "o": [
   "Reduce its g to 0",
   "Revise its h to 1",
   "Give it the deepest depth",
   "Give it the fewest children"
  ],
  "a": 1,
  "r": {
   "quiz": 17
  },
  "g": "",
  "w": "",
  "x": "الـ Greedy بيشوف h لوحدها. عشان تسبق 2 لازم تقلل التقدير لـ 1."
 },
 {
  "id": "quiz18",
  "l": 2,
  "q": "Uniform-cost search has three frontier entries with costs of 12, 7, and 9. Their names are R, X, and S, respectively. Which entry is selected next?",
  "o": [
   "R",
   "S",
   "All three are tied",
   "X"
  ],
  "a": 3,
  "r": {
   "quiz": 18
  },
  "g": "",
  "w": "",
  "x": "التكاليف 12 و7 و9. أقل تكلفة 7 تخص X."
 },
 {
  "id": "quiz19",
  "l": 2,
  "q": "On the same finite search tree, which property compares how many nodes an algorithm must keep in memory at once?",
  "o": [
   "Optimality",
   "Completeness",
   "Space complexity",
   "Time complexity"
  ],
  "a": 2,
  "r": {
   "quiz": 19
  },
  "g": "",
  "w": "",
  "x": "المطلوب أقصى عدد من العقد المخزنة مع بعض، فده تعقيد المساحة."
 },
 {
  "id": "quiz20",
  "l": 1,
  "q": "An automated greenhouse opens a roof vent when its controller issues a command. Which item is the actuator in its PEAS description?",
  "o": [
   "Humidity probe",
   "Target humidity range",
   "Outside weather",
   "Vent motor"
  ],
  "a": 3,
  "r": {
   "quiz": 20
  },
  "g": "",
  "w": "",
  "x": "الموتور بيحرك فتحة التهوية. حساس الرطوبة بيقيس بس."
 },
 {
  "id": "blind1",
  "l": 2,
  "q": "Which of the following is NOT a component of a search problem as listed in the lecture?",
  "o": [
   "Path cost",
   "Heuristic function",
   "Solution path",
   "Transition model"
  ],
  "a": 1,
  "r": {
   "blind": 1
  },
  "g": "",
  "w": "صياغة الاختيار C قابلة للنقاش، لأن مسار الحل عادةً ناتج عن البحث. اخترنا الإجابة حسب مفتاح الملف.",
  "x": "البحث الأعمى مش محتاج تخمين للمسافة الباقية. المقصود هنا الدالة الإضافية للبحث الموجّه."
 },
 {
  "id": "blind11",
  "l": 2,
  "q": "BFS on a binary tree rooted at A (A→B,C; B→D,E; C→F,G). Frontier = (C, D, E) and Explored = (A, B). What happens next?",
  "o": [
   "Expand D; the frontier becomes (E, F, G)",
   "Expand C; the frontier becomes (D, E, F, G)",
   "Expand E; the frontier becomes (C, D)",
   "Expand C; the frontier becomes (F, G, D, E)"
  ],
  "a": 1,
  "r": {
   "blind": 11
  },
  "g": "",
  "w": "",
  "x": "اطلع C من أول الطابور وسيب D وE. زوّد F ثم G في الآخر."
 },
 {
  "id": "blind21",
  "l": 2,
  "q": "UCS example: S connects to A (1), B (5), C (15); A–G costs 10, B–G costs 5. The frontier is A(1), B(5), C(15). After expanding A, the frontier is:",
  "o": [
   "G(11), C(15)",
   "B(5), C(15), G(10)",
   "B(5), G(11), C(15)",
   "A(1), B(5), G(11)"
  ],
  "a": 2,
  "r": {
   "blind": 21
  },
  "g": "",
  "w": "",
  "x": "بعد توسيع A يتولد G بتكلفة 1+10=11. رتّب التكاليف 5 ثم 11 ثم 15."
 },
 {
  "id": "blind2",
  "l": 2,
  "q": "In a search tree, the branches (edges) represent:",
  "o": [
   "Path costs",
   "Goal tests",
   "Actions",
   "States"
  ],
  "a": 2,
  "r": {
   "blind": 2
  },
  "g": "",
  "w": "",
  "x": "الحافة هي الفعل اللي بيغيّر الحالة، والعقدة بتمثل الحالة في مسار البحث."
 },
 {
  "id": "blind12",
  "l": 2,
  "q": "DFS on a binary tree (A → B,C and B → D,E, left to right). After A and B have been expanded, what is the frontier?",
  "o": [
   "(D, E, C)",
   "(C, D, E)",
   "(B, C)",
   "(D, E)"
  ],
  "a": 0,
  "r": {
   "blind": 12
  },
  "g": "",
  "w": "",
  "x": "أبناء B هما D وE. دخّلهم بالترتيب قبل C لأن البحث بالعمق."
 },
 {
  "id": "blind22",
  "l": 2,
  "q": "In UCS, why is the search NOT stopped as soon as the goal is first generated?",
  "o": [
   "UCS never applies a goal test",
   "The frontier must be empty before stopping",
   "The goal can only be added to the explored set",
   "A cheaper path to the goal may still be found"
  ],
  "a": 3,
  "r": {
   "blind": 22
  },
  "g": "",
  "w": "",
  "x": "ممكن تكتشف هدف بتكلفة 11 وبعدها توصل لنفسه بتكلفة 10، فاستنى لحد سحبه."
 },
 {
  "id": "blind13",
  "l": 2,
  "q": "BFS is guaranteed to return an optimal (least-cost) solution when:",
  "o": [
   "The branching factor is small",
   "Every step has the same cost",
   "The state space is a tree",
   "The solution is at a shallow depth"
  ],
  "a": 1,
  "r": {
   "blind": 13
  },
  "g": "",
  "w": "",
  "x": "مع تساوي تكلفة الخطوة الموجبة، أقل عمق يساوي أقل تكلفة."
 },
 {
  "id": "blind4",
  "l": 2,
  "q": "The frontier is also known as the:",
  "o": [
   "Closed set",
   "Solution path",
   "Fringe / open set",
   "Explored set"
  ],
  "a": 2,
  "r": {
   "blind": 4
  },
  "g": "",
  "w": "",
  "x": "الأسماء Frontier وFringe وOpen set معناها العقد المنتظرة."
 },
 {
  "id": "blind14",
  "l": 2,
  "q": "Which statement best explains why DFS needs far less memory than BFS?",
  "o": [
   "It always expands fewer nodes in total",
   "It never uses a frontier",
   "It discards every node after its goal test",
   "It keeps only the current path and the unexpanded siblings along it"
  ],
  "a": 3,
  "r": {
   "blind": 14
  },
  "g": "",
  "w": "",
  "x": "البحث بالعمق محتاج المسار الحالي وإخوته المنتظرين بدل مستوى كامل في الشجرة."
 },
 {
  "id": "blind24",
  "l": 2,
  "q": "Which statement about depth-first search is correct?",
  "o": [
   "It is optimal whenever step costs are equal",
   "It is complete whenever the branching factor is finite",
   "Its time complexity is O(b^d), where d is the solution depth",
   "It may fail to find an existing solution if the tree has infinite depth"
  ],
  "a": 3,
  "r": {
   "blind": 24
  },
  "g": "",
  "w": "",
  "x": "فرع لا نهائي ممكن يمنع DFS من الرجوع لفرع تاني فيه الحل."
 },
 {
  "id": "blind5",
  "l": 2,
  "q": "Which strategy uses a FIFO queue for its frontier?",
  "o": [
   "Depth-limited search",
   "Iterative deepening search",
   "Breadth-first search",
   "Depth-first search"
  ],
  "a": 2,
  "r": {
   "blind": 5
  },
  "g": "",
  "w": "",
  "x": "طابور FIFO بيخدم الأقدم، وده سلوك البحث بالعرض."
 },
 {
  "id": "blind15",
  "l": 2,
  "q": "In depth-limited search, a 'cutoff' result means:",
  "o": [
   "No solution was found within the depth limit, but a deeper one may exist",
   "The goal was found exactly at the limit",
   "The problem has no solution at all",
   "The frontier became empty"
  ],
  "a": 0,
  "r": {
   "blind": 15
  },
  "g": "",
  "w": "",
  "x": "القطع معناه لسه فيه احتمال لحل أعمق من الحد الحالي."
 },
 {
  "id": "blind25",
  "l": 2,
  "q": "Why is the repeated generation of upper-level nodes in iterative deepening search acceptable?",
  "o": [
   "IDS uses a priority queue to skip them",
   "Most nodes are at the deepest level, so the repeated work is a small fraction",
   "The upper levels are never regenerated",
   "IDS caches every node it has generated"
  ],
  "a": 1,
  "r": {
   "blind": 25
  },
  "g": "",
  "w": "",
  "x": "في شجرة بتتفرع بانتظام أغلب العقد في آخر مستوى، فعُقد المستويات الأولى قليلة مقارنة بيه."
 },
 {
  "id": "blind6",
  "l": 2,
  "q": "A search strategy is defined by:",
  "o": [
   "The cost of the optimal solution",
   "The size of the state space",
   "The number of goal states",
   "The order in which nodes are expanded"
  ],
  "a": 3,
  "r": {
   "blind": 6
  },
  "g": "",
  "w": "",
  "x": "الاستراتيجية بتقرر مين العقدة الجاية اللي هتتوسع من القائمة."
 },
 {
  "id": "blind16",
  "l": 2,
  "q": "Depth-limited search with ℓ = 2 is run on a tree whose only goal is at depth 4. The result is:",
  "o": [
   "The goal, with the optimal path",
   "Failure (no solution exists)",
   "An infinite loop",
   "Cutoff"
  ],
  "a": 3,
  "r": {
   "blind": 16
  },
  "g": "",
  "w": "",
  "x": "الهدف في المستوى 4 لكن البحث بيقف عند 2، فدي حالة قطع."
 },
 {
  "id": "blind26",
  "l": 2,
  "q": "Depth-limited search with limit ℓ is on a tree with finite b and a solution at depth d. It can be incomplete when:",
  "o": [
   "every step cost equals 1",
   "b is finite",
   "ℓ > d",
   "ℓ < d"
  ],
  "a": 3,
  "r": {
   "blind": 26
  },
  "g": "",
  "w": "",
  "x": "لو حد العمق أصغر من عمق أقرب هدف، البحث مش هيوصله."
 },
 {
  "id": "blind7",
  "l": 2,
  "q": "Uninformed search is also known as:",
  "o": [
   "Blind search",
   "Informed search",
   "Greedy search",
   "Heuristic search"
  ],
  "a": 0,
  "r": {
   "blind": 7
  },
  "g": "",
  "w": "",
  "x": "البحث غير الموجّه مبيستخدمش تقديرات تقرّبه من الهدف، فعشان كده اسمه أعمى."
 },
 {
  "id": "blind17",
  "l": 2,
  "q": "What is the purpose of iterative deepening search?",
  "o": [
   "To order the frontier by path cost",
   "To find a suitable depth limit by increasing it gradually until a goal is found",
   "To avoid ever using a stack",
   "To search from both the start and the goal"
  ],
  "a": 1,
  "r": {
   "blind": 17
  },
  "g": "",
  "w": "",
  "x": "جرّب حدود أكبر تدريجيًا لحد ما توصل لأول عمق فيه هدف."
 },
 {
  "id": "blind27",
  "l": 2,
  "q": "Which condition is required for bidirectional search to be applicable?",
  "o": [
   "A heuristic function must be available",
   "The search tree must be infinite",
   "The goal state is known and its predecessors can be generated",
   "Step costs must differ"
  ],
  "a": 2,
  "r": {
   "blind": 27
  },
  "g": "",
  "w": "",
  "x": "للبحث من ناحية الهدف لازم تعرفه وتقدر تجيب الحالات اللي بتوصّل ليه."
 },
 {
  "id": "blind8",
  "l": 2,
  "q": "Data-driven search is also called:",
  "o": [
   "Backward chaining",
   "Forward chaining",
   "Bidirectional chaining",
   "Goal chaining"
  ],
  "a": 1,
  "r": {
   "blind": 8
  },
  "g": "",
  "w": "",
  "x": "ابدأ بالحقائق المعروفة وطبّق القواعد لقدام عشان تستنتج نتايج جديدة."
 },
 {
  "id": "blind28",
  "l": 2,
  "q": "Which pair gives the time and space complexity of depth-limited search?",
  "o": [
   "Time O(bℓ), space O(b^ℓ)",
   "Time O(b^d), space O(b^d)",
   "Time O(b^ℓ), space O(bℓ)",
   "Time O(b^m), space O(bm)"
  ],
  "a": 2,
  "r": {
   "blind": 28
  },
  "g": "",
  "w": "",
  "x": "بتزور لحد رتبة b^ℓ عقدة، وبتخزن المسار والإخوة لحد العمق ℓ."
 },
 {
  "id": "blind9",
  "l": 2,
  "q": "In depth-first search, new nodes are inserted:",
  "o": [
   "In order of increasing path cost",
   "Directly into the explored set",
   "At the front of the frontier",
   "At the end of the frontier"
  ],
  "a": 2,
  "r": {
   "blind": 9
  },
  "g": "",
  "w": "",
  "x": "في DFS حط الأبناء قبل العقد القديمة عشان تغوص في الفرع الحالي."
 },
 {
  "id": "blind19",
  "l": 2,
  "q": "Uniform-cost search always expands the frontier node with the lowest:",
  "o": [
   "Estimated distance to the goal",
   "Path cost g(n)",
   "Number of children",
   "Depth"
  ],
  "a": 1,
  "r": {
   "blind": 19,
   "m23": 17,
   "n23": 9
  },
  "g": "",
  "w": "",
  "x": "المقارنة في UCS بتكون على مجموع تكلفة الحواف من البداية للعقدة."
 },
 {
  "id": "blind29",
  "l": 2,
  "q": "Which algorithm is complete, optimal for equal step costs, and has time O(b^d) with space only O(bd)?",
  "o": [
   "Bidirectional search",
   "Depth-first search",
   "Breadth-first search",
   "Iterative deepening search"
  ],
  "a": 3,
  "r": {
   "blind": 29
  },
  "g": "",
  "w": "",
  "x": "التعميق التكراري بيجمع وقت البحث بالعرض تقريبًا مع ذاكرة متناسبة مع العمق."
 },
 {
  "id": "blind20",
  "l": 2,
  "q": "Uniform-cost search behaves exactly like breadth-first search when:",
  "o": [
   "All step costs are equal",
   "All step costs are zero",
   "The goal is at depth 1",
   "The graph is a tree"
  ],
  "a": 0,
  "r": {
   "blind": 20
  },
  "g": "",
  "w": "",
  "x": "التكلفة الموجبة الثابتة بتخلي g متناسبة مع العمق، مع نفس فك التعادل."
 },
 {
  "id": "blind30",
  "l": 2,
  "q": "In the graph S–A (1), S–B (5), S–C (15), A–G (10), B–G (5), C–G (5), BFS applies the goal test when a node is generated and expands children alphabetically. Which solution does it return?",
  "o": [
   "S → A → G with cost 11, which is not optimal",
   "S → C → G with cost 20",
   "S → B → G with cost 10, which is optimal",
   "No solution is found"
  ],
  "a": 0,
  "r": {
   "blind": 30
  },
  "g": "",
  "w": "",
  "x": "من A بيتولد الهدف الأول بتكلفة 1 + 10 = 11. اختبار الهدف لحظة التوليد بيوقفنا قبل ما نجرب B."
 },
 {
  "id": "extra1",
  "l": 2,
  "q": "On the April graph, which is the final DFS path if B is explored before D and C before E?",
  "o": [
   "S A B C E F G",
   "S A B E F G",
   "S D E F G",
   "S A B C G"
  ],
  "a": 1,
  "r": {
   "extra": 1
  },
  "g": "apr",
  "w": "",
  "x": "الفرع C مسدود. سجلناه في الزيارة لكن رجعنا لـ B قبل التوجه إلى E."
 },
 {
  "id": "extra2",
  "l": 3,
  "q": "On the November graph, what is the cost of the optimal path from S to G?",
  "o": [
   "9",
   "10",
   "11",
   "12"
  ],
  "a": 2,
  "r": {
   "extra": 2
  },
  "g": "nov",
  "w": "",
  "x": "المسار عبر A ثم C ثم F تكلفته 2 + 3 + 4 + 2 = 11، مقابل 12 عبر B."
 },
 {
  "id": "extra3",
  "l": 3,
  "q": "After expanding C with A*, which node is selected next? Use alphabetical ties.",
  "o": [
   "F",
   "B",
   "D",
   "G"
  ],
  "a": 1,
  "r": {
   "extra": 3
  },
  "g": "nov",
  "w": "",
  "x": "العقدتان B وF عندهما f=11، لكن B تسبق أبجديًا."
 },
 {
  "id": "extra4",
  "l": 3,
  "q": "In the April graph, what is the cost of the path returned by A*?",
  "o": [
   "13",
   "13.5",
   "14.5",
   "19.5"
  ],
  "a": 1,
  "r": {
   "extra": 4
  },
  "g": "apr",
  "w": "",
  "x": "اجمع على المسار الفعلي S D E F G. التكلفة 4 + 2 + 4 + 3.5 = 13.5."
 },
 {
  "id": "extra5",
  "l": 3,
  "q": "If h(S) = 6, h(A) = 4 and c(S,A) = 1, which local condition fails?",
  "o": [
   "Completeness",
   "Consistency",
   "Finite branching",
   "Goal test"
  ],
  "a": 1,
  "r": {
   "extra": 5
  },
  "g": "",
  "w": "",
  "x": "شرط الاتساق محتاج 6 ≤ 1+4، وده مش صحيح."
 },
 {
  "id": "extra6",
  "l": 4,
  "q": "With left-to-right alpha-beta, how many terminal values are evaluated in the November tree?",
  "o": [
   "6",
   "7",
   "8",
   "9"
  ],
  "a": 1,
  "r": {
   "extra": 6
  },
  "g": "tn",
  "w": "",
  "x": "بنفحص 3 تحت D وواحدة تحت E و3 تحت F، ونقطع G. المجموع 7."
 },
 {
  "id": "extra7",
  "l": 6,
  "q": "Under roulette-wheel selection, what is the probability of selecting the individual with fitness 9 from [3, 9, 6]?",
  "o": [
   "1/3",
   "1/6",
   "1/2",
   "2/3"
  ],
  "a": 2,
  "r": {
   "extra": 7
  },
  "g": "",
  "w": "",
  "x": "اقسم اللياقة 9 على مجموع اللياقات 18."
 },
 {
  "id": "extra8",
  "l": 7,
  "q": "Which assignment disproves {P ⇒ Q} ⊨ Q?",
  "o": [
   "P=T, Q=T",
   "P=T, Q=F",
   "P=F, Q=T",
   "P=F, Q=F"
  ],
  "a": 3,
  "r": {
   "extra": 8
  },
  "g": "",
  "w": "",
  "x": "لازم القاعدة تبقى صحيحة والنتيجة غلط. لو P وQ غلط الشرط صحيح وQ خطأ."
 },
 {
  "id": "extra9",
  "l": 7,
  "q": "Which fact is derived first using forward chaining from {R, R ⇒ S, S ⇒ T}?",
  "o": [
   "T",
   "S",
   "¬R",
   "¬S"
  ],
  "a": 1,
  "r": {
   "extra": 9
  },
  "g": "",
  "w": "",
  "x": "معاك R، طبق القاعدة الأولى وطلع S. بعدها تقدر تشتق T."
 },
 {
  "id": "extra10",
  "l": 8,
  "q": "What is the specificity of the model? Malignant is positive.",
  "o": [
   "17/20",
   "8/10",
   "8/11",
   "17/19"
  ],
  "a": 0,
  "r": {
   "extra": 10
  },
  "g": "tumor",
  "w": "",
  "x": "النوعية بتقيس اكتشاف السلبي الحقيقي. TN/(TN+FP) = 17/20."
 },
 {
  "id": "extra11",
  "l": 8,
  "q": "Which change increases recall while TP remains fixed and positive?",
  "o": [
   "More FP",
   "More FN",
   "Fewer FN",
   "More TN"
  ],
  "a": 2,
  "r": {
   "extra": 11
  },
  "g": "",
  "w": "",
  "x": "المقام هو TP + FN. لما تقل الحالات اللي فاتتك، الاستدعاء يزيد."
 },
 {
  "id": "extra12",
  "l": 8,
  "q": "Which KNN feature pair is closest to (2, 3) under Euclidean distance?",
  "o": [
   "(3, 5)",
   "(4, 4)",
   "(2, 1)",
   "(5, 3)"
  ],
  "a": 2,
  "r": {
   "extra": 12
  },
  "g": "",
  "w": "",
  "x": "قارن مربعات المسافات 5 و5 و4 و9. أصغر واحدة 4، يعني المسافة 2."
 },
 {
  "id": "extra13",
  "l": 1,
  "q": "Two routes both reach the station. One has lower tolls but takes longer. Which agent can explicitly trade time against money?",
  "o": [
   "Simple reflex",
   "Table lookup only",
   "Utility-based",
   "Goal-only"
  ],
  "a": 2,
  "r": {
   "extra": 13
  },
  "g": "",
  "w": "",
  "x": "الاتنين حققوا الهدف. المفاضلة بين الوقت والفلوس محتاجة دالة منفعة."
 },
 {
  "id": "extra14",
  "l": 3,
  "q": "For the review graph, which node remains in the frontier with f = 7 when the goal is selected?",
  "o": [
   "A",
   "B",
   "C",
   "D"
  ],
  "a": 1,
  "r": {
   "extra": 14
  },
  "g": "review",
  "w": "",
  "x": "وصلنا لـ B بتكلفة 3 وتخمين 4. فضل منتظر لأن G قيمتها 6."
 },
 {
  "id": "extra15",
  "l": 8,
  "q": "In a binary dataset, 95% of labels are negative. A model always predicts negative. What are accuracy and positive recall?",
  "o": [
   "95% and 0%",
   "95% and 95%",
   "5% and 0%",
   "0% and 95%"
  ],
  "a": 0,
  "r": {
   "extra": 15
  },
  "g": "",
  "w": "",
  "x": "هيصيب كل السلبيات ويفوّت كل الإيجابيات، فالدقة العالية لوحدها خادعة."
 },
 {
  "id": "game",
  "l": 4,
  "q": "Apply minimax and label each internal node. Which move should MAX choose? With left-to-right alpha-beta, cross out the pruned nodes.",
  "o": [],
  "a": null,
  "r": {
   "bs": "Q2",
   "jan": "Q1",
   "rev": "L4 · Exam 2"
  },
  "g": "final",
  "w": "",
  "x": "ابدأ من أسفل عند MAX. في المرور التاني من الشمال، افصل بين القيمة الكاملة للعقدة وأول قيمة تكفي لاتخاذ قرار القطع.",
  "model": "Bottom MAX values: 8, 9, 10, 5, 13.\nMIN values: min(8,9)=8 and min(10,5,13)=5. Root = 8, choose LEFT.\nAt the second MAX, the first leaf 8 reaches β=8. Prune 9 and 5.\nAt the right MIN, β falls to 5 ≤ α=8. Prune the last MAX subtree (13,6).",
  "kind": "game"
 },
 {
  "id": "conf",
  "l": 8,
  "q": "Use Yes as positive. Identify TP, TN, FP and FN. Calculate accuracy, precision, recall and F1.",
  "o": [],
  "a": null,
  "r": {
   "jan": "Q3A",
   "sheet3": "Q5",
   "rev": "L8 · Exam 1"
  },
  "g": "conf",
  "w": "",
  "x": "خلي بالك، العمود الأول هنا سلبي. عشان تحسب Precision اجمع عمود Yes، وعشان Recall اجمع صف Yes.",
  "model": "TP=105, TN=55, FP=15, FN=10.\nAccuracy = 160/185 = 86.49%.\nPrecision = 105/120 = 87.50%.\nRecall = 105/115 = 91.30%.\nF1 = 210/235 = 89.36%.",
  "kind": "metrics"
 },
 {
  "id": "drinks",
  "l": 8,
  "q": "Classify X = (8,2) using Euclidean KNN with K=1 and K=3. Show distances to all rows.",
  "o": [],
  "a": null,
  "r": {
   "jan": "Q3B",
   "rev": "L8 · Exam 2"
  },
  "g": "drinks",
  "w": "",
  "x": "في الورقة مكتوب أربع مشروبات لكن الجدول فيه خمس عينات. احسب الخمسة، ورتّب بالمسافة مش بترتيب الصفوف.",
  "model": "Distances in row order: √37, √2, √52, 7, 1.\nNearest: (9,2) Health, (9,1) Health, (7,8) Energy.\nK=1 → Health drink. K=3 → Health drink by 2 votes to 1.",
  "kind": "knn"
 },
 {
  "id": "tt",
  "l": 7,
  "q": "KB = (¬A ∨ ¬B) ∧ (¬A ∨ C), α = A ∧ ¬C. Does KB entail α? Justify by truth table.",
  "o": [],
  "a": null,
  "r": {
   "sheet3": "Q1"
  },
  "g": "",
  "w": "",
  "x": "شوف الصفوف اللي فيها KB بتساوي 1. لو لقيت ولو صف واحد النتيجة فيه صفر يبقى مفيش استلزام.",
  "model": "A B C   /   KB   /   α\n0 0 0   /   1   /   0\n0 0 1   /   1   /   0\n0 1 0   /   1   /   0\n0 1 1   /   1   /   0\n1 0 0   /   0   /   1\n1 0 1   /   1   /   0\n1 1 0   /   0   /   1\n1 1 1   /   0   /   0\nKB ⊭ α. For example, A=B=C=0 makes KB true and α false.",
  "kind": "logic"
 },
 {
  "id": "review",
  "l": 3,
  "q": "Find the shortest path from S to G using A*. Show the frontier and explored set at each iteration. Give the path and cost. Break ties alphabetically.",
  "o": [],
  "a": null,
  "r": {
   "bs": "Q4"
  },
  "g": "review",
  "w": "",
  "x": "اكتب الجدول قبل كل سحب. ظهور G أول مرة بتكلفة 10 مش معناه إننا نقف. حسّنها عن طريق C واحذف التكلفة القديمة.",
  "model": "Frontier (f) / Explored\nS5 / —\nA4, G10 / S\nC4, B7, G10 / S A\nG6, B7, D11 / S A C\nVisits S A C G. Path S → A → C → G. Cost 1 + 1 + 4 = 6.",
  "kind": "search"
 },
 {
  "id": "student",
  "l": 8,
  "q": "For a new student with 8 study hours and GPA 3.2, fill in the Euclidean distances. Predict the grade for K=1 and K=3.",
  "o": [],
  "a": null,
  "r": {
   "jun": "Q2a"
  },
  "g": "students",
  "w": "",
  "x": "متقرّبش المسافات لعدد صحيح قبل الترتيب. أقرب طالبين فرق المسافة بينهم صغير، والتصويت بيتغيّر لما تزود K.",
  "model": "Distances in row order: √36.64 ≈ 6.053, √4.04 ≈ 2.010, √4.16 ≈ 2.040, √1.16 ≈ 1.077, √1.01 ≈ 1.005.\nK=1 → A. K=3 → A, B, B → B.",
  "kind": "knn"
 },
 {
  "id": "a24",
  "l": 3,
  "q": "Trace A* from S to G. Give the frontier, explored set, final path and path cost. Break ties alphabetically.",
  "o": [],
  "a": null,
  "r": {
   "old": "Q2",
   "rev": "L3 · Exam 1",
   "f24": "Q4B"
  },
  "g": "oldA",
  "w": "",
  "x": "متنساش تحديث C عن طريق B، وD عن طريق C. بعد E بنوصل لهدف بتكلفة 9، لكن فيه D بتقييم أقل فتكمّل.",
  "model": "Frontier (f) / explored\nS6 / —\nA6 B7 / S\nB7 C9 / S A\nC8 D9.5 / S A B\nE8 D8.5 / S A B C\nD8.5 G9 / S A B C E\nF8 G9 / S A B C E D\nG8 / S A B C E D F\nVisits S A B C E D F G. Path S → B → C → D → F → G. Cost 3+1+1+2+1=8.",
  "kind": "search"
 },
 {
  "id": "ga",
  "l": 6,
  "q": "Fitness is the sum of positions of 1s, numbered 1 to 8 from the left. Rank x1=10100000, x2=11001010, x3=10101110, x4=00111010. Cross the best with the second and third best at the midpoint. Evaluate all offspring and compare total fitness.",
  "o": [],
  "a": null,
  "r": {
   "sheet2": "Q4"
  },
  "g": "",
  "w": "",
  "x": "هنا اللياقة مجموع أرقام الأماكن اللي فيها واحد. اقطع بعد رابع بت. تقدر تراجع الناتج بجمع لياقة الأبوين ومقارنتها بالابنين لكل زوج.",
  "model": "x1=1+3=4, x2=1+2+5+7=15, x3=1+3+5+6+7=22, x4=3+4+5+7=19. Total 60.\nRank x3, x4, x2, x1.\n1010·1110 × 0011·1010 → 10101010 (16), 00111110 (25).\n1010·1110 × 1100·1010 → 10101010 (16), 11001110 (21).\nTotal 78, mean 19.5 vs 15. Overall fitness improved by 30%.",
  "kind": "local"
 },
 {
  "id": "trace",
  "l": 3,
  "q": "Run A* on the November graph with alphabetical ties. Write the sorted frontier at every step, the visit order, the returned path and its cost.",
  "o": [],
  "a": null,
  "r": {
   "extra": "E3"
  },
  "g": "nov",
  "w": "",
  "x": "افصل جدول الانتظار عن سلسلة الآباء. لاحظ إن B وD اتزاروا لكن ولا واحد منهم أب للعقدة F في أرخص طريق.",
  "model": "Frontier by f, before each pop\nS10 → A10 B11 → C10 B11 D12 → B11 F11 D12 → D11 F11 E12 → F11 E12 G15 → G11 E12.\nVisit order: S A C B D F G.\nPath: S → A → C → F → G. Cost 2+3+4+2=11.",
  "kind": "search"
 },
 {
  "id": "dfs",
  "l": 2,
  "q": "Trace DFS and UCS from S to G. Write frontier and explored lists. Break ties alphabetically and report the final paths.",
  "o": [],
  "a": null,
  "r": {
   "old": "Q1A",
   "rev": "L2 · Exam 1"
  },
  "g": "old",
  "w": "",
  "x": "في DFS، بعد A نحط أبناءها قبل B وC. في UCS بنغيّر تكلفة G أكتر من مرة. المسار النهائي بنجيبه بتتبع الآباء مش بنسخ الزيارات.",
  "model": "DFS frontier / explored\nS / —\nA B C / S\nD E G B C / S A\nE G B C / S A D\nG B C / S A D E\nVisits S A D E G. Path S → A → G, cost 18.\nUCS frontier / explored\nS0 / —\nB1 A3 C8 / S\nA3 C8 G21 / S B\nD6 C8 E10 G18 / S B A\nC8 E10 G18 / S B A D\nE10 G13 / S B A D C\nG13 / S B A D C E\nVisits S B A D C E G. Path S → C → G, cost 13.",
  "kind": "search"
 },
 {
  "id": "tours",
  "l": 6,
  "q": "Start with A–B–C–D–A. Minimize tour length by swapping any two intermediate cities while A stays fixed. State the final tour. Is it optimal?",
  "o": [],
  "a": null,
  "r": {
   "sheet2": "Q3"
  },
  "g": "tours",
  "w": "",
  "x": "احسب تكلفة الرجوع لـ A لأن الشيت طلب جولة مغلقة. افحص التبديلات الثلاثة ووقف لو مفيش تحسّن صارم.",
  "model": "ABCD A = 4+3+2+8 = 17.\nACBD A = 6+3+5+8 = 22. ADCB A = 8+2+3+4 = 17. ABDC A = 4+5+2+6 = 17.\nStay at ABCDA, cost 17. Yes, symmetric reverse tours cover all remaining permutations. The minimum is 17.",
  "kind": "local"
 },
 {
  "id": "t24",
  "l": 4,
  "q": "Label all minimax values and choose the root move. Also trace alpha-beta left to right as required in Sheet 2.",
  "o": [],
  "a": null,
  "r": {
   "old": "Q3",
   "rev": "L4 · Exam 1",
   "sheet2": "Q1"
  },
  "g": "t24",
  "w": "",
  "x": "الميد طالب القيم والحركة. الشيت ضاف القطع. بعد الفرع الأول الجذر يضمن 6، ولو MIN نزلت عنه هتقطع باقي فرعها.",
  "model": "MAX groups under A = (6,8,9), B = (8,4,9), C = (3,9,9).\nMIN values A=6, B=4, C=3. Root = 6 → A.\nAt A₂, 8 ≥ 6, prune 3 and 2. At A₃, 7 ≥ 6, prune 9.\nAt B the second child gives 4 ≤ 6. Prune all B₃. At C the first child gives 3 ≤ 6. Prune C₂ and C₃.",
  "kind": "game"
 },
 {
  "id": "taxi",
  "l": 1,
  "q": "Specify PEAS and the six task environment properties of an autonomous taxi.",
  "o": [],
  "a": null,
  "r": {
   "old": "Q1",
   "rev": "L1 · Exam 1"
  },
  "g": "",
  "w": "",
  "x": "اربط كل أداة بوظيفتها. الزحمة بتتغير ونوايا السواقين مش معروفة، وقرارك النهارده بيأثر على موقعك بعد لحظة.",
  "model": "P — safe, fast, legal, comfortable and profitable trips.\nE — roads, traffic, pedestrians and customers.\nA — steering, accelerator, brakes, signals and horn.\nS — cameras, LiDAR, GPS and speedometer.\nPartially observable, multi-agent, stochastic, sequential, dynamic, continuous.",
  "kind": "theory"
 },
 {
  "id": "macro",
  "l": 8,
  "q": "Compute precision, recall and F1 per class, then find Macro-F1 and accuracy.",
  "o": [],
  "a": null,
  "r": {
   "slide": "L8 · p.22"
  },
  "g": "macro",
  "w": "",
  "x": "لكل فئة حدد الخانة على القطر. اقسمها على عمودها لحساب Precision، وعلى صفها لحساب Recall. المتوسط النهائي لكل الفئات بالتساوي.",
  "model": "C1: P=3/4, R=3/4, F1=0.75.\nC2: P=3/3, R=3/4, F1=6/7.\nC3: P=1/3, R=1/2, F1=2/5.\nMacro-F1 ≈ (0.75+0.857+0.4)/3 = 0.669. Accuracy = 7/10 = 70%.",
  "kind": "metrics"
 },
 {
  "id": "kb",
  "l": 7,
  "q": "KB = {P ⇒ (R ∨ S), ¬P ⇒ (R ∨ S), ¬S, (R ∨ U) ⇒ Q}. Convert to CNF and prove Q by resolution by contradiction.",
  "o": [],
  "a": null,
  "r": {
   "bs": "Q3",
   "jan": "Q2",
   "rev": "L7 · Exam 1"
  },
  "g": "",
  "w": "",
  "x": "ركز في آخر سهم. نفي القوس بيتوزع بقانون دي مورجان، فبيطلع منه عبارتين. ضيف نفي Q للحل واستخدم أول جملتين للتخلص من P.",
  "model": "C1 = ¬P ∨ R ∨ S   \n   C2 = P ∨ R ∨ S   \n   C3 = ¬S\nC4 = ¬R ∨ Q   \n   C5 = ¬U ∨ Q\nAdd C6 = ¬Q. Resolve C1 and C2 to obtain R ∨ S.\nResolve with C3 to obtain R. With C4 derive Q. With C6 obtain □. Hence KB ⊨ Q.",
  "kind": "cnf"
 },
 {
  "id": "e1-1",
  "l": 1,
  "q": "Define an intelligent agent and list four properties that make an agent intelligent.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L1 · Essay 1",
   "own": "L1 · Essay 1"
  },
  "g": "",
  "w": "",
  "x": "اقسم تعريفك لاستقبال وتنفيذ، وبعدها اذكر أربع صفات مختلفة.",
  "model": "An agent perceives its environment through sensors and acts on it through actuators.\nIntelligent: actions fit its goals and circumstances; flexible to changing environments and goals; learns from experience; makes appropriate choices despite perceptual limits and limited resources.",
  "kind": "theory"
 },
 {
  "id": "e1-2",
  "l": 1,
  "q": "Give the PEAS description of an autonomous hospital delivery robot.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L1 · Essay 2",
   "own": "L1 · Essay 2"
  },
  "g": "",
  "w": "",
  "x": "اكتب الحروف الأربعة. النتيجة اللي تقيسها غير الجهاز اللي بيقيس أو بينفّذ.",
  "model": "Performance: medications delivered correctly and on time, no collisions.\nEnvironment: corridors, rooms, patients, staff.\nActuators: wheels/motors, storage drawer, speaker.\nSensors: camera, LiDAR, proximity sensors, battery sensor.",
  "kind": "theory"
 },
 {
  "id": "e1-3",
  "l": 1,
  "q": "Compare reflex, planning, goal-based and utility-based agents.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L1 · Essay 3",
   "own": "L1 · Essay 3"
  },
  "g": "",
  "w": "",
  "x": "قارن على أساس المعلومة المستخدمة في القرار، واذكر الفرق بين الوصول للهدف والمفاضلة بين الحلول.",
  "model": "Reflex — applies a rule to the current percept.\nPlanning — predicts consequences using a world model.\nGoal-based — checks whether actions achieve the target.\nUtility-based — ranks outcomes by desirability.",
  "kind": "theory"
 },
 {
  "id": "e1-4",
  "l": 1,
  "q": "Classify these environments: chess with a clock, and medical diagnosis. Justify.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L1 · Essay 4",
   "own": "L1 · Essay 4"
  },
  "g": "",
  "w": "",
  "x": "رتّب الإجابة على ست خصائص. في الشطرنج الساعة بتغيّر التقييم حتى لو القطع ثابتة. في التشخيص الحالة الحقيقية مش ظاهرة بالكامل والمرض ممكن يتغير.",
  "model": "Chess with clock: fully observable, multi-agent, deterministic, sequential, semi-dynamic, discrete.\nMedical diagnosis: partially observable, single-agent, stochastic, sequential, dynamic, continuous.",
  "kind": "theory"
 },
 {
  "id": "e1-5",
  "l": 1,
  "q": "Explain the Chinese Room argument and the difference between weak and strong AI.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L1 · Essay 5",
   "own": "L1 · Essay 5"
  },
  "g": "",
  "w": "",
  "x": "ابدأ بالمثال ثم فرّق بين تطبيق قواعد على رموز وفهم معناها.",
  "model": "A person in a room follows rules to answer Chinese symbols so well that outsiders think he understands Chinese, although he only manipulates symbols.\nWeak AI: machines simulate intelligence. Strong AI: machines really understand and are intelligent. Searle argues that simulation is not understanding.",
  "kind": "theory"
 },
 {
  "id": "e2-1",
  "l": 2,
  "q": "List and define the four criteria used to measure problem-solving performance.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L2 · Essay 1",
   "own": "L2 · Essay 1"
  },
  "g": "",
  "w": "",
  "x": "اسأل بالترتيب هل هلاقي حل؟ هل هو الأفضل؟ هزور كام عقدة؟ هخزّن كام عقدة مع بعض؟",
  "model": "Completeness — finds a solution whenever one exists.\nOptimality — returns a minimum-cost solution.\nTime — nodes generated or expanded. Space — maximum nodes held in memory at once.",
  "kind": "theory"
 },
 {
  "id": "e2-2",
  "l": 2,
  "q": "Compare BFS, DFS and Iterative Deepening.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L2 · Essay 2",
   "own": "L2 · Essay 2"
  },
  "g": "",
  "w": "",
  "x": "ثبّت الرموز. b عدد الفروع، d عمق أقرب هدف، m أقصى عمق. افترض بحث شجرة وتكلفة ثابتة موجبة.",
  "model": "BFS — complete for finite branching, optimal with equal costs. Time O(bᵈ), space O(bᵈ) using a generation goal test.\nDFS — not generally complete or optimal. Time O(bᵐ), space O(bm).\nIDS — complete for finite branching and optimal with equal costs. Time O(bᵈ), space O(bd).",
  "kind": "theory"
 },
 {
  "id": "e2-3",
  "l": 2,
  "q": "What are the components of a search problem? Apply them to the vacuum world.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L2 · Essay 3",
   "own": "L2 · Essay 3"
  },
  "g": "",
  "w": "",
  "x": "في عالم غرفتين، مثّل الحالة بمكان المكنسة وحالة النظافة في كل غرفة. عدد الاحتمالات 2×2×2 = 8.",
  "model": "Initial state, actions, transition model, goal state, path cost.\nVacuum: any dirt/location state; Left, Right, Suck; moving or cleaning; no dirt anywhere; 1 per action.",
  "kind": "theory"
 },
 {
  "id": "e2-4",
  "l": 2,
  "q": "Using the graph S→A(1), S→B(5), S→C(15), A→G(10), B→G(5), C→G(5), trace Uniform Cost Search.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L2 · Essay 4",
   "own": "L2 · Essay 4"
  },
  "g": "",
  "w": "",
  "x": "اكتب أقل تكلفة أولًا كل مرة. لما توصل لـ G من B استبدل النسخة الأغلى اللي اتولدت من A.",
  "model": "Frontier by g, before each pop\n[S0] → [A1, B5, C15] → [B5, G11, C15] → [G10, C15].\nVisits S A B G. Final path S → B → G. Cost 5 + 5 = 10.",
  "kind": "search"
 },
 {
  "id": "e2-5",
  "l": 2,
  "q": "Why is Depth-Limited Search used, and what are its two kinds of failure?",
  "o": [],
  "a": null,
  "r": {
   "rev": "L2 · Essay 5",
   "own": "L2 · Essay 5"
  },
  "g": "",
  "w": "",
  "x": "القطع معناه ممكن نلاقي الحل لو زوّدنا العمق. افحص الهدف عند الحد نفسه قبل ما تمنع التوسيع.",
  "model": "Depth-limited search avoids infinitely deep descents. Test the goal even at depth ℓ, but do not expand beyond ℓ.\nCutoff — the limit prevented further search. Failure — the search exhausted all possibilities. With finite branching and d ≤ ℓ it can find a goal, but optimality is not guaranteed.",
  "kind": "theory"
 },
 {
  "id": "e3-1",
  "l": 3,
  "q": "Define admissible and consistent heuristics and state the relation between them.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L3 · Essay 1",
   "own": "L3 · Essay 1"
  },
  "g": "",
  "w": "",
  "x": "قارن مرة مع أقصر تكلفة حقيقية، ومرة على كل حافة. حافة واحدة مخالفة تكفي لنفي الاتساق.",
  "model": "Admissible means h(n) ≤ h*(n), the true minimum cost to a goal.\nConsistent means h(n) ≤ c(n,n′) + h(n′) on every edge.\nWith h(goal)=0, consistency implies admissibility. The converse is false.",
  "kind": "theory"
 },
 {
  "id": "e3-2",
  "l": 3,
  "q": "Compare Greedy Best-First and A*.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L3 · Essay 2",
   "own": "L3 · Essay 2"
  },
  "g": "",
  "w": "",
  "x": "قارن دالة الأولوية والاكتمال والأمثلية، مع توضيح شروط الضمان.",
  "model": "Greedy uses h(n) only. No guarantee of optimality, and tree search can loop.\nA* uses g(n) + h(n). With finite branching and step costs bounded below by a positive constant, an admissible heuristic suffices for optimal tree search. For graph search, use consistency or reopen improved states.",
  "kind": "theory"
 },
 {
  "id": "e3-3",
  "l": 3,
  "q": "Give two heuristics for the 8-puzzle and explain which is more informative.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L3 · Essay 3",
   "own": "L3 · Essay 3"
  },
  "g": "",
  "w": "",
  "x": "متعدّش الخانة الفاضية. كل بلاطة غلط تبعد خطوة واحدة على الأقل، عشان كده مانهاتن مش أقل من عدد البلاطات الغلط.",
  "model": "h1 = misplaced tiles; h2 = sum of Manhattan distances. Both are admissible.\nh2 ≥ h1 for every state, so h2 is closer to the true cost and usually expands fewer nodes.",
  "kind": "theory"
 },
 {
  "id": "e3-4",
  "l": 3,
  "q": "Using the graph S→A(1), S→B(4), A→B(2), A→G(12), B→G(5) with h(S)=7, h(A)=6, h(B)=4, h(G)=0, trace A*.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L3 · Essay 4",
   "own": "L3 · Essay 4"
  },
  "g": "",
  "w": "",
  "x": "حدّث B لما تلاقي تكلفة 3 عن طريق A. وبعدها حدّث G من 13 إلى 8.",
  "model": "Frontier by f, before each pop\n[S7] → [A7, B8] → [B7, G13] → [G8].\nAt A, improve g(B) from 4 to 3. At B, improve g(G) from 13 to 8.\nVisits S A B G. Final path S → A → B → G. Cost 8.",
  "kind": "search"
 },
 {
  "id": "e3-5",
  "l": 3,
  "q": "Why can A* fail to be optimal when h overestimates? Give an example.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L3 · Essay 5",
   "own": "L3 · Essay 5"
  },
  "g": "",
  "w": "",
  "x": "اعمل طريق غالي مباشر وطريق أرخص عليه تخمين مبالغ فيه. وضّح سبب سحب الهدف الغالي قبل استكشاف الأرخص.",
  "model": "An overestimated node looks too expensive and is never expanded before a worse goal is taken.\nExample: S→G costs 3; S→A→G costs 1+1=2. If h(A)=4 then f(A)=5 > f(G)=3, so A* returns cost 3.",
  "kind": "theory"
 },
 {
  "id": "e4-1",
  "l": 4,
  "q": "Explain the minimax algorithm and its complexity.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L4 · Essay 1",
   "own": "L4 · Essay 1"
  },
  "g": "",
  "w": "",
  "x": "ابدأ من الورق واطلع مستوى بمستوى. التعقيد زي المرور العميق على الشجرة كلها.",
  "model": "Generate the game tree, score terminal states, back up max at MAX and min at MIN, choose the root move with the highest value.\nDFS-like: time O(bᵐ), space O(b·m).",
  "kind": "theory"
 },
 {
  "id": "e4-2",
  "l": 4,
  "q": "What is alpha-beta pruning? Define α and β and give the pruning condition.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L4 · Essay 2",
   "own": "L4 · Essay 2"
  },
  "g": "",
  "w": "",
  "x": "عرّف حدود اللاعبين ووضّح إن المساواة كفاية للقطع. ابدأ من الشمال.",
  "model": "It removes branches that cannot change the final decision and returns the same move as minimax.\nα: best value for MAX so far; β: best value for MIN so far. Start −∞ / +∞; prune when α ≥ β.",
  "kind": "theory"
 },
 {
  "id": "e4-3",
  "l": 4,
  "q": "Give the formal definition of a two-player zero-sum game as a search problem.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L4 · Essay 3",
   "own": "L4 · Essay 3"
  },
  "g": "",
  "w": "",
  "x": "ترجم اللعبة لعناصر مشكلة بحث مع دور اللاعب وتقييم النهايات.",
  "model": "S0, Player(s), Actions(s), Result(s,a), TerminalTest(s), Utility(s,p).",
  "kind": "theory"
 },
 {
  "id": "e4-4",
  "l": 4,
  "q": "MAX root; MIN children with leaves (3,12,8), (2,4,6), (14,5,2). Find the value and the pruned leaves.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L4 · Essay 4",
   "own": "L4 · Essay 4"
  },
  "g": "",
  "w": "",
  "x": "بعد الفرع الأول α=3. لما الفرع الثاني يبدأ بـ 2، مهما كانت القيم الباقية مش هيخلّي MIN ترجع أكتر من 2.",
  "model": "MIN values: 3, 2, 2 → root = 3 (first move).\nPruned: 4 and 6 (after 2 ≤ α=3). In the third node 14, 5, 2 are all examined; nothing is pruned there.",
  "kind": "game"
 },
 {
  "id": "e4-5",
  "l": 4,
  "q": "Why does the order of children matter in alpha-beta pruning?",
  "o": [],
  "a": null,
  "r": {
   "rev": "L4 · Essay 5",
   "own": "L4 · Essay 5"
  },
  "g": "",
  "w": "",
  "x": "تخيّل إنك شوفت أحسن حركة بدري. كل بديل يثبت إنه أضعف تقدر تستبعده أسرع.",
  "model": "If the best moves are examined first, bounds become tight early and more branches are cut; the result does not change.",
  "kind": "theory"
 },
 {
  "id": "e6-1",
  "l": 6,
  "q": "Why are local search algorithms useful? Give two advantages and one problem type.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L6 · Essay 1",
   "own": "L6 · Essay 1"
  },
  "g": "",
  "w": "",
  "x": "ابدأ بتوضيح إن المهم قيمة الحل النهائي. ادّي مثال زي ترتيب المدن أو الملكات.",
  "model": "Very little memory; reasonable solutions in huge or infinite spaces. Useful for optimization (e.g., 8-queens, TSP) where the path does not matter.",
  "kind": "theory"
 },
 {
  "id": "e6-2",
  "l": 6,
  "q": "Explain hill climbing and the problems that make it stuck.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L6 · Essay 2",
   "own": "L6 · Essay 2"
  },
  "g": "",
  "w": "",
  "x": "اكتب شرط اختيار الجار والتوقف، واشرح الفرق بين قمة محلية ومنطقة مسطحة.",
  "model": "Move to the best neighbor until none is better. Stuck at local maxima and plateaus (flat local maximum or shoulder).",
  "kind": "theory"
 },
 {
  "id": "e6-3",
  "l": 6,
  "q": "Compare the three variants of hill climbing.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L6 · Essay 3",
   "own": "L6 · Essay 3"
  },
  "g": "",
  "w": "",
  "x": "الفرق في موضع العشوائية. اختيار حركة صاعدة، أو أول تحسّن، أو تغيير حالة البداية.",
  "model": "Stochastic — randomly select an uphill move.\nFirst-choice — sample successors until one improves the score.\nRandom-restart — start again from another initial state after getting stuck.",
  "kind": "theory"
 },
 {
  "id": "e6-4",
  "l": 6,
  "q": "Draw/describe the genetic algorithm cycle and its components.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L6 · Essay 4",
   "own": "L6 · Essay 4"
  },
  "g": "",
  "w": "",
  "x": "ابدأ بمجموعة حلول ثم قيّمها. اختيار الآباء قبل دمجهم، والطفرات للتنوع.",
  "model": "Initialize population → evaluate fitness → select parents → crossover → mutation → new population (with elitism) → repeat until termination.",
  "kind": "theory"
 },
 {
  "id": "e6-5",
  "l": 6,
  "q": "Apply single-point crossover after bit 2 to parents 1100 and 0111, then mutate the last bit of the first child. Give F(x)=15x−x² of the result.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L6 · Essay 5",
   "own": "L6 · Essay 5"
  },
  "g": "",
  "w": "",
  "x": "اقطع بعد البت التاني وبدّل النصفين الأخيرين. اقلب آخر بت في الابن الأول فقط، وحوّل من ثنائي قبل التعويض.",
  "model": "Children: 1111 and 0100. Mutating child 1: 1110 = 14, F = 210 − 196 = 14.\nChild 2: 0100 = 4, F = 60 − 16 = 44.",
  "kind": "local"
 },
 {
  "id": "e7-1",
  "l": 7,
  "q": "Define knowledge base, TELL, ASK and inference with an example.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L7 · Essay 1",
   "own": "L7 · Essay 1"
  },
  "g": "",
  "w": "",
  "x": "اكتب تعريف لكل عملية ومثال واحد بيربط الإضافة بالسؤال والاستنتاج.",
  "model": "KB: sentences in a formal language. TELL adds facts, ASK queries, inference derives new sentences.\nTELL: Bob is John's father; Jane is John's sister; John and Jane have the same father. ASK: Who is Jane's father? → Bob.",
  "kind": "theory"
 },
 {
  "id": "e7-2",
  "l": 7,
  "q": "Give the PEAS description of the Wumpus world.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L7 · Essay 2",
   "own": "L7 · Essay 2"
  },
  "g": "",
  "w": "",
  "x": "صنّف الإشارات ضمن S، والحركات ضمن A. الدرجات والعقوبات ضمن P.",
  "model": "P: gold +1000, death −1000, −1 per step, −10 arrow. E: grid with wumpus, pits, gold. A: turn left/right, forward, grab, release, shoot. S: stench, breeze, glitter, bump, scream.",
  "kind": "theory"
 },
 {
  "id": "e7-3",
  "l": 7,
  "q": "Define valid, satisfiable and unsatisfiable; classify (P⇒Q) ∨ (Q⇒P).",
  "o": [],
  "a": null,
  "r": {
   "rev": "L7 · Essay 3",
   "own": "L7 · Essay 3"
  },
  "g": "",
  "w": "",
  "x": "اكتب قيم الشرطين في كل صف. يكفي تحقق واحد من الشرطين عشان الجملة تبقى صحيحة.",
  "model": "Valid — true in every model. Satisfiable — true in at least one model. Unsatisfiable — true in no model.\nP,Q   /   P⇒Q   /   Q⇒P   /   OR\nT,T   /   T   /   T   /   T\nT,F   /   F   /   T   /   T\nF,T   /   T   /   F   /   T\nF,F   /   T   /   T   /   T\nConclusion — valid and therefore satisfiable.",
  "kind": "logic"
 },
 {
  "id": "e7-4",
  "l": 7,
  "q": "Convert B1,1 ⇔ (P1,2 ∨ P2,1) to CNF step by step.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L7 · Essay 4",
   "own": "L7 · Essay 4"
  },
  "g": "",
  "w": "",
  "x": "فكّ التكافؤ لسهمين. شيل الأسهم، دخّل النفي لجوه، ووزّع OR على AND.",
  "model": "(B11 ⇒ (P12∨P21)) ∧ ((P12∨P21) ⇒ B11)\n(¬B11∨P12∨P21) ∧ (¬(P12∨P21)∨B11)\n(¬B11∨P12∨P21) ∧ ((¬P12∧¬P21)∨B11)\n(¬B11∨P12∨P21) ∧ (¬P12∨B11) ∧ (¬P21∨B11)",
  "kind": "theory"
 },
 {
  "id": "e7-5",
  "l": 7,
  "q": "Given KB = {P⇒Q, Q⇒R, P}, prove R by resolution.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L7 · Essay 5",
   "own": "L7 · Essay 5"
  },
  "g": "",
  "w": "",
  "x": "بعد تحويل القواعد ضيف نفي R. استخدم الحقيقة P علشان تبدأ، واختم بالجملة الفارغة.",
  "model": "Clauses: (¬P∨Q), (¬Q∨R), P, and ¬R.\nP + (¬P∨Q) → Q; Q + (¬Q∨R) → R; R + ¬R → □. So KB ⊨ R.",
  "kind": "theory"
 },
 {
  "id": "e8-1",
  "l": 8,
  "q": "Compare supervised, unsupervised and reinforcement learning with an example each.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L8 · Essay 1",
   "own": "L8 · Essay 1"
  },
  "g": "",
  "w": "",
  "x": "فرّق بينهم بنوع المعلومة الراجعة وقت التعلم. إجابات جاهزة، بيانات من غير إجابات، أو مكافآت.",
  "model": "Supervised: labeled data (spam detection). Unsupervised: unlabeled (customer clustering). Reinforcement: rewards/punishment (game-playing agent).",
  "kind": "theory"
 },
 {
  "id": "e8-2",
  "l": 8,
  "q": "Explain overfitting and underfitting.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L8 · Essay 2",
   "own": "L8 · Essay 2"
  },
  "g": "",
  "w": "",
  "x": "قارن التدريب بالاختبار. التعميم هو نجاح النموذج على بيانات جديدة.",
  "model": "Overfitting fits noise. It gives high training accuracy but poor test accuracy. Regularization can help.\nUnderfitting misses the underlying pattern. Both scores are poor. A richer model or more training may help.",
  "kind": "theory"
 },
 {
  "id": "e8-3",
  "l": 8,
  "q": "Describe the supervised learning process.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L8 · Essay 3",
   "own": "L8 · Essay 3"
  },
  "g": "",
  "w": "",
  "x": "افصل الاختبار قبل تعلّم أي إحصاءات من البيانات، وخليه للتقييم النهائي.",
  "model": "Data acquisition, cleaning, training (adjust parameters to reduce error), testing with metrics, deployment.",
  "kind": "theory"
 },
 {
  "id": "e8-4",
  "l": 8,
  "q": "TP=90, FN=10, FP=30, TN=870. Compute accuracy, precision, recall, F1, and explain why accuracy can mislead.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L8 · Essay 4",
   "own": "L8 · Essay 4"
  },
  "g": "",
  "w": "",
  "x": "احسب المجموع الأول. في الداتا غير المتوازنة قارن النتيجة بنموذج بيتوقع الفئة الأكبر دايمًا.",
  "model": "Accuracy 0.96; Precision 90/120 = 0.75; Recall 90/100 = 0.90; F1 ≈ 0.82.\nWith unbalanced classes, predicting all negative already gives 900/1000 = 0.90 accuracy.",
  "kind": "metrics"
 },
 {
  "id": "e8-5",
  "l": 8,
  "q": "Write the KNN algorithm steps and explain how to choose K.",
  "o": [],
  "a": null,
  "r": {
   "rev": "L8 · Essay 5",
   "own": "L8 · Essay 5"
  },
  "g": "",
  "w": "",
  "x": "رتّب المسافات تصاعديًا وصوّت. اختار K على بيانات تحقق منفصلة حتى يفضل الاختبار النهائي محايد.",
  "model": "Choose a candidate K, compute distances, sort, take the K nearest and assign the majority class.\nSelect K by validation or cross-validation. An odd K avoids ties in binary majority voting. Evaluate once on the held-out test set.",
  "kind": "theory"
 },
 {
  "id": "springkb",
  "l": 7,
  "q": "KB = {A ⇒ (B ∨ C), B ⇒ D, C ⇒ D, D ⇒ E, A}. Convert the sentences to CNF. Prove E by resolution.",
  "o": [],
  "a": null,
  "r": {
   "jun": "Q3"
  },
  "g": "",
  "w": "",
  "x": "معاك A إذن هنستنتج B أو C. متفترضش إن واحدة بعينها صحيحة. تقدر تثبت D في الحالتين.",
  "model": "CNF: (¬A ∨ B ∨ C) ∧ (¬B ∨ D) ∧ (¬C ∨ D) ∧ (¬D ∨ E) ∧ A.\nAdd ¬E. With ¬D ∨ E derive ¬D. With the two rules for D derive ¬B and ¬C.\nA gives B ∨ C. Resolving with ¬B gives C. Resolving with ¬C gives □. Therefore KB ⊨ E.",
  "kind": "cnf"
 },
 {
  "id": "tutor",
  "l": 1,
  "q": "Describe an interactive English tutor using PEAS. Classify the environment along six dimensions and justify your assumptions.",
  "o": [],
  "a": null,
  "r": {
   "sheet1": "Q1"
  },
  "g": "",
  "w": "",
  "x": "اشرح افتراضك عن الطالب. لو بتعتبره طرف بيتفاعل مع النظام، اذكر إنكم بتتعاونوا. في تمرين بوقت محدود ممكن يتغير وصف البيئة.",
  "model": "P — improvement in language skills, fewer errors.\nE — learner, exercises, lesson context. A — show prompts, play speech, give feedback. S — typed answers, microphone, response time.\nFor a live tutor with a changing student: partially observable, cooperative multi-agent, stochastic, sequential, dynamic, continuous in time. Discrete answers are also possible in an MCQ-only version.",
  "kind": "theory"
 },
 {
  "id": "vac",
  "l": 2,
  "q": "Draw the state space of the two-room vacuum cleaner. Specify an initial state, all goals and the transitions.",
  "o": [],
  "a": null,
  "r": {
   "sheet1": "Q2"
  },
  "g": "",
  "w": "",
  "x": "ارسم صفين لموقعي المكنسة وأربع أعمدة لحالات الغرف. الحركة رأسية بين الصفين. التنظيف يغيّر حالة الغرفة اللي واقف فيها بس.",
  "model": "D = dirty, C = clean. Each column lists dirt at A then B.\nLocation A — ADD, ADC, ACD, ACC\nLocation B — BDD, BDC, BCD, BCC\nRight maps Axy to Bxy. Left reverses it. Suck: ADD→ACD, ADC→ACC, BDD→BDC, BCD→BCC. Other ineffective actions self-loop.\nOne initial state: ADD. Goals: ACC or BCC. A solution: Suck, Right, Suck.",
  "kind": "theory"
 },
 {
  "id": "sheetgraph",
  "l": 3,
  "q": "Trace BFS, DFS, depth-limited (L=2), IDS, UCS, Greedy and A*. Root A has depth 0. Goals I and K. Test on removal. Break ties alphabetically.",
  "o": [],
  "a": null,
  "r": {
   "sheet1": "Q3"
  },
  "g": "sheet",
  "w": "الرسم الأصلي لم يسمِّ الأهداف. افترضنا I وK وحددنا توقيت اختبار الهدف.",
  "x": "اعتبرنا العقدتين اللي عندهم h=0 أهداف، لأن الرسم مش مميز هدف محدد. احسب ترتيب السحب والمجموع بشكل مستقل.",
  "model": "BFS: A B C D E F G H I. DFS: A B D G H C E I. Both return A C E I, cost 8.\nDLS(2): A B D C E F → cutoff.\nIDS: A / A B C / A B D C E F / A B D G H C E I.\nUCS: A B C E F J K → A C F J K, cost 6.\nGreedy: A C E I → A C E I, cost 8.\nA*: A C E F J K → A C F J K, cost 6.",
  "kind": "search"
 },
 {
  "id": "badkb",
  "l": 7,
  "q": "KB = {(A ∧ B) ⇒ C, ¬C ⇒ D, (D ∨ E) ⇒ F, ¬D, A}. Convert to CNF and check the sheet’s claim that KB entails F by resolution.",
  "o": [],
  "a": null,
  "r": {
   "sheet3": "Q2"
  },
  "g": "",
  "w": "المطلوب في الشيت إثبات F، لكن المعطيات المطبوعة لا تكفي.",
  "x": "من نفي D والشرط التاني نقدر نستنتج C. لكن مفيش حاجة بتضمن D أو E. علشان ترفض الادعاء لازم تعرض نموذج فيه القاعدة صح وF غلط.",
  "model": "CNF: (¬A ∨ ¬B ∨ C) ∧ (C ∨ D) ∧ (¬D ∨ F) ∧ (¬E ∨ F) ∧ ¬D ∧ A.\nAdd ¬F. Resolution gives ¬D and ¬E, consistent with C and A.\nCountermodel: A=T, B=F, C=T, D=F, E=F, F=F. All clauses hold while F is false. KB ⊭ F.",
  "kind": "cnf"
 },
 {
  "id": "3d",
  "l": 8,
  "q": "Using the dataset labels and unscaled Euclidean distance, predict the label of (6,130,8) with 3-NN. Show the three nearest rows.",
  "o": [],
  "a": null,
  "r": {
   "sheet3": "Q3"
  },
  "g": "three",
  "w": "",
  "x": "طبّق على بيانات التمرين بس. هنا عندك 3 فروق بتتربع قبل الجمع. من غير توحيد المقياس، فرق الوزن هيأثر أكتر.",
  "model": "Row 7: √(0.58² + 0² + 1²) ≈ 1.156.\nRow 6: √(0.5² + 20² + 0²) ≈ 20.006.\nRow 8: √(0.25² + 20² + 1²) ≈ 20.027.\nAll three training labels are Female. Majority prediction for this exercise: Female.",
  "kind": "knn"
 },
 {
  "id": "cm2",
  "l": 8,
  "q": "Of 50 positive cases, 45 were detected. Of 50 negative cases, 40 were correctly rejected. Construct the confusion matrix and find accuracy and recall.",
  "o": [],
  "a": null,
  "r": {
   "sheet3": "Q4"
  },
  "g": "",
  "w": "",
  "x": "الصف الأول للحالات الإيجابية الحقيقية. اللي فاتك منهم يتحط في FN، وأي سالب اتصنف موجب يتحط في FP.",
  "model": "Rows actual (+,−), columns predicted (+,−).\n[45, 5] = [TP, FN]\n[10, 40] = [FP, TN]\nAccuracy = (45 + 40)/100 = 85%. Recall = 45/50 = 90%.",
  "kind": "metrics"
 },
 {
  "id": "chain",
  "l": 7,
  "q": "Facts A, B. Rules (A ∧ B) ⇒ C, C ⇒ D, D ⇒ E. Derive E using forward and backward chaining.",
  "o": [],
  "a": null,
  "r": {
   "extra": "E1"
  },
  "g": "",
  "w": "",
  "x": "في الاتجاه الأمامي ابدأ بالحقائق. في الاتجاه الخلفي اسأل إيه المطلوب لإثبات الهدف لحد ما ترجع لحقائق معروفة.",
  "model": "Forward: A and B give C. Then C gives D, and D gives E.\nBackward: E requires D. D requires C. C requires both A and B, which are facts. Therefore E follows.",
  "kind": "logic"
 },
 {
  "id": "wumpus",
  "l": 7,
  "q": "In Wumpus World, B11 ⇔ (P12 ∨ P21). You observe ¬B11. Derive which adjacent cells are free of pits using inference rules.",
  "o": [],
  "a": null,
  "r": {
   "extra": "E2"
  },
  "g": "",
  "w": "",
  "x": "لو في حفرة مجاورة لازم يكون فيه نسمة. استخدم نفي النتيجة لإثبات نفي المقدمة، وبعدين طبّق دي مورجان.",
  "model": "Use (P12 ∨ P21) ⇒ B11 with ¬B11.\nModus tollens gives ¬(P12 ∨ P21).\nDe Morgan gives ¬P12 ∧ ¬P21. Both cells are pit-free. This alone says nothing about the Wumpus.",
  "kind": "logic"
 },
 {
  "id": "adm",
  "l": 3,
  "q": "Evaluate admissibility and consistency. Change only h(B) from 1 to 3. Does your conclusion change?",
  "o": [],
  "a": null,
  "r": {
   "extra": "E4"
  },
  "g": "hb",
  "w": "",
  "x": "الأول قارن مع التكلفة الحقيقية لكل عقدة. بعد كده اختبر كل سهم من بدايته لنهايته.",
  "model": "h*(G)=0, h*(B)=3, h*(A)=5. Both assignments are admissible.\nWith h(B)=1, the edge A→B fails as 4 > 2+1.\nWith h(B)=3, all checks hold: 4 ≤ 5, 4 ≤ 6, 3 ≤ 3. The heuristic becomes consistent.",
  "kind": "search"
 },
 {
  "id": "customK",
  "l": 8,
  "q": "For training data (0,0) Blue, (2,1) Red, (1,3) Blue, (5,5) Red and X=(1,1), find KNN predictions for K=1 and K=3.",
  "o": [],
  "a": null,
  "r": {
   "extra": "E5"
  },
  "g": "",
  "w": "",
  "x": "قارن مربعات المسافات لو مش محتاج تكتب القيمة العشرية. وضّح لو قرار الأقرب اختلف عن الأغلبية.",
  "model": "Squared distances in table order: 2, 1, 4, 32.\nNeighbors: Red at 1, Blue at √2, Blue at 2.\nK=1 → Red. K=3 → Blue.",
  "kind": "knn"
 },
 {
  "id": "customG",
  "l": 4,
  "q": "Apply minimax. Mark each left-to-right alpha-beta cutoff and give the selected move.",
  "o": [],
  "a": null,
  "r": {
   "extra": "E6"
  },
  "g": "newtree",
  "w": "",
  "x": "أول ما تتساوى الحدود أو تتقاطع، اقطع اللي فاضل من أبناء العقدة الحالية فقط.",
  "model": "MAX values D=6, E=9, F=4, G=10.\nMIN values B=6 and C=4. Root value 6. Choose B.\nAt E, first leaf 7 ≥ β=6, prune 9. At C, F=4 ≤ α=6, prune G (10, 2).",
  "kind": "game"
 },
 {
  "id": "arcm241",
  "l": 1,
  "q": "An AI system diagnoses by reasoning logically through symptoms and medical history. Which AI approach does this describe?",
  "o": [
   "Thinking rationally",
   "Acting rationally",
   "Acting humanly",
   "Thinking humanly"
  ],
  "a": 0,
  "r": {
   "m24": 1,
   "m23": 1
  },
  "g": "",
  "x": "كلمة reasoning بتشير للاستدلال. مفيش إشارة إنه بيقلد خطوات تفكير طبيب بعينه.",
  "w": ""
 },
 {
  "id": "arcm242",
  "l": 1,
  "q": "A chatbot mimics human interactions when assisting customers. Which AI approach is illustrated?",
  "o": [
   "Thinking rationally",
   "Acting rationally",
   "Acting humanly",
   "Thinking humanly"
  ],
  "a": 2,
  "r": {
   "m24": 2,
   "m23": 2
  },
  "g": "",
  "x": "المحاكاة هنا في السلوك الظاهر للمستخدم. ده Acting humanly (التصرّف زي البشر).",
  "w": ""
 },
 {
  "id": "arcm243",
  "l": 2,
  "q": "Which type of problem requires percepts during execution to select a branch of a conditional plan?",
  "o": [
   "Single state",
   "Multiple state",
   "Contingency",
   "Exploration"
  ],
  "a": 2,
  "r": {
   "m24": 3
  },
  "g": "",
  "x": "الخطة الشرطية بتحتوي على بدائل، والملاحظة أثناء التنفيذ هي اللي بتختار الفرع.",
  "w": "",
  "opt": true
 },
 {
  "id": "arcm244",
  "l": 1,
  "q": "A rational agent does the right thing, meaning it maximizes expected performance given the available evidence.",
  "o": [
   "True",
   "False"
  ],
  "a": 0,
  "r": {
   "m24": 4,
   "m23": 4
  },
  "g": "",
  "x": "العقلانية بتعتمد على المعلومات المتاحة وقت القرار. مش شرط تعرف المستقبل أو تضمن نجاح كل محاولة.",
  "w": ""
 },
 {
  "id": "arcm245",
  "l": 1,
  "q": "In the PEAS description, which term gives a formal representation of world states?",
  "o": [
   "Performance measure",
   "Environment",
   "Actuators",
   "Sensors"
  ],
  "a": 1,
  "r": {
   "m24": 5,
   "m23": 5
  },
  "g": "",
  "x": "المحاضرة الأولى بتصف E بأنها تمثيل حالات العالم. أما S فدي اللي بتتيح للوكيل ملاحظة العالم.",
  "w": ""
 },
 {
  "id": "arcm247",
  "l": 1,
  "q": "If the environment is partially observable, a deterministic process could appear to the agent to be ____ .",
  "o": [
   "Episodic",
   "Static",
   "Stochastic",
   "Fully observable"
  ],
  "a": 2,
  "r": {
   "m24": 7,
   "m23": 7
  },
  "g": "",
  "x": "لو متغيّر مؤثّر مستخبي، الوكيل ممكن يشوف نفس الملاحظة ويتفاجئ بنتيجتين مختلفتين.",
  "w": ""
 },
 {
  "id": "arcm248",
  "l": 1,
  "q": "An intelligent Sudoku solver operates in a ____ environment.",
  "o": [
   "Strategic",
   "Discrete",
   "Stochastic",
   "Multi-agent"
  ],
  "a": 1,
  "r": {
   "m24": 8,
   "m23": 8
  },
  "g": "",
  "x": "الوضع بيتحدد بأرقام وخانات منفصلة، والاختيارات معدودة.",
  "w": ""
 },
 {
  "id": "arcm2410",
  "l": 8,
  "q": "A diagnosis system learns from a database of patient records to predict diseases. What concept is primarily used?",
  "o": [
   "Computer vision",
   "Natural language processing",
   "Data mining",
   "Machine learning"
  ],
  "a": 3,
  "r": {
   "m24": 10,
   "m23": 10
  },
  "g": "",
  "x": "التدريب من أمثلة عشان يتنبأ بحالة جديدة هو التعلّم الآلي.",
  "w": ""
 },
 {
  "id": "arcm2411",
  "l": 1,
  "q": "A translation app chooses its actions to achieve the explicit goal of a correct translation. Which agent type fits this description?",
  "o": [
   "Cost-based",
   "Table-based",
   "Goal-based",
   "Model-based"
  ],
  "a": 2,
  "r": {
   "m24": 11,
   "m23": 11
  },
  "g": "",
  "x": "وجود هدف صريح بيخلّي Goal-based أنسب وصف. استخدام نموذج داخلي وصف تاني محتاج معلومة عن تصميم الوكيل.",
  "w": "أصل السؤال بيقول إن التطبيق بيهدف لترجمة دقيقة بس. الهدف لوحده ما يحدّدش البنية بالكامل، فوضّحنا الافتراض في السؤال."
 },
 {
  "id": "arcm2412",
  "l": 2,
  "q": "A search algorithm takes ____ as input and returns ____ as output, when successful.",
  "o": [
   "Input, output",
   "Problem, solution",
   "Solution, problem",
   "Parameters, sequence of actions"
  ],
  "a": 1,
  "r": {
   "m24": 12,
   "m23": 12
  },
  "g": "",
  "x": "المدخل وصف المشكلة، والمخرج حل على هيئة خطوات أو مسار.",
  "w": ""
 },
 {
  "id": "arcm2413",
  "l": 2,
  "q": "Which search strategy is also called blind search?",
  "o": [
   "Uninformed search",
   "Informed search",
   "Simple reflex search",
   "Heuristic search"
  ],
  "a": 0,
  "r": {
   "m24": 13,
   "m23": 13
  },
  "g": "",
  "x": "Blind search (بحث أعمى) مبيستخدمش دالة تخمين خاصة بالمشكلة.",
  "w": ""
 },
 {
  "id": "arcm2414",
  "l": 2,
  "q": "At which stage is a problem connected to its proposed solution through a formal representation?",
  "o": [
   "Conceptualization",
   "Implementation",
   "Identification",
   "Formalization"
  ],
  "a": 3,
  "r": {
   "m24": 14
  },
  "g": "",
  "x": "في مرحلة الصياغة الرسمية بنحدد التمثيل والقواعد اللي هنبني عليها الحل.",
  "w": "",
  "opt": true
 },
 {
  "id": "arcm2415",
  "l": 6,
  "q": "Which is an optimization search algorithm based on a population?",
  "o": [
   "Uniform-cost search",
   "Genetic algorithm",
   "A*",
   "Greedy best-first search"
  ],
  "a": 1,
  "r": {
   "m24": 15
  },
  "g": "",
  "x": "الخوارزمية الجينية بتحسّن مجموعة حلول على مدار أجيال.",
  "w": ""
 },
 {
  "id": "arcm2416",
  "l": 4,
  "q": "Which of the following is used for game playing?",
  "o": [
   "Uniform-cost search",
   "Ant colony optimization",
   "Alpha-beta pruning",
   "Beam search"
  ],
  "a": 2,
  "r": {
   "m24": 16
  },
  "g": "",
  "x": "القطع بيتطبق على شجرة Minimax عشان نتجنّب الفروع اللي مش هتغيّر القرار.",
  "w": ""
 },
 {
  "id": "arcm2417",
  "l": 6,
  "q": "Which strategy aims to find the best value of an objective function?",
  "o": [
   "Exhaustive",
   "Optimization",
   "Heuristic",
   "Adversarial"
  ],
  "a": 1,
  "r": {
   "m24": 17
  },
  "g": "",
  "x": "Optimization (تحسين) هدفه أكبر قيمة للربح أو أصغر تكلفة مثلًا.",
  "w": ""
 },
 {
  "id": "arcm2418",
  "l": 2,
  "q": "Which measure is estimated by counting the total number of nodes generated?",
  "o": [
   "Completeness",
   "Space complexity",
   "Time complexity",
   "Optimality"
  ],
  "a": 2,
  "r": {
   "m24": 18
  },
  "g": "",
  "x": "إجمالي اللي اتولّد مقياس للشغل. اللي موجود في الذاكرة في نفس اللحظة مقياس للمساحة.",
  "w": ""
 },
 {
  "id": "arcm2420",
  "l": 2,
  "q": "In which problem type must the agent build a map of an initially unknown environment?",
  "o": [
   "Single state",
   "Multiple state",
   "Contingency",
   "Exploration"
  ],
  "a": 3,
  "r": {
   "m24": 20
  },
  "g": "",
  "x": "في الاستكشاف الوكيل بيكتشف الأماكن والانتقالات بالتدريج وهو بيتحرك.",
  "w": "",
  "opt": true
 },
 {
  "id": "arcm2314",
  "l": 2,
  "q": "Which algorithm imposes a fixed depth limit on nodes?",
  "o": [
   "Depth-limited search",
   "Depth-first search",
   "Iterative deepening",
   "Bidirectional search"
  ],
  "a": 0,
  "r": {
   "m23": 14
  },
  "g": "",
  "x": "حد ثابت يعني DLS. لو بيتغير مع كل محاولة يبقى IDS.",
  "w": ""
 },
 {
  "id": "arcm2315",
  "l": 2,
  "q": "What is the time complexity of BFS with branching factor b, shallowest solution depth d and a goal test on generation?",
  "o": [
   "O(bᵈ)",
   "O(b²)",
   "O(bᵐ)",
   "O(bm)"
  ],
  "a": 0,
  "r": {
   "m23": 15
  },
  "g": "",
  "x": "نجمع عدد العقد من المستوى صفر لحد d. أكبر حد في المجموع هو bᵈ لما b أكبر من 1.",
  "w": ""
 },
 {
  "id": "arcm2316",
  "l": 2,
  "q": "What is the space complexity of DFS tree search with branching factor b and maximum depth m?",
  "o": [
   "O(bᵈ)",
   "O(b²)",
   "O(bᵐ)",
   "O(bm)"
  ],
  "a": 3,
  "r": {
   "m23": 16
  },
  "g": "",
  "x": "بنحتفظ بالمسار والإخوات اللي لسه مستنيين عند كل مستوى. ده بيحتاج مساحة من رتبة b × m.",
  "w": ""
 },
 {
  "id": "arcm2319",
  "l": 3,
  "q": "Greedy best-first search chooses the frontier node with which property?",
  "o": [
   "Shallowest",
   "Deepest",
   "Truly closest to the goal",
   "Minimum heuristic cost"
  ],
  "a": 3,
  "r": {
   "m23": 19
  },
  "g": "",
  "x": "القيمة الأصغر للتخمين هي اللي بتحدد الأولوية. التقدير ممكن يغلط في القرب الحقيقي.",
  "w": ""
 },
 {
  "id": "arcm2320",
  "l": 3,
  "q": "A* is a special case of which general search framework?",
  "o": [
   "Breadth-first search",
   "Depth-first search",
   "Uniform-cost search",
   "Best-first search"
  ],
  "a": 3,
  "r": {
   "m23": 20
  },
  "g": "",
  "x": "Best-first بيختار حسب دالة تقييم. A* بيخصصها لمجموع g وh.",
  "w": ""
 },
 {
  "id": "arcn241",
  "l": 3,
  "q": "Which informed algorithm uses a priority queue to expand the node with lowest estimated total cost?",
  "o": [
   "Depth-first search",
   "Breadth-first search",
   "A* search",
   "Uniform-cost search"
  ],
  "a": 2,
  "r": {
   "n24": 1,
   "s24": 1
  },
  "g": "",
  "x": "التكلفة الكلية المقدرة هي اللي دفعتها مضاف ليها التقدير المتبقي، ودي أولوية A*.",
  "w": ""
 },
 {
  "id": "arcn244",
  "l": 6,
  "q": "Which common problem affects hill climbing?",
  "o": [
   "Infinite loops in every run",
   "High computational cost in every run",
   "Guaranteed slow convergence",
   "Getting stuck in local optima"
  ],
  "a": 3,
  "r": {
   "n24": 4
  },
  "g": "",
  "x": "لو مفيش جار بيحسّن النتيجة الخوارزمية ممكن تقف حتى لو فيه حل أفضل بعيد.",
  "w": ""
 },
 {
  "id": "arcs244",
  "l": 6,
  "q": "What is a main drawback of hill-climbing search?",
  "o": [
   "Failure to reach the global optimum",
   "Inability to store any state",
   "Heavy reliance on random calculations",
   "Complex performance arithmetic"
  ],
  "a": 0,
  "r": {
   "s24": 4
  },
  "g": "",
  "x": "ممكن تبدأ في منطقة جيرانها أسوأ، فتقف قبل ما توصل لأحسن نقطة في المساحة كلها.",
  "w": ""
 },
 {
  "id": "arcn245",
  "l": 6,
  "q": "If elevation represents cost and the objective is to minimize cost, we seek the ____ point, a ____ .",
  "o": [
   "Highest, global minimum",
   "Highest, global maximum",
   "Lowest, global minimum",
   "Lowest, global maximum"
  ],
  "a": 2,
  "r": {
   "n24": 5,
   "s24": 5
  },
  "g": "",
  "x": "لو المحور بيمثّل التكلفة، اختار أقل نقطة في الرسم كله.",
  "w": ""
 },
 {
  "id": "arcn246",
  "l": 4,
  "q": "What is the role of the utility function in game playing?",
  "o": [
   "Generate all legal next boards",
   "Identify the initial state",
   "Evaluate the quality of outcomes",
   "Determine the opponent’s entire strategy"
  ],
  "a": 2,
  "r": {
   "n24": 6,
   "s24": 6
  },
  "g": "",
  "x": "دالة المنفعة بتدي الحالة النهائية درجة. Minimax بيرجّع الدرجات دي لفوق عشان يقارن الحركات.",
  "w": ""
 },
 {
  "id": "arcn247",
  "l": 4,
  "q": "Which statement best defines alpha-beta pruning?",
  "o": [
   "Increasing the number of visited nodes",
   "Reducing the legal moves of the game",
   "Changing the utility function",
   "Eliminating unnecessary branches of the search tree"
  ],
  "a": 3,
  "r": {
   "n24": 7,
   "s24": 7,
   "f24": 1
  },
  "g": "",
  "x": "بتشيل من الحساب فروع مش هتغير قيمة قرار الجذر مع ثبات قواعد اللعبة.",
  "w": ""
 },
 {
  "id": "arcn248",
  "l": 7,
  "q": "Which expression is the disjunction of P and Q?",
  "o": [
   "P ⇒ Q",
   "P ∨ Q",
   "P ∧ Q",
   "P ⇔ Q"
  ],
  "a": 1,
  "r": {
   "n24": 8,
   "s24": 8
  },
  "g": "",
  "x": "Disjunction (الفصل) معناه OR. النتيجة صحيحة لو واحد على الأقل صحيح.",
  "w": ""
 },
 {
  "id": "arcn249",
  "l": 7,
  "q": "In first-order logic, which formula says that no Red Sox player loves any Yankee? R = Red Sox, Y = Yankee, L = loves.",
  "o": [
   "∀x∀y ((R(x) ∧ Y(y)) ⇒ L(x,y))",
   "∀x (R(x) ⇒ ∃y (Y(y) ∧ L(x,y)))",
   "¬∃x∃y (R(x) ∧ Y(y) ∧ L(x,y))",
   "∃x∃y (R(x) ∧ Y(y) ∧ ¬L(x,y))"
  ],
  "a": 2,
  "r": {
   "n24": 9,
   "s24": 9,
   "f24": 3
  },
  "g": "",
  "x": "انفي وجود أي زوج يحقق الشروط والعلاقة مع بعض. وجود زوج لا يحب بعضه مش كفاية لإثبات النفي الكلي.",
  "w": "رموز الاختيارات باهتة وفيها صيغ متكافئة، فكتبنا اختيارات تدريبية على نفس السؤال.",
  "opt": true
 },
 {
  "id": "arcn2410",
  "l": 7,
  "q": "Which formula expresses “Not a single Red Sox player is better than any Yankee”? R and Y denote teams, B means better.",
  "o": [
   "∀x∀y ((R(x) ∧ Y(y)) ⇒ B(x,y))",
   "∃x∃y (R(x) ∧ Y(y) ∧ B(x,y))",
   "¬∃x∃y (R(x) ∧ Y(y) ∧ B(x,y))",
   "∃x∃y (R(x) ∧ Y(y) ∧ ¬B(x,y))"
  ],
  "a": 2,
  "r": {
   "n24": 10,
   "s24": 10
  },
  "g": "",
  "x": "النفي على وجود الزوج كله. وتقدر تكتب نفس المعنى بشرط كلي نتيجته نفي B.",
  "w": "أعدنا صياغة البدائل عشان بعض الاختيارات في الأصل متكافئة منطقيًا.",
  "opt": true
 },
 {
  "id": "arcn2411",
  "l": 6,
  "q": "Local search solves pure optimization by finding the best state without any rules or evaluation criterion.",
  "o": [
   "True",
   "False"
  ],
  "a": 1,
  "r": {
   "n24": 11,
   "s24": "Q2.1"
  },
  "g": "",
  "x": "لازم معيار تقارن بيه الحالات، حتى لو مسار الوصول نفسه مش مطلوب.",
  "w": ""
 },
 {
  "id": "arcn2412",
  "l": 6,
  "q": "A standard heuristic cost for 8-queens is the number of pairs of attacking queens.",
  "o": [
   "True",
   "False"
  ],
  "a": 0,
  "r": {
   "n24": 12,
   "s24": "Q2.2"
  },
  "g": "",
  "x": "عدّ كل زوج بيهاجم بعضه مرة واحدة. الحل له تكلفة صفر.",
  "w": ""
 },
 {
  "id": "arcn2413",
  "l": 6,
  "q": "Simulated annealing uses a physical analogy with the annealing of metals.",
  "o": [
   "True",
   "False"
  ],
  "a": 0,
  "r": {
   "n24": 13,
   "s24": "Q2.3"
  },
  "g": "",
  "x": "التبريد التدريجي بيقلل احتمال قبول انتقال أسوأ بمرور الوقت.",
  "w": "",
  "opt": true
 },
 {
  "id": "arcn2414",
  "l": 3,
  "q": "DFS always expands at least as many nodes as A* with an admissible heuristic.",
  "o": [
   "True",
   "False"
  ],
  "a": 1,
  "r": {
   "n24": 14,
   "s24": "Q2.4"
  },
  "g": "",
  "x": "لو أول فرع اختاره DFS وصله للهدف، ممكن يزور عقد أقل. شرط القبول بيتكلم عن التكلفة مش مقارنة عدد الزيارات مع DFS.",
  "w": ""
 },
 {
  "id": "arcn2415",
  "l": 6,
  "q": "The major drawback of hill climbing is that it is guaranteed to work only in two-dimensional spaces.",
  "o": [
   "True",
   "False"
  ],
  "a": 1,
  "r": {
   "n24": 15,
   "s24": "Q2.5"
  },
  "g": "",
  "x": "الخوارزمية بتحتاج جيران ودالة تقييم، وممكن تستخدمها في أبعاد كتير. حتى في بعدين ممكن تعلق في قمة محلية.",
  "w": ""
 },
 {
  "id": "arcn2416",
  "l": 4,
  "q": "Minimax and alpha-beta return identical root values on the same tree with the same leaf evaluations.",
  "o": [
   "True",
   "False"
  ],
  "a": 0,
  "r": {
   "n24": 16,
   "s24": "Q2.6"
  },
  "g": "",
  "x": "القطع بيوفر حسابات ملهاش تأثير في قيمة الجذر.",
  "w": ""
 },
 {
  "id": "arcn2417",
  "l": 2,
  "q": "Uniform-cost search generalizes depth-first search to non-unit edge costs.",
  "o": [
   "True",
   "False"
  ],
  "a": 1,
  "r": {
   "n24": 17,
   "s24": "Q2.7"
  },
  "g": "",
  "x": "لما كل التكاليف متساوية وفض التعادل بترتيب الوصول، UCS بيشتغل زي BFS.",
  "w": ""
 },
 {
  "id": "arcn2418",
  "l": 7,
  "q": "Under first-order unification, loves(john,X) and loves(Y,Y) unify by setting both X and Y to john.",
  "o": [
   "True",
   "False"
  ],
  "a": 0,
  "r": {
   "n24": 18,
   "s24": "Q2.8"
  },
  "g": "",
  "x": "بمطابقة العنصر الأول يبقى Y = john. من العنصر التاني X = Y.",
  "w": "",
  "opt": true
 },
 {
  "id": "arcn2419",
  "l": 7,
  "q": "“Each lecture has a specific time and place” is an example of declarative knowledge.",
  "o": [
   "True",
   "False"
  ],
  "a": 0,
  "r": {
   "n24": 19,
   "s24": "Q2.9",
   "f24": 9
  },
  "g": "",
  "x": "دي معلومة عن العالم بتوصف حقيقة، مفيهاش خطوات تنفيذ.",
  "w": "",
  "opt": true
 },
 {
  "id": "arcn2420",
  "l": 7,
  "q": "“A car has four tires” is an example of procedural knowledge.",
  "o": [
   "True",
   "False"
  ],
  "a": 1,
  "r": {
   "n24": 20,
   "s24": "Q2.10"
  },
  "g": "",
  "x": "الجملة بتقول معلومة. المعرفة الإجرائية بتشرح إزاي تنفّذ مهمة.",
  "w": "",
  "opt": true
 },
 {
  "id": "arcn2421",
  "l": 4,
  "q": "At a MAX node, a new child value is below the current α. What happens to the α bound itself?",
  "o": [
   "It decreases",
   "It stays unchanged",
   "The child alone forces an immediate cutoff",
   "The whole search restarts"
  ],
  "a": 1,
  "r": {
   "n24": 21
  },
  "g": "",
  "x": "تحديث α بيكون بأكبر قيمة بين القديمة والجديدة. عشان تقطع لازم α توصل لـ β أو تتعداها.",
  "w": "حددنا إن المقارنة عند عقدة MAX. عند MIN ممكن قيمة صغيرة تنزّل β لحد القطع."
 },
 {
  "id": "arcn2422",
  "l": 4,
  "q": "What is the main advantage of alpha-beta pruning over basic minimax?",
  "o": [
   "It guarantees a better score",
   "It can reduce the number of nodes evaluated",
   "It simplifies all code",
   "It allows random moves"
  ],
  "a": 1,
  "r": {
   "n24": 22
  },
  "g": "",
  "x": "مع ترتيب كويس هتستبعد فروع بكاملها وتوصل لنفس القرار.",
  "w": ""
 },
 {
  "id": "arcn2423",
  "l": 4,
  "q": "When can a beta cutoff occur at a MAX node?",
  "o": [
   "When α ≥ β",
   "Whenever β ≥ α",
   "Only at maximum depth",
   "After every move has been evaluated"
  ],
  "a": 0,
  "r": {
   "n24": 23
  },
  "g": "",
  "x": "لو ضمنت في MAX قيمة توصل لحد الخصم أو تتجاوزه، الخصم مش هيسمح بفرصة أحسن في الفرع ده.",
  "w": ""
 },
 {
  "id": "arcn2424",
  "l": 3,
  "q": "In heuristic search, what does the function h(n) estimate?",
  "o": [
   "A traversal method",
   "A backtracking algorithm",
   "A random sample",
   "Cost of reaching the goal from n"
  ],
  "a": 3,
  "r": {
   "n24": 24
  },
  "g": "",
  "x": "التقدير من العقدة للهدف اسمه h. التكلفة من البداية للعقدة اسمها g.",
  "w": ""
 },
 {
  "id": "arcn2425",
  "l": 6,
  "q": "What can simulated annealing do, compared with strict hill climbing?",
  "o": [
   "Always find the global optimum immediately",
   "Escape a local optimum by accepting a worse move",
   "Always run faster",
   "Work with no objective function"
  ],
  "a": 1,
  "r": {
   "n24": 25
  },
  "g": "",
  "x": "الحرارة الأعلى بتسمح بخطوات أسوأ باحتمال أكبر، فيبقى فيه فرصة للهروب من القمة المحلية.",
  "w": "",
  "opt": true
 },
 {
  "id": "arcn24Q16·p.2b",
  "l": 1,
  "q": "In a stochastic environment the next state is completely determined by the current state and action.",
  "o": [
   "True",
   "False"
  ],
  "a": 1,
  "r": {
   "n24": "Q16 · p.2b",
   "f24": 6
  },
  "g": "",
  "x": "الوصف ده يخص البيئة الحتمية. العشوائية معناها إن أكتر من نتيجة ممكنة.",
  "w": ""
 },
 {
  "id": "arcn24Q20·p.2b",
  "l": 7,
  "q": "“Mohamed is older than Ahmed” is procedural knowledge.",
  "o": [
   "True",
   "False"
  ],
  "a": 1,
  "r": {
   "n24": "Q20 · p.2b",
   "f24": 10
  },
  "g": "",
  "x": "دي حقيقة عن شخصين، مش خطوات حل مشكلة.",
  "w": "",
  "opt": true
 },
 {
  "id": "arcf242",
  "l": 7,
  "q": "Which proposition is a conjunction?",
  "o": [
   "P ⇒ Q",
   "P ∧ Q",
   "P ∨ Q",
   "P ⇔ Q"
  ],
  "a": 1,
  "r": {
   "f24": 2
  },
  "g": "",
  "x": "Conjunction (الاقتران) يعني لازم الاتنين يكونوا صح مع بعض.",
  "w": ""
 },
 {
  "id": "arcf244",
  "l": 7,
  "q": "All Yankees have the same skill level, in the sense that no Yankee is better than another. Which formula expresses this? Y = Yankee, B = better.",
  "o": [
   "∀x∀y ((Y(x) ∧ Y(y)) ⇒ ¬B(x,y))",
   "∃x∃y (Y(x) ∧ Y(y) ∧ B(x,y))",
   "∀x∀y ((Y(x) ∧ Y(y)) ⇒ B(x,y))",
   "∃x∃y (Y(x) ∧ Y(y) ∧ ¬B(x,y))"
  ],
  "a": 0,
  "r": {
   "f24": 4
  },
  "g": "",
  "x": "خد أي زوج من نفس الفريق وانفِ وجود علاقة التفوق. كلمة all محتاجة تعميم على الاتنين.",
  "w": "اتكتبت الاختيارات بصياغة أوضح لأن الأقواس والرموز في الصورة مش كاملة.",
  "opt": true
 },
 {
  "id": "arcf245",
  "l": 7,
  "q": "How many standard propositional connectives are in the set NOT, AND, OR, implication and equivalence?",
  "o": [
   "3",
   "4",
   "5",
   "6"
  ],
  "a": 2,
  "r": {
   "f24": 5
  },
  "g": "",
  "x": "الرموز الخمسة في المقرر هي ¬ و∧ و∨ و⇒ و⇔.",
  "w": ""
 },
 {
  "id": "arcf247",
  "l": 3,
  "q": "A* always finds a shortest solution if a finite solution exists, regardless of heuristic.",
  "o": [
   "True",
   "False"
  ],
  "a": 1,
  "r": {
   "f24": 7
  },
  "g": "",
  "x": "المبالغة في h ممكن تخلّي هدف غالي يتسحب قبل مسار أرخص. لازم نراعي شروط الأمثلية وسياسة إعادة فتح العقد.",
  "w": ""
 },
 {
  "id": "arcf248",
  "l": 4,
  "q": "Minimax can be adapted to games with chance events such as backgammon.",
  "o": [
   "True",
   "False"
  ],
  "a": 0,
  "r": {
   "f24": 8
  },
  "g": "",
  "x": "Expectiminimax بيضيف عقد احتمالات بتحسب القيمة المتوقعة بالترجيح.",
  "w": "",
  "opt": true
 },
 {
  "id": "arcn231",
  "l": 2,
  "q": "What data structure manages the standard BFS frontier?",
  "o": [
   "Stack",
   "Queue",
   "Linked list only",
   "Tree"
  ],
  "a": 1,
  "r": {
   "n23": 1
  },
  "g": "",
  "x": "طابور FIFO بيخرج أول عنصر دخل الأول، فبيتم البحث مستوى بمستوى.",
  "w": ""
 },
 {
  "id": "arcn232",
  "l": 8,
  "q": "What is a dataset in machine learning?",
  "o": [
   "A collection of algorithms",
   "A collection of data for ML tasks",
   "A collection of visualizations",
   "A collection of languages"
  ],
  "a": 1,
  "r": {
   "n23": 2
  },
  "g": "",
  "x": "الـ Dataset (مجموعة البيانات) فيها الأمثلة والمتغيّرات اللي بتشتغل عليها.",
  "w": ""
 },
 {
  "id": "arcn233",
  "l": 8,
  "q": "What is a training set?",
  "o": [
   "A library of algorithms",
   "Samples used to fit the model",
   "Visualizations of performance",
   "A statistical metric"
  ],
  "a": 1,
  "r": {
   "n23": 3
  },
  "g": "",
  "x": "النموذج بيتعلم من أمثلة التدريب قبل ما نقيس تعميمه على بيانات جديدة.",
  "w": ""
 },
 {
  "id": "arcn234",
  "l": 8,
  "q": "What is a test set?",
  "o": [
   "Data used to train the model",
   "A set of testing algorithms",
   "Held-out samples used to evaluate a trained model",
   "A list of input features"
  ],
  "a": 2,
  "r": {
   "n23": 4
  },
  "g": "",
  "x": "عينات الاختبار بتقيس جودة التنبؤ على بيانات خارج التدريب.",
  "w": ""
 },
 {
  "id": "arcn235",
  "l": 8,
  "q": "What is the goal of supervised learning?",
  "o": [
   "Learn a predictive mapping from labeled examples",
   "Discover groups without labels",
   "Only visualize data",
   "Generate unrelated samples"
  ],
  "a": 0,
  "r": {
   "n23": 5
  },
  "g": "",
  "x": "التعلّم بإشراف بيتعلم العلاقة بين المدخلات والإجابات المعروفة.",
  "w": ""
 },
 {
  "id": "arcn236",
  "l": 8,
  "q": "Which characteristic best describes unsupervised learning?",
  "o": [
   "Modeling data without labels",
   "Mapping examples to supplied labels",
   "Only plotting existing patterns",
   "Optimizing from known categories"
  ],
  "a": 0,
  "r": {
   "n23": 6
  },
  "g": "",
  "x": "فيه مدخلات من غير إجابات جاهزة والهدف اكتشاف البنية، زي تجميع العملاء.",
  "w": ""
 },
 {
  "id": "arcn237",
  "l": 8,
  "q": "Machine learning can be used for which tasks?",
  "o": [
   "Image recognition",
   "Speech recognition",
   "Fraud detection",
   "All of the above"
  ],
  "a": 3,
  "r": {
   "n23": 7
  },
  "g": "",
  "x": "في التلاتة تقدر تتعلم أنماط من أمثلة وتستخدمها مع أمثلة جديدة.",
  "w": ""
 },
 {
  "id": "arcn238",
  "l": 8,
  "q": "Which best describes machine learning?",
  "o": [
   "Only analyzing and interpreting data",
   "A branch of AI enabling computers to learn from data",
   "Any mathematical problem-solving technique",
   "Any software development method"
  ],
  "a": 1,
  "r": {
   "n23": 8
  },
  "g": "",
  "x": "العنصر الأساسي إن النموذج يستفيد من البيانات عشان يحسّن الأداء على مهمة.",
  "w": ""
 },
 {
  "id": "arcn2310",
  "l": 3,
  "q": "Greedy best-first search expands the node with the ____ .",
  "o": [
   "Lowest path cost g",
   "Minimum heuristic h",
   "Highest path cost",
   "Average path cost"
  ],
  "a": 1,
  "r": {
   "n23": 10
  },
  "g": "",
  "x": "الأولوية بأقل تقدير متبقّي بغض النظر عن اللي اتدفع قبل كده.",
  "w": ""
 },
 {
  "id": "arcn24Q38·adapted",
  "l": 2,
  "q": "Using recursive DFS and alphabetical successor order, which path first reaches G?",
  "o": [
   "S A C D F G",
   "S B C D F G",
   "S A C E G",
   "S B D F G"
  ],
  "a": 0,
  "r": {
   "n24": "Q38 · adapted",
   "repair": "Q38"
  },
  "g": "oldA",
  "x": "من S نختار A، ومن C نختار D قبل E، وبعدها F وبعدين G.",
  "w": "تدريب معاد بناؤه. الرسم ناقص في نسخة يونيو 2024، فاستخدمنا رسم فاينل علوم يناير 2024 المطابق للجزء الظاهر. الأجوبة خاصة بالرسم المعروض، وبعض البدائل من إعداد ChatGPT."
 },
 {
  "id": "arcn24Q39·adapted",
  "l": 2,
  "q": "Which final path does BFS return? Enqueue alphabetically and keep the first parent.",
  "o": [
   "S A C D F G",
   "S B C D F G",
   "S A C E G",
   "S B D F G"
  ],
  "a": 2,
  "r": {
   "n24": "Q39 · adapted",
   "repair": "Q39"
  },
  "g": "oldA",
  "x": "الزيارة S A B C D E F G. العقدة E بتسبق F في الطابور، فبتسجّل نفسها أب للهدف الأول.",
  "w": "تدريب معاد بناؤه. الرسم ناقص في نسخة يونيو 2024، فاستخدمنا رسم فاينل علوم يناير 2024 المطابق للجزء الظاهر. الأجوبة خاصة بالرسم المعروض، وبعض البدائل من إعداد ChatGPT."
 },
 {
  "id": "arcn24Q40·adapted",
  "l": 2,
  "q": "Which cheapest path does UCS return from S to G?",
  "o": [
   "S A C D F G",
   "S B C D F G",
   "S A C E G",
   "S B D F G"
  ],
  "a": 1,
  "r": {
   "n24": "Q40 · adapted",
   "repair": "Q40"
  },
  "g": "oldA",
  "x": "B بيحسّن الوصول لـ C إلى 4. من C نوصل لـ D بتكلفة 5. بعدها F بتكلفة 7 وG بتكلفة 8.",
  "w": "تدريب معاد بناؤه. الرسم ناقص في نسخة يونيو 2024، فاستخدمنا رسم فاينل علوم يناير 2024 المطابق للجزء الظاهر. الأجوبة خاصة بالرسم المعروض، وبعض البدائل من إعداد ChatGPT."
 },
 {
  "id": "arcn24Q41·adapted",
  "l": 3,
  "q": "Which final path does Greedy return with alphabetical ties?",
  "o": [
   "S A C D F G",
   "S B C D F G",
   "S A C E G",
   "S B D F G"
  ],
  "a": 3,
  "r": {
   "n24": "Q41 · adapted",
   "repair": "Q41"
  },
  "g": "oldA",
  "x": "قيم A وB متساوية. بعد A بنختار B قبل C، ومنه D ثم F فالهدف. الأب المسجل لـ D هو B. إجابة المسار هي S B D F G.",
  "w": "تدريب معاد بناؤه. الرسم ناقص في نسخة يونيو 2024، فاستخدمنا رسم فاينل علوم يناير 2024 المطابق للجزء الظاهر. الأجوبة خاصة بالرسم المعروض، وبعض البدائل من إعداد ChatGPT."
 },
 {
  "id": "arcn24Q42·adapted",
  "l": 3,
  "q": "Which final path does A* return when using the given h-values and updating better paths?",
  "o": [
   "S A C D F G",
   "S B C D F G",
   "S A C E G",
   "S B D F G"
  ],
  "a": 1,
  "r": {
   "n24": "Q42 · adapted",
   "repair": "Q42"
  },
  "g": "oldA",
  "x": "الزيارات S A B C E D F G. الأب الأفضل للهدف اتغير من E إلى F، فارجع من F إلى D ثم C ثم B ثم S.",
  "w": "تدريب معاد بناؤه. الرسم ناقص في نسخة يونيو 2024، فاستخدمنا رسم فاينل علوم يناير 2024 المطابق للجزء الظاهر. الأجوبة خاصة بالرسم المعروض، وبعض البدائل من إعداد ChatGPT."
 },
 {
  "id": "arcn24Q43·adapted",
  "l": 2,
  "q": "What is the UCS solution cost?",
  "o": [
   "7",
   "8",
   "9",
   "11"
  ],
  "a": 1,
  "r": {
   "n24": "Q43 · adapted",
   "repair": "Q43"
  },
  "g": "oldA",
  "x": "اجمع تكلفة حواف المسار الفائز. 3 + 1 + 1 + 2 + 1 = 8.",
  "w": "تدريب معاد بناؤه. الرسم ناقص في نسخة يونيو 2024، فاستخدمنا رسم فاينل علوم يناير 2024 المطابق للجزء الظاهر. الأجوبة خاصة بالرسم المعروض، وبعض البدائل من إعداد ChatGPT."
 },
 {
  "id": "arcn24Q44·adapted",
  "l": 3,
  "q": "What is the cost of the path returned by A*?",
  "o": [
   "7",
   "8",
   "9",
   "11"
  ],
  "a": 1,
  "r": {
   "n24": "Q44 · adapted",
   "repair": "Q44"
  },
  "g": "oldA",
  "x": "أول وصول للهدف من E بتكلفة 9. كمّل لحد اختيار الهدف نفسه فتكون أقل تكلفة 8.",
  "w": "تدريب معاد بناؤه. الرسم ناقص في نسخة يونيو 2024، فاستخدمنا رسم فاينل علوم يناير 2024 المطابق للجزء الظاهر. الأجوبة خاصة بالرسم المعروض، وبعض البدائل من إعداد ChatGPT."
 },
 {
  "id": "arcn24Q45·adapted",
  "l": 2,
  "q": "What is g(E) under UCS?",
  "o": [
   "6",
   "7",
   "8",
   "10"
  ],
  "a": 1,
  "r": {
   "n24": "Q45 · adapted",
   "repair": "Q45"
  },
  "g": "oldA",
  "x": "أرخص طريق لـ E هو S B C E بتكلفة 3 + 1 + 3 = 7.",
  "w": "تدريب معاد بناؤه. الرسم ناقص في نسخة يونيو 2024، فاستخدمنا رسم فاينل علوم يناير 2024 المطابق للجزء الظاهر. الأجوبة خاصة بالرسم المعروض، وبعض البدائل من إعداد ChatGPT."
 },
 {
  "id": "arcn24Q46·adapted",
  "l": 2,
  "q": "What is the best g(C) found by UCS?",
  "o": [
   "3",
   "5",
   "4",
   "7"
  ],
  "a": 2,
  "r": {
   "n24": "Q46 · adapted",
   "repair": "Q46"
  },
  "g": "oldA",
  "x": "عن طريق A التكلفة 5، وعن طريق B التكلفة 4، فحدّث الأب لـ B.",
  "w": "تدريب معاد بناؤه. الرسم ناقص في نسخة يونيو 2024، فاستخدمنا رسم فاينل علوم يناير 2024 المطابق للجزء الظاهر. الأجوبة خاصة بالرسم المعروض، وبعض البدائل من إعداد ChatGPT."
 },
 {
  "id": "arcn24Q47·adapted",
  "l": 3,
  "q": "What is h(C)?",
  "o": [
   "4",
   "5",
   "10",
   "12"
  ],
  "a": 0,
  "r": {
   "n24": "Q47 · adapted",
   "repair": "Q47"
  },
  "g": "oldA",
  "x": "اقرأ القيمة المكتوبة فوق C. هنا h وg الأفضل متساويين بالصدفة.",
  "w": "تدريب معاد بناؤه. الرسم ناقص في نسخة يونيو 2024، فاستخدمنا رسم فاينل علوم يناير 2024 المطابق للجزء الظاهر. الأجوبة خاصة بالرسم المعروض، وبعض البدائل من إعداد ChatGPT."
 },
 {
  "id": "arcn24Q48·adapted",
  "l": 3,
  "q": "What is the estimated cost from B to goal G, h(B)?",
  "o": [
   "3",
   "7",
   "4",
   "9"
  ],
  "a": 2,
  "r": {
   "n24": "Q48 · adapted",
   "repair": "Q48"
  },
  "g": "oldA",
  "x": "قيمة h فوق B تساوي 4. وزن الحافة من S إلى B هو 3.",
  "w": "تدريب معاد بناؤه. الرسم ناقص في نسخة يونيو 2024، فاستخدمنا رسم فاينل علوم يناير 2024 المطابق للجزء الظاهر. الأجوبة خاصة بالرسم المعروض، وبعض البدائل من إعداد ChatGPT."
 },
 {
  "id": "arcn24Q49·adapted",
  "l": 3,
  "q": "What is h(G)?",
  "o": [
   "0",
   "1",
   "4",
   "5"
  ],
  "a": 0,
  "r": {
   "n24": "Q49 · adapted",
   "repair": "Q49"
  },
  "g": "oldA",
  "x": "الهدف نفسه مفيش تكلفة متبقية منه للهدف.",
  "w": "تدريب معاد بناؤه. الرسم ناقص في نسخة يونيو 2024، فاستخدمنا رسم فاينل علوم يناير 2024 المطابق للجزء الظاهر. الأجوبة خاصة بالرسم المعروض، وبعض البدائل من إعداد ChatGPT."
 },
 {
  "id": "arcn24Q50·adapted",
  "l": 2,
  "q": "What is the initial path cost g(S)?",
  "o": [
   "0",
   "2",
   "3",
   "4"
  ],
  "a": 0,
  "r": {
   "n24": "Q50 · adapted",
   "repair": "Q50"
  },
  "g": "oldA",
  "x": "لسه ما دفعناش تكلفة أي حافة. قيمة h(S) بتوصف حاجة تانية.",
  "w": "تدريب معاد بناؤه. الرسم ناقص في نسخة يونيو 2024، فاستخدمنا رسم فاينل علوم يناير 2024 المطابق للجزء الظاهر. الأجوبة خاصة بالرسم المعروض، وبعض البدائل من إعداد ChatGPT."
 },
 {
  "id": "arcap24Q1",
  "l": 2,
  "q": "Run DFS from A. Expand B’s neighbors in order G, C, D and E’s in order F, G. Give the visit order until F, then the longest simple path from A to F. Write pseudocode.",
  "o": [],
  "a": null,
  "r": {
   "ap24": "Q1"
  },
  "g": "branch",
  "x": "هتدخل G وH وترجع لـ B. مفيش سهم من H إلى C. عشان تضمن أطول مسار، لازم تجرب كل الفروع الصالحة وتحفظ الأطول.",
  "w": "الملف المحلول جمع الزيارات في مسار واحد. مفيش وصلة H → C في الرسم، ففصلنا الاتنين.",
  "model": "DFS visits: A → B → G → H → C → D → E → F\nLongest valid path: A → B → C → D → E → F (5 edges).\nThe other path A → B → D → E → F has 4 edges.\nbest = []\nDFS(u, path):\n  if u = F:\n    if len(path) > len(best): best = copy(path)\n    return\n  for v in successors(u):\n    if v not in path: DFS(v, path + [v])\nDFS(A, [A])"
 },
 {
  "id": "arcap24Q2",
  "l": 2,
  "q": "Find and draw the cheapest path from S to G using uniform-cost search. Show the frontier after each expansion. Break ties alphabetically.",
  "o": [],
  "a": null,
  "r": {
   "ap24": "Q2"
  },
  "g": "cheap",
  "x": "متقفش عند الطريق المباشر. لما C تتسحب هتحسّن الطريق للهدف من 12 إلى 4.",
  "w": "",
  "model": "After S: A1, G12\nAfter A: C2, B4, G12\nAfter C: D3, B4, G4\nAfter D: B4, G4 (new G6 is worse)\nAfter B: G4\nVisits: S A C D B G\nPath: S → A → C → G. Cost = 1+1+2 = 4."
 },
 {
  "id": "arcmA23Q1",
  "l": 4,
  "q": "Use minimax to choose the optimal direction (left, middle or right) and the best score.",
  "o": [],
  "a": null,
  "r": {
   "mA23": "Q1"
  },
  "g": "mm23",
  "x": "الجذر MAX وأولاده MIN. طلع أصغر قيمة في كل مجموعة الأول.",
  "w": "",
  "model": "Left = min(3,5,10) = 3. Middle = min(2,0) = 0. Right = min(2,7,3) = 2.\nRoot = max(3,0,2) = 3. Choose left."
 },
 {
  "id": "arcmA23Q2",
  "l": 8,
  "q": "Apply KNN with K = 3 to classify (13,22) and (22,48) using unscaled Euclidean distance. Use the supplied binary labels only.",
  "o": [],
  "a": null,
  "r": {
   "mA23": "Q2"
  },
  "g": "bmi",
  "x": "احسب المسافات لكل عينة لوحدها. هترتّب بمربعات المسافات عشان تتفادى التقريب.",
  "w": "",
  "model": "For (13,22), squared distances in row order: 1184, 250, 200, 226, 1021.\nNearest rows 3,4,2 → labels 1,0,0 → predict 0.\nFor (22,48): 125, 305, 257, 765, 666.\nNearest rows 1,3,2 → labels 1,1,0 → predict 1."
 },
 {
  "id": "arcmA23Q3",
  "l": 8,
  "q": "A binary decision tree splits [23+,17−] at Z ≤ 7 into [14+,7−] and [9+,10−]. Compute information gain in bits. Is entropy reduced?",
  "o": [],
  "a": null,
  "r": {
   "mA23": "Q3"
  },
  "g": "",
  "x": "احسب الإنتروبي لكل ابن واضربه في نسبة عدد أمثلته من الأصل، وبعد كده اطرح المتوسط المرجّح من إنتروبي الأب.",
  "w": "",
  "model": "H(p) = −p log₂ p − (1−p) log₂(1−p)\nParent H(23/40) ≈ 0.983708.\nChildren H(14/21) ≈ 0.918296 and H(9/19) ≈ 0.998001.\nWeighted H ≈ (21/40) × 0.918296 + (19/40) × 0.998001 = 0.956156.\nIG ≈ 0.027553 bits. Yes, entropy falls slightly.",
  "opt": true
 },
 {
  "id": "arcs24Q3",
  "l": 1,
  "q": "Give PEAS descriptions for a self-driving taxi and a medical diagnosis system.",
  "o": [],
  "a": null,
  "r": {
   "s24": "Q3"
  },
  "g": "",
  "x": "فرّق بين المعلومة اللي الوكيل بيستقبلها والفعل اللي بيطلعه. في البرامج ممكن المخرجات تكون تقرير أو سؤال.",
  "w": "",
  "model": "Taxi: P – safety, legality, comfort, travel time. E – roads, traffic, pedestrians. A – brakes, steering, accelerator, horn. S – camera, GPS, speedometer, LiDAR.\nDiagnosis: P – accuracy and timeliness. E – clinical cases and records. A – display findings or request additional data. S – history, measurements and test reports."
 },
 {
  "id": "arcf24Q2",
  "l": 1,
  "q": "Specify PEAS for a chess-playing agent and a spam classifier.",
  "o": [],
  "a": null,
  "r": {
   "f24": "Q2"
  },
  "g": "",
  "x": "في الشطرنج الأداء نتيجة المباراة، وفي التصنيف لازم نقلل النوعين من الأخطاء.",
  "w": "",
  "model": "Chess: P – win or draw, E – board, opponent and clock, A – make a legal move, S – board state, opponent move and time.\nSpam: P – detect spam while avoiding false positives, E – incoming mail and mailbox, A – label or move a message, S – sender, headers, text and feedback."
 },
 {
  "id": "arcf24Q3",
  "l": 4,
  "q": "Label all non-leaf nodes using minimax. Give MAX’s first move, MIN’s reply and the game value. Which leaves are skipped with RIGHT-TO-LEFT alpha-beta?",
  "o": [],
  "a": null,
  "r": {
   "f24": "Q3"
  },
  "g": "rtlmed",
  "x": "ابدأ بالفرع اليمين. بعد ما ترجع منه بقيمة 4، أي فرع MIN يدّيك 4 أو أقل تقدر تقطع باقيه.",
  "w": "",
  "model": "MIN values (left, middle, right) = 2, 1, 4. MAX = 4.\nMove right, then MIN chooses the left leaf 4 in that pair.\nOrder: 6, 4 → α = 4. Middle reads 2, skips 1. Left reads 3, skips 2.\nCut leaves: middle-left 1 and left-left 2."
 },
 {
  "id": "arcs24Q4",
  "l": 4,
  "q": "Label all internal nodes, give MAX’s move and MIN’s response. Apply alpha-beta from RIGHT TO LEFT. Use H = 4 for the partially hidden terminal.",
  "o": [],
  "a": null,
  "r": {
   "s24": "Q4"
  },
  "g": "rtlsci",
  "x": "اقرأ من اليمين. H بيحط سقف 4 عند C. في G لازم تشوف L وبعدين K. في F كفاية J عشان تقطع I وأولاده.",
  "w": "قيمة H مقصوصة عند الحافة. استخدمنا 4 الظاهرة بخط اليد، والنتيجة مبنية على الافتراض ده.",
  "model": "I = min(0,7) = 0. F = max(0,5) = 5. G = max(7,1) = 7.\nC = min(5,7,4) = 4. B = min(3,5) = 3. A = max(3,4) = 4.\nMAX chooses C. MIN replies H.\nVisit H4, L1, K7, J5. At F, 5 ≥ β=4, so skip I and both leaves 0 and 7. Then visit E5, D3."
 },
 {
  "id": "arcs24Q5A",
  "l": 2,
  "q": "Trace uniform-cost search from S to G. Show the ordered frontier after each step, the visit order, solution path and cost. Break ties alphabetically.",
  "o": [],
  "a": null,
  "r": {
   "s24": "Q5A",
   "f24": "Q4A"
  },
  "g": "oldA",
  "x": "لما تسحب B حسّن C، ولما تسحب C حسّن D. E وF متعادلين، فاختار E الأول.",
  "w": "",
  "model": "Frontier by g after each expansion:\nS → A2 B3\nA → B3 C5\nB → C4 D6\nC → D5 E7\nD → E7 F7\nE → F7 G9\nF → G8\nVisits: S A B C D E F G.\nPath: S → B → C → D → F → G. Cost = 3+1+1+2+1 = 8."
 },
 {
  "id": "arcs24Q5B",
  "l": 3,
  "q": "Trace Greedy best-first search from S to G. Use alphabetical ties, keep the first parent of a duplicate, and give both the visit order and returned path. Is it cheapest?",
  "o": [],
  "a": null,
  "r": {
   "s24": "Q5B"
  },
  "g": "oldA",
  "x": "بعد A هتلاقي B وC الاتنين بتقدير 4. اختار B بالأبجدية. بعد كده D تقديرها أقل من C.",
  "w": "",
  "model": "Frontier by h: [S6] → [A4,B4] → [B4,C4] → [D3.5,C4] → [F1,C4] → [G0,C4].\nVisits: S A B D F G.\nPath: S → B → D → F → G. Cost = 3+3+2+1 = 9.\nUCS finds 8, so Greedy is not optimal here."
 },
 {
  "id": "arcn23Q2a",
  "l": 1,
  "q": "Define intelligence, artificial intelligence, agent, deterministic environment and stochastic environment in your own words.",
  "o": [],
  "a": null,
  "r": {
   "n23": "Q2a",
   "s23": "Q1a"
  },
  "g": "",
  "x": "اكتب جملة لكل مصطلح وحدد في آخر تعريفين هل نفس الحالة والفعل ليهم نتيجة واحدة ولا أكتر.",
  "w": "",
  "model": "Intelligence is the capacity to learn, reason and adapt to achieve goals.\nAI studies systems that perform tasks involving abilities such as reasoning and learning.\nAn agent perceives its environment and acts on it.\nDeterministic: a state and action uniquely determine the next state.\nStochastic: several next states can occur with different probabilities."
 },
 {
  "id": "arcn23Q2b",
  "l": 1,
  "q": "Is a reflex such as pulling a hand away from a hot stove rational? Does it by itself establish intelligence? Justify.",
  "o": [],
  "a": null,
  "r": {
   "n23": "Q2b",
   "s23": "Q1b"
  },
  "g": "",
  "x": "فرّق بين عقلانية الفعل وطريقة إنتاجه. الفعل التلقائي ممكن يخدم الهدف حتى من غير تخطيط.",
  "w": "ورقة الحل فسّرت العقلانية بالتفكير الواعي. هنا استخدمنا تعريف الوكيل العقلاني في المقرر، ووضحنا معيار الحكم.",
  "model": "Under the rational-agent definition, withdrawing can be rational because it improves expected safety given the percept. A fixed reflex need not involve deliberation or learning. This action alone is insufficient evidence of general intelligence."
 },
 {
  "id": "arcs23Q2a",
  "l": 1,
  "q": "Compare agent functions and programs. Can different programs implement one function? Are some functions unimplementable? Does one program define a unique function on a fixed machine? How many programs fit in n bits?",
  "o": [],
  "a": null,
  "r": {
   "s23": "Q2a"
  },
  "g": "",
  "x": "الدالة بتوصف السلوك على تاريخ المدخلات، والبرنامج هو الكود اللي بينفذها على جهاز محدد.",
  "w": "",
  "model": "Multiple programs may implement the same function, e.g. a lookup table and equivalent conditionals. Some functions are uncomputable or exceed the machine’s resources. On a fixed deterministic architecture with fixed initial state, a total deterministic program induces one function. There are at most 2ⁿ distinct n-bit program encodings, possibly fewer valid programs.",
  "opt": true
 },
 {
  "id": "arcn23Q4b",
  "l": 3,
  "q": "Does A* always find a least-cost path? State sufficient conditions and give a counterexample for an overestimating heuristic.",
  "o": [],
  "a": null,
  "r": {
   "n23": "Q4b",
   "s23": "Q2b"
  },
  "g": "",
  "x": "لما التخمين يبالغ، ممكن تسحب الهدف الغالي قبل ما تجرّب الفرع الأرخص.",
  "w": "",
  "model": "No. Assume finite branching and step costs bounded below by ε > 0. Test the goal on removal. An admissible heuristic suffices for tree search or graph search with better-path reopening. Consistency suffices for closed-list graph search without reopening.\nCounterexample: S→G costs 5, S→A costs 1, A→G costs 1. Let h(A)=10, h(G)=0. A* pops G at 5 before A at 11, missing the cost-2 path."
 },
 {
  "id": "arcn23Q3",
  "l": 8,
  "q": "For X = (48, 142000), predict the dataset label using Euclidean distance. Compare K = 1 and K = 3, keeping the original units.",
  "o": [],
  "a": null,
  "r": {
   "n23": "Q3",
   "s23": "Q3a"
  },
  "g": "credit",
  "x": "فرق المبلغ هنا أكبر بكتير من فرق السن، فمتغيّرش وحدات عمود واحد. قيمة K مش ظاهرة في السؤال، واستخدم الحل المرفق 3.",
  "w": "",
  "model": "Distance = √((age−48)² + (loan−142000)²).\nNearest: (33,150000) Y ≈ 8000.014, (35,120000) N ≈ 22000.004, (60,100000) Y ≈ 42000.002.\nK = 1 → Y. K = 3 → Y by 2 votes to 1."
 },
 {
  "id": "arcn23Q4a",
  "l": 3,
  "q": "Use A* to find the most cost-effective path from A to J. Show f-values, draw the shortest path and report its cost.",
  "o": [],
  "a": null,
  "r": {
   "n23": "Q4a",
   "s23": "Q3b"
  },
  "g": "ten",
  "x": "خد بالك إن G هنا عقدة عادية. هدفك J. لما توصل لـ I هتحسّن تكلفة H، لكن J هتفضل أولى.",
  "w": "",
  "model": "Frontier f:\nA → F9 B14\nF → G9 H13 B14\nG → I8 H13 B14\nI → J10 H12 B14 E15\nPath: A → F → G → I → J. Cost = 3+1+3+3 = 10."
 }
];