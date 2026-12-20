window.DM_SET = [
  {
    id: 15001, displayId: "Q1", subject: "Discrete Mathematics", topic: "Set Theory", type: "MSQ", marks: 2,
    question: `Let $A = \\{a, b, \\{c\\}, c\\}$, $B = \\{a, \\{b, c\\}, b, \\emptyset\\}$, and $C = \\{\\{b, c\\}, \\{\\emptyset\\}\\}$. Assume $P(X)$ represents the power set of $X$. Which of the following is/are <strong>false</strong>?`,
    options: [
      { key: "a", text: "$\\{\\emptyset\\} \\subset C$" },
      { key: "b", text: "$\\emptyset \\subset B$" },
      { key: "c", text: "$\\{c, \\{c\\}\\} \\in B$" },
      { key: "d", text: "$C - B \\subset \\{\\{\\emptyset\\}\\}$" }
    ],
    answer: ["a", "c", "d"],
    solution: `(a) False: $\\{\\emptyset\\}$ is an element of $C$ ($\\{\\emptyset\\} \\in C$), not a subset.<br>(b) True: $\\emptyset$ is a proper subset of every non-empty set $B$.<br>(c) False: $\\{c, \\{c\\}\\}$ is not an element of $B$.<br>(d) False: $C - B = \\{\\{\\emptyset\\}\\}$, which is equal to, not a proper subset of, $\\{\\{\\emptyset\\}\\}$.<br>Answer: (a), (c), (d).`
  },
  {
    id: 15002, displayId: "Q2", subject: "Discrete Mathematics", topic: "Set Theory", type: "MSQ", marks: 2,
    question: `Let $A = \\{a, b, \\{c\\}, c\\}$, $B = \\{a, \\{b, c\\}, b, \\emptyset\\}$, and $C = \\{\\{b, c\\}, \\{\\emptyset\\}\\}$. Assume $P(X)$ represents the power set of $X$. Which of the following is/are <strong>true</strong>?`,
    options: [
      { key: "a", text: "$\\emptyset \\in P(C)$" },
      { key: "b", text: "$\\{a, \\{c\\}\\} \\in P(A)$" },
      { key: "c", text: "$\\{\\{C\\}\\} \\in A$" },
      { key: "d", text: "$\\{\\emptyset\\} \\in [P(C) \\cap P(B)]$" }
    ],
    answer: ["a", "b"],
    solution: `(a) True: $\\emptyset \\subseteq C \\implies \\emptyset \\in P(C)$.<br>(b) True: both $a$ and $\\{c\\}$ are elements of $A$, so $\\{a, \\{c\\}\\} \\subseteq A \\implies \\{a, \\{c\\}\\} \\in P(A)$.<br>(c) False: $A$ contains only $a, b, \\{c\\}, c$.<br>(d) False: $\\emptyset \\notin C$, so $\\{\\emptyset\\} \\notin P(C)$.<br>Answer: (a), (b).`
  },
  {
    id: 15003, displayId: "Q3", subject: "Discrete Mathematics", topic: "Set Theory", type: "MSQ", marks: 2,
    question: `Which of the following option(s) is/are correct for every set $S$? [$P(S)$ represents its power set.]`,
    options: [
      { key: "a", text: "$\\emptyset \\subseteq P(S)$" },
      { key: "b", text: "$\\emptyset \\in P(S)$" },
      { key: "c", text: "$\\{2\\} \\subseteq P(\\{2, 3\\})$" },
      { key: "d", text: "$\\{2\\} \\in P(\\{2, 3\\})$" }
    ],
    answer: ["a", "b", "d"],
    solution: `(a) True: the empty set is a subset of every set, including $P(S)$.<br>(b) True: $\\emptyset \\subseteq S \\implies \\emptyset \\in P(S)$.<br>(c) False: $2$ is not a subset of $\\{2, 3\\}$, so $2 \\notin P(\\{2, 3\\})$.<br>(d) True: $\\{2\\} \\subseteq \\{2, 3\\} \\implies \\{2\\} \\in P(\\{2, 3\\})$.<br>Answer: (a), (b), (d).`
  },
  {
    id: 15004, displayId: "Q4", subject: "Discrete Mathematics", topic: "Set Theory", type: "MSQ", marks: 2,
    question: `Let $A = \\{1, 2, 5, 8, 11, \\{3\\}\\}$. Which of the following is/are true?`,
    options: [
      { key: "a", text: "$\\{5, 1\\} \\subseteq A$" },
      { key: "b", text: "$3 \\in A$" },
      { key: "c", text: "$\\{3\\} \\in A$" },
      { key: "d", text: "$\\{\\{3\\}\\} \\subseteq A$" }
    ],
    answer: ["a", "c", "d"],
    solution: `(a) True: $5 \\in A$ and $1 \\in A$.<br>(b) False: $3$ is inside $\\{3\\}$, not directly an element of $A$.<br>(c) True: $\\{3\\}$ is explicitly an element of $A$.<br>(d) True: since $\\{3\\} \\in A$, the singleton $\\{\\{3\\}\\} \\subseteq A$.<br>Answer: (a), (c), (d).`
  },
  {
    id: 15005, displayId: "Q5", subject: "Discrete Mathematics", topic: "Set Theory", type: "MSQ", marks: 2,
    question: `Let $A = \\{\\emptyset, 0, 1, \\{1\\}\\}$. Which of the following statements are true?`,
    options: [
      { key: "a", text: "$\\{0\\} \\in A$" },
      { key: "b", text: "$\\{1\\} \\in A$" },
      { key: "c", text: "$\\emptyset \\in A$" },
      { key: "d", text: "$\\{\\emptyset, \\{\\emptyset\\}\\} \\in P(A)$" }
    ],
    answer: ["b", "c"],
    solution: `(a) False: $0 \\in A$, not $\\{0\\}$.<br>(b) True: $\\{1\\}$ is an element of $A$.<br>(c) True: $\\emptyset$ is an element of $A$.<br>(d) False: $\\{\\emptyset\\} \\notin A$, so $\\{\\emptyset, \\{\\emptyset\\}\\} \\not\\subseteq A$.<br>Answer: (b), (c).`
  },
  {
    id: 15006, displayId: "Q6", subject: "Discrete Mathematics", topic: "Set Theory", type: "MSQ", marks: 2,
    question: `Which of the following statements is/are true?`,
    options: [
      { key: "a", text: "$\\{2\\} \\in \\{2, \\{2\\}\\}$" },
      { key: "b", text: "$2 \\in \\{2, \\{2\\}\\}$" },
      { key: "c", text: "$\\{2\\} \\subseteq \\{2, \\{2\\}\\}$" },
      { key: "d", text: "$\\{2, \\{2\\}\\} \\in \\{2, \\{2\\}\\}$" }
    ],
    answer: ["a", "b", "c"],
    solution: `The set $S = \\{2, \\{2\\}\\}$ has elements $2$ and $\\{2\\}$. Thus (a) and (b) are true. Since $2 \\in S$, $\\{2\\} \\subseteq S$, so (c) is true. No set is an element of itself here, so (d) is false.<br>Answer: (a), (b), (c).`
  },
  {
    id: 15007, displayId: "Q7", subject: "Discrete Mathematics", topic: "Set Theory", type: "MSQ", marks: 2,
    question: `Which of the following statements is/are <strong>false</strong>?`,
    options: [
      { key: "a", text: "$\\{1, 2\\} \\subseteq \\{\\{1, 2, 3\\}\\}$" },
      { key: "b", text: "$\\{\\{1, 2\\}\\} \\subseteq \\{\\{1, 2, 3\\}\\}$" },
      { key: "c", text: "$\\{\\{1, 2\\}\\} \\subseteq \\{\\{1, 2\\}, 3\\}$" },
      { key: "d", text: "$\\{1, 2\\} \\in \\{\\{1, 2\\}\\}$" }
    ],
    answer: ["a", "b"],
    solution: `(a) False: neither $1$ nor $2$ is an element of $\\{\\{1, 2, 3\\}\\}$.<br>(b) False: $\\{1, 2\\} \\notin \\{\\{1, 2, 3\\}\\}$.<br>(c) True: $\\{1, 2\\}$ is an element of $\\{\\{1, 2\\}, 3\\}$.<br>(d) True: $\\{1, 2\\}$ is the element of $\\{\\{1, 2\\}\\}$.<br>Answer: (a), (b).`
  },
  {
    id: 15008, displayId: "Q8", subject: "Discrete Mathematics", topic: "Set Theory", type: "MSQ", marks: 2,
    question: `Given $A = \\{1, 2, 9\\}$ and $B = \\{2, 5, 6, 8\\}$, which of the following is/are <strong>false</strong>?`,
    options: [
      { key: "a", text: "$\\{1, 2, 5\\} \\subset (A - B)$" },
      { key: "b", text: "$(A \\cap B) \\subset P(B)$" },
      { key: "c", text: "$(A - B) \\in P(A)$" },
      { key: "d", text: "$\\{\\emptyset\\} \\subset P(A)$" }
    ],
    answer: ["a", "b"],
    solution: `$A - B = \\{1, 9\\}$ and $A \\cap B = \\{2\\}$.<br>(a) False: $\\{1, 2, 5\\} \\not\\subset \\{1, 9\\}$.<br>(b) False: $2$ is not a subset of $B$, so $\\{2\\} \\not\\subset P(B)$.<br>(c) True: $A - B \\subseteq A \\implies (A - B) \\in P(A)$.<br>(d) True: $\\emptyset \\in P(A)$ and $|P(A)| = 8 > 1$, so $\\{\\emptyset\\} \\subset P(A)$.<br>Answer: (a), (b).`
  },
  {
    id: 15009, displayId: "Q9", subject: "Discrete Mathematics", topic: "Set Theory", type: "MSQ", marks: 2,
    question: `Which of the following statements is/are true?`,
    options: [
      { key: "a", text: "$1 \\in \\{1\\}$" },
      { key: "b", text: "$\\{1\\} \\in \\{1, 2\\}$" },
      { key: "c", text: "$\\{1, 2\\} \\subseteq \\{1, 2, \\{3\\}\\}$" },
      { key: "d", text: "$\\{\\{1, 2, 3\\}, 2, 3\\} \\supseteq \\{1, 2\\}$" }
    ],
    answer: ["a", "c"],
    solution: `(a) True.<br>(b) False: $\\{1\\}$ is a subset, not an element, of $\\{1, 2\\}$.<br>(c) True: both $1$ and $2$ belong to $\\{1, 2, \\{3\\}\\}$.<br>(d) False: $1 \\notin \\{\\{1, 2, 3\\}, 2, 3\\}$.<br>Answer: (a), (c).`
  },
  {
    id: 15010, displayId: "Q10", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `If $U = \\{1, 2, 3\\}$ and $A = \\{1, 2\\}$, then $[P(A)]^c$ is equal to (given $[P(A)]^c = P(U) - P(A)$):`,
    options: [
      { key: "a", text: "$\\{\\{3\\}, \\{2, 3\\}, \\{1, 3\\}, \\{1, 2\\}, \\emptyset\\}$" },
      { key: "b", text: "$\\{\\{3\\}, \\{2, 3\\}, \\{1, 3\\}, \\{1, 2, 3\\}\\}$" },
      { key: "c", text: "$\\{\\{3\\}, \\{2, 3\\}, \\{1, 3\\}, \\{1, 2, 3\\}, \\emptyset\\}$" },
      { key: "d", text: "$\\{\\{3\\}, \\{2, 3\\}, \\{1, 3\\}, \\{1, 2\\}\\}$" }
    ],
    answer: "b",
    solution: `$P(U)$ has $2^3 = 8$ subsets and $P(A) = \\{\\emptyset, \\{1\\}, \\{2\\}, \\{1, 2\\}\\}$ has $4$ subsets. The remaining subsets are those containing $3$: $\\{\\{3\\}, \\{1, 3\\}, \\{2, 3\\}, \\{1, 2, 3\\}\\}$.<br>Answer: (b).`
  },
  {
    id: 15011, displayId: "Q11", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Let $A$ and $B$ be subsets of a universal set $U$. The expression $(A \\cup B) \\cup (U - A)$ simplifies to:`,
    options: [
      { key: "a", text: "$A$" },
      { key: "b", text: "$A \\cup B$" },
      { key: "c", text: "$\\emptyset$" },
      { key: "d", text: "$U$" }
    ],
    answer: "d",
    solution: `$(A \\cup B) \\cup A^c = (A \\cup A^c) \\cup B = U \\cup B = U$.<br>Answer: (d).`
  },
  {
    id: 15012, displayId: "Q12", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Let $A$ and $B$ be subsets of a universal set $U$. The expression $(A \\cap B) \\cap (U - A)$ simplifies to:`,
    options: [
      { key: "a", text: "$A$" },
      { key: "b", text: "$A \\cup B$" },
      { key: "c", text: "$\\emptyset$" },
      { key: "d", text: "$U$" }
    ],
    answer: "c",
    solution: `$(A \\cap B) \\cap A^c = (A \\cap A^c) \\cap B = \\emptyset \\cap B = \\emptyset$.<br>Answer: (c).`
  },
  {
    id: 15013, displayId: "Q13", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Let $A$ and $B$ be subsets of a universal set $U$. The expression $(A \\cap B) \\cup (U - A)$ simplifies to:`,
    options: [
      { key: "a", text: "$A \\cup B$" },
      { key: "b", text: "$A' \\cup B$" },
      { key: "c", text: "$\\emptyset$" },
      { key: "d", text: "$U$" }
    ],
    answer: "b",
    solution: `$(A \\cap B) \\cup A' = (A \\cup A') \\cap (B \\cup A') = U \\cap (A' \\cup B) = A' \\cup B$.<br>Answer: (b).`
  },
  {
    id: 15014, displayId: "Q14", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Let $A$ and $B$ be subsets of a universal set $U$. The expression $A \\cap (B \\cup (U - A))$ simplifies to:`,
    options: [
      { key: "a", text: "$A \\cap B$" },
      { key: "b", text: "$A \\cup B$" },
      { key: "c", text: "$\\emptyset$" },
      { key: "d", text: "$U$" }
    ],
    answer: "a",
    solution: `$A \\cap (B \\cup A^c) = (A \\cap B) \\cup (A \\cap A^c) = (A \\cap B) \\cup \\emptyset = A \\cap B$.<br>Answer: (a).`
  },
  {
    id: 15015, displayId: "Q15", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Let $A$ and $B$ be subsets of a universal set $U$. The expression $A \\cup (B \\cap (U - A))$ simplifies to:`,
    options: [
      { key: "a", text: "$A \\cap B$" },
      { key: "b", text: "$A \\cup B$" },
      { key: "c", text: "$\\emptyset$" },
      { key: "d", text: "$U$" }
    ],
    answer: "b",
    solution: `$A \\cup (B \\cap A^c) = (A \\cup B) \\cap (A \\cup A^c) = (A \\cup B) \\cap U = A \\cup B$.<br>Answer: (b).`
  },
  {
    id: 15016, displayId: "Q16", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Let $A$ and $B$ be subsets of a universal set $U$. The expression $(A \\cup B) \\cap (A \\cup (U - B))$ simplifies to:`,
    options: [
      { key: "a", text: "$A \\cap B$" },
      { key: "b", text: "$A \\cup B$" },
      { key: "c", text: "$A$" },
      { key: "d", text: "$B$" }
    ],
    answer: "c",
    solution: `By distributivity: $A \\cup (B \\cap B^c) = A \\cup \\emptyset = A$.<br>Answer: (c).`
  },
  {
    id: 15017, displayId: "Q17", subject: "Discrete Mathematics", topic: "Set Theory", type: "MSQ", marks: 2,
    question: `Let $U$ be the universal set such that $A, B, X, Y \\subseteq U$. If $A = \\{x : x \\text{ is a multiple of } 3\\}$ and $B = \\{x : x \\text{ is a multiple of } 5\\}$, then which of the following statement(s) is/are true? (Assume $\\overline{A}$ represents complement of $A$.)`,
    options: [
      { key: "a", text: "$(A - B)$ is equivalent to $(A \\cap \\overline{B})$" },
      { key: "b", text: "$\\overline{A} \\cap \\overline{B}$ = Complement of the set $X$, where $X = \\{x : x \\text{ is a multiple of } 3 \\text{ or } 5\\}$" },
      { key: "c", text: "$A \\cap B = X = \\{x : x \\text{ is a multiple of } 3 \\text{ and } 5\\}$" },
      { key: "d", text: "None of the above" }
    ],
    answer: ["a", "b", "c"],
    solution: `(a) True: by definition $A - B = A \\cap \\overline{B}$.<br>(b) True: by De Morgan's law $\\overline{A} \\cap \\overline{B} = \\overline{A \\cup B}$.<br>(c) True: intersection corresponds to "and", so multiples of both 3 and 5.<br>Answer: (a), (b), (c).`
  },
  {
    id: 15018, displayId: "Q18", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Let $A = \\{1, 2, 3, 4\\}$ and $B = \\{2, 3, 4, 5, 6\\}$. Then $(A \\cap B) - A$ is equal to:`,
    options: [
      { key: "a", text: "$\\{2, 3, 4\\}$" },
      { key: "b", text: "$\\{1, 2, 3\\}$" },
      { key: "c", text: "$\\{5, 6\\}$" },
      { key: "d", text: "$\\{\\}$" }
    ],
    answer: "d",
    solution: `Since $A \\cap B \\subseteq A$, removing all elements of $A$ yields the empty set $\\{\\}$.<br>Answer: (d).`
  },
  {
    id: 15019, displayId: "Q19", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `The smallest set $A$ such that $A \\cup \\{1, 2\\} = \\{1, 2, 3, 5, 9\\}$ is:`,
    options: [
      { key: "a", text: "$\\{2, 3, 5\\}$" },
      { key: "b", text: "$\\{3, 5, 9\\}$" },
      { key: "c", text: "$\\{1, 2, 5, 9\\}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `$A$ must contain all elements in $\\{1, 2, 3, 5, 9\\} - \\{1, 2\\} = \\{3, 5, 9\\}$, and to be smallest it should contain nothing else.<br>Answer: (b).`
  },
  {
    id: 15020, displayId: "Q20", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Suppose that $A \\cup B = \\{1, 2, 3, 4, 5, 6, 7, 8\\}$, $A - B = \\{1, 4, 8\\}$, and $B - A = \\{3, 6\\}$. Then $(A \\cap B)$ is equal to:`,
    options: [
      { key: "a", text: "$\\{2, 4, 6\\}$" },
      { key: "b", text: "$\\{2, 5, 7\\}$" },
      { key: "c", text: "$\\{3, 6, 7\\}$" },
      { key: "d", text: "$\\{1, 4, 7, 8\\}$" }
    ],
    answer: "b",
    solution: `$A \\cap B = (A \\cup B) - ((A - B) \\cup (B - A)) = \\{1, 2, 3, 4, 5, 6, 7, 8\\} - \\{1, 3, 4, 6, 8\\} = \\{2, 5, 7\\}$.<br>Answer: (b).`
  },
  {
    id: 15021, displayId: "Q21", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Which of the following is equal to $(A \\cap B) \\cup (A \\cap B^c)$?`,
    options: [
      { key: "a", text: "$A \\cap B^c$" },
      { key: "b", text: "$A \\cap (B \\cup C)$" },
      { key: "c", text: "$A$" },
      { key: "d", text: "$A \\cup (B \\cap C)$" }
    ],
    answer: "c",
    solution: `By distributivity: $A \\cap (B \\cup B^c) = A \\cap U = A$.<br>Answer: (c).`
  },
  {
    id: 15022, displayId: "Q22", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `For any sets $A$ and $B$, $A \\cup (A \\oplus B)$ is equal to:`,
    options: [
      { key: "a", text: "$A \\cup B$" },
      { key: "b", text: "$A \\cap B$" },
      { key: "c", text: "$A - B$" },
      { key: "d", text: "$B - A$" }
    ],
    answer: "a",
    solution: `$A \\oplus B = (A - B) \\cup (B - A)$. Therefore $A \\cup (A \\oplus B) = A \\cup (B - A) = A \\cup B$.<br>Answer: (a).`
  },
  {
    id: 15023, displayId: "Q23", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `If $A$ and $B$ are any two sets, then $A \\cap (A \\cup B)$ is equal to:`,
    options: [
      { key: "a", text: "$A$" },
      { key: "b", text: "$B$" },
      { key: "c", text: "$A^c$" },
      { key: "d", text: "$B^c$" }
    ],
    answer: "a",
    solution: `By the absorption law, $A \\cap (A \\cup B) = A$.<br>Answer: (a).`
  },
  {
    id: 15024, displayId: "Q24", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `If $A, B,$ and $C$ are any three sets, then $A - (B \\cup C)$ is equal to:`,
    options: [
      { key: "a", text: "$(A - B) \\cup (A - C)$" },
      { key: "b", text: "$(A - B) \\cup C$" },
      { key: "c", text: "$(A - B) \\cap (A - C)$" },
      { key: "d", text: "$(A - B) \\cap C$" }
    ],
    answer: "c",
    solution: `By De Morgan's law: $A \\cap (B \\cup C)^c = A \\cap (B^c \\cap C^c) = (A \\cap B^c) \\cap (A \\cap C^c) = (A - B) \\cap (A - C)$.<br>Answer: (c).`
  },
  {
    id: 15025, displayId: "Q25", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `If $X$ and $Y$ are two sets, then $X \\cap (X \\cup Y)^c$ equals:`,
    options: [
      { key: "a", text: "$X$" },
      { key: "b", text: "$Y$" },
      { key: "c", text: "$\\emptyset$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `$X \\cap (X^c \\cap Y^c) = (X \\cap X^c) \\cap Y^c = \\emptyset$.<br>Answer: (c).`
  },
  {
    id: 15026, displayId: "Q26", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Let $X = \\overline{A} \\cup B$ and $Y = \\overline{\\overline{A \\cup \\overline{B}}}$. Then which of the following is true?`,
    options: [
      { key: "a", text: "$X = Y$" },
      { key: "b", text: "$X \\subseteq Y$" },
      { key: "c", text: "$Y \\subseteq X$" },
      { key: "d", text: "$X$ and $Y$ are disjoint" }
    ],
    answer: "c",
    solution: `Notice $Y = \\overline{\\overline{A \\cup \\overline{B}}} = A \\cup \\overline{B}$ in the printed expression, wait — actually let's check the overbar in the PDF: $X = \\overline{A} \\cup B$ and $Y = \\overline{\\overline{A} \\cup \\overline{B}} = A \\cap B$! Indeed, every element of $A \\cap B$ is in $B \\subseteq \\overline{A} \\cup B = X$, so $Y \\subseteq X$.<br>Answer: (c).`
  },
  {
    id: 15027, displayId: "Q27", subject: "Discrete Mathematics", topic: "Set Theory", type: "MSQ", marks: 2,
    question: `Let $A = \\{2, 3, 4, 5\\}$, $B = \\{1, 3, 5, 8\\}$, and $C = \\{1, 2, 3, 4, 7\\}$. Which of the following statements are true?`,
    options: [
      { key: "a", text: "$A \\cup (B - C) = \\{5\\}$" },
      { key: "b", text: "$(A \\cap B) \\cup C = \\{1, 2, 3, 4, 5, 7\\}$" },
      { key: "c", text: "$(A \\cup C) - (B \\cup C) = \\emptyset$" },
      { key: "d", text: "$(B - A) - C = \\{8\\}$" }
    ],
    answer: ["b", "c", "d"],
    solution: `(a) False: $B - C = \\{5, 8\\}$, so $A \\cup (B - C) = \\{2, 3, 4, 5, 8\\}$.<br>(b) True: $A \\cap B = \\{3, 5\\}$, union with $C$ gives $\\{1, 2, 3, 4, 5, 7\\}$.<br>(c) True: $A \\cup C = \\{1, 2, 3, 4, 5, 7\\} \\subseteq \\{1, 2, 3, 4, 5, 7, 8\\} = B \\cup C$.<br>(d) True: $B - A = \\{1, 8\\}$, and $\\{1, 8\\} - C = \\{8\\}$.<br>Answer: (b), (c), (d).`
  },
  {
    id: 15028, displayId: "Q28", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `For two events $A$ and $B$, which of the following is the simplified expression of $(A \\cap B) \\cup (A \\cap B') \\cup (A' \\cap B)$?`,
    options: [
      { key: "a", text: "$A \\cap B$" },
      { key: "b", text: "$A \\cup B$" },
      { key: "c", text: "$A' \\cap B'$" },
      { key: "d", text: "$A \\cap B'$" }
    ],
    answer: "b",
    solution: `$(A \\cap B) \\cup (A \\cap B') = A$, so the expression simplifies to $A \\cup (A' \\cap B) = A \\cup B$.<br>Answer: (b).`
  },
  {
    id: 15029, displayId: "Q29", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Let $U$ be the universal set and $A \\cup B \\cup C = U$. Then $[(A - B) \\cup (B - C) \\cup (C - A)]$ equals:`,
    options: [
      { key: "a", text: "$A \\cup B \\cup C$" },
      { key: "b", text: "$A \\cap B \\cap C$" },
      { key: "c", text: "$A \\cup (B \\cap C)$" },
      { key: "d", text: "$(A \\cap B \\cap C)^c$" }
    ],
    answer: "d",
    solution: `An element of $U$ belongs to none of $(A - B), (B - C), (C - A)$ iff it belongs to all three of $A, B, C$ (since $A \\cup B \\cup C = U$). Thus the union equals $U - (A \\cap B \\cap C) = (A \\cap B \\cap C)^c$.<br>Answer: (d).`
  },
  {
    id: 15030, displayId: "Q30", subject: "Discrete Mathematics", topic: "Set Theory", type: "MSQ", marks: 2,
    question: `The set $(A \\cup B \\cup C) \\cap (A \\cap B' \\cap C)$ equals:`,
    options: [
      { key: "a", text: "$B \\cap C'$" },
      { key: "b", text: "$(A \\cap C) - B$" },
      { key: "c", text: "$A \\cap B' \\cap C$" },
      { key: "d", text: "$A \\cup C$" }
    ],
    answer: ["b", "c"],
    solution: `Since $A \\cap B' \\cap C \\subseteq A \\cup B \\cup C$, the intersection is simply $A \\cap B' \\cap C$, which is also written as $(A \\cap C) - B$.<br>Answer: (b), (c).`
  },
  {
    id: 15031, displayId: "Q31", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 2,
    question: `The set $(A \\cup B \\cup C) \\cap (A \\cap B' \\cap C')' \\cap C'$ is equal to:`,
    options: [
      { key: "a", text: "$B \\cap C'$" },
      { key: "b", text: "$A \\cap C$" },
      { key: "c", text: "$B \\cup C'$" },
      { key: "d", text: "$A \\cap C'$" }
    ],
    answer: "a",
    solution: `First $(A \\cup B \\cup C) \\cap C' = (A \\cup B) \\cap C'$. Next, $(A \\cap B' \\cap C')' = A' \\cup B \\cup C$. Intersecting with $C'$ gives $(A' \\cup B) \\cap C'$. Finally, $(A \\cup B) \\cap (A' \\cup B) \\cap C' = B \\cap C'$.<br>Answer: (a).`
  },
  {
    id: 15032, displayId: "Q32", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `The set $(B^c \\cup (B^c - A))^c$ is equal to:`,
    options: [
      { key: "a", text: "$A$" },
      { key: "b", text: "$B$" },
      { key: "c", text: "$B^c$" },
      { key: "d", text: "$A \\cup B$" }
    ],
    answer: "b",
    solution: `Since $B^c - A \\subseteq B^c$, we have $B^c \\cup (B^c - A) = B^c$. Taking the complement gives $(B^c)^c = B$.<br>Answer: (b).`
  },
  {
    id: 15033, displayId: "Q33", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `The shaded set in the Venn diagram (overlapping regions of circles $A$ and $B$, and overlapping regions of circles $B$ and $C$) represents:`,
    options: [
      { key: "a", text: "$(A \\cap B) \\cap (B \\cup C)$" },
      { key: "b", text: "$(A \\cap B) \\cup (B \\cap C)$" },
      { key: "c", text: "$(A \\cap C) \\cup (B \\cap C)$" },
      { key: "d", text: "$(\\overline{A} \\cap B) \\cup C$" }
    ],
    answer: "b",
    solution: `The shaded region covers the entire intersection $A \\cap B$ together with the entire intersection $B \\cap C$, which is $(A \\cap B) \\cup (B \\cap C)$.<br>Answer: (b).`
  },
  {
    id: 15034, displayId: "Q34", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `In the Venn diagram with three overlapping circles $A, B, C$, the point $x$ lies inside $A$ and outside both $B$ and $C$ (i.e., $x \\in A \\cap \\overline{B} \\cap \\overline{C}$). Which of the following is true?`,
    options: [
      { key: "a", text: "$x \\in (A \\cap \\overline{C}) \\cup (B \\cap C)$" },
      { key: "b", text: "$x \\in (A \\cup B) \\cap (\\overline{A} \\cup C)$" },
      { key: "c", text: "$x \\in (A \\cap \\overline{C}) \\cap (B \\cap C)$" },
      { key: "d", text: "$x \\in (A \\cap C) \\cup (\\overline{B} \\cap C)$" }
    ],
    answer: "a",
    solution: `Since $x \\in A$ and $x \\notin C$, we have $x \\in A \\cap \\overline{C}$, so $x \\in (A \\cap \\overline{C}) \\cup (B \\cap C)$.<br>Answer: (a).`
  },
  {
    id: 15035, displayId: "Q35", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 2,
    question: `Consider the Venn diagram for sets $A, B, C$ where the number of elements in each indicated region is: $|A \\text{ only}| = 1$, $|A \\cap B - C| = 2$, $|B \\text{ only}| = 4$, $|A \\cap C - B| = 8$, $|A \\cap B \\cap C| = 16$, $|B \\cap C - A| = 32$, $|C \\text{ only}| = 64$. Let $F = B \\cap \\overline{(A \\cap C)}$. What is the cardinality of $F$?`,
    options: [
      { key: "a", text: "54" },
      { key: "b", text: "58" },
      { key: "c", text: "38" },
      { key: "d", text: "34" }
    ],
    answer: "c",
    solution: `$B$ contains regions with counts $2, 4, 16, 32$ (total $54$). Removing $A \\cap B \\cap C$ (count $16$) gives $|F| = 54 - 16 = 38$.<br>Answer: (c).`
  },
  {
    id: 15036, displayId: "Q36", subject: "Discrete Mathematics", topic: "Set Theory", type: "MSQ", marks: 2,
    question: `In the three-circle Venn diagram ($A, B, C$), the point $x$ lies in the region inside both $A$ and $B$, and outside $C$. Which of the following is/are true?`,
    options: [
      { key: "a", text: "$x \\in A \\cap B'$" },
      { key: "b", text: "$x \\in A \\cap B$" },
      { key: "c", text: "$x \\in (A \\cup B) \\cap C'$" },
      { key: "d", text: "$x \\in (A \\cap B) \\cap C'$" }
    ],
    answer: ["b", "c", "d"],
    solution: `Since $x \\in A$, $x \\in B$, and $x \\notin C$: (a) is false, while (b) $A \\cap B$, (c) $(A \\cup B) \\cap C'$, and (d) $(A \\cap B) \\cap C'$ all contain $x$.<br>Answer: (b), (c), (d).`
  },
  {
    id: 15037, displayId: "Q37", subject: "Discrete Mathematics", topic: "Set Theory", type: "MSQ", marks: 2,
    question: `In the Venn diagram where $C \\subset B$, circles $A$ and $B$ overlap, and $C$ lies completely inside $B - A$, the point $x$ is inside $A$ and outside $B$ (and hence outside $C$). Which of the following statement(s) is/are true?`,
    options: [
      { key: "a", text: "$x \\in A' \\cap B$" },
      { key: "b", text: "$x \\in A \\cap C'$" },
      { key: "c", text: "$x \\in B' \\cap A$" },
      { key: "d", text: "$x \\in B \\cap C'$" }
    ],
    answer: ["b", "c"],
    solution: `Since $x \\in A$, $x \\notin B$, and $x \\notin C$, statements (b) $x \\in A \\cap C'$ and (c) $x \\in B' \\cap A$ are true.<br>Answer: (b), (c).`
  },
  {
    id: 15038, displayId: "Q38", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `Of 25 people in a room, 15 can read and 18 can write, and 5 are illiterate (can neither read nor write). How many people can both read and write?`,
    answer: "13",
    solution: `$|R \\cup W| = 25 - 5 = 20$. By inclusion-exclusion, $|R \\cap W| = |R| + |W| - |R \\cup W| = 15 + 18 - 20 = 13$.`
  },
  {
    id: 15039, displayId: "Q39", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `Among a group of 60 people, 22 are Indian, 25 are married, and 32 are engineers. Furthermore, 15 are Indian engineers, 12 are married Indians, 10 are married engineers, and 6 are married Indian engineers. How many in total are either Indian, married, or an engineer?`,
    answer: "48",
    solution: `$|I \\cup M \\cup E| = 22 + 25 + 32 - (15 + 12 + 10) + 6 = 79 - 37 + 6 = 48$.`
  },
  {
    id: 15040, displayId: "Q40", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `Let sets $A, B,$ and $C$ satisfy $|A| = 10, |B| = 9, |C| = c, |A \\cap B| = 6, |A \\cap C| = 4, |B \\cap C| = 2, |A \\cap B \\cap C| = 1$, and $|A \\cup B \\cup C| = 23$. What is $|C|$?`,
    answer: "15",
    solution: `$23 = 10 + 9 + c - (6 + 4 + 2) + 1 = c + 8 \\implies c = 15$.`
  },
  {
    id: 15041, displayId: "Q41", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `Using the same data ($|A| = 10, |B| = 9, |C| = 15, |A \\cap B| = 6, |A \\cap C| = 4, |B \\cap C| = 2, |A \\cap B \\cap C| = 1, |A \\cup B \\cup C| = 23$), what is $|\\overline{A}\\,\\overline{B}\\,C|$?`,
    answer: "10",
    solution: `$|\\overline{A}\\,\\overline{B}\\,C| = |C| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C| = 15 - 4 - 2 + 1 = 10$.`
  },
  {
    id: 15042, displayId: "Q42", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 2,
    question: `Using the same data ($|A| = 10, |B| = 9, |C| = 15, |A \\cap B| = 6, |A \\cap C| = 4, |B \\cap C| = 2, |A \\cap B \\cap C| = 1, |A \\cup B \\cup C| = 23$), what is $|\\overline{A}\\,\\overline{B}\\,C \\cup A\\overline{B}\\,\\overline{C} \\cup \\overline{A}B\\overline{C}|$?`,
    answer: "13",
    solution: `This is the count of elements in exactly one set:<br>$|\\text{only } A| = 10 - 6 - 4 + 1 = 1$,<br>$|\\text{only } B| = 9 - 6 - 2 + 1 = 2$,<br>$|\\text{only } C| = 15 - 4 - 2 + 1 = 10$.<br>Total $= 1 + 2 + 10 = 13$.`
  },
  {
    id: 15043, displayId: "Q43", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Suppose $A, B, C$ are subsets of a universal set $U$ with $n(U) = 150$, $n(A) = n(B) = 2n(C) = 50$, $A \\cap B \\cap C = \\emptyset$, and $n(A \\cap B) = 2n(A \\cap C) = 2n(B \\cap C) = 10$. How many elements are in at least two of the sets $A, B,$ and $C$?`,
    options: [
      { key: "a", text: "20" },
      { key: "b", text: "85" },
      { key: "c", text: "10" },
      { key: "d", text: "25" }
    ],
    answer: "a",
    solution: `$n(A \\cap B) = 10$, $n(A \\cap C) = 5$, $n(B \\cap C) = 5$, and $n(A \\cap B \\cap C) = 0$. Since the pairwise intersections are disjoint, elements in at least two sets $= 10 + 5 + 5 = 20$.<br>Answer: (a).`
  },
  {
    id: 15044, displayId: "Q44", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Suppose $A, B,$ and $C$ are sets with $n(A) = 100, n(B) = 80, n(C) = 70, n(A \\cap B) = 20, n(B \\cap C) = 15, n(A \\cap B \\cap C) = 5$, and $n(A \\cup B \\cup C) = 190$. What is $n(A \\cap C)$?`,
    options: [
      { key: "a", text: "15" },
      { key: "b", text: "30" },
      { key: "c", text: "35" },
      { key: "d", text: "20" }
    ],
    answer: "b",
    solution: `$190 = 100 + 80 + 70 - 20 - 15 - n(A \\cap C) + 5 = 220 - n(A \\cap C) \\implies n(A \\cap C) = 30$.<br>Answer: (b).`
  },
  {
    id: 15045, displayId: "Q45", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Find $n(A \\cap B)$, given that $A$ and $B$ are subsets of $U$ with $n(U) = 52$, $n(\\overline{A} \\cap \\overline{B}) = 8$, $n(A) = 31$, and $n(\\overline{B}) = 10$.`,
    options: [
      { key: "a", text: "29" },
      { key: "b", text: "44" },
      { key: "c", text: "21" },
      { key: "d", text: "33" }
    ],
    answer: "a",
    solution: `$n(A \\cup B) = 52 - 8 = 44$, and $n(B) = 52 - 10 = 42$. Thus $n(A \\cap B) = 31 + 42 - 44 = 29$.<br>Answer: (a).`
  },
  {
    id: 15046, displayId: "Q46", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `A universal set $U$ has two disjoint subsets, $A$ and $B$, with $n(U) = 110$, $n(A) = 42$, and $n(B) = 57$. What is the value of $n(A' \\cap B')$?`,
    answer: "11",
    solution: `Since $A$ and $B$ are disjoint, $n(A \\cup B) = 42 + 57 = 99$. By De Morgan's law, $n(A' \\cap B') = n(U) - n(A \\cup B) = 110 - 99 = 11$.`
  },
  {
    id: 15047, displayId: "Q47", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `One hundred students are surveyed. Fifty say they want a room in a dorm, 55 want a meal plan at a dorm, and 35 want both. Determine how many students want neither a room nor a meal plan.`,
    answer: "30",
    solution: `$|R \\cup M| = 50 + 55 - 35 = 70$. Students wanting neither $= 100 - 70 = 30$.`
  },
  {
    id: 15048, displayId: "Q48", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `Out of 40 students, 12 enrolled for both Physics and Maths, and 22 enrolled for Maths. If every student enrolled for at least one of the two subjects, how many students enrolled for only Physics and not Maths?`,
    answer: "18",
    solution: `$|P - M| = |P \\cup M| - |M| = 40 - 22 = 18$.`
  },
  {
    id: 15049, displayId: "Q49", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `Suppose that $A, B,$ and $C$ are sets with $|A| = 7, |B| = 11, |C| = 10, |A \\cap B| = 5, |A \\cap C| = 4, |A \\cap B \\cap C| = 3$, and $|A \\cup B \\cup C| = 16$. What is $|B \\cap C|$?`,
    answer: "6",
    solution: `$16 = 7 + 11 + 10 - 5 - 4 - |B \\cap C| + 3 = 22 - |B \\cap C| \\implies |B \\cap C| = 6$.`
  },
  {
    id: 15050, displayId: "Q50", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `Suppose that $A, B,$ and $C$ are sets with $|A| = 7, |B| = 11, |C| = 10, |A \\cap B| = 5, |A \\cap C| = 4, |A \\cap B \\cap C| = 3$, and $|A \\cup B \\cup C| = 16$. What is $|C - A|$?`,
    answer: "6",
    solution: `$|C - A| = |C| - |A \\cap C| = 10 - 4 = 6$.`
  },
  {
    id: 15051, displayId: "Q51", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 2,
    question: `How many numbers between 1 and 9,00,000 (inclusive) are divisible by at least one of the numbers 6, 9, and 15?`,
    answer: "220000",
    solution: `Let $N = 900000$.<br>$\\lfloor N/6 \\rfloor = 150000$, $\\lfloor N/9 \\rfloor = 100000$, $\\lfloor N/15 \\rfloor = 60000$.<br>Pairwise LCMs: $\\text{lcm}(6,9)=18$ ($50000$), $\\text{lcm}(6,15)=30$ ($30000$), $\\text{lcm}(9,15)=45$ ($20000$).<br>Triple LCM: $\\text{lcm}(6,9,15)=90$ ($10000$).<br>Total $= 150000 + 100000 + 60000 - (50000 + 30000 + 20000) + 10000 = 220000$.`
  },
  {
    id: 15052, displayId: "Q52", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 2,
    question: `A group of 15 people are at a party. Eight are Indian, 6 are adults, and 5 like pizza. There are 4 Indians who are adults, 3 Indians who like pizza, and 3 adults who like pizza. Only 1 of the Indian pizza-lovers is an adult. How many of the children are not Indian and also do not like pizza?`,
    answer: "5",
    solution: `$|I \\cup A \\cup P| = 8 + 6 + 5 - (4 + 3 + 3) + 1 = 10$. The remaining people (neither Indian, nor adult, nor pizza-lovers) $= 15 - 10 = 5$.`
  },
  {
    id: 15053, displayId: "Q53", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `Let $S = \\{1, 2, 3, 4, 5, 6, 7\\}$. How many non-empty subsets does $S$ have?`,
    answer: "127",
    solution: `$|S| = 7$, so the number of non-empty subsets is $2^7 - 1 = 128 - 1 = 127$.`
  },
  {
    id: 15054, displayId: "Q54", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `Let $S = \\{1, 2, 3, 4, 5, 6, 7\\}$. How many non-empty subsets of $S$ consist entirely of odd numbers?`,
    answer: "15",
    solution: `The odd numbers in $S$ are $\\{1, 3, 5, 7\\}$ (4 elements). Number of non-empty subsets $= 2^4 - 1 = 15$.`
  },
  {
    id: 15055, displayId: "Q55", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `Let $S = \\{1, 2, 3, 4, 5, 6, 7\\}$. How many subsets of $S$ have exactly 4 elements?`,
    answer: "35",
    solution: `$\\binom{7}{4} = \\binom{7}{3} = \\frac{7 \\times 6 \\times 5}{6} = 35$.`
  },
  {
    id: 15056, displayId: "Q56", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `How many subsets of set $A = \\{1, 2, 3, 4, 5, 6, 7\\}$ of size 3 contain the element 1, but not the element 3?`,
    answer: "10",
    solution: `Fix $1$ in the subset and exclude $3$. We choose 2 remaining elements from $\\{2, 4, 5, 6, 7\\}$ (5 elements): $\\binom{5}{2} = 10$.`
  },
  {
    id: 15057, displayId: "Q57", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `Let $S = \\{1, 2, 3, \\ldots, 50\\}$. How many subsets of size 2 does $S$ have?`,
    answer: "1225",
    solution: `$\\binom{50}{2} = \\frac{50 \\times 49}{2} = 1225$.`
  },
  {
    id: 15058, displayId: "Q58", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `How many subsets of $\\{1, 2, 3, \\ldots, 10\\}$ contain 1 or 2, but not both?`,
    answer: "512",
    solution: `Choose either 1 or 2 (2 ways), and for each of the remaining 8 elements independently choose to include or exclude ($2^8 = 256$ ways). Total $= 2 \\times 256 = 512$.`
  },
  {
    id: 15059, displayId: "Q59", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Two finite sets have $m$ and $n$ elements respectively. The total number of subsets of the first set is 112 more than the total number of subsets of the second set. The values of $m$ and $n$ respectively are:`,
    options: [
      { key: "a", text: "5, 2" },
      { key: "b", text: "4, 7" },
      { key: "c", text: "7, 4" },
      { key: "d", text: "2, 5" }
    ],
    answer: "c",
    solution: `$2^m - 2^n = 112 = 16 \\times 7 = 2^4(2^3 - 1) = 2^7 - 2^4 \\implies m = 7, n = 4$.<br>Answer: (c).`
  },
  {
    id: 15060, displayId: "Q60", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `How many subsets of $\\{1, 2, 3, \\ldots, 10\\}$ contain two or more elements?`,
    answer: "1013",
    solution: `Total subsets $= 2^{10} = 1024$. Subtract subsets of size 0 ($1$) and size 1 ($10$): $1024 - 1 - 10 = 1013$.`
  },
  {
    id: 15061, displayId: "Q61", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 2,
    question: `How many 5-element subsets of $\\{1, 2, 3, \\ldots, 15\\}$ have an even sum?`,
    answer: "1491",
    solution: `There are 8 odd numbers and 7 even numbers. A sum of 5 numbers is even iff there are 0, 2, or 4 odd numbers:<br>$\\binom{8}{0}\\binom{7}{5} + \\binom{8}{2}\\binom{7}{3} + \\binom{8}{4}\\binom{7}{1} = (1)(21) + (28)(35) + (70)(7) = 21 + 980 + 490 = 1491$.`
  },
  {
    id: 15062, displayId: "Q62", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Set $X$ has exactly 56 subsets with 3 elements. What is the cardinality of $X$?`,
    options: [
      { key: "a", text: "16" },
      { key: "b", text: "8" },
      { key: "c", text: "10" },
      { key: "d", text: "5" }
    ],
    answer: "b",
    solution: `$\\binom{n}{3} = 56 \\implies n(n-1)(n-2) = 336 = 8 \\times 7 \\times 6 \\implies n = 8$.<br>Answer: (b).`
  },
  {
    id: 15063, displayId: "Q63", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `Let $A = \\{1, 2, \\ldots, 100\\}$. Suppose we select a subset $B$ of $A$ randomly with uniform probability. What is the probability that $B$ has an even number of elements?`,
    answer: "0.5",
    solution: `For any non-empty finite set, exactly half of its subsets have even cardinality ($2^{n-1} / 2^n = 0.5$).`
  },
  {
    id: 15064, displayId: "Q64", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `Let $A = \\{1, 2, \\ldots, 100\\}$. Suppose we select a subset $B$ of $A$ randomly with uniform probability. What is the probability that both $2$ and $99$ belong to $B$?`,
    answer: "0.25",
    solution: `Each element is included independently with probability $1/2$. So $P(2 \\in B \\text{ and } 99 \\in B) = \\frac{1}{2} \\times \\frac{1}{2} = 0.25$.`
  },
  {
    id: 15065, displayId: "Q65", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Let $A = \\{1, 2, \\ldots, 100\\}$. Suppose we select a subset $B$ of $A$ randomly with uniform probability. What is the probability that the largest element of $B$ is $50$?`,
    options: [
      { key: "a", text: "$2^{-49}$" },
      { key: "b", text: "$0.5$" },
      { key: "c", text: "$2^{-51}$" },
      { key: "d", text: "$0.25$" }
    ],
    answer: "c",
    solution: `We must include $50$ (1 choice), exclude $51, 52, \\ldots, 100$ (1 choice for 50 elements), and freely choose subsets of $\\{1, \\ldots, 49\\}$ ($2^{49}$ choices). Probability $= \\frac{2^{49}}{2^{100}} = 2^{-51}$.<br>Answer: (c).`
  },
  {
    id: 15066, displayId: "Q66", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Let $A = \\{1, 2, \\ldots, 100\\}$. Suppose we select a subset $B$ of $A$ randomly with uniform probability. What is the probability that $B$ has at most 2 elements?`,
    options: [
      { key: "a", text: "$5151 / 2^{100}$" },
      { key: "b", text: "$5050 / 2^{100}$" },
      { key: "c", text: "$5051 / 2^{100}$" },
      { key: "d", text: "$4095 / 2^{100}$" }
    ],
    answer: "c",
    solution: `Number of subsets of size $\\le 2$: $\\binom{100}{0} + \\binom{100}{1} + \\binom{100}{2} = 1 + 100 + 4950 = 5051$. Probability $= 5051 / 2^{100}$.<br>Answer: (c).`
  },
  {
    id: 15067, displayId: "Q67", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `How many subsets of $\\{1, 2, 3, \\ldots, 20\\}$ have size less than 6 and contain $1, 2, 3, 4$?`,
    answer: "17",
    solution: `Since $1, 2, 3, 4$ are already included (4 elements), the subset can have size 4 (add 0 elements: $1$ way) or size 5 (add 1 element from the remaining 16 elements: $16$ ways). Total $= 1 + 16 = 17$.`
  },
  {
    id: 15068, displayId: "Q68", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 2,
    question: `If $S = \\{x \\mid 1 \\le x \\le 20 \\text{ and } x \\in \\mathbb{N}\\}$, how many subsets of $S$ do not contain any multiple of 4, and contain only multiples of 3?`,
    answer: "31",
    solution: `Multiples of 3 in $S$ are $\\{3, 6, 9, 12, 15, 18\\}$. Excluding the multiple of 4 (which is 12) leaves $\\{3, 6, 9, 15, 18\\}$ (5 elements). Non-empty subsets containing only these $= 2^5 - 1 = 31$.`
  },
  {
    id: 15069, displayId: "Q69", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 2,
    question: `Find the number of integers in $\\{0, 1, 2, \\ldots, 1000\\}$ which are divisible by 5, 6, or 7.`,
    answer: "429",
    solution: `Since $0$ is divisible by 5, 6, and 7, we count $\\lfloor 1000/d \\rfloor + 1$ for each divisor $d$:<br>$A_5 = 201, A_6 = 167, A_7 = 143$,<br>$A_{30} = 34, A_{35} = 29, A_{42} = 24$,<br>$A_{210} = 5$.<br>Total $= (201 + 167 + 143) - (34 + 29 + 24) + 5 = 511 - 87 + 5 = 429$.`
  },
  {
    id: 15070, displayId: "Q70", subject: "Discrete Mathematics", topic: "Set Theory", type: "MSQ", marks: 2,
    question: `Which of the following is/are <strong>not</strong> a partition of the set $S = \\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\\}$?`,
    options: [
      { key: "a", text: "$\\{\\{0\\}, \\{1\\}, \\{2\\}, \\{3\\}, \\{4\\}, \\{5\\}, \\{6\\}, \\{7\\}, \\{8\\}, \\{9\\}, \\{10\\}\\}$" },
      { key: "b", text: "$\\{\\emptyset, \\{1\\}, \\{2\\}, \\{3\\}, \\{4\\}, \\{5\\}, \\{6\\}, \\{7\\}, \\{8\\}, \\{9\\}, \\{10\\}\\}$" },
      { key: "c", text: "$\\{\\{1, 2\\}, \\{3, 4\\}, \\{5, 6\\}, \\{7, 8\\}, \\{9, 10\\}\\}$" },
      { key: "d", text: "$\\{\\{1, 2\\}, \\{2, 3\\}, \\{3, 4\\}, \\{4, 5\\}, \\{5, 6\\}, \\{6, 7\\}, \\{7, 8\\}, \\{8, 9\\}, \\{9, 10\\}\\}$" }
    ],
    answer: ["b", "c", "d"],
    solution: `(a) Valid partition into singletons.<br>(b) Not a partition: contains $\\emptyset$ and misses $0$.<br>(c) Not a partition: misses $0$.<br>(d) Not a partition: misses $0$ and blocks overlap (not pairwise disjoint).<br>Answer: (b), (c), (d).`
  },
  {
    id: 15071, displayId: "Q71", subject: "Discrete Mathematics", topic: "Set Theory", type: "MSQ", marks: 2,
    question: `Which of the following collection(s) of subsets is a partition of $\\mathbb{Z}^+$ (the set of positive integers)?`,
    options: [
      { key: "a", text: "$\\{\\{n \\mid n > 5\\}, \\{n \\mid n < 5\\}\\}$" },
      { key: "b", text: "$\\{\\{n \\mid n^2 > 11\\}, \\{n \\mid n^2 < 11\\}\\}$" },
      { key: "c", text: "$\\{\\{n \\mid n \\text{ is composite}\\}, \\{n \\mid n \\text{ is prime}\\}\\}$" },
      { key: "d", text: "$\\{\\{n \\mid n \\bmod 5 = 0\\}, \\{n \\mid n \\bmod 5 \\ne 0\\}\\}$" }
    ],
    answer: ["b", "d"],
    solution: `(a) Misses $n = 5$.<br>(b) Valid: since $11$ is not a perfect square, every $n \\in \\mathbb{Z}^+$ satisfies either $n^2 > 11$ ($n \\ge 4$) or $n^2 < 11$ ($n \\in \\{1, 2, 3\\}$).<br>(c) Misses $n = 1$ (neither prime nor composite).<br>(d) Valid: every positive integer has remainder $0$ or non-zero mod $5$.<br>Answer: (b), (d).`
  },
  {
    id: 15072, displayId: "Q72", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Which of the following forms a partition of $U = \\{a, b, c, d, 1, 2, 3\\}$?`,
    options: [
      { key: "a", text: "$\\{A, B, C\\}$, where $A = \\{a, 1, 3\\}, B = \\{b, c, 2\\}, C = \\{d, 2\\}$" },
      { key: "b", text: "$\\{A, B, C\\}$, where $A = \\{a, b, c, d\\}, B = \\{1, 2, 3\\}, C = \\emptyset$" },
      { key: "c", text: "$\\{A, B, C\\}$, where $A = \\{a, 3\\}, B = \\{b, c\\}, C = \\{d, 1, 2\\}$" },
      { key: "d", text: "$\\{A, B, C\\}$, where $A = \\{a, b\\}, B = \\{c, d\\}, C = \\{1, 2\\}$" }
    ],
    answer: "c",
    solution: `In (a), $B$ and $C$ share $2$. In (b), $C = \\emptyset$. In (d), $3$ is missing. Only (c) consists of non-empty pairwise disjoint subsets whose union is $U$.<br>Answer: (c).`
  },
  {
    id: 15073, displayId: "Q73", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 2,
    question: `The number of partitions of $A = \\{a, b, c, d\\}$ with $a$ and $b$ in the same set is:`,
    options: [
      { key: "a", text: "4" },
      { key: "b", text: "5" },
      { key: "c", text: "6" },
      { key: "d", text: "7" }
    ],
    answer: "b",
    solution: `Treat $\\{a, b\\}$ as a single element. We partition 3 elements ($\\{ab\\}, c, d$). The number of partitions is the Bell number $B_3 = 5$.<br>Answer: (b).`
  },
  {
    id: 15074, displayId: "Q74", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 2,
    question: `The number of partitions of $X = \\{a, b, c, d, e, f, g\\}$ satisfying both conditions: (i) $a, b,$ and $c$ are in the same set, and (ii) $f, d,$ and $e$ are in the same set, is:`,
    options: [
      { key: "a", text: "12" },
      { key: "b", text: "5" },
      { key: "c", text: "10" },
      { key: "d", text: "15" }
    ],
    answer: "b",
    solution: `Group $\\{a, b, c\\}$ as one element and $\\{d, e, f\\}$ as one element, leaving $g$ as the third element. The number of partitions of 3 elements is $B_3 = 5$.<br>Answer: (b).`
  },
  {
    id: 15075, displayId: "Q75", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 2,
    question: `Let $U = \\{1, 2, \\ldots, 20\\}$ be the universal set. Let $A = \\{1, 2, \\ldots, 10\\}$, $B = \\{11, 12, \\ldots, 20\\}$, and $C = \\{8, 9, 10, 11, 12\\}$. What is the cardinality of $|(A \\times A) \\cup (B \\times B) \\cup (C \\times C)|$?`,
    answer: "212",
    solution: `$|A \\times A| = 100$, $|B \\times B| = 100$, $|C \\times C| = 25$.<br>$A$ and $B$ are disjoint, so $|(A \\times A) \\cap (B \\times B)| = 0$.<br>$|A \\cap C| = 3 \\implies |(A \\times A) \\cap (C \\times C)| = 3^2 = 9$.<br>$|B \\cap C| = 2 \\implies |(B \\times B) \\cap (C \\times C)| = 2^2 = 4$.<br>Total $= 100 + 100 + 25 - 9 - 4 = 212$.`
  },
  {
    id: 15076, displayId: "Q76", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 2,
    question: `Find the cardinalities of the following four sets (format: <code>i-?, ii-?, iii-?, iv-?</code>):<br>(i) $|\\{a\\} \\cap P(\\{a\\})|$<br>(ii) $|\\{\\{a\\}\\} \\cap P(\\{a, b\\})|$<br>(iii) $|P(\\{a, b\\}) \\cap P(\\{b, c\\})|$<br>(iv) $|(\\{a, b\\} \\times \\{c\\}) \\cap (\\{a\\} \\times \\{b, c\\})|$`,
    answer: "i-0, ii-1, iii-2, iv-1",
    solution: `(i) $P(\\{a\\}) = \\{\\emptyset, \\{a\\}\\}$, which does not contain $a$, so intersection is $\\emptyset$ (size $0$).<br>(ii) $\\{a\\} \\in P(\\{a, b\\})$, so intersection is $\\{\\{a\\}\\}$ (size $1$).<br>(iii) $P(\\{a, b\\}) \\cap P(\\{b, c\\}) = P(\\{b\\}) = \\{\\emptyset, \\{b\\}\\}$ (size $2$).<br>(iv) Intersection is $(\\{a, b\\} \\cap \\{a\\}) \\times (\\{c\\} \\cap \\{b, c\\}) = \\{(a, c)\\}$ (size $1$).`
  },
  {
    id: 15077, displayId: "Q77", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `Let $A = \\{x, y, z\\}$, $B = \\{1, 2\\}$, and the universal set $U = A \\times B$. Find $\\overline{C}$, where $C = \\{(x, 1), (x, 2), (z, 2)\\}$.`,
    options: [
      { key: "a", text: "$\\{(z, 1), (y, 2), (z, 2)\\}$" },
      { key: "b", text: "$\\{(z, 1), (y, 2)\\}$" },
      { key: "c", text: "$\\{(z, 2), (y, 2), (y, 1)\\}$" },
      { key: "d", text: "$\\{(z, 1), (y, 2), (y, 1)\\}$" }
    ],
    answer: "d",
    solution: `$U = \\{(x, 1), (x, 2), (y, 1), (y, 2), (z, 1), (z, 2)\\}$. Removing $C$ leaves $\\{(y, 1), (y, 2), (z, 1)\\}$.<br>Answer: (d).`
  },
  {
    id: 15078, displayId: "Q78", subject: "Discrete Mathematics", topic: "Set Theory", type: "MCQ", marks: 1,
    question: `If two sets $A$ and $B$ have 43 elements in common, then the number of elements common to both $A \\times B$ and $B \\times A$ is:`,
    options: [
      { key: "a", text: "$43^2$" },
      { key: "b", text: "$2^{43}$" },
      { key: "c", text: "$43^{43}$" },
      { key: "d", text: "$2^{86}$" }
    ],
    answer: "a",
    solution: `$(A \\times B) \\cap (B \\times A) = (A \\cap B) \\times (B \\cap A)$, so its cardinality is $|A \\cap B|^2 = 43^2$.<br>Answer: (a).`
  },
  {
    id: 15079, displayId: "Q79", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `If $A = \\{a, b, c, d\\}$ and $B = \\{\\emptyset\\}$, then $|A \\times B|$ is equal to:`,
    answer: "4",
    solution: `$|A| = 4$ and $|B| = |\\{\\emptyset\\}| = 1$, so $|A \\times B| = 4 \\times 1 = 4$.`
  },
  {
    id: 15080, displayId: "Q80", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `If $A = \\emptyset$ and $B = \\{\\emptyset\\}$, then $|P(P(A \\times B))|$ is equal to:`,
    answer: "2",
    solution: `$A \\times B = \\emptyset \\implies |A \\times B| = 0 \\implies |P(A \\times B)| = 2^0 = 1 \\implies |P(P(A \\times B))| = 2^1 = 2$.`
  },
  {
    id: 15081, displayId: "Q81", subject: "Discrete Mathematics", topic: "Set Theory", type: "NAT", marks: 1,
    question: `Let 5 and 7 be the cardinalities of two disjoint sets $A$ and $B$ respectively. What is the value of $|P(A)| \\cdot |P(\\{\\emptyset\\})| \\cdot |P(B)|$?`,
    answer: "8192",
    solution: `$|P(A)| = 2^5$, $|P(\\{\\emptyset\\})| = 2^1$, $|P(B)| = 2^7$. Product $= 2^{5 + 1 + 7} = 2^{13} = 8192$.`
  }
];
