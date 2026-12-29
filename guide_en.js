const GUIDE_EN = {
 1: {
  title: 'Intelligent Agents',
  en: 'Lecture 1',
  tldr: 'An intelligent agent perceives its environment through sensors, reasons using its agent program, and acts via actuators to maximize a performance measure.',
  sections: [
   {
    h: 'Agent Components & PEAS Framework',
    p: ['Every AI system is described by 4 elements under PEAS:'],
    table: {
     head: ['Letter', 'Meaning', 'Question to Ask', 'Example: Autonomous Taxi'],
     rows: [
      ['P', 'Performance Measure', 'How do we measure success?', 'Safety, speed, passenger comfort, legal driving'],
      ['E', 'Environment', 'Where does it operate?', 'Roads, other vehicles, pedestrians, traffic lights'],
      ['A', 'Actuators', 'What executes its actions?', 'Brakes, steering, accelerator, horn'],
      ['S', 'Sensors', 'How does it perceive?', 'Cameras, LiDAR, GPS, speedometer']
     ]
    }
   },
   {
    h: 'Weak vs Strong AI (Turing Test & Chinese Room)',
    list: [
     '<b>Weak AI:</b> Narrow system built to perform a specific task (e.g., chess or translation) without genuine understanding or consciousness.',
     '<b>Strong AI:</b> The hypothesis that a machine could possess real consciousness and understanding like a human.',
     '<b>Original Turing Test:</b> Tests 4 capabilities (NLP, knowledge representation, automated reasoning, machine learning) — does <b>NOT</b> require Computer Vision or Robotics (those belong to the Total Turing Test).',
     '<b>Chinese Room (John Searle):</b> Thought experiment arguing that manipulating symbols by rules (Syntax) does not equal real understanding of meaning (Semantics).'
    ]
   },
   {
    h: 'The 6 Task Environment Dimensions',
    table: {
     head: ['Dimension', 'Option 1', 'Option 2', 'Quick Distinction'],
     rows: [
      ['Observable', 'Fully (sees everything)', 'Partially (incomplete view)', 'Chess: Fully · Taxi & Poker: Partially'],
      ['Agents', 'Single-agent', 'Multi-agent', 'Crossword: Single · Chess: Multi'],
      ['Deterministic', 'Deterministic (certain outcome)', 'Stochastic (uncertainty)', 'Determined solely by state + action → Deterministic'],
      ['Episodic', 'Episodic (independent episodes)', 'Sequential (linked decisions)', 'Image classification: Episodic · Chess & Taxi: Sequential'],
      ['Static', 'Static (world waits)', 'Dynamic (changes while thinking)', 'Only score changes (chess clock) → Semi-dynamic'],
      ['Discrete', 'Discrete (finite distinct states)', 'Continuous (continuous values)', 'Chess: Discrete · Taxi driving: Continuous']
     ]
    }
   },
   {
    h: 'Agent Architectures (Simplest to Most Capable)',
    list: [
     '<b>Simple Reflex:</b> Condition-action rules (if–then) using only the <b>current percept</b> (no memory).',
     '<b>Model-based Reflex:</b> Maintains an internal state tracking the world to handle partially observable environments.',
     '<b>Goal-based:</b> Plans ahead and asks: “Will this action reach the goal?”',
     '<b>Utility-based:</b> Compares alternative ways to reach a goal via a utility score (e.g., faster vs safer route).',
     '<b>Learning Agent:</b> Improves over time using 4 parts: Learning element, Performance element, Critic, Problem generator.'
    ]
   },
   {
    h: 'Quick Example: Autonomous Taxi Environment',
    code: 'Environment: Autonomous Taxi\n• Partially Observable (cannot see all streets/blind spots)\n• Multi-agent          (other cars and pedestrians)\n• Stochastic           (traffic and weather are uncertain)\n• Sequential           (each action affects future states)\n• Dynamic              (world moves while deciding)\n• Continuous           (speed, angles, steering are continuous)'
   }
  ],
  traps: [
   'An Agent Function is an abstract math mapping from percept histories to actions; an Agent Program is the actual code running on hardware.',
   'A rational agent maximizes <b>expected</b> performance — it does NOT need to be omniscient or guarantee perfection.',
   'Chess with a clock is <b>Semi-dynamic</b> (not Dynamic): the board stays still while only the score/time limit changes.',
   'Do not confuse Sensor with Performance Measure: a camera is a Sensor, whereas “number of medications delivered correctly” is a Performance Measure.'
  ]
 },
 2: {
  title: 'Uninformed Search',
  en: 'Lecture 2 · Blind Search',
  tldr: 'Called “blind” because the algorithm has no heuristic estimate of distance to the goal — it relies only on graph structure (expansion order or step cost g).',
  sections: [
   {
    h: 'Components of a Search Problem',
    list: [
     '<b>Initial State:</b> Starting configuration.',
     '<b>Actions / Successor Function:</b> Allowed moves and reachable states.',
     '<b>Transition Model:</b> Resulting state after applying an action.',
     '<b>Goal Test:</b> Condition checking whether we reached a goal.',
     '<b>Path Cost:</b> Sum of step costs (typically ≥ 0).'
    ]
   },
   {
    h: 'The 4 Performance Criteria',
    list: [
     '<b>Completeness:</b> Guaranteed to find a solution if one exists?',
     '<b>Optimality:</b> Guaranteed to return the lowest-cost solution?',
     '<b>Time Complexity:</b> Number of nodes generated.',
     '<b>Space Complexity:</b> Maximum nodes stored in memory (frontier).'
    ]
   },
   {
    h: 'Algorithm Comparison Table',
    table: {
     head: ['Algorithm', 'Data Structure', 'Complete?', 'Optimal?', 'Time', 'Space'],
     rows: [
      ['BFS', 'FIFO Queue', 'Yes (finite b)', 'If equal step costs', 'O(bᵈ)', 'O(bᵈ)'],
      ['DFS (Tree)', 'LIFO Stack', 'No', 'No', 'O(bᵐ)', 'O(bm)'],
      ['DLS (limit ℓ)', 'Stack + depth limit', 'If d ≤ ℓ', 'No', 'O(bˡ)', 'O(bℓ)'],
      ['IDS', 'Repeated DLS (ℓ=0,1,…)', 'Yes (finite b)', 'If equal step costs', 'O(bᵈ)', 'O(bd)'],
      ['UCS', 'Priority Queue (g)', 'If cost ≥ ε > 0', 'Yes', 'O(b^(1+⌊C*/ε⌋))', 'O(b^(1+⌊C*/ε⌋))']
     ]
    }
   },
   {
    h: 'Worked UCS Trace (Common Essay)',
    p: ['Graph: S→A(1), S→B(5), S→C(15), A→G(10), B→G(5), C→G(5). Never stop when G is generated — wait until G is popped!'],
    code: 'Step 1: Pop S(0)   → Frontier: [A(1), B(5), C(15)]\nStep 2: Pop A(1)   → Frontier: [B(5), G(11 via A), C(15)]\nStep 3: Pop B(5)   → G updated! 5+5 = 10 < 11\n                     Frontier: [G(10 via B), C(15)]\nStep 4: Pop G(10)  → STOP! Goal popped.\n\nVisit order : S → A → B → G\nFinal path  : S → B → G   (Cost = 5 + 5 = 10)'
   }
  ],
  traps: [
   'In BFS/DFS follow the tie-breaking order stated in the prompt (usually alphabetical). In DFS stay on one branch until dead-end before backtracking.',
   'UCS behaves identically to BFS when all step costs are equal and positive.',
   'DLS has two failure types: <b>Cutoff</b> (depth limit hit; deeper solution may exist) and <b>Failure</b> (no solution anywhere).',
   'Bidirectional Search requires knowing the goal state and being able to generate predecessors.',
   'IDS combines DFS-like tiny memory O(bd) with BFS-like completeness and optimality!'
  ]
 },
 3: {
  title: 'Informed Search',
  en: 'Lecture 3 · Heuristic Search',
  tldr: 'A heuristic h(n) estimates the remaining cost from node n to the goal. Greedy uses h alone, while A* balances past and estimated future cost: f(n) = g(n) + h(n).',
  sections: [
   {
    h: 'Greedy Best-First vs A*',
    table: {
     head: ['Property', 'Greedy Best-First', 'A* Search'],
     rows: [
      ['Evaluation f(n)', 'h(n) only', 'g(n) + h(n)'],
      ['Uses g(n)?', 'No (ignores past cost)', 'Yes (exact cost from start to n)'],
      ['Optimal?', 'No', 'Yes (with admissible/consistent h)'],
      ['Complete?', 'No (in tree search)', 'Yes (under standard conditions)'],
      ['Strength', 'Often fast', 'Guarantees minimum-cost path']
     ]
    }
   },
   {
    h: 'Admissible vs Consistent Heuristics',
    code: 'Admissible:   0 ≤ h(n) ≤ h*(n)\n  • h*(n) = true optimal cost from n to goal\n  • Never overestimates\n  • Guarantees optimality in Tree Search\n\nConsistent (Monotonic):   h(u) ≤ cost(u, v) + h(v)\n  • Checked on every edge u → v, with h(Goal) = 0\n  • Stronger: every consistent h is automatically admissible\n  • Guarantees optimality in Graph Search'
   },
   {
    h: '8-Puzzle Heuristics',
    list: [
     '<b>h₁ (Misplaced Tiles):</b> Count of tiles out of position (excluding blank).',
     '<b>h₂ (Manhattan Distance):</b> Sum of horizontal + vertical distances of each tile from its goal slot.',
     '<b>Dominance:</b> Always h₂(n) ≥ h₁(n), so h₂ dominates h₁ and expands fewer or equal nodes!'
    ]
   },
   {
    h: 'Full A* Example (Visit Order vs Final Path)',
    p: ['November midterm graph with alphabetical tie-breaking:'],
    code: 'Pop S (g=0, h=10, f=10) → A(2+8=10), B(5+6=11)\nPop A (g=2, h=8,  f=10) → C(5+5=10), B(11), D(8+4=12)\nPop C (g=5, h=5,  f=10) → F(9+2=11), B(11), D(12)\nPop B (g=5, h=6,  f=11) → D updated to 7+4=11!, E(9+3=12)\nPop D (g=7, h=4,  f=11) → G(15+0=15)\nPop F (g=9, h=2,  f=11) → G updated to 11+0=11!\nPop G (g=11, h=0, f=11) → STOP!\n\nVisit Order : S → A → C → B → D → F → G\nFinal Path  : S → A → C → F → G   (Cost = 11)\nNote: B and D were visited but are NOT on the final path!'
   }
  ],
  traps: [
   'Top exam trap: in A* <b>never stop when Goal is first generated</b> — stop only when Goal is <b>popped (expanded)</b> from the frontier!',
   'Check whether the prompt asks for <b>Expansion / Visit Order</b> (all popped nodes including dead ends) or <b>Final Path</b> (backtrack parent pointers from G to S).',
   'If h(n) = 0 everywhere, A* reduces directly to UCS.',
   'An overestimating heuristic (h(n) > h*(n)) can break A* optimality!'
  ]
 },
 4: {
  title: 'Adversarial Search',
  en: 'Lecture 4 · Minimax & Alpha-Beta',
  tldr: 'In two-player zero-sum games, MAX maximizes the outcome while MIN minimizes it. Alpha-Beta returns the exact same value as Minimax while pruning irrelevant branches.',
  sections: [
   {
    h: 'Minimax & Game Definition',
    list: [
     'Formal game components: Initial State, Player(s), Actions(s), Result(s,a), Terminal Test, Utility(s,p).',
     'Evaluate <b>bottom-up</b>: <b>MAX</b> nodes take <code>max</code> of children; <b>MIN</b> nodes take <code>min</code> of children.',
     'Root move = child that produced the root’s optimal value.',
     'Minimax complexity: <b>O(bᵐ)</b> time and <b>O(bm)</b> space.'
    ]
   },
   {
    h: 'Alpha-Beta Pruning Rules',
    code: 'Initial values:  α = −∞    β = +∞\n\n• α = best guaranteed value so far for MAX\n• β = best guaranteed value so far for MIN\n\nAt MAX node:  α = max(α, value)\nAt MIN node:  β = min(β, value)\n\nPruning condition:  α ≥ β\n  (When met → prune remaining children of the current node!)'
   },
   {
    h: 'Worked Example (Question e4-4)',
    p: ['MAX root with 3 MIN children having leaves (3, 12, 8), (2, 4, 6), (14, 5, 2) left-to-right:'],
    code: '1) Branch 1 MIN(3, 12, 8):\n   • Evaluates 3, 12, 8 → returns 3\n   • Root MAX updates: α = max(−∞, 3) = 3\n\n2) Branch 2 MIN(2, 4, 6)  [α=3, β=+∞]:\n   • Evaluates 2 → β = 2\n   • Condition met: α(3) ≥ β(2) → ✂️ Prune 4 and 6!\n   • Returns 2\n\n3) Branch 3 MIN(14, 5, 2) [α=3, β=+∞]:\n   • Evaluates 14 (β=14) → 5 (β=5) → 2 (β=2)\n   • Nothing pruned in Branch 3!\n\nResult: Root = max(3, 2, 2) = 3  (first move)\nPruned leaves: 4 and 6'
   }
  ],
  traps: [
   'Always check direction: <b>Left-to-Right</b> or <b>Right-to-Left</b>? (Dr. Safinar exams often ask Right-to-Left!).',
   '<b>Child ordering</b> changes how many leaves get pruned, but <b>never changes the root value</b>. Best ordering cuts time from O(bᵐ) to O(b^(m/2)).',
   'Pruning only cuts remaining siblings of the <b>current node</b> — not the whole tree.',
   'Pass copies of α and β down to children; only update the parent after a child returns.'
  ]
 },
 6: {
  title: 'Local Search & GA',
  en: 'Lecture 6 · Optimization',
  tldr: 'Local search ignores the path taken and cares only about the final state (e.g., TSP, N-Queens), using tiny O(1) memory.',
  sections: [
   {
    h: 'Hill Climbing & Its Pitfalls',
    list: [
     'Starts from a current state, examines neighbors, moves to the best neighbor <b>only if it improves</b> — stops when no neighbor is better.',
     '<b>Local Maximum:</b> Higher than all neighbors, yet lower than the Global Maximum.',
     '<b>Plateau / Shoulder:</b> Flat neighbors with equal value (a shoulder has an uphill exit; a flat local max does not).',
     '<b>Ridge:</b> Narrow elevated sequence difficult to climb with single-axis moves.'
    ]
   },
   {
    h: 'Hill Climbing Variants',
    table: {
     head: ['Variant', 'How Next Move Is Chosen'],
     rows: [
      ['Steepest-Ascent (Standard)', 'Checks all neighbors and picks the single best'],
      ['Stochastic', 'Picks randomly among uphill neighbors'],
      ['First-Choice', 'Generates random neighbors; takes the first better one'],
      ['Random-Restart', 'Restarts from a new random state when stuck']
     ]
    }
   },
   {
    h: 'Genetic Algorithm Cycle',
    code: '1. Population    → Initial set of candidate solutions (Chromosomes)\n2. Fitness       → Scores quality of each chromosome\n3. Selection     → Picks parents (e.g., Roulette Wheel)\n                   P(i) = Fitness(i) / Σ Fitness\n4. Crossover     → Combines parent segments at a cut point\n5. Mutation      → Random bit flip (0↔1) for diversity\n6. Elitism       → Copies best individual unchanged to next gen\n\nRepeat until termination condition is satisfied.'
   },
   {
    h: 'Worked Example: Crossover + Mutation + Roulette',
    code: 'Parent 1: 11 | 00    Parent 2: 01 | 11  (cut after bit 2)\n• Child 1 = 1111   → mutate last bit → 1110\n• Child 2 = 0100\n\nRoulette wheel for fitness [3, 9, 6, 2]:\n• Sum = 3 + 9 + 6 + 2 = 20\n• P(selecting 9) = 9 / 20 = 0.45  (45%)'
   }
  ],
  traps: [
   'In TSP minimization: <b>smaller distance is better!</b> Check whether the tour returns to the start city and which swaps are allowed (adjacent vs any two).',
   '<b>Elitism</b> copies the best chromosome unchanged so solution quality never regresses.',
   'Fitness values must be non-negative for roulette-wheel selection.'
  ]
 },
 7: {
  title: 'Knowledge-Based Agents',
  en: 'Lecture 7 · Propositional Logic',
  tldr: 'The agent stores facts and rules in a Knowledge Base (KB) via TELL, and derives new conclusions on ASK using truth tables, CNF conversion, and Resolution.',
  sections: [
   {
    h: 'Core Concepts & Wumpus World',
    list: [
     '<b>TELL:</b> Add a sentence to KB. &nbsp; <b>ASK:</b> Query whether a sentence is entailed by KB.',
     '<b>Entailment (KB ⊨ α):</b> Every model where KB is True also makes α True. One row with KB=T and α=F disproves entailment!',
     'With <b>n</b> propositional symbols, the truth table has <b>2ⁿ</b> rows (e.g., 7 symbols = 128 rows).',
     '<b>Valid (Tautology):</b> True in all models. &nbsp; <b>Satisfiable:</b> True in at least one model. &nbsp; <b>Unsatisfiable:</b> False in every model.',
     '<b>Wumpus World:</b> Partially Observable · Deterministic · Sequential · Static · Discrete · Single-agent. (Breeze & Stench are Sensors.)'
    ]
   },
   {
    h: 'Inference Rules',
    table: {
     head: ['Rule', 'Form', 'Meaning'],
     rows: [
      ['Modus Ponens', '(α ⇒ β), α  ⊢  β', 'If α implies β and α holds, infer β'],
      ['Modus Tollens', '(α ⇒ β), ¬β  ⊢  ¬α', 'If α implies β and β is false, infer ¬α'],
      ['Unit Resolution', '(α ∨ β), ¬α  ⊢  β', 'Eliminate complementary literal']
     ]
    }
   },
   {
    h: '4 Steps to Convert to CNF',
    code: '1. Eliminate ⇔:    A ⇔ B   ≡  (A ⇒ B) ∧ (B ⇒ A)\n2. Eliminate ⇒:    A ⇒ B   ≡  ¬A ∨ B\n3. Push ¬ inward (De Morgan & Double Negation):\n                   ¬(A ∧ B) ≡ ¬A ∨ ¬B\n                   ¬(A ∨ B) ≡ ¬A ∧ ¬B\n                   ¬¬A      ≡  A\n4. Distribute ∨ over ∧:   A ∨ (B ∧ C) ≡ (A ∨ B) ∧ (A ∨ C)'
   },
   {
    h: 'Worked Example: B₁,₁ ⇔ (P₁,₂ ∨ P₂,₁) to CNF',
    code: 'Step 1 (eliminate ⇔):\n  (B₁,₁ ⇒ (P₁,₂ ∨ P₂,₁)) ∧ ((P₁,₂ ∨ P₂,₁) ⇒ B₁,₁)\n\nStep 2 (eliminate ⇒):\n  (¬B₁,₁ ∨ P₁,₂ ∨ P₂,₁) ∧ (¬(P₁,₂ ∨ P₂,₁) ∨ B₁,₁)\n\nStep 3 (De Morgan):\n  (¬B₁,₁ ∨ P₁,₂ ∨ P₂,₁) ∧ ((¬P₁,₂ ∧ ¬P₂,₁) ∨ B₁,₁)\n\nStep 4 (distribute ∨ over ∧):\n  (¬B₁,₁ ∨ P₁,₂ ∨ P₂,₁) ∧ (¬P₁,₂ ∨ B₁,₁) ∧ (¬P₂,₁ ∨ B₁,₁)'
   },
   {
    h: 'Resolution by Contradiction',
    code: 'Rule: Convert KB to CNF + add negation of goal (¬Goal).\nExample: KB = {P⇒Q, Q⇒R, P}  — Prove R\n\nClauses:  (1) ¬P ∨ Q   (2) ¬Q ∨ R   (3) P   (4) ¬R\n• (1) + (3)  →  Q\n• (2) + (4)  →  ¬Q\n• Q + ¬Q     →  □ (Empty Clause = contradiction → R proven!)'
   }
  ],
  traps: [
   'In Resolution <b>never forget to add ¬Goal</b>! Reaching □ (empty clause) proves entailment.',
   'Resolve <b>only ONE complementary pair</b> per step — resolving (A ∨ B) and (¬A ∨ ¬B) gives (B ∨ ¬B) = True, NOT □!',
   '<b>Forward Chaining</b> is data-driven (facts → goal); <b>Backward Chaining</b> is goal-driven (goal → facts).',
   'The sentence <code>(P ⇒ Q) ∨ (Q ⇒ P)</code> is <b>Valid</b> (always true!).'
  ]
 },
 8: {
  title: 'Machine Learning',
  en: 'Lecture 8 · Evaluation & KNN',
  tldr: 'Computers learn patterns from data instead of hardcoded rules — evaluated using Confusion Matrix metrics, KNN distance voting, and Entropy / Information Gain.',
  sections: [
   {
    h: 'The 3 Types of Machine Learning',
    table: {
     head: ['Type', 'Data', 'Tasks / Examples'],
     rows: [
      ['Supervised', 'Labeled data', 'Classification (spam/not) · Regression (temperature)'],
      ['Unsupervised', 'Unlabeled data', 'Clustering (grouping similar customers)'],
      ['Reinforcement', 'Rewards & penalties', 'Training an agent to play games or control robots']
     ]
    }
   },
   {
    h: 'Overfitting vs Underfitting',
    list: [
     '<b>Overfitting (High Variance):</b> Memorizes training data; great on train, poor on unseen test data.',
     '<b>Underfitting (High Bias):</b> Model is too simple; performs poorly on both train and test.'
    ]
   },
   {
    h: 'Confusion Matrix Formulas (Most Tested!)',
    code: 'Accuracy    = (TP + TN) / (TP + TN + FP + FN)\nPrecision   = TP / (TP + FP)     (of predicted positives, how many right?)\nRecall      = TP / (TP + FN)     (of actual positives, how many caught?)\nSpecificity = TN / (TN + FP)     (of actual negatives, how many rejected?)\nF1-Score    = 2·TP / (2·TP + FP + FN) = 2·P·R / (P + R)\nMacro-F1    = average of F1 scores across classes'
   },
   {
    h: 'Why Accuracy Can Mislead (Imbalanced Data)',
    code: 'TP = 90,  FN = 10,  FP = 30,  TN = 870   (Total = 1000)\n• Accuracy  = (90 + 870) / 1000 = 96%\n• Precision = 90 / (90 + 30)    = 75%\n• Recall    = 90 / (90 + 10)    = 90%\n• F1        = 180 / 220         ≈ 81.8%\n\nNegative class dominates (900/1000), inflating Accuracy despite many false positives!'
   },
   {
    h: 'KNN Algorithm with Worked Example',
    code: 'Euclidean distance:  d = √((x₁ − x₂)² + (y₁ − y₂)² + ...)\nSteps: compute distance to all rows → sort ascending (before rounding!)\n       take top K neighbors → majority vote.\n\nExample: X = (1, 1)\n• (0,0) Blue → √((0−1)²+(0−1)²) = √2 ≈ 1.41\n• (2,1) Red  → √((2−1)²+(1−1)²) = √1 = 1.00  ← nearest\n• (1,3) Blue → √((1−1)²+(3−1)²) = √4 = 2.00\n• (5,5) Red  → √((5−1)²+(5−1)²) = √32 ≈ 5.66\n\nK = 1 → Red  (single closest point)\nK = 3 → Blue (2 Blue vs 1 Red)'
   },
   {
    h: 'Entropy & Information Gain',
    code: 'H(p, n) = − (p/N)·log₂(p/N) − (n/N)·log₂(n/N)\n  • Pure set (all + or all −) → H = 0\n  • 50% / 50% split           → H = 1\n\nIG(Split) = H(Parent) − Σ (Nᵢ / N) · H(Childᵢ)\n  • Pick the attribute giving the highest Information Gain!'
   }
  ],
  traps: [
   'In a Confusion Matrix, <b>check row vs column orientation first!</b> If Actual is rows, Recall divides by the positive <b>row</b> and Precision by the positive <b>column</b>.',
   'Do NOT round KNN distances before sorting — rounding can swap neighbors at K=3!',
   'Always confirm which class is Positive (e.g., Malignant vs Benign).'
  ]
 }
};

const NOTES_EN = {
 1: ['Intelligent Agents', 'With PEAS ask 4 questions: How do we measure success? Where do we operate? What acts? What perceives? In a taxi: safety is Performance, road is Environment, brakes are Actuators, GPS is Sensor.', 'If episodes are independent → Episodic. If today’s action affects later decisions → Sequential. If the world changes while thinking → Dynamic. If only the score changes (chess clock) → Semi-dynamic.', 'Reflex acts on current percept. Planning predicts ahead. Goal asks “did we reach it?”, Utility compares how good each path is.'],
 2: ['Uninformed Search', 'BFS uses a Queue (level by level). DFS uses a Stack (deep down a branch). UCS picks smallest g and updates paths when cheaper routes appear.', 'If root is depth 0 and limit is 2, test goal at depth 2 without expanding children. IDS repeats with larger limits; count revisited nodes if asked.', 'BFS   O(bᵈ) time   ·   O(bᵈ) space\nDFS   O(bᵐ) time   ·   O(bm) space\nIDS   O(bᵈ) time   ·   O(bd) space'],
 3: ['Visit Order vs Final Path', 'In Expansion Order list every popped node in sequence, including dead ends. Include the goal if prompted “until goal selected”. For Final Path backtrack parent pointers from goal to start and reverse.', 'November midterm example with alphabetical ties. Note B and D were visited but are NOT on the final path.', 'A* visits   S → A → C → B → D → F → G\nFinal path   S → A → C → F → G\nCost   2 + 3 + 4 + 2 = 11', 'Greedy uses h only; A* uses g + h. Never stop when goal is first seen in A* — wait until it is popped. Admissibility compares to true cost; consistency checks every edge.', 'Admissible   h(n) ≤ h*(n)\nConsistent   h(u) ≤ cost(u,v) + h(v)'],
 4: ['Games & Alpha-Beta Pruning', 'In Minimax compute bottom-up: MAX takes the largest, MIN takes the smallest. Pick the root child producing the root value.', 'In Alpha-Beta start left-to-right (unless right-to-left is specified). Update α at MAX and β at MIN. Prune remaining children of the current node when α ≥ β.', 'α = −∞    β = +∞\nMAX   α = max(α, value)\nMIN   β = min(β, value)\nPrune when α ≥ β'],
 6: ['Local Search & Genetic Algorithms', 'In Hill Climbing move to the best improving neighbor. For distance minimization, smaller is better. Check whether the tour closes and which swaps are permitted.', 'Local max beats its neighbors; global max beats the entire space. A plateau shoulder has an uphill exit. Random restarts escape traps.', 'Evaluate fitness, select parents, crossover, mutate, apply elitism if requested. Roulette probability = fitness / sum of non-negative fitnesses.'],
 7: ['Logic & Knowledge Bases', 'TELL adds sentences; ASK queries entailment. In truth tables inspect only rows where KB is true; one row with KB=T and query=F disproves entailment.', 'To convert to CNF: eliminate ⇔, eliminate ⇒, push ¬ inward (De Morgan), distribute ∨ over ∧.', 'A ⇒ B   ≡   ¬A ∨ B\n¬(A ∨ B)   ≡   ¬A ∧ ¬B\n(A ∨ B) ⇒ C   ≡   (¬A ∨ C) ∧ (¬B ∨ C)', 'In Resolution by contradiction add ¬goal, resolve one complementary pair per step, and derive the empty clause □.', '(P ∨ Q), ¬P   ⟹   Q\nQ, ¬Q   ⟹   □'],
 8: ['Machine Learning & Evaluation', 'Labeled data → Supervised (classification vs regression). Unlabeled → Unsupervised (clustering). Rewards & penalties → Reinforcement.', 'Identify the positive class and check row/column axes. If Actual is rows, Precision uses positive column and Recall uses positive row.', 'Accuracy = (TP + TN) / N\nPrecision = TP / (TP + FP)\nRecall = TP / (TP + FN)\nF1 = 2TP / (2TP + FP + FN)', 'In KNN compute Euclidean distance to every row, sort ascending before rounding, take top K, and vote by majority.', 'd = √((x₁ − x₂)² + (y₁ − y₂)²)']
};
