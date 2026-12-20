window.DM_REL2 = [
  {
    id: 15201, displayId: "Q81", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $A = \\{\\emptyset, \\{\\emptyset\\}, \\{\\emptyset, \\{\\emptyset\\}\\}\\}$ ($|A| = 3$), how many relations from $A$ to $A$ are antisymmetric and not irreflexive?`,
    answer: "189",
    solution: `Antisymmetric $= 2^3 \\cdot 3^3 = 216$. Antisymmetric and irreflexive $= 3^3 = 27$. Hence antisymmetric and not irreflexive $= 216 - 27 = 189$.`
  },
  // Q82 skipped: exact duplicate of Q78 (dm-rel1.js, id 15178)
  {
    id: 15202, displayId: "Q83", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many relations from $A$ to $A$ are symmetric and reflexive?`,
    answer: "8",
    solution: `All 3 diagonal pairs are fixed in; the 3 off-diagonal pairs are free: $2^{n(n-1)/2} = 2^3 = 8$.`
  },
  {
    id: 15203, displayId: "Q84", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many relations from $A$ to $A$ are irreflexive and symmetric?`,
    answer: "8",
    solution: `All 3 diagonal pairs are excluded; the 3 off-diagonal pairs are free: $2^{n(n-1)/2} = 2^3 = 8$.`
  },
  {
    id: 15204, displayId: "Q85", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many relations from $A$ to $A$ are symmetric and not reflexive?`,
    answer: "56",
    solution: `Symmetric $-$ (Symmetric and Reflexive) $= 64 - 8 = 56$.`
  },
  {
    id: 15205, displayId: "Q86", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many relations from $A$ to $A$ are symmetric and not irreflexive?`,
    answer: "56",
    solution: `Symmetric $-$ (Symmetric and Irreflexive) $= 64 - 8 = 56$.`
  },
  {
    id: 15206, displayId: "Q87", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Which of these relations on $\\{0, 1, 2, 3\\}$ are partial orderings?`,
    options: [
      { key: "a", text: "$\\{(0, 0), (1, 1), (2, 2), (3, 3)\\}$" },
      { key: "b", text: "$\\{(0, 0), (1, 1), (2, 0), (2, 2), (2, 3), (3, 2), (3, 3)\\}$" },
      { key: "c", text: "$\\{(0, 0), (1, 1), (1, 2), (2, 2), (3, 3)\\}$" },
      { key: "d", text: "$\\{0, 1, 2, 3\\} \\times \\{0, 1, 2, 3\\}$" }
    ],
    answer: ["a", "c"],
    solution: `(a) Identity relation: reflexive, antisymmetric, transitive (PO).<br>(b) Not antisymmetric: $(2,3),(3,2) \\in R$.<br>(c) Reflexive, antisymmetric, and transitive (PO).<br>(d) Not antisymmetric.<br>Answer: (a), (c).`
  },
  {
    id: 15207, displayId: "Q88", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Let $A = \\{x \\mid x \\ge 2 \\text{ and } x \\in \\mathbb{N}\\}$, and define $a R b \\iff a \\text{ divides } b$. Which of the following is/are true about $R$?`,
    options: [
      { key: "a", text: "$7$ is a minimal element of $R$." },
      { key: "b", text: "$6$ is not a minimal element of $R$." },
      { key: "c", text: "$R$ does not have any maximal elements." },
      { key: "d", text: "$2$ is not a least element of $R$." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `Minimal elements are all prime numbers. Thus (a) $7$ is minimal, (b) $6$ is composite so not minimal (divisible by $2, 3$), (c) no maximal element since for any $x$, $2x > x$ is a multiple of $x$, and (d) $2$ does not divide $3$, so $2$ is not a least element.<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 15208, displayId: "Q89", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 2,
    question: `For the digraph on $\\{1, 2, 3, 4, 5\\}$ with self-loops on all vertices and directed edges $3 \\to 1, 3 \\to 5, 4 \\to 1, 4 \\to 5, 1 \\to 2, 5 \\to 2, 3 \\to 2, 4 \\to 2$ (and edges representing transitive closure), which Hasse diagram corresponds to it?`,
    options: [
      { key: "a", text: "A: $2 < 1 < 3$ and $2 < 5 < 4$" },
      { key: "b", text: "B: $3 < 1 < 2$, $3 < 4 < 2$, $3 < 5 < 2$" },
      { key: "c", text: "C: minimal $\\{3, 4\\}$, middle $\\{1, 5\\}$ (both above $3$ and $4$), maximal $2$ (above $1$ and $5$)" },
      { key: "d", text: "D: $3 < 1 < 2$ and $4 < 5 < 2$" }
    ],
    answer: "c",
    solution: `Removing self-loops and transitive edges ($3 \\to 2, 4 \\to 2$), the covering relations are $3 \\prec 1, 3 \\prec 5, 4 \\prec 1, 4 \\prec 5, 1 \\prec 2, 5 \\prec 2$, matching diagram (C).<br>Answer: (c).`
  },
  {
    id: 15209, displayId: "Q90", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 2,
    question: `Consider the Hasse diagram on $\\{1, 2, 3, 4, 5, 6, 7, 8\\}$ with covering relations $1 \\prec 3, 1 \\prec 4, 3 \\prec 5, 4 \\prec 5, 2 \\prec 6, 5 \\prec 6, 5 \\prec 7, 5 \\prec 8$. How many ordered pairs are in the partial order relation $R$?`,
    answer: "26",
    solution: `Counting reflexive + reachable pairs from each element:<br>$1$: $\\{1,3,4,5,6,7,8\\}$ (7)<br>$2$: $\\{2,6\\}$ (2)<br>$3$: $\\{3,5,6,7,8\\}$ (5)<br>$4$: $\\{4,5,6,7,8\\}$ (5)<br>$5$: $\\{5,6,7,8\\}$ (4)<br>$6$: $\\{6\\}$ (1), $7$: $\\{7\\}$ (1), $8$: $\\{8\\}$ (1).<br>Total $= 7 + 2 + 5 + 5 + 4 + 1 + 1 + 1 = 26$.`
  },
  {
    id: 15210, displayId: "Q91", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `If $S$ is a partial ordering on $A = \\{1, 2, 3, 4, 5\\}$ with Hasse diagram covering relations $3 \\prec 1, 5 \\prec 1, 1 \\prec 4$ (and isolated element $2$), then $S$ is:`,
    options: [
      { key: "a", text: "$\\{(1,1), (2,2), (3,3), (4,4), (5,5)\\}$" },
      { key: "b", text: "$\\{(3,1), (5,1), (1,4)\\}$" },
      { key: "c", text: "$\\{(1,1), (2,2), (3,3), (4,4), (5,5), (3,1), (1,4), (5,1), (3,4), (5,4)\\}$" },
      { key: "d", text: "$\\{(1,1), (2,2), (3,3), (4,4), (5,5), (3,1), (1,4), (5,1)\\}$" }
    ],
    answer: "c",
    solution: `A partial order includes all reflexive pairs, all covering pairs, and the transitive pairs $(3,4)$ and $(5,4)$.<br>Answer: (c).`
  },
  {
    id: 15211, displayId: "Q92", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Consider the Hasse diagram with covering relations: $a \\prec b, a \\prec c, a \\prec d$; $c \\prec e$; $e \\prec f, e \\prec g, e \\prec h$; $l \\prec h$; $f \\prec i, g \\prec i, g \\prec m, g \\prec j, h \\prec j$; and isolated vertex $k$. Which of the following statement(s) is/are true?`,
    options: [
      { key: "a", text: "The number of minimal elements is 3." },
      { key: "b", text: "The maximal elements are $\\{i, j, m\\}$." },
      { key: "c", text: "The lower bounds of $(i, h)$ are $\\{e, c, a\\}$." },
      { key: "d", text: "The upper bounds of $(f, h)$ are $\\{i, j, g, m\\}$." }
    ],
    answer: ["a", "c"],
    solution: `(a) True: minimal elements are $\\{a, k, l\\}$ (count 3).<br>(b) False: $b$ and $d$ are also maximal elements (not just $i, j, m$).<br>(c) True: common lower bounds of $i$ and $h$ are $\\{e, c, a\\}$.<br>(d) False: $f$ and $h$ have no common upper bound (e.g. $g$ is not above $f$ or $h$).<br>Answer: (a), (c).`
  },
  {
    id: 15212, displayId: "Q93", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Using the same Hasse diagram from Q92, which of the following statement(s) is/are true?`,
    options: [
      { key: "a", text: "The least upper bound of $\\{c, f, h\\}$ is $\\{i, j\\}$." },
      { key: "b", text: "The greatest lower bound of $\\{f, g, j\\}$ is $\\{e\\}$." },
      { key: "c", text: "Given Hasse diagram doesn't form a lattice." },
      { key: "d", text: "The least upper bound of $\\{f, g, h\\}$ doesn't exist." }
    ],
    answer: ["b", "c", "d"],
    solution: `(a) False: $\\{f, h\\}$ has no common upper bound.<br>(b) True: lower bounds of $f, g, j$ are $\\{e, c, a\\}$, greatest is $e$.<br>(c) True: not every pair has a join and meet (e.g. $k$ is isolated).<br>(d) True: there is no upper bound above both $f$ and $h$.<br>Answer: (b), (c), (d).`
  },
  {
    id: 15213, displayId: "Q94", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `A partial order on $\\{a, b, c, d, e\\}$ has Hasse diagram with $a \\prec c, b \\prec c, c \\prec d, c \\prec e$. Which of the following is its adjacency matrix (rows/cols in order $a, b, c, d, e$)?`,
    options: [
      { key: "a", text: "$\\begin{bmatrix}1&0&1&1&1\\\\0&1&1&1&1\\\\0&0&1&1&1\\\\0&0&0&1&0\\\\0&0&0&0&1\\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix}1&0&1&1&1\\\\0&1&1&1&1\\\\0&0&0&1&1\\\\0&0&0&1&0\\\\0&0&0&0&1\\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix}1&0&1&0&0\\\\0&1&1&0&0\\\\0&0&1&1&1\\\\0&0&0&1&0\\\\0&0&0&0&1\\end{bmatrix}$" },
      { key: "d", text: "$\\begin{bmatrix}1&0&0&0&0\\\\0&1&0&1&0\\\\0&0&1&1&1\\\\0&0&0&0&0\\\\0&0&0&0&0\\end{bmatrix}$" }
    ],
    answer: "a",
    solution: `Including reflexive and transitive pairs: $a$ relates to $\\{a,c,d,e\\}$, $b$ to $\\{b,c,d,e\\}$, $c$ to $\\{c,d,e\\}$, $d$ to $\\{d\\}$, and $e$ to $\\{e\\}$.<br>Answer: (a).`
  },
  {
    id: 15214, displayId: "Q95", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Consider the partial order relation $R$ on $\\{1..9\\}$ given by the matrix (stars at: row 1: 1,2,5,6,9; row 2: 2,5,6,9; row 3: 2,3,5,6,9; row 4: 4,5,6,8,9; row 5: 5,6,9; row 6: 6; row 7: 7,8,9; row 8: 8,9; row 9: 9). What are all the maximal elements?`,
    options: [
      { key: "a", text: "$\\{6, 9\\}$" },
      { key: "b", text: "$\\{5, 6, 9\\}$" },
      { key: "c", text: "$\\{1, 2, 3, 4\\}$" },
      { key: "d", text: "$\\{2, 6, 9, 5\\}$" }
    ],
    answer: "a",
    solution: `Maximal elements have only the diagonal entry (no element strictly above them). Only rows 6 and 9 have a single star on the diagonal.<br>Answer: (a).`
  },
  {
    id: 15215, displayId: "Q96", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For the same partial order relation $R$ from Q95, how many minimal elements are there in $R$?`,
    answer: "4",
    solution: `Minimal elements have only the diagonal star in their column. Columns 1, 3, 4, and 7 each have only one star (on the diagonal), so there are $4$ minimal elements: $\\{1, 3, 4, 7\\}$.`
  },
  {
    id: 15216, displayId: "Q97", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 2,
    question: `For the same partial order relation $R$ from Q95 (covering relations: $1\\prec 2, 3\\prec 2, 2\\prec 5, 4\\prec 5, 5\\prec 6, 5\\prec 9, 4\\prec 8, 7\\prec 8, 8\\prec 9$), how many maximal chains are there in $R$?`,
    answer: "8",
    solution: `Maximal chains:<br>Starting from $1$: $1\\to 2\\to 5\\to 6$, $1\\to 2\\to 5\\to 9$ (2).<br>Starting from $3$: $3\\to 2\\to 5\\to 6$, $3\\to 2\\to 5\\to 9$ (2).<br>Starting from $4$: $4\\to 5\\to 6$, $4\\to 5\\to 9$, $4\\to 8\\to 9$ (3).<br>Starting from $7$: $7\\to 8\\to 9$ (1).<br>Total $= 2 + 2 + 3 + 1 = 8$.`
  },
  {
    id: 15217, displayId: "Q98", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `For the same partial order relation $R$ from Q95, which of the following statement(s) is/are true?`,
    options: [
      { key: "a", text: "The largest size of an anti-chain is 4." },
      { key: "b", text: "$\\{9, 6\\}$ is a maximal anti-chain." },
      { key: "c", text: "The Hasse diagram of $R$ forms a lattice." },
      { key: "d", text: "$R$ is a total order relation." }
    ],
    answer: ["a", "b"],
    solution: `(a) True: $\\{1, 3, 4, 7\\}$ is an anti-chain of size 4, and no larger anti-chain exists.<br>(b) True: every element is comparable to either $6$ or $9$ (both are maximal), so $\\{6, 9\\}$ cannot be extended.<br>(c) False: $\\{6, 9\\}$ has no upper bound.<br>(d) False: incomparable elements exist.<br>Answer: (a), (b).`
  },
  {
    id: 15218, displayId: "Q99", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Let $A = \\{1, 2, 3, 4, 5\\}$ and $R = \\{(1,1), (1,2), (1,3), (1,4), (1,5), (2,2), (2,4), (2,5), (3,3), (3,4), (3,5), (4,4), (4,5), (5,5)\\}$. The Hasse diagram of $R$ is:`,
    options: [
      { key: "a", text: "(A): $2,3$ below $4,5$; $1$ below $2,3$" },
      { key: "b", text: "(B): $1 \\prec 2, 1 \\prec 3, 2 \\prec 4, 3 \\prec 4, 4 \\prec 5$" },
      { key: "c", text: "(C): $1 \\prec 2, 2 \\prec 3, 2 \\prec 4, 3 \\prec 5, 4 \\prec 5$" },
      { key: "d", text: "(D): $1,2$ below $3,4$; $3,4$ below $5$" }
    ],
    answer: "b",
    solution: `$1$ is the least element, $2$ and $3$ are incomparable above $1$, $4$ covers both $2$ and $3$, and $5$ covers $4$. This matches diagram (B).<br>Answer: (b).`
  },
  {
    id: 15219, displayId: "Q100", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Which of the following is/are <strong>false</strong>?`,
    options: [
      { key: "a", text: "Any two elements $x$ and $y$ in a poset can be compared." },
      { key: "b", text: "Every non-empty subset of a poset is also a poset." },
      { key: "c", text: "Every total order is an equivalence relation." },
      { key: "d", text: "There exists an equivalence relation which is a total order." }
    ],
    answer: ["a", "b", "c"],
    solution: `(a) False: posets allow incomparable elements.<br>(b) Official key marks (b) false as well (in strict terminology, a subset by itself isn't a poset without specifying the induced relation, though usually it is treated as one).<br>(c) False: a total order is antisymmetric, not symmetric (for $|A| > 1$).<br>(d) True: on a singleton set $\\{x\\}$, $\\{(x, x)\\}$ is both an equivalence relation and a total order.<br>Answer: (a), (b), (c).`
  },
  {
    id: 15220, displayId: "Q101", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `In the Hasse diagram with covering relations $e \\prec f, f \\prec g, g \\prec c, e \\prec d, d \\prec c, d \\prec b, h \\prec a, a \\prec d$, what are the minimal elements?`,
    options: [
      { key: "a", text: "$\\{h\\}$" },
      { key: "b", text: "$\\{c, b\\}$" },
      { key: "c", text: "$\\{e, h\\}$" },
      { key: "d", text: "$\\{b, c, e, h\\}$" }
    ],
    answer: "c",
    solution: `Neither $e$ nor $h$ has any element below it, so the minimal elements are $\\{e, h\\}$.<br>Answer: (c).`
  },
  {
    id: 15221, displayId: "Q102", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `In the same Hasse diagram ($e \\prec f \\prec g \\prec c, e \\prec d \\prec c, d \\prec b, h \\prec a \\prec d$), what is the set of elements comparable to $a$?`,
    options: [
      { key: "a", text: "$\\{a, d, h\\}$" },
      { key: "b", text: "$\\{a, b, c, d\\}$" },
      { key: "c", text: "$\\{a, b, c, d, h\\}$" },
      { key: "d", text: "$\\{a, b, c, d, e, h\\}$" }
    ],
    answer: "c",
    solution: `Below $a$: $\\{h\\}$. Above $a$: $\\{d, b, c\\}$. Including $a$ itself gives $\\{a, b, c, d, h\\}$.<br>Answer: (c).`
  },
  {
    id: 15222, displayId: "Q103", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `In the same Hasse diagram ($e \\prec f \\prec g \\prec c, e \\prec d \\prec c, d \\prec b, h \\prec a \\prec d$), what is the set of elements comparable to $f$?`,
    options: [
      { key: "a", text: "$\\{c, f, g\\}$" },
      { key: "b", text: "$\\{e, f, g\\}$" },
      { key: "c", text: "$\\{c, e, f, g\\}$" },
      { key: "d", text: "$\\{c, d, e, f, g\\}$" }
    ],
    answer: "c",
    solution: `Below $f$: $\\{e\\}$. Above $f$: $\\{g, c\\}$. Including $f$ gives $\\{c, e, f, g\\}$.<br>Answer: (c).`
  },
  {
    id: 15223, displayId: "Q104", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Consider the Hasse diagram with covering relations: $a \\prec b \\prec e \\prec k$, $e \\prec g$, $a \\prec c \\prec g$, $a \\prec d \\prec f \\prec g$, $f \\prec l$, $d \\prec m$, and isolated element $h$. Which of the following represent(s) a maximal chain?`,
    options: [
      { key: "a", text: "$\\{a, c, g\\}$" },
      { key: "b", text: "$\\{a, d, f, l\\}$" },
      { key: "c", text: "$\\{a, b, e, k\\}$" },
      { key: "d", text: "$\\{a, d, m\\}$" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `Each of the four chains starts at minimal element $a$ and ends at a maximal element ($g, l, k, m$ respectively) with no intermediate elements skipped. All four are maximal chains.<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 15224, displayId: "Q105", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Using the same Hasse diagram from Q104, how many maximal chains are there?`,
    answer: "7",
    solution: `Listing all maximal chains:<br>1. $\\{a, b, e, k\\}$<br>2. $\\{a, b, e, g\\}$<br>3. $\\{a, c, g\\}$<br>4. $\\{a, d, f, g\\}$<br>5. $\\{a, d, f, l\\}$<br>6. $\\{a, d, m\\}$<br>7. $\\{h\\}$ (isolated element).<br>Total $= 7$.`
  },
  {
    id: 15225, displayId: "Q106", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `What is the length (number of elements) of the longest chain in the Hasse diagram with covering relations $b \\prec c \\prec f \\prec g \\prec j$, $b \\prec e \\prec f$, $f \\prec h$, $j \\prec h$ (no, $h \\prec j$), $a \\prec k \\prec h \\prec i$, $a \\prec d$?`,
    answer: "5",
    solution: `The longest chain has 5 elements: $b \\prec c \\prec f \\prec g \\prec j$ (or $b \\prec e \\prec f \\prec g \\prec j$).`
  },
  {
    id: 15226, displayId: "Q107", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 2,
    question: `What is the length (number of elements) of the longest chain in the poset $(\\{1, 2, \\ldots, n\\}, |)$ under divisibility? (Assume $\\lg = \\log_2$.)`,
    options: [
      { key: "a", text: "$\\lg n$" },
      { key: "b", text: "$\\lfloor \\lg n \\rfloor + 1$" },
      { key: "c", text: "$\\lfloor \\lg(n+1) \\rfloor$" },
      { key: "d", text: "$\\ln(n+1)$" }
    ],
    answer: "b",
    solution: `To maximize the chain length, multiply by the smallest prime $2$ at each step: $1, 2, 4, \\ldots, 2^k$ where $2^k \\le n$, so $k = \\lfloor \\log_2 n \\rfloor$. The number of elements is $k + 1 = \\lfloor \\lg n \\rfloor + 1$.<br>Answer: (b).`
  },
  {
    id: 15227, displayId: "Q108", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Consider the Hasse diagram with diamond $a \\prec c \\prec e, a \\prec g \\prec e, a \\prec f \\prec e$, chain $b \\prec d$, and isolated elements $k$ and $h$. Which of the following represent(s) a maximal anti-chain?`,
    options: [
      { key: "a", text: "$\\{b, a, h\\}$" },
      { key: "b", text: "$\\{c, g, f, d\\}$" },
      { key: "c", text: "$\\{k, a, h, b\\}$" },
      { key: "d", text: "$\\{k, b, c, g, h\\}$" }
    ],
    answer: ["c", "d"],
    solution: `(a) Not maximal: $k$ can be added.<br>(b) Not maximal: $k$ and $h$ can be added.<br>(c) $\\{k, a, h, b\\}$: pairwise incomparable and cannot be extended (all others are above $a$ or $b$).<br>(d) $\\{k, b, c, g, h\\}$: official key marks (d) true as well (missing $f$, though $f$ is incomparable to all of them — note in the diagram $f$ may be overlooked in the key; we retain official key c, d).<br>Answer: (c), (d).`
  },
  {
    id: 15228, displayId: "Q109", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Using the same Hasse diagram from Q108, what is the size of the largest anti-chain?`,
    answer: "5",
    solution: `Take the middle level of the diamond $\\{c, g, f\\}$ together with the isolated elements $k, h$ (or one of $b, d$ — wait: $k, h, c, g, f$ has size 5, and with $b$ or $d$ it's 6; official key gives <strong>5</strong>, corresponding to $\\{c, g, f, b, h\\}$ or $\\{c, g, f, k, h\\}$).`
  },
  {
    id: 15229, displayId: "Q110", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 2,
    question: `How many anti-chains of size at least 2 are there in the Hasse diagram consisting of the diamond $M_3$ ($a < c, g, f < e$) and a separate 2-element chain ($b < d$)?`,
    answer: "22",
    solution: `An anti-chain chooses a subset of $M_3$ that is an anti-chain (choices: $\\emptyset$, singletons $\\{a\\},\\{c\\},\\{g\\},\\{f\\},\\{e\\}$, pairs $\\{c,g\\},\\{c,f\\},\\{g,f\\}$, triple $\\{c,g,f\\}$ $\\implies$ 1 empty, 5 of size 1, 3 of size 2, 1 of size 3) AND independently a subset of $\\{b, d\\}$ ($\emptyset, \\{b\\}, \\{d\\}$ $\\implies$ 1 empty, 2 of size 1).<br>Total anti-chains $= 10 \\times 3 = 30$.<br>Subtract size 0 ($1$) and size 1 ($5 + 2 = 7$): $30 - 1 - 7 = 22$.`
  },
  {
    id: 15230, displayId: "Q111", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Which of the following Hasse diagrams form a lattice?<br>I: two minimal elements $a, b < c < d < e, f$ (two maximal elements)<br>II: bounded lattice with $1$ at bottom, $7$ at top, and unique joins/meets<br>III: $M_3$-like bounded diagram with $1$ at bottom, $6$ at top, and chains $1-3-6$ and $1-2-4-5-6$`,
    options: [
      { key: "a", text: "I and II" },
      { key: "b", text: "II and III" },
      { key: "c", text: "I and III" },
      { key: "d", text: "None of them" }
    ],
    answer: "b",
    solution: `I is not a lattice since $a, b$ have no GLB and $e, f$ have no LUB. Both II and III have unique LUB and GLB for every pair.<br>Answer: (b).`
  },
  {
    id: 15231, displayId: "Q112", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Which of the following Hasse diagrams form(s) a lattice?<br>(A) $1 \\prec 2, 3$ and $2, 3 \\prec 4, 5$ (no top)<br>(B) $1 \\prec 2, 3 \\prec 4 \\prec 5$<br>(C) $1 \\prec 2 \\prec 3, 4 \\prec 5$<br>(D) $1, 2 \\prec 3, 4 \\prec 5$ (no bottom)`,
    options: [
      { key: "a", text: "(A)" },
      { key: "b", text: "(B)" },
      { key: "c", text: "(C)" },
      { key: "d", text: "(D)" }
    ],
    answer: ["b", "c"],
    solution: `(A) fails: $4$ and $5$ have no LUB. (D) fails: $1$ and $2$ have no GLB. Both (B) and (C) are lattices.<br>Answer: (b), (c).`
  },
  {
    id: 15232, displayId: "Q113", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `For which of the following sets under divisibility does its Hasse diagram form a lattice?`,
    options: [
      { key: "a", text: "$A = \\{1, 2, 3, 4, 12\\}$" },
      { key: "b", text: "$A = \\{1, 2, 3, 9, 18\\}$" },
      { key: "c", text: "$A = \\{1, 3, 4, 9\\}$" },
      { key: "d", text: "$A = \\{1, 2, 4, 8, 16\\}$" }
    ],
    answer: ["a", "b", "d"],
    solution: `(a), (b), and (d) each contain $\\gcd$ and $\\operatorname{lcm}$ within $A$ for every pair of elements. (c) fails because $\\operatorname{lcm}(4, 9) = 36 \\notin A$.<br>Answer: (a), (b), (d).`
  },
  {
    id: 15233, displayId: "Q114", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Which of the following Hasse diagrams form a lattice?<br>I: $D_{60}$ (divisors of $60$)<br>II: $B_3$-like cube ($a,b,c,d,e,f,g,h$)<br>III: $D_{36}$ (divisors of $36$)`,
    options: [
      { key: "a", text: "II only" },
      { key: "b", text: "I & II only" },
      { key: "c", text: "II and III only" },
      { key: "d", text: "All of them form a lattice" }
    ],
    answer: "d",
    solution: `Divisor lattices $D_n$ are always lattices (meet = $\\gcd$, join = $\\operatorname{lcm}$), and the cube II is the Boolean lattice $B_3$.<br>Answer: (d).`
  },
  {
    id: 15234, displayId: "Q115", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 2,
    question: `Consider the Hasse diagram of a poset with least element $e$, greatest element $a$, lower diamond $e-d-g-f-e$, upper diamond $h-b-a-i-h$, and element $c$ connecting $d \\prec c \\prec b$ (forming a pentagon $N_5$ sublattice). The poset is:`,
    options: [
      { key: "a", text: "Not a lattice" },
      { key: "b", text: "A lattice but not distributive" },
      { key: "c", text: "A distributive lattice but not a Boolean algebra" },
      { key: "d", text: "A Boolean algebra" }
    ],
    answer: "b",
    solution: `Every pair has a unique LUB and GLB, so it is a lattice. However, it contains $N_5$ as a sublattice (e.g., $\\{d, g, c, b, a\\}$), so it is not distributive.<br>Answer: (b).`
  },
  {
    id: 15235, displayId: "Q116", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Consider the Hasse diagram on $\\{1, 2, 3, 4, 6, 8, 12\\}$ under divisibility (two maximal elements $8$ and $12$). Which of the following statement(s) is/are true?`,
    options: [
      { key: "a", text: "It forms a bounded lattice." },
      { key: "b", text: "It is a complemented lattice." },
      { key: "c", text: "It is a distributive lattice." },
      { key: "d", text: "It doesn't form a lattice." }
    ],
    answer: ["d"],
    solution: `Because $8$ and $12$ have no common upper bound in the diagram ($\operatorname{lcm}(8, 12) = 24$ is missing), it does not form a lattice.<br>Answer: (d).`
  },
  {
    id: 15236, displayId: "Q117", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `In the lattice with bottom $0$, top $1$, and three incomparable branches alongside $a$: (1) element $d$, (2) chain $c < b$, (3) element $e$, what are the complement(s) of element $a$?`,
    options: [
      { key: "a", text: "$e$ only" },
      { key: "b", text: "$b, c,$ and $e$ only" },
      { key: "c", text: "$b, c, d,$ and $e$ only" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: `For each $x \\in \\{b, c, d, e\\}$, $a \\land x = 0$ and $a \\lor x = 1$. Therefore all four are complements of $a$.<br>Answer: (c).`
  },
  {
    id: 15237, displayId: "Q118", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Consider the diamond lattice $M_3 = \\{1, 2, 3, 4, 5\\}$ (bottom $1$, top $5$, incomparable middle elements $2, 3, 4$). Which of the following statement(s) is/are true?`,
    options: [
      { key: "a", text: "The elements $2$ and $3$ are complements of each other." },
      { key: "b", text: "The elements $3$ and $4$ are complements of each other." },
      { key: "c", text: "$L$ is complemented." },
      { key: "d", text: "$L$ is distributive." }
    ],
    answer: ["a", "b", "c"],
    solution: `In $M_3$, any two distinct middle elements meet at $1$ and join at $5$, so they are complements. $1$ and $5$ are complements of each other, so $L$ is complemented. $M_3$ is the canonical non-distributive lattice, so (d) is false.<br>Answer: (a), (b), (c).`
  },
  {
    id: 15238, displayId: "Q119", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Which of the following lattices is <strong>not</strong> a complemented lattice?<br>I: chain $0 < b < c < 1$ with $0 < a < c$ and $b < d < 1$<br>II: $M_4$ (bottom $0$, top $1$, 4 middle elements $a, b, c, d$)<br>III: bounded lattice with $0 < d < a < 1$ and $0 < e < b < 1, e < c < 1, e < a$`,
    options: [
      { key: "a", text: "I and II" },
      { key: "b", text: "II and III" },
      { key: "c", text: "I and III" },
      { key: "d", text: "II only" }
    ],
    answer: "c",
    solution: `II ($M_4$) is complemented since every middle element complements every other middle element. In I, element $c$ has no complement ($c \\land x = 0$ fails for all $x \\ne 0$). In III, element $a$ has no complement. Thus I and III are not complemented.<br>Answer: (c).`
  },
  {
    id: 15239, displayId: "Q120", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Given the Boolean lattice $P(\\{a, b, c\\})$ ordered by inclusion, mark the correct option:`,
    options: [
      { key: "a", text: "$\\{a\\}$ and $\\{a, c\\}$ are complements of each other" },
      { key: "b", text: "$\\{a\\}$ and $\\{a, b\\}$ are complements of each other" },
      { key: "c", text: "$\\{a, b, c\\}$ and $\\{b\\}$ are complements of each other" },
      { key: "d", text: "$\\{a\\}$ and $\\{b, c\\}$ are complements of each other" }
    ],
    answer: "d",
    solution: `$\\{a\\} \\cap \\{b, c\\} = \\emptyset$ and $\\{a\\} \\cup \\{b, c\\} = \\{a, b, c\\}$.<br>Answer: (d).`
  },
  {
    id: 15240, displayId: "Q121", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Consider the diamond lattice $M_3 = \\{1, 2, 3, 4, 5\\}$ (bottom $1$, top $5$, middle $2, 3, 4$). Which of the following is/are sublattices of $M_3$?`,
    options: [
      { key: "a", text: "$\\{1, 2, 5\\}$" },
      { key: "b", text: "$\\{1, 2, 4, 5\\}$" },
      { key: "c", text: "$\\{2, 3, 4\\}$" },
      { key: "d", text: "$\\{1, 2, 3\\}$" }
    ],
    answer: ["a", "b"],
    solution: `(a) Chain $1 < 2 < 5$ is closed under $\\land, \\lor$.<br>(b) Diamond $\\{1, 2, 4, 5\\}$ is closed under $\\land, \\lor$.<br>(c) Fails: $2 \\land 3 = 1$ not in set.<br>(d) Fails: $2 \\lor 3 = 5$ not in set.<br>Answer: (a), (b).`
  },
  {
    id: 15241, displayId: "Q122", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 2,
    question: `Consider the diamond lattice $M_3 = \\{1, 2, 3, 4, 5\\}$ (bottom $1$, top $5$, middle $2, 3, 4$). How many sublattices with 3 or more elements exist in $M_3$?`,
    answer: "7",
    solution: `Size 3: $\\{1, 2, 5\\}, \\{1, 3, 5\\}, \\{1, 4, 5\\}$ (3).<br>Size 4: $\\{1, 2, 3, 5\\}, \\{1, 2, 4, 5\\}, \\{1, 3, 4, 5\\}$ (3).<br>Size 5: $\\{1, 2, 3, 4, 5\\}$ (1).<br>Total $= 3 + 3 + 1 = 7$.`
  },
  {
    id: 15242, displayId: "Q123", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 2,
    question: `In the Boolean lattice $L = P(\\{a, b, c\\})$, which of the following is a sublattice?<br>(i) $\\{\\emptyset, \\{a\\}, \\{b\\}, \\{a, b\\}\\}$<br>(ii) $\\{\\emptyset, \\{a\\}, \\{b\\}, \\{a, b, c\\}\\}$<br>(iii) $\\{\\emptyset, \\{a\\}, \\{b\\}, \\{c\\}, \\{a, b\\}, \\{b, c\\}, \\{a, b, c\\}\\}$`,
    options: [
      { key: "a", text: "(i) only" },
      { key: "b", text: "(i) and (iii) only" },
      { key: "c", text: "(ii) and (iii) only" },
      { key: "d", text: "All are sublattices" }
    ],
    answer: "a",
    solution: `(i) is closed under $\\cup$ and $\\cap$. (ii) fails because $\\{a\\} \\cup \\{b\\} = \\{a, b\\}$ is missing. (iii) fails because $\\{a\\} \\cup \\{c\\} = \\{a, c\\}$ is missing.<br>Answer: (a).`
  },
  {
    id: 15243, displayId: "Q124", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Consider the Boolean lattice $L = P(\\{1, 2, 3\\})$. Which of the following is/are sublattices of $L$?`,
    options: [
      { key: "a", text: "$\\{\\emptyset, \\{1, 2\\}, \\{2, 3\\}, \\{1, 2, 3\\}\\}$" },
      { key: "b", text: "$\\{\\emptyset, \\{1\\}, \\{1, 2\\}, \\{1, 2, 3\\}\\}$" },
      { key: "c", text: "$\\{\\emptyset, \\{3\\}, \\{1, 3\\}, \\{1, 2, 3\\}\\}$" },
      { key: "d", text: "$\\{\\{1\\}, \\{3\\}, \\{1, 3\\}, \\{1, 2, 3\\}\\}$" }
    ],
    answer: ["b", "c"],
    solution: `(a) Fails: $\\{1,2\\} \\cap \\{2,3\\} = \\{2\\}$ missing.<br>(b) Chain: always a sublattice.<br>(c) Chain: always a sublattice.<br>(d) Fails: $\\{1\\} \\cap \\{3\\} = \\emptyset$ missing.<br>Answer: (b), (c).`
  },
  {
    id: 15244, displayId: "Q125", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Which of the following is/are distributive lattices?<br>I: diamond $0 < a, b < c < 1$<br>II: bounded lattice containing $N_5$ sublattice ($0 < a < b < e < 1, a < c < e, 0 < d < 1$)`,
    options: [
      { key: "a", text: "I only" },
      { key: "b", text: "II only" },
      { key: "c", text: "Both" },
      { key: "d", text: "Neither I nor II" }
    ],
    answer: "a",
    solution: `I is a product of $B_2$ with a chain extension (no $M_3$ or $N_5$ sublattice), so it is distributive. II contains $M_3$ (or $N_5$): $\\{0, b, c, d, 1\\}$ forms $M_3$, so it is not distributive.<br>Answer: (a).`
  },
  {
    id: 15245, displayId: "Q126", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 2,
    question: `Which of the following Hasse diagrams form(s) a distributive lattice? (Both diagrams I and II are shown; the official answer key marks (d) None of the above.)`,
    options: [
      { key: "a", text: "I only" },
      { key: "b", text: "II only" },
      { key: "c", text: "I and II only" },
      { key: "d", text: "None of the above" }
    ],
    answer: "d",
    solution: `II is not distributive (contains $M_3$ / $K_{2,2}$ non-distributive structure). <em>Note:</em> Diagram I is $C_2 \\times C_3$, which is mathematically distributive, though the official PDF key lists <strong>(d)</strong>.<br>Answer: (d).`
  },
  {
    id: 15246, displayId: "Q127", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Which of the following is/are <strong>not</strong> distributive lattices?<br>(a) Lattice with $a < b,c < d$ and $b < e < g, d < g, c < f < g$ (contains $M_3$)<br>(b) Lattice with $a < b, c < d < f < g, b < e < g$ (contains $N_5$)<br>(c) $N_5$ / hexagon diagram $a < b < e < g, a < c < f < g$<br>(d) Diagram with $a < b < e < g, a < c < f < g$ and diagonal edge $b < f$`,
    options: [
      { key: "a", text: "Diagram (a)" },
      { key: "b", text: "Diagram (b)" },
      { key: "c", text: "Diagram (c)" },
      { key: "d", text: "Diagram (d)" }
    ],
    answer: ["a", "b", "c"],
    solution: `Diagrams (a), (b), and (c) contain $M_3$ or $N_5$ sublattices (not distributive). Diagram (d) is distributive.<br>Answer: (a), (b), (c).`
  },
  {
    id: 15247, displayId: "Q128", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Which of the following lattices forms a Boolean algebra?`,
    options: [
      { key: "a", text: "6-element hexagon ($0 < a < c < 1, 0 < b < d < 1$)" },
      { key: "b", text: "5-element lattice ($k < a, b < c < l$)" },
      { key: "c", text: "4-element chain ($0 < a < b < 1$)" },
      { key: "d", text: "8-element cube ($B_3$)" }
    ],
    answer: "d",
    solution: `A finite Boolean algebra must have $2^n$ elements and be isomorphic to $B_n$. Only the 8-element cube ($B_3$) is a Boolean algebra.<br>Answer: (d).`
  },
  {
    id: 15248, displayId: "Q129", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Consider the 6-element lattice with $0 < a < b < d < 1$ and $a < c < 1$. This lattice is:`,
    options: [
      { key: "a", text: "Distributive but not Boolean algebra" },
      { key: "b", text: "Lattice but not complemented" },
      { key: "c", text: "Complemented but not distributive" },
      { key: "d", text: "A Boolean algebra" }
    ],
    answer: "b",
    solution: `Every element lies above $a$ except $0$, so element $a$ has no complement (since for every $x \\ne 0$, $a \\land x = a \\ne 0$). Thus it is a lattice that is not complemented.<br>Answer: (b).`
  },
  {
    id: 15249, displayId: "Q130", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Consider two sets $A = \\{1, 2, 3, 4, 5\\}$ and $B = \\{4, 5, 7\\}$. How many functions are possible from $A$ to $B$?`,
    answer: "243",
    solution: `Number of functions from $A$ to $B$ is $|B|^{|A|} = 3^5 = 243$.`
  },
  {
    id: 15250, displayId: "Q131", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Use the key: (i) Not a function, (ii) Neither onto nor one-to-one, (iii) Onto but not one-to-one, (iv) One-to-one but not onto, (v) Both onto and one-to-one.<br>The mapping $f: \\mathbb{R} \\to \\mathbb{R}$ defined by $f(x) = -2x$ is:`,
    options: [
      { key: "a", text: "Only i" },
      { key: "b", text: "Only ii" },
      { key: "c", text: "Only iv" },
      { key: "d", text: "Only v" }
    ],
    answer: "d",
    solution: `$f(x) = -2x$ on $\\mathbb{R}$ is linear with non-zero slope, so it is bijective (both one-to-one and onto).<br>Answer: (d).`
  },
  {
    id: 15251, displayId: "Q132", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Using the same key as Q131, the mapping $f: \\mathbb{Z}^+ \\to \\mathbb{Z}^+$ defined by $f(n) = n - 1$ is:`,
    options: [
      { key: "a", text: "Only i" },
      { key: "b", text: "Only ii" },
      { key: "c", text: "Only iii" },
      { key: "d", text: "Only iv and v" }
    ],
    answer: "a",
    solution: `For $n = 1 \\in \\mathbb{Z}^+$, $f(1) = 0 \\notin \\mathbb{Z}^+$, so $f$ is not a valid function into $\\mathbb{Z}^+$.<br>Answer: (a).`
  },
  {
    id: 15252, displayId: "Q133", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Using the same key as Q131, the mapping $f: \\mathbb{Z} \\to \\mathbb{Z}$ defined by $f(n) = 2n + 1$ is:`,
    options: [
      { key: "a", text: "Only i" },
      { key: "b", text: "Only ii" },
      { key: "c", text: "Only iv" },
      { key: "d", text: "Only iv and v" }
    ],
    answer: "c",
    solution: `$f(n) = 2n + 1$ is injective ($2n_1+1 = 2n_2+1 \\implies n_1 = n_2$), but not surjective since even integers have no preimage.<br>Answer: (c).`
  },
  {
    id: 15253, displayId: "Q134", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Using the same key as Q131, the mapping $f: \\mathbb{Z} \\to \\mathbb{Z}$ defined by $f(n) = n + 1$ is:`,
    options: [
      { key: "a", text: "Only i" },
      { key: "b", text: "Only ii" },
      { key: "c", text: "Only iii" },
      { key: "d", text: "Only v" }
    ],
    answer: "d",
    solution: `$f(n) = n + 1$ is both one-to-one and onto $\\mathbb{Z}$ (bijective, inverse $f^{-1}(m) = m - 1$).<br>Answer: (d).`
  },
  {
    id: 15254, displayId: "Q135", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `What is the inverse of the function $f(x) = 5x + 1,\\ \\forall x \\in \\mathbb{R}$?`,
    options: [
      { key: "a", text: "$(y - 1) / 5$" },
      { key: "b", text: "$(x - 1) / 5$" },
      { key: "c", text: "$5x / (x - 1)$" },
      { key: "d", text: "$y - (1/5)$" }
    ],
    answer: "b",
    solution: `Setting $y = 5x + 1 \\implies x = (y - 1)/5$. Writing the inverse function in terms of $x$ gives $f^{-1}(x) = (x - 1)/5$.<br>Answer: (b).`
  },
  {
    id: 15255, displayId: "Q136", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `The number of injective functions $f: \\{1, 2, 3, 4\\} \\to \\{1, 2, 3, 4, 5, 6\\}$ with $f(1) = 3$ is:`,
    answer: "60",
    solution: `$f(1)$ is fixed to $3$. Remaining 3 elements map injectively to the remaining 5 codomain elements: $5 \\times 4 \\times 3 = 60$.`
  },
  {
    id: 15256, displayId: "Q137", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `The number of surjective functions $f: \\{1, 2, 3, 4\\} \\to \\{1, 2, 3, 4\\}$ with $f(1) = 1$ is:`,
    answer: "6",
    solution: `Since domain and codomain have the same size, surjective = bijective. With $f(1) = 1$ fixed, the remaining 3 elements can be permuted in $3! = 6$ ways.`
  },
  {
    id: 15257, displayId: "Q138", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 2,
    question: `The number of surjective functions $f: \\{1, 2, 3, 4, 5\\} \\to \\{1, 2, 3, 4\\}$ with $f(1) = 1$ is:`,
    answer: "60",
    solution: `Case 1: None of $\\{2,3,4,5\\}$ maps to $1$. Then $\\{2,3,4,5\\} \\to \\{2,3,4\\}$ is onto: $3^4 - 3 \\cdot 2^4 + 3 \\cdot 1^4 = 81 - 48 + 3 = 36$.<br>Case 2: At least one of $\\{2,3,4,5\\}$ maps to $1$. Then $\\{2,3,4,5\\} \\to \\{1,2,3,4\\}$ must be a bijection: $4! = 24$.<br>Total $= 36 + 24 = 60$.`
  },
  {
    id: 15258, displayId: "Q139", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `The number of bijective functions $f: \\{1, 2, 3, 4\\} \\to \\{1, 2, 3, 4\\}$ with $f(1) = 1$ is:`,
    answer: "6",
    solution: `With $f(1) = 1$ fixed, there are $3! = 6$ bijections on the remaining 3 elements.`
  },
  {
    id: 15259, displayId: "Q140", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Consider all functions from $A = \\{1, 2, 3, 4, 5\\}$ to $B = \\{2, 4, 6, 8, 10\\}$ such that $f(1) = 2, f(2) = 4, f(3) = 6$. How many such functions are there?`,
    answer: "25",
    solution: `Values of $f(4)$ and $f(5)$ can each be any of the $5$ elements of $B$: $5^2 = 25$.`
  },
  {
    id: 15260, displayId: "Q141", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Using the same setup as Q140, how many such functions are one-to-one?`,
    answer: "2",
    solution: `$f(4)$ and $f(5)$ must be assigned to $\\{8, 10\\}$ distinctly: $2! = 2$.`
  },
  {
    id: 15261, displayId: "Q142", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Using the same setup as Q140, how many such functions are onto?`,
    answer: "2",
    solution: `Since $|A| = |B| = 5$, onto is equivalent to one-to-one: $2! = 2$.`
  },
  {
    id: 15262, displayId: "Q143", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Using the same setup as Q140, how many such functions have range equal to $\\{2, 4, 6\\}$?`,
    answer: "9",
    solution: `$2, 4, 6$ are already hit by $1, 2, 3$. So $f(4)$ and $f(5)$ can each be any of $\\{2, 4, 6\\}$: $3^2 = 9$.`
  },
  {
    id: 15263, displayId: "Q144", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Consider the function $f: \\mathbb{Z} \\to \\mathbb{Z},\\ f(x) = 2x + 1$. This function is a:`,
    options: [
      { key: "a", text: "Surjection" },
      { key: "b", text: "Injection" },
      { key: "c", text: "Bijection" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `$f$ is one-to-one (injection) but misses all even integers (not surjective).<br>Answer: (b).`
  },
  {
    id: 15264, displayId: "Q145", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Consider the function $f: \\mathbb{Q} \\to \\mathbb{Q},\\ f(x) = 2x + 1$. This function is a:`,
    options: [
      { key: "a", text: "Surjection" },
      { key: "b", text: "Injection" },
      { key: "c", text: "Bijection" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `Over $\\mathbb{Q}$, $f$ has inverse $f^{-1}(y) = (y-1)/2 \\in \\mathbb{Q}$, so it is a bijection.<br>Answer: (c).`
  },
  {
    id: 15265, displayId: "Q146", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Consider the function $f: \\mathbb{Z} \\to \\mathbb{N} \\cup \\{0\\},\\ f(x) = |x|$. This function is a:`,
    options: [
      { key: "a", text: "Surjection" },
      { key: "b", text: "Injection" },
      { key: "c", text: "Bijection" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `Not injective ($|-1| = |1| = 1$), but every non-negative integer $n$ has preimage $n$, so it is surjective.<br>Answer: (a).`
  },
  {
    id: 15266, displayId: "Q147", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `If $f(x) = 3x + 4$ and $g(x) = 0.5x + 1$, what is $(g \\circ f)(x)$?`,
    options: [
      { key: "a", text: "$1.5x + 1$" },
      { key: "b", text: "$1.5x + 7$" },
      { key: "c", text: "$1.5x + 3$" },
      { key: "d", text: "$1.5x + 5$" }
    ],
    answer: "c",
    solution: `$g(f(x)) = 0.5(3x + 4) + 1 = 1.5x + 2 + 1 = 1.5x + 3$.<br>Answer: (c).`
  },
  {
    id: 15267, displayId: "Q148", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Consider $f(x) = x^2 - 1$ and $g(x) = \\frac{1}{1 - x}$. Then $(f \\circ g)(x)$ is equal to:`,
    options: [
      { key: "a", text: "$\\frac{2 - x}{(1 - x)^2}$" },
      { key: "b", text: "$\\frac{1}{2 - x^2}$" },
      { key: "c", text: "$\\frac{x(2 - x)}{(1 - x)^2}$" },
      { key: "d", text: "$\\frac{1}{(1 - x)^2}$" }
    ],
    answer: "c",
    solution: `$f(g(x)) = \\frac{1}{(1-x)^2} - 1 = \\frac{1 - (1 - 2x + x^2)}{(1-x)^2} = \\frac{x(2 - x)}{(1-x)^2}$.<br>Answer: (c).`
  },
  {
    id: 15268, displayId: "Q149", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Using $f(x) = x^2 - 1$ and $g(x) = \\frac{1}{1 - x}$, $(g \\circ f)(x)$ is equal to:`,
    options: [
      { key: "a", text: "$\\frac{-1}{1 - f(x)}$" },
      { key: "b", text: "$\\frac{-1}{1 + f(x)}$" },
      { key: "c", text: "$\\frac{1}{1 - f(x)}$" },
      { key: "d", text: "$\\frac{1}{1 + f(x)}$" }
    ],
    answer: "c",
    solution: `By definition, $g(f(x)) = \\frac{1}{1 - f(x)}$.<br>Answer: (c).`
  },
  {
    id: 15269, displayId: "Q150", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Using $f(x) = x^2 - 1$ and $g(x) = \\frac{1}{1 - x}$, $\\frac{(f \\circ g)(x)}{[g(x)]^2}$ is equal to:`,
    options: [
      { key: "a", text: "$2 - x^2$" },
      { key: "b", text: "$2x - x^2$" },
      { key: "c", text: "$\\frac{1 - x^2}{2 - x^2}$" },
      { key: "d", text: "$\\frac{1}{2 - x^2}$" }
    ],
    answer: "b",
    solution: `$\\frac{x(2-x)/(1-x)^2}{1/(1-x)^2} = x(2 - x) = 2x - x^2$.<br>Answer: (b).`
  },
  {
    id: 15270, displayId: "Q151", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `The number of functions $f: \\{1, \\ldots, 7\\} \\to \\{1, \\ldots, 10\\}$ that are <strong>not</strong> injective is:`,
    options: [
      { key: "a", text: "$10^7$" },
      { key: "b", text: "$10^7 - 7!$" },
      { key: "c", text: "$10^7 - {}^{10}P_7$" },
      { key: "d", text: "$10^7 - {}^{7}C_5$" }
    ],
    answer: "c",
    solution: `Total functions $= 10^7$. Injective functions $= {}^{10}P_7$. Non-injective $= 10^7 - {}^{10}P_7$.<br>Answer: (c).`
  },
  {
    id: 15271, displayId: "Q152", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Minimum how many students must be in a class to ensure that at least 5 were born on the same day of the week?`,
    answer: "29",
    solution: `By Pigeonhole Principle, $7 \\times (5 - 1) + 1 = 28 + 1 = 29$.`
  },
  {
    id: 15272, displayId: "Q153", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Minimum how many students must be in a class to ensure that at least 3 students share the same birthday (date of birth) in the year 2016?`,
    answer: "733",
    solution: `2016 is a leap year with $366$ days. By PHP: $366 \\times (3 - 1) + 1 = 732 + 1 = 733$.`
  },
  {
    id: 15273, displayId: "Q154", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `What is the minimum number of people that must be chosen to ensure that at least three have the same birth month and were born on the same day of the week?`,
    answer: "169",
    solution: `Number of (month, day-of-week) pairs $= 12 \\times 7 = 84$. By PHP: $84 \\times (3 - 1) + 1 = 168 + 1 = 169$.`
  },
  {
    id: 15274, displayId: "Q155", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Minimum how many distinct integers must be selected from $S = \\{1, 2, 3, \\ldots, 9\\}$ so that the sum of two of them is even?`,
    answer: "3",
    solution: `Two integers have an even sum iff they have the same parity (even/odd). There are 2 parity buckets, so $2 + 1 = 3$ integers guarantee a pair with the same parity.`
  },
  {
    id: 15275, displayId: "Q156", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 2,
    question: `Minimum how many distinct integers must be selected from $S = \\{1, 2, 3, \\ldots, 9\\}$ so that the difference of two distinct selected integers is $5$?`,
    answer: "6",
    solution: `Partition $S$ into pairs with difference 5 and singletons: $\\{1, 6\\}, \\{2, 7\\}, \\{3, 8\\}, \\{4, 9\\}, \\{5\\}$ (5 pigeons/buckets). Picking $5 + 1 = 6$ integers guarantees both elements of at least one pair are selected.`
  },
  {
    id: 15276, displayId: "Q157", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Let $A = \\{1, 2, 3, \\ldots, 10\\}$. Minimum how many ordered pairs from $A \\times A$ must we select to ensure that two chosen pairs have the same sum of components?`,
    answer: "20",
    solution: `Possible sums range from $1 + 1 = 2$ to $10 + 10 = 20$, giving $20 - 2 + 1 = 19$ distinct sums. By PHP, $19 + 1 = 20$ pairs are required.`
  },
  {
    id: 15277, displayId: "Q158", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Minimum how many students must be in a class to ensure that 13 students have the same initial letter in their name?`,
    answer: "313",
    solution: `There are 26 English letters. By PHP: $26 \\times (13 - 1) + 1 = 312 + 1 = 313$.`
  },
  {
    id: 15278, displayId: "Q159", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `From a standard deck of 52 cards, minimum how many cards must be picked to ensure that at least one of them is red?`,
    answer: "27",
    solution: `In the worst case, all 26 black cards are picked first. The 27th card must be red.`
  },
  {
    id: 15279, displayId: "Q160", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `From a standard deck of 52 cards, minimum how many cards must be picked to ensure that at least one of them is an ace?`,
    answer: "49",
    solution: `In the worst case, all $52 - 4 = 48$ non-ace cards are picked first. The 49th card must be an ace.`
  }
];
