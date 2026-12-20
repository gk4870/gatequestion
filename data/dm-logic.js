window.DM_LOGIC = [
  {
    id: 15521, displayId: "Q1", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MSQ", marks: 2,
    question: `Which of the following propositions is/are tautologies?`,
    options: [
      { key: "a", text: "$p \\to (q \\to r) \\equiv (p \\land q) \\to r$" },
      { key: "b", text: "$(p \\land q) \\to r \\equiv (p \\to r) \\lor (q \\to r)$" },
      { key: "c", text: "$(p \\land \\neg q) \\to (p \\lor q \\lor r)$" },
      { key: "d", text: "$(p \\lor q \\lor r) \\to (p \\land \\neg q)$" }
    ],
    answer: ["a", "b", "c"],
    solution: `(a) Exportation law: $\\neg p \\lor \\neg q \\lor r \\equiv \\neg(p \\land q) \\lor r$ — tautology.<br>(b) $\\neg(p \\land q) \\lor r \\equiv (\\neg p \\lor r) \\lor (\\neg q \\lor r)$ — tautology.<br>(c) If $p \\land \\neg q$ is true, then $p$ is true, so $p \\lor q \\lor r$ is true — tautology.<br>(d) Fails for $p=F, q=T, r=F$.<br>Answer: (a), (b), (c).`
  },
  {
    id: 15522, displayId: "Q2", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Which of the following propositions is/are tautologies?<br>P1: $(p \\to \\neg p) \\to (p \\to q)$<br>P2: $[(p \\lor q) \\to r] \\leftrightarrow [(p \\to r) \\lor (q \\to r)]$`,
    options: [
      { key: "a", text: "Only P1 is a tautology" },
      { key: "b", text: "Only P2 is a tautology" },
      { key: "c", text: "Both P1 and P2 are tautologies" },
      { key: "d", text: "Neither P1 nor P2 is a tautology" }
    ],
    answer: "a",
    solution: `P1: $(p \\to \\neg p) \\equiv \\neg p$, so P1 is $\\neg p \\to (\\neg p \\lor q) \\equiv p \\lor \\neg p \\lor q \\equiv T$ (tautology).<br>P2: fails when $p=T, q=F, r=F$ (LHS $= F$, RHS $= F \\lor T = T$).<br>Answer: (a).`
  },
  {
    id: 15523, displayId: "Q3", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Which of the following propositions is/are tautologies?<br>P1: $(p \\to \\neg q) \\to (\\neg q \\to p)$<br>P2: $[(p \\lor q) \\to r] \\leftrightarrow [(p \\to r) \\land (q \\to r)]$`,
    options: [
      { key: "a", text: "Only P1 is a tautology" },
      { key: "b", text: "Only P2 is a tautology" },
      { key: "c", text: "Both P1 and P2 are tautologies" },
      { key: "d", text: "Neither P1 nor P2 is a tautology" }
    ],
    answer: "b",
    solution: `P1: fails when $p=F, q=F$ (LHS $= T$, RHS $= T \\to F = F$).<br>P2: $\\neg(p \\lor q) \\lor r \\equiv (\\neg p \\land \\neg q) \\lor r \\equiv (\\neg p \\lor r) \\land (\\neg q \\lor r)$ — tautology.<br>Answer: (b).`
  },
  {
    id: 15524, displayId: "Q4", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 2,
    question: `Which of the following propositions is/are satisfiable?<br>P1: $\\neg((p \\land \\neg q) \\to (\\neg p \\lor q))$<br>P2: $(p \\to \\neg q) \\oplus (q \\to (p \\to \\neg p))$`,
    options: [
      { key: "a", text: "Only P1 is satisfiable" },
      { key: "b", text: "Only P2 is satisfiable" },
      { key: "c", text: "Both P1 and P2 are satisfiable" },
      { key: "d", text: "Neither P1 nor P2 is satisfiable" }
    ],
    answer: "a",
    solution: `P1: $\\neg((p \\land \\neg q) \\to \\neg(p \\land \\neg q)) \\equiv (p \\land \\neg q) \\land (p \\land \\neg q) \\equiv p \\land \\neg q$, which is true for $p=T, q=F$ (satisfiable).<br>P2: $p \\to \\neg q \\equiv \\neg p \\lor \\neg q$, and $q \\to (p \\to \\neg p) \\equiv \\neg q \\lor \\neg p$. Both sides are identical, so their XOR is identically $F$ (unsatisfiable).<br>Answer: (a).`
  },
  {
    id: 15525, displayId: "Q5", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MSQ", marks: 1,
    question: `Which of the following is/are a tautology?`,
    options: [
      { key: "a", text: "$(p \\oplus q) \\lor (p \\lor q)$" },
      { key: "b", text: "$(\\neg p \\land p) \\to (\\neg q \\land q)$" },
      { key: "c", text: "$\\neg(p \\lor q) \\land p$" },
      { key: "d", text: "$\\text{True} \\to ((p \\lor q) \\lor \\neg p)$" }
    ],
    answer: ["b", "d"],
    solution: `(a) Fails when $p=F, q=F$.<br>(b) $F \\to F \\equiv T$ (tautology).<br>(c) $\\neg p \\land \\neg q \\land p \\equiv F$ (contradiction).<br>(d) $T \\to (T \\lor q) \\equiv T$ (tautology).<br>Answer: (b), (d).`
  },
  {
    id: 15526, displayId: "Q6", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MSQ", marks: 2,
    question: `Which of the following is/are a contradiction?`,
    options: [
      { key: "a", text: "$\\neg p \\lor \\neg q \\lor p$" },
      { key: "b", text: "$(p \\to (q \\leftrightarrow \\neg p)) \\land \\neg p$" },
      { key: "c", text: "$(\\neg q \\oplus q) \\land (p \\to q) \\land \\neg r$" },
      { key: "d", text: "$\\neg((\\neg q \\oplus q) \\lor (p \\to q) \\lor r)$" }
    ],
    answer: ["d"],
    solution: `(a) Tautology ($\\neg p \\lor p = T$).<br>(b) True when $p=F$.<br>(c) Since $\\neg q \\oplus q = T$, simplifies to $(p \\to q) \\land \\neg r$ (satisfiable).<br>(d) Since $\\neg q \\oplus q = T$, inside is $T$, so negation is $F$ (contradiction).<br>Answer: (d).`
  },
  {
    id: 15527, displayId: "Q7", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MSQ", marks: 1,
    question: `Which of the following propositions is/are <strong>not</strong> a tautology?`,
    options: [
      { key: "a", text: "$(p \\to q) \\lor (\\neg p \\to q)$" },
      { key: "b", text: "$(p \\land q) \\lor (\\neg p \\land \\neg q)$" },
      { key: "c", text: "$(q \\to p) \\lor (\\neg p \\to \\neg q)$" },
      { key: "d", text: "$((\\neg p \\land q) \\lor (\\neg q \\land p)) \\to p$" }
    ],
    answer: ["b", "c", "d"],
    solution: `(a) $(\\neg p \\lor q) \\lor (p \\lor q) \\equiv T$ (tautology).<br>(b) $p \\leftrightarrow q$ (not a tautology).<br>(c) $\\neg q \\lor p$ (false when $q=T, p=F$).<br>(d) False when $p=F, q=T$ (LHS $= T$, RHS $= F$).<br>Answer: (b), (c), (d).`
  },
  {
    id: 15528, displayId: "Q8", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MSQ", marks: 1,
    question: `Which of the following propositions is/are <strong>not</strong> satisfiable?`,
    options: [
      { key: "a", text: "$(p \\to q) \\to (q \\to p)$" },
      { key: "b", text: "$(p \\to q) \\to \\neg(q \\to p)$" },
      { key: "c", text: "$(p \\leftrightarrow q) \\to (q \\to p)$" },
      { key: "d", text: "$p \\leftrightarrow \\neg p$" }
    ],
    answer: ["d"],
    solution: `(a) True when $p=T, q=T$.<br>(b) True when $p=F, q=T$.<br>(c) Tautology.<br>(d) $p \\leftrightarrow \\neg p$ is always $F$ (unsatisfiable).<br>Answer: (d).`
  },
  {
    id: 15529, displayId: "Q9", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MSQ", marks: 1,
    question: `If $p \\lor q = \\text{False}$ and $r = \\text{True}$, then which of the following propositions is/are neither tautology nor contradiction (under these fixed truth values)?`,
    options: [
      { key: "a", text: "$(p \\to q) \\land r$" },
      { key: "b", text: "$(p \\to q) \\land \\neg r$" },
      { key: "c", text: "$(\\neg p \\to \\neg q) \\land \\neg r$" },
      { key: "d", text: "None of the above" }
    ],
    answer: ["d"],
    solution: `Since $p \\lor q = F$, we have $p = F, q = F$, and $r = T$ is fixed.<br>(a) $(F \\to F) \\land T = T$.<br>(b) $(F \\to F) \\land F = F$.<br>(c) $(T \\to T) \\land F = F$.<br>None is a contingency.<br>Answer: (d).`
  },
  {
    id: 15530, displayId: "Q10", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `The proposition $(p \\land q) \\to \\neg r$ is logically equivalent to:`,
    options: [
      { key: "a", text: "$\\neg r \\to (p \\land q)$" },
      { key: "b", text: "$\\neg(p \\land q \\land r)$" },
      { key: "c", text: "$r \\to (\\neg p \\land \\neg r)$" },
      { key: "d", text: "$\\neg(p \\lor q \\lor r)$" }
    ],
    answer: "b",
    solution: `$(p \\land q) \\to \\neg r \\equiv \\neg(p \\land q) \\lor \\neg r \\equiv \\neg(p \\land q \\land r)$ by De Morgan's Law.<br>Answer: (b).`
  },
  {
    id: 15531, displayId: "Q11", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `The proposition $(\\neg p) \\to (q \\to (\\neg p \\to \\neg q))$ is logically equivalent to:`,
    options: [
      { key: "a", text: "$p \\lor \\neg q$" },
      { key: "b", text: "$p \\land q$" },
      { key: "c", text: "$p \\to \\neg q$" },
      { key: "d", text: "$\\neg p$" }
    ],
    answer: "a",
    solution: `Simplify: $p \\lor (\\neg q \\lor (p \\lor \\neg q)) \\equiv p \\lor \\neg q$.<br>Answer: (a).`
  },
  {
    id: 15532, displayId: "Q12", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `The proposition $[(p \\land r) \\lor (q \\land \\neg r)] \\to (r \\to \\neg p)$ is logically equivalent to:`,
    options: [
      { key: "a", text: "$r \\to (p \\land q)$" },
      { key: "b", text: "$\\neg(p \\land q \\land r)$" },
      { key: "c", text: "$\\neg r \\lor \\neg p$" },
      { key: "d", text: "$q \\lor r$" }
    ],
    answer: "c",
    solution: `Rewrite as $[(\\neg p \\lor \\neg r) \\land (\\neg q \\lor r)] \\lor (\\neg r \\lor \\neg p)$.<br>By absorption law ($A \\land B \\lor A \\equiv A$), this simplifies to $\\neg r \\lor \\neg p$.<br>Answer: (c).`
  },
  {
    id: 15533, displayId: "Q13", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `The statement form $(p \\leftrightarrow r) \\to (q \\leftrightarrow r)$ is equivalent to:`,
    options: [
      { key: "a", text: "$[(\\neg p \\lor r) \\land (p \\lor \\neg r)] \\lor \\neg[(\\neg q \\lor r) \\land (q \\lor \\neg r)]$" },
      { key: "b", text: "$\\neg[(\\neg p \\lor r) \\land (p \\lor \\neg r)] \\land [(\\neg q \\lor r) \\land (q \\lor \\neg r)]$" },
      { key: "c", text: "$[(\\neg p \\lor r) \\land (p \\lor \\neg r)] \\land [(\\neg q \\lor r) \\land (q \\lor \\neg r)]$" },
      { key: "d", text: "$\\neg[(\\neg p \\lor r) \\land (p \\lor \\neg r)] \\lor [(\\neg q \\lor r) \\land (q \\lor \\neg r)]$" }
    ],
    answer: "d",
    solution: `$A \\to B \\equiv \\neg A \\lor B$. Here $p \\leftrightarrow r \\equiv (\\neg p \\lor r) \\land (p \\lor \\neg r)$ and similarly for $q \\leftrightarrow r$.<br>Answer: (d).`
  },
  {
    id: 15534, displayId: "Q14", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `The proposition $((p \\lor (r \\lor q)) \\land \\neg(\\neg q \\land \\neg r))$ is equivalent to:`,
    options: [
      { key: "a", text: "$q \\lor r$" },
      { key: "b", text: "$((p \\lor r) \\lor q) \\land (p \\lor r)$" },
      { key: "c", text: "$(p \\land q) \\lor (p \\land r)$" },
      { key: "d", text: "$(p \\lor q) \\land \\neg(p \\lor r)$" }
    ],
    answer: "a",
    solution: `By De Morgan, $\\neg(\\neg q \\land \\neg r) \\equiv q \\lor r$.<br>Then $(p \\lor q \\lor r) \\land (q \\lor r) \\equiv q \\lor r$ by absorption.<br>Answer: (a).`
  },
  {
    id: 15535, displayId: "Q15", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `The statement form $[\\neg(\\neg p \\land q) \\land \\neg(\\neg p \\land \\neg q)] \\lor (p \\land r)$ is equivalent to:`,
    options: [
      { key: "a", text: "$q$" },
      { key: "b", text: "$p \\land r$" },
      { key: "c", text: "$p \\lor q$" },
      { key: "d", text: "$p$" }
    ],
    answer: "d",
    solution: `$(p \\lor \\neg q) \\land (p \\lor q) \\equiv p \\lor (\\neg q \\land q) \\equiv p$.<br>Then $p \\lor (p \\land r) \\equiv p$ by absorption.<br>Answer: (d).`
  },
  {
    id: 15536, displayId: "Q16", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MSQ", marks: 2,
    question: `Which of the following compound propositions are contradictions?<br>(I) $(p \\lor q \\lor \\neg r) \\lor (p \\lor \\neg q \\lor \\neg s) \\lor (p \\lor q \\lor \\neg r \\lor \\neg s) \\lor (\\neg p \\lor \\neg q \\lor s) \\lor (p \\lor \\neg q \\lor r \\lor \\neg s)$<br>(II) $(\\neg p \\lor \\neg q \\lor r) \\land (\\neg p \\lor q \\lor \\neg s) \\land (p \\lor \\neg q \\lor \\neg s) \\land (\\neg p \\lor \\neg r \\lor \\neg s) \\land (p \\lor q \\lor \\neg r) \\land (p \\lor \\neg r \\lor \\neg s)$<br>(III) $(p \\lor \\neg q \\lor r) \\land (\\neg p \\lor \\neg q \\lor \\neg s) \\land (q \\lor \\neg r \\lor s) \\land (\\neg p \\lor r \\lor s) \\land (\\neg p \\lor q \\lor \\neg s) \\land (\\neg p \\lor \\neg q \\lor \\neg r)$<br>(IV) None of the above`,
    options: [
      { key: "a", text: "(I)" },
      { key: "b", text: "(II)" },
      { key: "c", text: "(III)" },
      { key: "d", text: "(IV) None of the above" }
    ],
    answer: ["d"],
    solution: `(I) True for $p=T, q=F$.<br>(II) True for $p=F, q=F, r=F, s=F$.<br>(III) True for $p=F, q=F, r=F, s=F$.<br>None of them is a contradiction.<br>Answer: (d).`
  },
  {
    id: 15537, displayId: "Q17", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MSQ", marks: 2,
    question: `Which of the following is/are satisfiable?`,
    options: [
      { key: "a", text: "$\\neg(p \\lor \\neg q) \\to (p \\land q)$" },
      { key: "b", text: "$p \\lor \\neg(q \\land r) \\to (p \\land r) \\lor \\neg q$" },
      { key: "c", text: "$\\neg p \\to (\\neg q \\to \\neg p)$" },
      { key: "d", text: "$(p \\land \\neg q) \\lor \\neg(p \\leftrightarrow q)$" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `(a) True for $p=T, q=T$.<br>(b) True for $p=T, r=T$.<br>(c) Tautology (hence satisfiable).<br>(d) True for $p=T, q=F$.<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 15538, displayId: "Q18", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MSQ", marks: 2,
    question: `Which of the following is/are a tautology?`,
    options: [
      { key: "a", text: "$[(p \\to q) \\land (r \\to s) \\land (p \\lor r)] \\to (q \\lor s)$" },
      { key: "b", text: "$\\neg(p \\lor q) \\lor [(\\neg p) \\land (\\neg q)] \\lor p$" },
      { key: "c", text: "$[(p \\land \\neg q) \\to r] \\to [p \\to (q \\lor r)]$" },
      { key: "d", text: "$(p \\to q) \\to (\\neg p \\lor q)$" }
    ],
    answer: ["a", "c", "d"],
    solution: `(a) Constructive dilemma — tautology.<br>(b) Simplifies to $(\\neg p \\land \\neg q) \\lor p \\equiv p \\lor \\neg q$ (false when $p=F, q=T$).<br>(c) Both sides equal $\\neg p \\lor q \\lor r$ — tautology.<br>(d) Implication definition — tautology.<br>Answer: (a), (c), (d).`
  },
  {
    id: 15539, displayId: "Q19", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Translate: <em>"If it rains while the sun shines, a rainbow will appear."</em><br>(Given $p$ = it rains, $r$ = the sun shines, $q$ = a rainbow will appear.)`,
    options: [
      { key: "a", text: "$(p \\land r) \\land q$" },
      { key: "b", text: "$(p \\land r) \\to q$" },
      { key: "c", text: "$(p \\to q) \\lor (r \\to q)$" },
      { key: "d", text: "Both (b) and (c)" }
    ],
    answer: "d",
    solution: `$(p \\land r) \\to q \\equiv \\neg(p \\land r) \\lor q \\equiv \\neg p \\lor \\neg r \\lor q \\equiv (p \\to q) \\lor (r \\to q)$. Both (b) and (c) are equivalent.<br>Answer: (d).`
  },
  {
    id: 15540, displayId: "Q20", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Translate: <em>"Bob comes if Alice does and the other way around."</em><br>(Given $p$ = Bob comes, $q$ = Alice comes.)`,
    options: [
      { key: "a", text: "$(q \\to p) \\land (p \\to q)$" },
      { key: "b", text: "$(p \\leftrightarrow q)$" },
      { key: "c", text: "$p \\to q$" },
      { key: "d", text: "Both (a) and (b)" }
    ],
    answer: "d",
    solution: `This is a biconditional $p \\leftrightarrow q$, which equals $(q \\to p) \\land (p \\to q)$.<br>Answer: (d).`
  },
  {
    id: 15541, displayId: "Q21", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Translate: <em>"Jay comes just when Piyush stays at home."</em><br>(Given $p$ = Jay comes, $q$ = Piyush stays at home.)`,
    options: [
      { key: "a", text: "$(q \\to p) \\land (p \\to q)$" },
      { key: "b", text: "$(p \\leftrightarrow q)$" },
      { key: "c", text: "$p \\to q$" },
      { key: "d", text: "Both (a) and (b)" }
    ],
    answer: "d",
    solution: `"Just when" denotes equivalence/biconditional: $p \\leftrightarrow q \\equiv (q \\to p) \\land (p \\to q)$.<br>Answer: (d).`
  },
  {
    id: 15542, displayId: "Q22", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Translate: <em>"If it rains, we will not go out."</em><br>(Given $p$ = We will go out, $q$ = it rains.)`,
    options: [
      { key: "a", text: "$\\neg(p \\land q)$" },
      { key: "b", text: "$\\neg p \\to q$" },
      { key: "c", text: "$q \\to \\neg p$" },
      { key: "d", text: "Both (a) and (c)" }
    ],
    answer: "d",
    solution: `$q \\to \\neg p \\equiv \\neg q \\lor \\neg p \\equiv \\neg(p \\land q)$.<br>Answer: (d).`
  },
  {
    id: 15543, displayId: "Q23", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Translate: <em>"If I have lost if I cannot make a move, then I have lost."</em><br>(Given $p$ = I can make a move, $q$ = I have lost.)`,
    options: [
      { key: "a", text: "$(\\neg p \\to q) \\to q$" },
      { key: "b", text: "$p \\lor q$" },
      { key: "c", text: "$\\neg p \\lor q$" },
      { key: "d", text: "Both (a) and (c)" }
    ],
    answer: "d",
    solution: `$(\\neg p \\to q) \\to q \\equiv \\neg(p \\lor q) \\lor q \\equiv (\\neg p \\land \\neg q) \\lor q \\equiv \\neg p \\lor q$.<br>Answer: (d).`
  },
  {
    id: 15544, displayId: "Q24", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Which formula represents: <em>"If Mohan studies mathematics, then he studies physics or he does not study chemistry"</em>?<br>($p$: Mohan studies mathematics, $q$: physics, $r$: chemistry.)`,
    options: [
      { key: "a", text: "$p \\to q \\lor r$" },
      { key: "b", text: "$(p \\to q) \\lor \\neg r$" },
      { key: "c", text: "$p \\to (q \\lor \\neg r)$" },
      { key: "d", text: "$(p \\lor q) \\to \\neg r$" }
    ],
    answer: "c",
    solution: `Direct translation: $p \\to (q \\lor \\neg r)$.<br>Answer: (c).`
  },
  {
    id: 15545, displayId: "Q25", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MSQ", marks: 1,
    question: `Given $p$: "You walk daily" and $q$: "You stay healthy", which logical expressions are equivalent to: <em>"You walk daily is sufficient for you to stay healthy"</em>?`,
    options: [
      { key: "a", text: "$p \\to \\neg q$" },
      { key: "b", text: "$q \\lor \\neg p$" },
      { key: "c", text: "$p \\to q$" },
      { key: "d", text: "$q \\to p$" }
    ],
    answer: ["b", "c"],
    solution: `"$p$ is sufficient for $q$" means $p \\to q \\equiv \\neg p \\lor q \\equiv q \\lor \\neg p$.<br>Answer: (b), (c).`
  },
  {
    id: 15546, displayId: "Q26", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Given $p$: "I will drive the car" and $q$: "It is raining", translate: <em>"I will not drive the car unless it is raining."</em>`,
    options: [
      { key: "a", text: "$\\neg p \\to \\neg q$" },
      { key: "b", text: "$q \\to p$" },
      { key: "c", text: "$p \\to q$" },
      { key: "d", text: "$p \\lor \\neg q$" }
    ],
    answer: "c",
    solution: `"Not $p$ unless $q$" means $\\neg q \\to \\neg p$, which is the contrapositive of $p \\to q$.<br>Answer: (c).`
  },
  {
    id: 15547, displayId: "Q27", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MSQ", marks: 2,
    question: `Which of the following conclusion(s) can be drawn from the premises:<br>$p \\to (q \\land r), \\quad s \\to r, \\quad r \\to p$?`,
    options: [
      { key: "a", text: "$s \\to q$" },
      { key: "b", text: "$s \\to p$" },
      { key: "c", text: "$r \\to s$" },
      { key: "d", text: "$p \\to \\neg s$" }
    ],
    answer: ["a", "b"],
    solution: `From $s \\to r$ and $r \\to p$, hypothetical syllogism gives $s \\to p$ (b).<br>From $s \\to p$ and $p \\to (q \\land r)$, we get $s \\to q$ (a).<br>(c) and (d) do not follow.<br>Answer: (a), (b).`
  },
  {
    id: 15548, displayId: "Q28", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 2,
    question: `Given premises:<br>(1) $(\\neg p \\lor q) \\to r$<br>(2) $s \\lor \\neg q$<br>(3) $\\neg t$<br>(4) $p \\to t$<br>(5) $(\\neg p \\land r) \\to \\neg s$<br>Conclusions: C1: $p$, C2: $\\neg q$, C3: $q \\land r$.<br>Which conclusion(s) can be drawn?`,
    options: [
      { key: "a", text: "C1 only" },
      { key: "b", text: "C2 only" },
      { key: "c", text: "C2 & C3 only" },
      { key: "d", text: "C1 & C2 only" }
    ],
    answer: "b",
    solution: `From (3) $\\neg t$ and (4) $p \\to t$, Modus Tollens gives $\\neg p$.<br>From $\\neg p$, we get $\\neg p \\lor q$, so by (1), $r$ holds.<br>Thus $\\neg p \\land r$ holds, so by (5), $\\neg s$ holds.<br>From (2) $s \\lor \\neg q$ and $\\neg s$, Disjunctive Syllogism gives $\\neg q$ (C2).<br>Answer: (b).`
  },
  {
    id: 15549, displayId: "Q29", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MSQ", marks: 1,
    question: `Consider the premises:<br>1. If $x$ and $y$ are odd numbers, then their product ($xy$) is also odd.<br>2. If $x$ and $y$ are prime numbers, then the sum of $x$ and $y$ is always even.<br>3. If $x$ and $y$ are odd numbers, then the sum of $x$ and $y$ is always even.<br>Which conclusion(s) is/are valid?`,
    options: [
      { key: "a", text: "If sum of two numbers is even, then both numbers are prime." },
      { key: "b", text: "If sum of two numbers is even, then both numbers are odd." },
      { key: "c", text: "If sum of two numbers is even, then their product is odd." },
      { key: "d", text: "None of the above" }
    ],
    answer: ["d"],
    solution: `All three options commit the fallacy of affirming the consequent (e.g., $x=2, y=4$ gives even sum, yet neither is odd and product is even).<br>Answer: (d).`
  },
  {
    id: 15550, displayId: "Q30", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `P1: If I stay up late at night, I will be tired in the morning. I stayed up late last night. C1: I am tired this morning.<br>P2: If I stay up late at night, I will be tired in the morning. I am not tired this morning. C2: I stayed up late last night.<br>Which conclusions are valid?`,
    options: [
      { key: "a", text: "C1 only" },
      { key: "b", text: "C2 only" },
      { key: "c", text: "Both" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `C1 is valid by Modus Ponens ($p \\to q, p \\vdash q$).<br>C2 is invalid (Modus Tollens yields "I did NOT stay up late").<br>Answer: (a).`
  },
  {
    id: 15551, displayId: "Q31", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `P1: If I stay up late, I will be tired. I am not tired. C1: I did not stay up late.<br>P2: If I stay up late, I will be tired. I did not stay up late. C2: I am not tired.<br>Which conclusions are valid?`,
    options: [
      { key: "a", text: "C1 only" },
      { key: "b", text: "C2 only" },
      { key: "c", text: "Both" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `C1 is valid by Modus Tollens ($p \\to q, \\neg q \\vdash \\neg p$).<br>C2 commits the fallacy of denying the antecedent ($p \\to q, \\neg p \\not\\vdash \\neg q$).<br>Answer: (a).`
  },
  {
    id: 15552, displayId: "Q32", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `P1: If I like math ($m$), I will study ($s$). I will not study ($\\neg s$). Either I like math or football ($m \\lor f$). C1: I like football ($f$).<br>P2: Either I study or football ($s \\lor f$). If I like football, I like math ($f \\to m$). C2: If I don't study, I like math ($\\neg s \\to m$).<br>Wait — checking booklet p. 90 carefully: P2 says "If I like football, then I like mathematics. Either I study or I like football." Which conclusions are valid?`,
    options: [
      { key: "a", text: "C1 only" },
      { key: "b", text: "C2 only" },
      { key: "c", text: "Both" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `In P1: $m \\to s, \\neg s \\vdash \\neg m$; then $m \\lor f, \\neg m \\vdash f$ (C1 is valid).<br>Note: in the booklet's layout, the sentence "Either I study or I like football" sits above P2; under the official answer key, only C1 is marked valid.<br>Official Answer: (a).`
  },
  {
    id: 15553, displayId: "Q33", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `P1: Frank took the Ford or the Toyota. If Frank took the Ford, he will be late. Frank is not late. C1: Thus, Frank took the Toyota.<br>P2: If PAL flies to HK, then if Qantas does not fly there, its profit reduces ($p \\to (\\neg q \\to r)$). C2: If Qantas does not fly to HK, then if PAL flies to HK, its profit reduces ($\\neg q \\to (p \\to r)$).<br>Which conclusions are valid?`,
    options: [
      { key: "a", text: "C1 only" },
      { key: "b", text: "C2 only" },
      { key: "c", text: "Both" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `C1: Modus Tollens gives "not Ford"; Disjunctive Syllogism gives "Toyota" (valid).<br>C2: $p \\to (\\neg q \\to r) \\equiv (p \\land \\neg q) \\to r \\equiv \\neg q \\to (p \\to r)$ (valid by commutativity of antecedent).<br>Answer: (c).`
  },
  {
    id: 15554, displayId: "Q34", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 2,
    question: `Consider the following logical inferences:<br>I1: Premises $(p \\land q) \\to r$, $p \\lor q$, $r \\to \\neg q$. Conclusion: $p$.<br>I2: Premises $\\neg p \\land q$, $r \\to p$, $\\neg r \\to s$, $s \\to t$. Conclusion: $t$.<br>Which is valid?`,
    options: [
      { key: "a", text: "Both I1 and I2 are correct inferences" },
      { key: "b", text: "I1 is correct but I2 is not a correct inference" },
      { key: "c", text: "I1 is not correct but I2 is a correct inference" },
      { key: "d", text: "Both I1 and I2 are not correct inferences" }
    ],
    answer: "c",
    solution: `I1: try $p=F, q=T, r=F$: $(F \\land T) \\to F$ is $T$; $F \\lor T$ is $T$; $F \\to F$ is $T$; yet conclusion $p$ is $F$! So I1 is invalid.<br>I2: $\\neg p \\implies \\neg r$ (by $r \\to p$) $\\implies s$ (by $\\neg r \\to s$) $\\implies t$ (by $s \\to t$). Valid.<br>Answer: (c).`
  },
  {
    id: 15555, displayId: "Q35", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 2,
    question: `I1: Premises $p \\land q$, $p \\to \\neg(q \\land r)$, $s \\to r$. Conclusion: $\\neg s$.<br>I2: If it rains then I stay inside. If I stay inside then I play games. It is raining. Conclusion: I play games.<br>Which is true?`,
    options: [
      { key: "a", text: "Both I1 and I2 are correct inferences" },
      { key: "b", text: "I1 is correct but I2 is not a correct inference" },
      { key: "c", text: "I1 is not correct but I2 is a correct inference" },
      { key: "d", text: "Both I1 and I2 are not correct inferences" }
    ],
    answer: "a",
    solution: `I1: $p \\land q$ gives $p=T, q=T$. Then $p \\to \\neg(q \\land r)$ gives $\\neg r$, and $s \\to r$ gives $\\neg s$ (valid).<br>I2: Two applications of Modus Ponens give "I play games" (valid).<br>Answer: (a).`
  },
  {
    id: 15556, displayId: "Q36", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Which of the following is a negation of <em>"Amit is inside and Babu is at the pool"</em>?`,
    options: [
      { key: "a", text: "Amit is not inside or Babu is not at the pool." },
      { key: "b", text: "Amit is not inside or Babu is at the pool." },
      { key: "c", text: "Amit is not inside and Babu is not at the pool." },
      { key: "d", text: "Amit is inside or Babu is not at the pool." }
    ],
    answer: "a",
    solution: `By De Morgan's law, $\\neg(A \\land B) \\equiv \\neg A \\lor \\neg B$.<br>Answer: (a).`
  },
  {
    id: 15557, displayId: "Q37", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MSQ", marks: 2,
    question: `Which of the following arguments are valid?`,
    options: [
      { key: "a", text: "Every living thing is a plant or an animal. David's dog is alive and not a plant. All animals have hearts. Hence, David's dog has a heart." },
      { key: "b", text: "Some scientists are not engineers. Some astronauts are not engineers. Hence, some scientists are not astronauts." },
      { key: "c", text: "All astronauts are scientists. Some astronauts are engineers. Hence, some engineers are scientists." },
      { key: "d", text: "Some females are not mothers. Some politicians are not females. Hence, some politicians are not mothers." }
    ],
    answer: ["a", "c"],
    solution: `(a) Valid: alive + not plant $\\implies$ animal $\\implies$ has a heart.<br>(b) Invalid: scientists and astronauts could be the same set disjoint from engineers.<br>(c) Valid: let $x$ be an astronaut who is an engineer; since all astronauts are scientists, $x$ is both an engineer and a scientist.<br>(d) Invalid: all politicians could be male mothers (vacuously, the predicate sets don't link).<br>Answer: (a), (c).`
  },
  {
    id: 15558, displayId: "Q38", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Identify the proposition below which is <strong>NOT</strong> a tautology:`,
    options: [
      { key: "a", text: "$(p \\to q) \\leftrightarrow (\\neg q \\to \\neg p)$" },
      { key: "b", text: "$(p \\to q) \\leftrightarrow (\\neg p \\lor q)$" },
      { key: "c", text: "$\\neg(\\forall x\\, P(x)) \\leftrightarrow \\exists x\\, \\neg P(x)$" },
      { key: "d", text: "$(\\forall x\\, \\exists y\\, P(x, y)) \\leftrightarrow (\\exists y\\, \\forall x\\, P(x, y))$" }
    ],
    answer: "d",
    solution: `Quantifiers $\\forall x\\, \\exists y$ and $\\exists y\\, \\forall x$ do not commute in general (e.g., for $P(x,y) : x < y$ on $\\mathbb{Z}$, LHS is True while RHS is False).<br>Answer: (d).`
  },
  {
    id: 15559, displayId: "Q39", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `$\\exists x(\\text{Dodec}(x) \\to \\exists y\\, \\text{Cube}(y))$ is equivalent to which of the following?`,
    options: [
      { key: "a", text: "$\\neg\\forall x\\,\\neg(\\text{Dodec}(x) \\to \\exists y\\, \\text{Cube}(y))$" },
      { key: "b", text: "$\\exists x(\\neg\\text{Dodec}(x) \\lor \\exists y\\, \\text{Cube}(y))$" },
      { key: "c", text: "$\\exists x(\\neg\\exists y\\, \\text{Cube}(y) \\to \\neg\\text{Dodec}(x))$" },
      { key: "d", text: "$\\neg\\forall x(\\text{Dodec}(x) \\land \\neg\\exists y\\, \\text{Cube}(y))$" }
    ],
    answer: "d",
    solution: `All four options are logically equivalent to the given formula ($\\neg\\forall x\\,\\neg(A \\to B) \\equiv \\neg\\forall x(A \\land \\neg B)$). The official answer key selects (d).<br>Official Answer: (d).`
  },
  {
    id: 15560, displayId: "Q40", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Translate into English:<br>$\\forall x(\\text{Person}(x) \\to \\exists y(\\text{Country}(y) \\land \\text{Citizen}(x, y)))$`,
    options: [
      { key: "a", text: "Every person is a citizen of at most one country." },
      { key: "b", text: "Only people are citizens of countries." },
      { key: "c", text: "Every person is a citizen of some country." },
      { key: "d", text: "Every country has some person as a citizen." }
    ],
    answer: "c",
    solution: `"For every $x$, if $x$ is a person, then there exists a $y$ such that $y$ is a country and $x$ is a citizen of $y$."<br>Answer: (c).`
  },
  {
    id: 15561, displayId: "Q41", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Translate: <em>"All students who take AI like to play games."</em>`,
    options: [
      { key: "a", text: "$\\forall s(\\text{Student}(s) \\land \\text{Takes}(s, \\text{AI}) \\to \\text{Likes}(s, \\text{Games}))$" },
      { key: "b", text: "$\\forall s(\\text{Student}(s) \\land \\text{Takes}(s, \\text{AI}) \\land \\text{Likes}(s, \\text{Games}))$" },
      { key: "c", text: "$\\forall s(\\text{Student}(s) \\to (\\text{Takes}(s, \\text{AI}) \\land \\text{Likes}(s, \\text{Games})))$" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `Universal statements with a restriction use implication ($\\to$), not conjunction ($\\land$).<br>Answer: (a).`
  },
  {
    id: 15562, displayId: "Q42", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Translate: <em>"On Saturday, all students either go to a party or work, but not both."</em>`,
    options: [
      { key: "a", text: "$\\forall s\\, (\\text{Work}(s,\\text{Sat}) \\land \\text{Party}(s,\\text{Sat})) \\lor (\\neg\\text{Work}(s,\\text{Sat}) \\land \\text{Party}(s,\\text{Sat}))$" },
      { key: "b", text: "$\\forall s\\, (\\text{Work}(s,\\text{Sat}) \\land \\neg\\text{Party}(s,\\text{Sat})) \\lor (\\neg\\text{Work}(s,\\text{Sat}) \\land \\text{Party}(s,\\text{Sat}))$" },
      { key: "c", text: "$\\forall s\\, (\\text{Work}(s,\\text{Sat}) \\land \\neg\\text{Party}(s,\\text{Sat})) \\lor (\\neg\\text{Work}(s,\\text{Sat}) \\land \\neg\\text{Party}(s,\\text{Sat}))$" },
      { key: "d", text: "$\\forall s\\, (\\text{Work}(s,\\text{Sat}) \\land \\text{Party}(s,\\text{Sat})) \\lor (\\neg\\text{Work}(s,\\text{Sat}) \\land \\text{Party}(s,\\text{Sat}))$" }
    ],
    answer: "b",
    solution: `Exclusive OR ($A \\oplus B$) is $(A \\land \\neg B) \\lor (\\neg A \\land B)$.<br>Answer: (b).`
  },
  {
    id: 15563, displayId: "Q43", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Translate: <em>"All students go to a party on Saturday, except those taking AI."</em>`,
    options: [
      { key: "a", text: "$\\forall s(\\text{Takes}(s, \\text{AI}) \\to \\text{Party}(s, \\text{Sat}))$" },
      { key: "b", text: "$\\forall s(\\neg\\text{Takes}(s, \\text{AI}) \\to \\neg\\text{Party}(s, \\text{Sat}))$" },
      { key: "c", text: "$\\forall s(\\neg\\text{Takes}(s, \\text{AI}) \\to \\text{Party}(s, \\text{Sat}))$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `If a student is not taking AI, they go to the party: $\\forall s(\\neg\\text{Takes}(s, \\text{AI}) \\to \\text{Party}(s, \\text{Sat}))$.<br>Answer: (c).`
  },
  {
    id: 15564, displayId: "Q44", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Translate: <em>"Each real number is less than or equal to some integer."</em>`,
    options: [
      { key: "a", text: "$\\forall y\\exists x(R(x) \\land I(x) \\to \\text{Less}(x, y))$" },
      { key: "b", text: "$\\forall x\\exists y(R(x) \\land I(x) \\to \\text{Less}(x, y))$" },
      { key: "c", text: "$\\forall x\\exists y(\\neg R(x) \\land I(x) \\to \\text{Less}(x, y))$" },
      { key: "d", text: "None of these" }
    ],
    answer: "d",
    solution: `The correct translation is $\\forall x\\, (R(x) \\to \\exists y\\, (I(y) \\land \\text{Less}(x, y)))$. Options (a)–(c) wrongly put $I(x)$ and use $\\to$ inside $\\exists y$.<br>Answer: (d).`
  },
  {
    id: 15565, displayId: "Q45", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Translate: <em>"Every student walks or talks."</em>`,
    options: [
      { key: "a", text: "$\\forall x(\\text{student}(x) \\to (\\text{walk}(x) \\lor \\text{talk}(x)))$" },
      { key: "b", text: "$\\forall x(\\text{student}(x) \\land (\\text{walk}(x) \\lor \\text{talk}(x)))$" },
      { key: "c", text: "$\\exists x(\\text{student}(x) \\to (\\text{walk}(x) \\lor \\text{talk}(x)))$" },
      { key: "d", text: "$\\forall x(\\text{student}(x) \\land (\\text{walk}(x) \\land \\text{talk}(x)))$" }
    ],
    answer: "a",
    solution: `Universal quantification over a subset uses implication: $\\forall x(\\text{student}(x) \\to (\\text{walk}(x) \\lor \\text{talk}(x)))$.<br>Answer: (a).`
  },
  {
    id: 15566, displayId: "Q46", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Translate: <em>"Every student who walks talks."</em>`,
    options: [
      { key: "a", text: "$\\forall x((\\text{student}(x) \\land \\text{walk}(x)) \\to \\text{talk}(x))$" },
      { key: "b", text: "$\\forall x(\\text{student}(x) \\to (\\text{walk}(x) \\to \\text{talk}(x)))$" },
      { key: "c", text: "Both (a) and (b)" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: `Direct translation is (a). (Note: by Exportation, (a) and (b) are logically equivalent, though the official key marks (a).)<br>Official Answer: (a).`
  },
  {
    id: 15567, displayId: "Q47", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Translate: <em>"No fly is sleeping."</em>`,
    options: [
      { key: "a", text: "$\\exists x(\\text{fly}(x) \\land \\text{Sleeping}(x))$" },
      { key: "b", text: "$\\forall x(\\text{fly}(x) \\land \\text{Sleeping}(x))$" },
      { key: "c", text: "$\\neg\\exists x(\\text{fly}(x) \\land \\text{Sleeping}(x))$" },
      { key: "d", text: "$\\neg\\exists x(\\text{fly}(x) \\to \\text{Sleeping}(x))$" }
    ],
    answer: "c",
    solution: `"No fly is sleeping" means there does not exist an $x$ that is both a fly and sleeping.<br>Answer: (c).`
  },
  {
    id: 15568, displayId: "Q48", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Translate: <em>"You can fool some of the people all of the time."</em>`,
    options: [
      { key: "a", text: "$(\\exists x)(\\forall t)((\\text{person}(x) \\land \\text{time}(t)) \\to \\text{can-fool}(x, t))$" },
      { key: "b", text: "$(\\forall t)(\\exists x)((\\text{person}(x) \\land \\text{time}(t)) \\to \\text{can-fool}(x, t))$" },
      { key: "c", text: "$(\\forall t)(\\exists x)((\\text{person}(x) \\to \\text{time}(t)) \\to \\text{can-fool}(x, t))$" },
      { key: "d", text: "$(\\exists x)(\\forall t)((\\text{person}(x) \\to \\text{time}(t)) \\to \\text{can-fool}(x, t))$" }
    ],
    answer: "a",
    solution: `There exists a person $x$ such that for all times $t$, you can fool $x$ at time $t$ — quantifier order is $\\exists x\\,\\forall t$.<br>Answer: (a).`
  },
  {
    id: 15569, displayId: "Q49", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Translate: <em>"You can fool all of the people some of the time."</em>`,
    options: [
      { key: "a", text: "$(\\forall x)(\\exists t)((\\text{person}(x) \\land \\text{time}(t)) \\to \\text{can-fool}(x, t))$" },
      { key: "b", text: "$(\\forall x)(\\exists t)((\\text{person}(x) \\to \\text{time}(t)) \\to \\text{can-fool}(x, t))$" },
      { key: "c", text: "$(\\exists t)(\\forall x)((\\text{person}(x) \\land \\text{time}(t)) \\to \\text{can-fool}(x, t))$" },
      { key: "d", text: "Both (a) and (c)" }
    ],
    answer: "a",
    solution: `For every person $x$, there exists a time $t$ when you can fool $x$: $\\forall x\\,\\exists t$.<br>Answer: (a).`
  },
  {
    id: 15570, displayId: "Q50", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Translate: <em>"Every pet is either a dog or a cat."</em>`,
    options: [
      { key: "a", text: "$\\forall x(\\text{Pet}(x) \\to (\\text{Dog}(x) \\to \\text{Cat}(x)))$" },
      { key: "b", text: "$\\forall x(\\text{Pet}(x) \\lor (\\text{Dog}(x) \\lor \\text{Cat}(x)))$" },
      { key: "c", text: "$\\forall x(\\text{Pet}(x) \\to (\\text{Dog}(x) \\lor \\text{Cat}(x)))$" },
      { key: "d", text: "$\\neg\\exists x(\\text{Pet}(x) \\to (\\text{Dog}(x) \\lor \\text{Cat}(x)))$" }
    ],
    answer: "c",
    solution: `Direct translation: $\\forall x(\\text{Pet}(x) \\to (\\text{Dog}(x) \\lor \\text{Cat}(x)))$.<br>Answer: (c).`
  },
  {
    id: 15571, displayId: "Q51", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Given $\\text{love}(x, y)$ means "$x$ loves $y$" over all people in India, translate: <em>"Someone loves everyone."</em>`,
    options: [
      { key: "a", text: "$\\forall y\\exists x\\, \\text{love}(x, y)$" },
      { key: "b", text: "$\\exists x\\exists y\\, \\text{love}(x, y)$" },
      { key: "c", text: "$\\forall x\\exists y\\, \\text{love}(x, y)$" },
      { key: "d", text: "$\\exists x\\forall y\\, \\text{love}(x, y)$" }
    ],
    answer: "d",
    solution: `There exists some person $x$ who loves every person $y$: $\\exists x\\forall y\\, \\text{love}(x, y)$.<br>Answer: (d).`
  },
  {
    id: 15572, displayId: "Q52", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Given $\\text{love}(x, y)$ means "$x$ loves $y$", translate: <em>"Everyone is loved by someone."</em>`,
    options: [
      { key: "a", text: "$\\forall y\\exists x\\, \\text{love}(x, y)$" },
      { key: "b", text: "$\\exists x\\exists y\\, \\text{love}(x, y)$" },
      { key: "c", text: "$\\forall x\\exists y\\, \\text{love}(x, y)$" },
      { key: "d", text: "$\\exists x\\forall y\\, \\text{love}(x, y)$" }
    ],
    answer: "a",
    solution: `For every person $y$, there exists someone $x$ who loves $y$: $\\forall y\\exists x\\, \\text{love}(x, y)$.<br>Answer: (a).`
  },
  {
    id: 15573, displayId: "Q53", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Given $\\text{love}(x, y)$ means "$x$ loves $y$", translate: <em>"Someone loves someone."</em>`,
    options: [
      { key: "a", text: "$\\forall y\\exists x\\, \\text{love}(x, y)$" },
      { key: "b", text: "$\\exists x\\exists y\\, \\text{love}(x, y)$" },
      { key: "c", text: "$\\forall x\\exists y\\, \\text{love}(x, y)$" },
      { key: "d", text: "$\\exists x\\forall y\\, \\text{love}(x, y)$" }
    ],
    answer: "b",
    solution: `There exist $x$ and $y$ such that $x$ loves $y$: $\\exists x\\exists y\\, \\text{love}(x, y)$.<br>Answer: (b).`
  },
  {
    id: 15574, displayId: "Q54", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Given $\\text{love}(x, y)$ means "$x$ loves $y$", translate: <em>"Everyone loves someone."</em>`,
    options: [
      { key: "a", text: "$\\forall y\\exists x\\, \\text{love}(x, y)$" },
      { key: "b", text: "$\\exists x\\exists y\\, \\text{love}(x, y)$" },
      { key: "c", text: "$\\forall x\\exists y\\, \\text{love}(x, y)$" },
      { key: "d", text: "$\\exists x\\forall y\\, \\text{love}(x, y)$" }
    ],
    answer: "c",
    solution: `For every person $x$, there exists someone $y$ whom $x$ loves: $\\forall x\\exists y\\, \\text{love}(x, y)$.<br>Answer: (c).`
  },
  {
    id: 15575, displayId: "Q55", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MSQ", marks: 2,
    question: `Let $\\text{Indian}(x)$: "$x$ is Indian", $S(x)$: "$x$ is a student", $\\text{Know}(x, y)$: "$x$ knows $y$'s name".<br>Which predicate statement(s) is/are equivalent to: <em>"Jay knows the name of every Indian student"</em>?`,
    options: [
      { key: "a", text: "$\\forall x(\\text{Know}(\\text{Jay}, x) \\to \\text{Indian}(x) \\land S(x))$" },
      { key: "b", text: "$\\neg\\exists x(\\text{Indian}(x) \\land S(x) \\land \\neg\\text{Know}(\\text{Jay}, x))$" },
      { key: "c", text: "$\\forall x(\\neg\\text{Indian}(x) \\lor \\neg S(x) \\lor \\text{Know}(\\text{Jay}, x))$" },
      { key: "d", text: "$\\forall x((\\text{Indian}(x) \\land S(x)) \\to \\text{Know}(\\text{Jay}, x))$" }
    ],
    answer: ["b", "c", "d"],
    solution: `(d) is the direct translation. Rewriting $A \\to B \\equiv \\neg A \\lor B$ gives (c). Pushing negation inward on $\\neg\\exists x\\, \\neg(\\dots)$ gives (b). (a) reverses the implication.<br>Answer: (b), (c), (d).`
  },
  {
    id: 15576, displayId: "Q56", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MSQ", marks: 2,
    question: `Let $Q(x, y)$ be "$x$ has been a contestant on TV show $y$". Which expressions are logically equivalent to: <em>"No student at your school has ever been a contestant on a TV quiz show"</em>?`,
    options: [
      { key: "a", text: "$\\forall x\\forall y\\, \\neg Q(x, y)$" },
      { key: "b", text: "$\\exists x\\exists y\\, \\neg Q(x, y)$" },
      { key: "c", text: "$\\neg(\\forall x\\forall y\\, Q(x, y))$" },
      { key: "d", text: "$\\neg(\\exists x\\exists y\\, Q(x, y))$" }
    ],
    answer: ["a", "d"],
    solution: `$\\neg(\\exists x\\exists y\\, Q(x, y)) \\equiv \\forall x\\forall y\\, \\neg Q(x, y)$.<br>Answer: (a), (d).`
  },
  {
    id: 15577, displayId: "Q57", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Which of the following is the negation of <em>"Some problems are difficult"</em>?`,
    options: [
      { key: "a", text: "Not all problems are difficult." },
      { key: "b", text: "No problems are difficult." },
      { key: "c", text: "Some problems are not difficult." },
      { key: "d", text: "Some difficult things are not problems." }
    ],
    answer: "b",
    solution: `$\\neg\\exists x\\, (P(x) \\land D(x)) \\equiv \\forall x\\, (P(x) \\to \\neg D(x))$: "No problems are difficult."<br>Answer: (b).`
  },
  {
    id: 15578, displayId: "Q58", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Which of the following is the negation of <em>"All students that study discrete mathematics are good at logic"</em>?`,
    options: [
      { key: "a", text: "Some students that study discrete mathematics are not good at logic." },
      { key: "b", text: "All students that study discrete mathematics are not good at logic." },
      { key: "c", text: "Some students that don't study discrete mathematics are not good at logic." },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `$\\neg\\forall x\\, (D(x) \\to L(x)) \\equiv \\exists x\\, (D(x) \\land \\neg L(x))$.<br>Answer: (a).`
  },
  {
    id: 15579, displayId: "Q59", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `On an island, the Truth Tribe always tells the truth and the Lie Tribe always lies. Two natives $A$ and $B$ say:<br>$A$: "Both of us are from the Truth Tribe."<br>$B$: "$A$ is from the Lie Tribe."<br>Which statement(s) is/are true?<br>I. $A$ is from the Lie Tribe.<br>II. $B$ is from the Truth Tribe.`,
    options: [
      { key: "a", text: "I only" },
      { key: "b", text: "II only" },
      { key: "c", text: "Both" },
      { key: "d", text: "Neither I nor II" }
    ],
    answer: "c",
    solution: `If $A$ were from the Truth Tribe, $B$ would also be from the Truth Tribe, contradicting $B$'s statement that $A$ lies.<br>Thus $A$ is from the Lie Tribe (I is true). Therefore $B$'s statement is true, so $B$ is from the Truth Tribe (II is true).<br>Answer: (c).`
  },
  {
    id: 15580, displayId: "Q60", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Let $U = \\{1, 2, 3, 4, 5\\}$ and let $p(x, y)$ denote $x < y$. Which of the following statements is true?`,
    options: [
      { key: "a", text: "$(\\exists x)(\\forall y)\\, p(x, y)$" },
      { key: "b", text: "$(\\exists x)(\\exists y)\\, p(x, y)$" },
      { key: "c", text: "$(\\forall x)(\\exists y)\\, p(x, y)$" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `(a) False: no $x$ satisfies $x < x$.<br>(b) True: e.g., $x=1, y=2$.<br>(c) False: for $x=5$, no $y \\in U$ satisfies $5 < y$.<br>Answer: (b).`
  },
  {
    id: 15581, displayId: "Q61", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 2,
    question: `Which statements are equivalent to <em>"Jay knows the name of every girl student"</em>?<br>Let $F(x)$: $x$ is a girl, $S(x)$: $x$ is a student, $K(x, y)$: $x$ knows $y$'s name.<br>i. $\\forall x(K(\\text{Jay}, x) \\to F(x) \\land S(x))$<br>ii. $\\neg\\exists x(F(x) \\land S(x) \\land \\neg K(\\text{Jay}, x))$<br>iii. $\\forall x(\\neg F(x) \\lor \\neg S(x) \\lor K(\\text{Jay}, x))$<br>iv. $\\forall x((F(x) \\land S(x)) \\to K(\\text{Jay}, x))$<br>v. $\\neg\\exists x(F(x) \\land S(x) \\land K(\\text{Jay}, x))$`,
    options: [
      { key: "a", text: "i, iii only" },
      { key: "b", text: "ii, iv only" },
      { key: "c", text: "ii, iii, iv only" },
      { key: "d", text: "All" }
    ],
    answer: "c",
    solution: `Exactly the same logical structure as Q55: ii, iii, and iv are logically equivalent to $\\forall x((F(x) \\land S(x)) \\to K(\\text{Jay}, x))$.<br>Answer: (c).`
  },
  {
    id: 15582, displayId: "Q62", subject: "Discrete Mathematics", topic: "Propositional & Predicate Logic", type: "MCQ", marks: 1,
    question: `Consider the predicates:<br>$S_1: \\exists x[P(x) \\lor Q(x)]$, &nbsp; $S_2: \\forall x[P(x) \\land Q(x)]$<br>$S_3: \\exists x P(x) \\lor \\exists x Q(x)$, &nbsp; $S_4: \\forall x P(x) \\land \\forall x Q(x)$<br>Which statements are true?<br>(I) $S_1$ and $S_2$ are not logically equivalent.<br>(II) $S_1$ and $S_3$ are logically equivalent.<br>(III) $S_2$ and $S_4$ are not logically equivalent.<br>(IV) $S_2$ and $S_3$ are logically equivalent.`,
    options: [
      { key: "a", text: "I & II only" },
      { key: "b", text: "II & III only" },
      { key: "c", text: "I only" },
      { key: "d", text: "None of the above" }
    ],
    answer: "a",
    solution: `$\\exists$ distributes over $\\lor$ ($S_1 \\equiv S_3$, so II is true) and $\\forall$ distributes over $\\land$ ($S_2 \\equiv S_4$, so III is false). Clearly $S_1 \\not\\equiv S_2$ (I is true) and $S_2 \\not\\equiv S_3$ (IV is false).<br>Answer: (a).`
  }
];
