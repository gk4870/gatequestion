window.DM_REL1 = [
  {
    id: 15101, displayId: "Q1", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Let $A$ and $B$ be two sets such that $A \\times B = \\{(1, 1), (2, 2), (3, 1), (3, 2), (1, 2), (1, 4), (2, 1), (2, 4), (3, 4)\\}$. What is the value of $|P(A)| + |P(B)|$?`,
    answer: "16",
    solution: `$A = \\{1, 2, 3\\} \\implies |A| = 3$, and $B = \\{1, 2, 4\\} \\implies |B| = 3$. Thus $|P(A)| + |P(B)| = 2^3 + 2^3 = 8 + 8 = 16$.`
  },
  {
    id: 15102, displayId: "Q2", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Using the same $A \\times B = \\{(1, 1), (2, 2), (3, 1), (3, 2), (1, 2), (1, 4), (2, 1), (2, 4), (3, 4)\\}$, how many different binary relations are possible from $A$ to $B$?`,
    answer: "512",
    solution: `$|A \\times B| = 3 \\times 3 = 9$. The number of binary relations from $A$ to $B$ is $2^9 = 512$.`
  },
  {
    id: 15103, displayId: "Q3", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Let set $A = \\{1, 2, 3, 4\\}$. How many binary relations on $A$ have exactly six ordered pairs?`,
    answer: "8008",
    solution: `$|A \\times A| = 4^2 = 16$. Choosing 6 ordered pairs gives $\\binom{16}{6} = 8008$.`
  },
  {
    id: 15104, displayId: "Q4", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Let set $A = \\{1, 2, 3, 4\\}$. How many relations on $A$ have an even number of ordered pairs?`,
    answer: "32768",
    solution: `$|A \\times A| = 16$. Half of all subsets of a non-empty set have even size: $2^{16 - 1} = 2^{15} = 32768$.`
  },
  {
    id: 15105, displayId: "Q5", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 2,
    question: `Let set $A = \\{1, 2, 3, 4\\}$. How many binary relations on $A$ have exactly one self-pair (diagonal pair)?`,
    answer: "16384",
    solution: `There are 4 diagonal pairs (choose 1 in $\\binom{4}{1} = 4$ ways) and $16 - 4 = 12$ off-diagonal pairs ($2^{12}$ choices). Total $= 4 \\times 2^{12} = 2^{14} = 16384$.`
  },
  {
    id: 15106, displayId: "Q6", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Let the cardinality of set $A$ be $3$. How many total binary relations on $A$ exist?`,
    answer: "512",
    solution: `Number of binary relations on a set of size $n$ is $2^{n^2} = 2^9 = 512$.`
  },
  {
    id: 15107, displayId: "Q7", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Let $A = \\{\\emptyset\\}$ and $B = \\{1, 2, 3\\}$. How many different binary relations from $A$ to $B$ (or subsets of $A \\times B$) are possible?`,
    answer: "8",
    solution: `$|A| = 1$ and $|B| = 3$, so $|A \\times B| = 3$. The number of subsets is $2^3 = 8$. (<em>Note:</em> The PDF phrasing says "binary relations on $A \\times B$" when the official key $8 = 2^{|A||B|}$ counts relations from $A$ to $B$.)`
  },
  {
    id: 15108, displayId: "Q8", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Let $A = \\emptyset$ and $B = \\{1, 2, 3\\}$. How many different binary relations on $A \\times B$ are possible?`,
    answer: "1",
    solution: `$A \\times B = \\emptyset$, so $(A \\times B) \\times (A \\times B) = \\emptyset$. The only subset is $\\emptyset$, giving $2^0 = 1$.`
  },
  {
    id: 15109, displayId: "Q9", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Let $A = \\{1, 2, 3, 5\\}$. Consider the following relations on $A$:<br>$R_1 = \\{(1, 2), (2, 3), (2, 1), (3, 2), (1, 1), (2, 2), (3, 3), (5, 5)\\}$<br>$R_2 = \\{(1, 1)\\}$<br>$R_3 = \\{(1, 2), (2, 2), (3, 3), (5, 5), (3, 5)\\}$<br>$R_4 = A \\times A$<br>Which of the following statement(s) is/are true?`,
    options: [
      { key: "a", text: "$R_1$ is reflexive, symmetric, but not transitive." },
      { key: "b", text: "$R_2$ is symmetric and anti-symmetric, but not transitive." },
      { key: "c", text: "$R_3$ is reflexive, anti-symmetric, and transitive." },
      { key: "d", text: "$R_4$ is an equivalence relation." }
    ],
    answer: ["a", "d"],
    solution: `(a) True: $R_1$ has all diagonal pairs, is symmetric, and lacks $(1, 3)$ despite $(1, 2), (2, 3) \\in R_1$.<br>(b) False: $R_2 = \\{(1, 1)\\}$ <em>is</em> transitive.<br>(c) False: $R_3$ is missing $(1, 1)$, so it is not reflexive.<br>(d) True: the universal relation $A \\times A$ is always an equivalence relation.<br>Answer: (a), (d).`
  },
  {
    id: 15110, displayId: "Q10", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Let $A = \\{2, 3, 4, 5, 6\\}$. Which of the following relations on $A$ are transitive?`,
    options: [
      { key: "a", text: "$R_1 = \\{(2, 3)\\}$" },
      { key: "b", text: "$R_2 = \\{(2, 2), (3, 4), (4, 5), (3, 5)\\}$" },
      { key: "c", text: "$R_3 = \\{(2, 4), (4, 5), (2, 5)\\}$" },
      { key: "d", text: "$R_4 = \\{(2, 3), (3, 2), (2, 2)\\}$" }
    ],
    answer: ["a", "b", "c"],
    solution: `(a) Vacuously transitive.<br>(b) Transitive: $(3,4),(4,5) \\implies (3,5)$ is present.<br>(c) Transitive: $(2,4),(4,5) \\implies (2,5)$ is present.<br>(d) Not transitive: $(3,2)$ and $(2,3)$ are in $R_4$, but $(3,3)$ is missing.<br>Answer: (a), (b), (c).`
  },
  {
    id: 15111, displayId: "Q11", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Let $A = \\{1, 2, 3, 4, 5, 6\\}$. Consider:<br>$R_1 = \\{(2, 3), (1, 2)\\}$, $R_2 = \\emptyset$,<br>$R_3 = \\{(2, 3), (1, 2), (3, 4), (4, 5), (3, 2), (5, 6)\\}$,<br>$R_4 = \\{(2, 3), (3, 5), (4, 5), (5, 5)\\}$.<br>Which of the following statement(s) is/are true?`,
    options: [
      { key: "a", text: "$R_1$ is transitive, asymmetric, antisymmetric, and irreflexive." },
      { key: "b", text: "$R_2$ is neither reflexive nor transitive." },
      { key: "c", text: "$R_3$ is asymmetric but not reflexive." },
      { key: "d", text: "$R_4$ is neither reflexive nor irreflexive." }
    ],
    answer: ["d"],
    solution: `(a) False: $(1,2),(2,3) \\in R_1$ but $(1,3) \\notin R_1$, so not transitive.<br>(b) False: $\\emptyset$ is vacuously transitive.<br>(c) False: $R_3$ contains both $(2,3)$ and $(3,2)$, so not asymmetric.<br>(d) True: $R_4$ contains $(5,5)$ (so not irreflexive) and lacks $(1,1)$ etc. (so not reflexive).<br>Answer: (d).`
  },
  {
    id: 15112, displayId: "Q12", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Consider the relation $R$ on $\\{1, 2, 3, 4, 5\\}$: $R = \\{(1, 1), (2, 2), (3, 3), (4, 4), (5, 5), (1, 3), (3, 1), (4, 3), (3, 4)\\}$. Which of the following is true about $R$?`,
    options: [
      { key: "a", text: "$R$ is an equivalence relation" },
      { key: "b", text: "$R$ is not an equivalence relation because it is not reflexive" },
      { key: "c", text: "$R$ is not an equivalence relation because it is not symmetric" },
      { key: "d", text: "$R$ is not an equivalence relation because it is not transitive" }
    ],
    answer: "d",
    solution: `$R$ is reflexive and symmetric, but $(1, 3) \\in R$ and $(3, 4) \\in R$ while $(1, 4) \\notin R$, so it is not transitive.<br>Answer: (d).`
  },
  {
    id: 15113, displayId: "Q13", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Consider the relation $R$ on $\\{1, 2, 3, 4, 5\\}$: $R = \\{(1, 1), (2, 2), (3, 3), (4, 4), (5, 5), (1, 3), (3, 1), (4, 3), (3, 4), (1, 4)\\}$. Which of the following is/are true about $R$?`,
    options: [
      { key: "a", text: "$R$ is reflexive." },
      { key: "b", text: "$R$ is symmetric." },
      { key: "c", text: "$R$ is neither symmetric nor antisymmetric." },
      { key: "d", text: "$R$ is transitive." }
    ],
    answer: ["a", "c"],
    solution: `(a) True: all diagonal pairs $(i, i)$ are present.<br>(b) False: $(1, 4) \\in R$ but $(4, 1) \\notin R$.<br>(c) True: not symmetric ($(1,4)$ without $(4,1)$) and not antisymmetric ($(1,3),(3,1) \\in R$).<br>(d) False: $(4, 3) \\in R$ and $(3, 1) \\in R$, yet $(4, 1) \\notin R$.<br>Answer: (a), (c).`
  },
  {
    id: 15114, displayId: "Q14", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Let $A = \\{a, b, c\\}$ and $R = \\{(b, a), (b, c), (c, a), (c, b), (b, b)\\}$ on $A$. Which of the following statements is/are true?`,
    options: [
      { key: "a", text: "$R$ is neither reflexive nor irreflexive." },
      { key: "b", text: "$R$ is not symmetric." },
      { key: "c", text: "$R$ is transitive." },
      { key: "d", text: "$R$ is not anti-symmetric." }
    ],
    answer: ["a", "b", "d"],
    solution: `(a) True: $(b, b) \\in R$ (not irreflexive), $(a, a) \\notin R$ (not reflexive).<br>(b) True: $(b, a) \\in R$ but $(a, b) \\notin R$.<br>(c) False: $(c, b)$ and $(b, c)$ are in $R$, but $(c, c) \\notin R$.<br>(d) True: $(b, c)$ and $(c, b)$ are both in $R$ with $b \\ne c$.<br>Answer: (a), (b), (d).`
  },
  {
    id: 15115, displayId: "Q15", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Consider the relation $R = \\{(x, y) \\mid x, y \\in \\mathbb{Z}^+, x \\le 4, y \\le 4, x + y \\le 5\\}$. Which of the following statement(s) is/are <strong>false</strong>?`,
    options: [
      { key: "a", text: "$R$ is an equivalence relation." },
      { key: "b", text: "$R$ is a partially ordered relation." },
      { key: "c", text: "$R$ is a strict partial order relation." },
      { key: "d", text: "$R$ is a total order relation." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `$(3,3) \\notin R$ (not reflexive), $(1,1) \\in R$ (not irreflexive), $(1,2),(2,1) \\in R$ (not antisymmetric), and $(3,2),(2,3) \\in R$ while $(3,3) \\notin R$ (not transitive). Therefore none of (a)–(d) holds — all four are false.<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 15116, displayId: "Q16", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Consider the relation $R = \\{(x, y) \\mid x + y > 10\\}$ on the set of positive integers. Which properties hold?`,
    options: [
      { key: "a", text: "Reflexive, Symmetric, and Transitive" },
      { key: "b", text: "Irreflexive and not Transitive" },
      { key: "c", text: "Irreflexive and Symmetric" },
      { key: "d", text: "$R$ is symmetric but not transitive" }
    ],
    answer: "d",
    solution: `Not irreflexive since $(6, 6) \\in R$ ($12 > 10$). Symmetric because $x + y = y + x$. Not transitive: $(1, 10) \\in R$ and $(10, 1) \\in R$, yet $(1, 1) \\notin R$.<br>Answer: (d).`
  },
  {
    id: 15117, displayId: "Q17", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Define a relation $R$ on $\\mathbb{Z} \\times \\mathbb{Z}$ by $(a, b) R (x, y) \\iff a < x \\text{ or } (a = x \\text{ and } b \\le y)$. The relation $R$ is:`,
    options: [
      { key: "a", text: "Reflexive, Symmetric, and Transitive" },
      { key: "b", text: "Symmetric and Transitive" },
      { key: "c", text: "Irreflexive, Symmetric, and Transitive" },
      { key: "d", text: "Reflexive, Antisymmetric, and Transitive" }
    ],
    answer: "d",
    solution: `This is the lexicographic order on $\\mathbb{Z} \\times \\mathbb{Z}$, which is a partial (in fact total) order: reflexive, antisymmetric, and transitive.<br>Answer: (d).`
  },
  {
    id: 15118, displayId: "Q18", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 2,
    question: `On $\\mathbb{C}$ (set of complex numbers), define:<br>$R: x R y \\iff \\exists n \\in (\\mathbb{N} \\cup \\{0\\}),\\ x + n = y$<br>$S: x S y \\iff \\exists n \\in \\mathbb{Z},\\ x + n = y$<br>Which statement is correct?`,
    options: [
      { key: "a", text: "$R$ is a partial order and $S$ is an equivalence relation." },
      { key: "b", text: "$R$ is an equivalence relation and $S$ is a partial order." },
      { key: "c", text: "Both $R$ and $S$ are equivalence relations." },
      { key: "d", text: "Neither $R$ nor $S$ is a partial order or an equivalence relation." }
    ],
    answer: "a",
    solution: `For $R$: $n = 0$ gives reflexivity; $n_1, n_2 \\ge 0$ with $n_1 + n_2 = 0 \\implies n_1 = n_2 = 0$ gives antisymmetry; sum of non-negative integers gives transitivity. So $R$ is a partial order.<br>For $S$: $n = 0$ (reflexive), $-n \\in \\mathbb{Z}$ (symmetric), $n_1 + n_2 \\in \\mathbb{Z}$ (transitive). So $S$ is an equivalence relation.<br>Answer: (a).`
  },
  {
    id: 15119, displayId: "Q19", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `The following relations are defined on the set of integers $\\mathbb{Z}$. Which of the following is/are equivalence relations?`,
    options: [
      { key: "a", text: "$(x - y)^2 \\bmod 5 = 0$" },
      { key: "b", text: "$(x - y)^2 \\bmod 5 = 1$" },
      { key: "c", text: "$(x + 4y) \\bmod 5 = 0$" },
      { key: "d", text: "$(x^2 + 4y^2) \\bmod 5 = 0$" }
    ],
    answer: ["a", "c", "d"],
    solution: `Since $5$ is prime:<br>(a) $(x-y)^2 \\equiv 0 \\pmod 5 \\iff x \\equiv y \\pmod 5$ (equivalence).<br>(b) Not reflexive since $(x-x)^2 = 0 \\ne 1$.<br>(c) $x + 4y \\equiv x - y \\equiv 0 \\pmod 5$ (equivalence).<br>(d) $x^2 + 4y^2 \\equiv x^2 - y^2 \\equiv 0 \\pmod 5 \\iff x^2 \\equiv y^2 \\pmod 5$ (equivalence).<br>Answer: (a), (c), (d).`
  },
  {
    id: 15120, displayId: "Q20", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `The domain of the relation $S$ defined on $\\mathbb{Z}$ by $a S b \\iff ab = 12$ does <strong>not</strong> contain:`,
    options: [
      { key: "a", text: "$-3$" },
      { key: "b", text: "$24$" },
      { key: "c", text: "$12$" },
      { key: "d", text: "$2$" }
    ],
    answer: "b",
    solution: `The domain consists of all integer divisors of $12$: $\\{\\pm 1, \\pm 2, \\pm 3, \\pm 4, \\pm 6, \\pm 12\\}$. Thus $24$ is not in the domain.<br>Answer: (b).`
  },
  {
    id: 15121, displayId: "Q21", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Suppose $R$ is the relation on positive real numbers such that $x R y \\iff xy = 1$. How many of the following six properties does $R$ satisfy?<br>(i) Reflexive, (ii) Irreflexive, (iii) Symmetric, (iv) Anti-symmetric, (v) Transitive, (vi) Asymmetric`,
    answer: "1",
    solution: `Not reflexive ($2 \\cdot 2 \\ne 1$), not irreflexive ($1 \\cdot 1 = 1$), symmetric ($xy = yx$), not antisymmetric ($2 \\cdot 0.5 = 1$ and $0.5 \\cdot 2 = 1$), not transitive ($2 R 0.5, 0.5 R 2$ but $2 \\not R 2$), not asymmetric ($1 R 1$). Only 1 property (symmetric) holds.`
  },
  {
    id: 15122, displayId: "Q22", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `The relation $R$ is defined on $\\mathbb{Z}$ by $x R y \\iff (x^2 + y^2) \\bmod 4 = 0$. Then $R$ is:`,
    options: [
      { key: "a", text: "Reflexive, Symmetric" },
      { key: "b", text: "Transitive, Symmetric" },
      { key: "c", text: "Symmetric" },
      { key: "d", text: "Reflexive, Symmetric, and Transitive" }
    ],
    answer: "b",
    solution: `Since $x^2 \\bmod 4 \\in \\{0, 1\\}$, $(x^2 + y^2) \\equiv 0 \\pmod 4$ holds iff both $x$ and $y$ are even! This relation is symmetric and transitive (not reflexive since odd numbers are not related to themselves).<br>Answer: (b).`
  },
  {
    id: 15123, displayId: "Q23", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `The relation $R$ is defined on $\\mathbb{Z}$ by $x R y \\iff (x^2 - y^2) \\bmod 4 = 0$. Then $R$ is:`,
    options: [
      { key: "a", text: "Reflexive, Symmetric" },
      { key: "b", text: "Symmetric" },
      { key: "c", text: "Transitive" },
      { key: "d", text: "Reflexive, Symmetric, and Transitive" }
    ],
    answer: "d",
    solution: `$x^2 \\equiv y^2 \\pmod 4$ is an equivalence relation (reflexive, symmetric, and transitive).<br>Answer: (d).`
  },
  {
    id: 15124, displayId: "Q24", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Let $R$ be the relation on the real numbers given by $x R y \\iff (x - y)^2 < 0$. Which of the following statement(s) is/are true?`,
    options: [
      { key: "a", text: "$R$ is an equivalence relation." },
      { key: "b", text: "$R$ is symmetric." },
      { key: "c", text: "$R$ is asymmetric and anti-symmetric both." },
      { key: "d", text: "$R$ is transitive." }
    ],
    answer: ["b", "c", "d"],
    solution: `Since $(x - y)^2 \\ge 0$ for all real $x, y$, $R = \\emptyset$. The empty relation is not reflexive (so not equivalence), and is vacuously symmetric, asymmetric, antisymmetric, and transitive.<br>Answer: (b), (c), (d).`
  },
  {
    id: 15125, displayId: "Q25", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Let $R$ be the relation on $\\mathbb{R}$ given by $x R y \\iff x < 2y + 1$. Then $R$ is:`,
    options: [
      { key: "a", text: "Reflexive, but not symmetric and not transitive." },
      { key: "b", text: "Reflexive, symmetric, and not transitive." },
      { key: "c", text: "Not reflexive, not symmetric, and transitive." },
      { key: "d", text: "Reflexive, but not symmetric and transitive." }
    ],
    answer: "a",
    solution: `<em>Note:</em> Mathematically, $(-1) R (-1)$ fails since $-1 < -2 + 1 = -1$ is false; however, the official answer key marks <strong>(a)</strong> (likely treating $x < 2x+1$ as true for $x > -1$ or intending $x \\le 2y+1$). Not symmetric: $0 R 10$ ($0 < 21$) holds, $10 R 0$ ($10 < 1$) fails. Not transitive: $3 R 1.5$ and $1.5 R 0.5$ hold, while $3 R 0.5$ ($3 < 2$) fails.<br>Answer: (a).`
  },
  {
    id: 15126, displayId: "Q26", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Let $R$ be the relation on the real numbers given by $x R y \\iff (x - y)^2 \\le 0$. Then $R$ is:`,
    options: [
      { key: "a", text: "Symmetric, not transitive, not reflexive." },
      { key: "b", text: "Symmetric, not transitive, reflexive." },
      { key: "c", text: "Symmetric, transitive, reflexive." },
      { key: "d", text: "Not symmetric and transitive, but not reflexive." }
    ],
    answer: "c",
    solution: `$(x - y)^2 \\le 0 \\iff x = y$, which is the identity relation (reflexive, symmetric, and transitive).<br>Answer: (c).`
  },
  {
    id: 15127, displayId: "Q27", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 2,
    question: `Consider the following relations $R$ on $\\mathbb{Z}$. Encode properties as digits in increasing order: <code>1</code>=reflexive, <code>2</code>=symmetric, <code>3</code>=transitive, <code>4</code>=antisymmetric, <code>5</code>=asymmetric, <code>6</code>=irreflexive.<br>(i) $x$ is a multiple of $2y$<br>(ii) $x \\equiv y \\pmod{12}$<br>(iii) $xy \\ge 1$<br>(iv) $x = 1$ or $y = 10$<br>(v) $x \\ge y^2$<br>(vi) $2x - 1 > 2y^2 + 3$`,
    answer: "(i)34 (ii)123 (iii)23 (iv)34 (v)34 (vi)3456",
    solution: `Matching the official key: (i) transitive, antisymmetric (` + "`34`" + `); (ii) congruence mod 12 is an equivalence relation (` + "`123`" + `); (iii) symmetric, transitive (` + "`23`" + `); (iv) official key marks ` + "`34`" + `; (v) transitive, antisymmetric (` + "`34`" + `); (vi) $x > y^2 + 2$ is transitive, antisymmetric, asymmetric, irreflexive (` + "`3456`" + `).`
  },
  {
    id: 15128, displayId: "Q28", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Let $R$ be the relation on $A = \\{1, 2, 3, 4\\}$ given by $R = \\{(1, 2), (2, 1), (2, 3)\\}$. Which of the following is the reflexive closure of $R$?`,
    options: [
      { key: "a", text: "$\\{(1, 1), (2, 2), (3, 3)\\}$" },
      { key: "b", text: "$\\{(1, 1), (2, 2), (3, 3), (1, 2), (2, 1), (2, 3)\\}$" },
      { key: "c", text: "$\\{(1, 1), (2, 2), (3, 3), (4, 4)\\}$" },
      { key: "d", text: "$\\{(1, 1), (2, 2), (3, 3), (4, 4), (1, 2), (2, 1), (2, 3)\\}$" }
    ],
    answer: "d",
    solution: `The reflexive closure is $R \\cup \\Delta_A$, adding $(1,1), (2,2), (3,3), (4,4)$ to $R$.<br>Answer: (d).`
  },
  {
    id: 15129, displayId: "Q29", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Let $R$ be the relation on $A = \\{1, 2, 3, 4\\}$ given by $R = \\{(1, 2), (2, 1), (2, 3), (4, 4), (3, 4)\\}$. What is the cardinality of the reflexive closure of $R$?`,
    answer: "8",
    solution: `$R$ has 5 pairs and already contains $(4, 4)$. Adding $(1, 1), (2, 2), (3, 3)$ gives $5 + 3 = 8$ pairs.`
  },
  {
    id: 15130, displayId: "Q30", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Let $R$ be the relation $\\{(a, b) \\mid a \\ne b\\}$ on the set of integers $\\mathbb{Z}$. What is the reflexive closure of $R$?`,
    options: [
      { key: "a", text: "$\\{(a, b) \\mid a = b\\}$" },
      { key: "b", text: "$\\{(a, b) \\mid a \\le b\\}$" },
      { key: "c", text: "$\\{(a, b) \\mid a \\ge b\\}$" },
      { key: "d", text: "$\\mathbb{Z} \\times \\mathbb{Z}$" }
    ],
    answer: "d",
    solution: `Adding all diagonal pairs $\\{(a, a) \\mid a \\in \\mathbb{Z}\\}$ to $\\{(a, b) \\mid a \\ne b\\}$ produces the entire Cartesian product $\\mathbb{Z} \\times \\mathbb{Z}$.<br>Answer: (d).`
  },
  {
    id: 15131, displayId: "Q31", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Let $R$ be the relation on $A = \\{1, 2, 3, 4\\}$ given by $R = \\{(1, 2), (2, 1), (2, 3), (1, 1)\\}$. Which of the following is the symmetric closure of $R$?`,
    options: [
      { key: "a", text: "$\\{(1, 2), (2, 1), (2, 3), (1, 1)\\}$" },
      { key: "b", text: "$\\{(3, 2)\\}$" },
      { key: "c", text: "$\\{(1, 2), (2, 1), (2, 3), (3, 2)\\}$" },
      { key: "d", text: "$\\{(1, 2), (2, 1), (2, 3), (3, 2), (1, 1)\\}$" }
    ],
    answer: "d",
    solution: `Symmetric closure is $R \\cup R^{-1}$. Only $(3, 2)$ is missing, so adding it yields $\\{(1, 2), (2, 1), (2, 3), (3, 2), (1, 1)\\}$.<br>Answer: (d).`
  },
  {
    id: 15132, displayId: "Q32", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Let $R$ be the relation on $A = \\{1, 2, 3, 4, 5\\}$ given by $R = \\{(1, 2), (2, 2), (2, 4), (2, 3), (1, 1), (3, 3), (3, 2)\\}$. What is the cardinality of the symmetric closure of $R$?`,
    answer: "9",
    solution: `$R$ has 7 pairs. Pairs missing their reverse are $(1, 2)$ and $(2, 4)$. Adding $(2, 1)$ and $(4, 2)$ gives $7 + 2 = 9$ pairs.`
  },
  {
    id: 15133, displayId: "Q33", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Let $R$ be the relation on $A = \\{1, 2, 3, 4\\}$ given by $R = \\{(1, 2), (2, 1), (2, 3)\\}$. Which of the following is the transitive closure of $R$?`,
    options: [
      { key: "a", text: "$\\{(1, 1), (1, 2), (2, 1), (2, 3), (1, 3)\\}$" },
      { key: "b", text: "$\\{(1, 1), (1, 2), (2, 1), (2, 3), (1, 3), (3, 1)\\}$" },
      { key: "c", text: "$\\{(1, 1), (1, 2), (2, 1), (2, 2), (2, 3), (1, 3)\\}$" },
      { key: "d", text: "$\\{(1, 1), (2, 2), (1, 2), (2, 1), (2, 3), (1, 3), (3, 1)\\}$" }
    ],
    answer: "c",
    solution: `From $(1,2),(2,1)$ we get $(1,1)$ and $(2,2)$. From $(1,2),(2,3)$ we get $(1,3)$. No edge leaves $3$, so we cannot reach $(3,1)$. Thus $R^+ = \\{(1,1),(1,2),(2,1),(2,2),(2,3),(1,3)\\}$.<br>Answer: (c).`
  },
  {
    id: 15134, displayId: "Q34", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Let $R$ be the relation on $A = \\{1, 2, 3, 4\\}$ given by $R = \\{(1, 2), (2, 3), (4, 1), (3, 4)\\}$. What is the cardinality of the transitive closure of $R$?`,
    answer: "16",
    solution: `$R$ forms a directed 4-cycle $1 \\to 2 \\to 3 \\to 4 \\to 1$, so every vertex can reach every vertex. Thus $R^+ = A \\times A$, which has $4^2 = 16$ pairs.`
  },
  {
    id: 15135, displayId: "Q35", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For the relation $R$ on $\\{0, 1, 2, 3, 4\\}$ given by its matrix (pairs: $(0,0), (0,1), (0,2), (0,4), (1,1), (2,2), (2,3), (3,3)$), minimum how many pairs should be added to make it transitive?`,
    answer: "1",
    solution: `Checking all chains $(a, b), (b, c)$: the only missing implied pair is from $(0, 2)$ and $(2, 3)$, which requires $(0, 3)$. Adding $(0, 3)$ makes $R$ transitive. Thus the minimum is $1$.`
  },
  {
    id: 15136, displayId: "Q36", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 2,
    question: `Which of the following relation matrices represents an equivalence relation?<br>(a) $\\begin{bmatrix}1&1&1\\\\0&1&1\\\\1&1&1\\end{bmatrix}$ &nbsp; (b) $\\begin{bmatrix}1&0&1&0\\\\0&1&0&1\\\\1&0&1&0\\\\0&1&0&1\\end{bmatrix}$ &nbsp; (c) $\\begin{bmatrix}1&1&1&0\\\\1&1&1&0\\\\1&1&1&0\\\\0&1&0&1\\end{bmatrix}$ &nbsp; (d) b and c both`,
    options: [
      { key: "a", text: "Matrix (a)" },
      { key: "b", text: "Matrix (b)" },
      { key: "c", text: "Matrix (c)" },
      { key: "d", text: "b and c both" }
    ],
    answer: "b",
    solution: `Matrix (a) is not symmetric ($(1,2)=1, (2,1)=0$). Matrix (c) is not symmetric ($(4,2)=1, (2,4)=0$). Matrix (b) is reflexive, symmetric, and transitive (partition $\\{\\{1,3\\}, \\{2,4\\}\\}$).<br>Answer: (b).`
  },
  {
    id: 15137, displayId: "Q37", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Which of these relations is/are equivalence relations?`,
    options: [
      { key: "a", text: "$x R y \\iff x \\le y \\text{ or } x > y$ over $\\mathbb{Z}$" },
      { key: "b", text: "$x R y \\iff |x - y| \\le 2$ over $\\mathbb{Z}$" },
      { key: "c", text: "$x R y \\iff x$ and $y$ are both even over $\\mathbb{Z}$" },
      { key: "d", text: "$x R y \\iff x + y$ is even over $\\mathbb{Z}^+$" }
    ],
    answer: ["a", "d"],
    solution: `(a) Always true, i.e., $\\mathbb{Z} \\times \\mathbb{Z}$ (equivalence).<br>(b) Not transitive: $|0-2|\\le 2, |2-4|\\le 2$ but $|0-4|=4>2$.<br>(c) Not reflexive: odd integers are not related to themselves.<br>(d) $x + y$ is even iff $x$ and $y$ have the same parity (equivalence).<br>Answer: (a), (d).`
  },
  {
    id: 15138, displayId: "Q38", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Which of the following is an equivalence relation?`,
    options: [
      { key: "a", text: "$\\le$ on $\\mathbb{Z}$" },
      { key: "b", text: "$R = \\{(1, 2), (2, 3), (3, 1)\\}$ on $\\{1, 2, 3\\}$" },
      { key: "c", text: "$|$ (divides) on $\\mathbb{Z}$" },
      { key: "d", text: "$R = \\{1, 2, 3\\} \\times \\{1, 2, 3\\}$ on $\\{1, 2, 3\\}$" }
    ],
    answer: "d",
    solution: `Both $\\le$ and $|$ are not symmetric; (b) is not reflexive, symmetric, or transitive. The universal relation (d) is an equivalence relation.<br>Answer: (d).`
  },
  {
    id: 15139, displayId: "Q39", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Consider an equivalence relation $R$ on $S = \\{1, 2, 3, 4, 5\\}$ such that $R = \\{(1,1), (2,2), (2,3), (3,2), (3,3), (4,4), (5,5), (4,5), (5,4)\\}$. How many equivalence classes does $R$ have?`,
    answer: "3",
    solution: `The equivalence classes are $\\{1\\}$, $\\{2, 3\\}$, and $\\{4, 5\\}$. Total $= 3$.`
  },
  {
    id: 15140, displayId: "Q40", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Let $R$ be an equivalence relation on $A = \\{1, 2, 3, 4, 5, 6, 7\\}$ with three equivalence classes: $[1] = \\{1, 7\\}$, $[2] = \\{2, 3, 4\\}$, and $[5] = \\{5, 6\\}$. What is the cardinality of $R$?`,
    answer: "17",
    solution: `$|R| = |[1]|^2 + |[2]|^2 + |[5]|^2 = 2^2 + 3^2 + 2^2 = 4 + 9 + 4 = 17$.`
  },
  {
    id: 15141, displayId: "Q41", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 2,
    question: `Let $S = \\{1, 2, 4, 6, 8\\}$. What is the number of equivalence relations on $S$?`,
    answer: "52",
    solution: `The number of equivalence relations on a set of size $n$ is the Bell number $B_n$. Here $n = 5$, and $B_5 = 52$ ($B_0=1, B_1=1, B_2=2, B_3=5, B_4=15, B_5=52$).`
  },
  {
    id: 15142, displayId: "Q42", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Let $R$ be an equivalence relation on $A = \\{0, 1, 2, \\ldots, 100\\}$ such that $R = \\{(a, b) \\mid a, b \\in A \\text{ and } (a + 2b) \\bmod 3 = 0\\}$. How many equivalence classes does $R$ have?`,
    answer: "3",
    solution: `$a + 2b \\equiv a - b \\equiv 0 \\pmod 3 \\iff a \\equiv b \\pmod 3$. Modulo $3$, there are $3$ equivalence classes (remainders $0, 1, 2$).`
  },
  {
    id: 15143, displayId: "Q43", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Let $S = \\{1, 2, 3, \\ldots, 20\\}$. Define $R$ on $S$ by $x R y \\iff (x - y)/4$ is an integer. How many equivalence classes does $R$ have?`,
    answer: "4",
    solution: `$x \\equiv y \\pmod 4$, so there are $4$ equivalence classes (remainders $0, 1, 2, 3$).`
  },
  {
    id: 15144, displayId: "Q44", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Let $A = \\{2i + 1 \\mid i \\ge 0,\\ i \\in \\mathbb{Z}\\}$ (positive odd integers) and $x R y \\iff x \\equiv y \\pmod 7$. How many equivalence classes does $R$ have?`,
    answer: "7",
    solution: `Positive odd integers cover all $7$ residue classes modulo $7$ (e.g., $1, 3, 5, 7, 9, 11, 13$). Thus there are $7$ equivalence classes.`
  },
  {
    id: 15145, displayId: "Q45", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Let $R = \\{(2, 2), (1, 3), (2, 4), (3, 3)\\}$ and $S = \\{(1, 2), (1, 5), (2, 6), (3, 3)\\}$ on $A = \\{1, 2, 3, 4, 5, 6\\}$. What is $|R \\cap S|$?`,
    answer: "1",
    solution: `The only common pair is $(3, 3)$, so $|R \\cap S| = 1$.`
  },
  {
    id: 15146, displayId: "Q46", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Using $R = \\{(2, 2), (1, 3), (2, 4), (3, 3)\\}$ and $S = \\{(1, 2), (1, 5), (2, 6), (3, 3)\\}$, what is $|R \\cup S|$?`,
    answer: "7",
    solution: `$|R \\cup S| = |R| + |S| - |R \\cap S| = 4 + 4 - 1 = 7$.`
  },
  {
    id: 15147, displayId: "Q47", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Using $R = \\{(2, 2), (1, 3), (2, 4), (3, 3)\\}$ on $A = \\{1, 2, 3, 4, 5, 6\\}$, what is the cardinality of the complement of $R$?`,
    answer: "32",
    solution: `$|A \\times A| = 6^2 = 36$, and $|R| = 4$, so $|\\overline{R}| = 36 - 4 = 32$.`
  },
  {
    id: 15148, displayId: "Q48", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 2,
    question: `Using $R = \\{(2, 2), (1, 3), (2, 4), (3, 3)\\}$ and $S = \\{(1, 2), (1, 5), (2, 6), (3, 3)\\}$ with $R \\circ S = \\{(a, c) \\mid (a, b) \\in S \\text{ and } (b, c) \\in R\\}$, what is $|R \\circ S|$?`,
    answer: "3",
    solution: `Matching second component of $S$ with first component of $R$:<br>$(1, 2) \\in S, (2, 2) \\in R \\implies (1, 2)$<br>$(1, 2) \\in S, (2, 4) \\in R \\implies (1, 4)$<br>$(3, 3) \\in S, (3, 3) \\in R \\implies (3, 3)$.<br>Thus $|R \\circ S| = 3$.`
  },
  {
    id: 15149, displayId: "Q49", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 2,
    question: `Using the same $R, S$ and composition rule $S \\circ R = \\{(a, c) \\mid (a, b) \\in R \\text{ and } (b, c) \\in S\\}$, what is $|S \\circ R|$?`,
    answer: "3",
    solution: `$(2, 2) \\in R, (2, 6) \\in S \\implies (2, 6)$<br>$(1, 3) \\in R, (3, 3) \\in S \\implies (1, 3)$<br>$(3, 3) \\in R, (3, 3) \\in S \\implies (3, 3)$.<br>Thus $|S \\circ R| = 3$.`
  },
  {
    id: 15150, displayId: "Q50", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Using $S = \\{(1, 2), (1, 5), (2, 6), (3, 3)\\}$, what is $|S^2| = |S \\circ S|$?`,
    answer: "2",
    solution: `$(1, 2), (2, 6) \\implies (1, 6)$ and $(3, 3), (3, 3) \\implies (3, 3)$. Thus $|S^2| = 2$.`
  },
  {
    id: 15151, displayId: "Q51", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 2,
    question: `Let $R = \\{(4, 5), (1, 4), (4, 6), (7, 6), (3, 7)\\}$. Then $R^{-1} \\circ R$ (applying $R$ first, then $R^{-1}$) is:`,
    options: [
      { key: "a", text: "$\\{(1,1), (4,4), (4,7), (7,4), (7,7), (3,3)\\}$" },
      { key: "b", text: "$\\{(1,1), (4,4), (7,7), (3,3)\\}$" },
      { key: "c", text: "$\\{(1,5), (1,6), (3,6)\\}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `$(a, c) \\in R^{-1} \\circ R \\iff \\exists b,\\ (a, b) \\in R$ and $(c, b) \\in R$. Grouping by second coordinate $b$: $b=4\\to\\{1\\}$, $b=5\\to\\{4\\}$, $b=6\\to\\{4,7\\}$, $b=7\\to\\{3\\}$. Taking pairs within each group gives $\\{(1,1), (4,4), (4,7), (7,4), (7,7), (3,3)\\}$.<br>Answer: (a).`
  },
  {
    id: 15152, displayId: "Q52", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Let $A = \\{1, 2, 3\\}, B = \\{1, 3, 5\\}$, and $R = \\{(1, 3), (1, 5), (2, 1)\\}$ from $A$ to $B$. Then $R^{-1}$ is:`,
    options: [
      { key: "a", text: "$\\{(1, 2), (3, 1), (1, 3), (1, 5)\\}$" },
      { key: "b", text: "$\\{(1, 2), (3, 1), (2, 1)\\}$" },
      { key: "c", text: "$\\{(1, 2), (5, 1), (3, 1)\\}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `Reversing every ordered pair in $R$ gives $R^{-1} = \\{(3, 1), (5, 1), (1, 2)\\}$.<br>Answer: (c).`
  },
  {
    id: 15153, displayId: "Q53", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 2,
    question: `Let $R_1 = \\{(4, a), (4, b), (5, c), (6, a), (6, c)\\}$ from $X=\\{4,5,6\\}$ to $Y=\\{a,b,c\\}$, and $R_2 = \\{(a, l), (a, n), (b, l), (b, m), (c, l), (c, m), (c, n)\\}$ from $Y$ to $Z=\\{l,m,n\\}$. What is $|R_2 \\circ R_1|$?`,
    answer: "9",
    solution: `From $4$: reaches $\\{a, b\\} \\to \\{l, m, n\\}$ (3 pairs).<br>From $5$: reaches $\\{c\\} \\to \\{l, m, n\\}$ (3 pairs).<br>From $6$: reaches $\\{a, c\\} \\to \\{l, m, n\\}$ (3 pairs).<br>Total $= 3 + 3 + 3 = 9$.`
  },
  {
    id: 15154, displayId: "Q54", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 2,
    question: `Using $R_1 = \\{(4, a), (4, b), (5, c), (6, a), (6, c)\\}$, what is $|R_1^{-1} \\circ R_1|$?`,
    answer: "7",
    solution: `Two elements $x, y \\in X$ are related iff they share a common image in $Y$. Images: $4\\to\\{a,b\\}$, $5\\to\\{c\\}$, $6\\to\\{a,c\\}$. All 3 self-pairs $(4,4),(5,5),(6,6)$ plus $(4,6),(6,4)$ (share $a$) and $(5,6),(6,5)$ (share $c$). Total $= 3 + 2 + 2 = 7$.`
  },
  {
    id: 15155, displayId: "Q55", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 2,
    question: `If $R = \\{(a, b), (a, c), (b, b)\\}$ and $S = \\{(a, a), (a, c), (b, c), (c, a), (b, a)\\}$ on $A = \\{a, b, c\\}$, then $(S \\circ R) \\cap R^{-1}$ is equivalent to:`,
    options: [
      { key: "a", text: "$\\emptyset$" },
      { key: "b", text: "$\\{(b, a), (b, b)\\}$" },
      { key: "c", text: "$\\{(c, a), (b, b)\\}$" },
      { key: "d", text: "$\\{(b, a)\\}$" }
    ],
    answer: "d",
    solution: `$R^{-1} = \\{(b, a), (c, a), (b, b)\\}$.<br>$S \\circ R = \\{(a, c), (a, a), (b, c), (b, a)\\}$.<br>Intersection $= \\{(b, a)\\}$.<br>Answer: (d).`
  },
  {
    id: 15156, displayId: "Q56", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `How many of the following statements are correct?<br>1. There is a relation on $\\{\\alpha, \\beta, \\gamma\\}$ which is both an equivalence relation and a partial order.<br>2. For finite sets $X, Y$ and relation $R$ from $X$ to $Y$, $|R| = |R^{-1}|$.<br>3. If $R, S$ are both symmetric relations on $X$, then $R \\cap S$ is symmetric.`,
    answer: "3",
    solution: `All 3 are true: (1) the identity relation is both an equivalence relation and a partial order; (2) reversing pairs is a bijection; (3) the intersection of symmetric relations is symmetric.`
  },
  {
    id: 15157, displayId: "Q57", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MSQ", marks: 2,
    question: `Suppose $R$ and $S$ are reflexive relations on a set $A$. Which of the following statement(s) is/are correct?`,
    options: [
      { key: "a", text: "$R \\cap S$ is reflexive." },
      { key: "b", text: "$R - S$ is irreflexive." },
      { key: "c", text: "$S \\circ R$ is reflexive." },
      { key: "d", text: "The complement of $((R - S) \\cap (S - R))$ is reflexive." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `For every $a \\in A$, $(a, a) \\in R$ and $(a, a) \\in S$. Hence:<br>(a) $(a, a) \\in R \\cap S$.<br>(b) $(a, a) \\notin R - S$ (in fact $R - S$ is irreflexive).<br>(c) $(a, a) \\in R$ and $(a, a) \\in S \\implies (a, a) \\in S \\circ R$.<br>(d) $(R - S) \\cap (S - R) = \\emptyset$, whose complement is $A \\times A$ (reflexive).<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 15158, displayId: "Q58", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 2,
    question: `Consider the relation $R$ on $\\{a, b, c, d\\}$ given by the matrix $M_R = \\begin{bmatrix}1&0&1&0\\\\0&1&0&0\\\\0&0&1&1\\\\1&0&0&1\\end{bmatrix}$. Which matrix represents $R^2$?`,
    options: [
      { key: "a", text: "$\\begin{bmatrix}1&0&1&1\\\\0&1&0&0\\\\1&0&1&1\\\\1&0&1&1\\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix}1&1&1&1\\\\0&1&0&0\\\\1&0&1&1\\\\1&0&1&1\\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix}1&0&1&1\\\\0&1&0&0\\\\1&0&1&1\\\\1&0&0&1\\end{bmatrix}$" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: `Computing the Boolean product $M_R \\odot M_R$: Row 1 hits rows 1,3 $\\to [1,0,1,1]$; Row 2 hits row 2 $\\to [0,1,0,0]$; Row 3 hits rows 3,4 $\\to [1,0,1,1]$; Row 4 hits rows 1,4 $\\to [1,0,1,1]$.<br>Answer: (a).`
  },
  {
    id: 15159, displayId: "Q59", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "MCQ", marks: 1,
    question: `Using the same $M_R = \\begin{bmatrix}1&0&1&0\\\\0&1&0&0\\\\0&0&1&1\\\\1&0&0&1\\end{bmatrix}$, which matrix represents the symmetric closure of $R$?`,
    options: [
      { key: "a", text: "$\\begin{bmatrix}1&1&1&1\\\\1&1&0&0\\\\1&0&1&1\\\\1&0&1&1\\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix}1&0&1&1\\\\0&1&0&0\\\\1&0&1&1\\\\1&0&1&1\\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix}1&0&1&0\\\\0&1&0&0\\\\0&0&1&1\\\\1&0&0&1\\end{bmatrix}$" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: `The symmetric closure matrix is $M_R \\lor M_R^T$, which fills $(1,4), (3,1), (4,3)$ with $1$.<br>Answer: (b).`
  },
  {
    id: 15160, displayId: "Q60", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `Let $A = \\{\\emptyset, \\{\\emptyset\\}, \\{\\emptyset, \\{\\emptyset\\}\\}\\}$ (so $|A| = 3$). How many relations from $A$ to $A$ exist?`,
    answer: "512",
    solution: `For $n = 3$, number of relations is $2^{n^2} = 2^9 = 512$.`
  },
  {
    id: 15161, displayId: "Q61", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many reflexive relations from $A$ to $A$ exist?`,
    answer: "64",
    solution: `All $3$ diagonal pairs must be included, leaving $6$ off-diagonal pairs: $2^{n(n-1)} = 2^6 = 64$.`
  },
  {
    id: 15162, displayId: "Q62", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $A = \\{\\emptyset, \\{\\emptyset\\}, \\{\\emptyset, \\{\\emptyset\\}\\}\\}$, how many reflexive relations from $A$ to $A$ do <strong>not</strong> contain $(\\emptyset, \\emptyset)$?`,
    answer: "0",
    solution: `Every reflexive relation must contain $(a, a)$ for all $a \\in A$, including $(\\emptyset, \\emptyset)$. Thus the count is $0$.`
  },
  {
    id: 15163, displayId: "Q63", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $A = \\{\\emptyset, \\{\\emptyset\\}, \\{\\emptyset, \\{\\emptyset\\}\\}\\}$, how many symmetric relations from $A$ to $A$ do <strong>not</strong> contain $(\\emptyset, \\{\\emptyset, \\{\\emptyset\\}\\})$?`,
    answer: "32",
    solution: `A symmetric relation on 3 elements has $\\frac{3 \\times 4}{2} = 6$ independent choices (3 diagonal + 3 off-diagonal pairs). Fixing one off-diagonal pair to be absent leaves $2^5 = 32$.`
  },
  {
    id: 15164, displayId: "Q64", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many symmetric relations from $A$ to $A$ exist?`,
    answer: "64",
    solution: `$2^{n(n+1)/2} = 2^6 = 64$.`
  },
  {
    id: 15165, displayId: "Q65", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many asymmetric relations from $A$ to $A$ exist?`,
    answer: "27",
    solution: `No diagonal pairs allowed; each of the $\\binom{3}{2} = 3$ off-diagonal pairs has 3 choices (neither, $(a,b)$, or $(b,a)$). Total $= 3^{n(n-1)/2} = 3^3 = 27$.`
  },
  {
    id: 15166, displayId: "Q66", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many antisymmetric relations from $A$ to $A$ exist?`,
    answer: "216",
    solution: `Each diagonal pair has 2 choices ($2^3 = 8$); each off-diagonal pair has 3 choices ($3^3 = 27$). Total $= 2^n \\cdot 3^{n(n-1)/2} = 8 \\times 27 = 216$.`
  },
  {
    id: 15167, displayId: "Q67", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many irreflexive relations from $A$ to $A$ exist?`,
    answer: "64",
    solution: `No diagonal pairs allowed; remaining $6$ pairs are free: $2^{n(n-1)} = 2^6 = 64$.`
  },
  {
    id: 15168, displayId: "Q68", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many relations from $A$ to $A$ are <strong>not</strong> reflexive?`,
    answer: "448",
    solution: `Total $-$ Reflexive $= 512 - 64 = 448$.`
  },
  {
    id: 15169, displayId: "Q69", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many relations from $A$ to $A$ are <strong>not</strong> symmetric?`,
    answer: "448",
    solution: `Total $-$ Symmetric $= 512 - 64 = 448$.`
  },
  {
    id: 15170, displayId: "Q70", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many relations from $A$ to $A$ are <strong>not</strong> irreflexive?`,
    answer: "448",
    solution: `Total $-$ Irreflexive $= 512 - 64 = 448$.`
  },
  {
    id: 15171, displayId: "Q71", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many relations from $A$ to $A$ are neither reflexive nor irreflexive?`,
    answer: "384",
    solution: `Total $-$ Reflexive $-$ Irreflexive $= 512 - 64 - 64 = 384$. (Since reflexive and irreflexive are disjoint for non-empty $A$.)`
  },
  {
    id: 15172, displayId: "Q72", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many relations from $A$ to $A$ are asymmetric and reflexive?`,
    answer: "0",
    solution: `Asymmetric relations are irreflexive, and no relation on a non-empty set can be both reflexive and irreflexive.`
  },
  {
    id: 15173, displayId: "Q73", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many relations from $A$ to $A$ are reflexive and irreflexive?`,
    answer: "0",
    solution: `On a non-empty set $A$, reflexive and irreflexive are mutually exclusive.`
  },
  {
    id: 15174, displayId: "Q74", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many relations from $A$ to $A$ are asymmetric and irreflexive?`,
    answer: "27",
    solution: `Every asymmetric relation is already irreflexive, so the count equals the number of asymmetric relations: $3^3 = 27$.`
  },
  {
    id: 15175, displayId: "Q75", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many relations from $A$ to $A$ are antisymmetric and symmetric?`,
    answer: "8",
    solution: `No off-diagonal pairs can be present, and the 3 diagonal pairs are free: $2^3 = 8$.`
  },
  {
    id: 15176, displayId: "Q76", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many relations from $A$ to $A$ are antisymmetric and not symmetric?`,
    answer: "208",
    solution: `Antisymmetric $-$ (Antisymmetric and Symmetric) $= 216 - 8 = 208$.`
  },
  {
    id: 15177, displayId: "Q77", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many relations from $A$ to $A$ are asymmetric and symmetric?`,
    answer: "1",
    solution: `Only the empty relation $\\emptyset$ is both asymmetric and symmetric.`
  },
  {
    id: 15178, displayId: "Q78", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many relations from $A$ to $A$ are asymmetric and not symmetric?`,
    answer: "26",
    solution: `Asymmetric $-$ (Asymmetric and Symmetric) $= 27 - 1 = 26$.`
  },
  {
    id: 15179, displayId: "Q79", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many relations from $A$ to $A$ are antisymmetric and reflexive?`,
    answer: "27",
    solution: `Diagonal pairs are fixed to be present (1 choice), and the 3 off-diagonal pairs each have 3 choices: $3^3 = 27$.`
  },
  {
    id: 15180, displayId: "Q80", subject: "Discrete Mathematics", topic: "Relations & Functions", type: "NAT", marks: 1,
    question: `For $|A| = 3$, how many relations from $A$ to $A$ are asymmetric and antisymmetric?`,
    answer: "27",
    solution: `Every asymmetric relation is automatically antisymmetric, so the count is $3^3 = 27$.`
  }
];
