window.DBMS_NORM_PART1 = [
  {
    id: 12121, displayId: "Q1", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider the instance of relation $R(A, B, C, D, E)$:<br><code>(1,2,3,4,5)</code>, <code>(1,4,3,4,5)</code>, <code>(1,2,4,4,1)</code>.<br>Which of the following functional dependencies hold on the given instance?<br>I. $AB \\to C$ &nbsp;&nbsp; II. $B \\to D$ &nbsp;&nbsp; III. $DE \\to A$`,
    options: [
      { key: "a", text: "I only" },
      { key: "b", text: "II only" },
      { key: "c", text: "I and III only" },
      { key: "d", text: "II and III only" }
    ],
    answer: "d",
    solution: `&bull; I. $AB \\to C$: violated because $(1,2)$ maps to both $C=3$ and $C=4$.<br>&bull; II. $B \\to D$: holds (every row has $D=4$).<br>&bull; III. $DE \\to A$: holds (every row has $A=1$).<br><strong>PDF note:</strong> The PDF answer key prints <em>(b)</em>, while its own solution text writes <em>"B&rarr;D, DE&rarr;A"</em> (which is <strong>(d)</strong>).<br>Answer: (d).`
  },
  {
    id: 12122, displayId: "Q2", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `Consider relation instance $R(A,B,C,D,E)$:<br><code>(a1,b1,c1,d1,e1)</code>, <code>(a2,b2,c2,d2,e2)</code>, <code>(a1,b3,c1,d1,e3)</code>, <code>(a2,b2,c3,d3,e4)</code>, <code>(a3,b3,c4,d4,e5)</code>, <code>(a2,b2,c5,d3,e6)</code>.<br>Which of the following FDs are <strong>not</strong> satisfied for the above relation instance?`,
    options: [
      { key: "a", text: "A → B" },
      { key: "b", text: "A → C" },
      { key: "c", text: "C → A" },
      { key: "d", text: "AB → C" }
    ],
    answer: ["a", "b", "d"],
    solution: `&bull; (a) $A \\to B$: violated (<code>a1</code> &rarr; <code>b1, b3</code>).<br>&bull; (b) $A \\to C$: violated (<code>a2</code> &rarr; <code>c2, c3, c5</code>).<br>&bull; (c) $C \\to A$: satisfied (each $C$ value maps to a unique $A$).<br>&bull; (d) $AB \\to C$: violated (<code>(a2,b2)</code> &rarr; <code>c2, c3, c5</code>).<br>Answer: (a), (b), (d).`
  },
  {
    id: 12123, displayId: "Q3", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `On the same relation instance $R(A,B,C,D,E)$:<br><code>(a1,b1,c1,d1,e1)</code>, <code>(a2,b2,c2,d2,e2)</code>, <code>(a1,b3,c1,d1,e3)</code>, <code>(a2,b2,c3,d3,e4)</code>, <code>(a3,b3,c4,d4,e5)</code>, <code>(a2,b2,c5,d3,e6)</code>.<br>Which of the following FDs <strong>are</strong> satisfied for the above relation instance?`,
    options: [
      { key: "a", text: "BC → A" },
      { key: "b", text: "AC → B" },
      { key: "c", text: "E → ABCD" },
      { key: "d", text: "D → A" }
    ],
    answer: ["a", "c", "d"],
    solution: `&bull; (a) $BC \\to A$: satisfied (all $(B,C)$ combinations are unique).<br>&bull; (b) $AC \\to B$: violated (<code>(a1,c1)</code> &rarr; <code>b1</code> and <code>b3</code>).<br>&bull; (c) $E \\to ABCD$: satisfied (all $E$ values are unique).<br>&bull; (d) $D \\to A$: satisfied (<code>d1&rarr;a1, d2&rarr;a2, d3&rarr;a2, d4&rarr;a3</code>).<br>Answer: (a), (c), (d).`
  },
  {
    id: 12124, displayId: "Q4", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Given $R(A, B, C, D)$ with FDs $F = \\{AB \\to C, A \\to D\\}$ and tuples:<br><code>(a1, b1, c1, d1)</code>, <code>(a1, b2, c2, ___)</code>, <code>(___, b1, c1, d3)</code>, <code>(a4, b1, c4, d4)</code>.<br>Domain of $D$ is $\\{d1,\\dots,d7\\}$ and domain of $A$ is $\\{a1, a2, a3, a4\\}$. What values could be inserted for the missing $D$ and $A$ entries respectively?`,
    options: [
      { key: "a", text: "d1 and a1 only" },
      { key: "b", text: "d5 and a4 only" },
      { key: "c", text: "d1 and either a2 or a3 only" },
      { key: "d", text: "None of the above" }
    ],
    answer: "c",
    solution: `From row 1 and $A \\to D$, <code>a1 &rarr; d1</code>, so the missing $D$ in row 2 must be <code>d1</code>.<br>For the missing $A$ in row 3 (with $D = d3$): it cannot be <code>a1</code> (already maps to <code>d1</code>) or <code>a4</code> (already maps to <code>d4</code>). Thus $A$ must be either <code>a2</code> or <code>a3</code>.<br>Answer: (c).`
  },
  {
    id: 12125, displayId: "Q5", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Suppose we have three tuples in a legal instance of $S(A, B, C)$:<br><code>(1, 2, 3)</code>, <code>(4, 2, 3)</code>, <code>(5, 3, 3)</code>.<br>Which dependency does <strong>NOT</strong> hold over $S$?`,
    options: [
      { key: "a", text: "A → B" },
      { key: "b", text: "BC → A" },
      { key: "c", text: "B → C" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `For $(B, C) = (2, 3)$, there are two different values of $A$ (<code>1</code> and <code>4</code>). Hence $BC \\to A$ does not hold.<br>Answer: (b).`
  },
  {
    id: 12126, displayId: "Q6", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `Consider the legal instance of $S(A, B, C)$:<br><code>(a, 10, T)</code>, <code>(b, 20, T)</code>, <code>(c, 20, F)</code>, <code>(c, 30, F)</code>.<br>Which of the following dependencies are <strong>violated</strong> by this instance?`,
    options: [
      { key: "a", text: "A → B" },
      { key: "b", text: "B → A" },
      { key: "c", text: "C → A" },
      { key: "d", text: "AC → B" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `&bull; (a) $A \\to B$: violated (<code>c &rarr; 20, 30</code>).<br>&bull; (b) $B \\to A$: violated (<code>20 &rarr; b, c</code>).<br>&bull; (c) $C \\to A$: violated (<code>T &rarr; a, b</code> and <code>F &rarr; c</code>).<br>&bull; (d) $AC \\to B$: violated (<code>(c, F) &rarr; 20, 30</code>).<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 12127, displayId: "Q7", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R(S, R, T)$ with tuples <code>(1,2,3)</code>, <code>(1,3,3)</code>, <code>(2,1,3)</code>, <code>(3,4,5)</code>.<br>Which tuple <code>&lt;S, R, T&gt;</code> can be inserted without violating $S \\to T$ and $R \\to T$?`,
    options: [
      { key: "a", text: "<1, 1, 2>" },
      { key: "b", text: "<3, 1, 2>" },
      { key: "c", text: "<2, 4, 1>" },
      { key: "d", text: "<2, 3, 3>" }
    ],
    answer: "d",
    solution: `&bull; (a) <code>&lt;1,1,2&gt;</code> violates $S \\to T$ (<code>1&rarr;3,2</code>).<br>&bull; (b) <code>&lt;3,1,2&gt;</code> violates $S \\to T$ (<code>3&rarr;5,2</code>).<br>&bull; (c) <code>&lt;2,4,1&gt;</code> violates $S \\to T$ (<code>2&rarr;3,1</code>).<br>&bull; (d) <code>&lt;2,3,3&gt;</code> preserves both $S \\to T$ (<code>2&rarr;3</code>) and $R \\to T$ (<code>3&rarr;3</code>).<br>Answer: (d).`
  },
  {
    id: 12128, displayId: "Q8", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider the following statements:<br>I. We can conclude if a functional dependency holds by examining a single relation instance.<br>II. We can conclude if a functional dependency is violated by examining a single relation instance.<br>Which statement(s) is/are true?`,
    options: [
      { key: "a", text: "Only statement I is true." },
      { key: "b", text: "Only statement II is true." },
      { key: "c", text: "Both I and II are true." },
      { key: "d", text: "Neither I nor II is true." }
    ],
    answer: "b",
    solution: `An FD is a schema-level constraint that must hold across <em>all</em> valid instances. A single instance can disprove (violate) an FD, but can never prove it always holds.<br>Answer: (b).`
  },
  {
    id: 12129, displayId: "Q9", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider the instance of $R(A, B, C)$: <code>(1,1,1)</code>, <code>(1,1,0)</code>, <code>(2,3,2)</code>, <code>(2,3,2)</code>.<br>We can conclude that:`,
    options: [
      { key: "a", text: "A functionally determines B and B functionally determines C" },
      { key: "b", text: "A functionally determines B and B does not functionally determine C" },
      { key: "c", text: "B does not functionally determine C" },
      { key: "d", text: "A does not functionally determine B and B does not functionally determine C" }
    ],
    answer: "c",
    solution: `From a single instance we can only conclude which FDs are <strong>violated</strong>. Here $B=1$ maps to both $C=1$ and $C=0$, so $B$ does not functionally determine $C$. We cannot conclude $A \\to B$ holds globally.<br>Answer: (c).`
  },
  {
    id: 12130, displayId: "Q10", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `Consider $R = \\{P, Q, R, S, T, U, V, W\\}$ with FDs $\\{W \\to U, RU \\to VW, PQ \\to ST, P \\to R, SV \\to WU, R \\to S\\}$.<br>Which of the following FDs can be deduced?`,
    options: [
      { key: "a", text: "PV → W" },
      { key: "b", text: "R → T" },
      { key: "c", text: "P → S" },
      { key: "d", text: "PQR → U" }
    ],
    answer: ["a", "c"],
    solution: `&bull; (a) $PV^+ = \\{P, V, R, S, W, U\\} \\ni W$ &rarr; True.<br>&bull; (b) $R^+ = \\{R, S\\} \\not\\ni T$ &rarr; False.<br>&bull; (c) $P^+ = \\{P, R, S\\} \\ni S$ &rarr; True.<br>&bull; (d) $PQR^+ = \\{P, Q, R, S, T\\} \\not\\ni U$ &rarr; False.<br>Answer: (a), (c).`
  },
  {
    id: 12131, displayId: "Q11", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `Consider $R(A, B, C, D, E)$ with FDs $\\{AB \\to CE, B \\to D, D \\to E\\}$.<br>Which of the following FDs can be deduced?`,
    options: [
      { key: "a", text: "AD → CE" },
      { key: "b", text: "BC → D" },
      { key: "c", text: "AB → A" },
      { key: "d", text: "B → E" }
    ],
    answer: ["b", "c", "d"],
    solution: `&bull; (a) $AD^+ = \\{A, D, E\\} \\not\\supseteq CE$ &rarr; False.<br>&bull; (b) $BC^+ = \\{B, C, D, E\\} \\ni D$ &rarr; True.<br>&bull; (c) $AB \\to A$ is trivial &rarr; True.<br>&bull; (d) $B^+ = \\{B, D, E\\} \\ni E$ &rarr; True.<br>Answer: (b), (c), (d).`
  },
  {
    id: 12132, displayId: "Q12", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `Which of the following conclusion(s) is/are valid?`,
    options: [
      { key: "a", text: "If {X→Y, XY→Z}, then {X→Z}." },
      { key: "b", text: "If {XY→Z, Z→X}, then {Z→Y}." },
      { key: "c", text: "If {XY→Z, Z→W}, then {X→W}." },
      { key: "d", text: "None of these." }
    ],
    answer: ["a"],
    solution: `&bull; (a) $X^+ = \\{X, Y, Z\\} \\ni Z$ &rarr; Valid (pseudotransitivity).<br>&bull; (b) $Z^+ = \\{Z, X\\} \\not\\ni Y$ &rarr; Invalid.<br>&bull; (c) $X^+ = \\{X\\} \\not\\ni W$ &rarr; Invalid.<br>Answer: (a).`
  },
  {
    id: 12133, displayId: "Q13", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `Let $R(A,B,C,D,E,F,G,H)$ satisfy: $A \\to B, CH \\to A, B \\to E, BD \\to C, EG \\to H, DE \\to F$.<br>Which of the following FDs is/are guaranteed to be satisfied by $R$?`,
    options: [
      { key: "a", text: "ADG → CH" },
      { key: "b", text: "CGH → BF" },
      { key: "c", text: "CDE → AF" },
      { key: "d", text: "ACG → DH" }
    ],
    answer: ["a"],
    solution: `Calculating attribute closures:<br>&bull; (a) $ADG^+ = \\{A,D,G,B,E,C,F,H\\} \\supseteq CH$ &rarr; <strong>True</strong>.<br>&bull; (b) $CGH^+ = \\{C,G,H,A,B,E\\} \\not\\supseteq BF$ &rarr; False.<br>&bull; (c) $CDE^+ = \\{C,D,E,F\\} \\not\\supseteq AF$ &rarr; False.<br>&bull; (d) $ACG^+ = \\{A,C,G,B,E,H\\} \\not\\supseteq DH$ &rarr; False.<br><strong>PDF note:</strong> The printed answer line erroneously says <em>(a),(c)&amp;(d)</em>, whereas the handwritten solution directly below correctly proves only <strong>(a)</strong> holds.`
  },
  {
    id: 12134, displayId: "Q14", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `Consider schema $R(A,B,C,D,E,F,H)$ with FDs $\\{A \\to D, AE \\to H, DF \\to BC, E \\to C, H \\to E\\}$.<br>Which of the following dependencies is/are implied?`,
    options: [
      { key: "a", text: "A → AD" },
      { key: "b", text: "A → DH" },
      { key: "c", text: "AED → C" },
      { key: "d", text: "DH → C" }
    ],
    answer: ["a", "c", "d"],
    solution: `&bull; (a) $A^+ = \\{A, D\\} \\supseteq AD$ &rarr; True.<br>&bull; (b) $A^+ = \\{A, D\\} \\not\\ni H$ &rarr; False.<br>&bull; (c) $AED^+ = \\{A, E, D, C, H\\} \\ni C$ &rarr; True.<br>&bull; (d) $DH^+ = \\{D, H, E, C\\} \\ni C$ &rarr; True.<br>Answer: (a), (c), (d).`
  },
  {
    id: 12135, displayId: "Q15", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `Consider $R(A,B,C,D,E,F,G)$ with FDs $\\{AB \\to CD, AF \\to D, DE \\to F, C \\to G, F \\to E, G \\to A\\}$.<br>Which of the following attribute closures is/are correct?`,
    options: [
      { key: "a", text: "CF+ = {A, C, D, E, F, G}" },
      { key: "b", text: "BG+ = {A, B, C, D, G}" },
      { key: "c", text: "AF+ = {A, C, D, E, F, G}" },
      { key: "d", text: "AB+ = {A, B, C, D, G}" }
    ],
    answer: ["a", "b", "d"],
    solution: `&bull; (a) $CF^+ = \\{C, F, G, E, A, D\\}$ &rarr; True.<br>&bull; (b) $BG^+ = \\{B, G, A, C, D\\}$ &rarr; True.<br>&bull; (c) $AF^+ = \\{A, F, D, E\\} \\ne \\{A,C,D,E,F,G\\}$ &rarr; False.<br>&bull; (d) $AB^+ = \\{A, B, C, D, G\\}$ &rarr; True.<br>Answer: (a), (b), (d).`
  },
  {
    id: 12136, displayId: "Q16", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `Consider relation $R(A, B, C, D, E)$ with FDs $\\{AB \\to C, B \\to D, DE \\to A\\}$.<br>Which of the following is/are possible candidate key(s) of $R$?`,
    options: [
      { key: "a", text: "AB" },
      { key: "b", text: "DE" },
      { key: "c", text: "ABE" },
      { key: "d", text: "BDE" }
    ],
    answer: ["c", "d"],
    solution: `Since $B$ and $E$ never appear on the RHS of any FD, both $B$ and $E$ must be in every candidate key.<br>&bull; $ABE^+ = \\{A, B, E, C, D\\}$ &rarr; Candidate key.<br>&bull; $BDE^+ = \\{B, D, E, A, C\\}$ &rarr; Candidate key.<br><strong>PDF quirk:</strong> The printed PDF key erroneously says <em>(a)&amp;(b)</em> and pastes a mismatched handwritten solution for a different relation. The true candidate keys for this FD set are <strong>(c) ABE</strong> and <strong>(d) BDE</strong>.`
  },
  {
    id: 12137, displayId: "Q17", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `Consider $R(A,B,C,D,E)$ with FDs $\\{A \\to B, AB \\to CD, D \\to ABCE\\}$.<br>Which of the following is/are candidate key(s) of $R$?`,
    options: [
      { key: "a", text: "A" },
      { key: "b", text: "D" },
      { key: "c", text: "AB" },
      { key: "d", text: "CD" }
    ],
    answer: ["a", "b"],
    solution: `&bull; $A^+ = \\{A, B, C, D, E\\}$ &rarr; Candidate key.<br>&bull; $D^+ = \\{A, B, C, D, E\\}$ &rarr; Candidate key.<br>&bull; $AB$ and $CD$ are non-minimal superkeys.<br>Answer: (a), (b).`
  },
  {
    id: 12138, displayId: "Q18", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R(A,B,C,D,E,F,G)$ with FDs $\\{AB \\to C, CD \\to E, EF \\to G, FG \\to E, DE \\to C, BC \\to A\\}$.<br>Which one of the following is a possible candidate key of $R$?`,
    options: [
      { key: "a", text: "ABEF" },
      { key: "b", text: "ACDF" },
      { key: "c", text: "BDFG" },
      { key: "d", text: "BCDE" }
    ],
    answer: "c",
    solution: `Attributes $B, D, F$ never appear on the RHS of any FD, so every candidate key must contain $BDF$. Only option (c) contains $BDF$: $BDFG^+ = \\{B, D, F, G, E, C, A\\} = R$.<br><strong>PDF note:</strong> The printed line says <em>(d)</em>, while the handwritten solution directly below correctly proves <strong>(c) BDFG</strong>.`
  },
  {
    id: 12139, displayId: "Q19", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R(A,B,C,D,E)$ with $F = \\{A \\to B, BC \\to E, ED \\to A\\}$.<br>Which of the following is <strong>not</strong> a candidate key of $R$?`,
    options: [
      { key: "a", text: "CDE" },
      { key: "b", text: "ACD" },
      { key: "c", text: "BCD" },
      { key: "d", text: "ABC" }
    ],
    answer: "d",
    solution: `$C$ and $D$ never appear on the RHS of any FD, so every candidate key must contain $CD$. Option (d) <code>ABC</code> does not contain $D$, so it cannot be a candidate key.<br>Answer: (d).`
  },
  {
    id: 12140, displayId: "Q20", subject: "DBMS", topic: "Normalization", type: "NAT", marks: 1,
    question: `Consider $R(A,B,C,D,E)$ with FDs $\\{A \\to B, B \\to C, C \\to B, B \\to E\\}$.<br>How many candidate keys are possible in $R$?`,
    answer: "1",
    solution: `$A$ and $D$ never appear on the RHS, so they must be in every key. $AD^+ = \\{A, D, B, C, E\\} = R$. Thus there is only 1 candidate key: $AD$.<br>Answer: 1.`
  },
  {
    id: 12141, displayId: "Q21", subject: "DBMS", topic: "Normalization", type: "NAT", marks: 1,
    question: `Consider $R(A,B,C,D,E)$ with FDs $\\{AB \\to C, CD \\to E, C \\to A, C \\to D, D \\to B\\}$.<br>How many candidate keys are possible in $R$?`,
    answer: "3",
    solution: `Checking closures:<br>&bull; $C^+ = \\{C, A, D, B, E\\} = R$<br>&bull; $AB^+ = \\{A, B, C, D, E\\} = R$<br>&bull; $AD^+ = \\{A, D, B, C, E\\} = R$<br>No other minimal sets cover $R$. Total candidate keys = 3 (<code>C, AB, AD</code>).<br>Answer: 3.`
  },
  {
    id: 12142, displayId: "Q22", subject: "DBMS", topic: "Normalization", type: "NAT", marks: 1,
    question: `Consider $R(A,B,C,D,E)$ with FDs $\\{A \\to BC, CD \\to E, B \\to D, E \\to A\\}$.<br>How many <strong>super keys</strong> are possible in $R$?`,
    answer: "27",
    solution: `Candidate keys: $A, E, BC, CD$.<br>Total non-empty subsets of 5 attributes = $2^5 - 1 = 31$.<br>Subsets containing <em>none</em> of the candidate keys: $\\{B\\}, \\{C\\}, \\{D\\}, \\{BD\\}$ (4 subsets).<br>Total super keys = $31 - 4 = 27$.<br>Answer: 27.`
  },
  {
    id: 12143, displayId: "Q23", subject: "DBMS", topic: "Normalization", type: "NAT", marks: 1,
    question: `Let relation $R$ have attributes $\\{A, B, C, D\\}$ and $A$ is the only candidate key. How many super keys are possible?`,
    answer: "8",
    solution: `With $A$ fixed in the key, each of the remaining 3 attributes ($B, C, D$) can be included or excluded: $2^3 = 8$.<br>Answer: 8.`
  },
  {
    id: 12144, displayId: "Q24", subject: "DBMS", topic: "Normalization", type: "NAT", marks: 1,
    question: `Let relation $R$ have attributes $\\{A, B, C, D, E\\}$. What is the maximum number of super keys possible in $R$?`,
    answer: "31",
    solution: `Every non-empty subset of the 5 attributes can be a super key (when every single attribute is a candidate key): $2^5 - 1 = 31$.<br>Answer: 31.`
  },
  {
    id: 12145, displayId: "Q25", subject: "DBMS", topic: "Normalization", type: "NAT", marks: 1,
    question: `Let relation $R$ have attributes $\\{A, B, C, D, E\\}$ and <code>ABC</code> is the only candidate key. How many super keys are possible?`,
    answer: "4",
    solution: `Remaining attributes are $D$ and $E$, giving $2^2 = 4$ super keys: <code>ABC, ABCD, ABCE, ABCDE</code>.<br>Answer: 4.`
  },
  {
    id: 12146, displayId: "Q26", subject: "DBMS", topic: "Normalization", type: "NAT", marks: 1,
    question: `Let relation $R$ have attributes $\\{A, B, C, D, E\\}$ and $A$ and $B$ are the only candidate keys. How many super keys are possible?`,
    answer: "24",
    solution: `By inclusion-exclusion:<br>Super keys containing $A$ = $2^4 = 16$<br>Super keys containing $B$ = $2^4 = 16$<br>Super keys containing $AB$ = $2^3 = 8$<br>Total = $16 + 16 - 8 = 24$.<br>Answer: 24.`
  },
  {
    id: 12147, displayId: "Q27", subject: "DBMS", topic: "Normalization", type: "NAT", marks: 1,
    question: `Let relation $R$ have attributes $\\{A, B, C, D, E\\}$ and $A$ and $BC$ are the only candidate keys. How many super keys are possible?`,
    answer: "20",
    solution: `By inclusion-exclusion:<br>$|\\text{SK}(A)| = 2^4 = 16$, $|\\text{SK}(BC)| = 2^3 = 8$, $|\\text{SK}(ABC)| = 2^2 = 4$.<br>Total = $16 + 8 - 4 = 20$.<br>Answer: 20.`
  },
  {
    id: 12148, displayId: "Q28", subject: "DBMS", topic: "Normalization", type: "NAT", marks: 1,
    question: `Let relation $R$ have attributes $\\{A, B, C, D, E\\}$ and $AB$ and $AC$ are the only candidate keys. How many super keys are possible?`,
    answer: "12",
    solution: `By inclusion-exclusion:<br>$|\\text{SK}(AB)| = 2^3 = 8$, $|\\text{SK}(AC)| = 2^3 = 8$, $|\\text{SK}(ABC)| = 2^2 = 4$.<br>Total = $8 + 8 - 4 = 12$.<br>Answer: 12.`
  },
  {
    id: 12149, displayId: "Q29", subject: "DBMS", topic: "Normalization", type: "NAT", marks: 1,
    question: `Let relation $R$ have attributes $\\{A, B, C, D, E\\}$ and $AB$ and $CD$ are the only candidate keys. How many super keys are possible?`,
    answer: "14",
    solution: `By inclusion-exclusion:<br>$|\\text{SK}(AB)| = 2^3 = 8$, $|\\text{SK}(CD)| = 2^3 = 8$, $|\\text{SK}(ABCD)| = 2^1 = 2$.<br>Total = $8 + 8 - 2 = 14$.<br>Answer: 14.`
  },
  {
    id: 12150, displayId: "Q30", subject: "DBMS", topic: "Normalization", type: "NAT", marks: 2,
    question: `Consider $R(A,B,C,D,E,F,G,H)$ with FDs $\\{CH \\to G, A \\to BC, B \\to CFH, E \\to A, F \\to EG\\}$.<br>How many super keys are possible in relation $R$?`,
    answer: "120",
    solution: `$D$ is absent from all RHS, so it is in every key. The candidate keys are $AD, BD, ED, FD$ (4 keys of size 2; total attributes $n=8$).<br>By inclusion-exclusion:<br>$4 \\cdot 2^6 - \\binom{4}{2} \\cdot 2^5 + \\binom{4}{3} \\cdot 2^4 - \\binom{4}{4} \\cdot 2^3$<br>$= 256 - 192 + 64 - 8 = 120$.<br>Answer: 120.`
  },
  {
    id: 12151, displayId: "Q31", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Assume $X$ and $Y$ are subsets of attributes of $R$, and $X$ is a strict superset of $Y$. Consider:<br>S1: If $Y$ is a superkey, then $X$ is a superkey.<br>S2: If $X$ is a superkey, then $Y$ is a superkey as well.<br>Which statement(s) is/are true?`,
    options: [
      { key: "a", text: "Only S1" },
      { key: "b", text: "Only S2" },
      { key: "c", text: "Both S1 and S2" },
      { key: "d", text: "Neither S1 nor S2" }
    ],
    answer: "a",
    solution: `Any superset of a superkey is also a superkey (S1 true). A proper subset of a superkey need not be a superkey (S2 false).<br>Answer: (a).`
  },
  {
    id: 12152, displayId: "Q32", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `Consider $R(A,B,C,D)$ with two sets of FDs:<br>$F = \\{A \\to B, B \\to C, AB \\to D\\}$<br>$G = \\{A \\to B, B \\to C, A \\to C, A \\to D\\}$<br>Which statement(s) is/are true?`,
    options: [
      { key: "a", text: "F and G are equivalent" },
      { key: "b", text: "F is subset of G" },
      { key: "c", text: "G is subset of F" },
      { key: "d", text: "F and G are not equivalent" }
    ],
    answer: ["a", "b", "c"],
    solution: `Every FD of $F$ is derivable from $G$ (under $G$, $AB^+ = \\{A,B,C,D\\} \\ni D$), so $F \\subseteq G$. Every FD of $G$ is derivable from $F$ (under $F$, $A^+ = \\{A,B,C,D\\} \\supseteq CD$), so $G \\subseteq F$. Hence $F$ and $G$ are equivalent.<br>Answer: (a), (b), (c).`
  },
  {
    id: 12153, displayId: "Q33", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R(A,B,C,D)$ with:<br>$F = \\{A \\to B, B \\to C, A \\to C\\}$<br>$G = \\{A \\to B, B \\to C, A \\to D\\}$<br>Which statement is true?`,
    options: [
      { key: "a", text: "F and G are equivalent" },
      { key: "b", text: "F is subset of G" },
      { key: "c", text: "G is subset of F" },
      { key: "d", text: "F and G are not equivalent" }
    ],
    answer: "b",
    solution: `Under $G$, $A \\to B$ and $B \\to C$ give $A \\to C$, so $F \\subseteq G$. Under $F$, $A^+ = \\{A, B, C\\} \\not\\ni D$, so $A \\to D$ is not implied by $F$, hence $G \\not\\subseteq F$.<br>Answer: (b).`
  },
  {
    id: 12154, displayId: "Q34", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `Consider $R(A,B,C,D,E,F)$ with:<br>$F = \\{A \\to C, AC \\to D, E \\to AD, E \\to F\\}$<br>$G = \\{A \\to CD, E \\to AF\\}$<br>Which statement(s) is/are true?`,
    options: [
      { key: "a", text: "F and G are equivalent" },
      { key: "b", text: "F is subset of G" },
      { key: "c", text: "G is subset of F" },
      { key: "d", text: "F and G are not equivalent" }
    ],
    answer: ["a", "b", "c"],
    solution: `Under $G$: $A^+ = \\{A,C,D\\}$ covers $A\\to C, AC\\to D$; $E^+ = \\{E,A,F,C,D\\}$ covers $E\\to AD, E\\to F$. So $F \\subseteq G$.<br>Under $F$: $A^+ = \\{A,C,D\\}$ covers $A\\to CD$; $E^+ = \\{E,A,D,F,C\\}$ covers $E\\to AF$. So $G \\subseteq F$.<br>Answer: (a), (b), (c).`
  },
  {
    id: 12155, displayId: "Q35", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `Consider $R(A,B,C,D,E,F)$ (with $H$ in FDs) and:<br>$F = \\{CD \\to AB, C \\to D, D \\to EH, AE \\to C, A \\to C, B \\to D\\}$<br>$G = \\{B \\to D, CD \\to AE, CD \\to BE, D \\to EH, A \\to C, C \\to B\\}$<br>Which statement(s) is/are true?`,
    options: [
      { key: "a", text: "F and G are equivalent" },
      { key: "b", text: "F is subset of G" },
      { key: "c", text: "G is subset of F" },
      { key: "d", text: "F and G are not equivalent" }
    ],
    answer: ["a", "b", "c"],
    solution: `Under $G$: $CD^+ = \\{C,D,A,E,B,H\\}$, $C^+ = \\{C,B,D,A,E,H\\}$, $AE^+ = \\{A,E,C,B,D,H\\}$ — all FDs in $F$ are implied.<br>Under $F$: $CD^+ = \\{C,D,A,B,E,H\\}$, $C^+ = \\{C,D,A,B,E,H\\}$ — all FDs in $G$ are implied.<br>Hence $F \\equiv G$.<br>Answer: (a), (b), (c).`
  },
  {
    id: 12156, displayId: "Q36", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Let $R(A,B,C,D)$ hold $F_1 = \\{A \\to B, B \\to C, C \\to A\\}$. Which set of FDs is equivalent to $F_1$?`,
    options: [
      { key: "a", text: "A → BC, B → AC" },
      { key: "b", text: "B → A, B → C, C → B" },
      { key: "c", text: "B → AC, C → AB" },
      { key: "d", text: "A → BC, B → AC, C → AB" }
    ],
    answer: "d",
    solution: `In $F_1$, $A, B, C$ form a cycle so $A^+ = B^+ = C^+ = \\{A, B, C\\}$.<br>&bull; (a) $C$ cannot derive $A$.<br>&bull; (b) $A$ cannot derive $B$.<br>&bull; (c) $A$ cannot derive $B$.<br>&bull; (d) $A^+ = B^+ = C^+ = \\{A,B,C\\}$, equivalent to $F_1$.<br>Answer: (d).`
  },
  {
    id: 12157, displayId: "Q37", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `Given $R(A,B,C,D)$ with FDs $\\{AB \\to C, BC \\to D, A \\to B\\}$, which statement(s) is/are true?`,
    options: [
      { key: "a", text: "B → C is a member of F+" },
      { key: "b", text: "ABC → D is a member of F+" },
      { key: "c", text: "CD → CD is a member of F+" },
      { key: "d", text: "None of the above" }
    ],
    answer: ["b", "c"],
    solution: `&bull; (a) $B^+ = \\{B\\} \\not\\ni C$ &rarr; False.<br>&bull; (b) $ABC^+ = \\{A,B,C,D\\} \\ni D$ &rarr; True.<br>&bull; (c) $CD \\to CD$ is trivial, hence always in $F^+$ &rarr; True.<br>Answer: (b), (c).`
  },
  {
    id: 12158, displayId: "Q38", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Suppose $R(A,B,C,D,E)$ has FDs $\\{A \\to DE, D \\to B, E \\to C\\}$. If we project $R$ (and its FDs) onto $R_1(A, B, C)$, what is true about the key(s) for $R_1$?`,
    options: [
      { key: "a", text: "Only ABC is a key" },
      { key: "b", text: "Only A is a key" },
      { key: "c", text: "Only DE is a key" },
      { key: "d", text: "A, B, and C are each keys." }
    ],
    answer: "b",
    solution: `In $R$, $A^+ = \\{A, D, E, B, C\\}$. Projected onto $R_1(A,B,C)$, we have $A \\to B$ and $A \\to C$, so $A$ is the only candidate key.<br>Answer: (b).`
  }
];
