window.TOC_REGULAR_3 = [
  {
    id: 14101, displayId: "Q91", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "MCQ", marks: 1,
    question: `Consider the following NFA over $\\Sigma = \\{a\\}$ (start: <code>q0</code>, final: <code>q0</code>):<pre class="code-block">-&gt; (q0) --(a)--&gt; q1
    q1  --(λ)--&gt; q2
    q2  --(λ)--&gt; (q0)</pre>What is the complement of the language accepted by this NFA?`,
    options: [
      { key: "a", text: "∅" },
      { key: "b", text: "{λ}" },
      { key: "c", text: "a*" },
      { key: "d", text: "a+" }
    ],
    answer: "b",
    solution: `<em>PDF note:</em> The PDF's printed solution states the language accepted by the NFA is $\\{a^k \\mid k > 0\\}$, so its complement is $\\{\\lambda\\}$ (option b). (In the drawn diagram, <code>q0</code> is shown double-circled as final, which would actually accept $a^*$ and have complement $\\emptyset$; we follow the PDF's stated key.)<br>Answer: (b).`
  },
  {
    id: 14102, displayId: "Q92", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "MCQ", marks: 1,
    question: `Consider the following DFA $D$ (start: <code>q1</code>, final: <code>q2</code>):<pre class="code-block">State | 0  | 1
-&gt; q1 | q2 | q1
  (q2)| q2 | q2</pre>The complement of $L(D)$ is equivalent to:`,
    options: [
      { key: "a", text: "1+" },
      { key: "b", text: "1*" },
      { key: "c", text: "1* + 0*" },
      { key: "d", text: "1(0+1)*" }
    ],
    answer: "b",
    solution: `$L(D) = 1^*0(0+1)^*$ (strings containing at least one <code>0</code>). Therefore $\\overline{L(D)} = 1^*$.<br>Answer: (b).`
  },
  {
    id: 14103, displayId: "Q93", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "MCQ", marks: 1,
    question: `Using the same DFA $D$ from Q92 ($L(D) = 1^*0(0+1)^*$), the reverse of $L(D)$ is equivalent to:`,
    options: [
      { key: "a", text: "01*" },
      { key: "b", text: "1*0(0+1)*" },
      { key: "c", text: "(0+1)*01*" },
      { key: "d", text: "(0+1)* + 01*" }
    ],
    answer: "c",
    solution: `$L(D)^R = (1^*0(0+1)^*)^R = (0+1)^*01^*$.<br>Answer: (c).`
  },
  {
    id: 14104, displayId: "Q94", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "MSQ", marks: 1,
    question: `<strong>Common data for Q94–Q113:</strong> Two DFAs $D_1$ and $D_2$ over $\\{0, 1\\}$:<pre class="code-block">DFA D1 (start: q1, final: q2):   L(D1) = 0*1(0+1)*
  q1 --0--&gt; q1,  q1 --1--&gt; (q2),  (q2) --0,1--&gt; (q2)

DFA D2 (start: q1, final: q2):   L(D2) = 1*0(0+1)*
  q1 --1--&gt; q1,  q1 --0--&gt; (q2),  (q2) --0,1--&gt; (q2)</pre>If $L(D) = L(D_1) \\cup L(D_2)$, which regular expression(s) is/are equivalent to $L(D)$?`,
    options: [
      { key: "a", text: "(0 + 1)*" },
      { key: "b", text: "(01 + 10)(0 + 1)*" },
      { key: "c", text: "(0*1 + 1*0)(0 + 1)*" },
      { key: "d", text: "(0 + 1)+" }
    ],
    answer: ["c", "d"],
    solution: `$L(D_1) \\cup L(D_2) = 0^*1(0+1)^* + 1^*0(0+1)^* = (0^*1 + 1^*0)(0+1)^* = (0+1)^+$.<br>Answer: (c), (d).`
  },
  {
    id: 14105, displayId: "Q95", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "MCQ", marks: 1,
    question: `With $D_1, D_2$ from Q94, if $L(D) = L(D_1) \\cap L(D_2)$, then $L(D)$ is equivalent to:`,
    options: [
      { key: "a", text: "∅" },
      { key: "b", text: "(01 + 10)(0 + 1)*" },
      { key: "c", text: "(00*1 + 11*0)(0 + 1)*" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `$L(D_1) \\cap L(D_2)$ consists of strings containing at least one <code>0</code> and at least one <code>1</code>: $(00^*1 + 11^*0)(0+1)^*$.<br>Answer: (c).`
  },
  {
    id: 14106, displayId: "Q96", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "MCQ", marks: 1,
    question: `With $D_1, D_2$ from Q94, if $L(D) = L(D_1) - L(D_2)$, then $L(D)$ is equivalent to:`,
    options: [
      { key: "a", text: "1*" },
      { key: "b", text: "1+" },
      { key: "c", text: "1(0 + 1)*" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `$L(D_1) - L(D_2) = L(D_1) \\cap \\overline{L(D_2)} = 0^*1(0+1)^* \\cap 1^* = 1^+$.<br>Answer: (b).`
  },
  {
    id: 14107, displayId: "Q97", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "MCQ", marks: 1,
    question: `With $D_1, D_2$ from Q94, if $L(D) = L(D_1) \\cdot L(D_2)$, then $L(D)$ is equivalent to:`,
    options: [
      { key: "a", text: "0*11*0(0 + 1)*" },
      { key: "b", text: "0*1(0+1)*1*0(0+1)*" },
      { key: "c", text: "(0 + 1)*" },
      { key: "d", text: "(0 + 1)+" }
    ],
    answer: "b",
    solution: `Concatenating $L(D_1) = 0^*1(0+1)^*$ and $L(D_2) = 1^*0(0+1)^*$ directly gives $0^*1(0+1)^*1^*0(0+1)^*$.<br>Answer: (b).`
  },
  {
    id: 14108, displayId: "Q98", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "MCQ", marks: 1,
    question: `With $D_1, D_2$ from Q94, if $L(D) = L(D_1)^R \\cdot L(D_2)^R$, then the regular expression for $L(D)^R$ is:`,
    options: [
      { key: "a", text: "(0 + 1)*" },
      { key: "b", text: "(0+1)*1*0(0+1)*10*" },
      { key: "c", text: "0*1(0+1)*1*0(0+1)*" },
      { key: "d", text: "(0+1)*01*(0+1)*10*" }
    ],
    answer: "d",
    solution: `$(L(D_1)^R \\cdot L(D_2)^R)^R = L(D_2) \\cdot L(D_1) = 1^*0(0+1)^*0^*1(0+1)^*$.<br><em>Note:</em> The PDF's handwritten solution reverses the order incorrectly to obtain option (d) $(0+1)^*01^*(0+1)^*10^*$.<br>Answer: (d).`
  },
  {
    id: 14109, displayId: "Q99", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "MCQ", marks: 1,
    question: `With $D_1, D_2$ from Q94, if $L(D) = L(D_1) \\cup L(D_2)$, then the complement of $L(D)$ is:`,
    options: [
      { key: "a", text: "λ" },
      { key: "b", text: "0+ + 1+" },
      { key: "c", text: "0* + 1*" },
      { key: "d", text: "0*1*" }
    ],
    answer: "a",
    solution: `$L(D) = L(D_1) \\cup L(D_2) = (0+1)^+$, so $\\overline{L(D)} = \\{\\lambda\\}$.<br>Answer: (a).`
  },
  {
    id: 14110, displayId: "Q100", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "MCQ", marks: 1,
    question: `With $D_1, D_2$ from Q94, if $L(D) = L(D_1) \\cap L(D_2)$, then the complement of $L(D)$ is:`,
    options: [
      { key: "a", text: "λ" },
      { key: "b", text: "0+ + 1+" },
      { key: "c", text: "0* + 1*" },
      { key: "d", text: "(0+1 + 1+0)(0+1)*" }
    ],
    answer: "c",
    solution: `By De Morgan's law, $\\overline{L(D_1) \\cap L(D_2)} = \\overline{L(D_1)} \\cup \\overline{L(D_2)} = 0^* + 1^*$.<br>Answer: (c).`
  },
  {
    id: 14111, displayId: "Q101", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "MSQ", marks: 1,
    question: `With $D_1, D_2$ from Q94, if $L(D) = L(D_1)^* \\cup L(D_2)^*$, which regular expression(s) is/are equivalent to $L(D)$?`,
    options: [
      { key: "a", text: "(01 + 10)*" },
      { key: "b", text: "(0 + 1)*" },
      { key: "c", text: "0*1*(0+1)*" },
      { key: "d", text: "None of these" }
    ],
    answer: ["b", "c"],
    solution: `Both $L(D_1)^*$ and $L(D_2)^*$ equal $(0+1)^*$. Notice $0^*1^*(0+1)^*$ also equals $(0+1)^*$.<br>Answer: (b), (c).`
  },
  {
    id: 14112, displayId: "Q102", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "NAT", marks: 1,
    question: `With $D_1, D_2$ from Q94, what is the minimum number of states required to construct the DFA for $L(D_1) \\cup L(D_2)$?`,
    answer: "2",
    solution: `$L(D_1) \\cup L(D_2) = (0+1)^+$. The minimal DFA has <strong>2</strong> states: start (non-final) transitions on <code>0,1</code> to final state with self-loop on <code>0,1</code>.<br>Answer: 2.`
  },
  {
    id: 14113, displayId: "Q103", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "NAT", marks: 1,
    question: `With $D_1, D_2$ from Q94, what is the minimum number of states required to construct the DFA for $L(D_1) \\cap L(D_2)$?`,
    answer: "4",
    solution: `The product automaton tracks (seen 0?, seen 1?) with 4 states: $(0,0), (1,0), (0,1), (1,1)$ where only $(1,1)$ is accepting. All 4 states are distinguishable.<br>Answer: 4.`
  },
  {
    id: 14114, displayId: "Q104", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "NAT", marks: 1,
    question: `With $D_1, D_2$ from Q94, what is the minimum number of states required to construct the DFA for $\\overline{L(D_1)} \\cap \\overline{L(D_2)}$?`,
    answer: "2",
    solution: `By De Morgan's law, $\\overline{L(D_1)} \\cap \\overline{L(D_2)} = \\overline{L(D_1) \\cup L(D_2)} = \\{\\lambda\\}$. Complementing the 2-state DFA of Q102 gives <strong>2</strong> states.<br>Answer: 2.`
  },
  {
    id: 14115, displayId: "Q105", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "NAT", marks: 1,
    question: `With $D_1, D_2$ from Q94, what is the minimum number of states required to construct the DFA for $\\overline{L(D_1)} \\cup \\overline{L(D_2)}$?`,
    answer: "4",
    solution: `By De Morgan's law, $\\overline{L(D_1)} \\cup \\overline{L(D_2)} = \\overline{L(D_1) \\cap L(D_2)}$. Complementing the 4-state minimal DFA from Q103 keeps <strong>4</strong> states.<br>Answer: 4.`
  },
  {
    id: 14116, displayId: "Q106", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "NAT", marks: 1,
    question: `With $D_1, D_2$ from Q94, what is the minimum number of states required to construct the DFA for $\\overline{L(D_1)} \\cdot \\overline{L(D_2)}$?`,
    answer: "3",
    solution: `$\\overline{L(D_1)} = 0^*$ and $\\overline{L(D_2)} = 1^*$, so $\\overline{L(D_1)} \\cdot \\overline{L(D_2)} = 0^*1^*$. Minimal DFA has <strong>3</strong> states: <code>q0</code> (accept, 0&rarr;q0, 1&rarr;q1), <code>q1</code> (accept, 1&rarr;q1, 0&rarr;dead), and <code>dead</code>.<br>Answer: 3.`
  },
  {
    id: 14117, displayId: "Q107", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "NAT", marks: 1,
    question: `With $D_1, D_2$ from Q94, what is the minimum number of states required to construct the DFA for $L(D_1) \\cdot L(D_2)$?`,
    answer: "3",
    solution: `Minimizing the subset construction for $0^*1(0+1)^*1^*0(0+1)^*$ yields 3 equivalence classes: $\\{1\\}$, $\\{2, 23\\}$ (seen 1, not yet seen 0 after it), and $\\{24, 234\\}$ (accepting). Total = <strong>3</strong> states.<br>Answer: 3.`
  },
  {
    id: 14118, displayId: "Q108", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "MSQ", marks: 1,
    question: `With $D_1, D_2$ from Q94, which of the following grammars accept $L(D_1) \\cup L(D_2)$?`,
    options: [
      { key: "a", text: "S -> 0S | 1S | 0 | 1" },
      { key: "b", text: "S -> 0A | 1B,  A -> 0A | λ,  B -> 1B | λ" },
      { key: "c", text: "S -> 0S1 | 1S0 | 0S | 1S | 0 | 1" },
      { key: "d", text: "None of the above" }
    ],
    answer: ["a", "c"],
    solution: `$L(D_1) \\cup L(D_2) = (0+1)^+$. Both (a) and (c) generate $(0+1)^+$. Grammar (b) generates $0^+ + 1^+$.<br>Answer: (a), (c).`
  },
  {
    id: 14119, displayId: "Q109", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "MSQ", marks: 1,
    question: `With $D_1, D_2$ from Q94, which of the following grammars accept $L(D_1) \\cap L(D_2)$?`,
    options: [
      { key: "a", text: "S -> 0X1A | 1Y0A,  X -> 0X | λ,  Y -> 1Y | λ,  A -> 0A | 1A | λ" },
      { key: "b", text: "S -> XY,  X -> 0A1 | 1B0,  A -> 0A | λ,  B -> 1B | λ,  Y -> 0Y | 1Y | λ" },
      { key: "c", text: "S -> 0S | 1S | 0 | 1" },
      { key: "d", text: "None of the above" }
    ],
    answer: ["a", "b"],
    solution: `$L(D_1) \\cap L(D_2) = (00^*1 + 11^*0)(0+1)^*$. Both (a) and (b) generate this language.<br>Answer: (a), (b).`
  },
  {
    id: 14120, displayId: "Q110", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "MSQ", marks: 1,
    question: `With $D_1, D_2$ from Q94, which of the following grammars accept $L(D_1)^R \\cup L(D_2)^R$?`,
    options: [
      { key: "a", text: "S -> 0S | 1S | 0 | 1" },
      { key: "b", text: "S -> 0A | 1B,  A -> 0A | λ,  B -> 1B | λ" },
      { key: "c", text: "S -> 0S1 | 1S0 | 0S | 1S | 0 | 1" },
      { key: "d", text: "None of the above" }
    ],
    answer: ["a", "c"],
    solution: `$L(D_1)^R \\cup L(D_2)^R = (0+1)^*10^* + (0+1)^*01^* = (0+1)^+$. Both (a) and (c) generate $(0+1)^+$.<br>Answer: (a), (c).`
  },
  {
    id: 14121, displayId: "Q111", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "MSQ", marks: 1,
    question: `With $D_1, D_2$ from Q94, which of the following grammars accept $L(D_1) \\cdot L(D_2)$?`,
    options: [
      { key: "a", text: "S -> AB,  A -> X1Z,  X -> 0X | λ,  B -> Y0Z,  Y -> 1Y | λ,  Z -> 0Z | 1Z | λ" },
      { key: "b", text: "S -> 0S | 1S | 0 | 1" },
      { key: "c", text: "S -> 0S1 | 1S0 | 0S | 1S | 0 | 1" },
      { key: "d", text: "None of the above" }
    ],
    answer: ["a"],
    solution: `In (a), $A$ generates $0^*1(0+1)^* = L(D_1)$ and $B$ generates $1^*0(0+1)^* = L(D_2)$, so $S \\to AB$ generates $L(D_1) \\cdot L(D_2)$.<br>Answer: (a).`
  },
  {
    id: 14122, displayId: "Q112", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "MSQ", marks: 1,
    question: `With $D_1, D_2$ from Q94, which of the following grammar(s) accept $\\overline{L(D_1)} \\cdot \\overline{L(D_2)}$?`,
    options: [
      { key: "a", text: "S -> 0S | 1S" },
      { key: "b", text: "S -> λ" },
      { key: "c", text: "S -> 0S | 1S | 0 | 1" },
      { key: "d", text: "S -> XY,  X -> 0X | λ,  Y -> 1Y | λ" }
    ],
    answer: ["d"],
    solution: `$\\overline{L(D_1)} \\cdot \\overline{L(D_2)} = 0^*1^*$. Only (d) generates $0^*1^*$.<br><em>PDF typo:</em> Option (d) prints <code>Y -&gt; 1S | λ</code> in the question instead of <code>Y -&gt; 1Y | λ</code> (the handwritten solution uses <code>Y -&gt; 1Y | λ</code>).<br>Answer: (d).`
  },
  {
    id: 14123, displayId: "Q113", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "MCQ", marks: 1,
    question: `With $D_1, D_2$ from Q94, which grammar accepts $\\overline{L(D_1)} \\cap \\overline{L(D_2)}$?`,
    options: [
      { key: "a", text: "S -> 0S | 1S" },
      { key: "b", text: "S -> λ" },
      { key: "c", text: "S -> 1S | 0S | 0 | 1" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `$\\overline{L(D_1)} \\cap \\overline{L(D_2)} = \\overline{L(D_1) \\cup L(D_2)} = \\{\\lambda\\}$, generated by $S \\to \\lambda$.<br>Answer: (b).`
  },
  {
    id: 14124, displayId: "Q114", subject: "Theory of Computation", topic: "DFA/NFA Operations & Closure", type: "MCQ", marks: 1,
    question: `Consider the following NFA $M$ (start: <code>q0</code>, final: <code>q5</code>):<pre class="code-block">-&gt; q0 --(a,b)--&gt; q0
   q0 --(a)--&gt; q1 --(a)--&gt; q2 --(b)--&gt; q3 --(a)--&gt; q4 --(b)--&gt; (q5)</pre>The regular expression for the reverse of $L(M)$ is:`,
    options: [
      { key: "a", text: "(a + b)*{λ + a + aa + aab + aaba + aabbab}" },
      { key: "b", text: "(aabab)(a + b)*" },
      { key: "c", text: "babaa(a + b)*" },
      { key: "d", text: "None of the above" }
    ],
    answer: "c",
    solution: `$L(M) = (a+b)^*aabab$. Reversing gives $L(M)^R = babaa(a+b)^*$.<br>Answer: (c).`
  },
  {
    id: 14125, displayId: "Q115", subject: "Theory of Computation", topic: "Epsilon-Closure & NFA", type: "MSQ", marks: 1,
    question: `Consider the following $\\varepsilon$-NFA (start: <code>q0</code>, final: <code>q4</code>):<pre class="code-block">-&gt; q0 --(ε)--&gt; q1 --(0)--&gt; q3 --(1)--&gt; (q4)
   q0 --(ε)--&gt; q2 --(1)--&gt; q3</pre>Which of the following statements is/are true?`,
    options: [
      { key: "a", text: "ε-closure{q0} = {q0, q1, q2}" },
      { key: "b", text: "ε-closure{q1} = {q1, q2}" },
      { key: "c", text: "ε-closure{q2} = {q0, q2}" },
      { key: "d", text: "ε-closure{q3} = {q3}" }
    ],
    answer: ["a", "d"],
    solution: `&bull; $\\varepsilon\\text{-closure}\\{q_0\\} = \\{q_0, q_1, q_2\\}$ (true)<br>&bull; $\\varepsilon\\text{-closure}\\{q_1\\} = \\{q_1\\}$ (so (b) is false)<br>&bull; $\\varepsilon\\text{-closure}\\{q_2\\} = \\{q_2\\}$ (so (c) is false)<br>&bull; $\\varepsilon\\text{-closure}\\{q_3\\} = \\{q_3\\}$ (true)<br>Answer: (a), (d).`
  },
  {
    id: 14126, displayId: "Q116", subject: "Theory of Computation", topic: "Epsilon-Closure & NFA", type: "MSQ", marks: 1,
    question: `Consider the following $\\varepsilon$-NFA (start: <code>A</code>, final: <code>C</code>):<pre class="code-block">-&gt; A --(1)--&gt; A,   A --(0, ε)--&gt; B,   A --(0)--&gt; (C)
   B --(1)--&gt; B,   B --(ε)--&gt; (C)
  (C) --(0,1)--&gt; (C)</pre>Which of the following statements is/are true?`,
    options: [
      { key: "a", text: "ε-closure{A} = {A, B, C}" },
      { key: "b", text: "ε-closure{B} = {B, C}" },
      { key: "c", text: "ε-closure{C} = {C}" },
      { key: "d", text: "ε-closure{A} = {A, B}" }
    ],
    answer: ["a", "b", "c"],
    solution: `Since $A \\xrightarrow{\\varepsilon} B \\xrightarrow{\\varepsilon} C$, we have:<br>&bull; $\\varepsilon\\text{-closure}\\{A\\} = \\{A, B, C\\}$ (a true, d false)<br>&bull; $\\varepsilon\\text{-closure}\\{B\\} = \\{B, C\\}$ (b true)<br>&bull; $\\varepsilon\\text{-closure}\\{C\\} = \\{C\\}$ (c true)<br>Answer: (a), (b), (c).`
  },
  {
    id: 14127, displayId: "Q117", subject: "Theory of Computation", topic: "Epsilon-Closure & NFA", type: "MCQ", marks: 1,
    question: `Consider the following $\\varepsilon$-NFA (start: <code>p</code>, final: <code>r</code>):<pre class="code-block">-&gt; p --(ε, c)--&gt; (r)
   p --(ε, b)--&gt; q
   q --(a, c)--&gt; p
   q --(c)--&gt; q
   q --(b)--&gt; (r)</pre>Which option is true about $\\varepsilon$-closure of different states?`,
    options: [
      { key: "a", text: "ε-closure(p)={p,q,r}, ε-closure(q)={p,q,r}, ε-closure(r)={p,q,r}" },
      { key: "b", text: "ε-closure(p)={p,q,r}, ε-closure(q)={q,r}, ε-closure(r)={r}" },
      { key: "c", text: "ε-closure(p)={p,q,r}, ε-closure(q)={q}, ε-closure(r)={r}" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `Only <code>p</code> has outgoing $\\varepsilon$-transitions (to <code>q</code> and <code>r</code>). So $\\varepsilon\\text{-closure}(p) = \\{p, q, r\\}$, $\\varepsilon\\text{-closure}(q) = \\{q\\}$, $\\varepsilon\\text{-closure}(r) = \\{r\\}$.<br><em>PDF typo:</em> Option (b) is mislabeled as <code>(D)</code> in the PDF.<br>Answer: (c).`
  },
  {
    id: 14128, displayId: "Q118", subject: "Theory of Computation", topic: "Finite Automata", type: "MCQ", marks: 1,
    question: `Consider the following NFA (start: <code>0</code>, final: <code>2</code>):<pre class="code-block">-&gt; 0 --(a)--&gt; 1
   0 --(b)--&gt; (2)
   1 --(c)--&gt; (2)
  (2) --(a)--&gt; 0</pre>The regular expression for this NFA is:`,
    options: [
      { key: "a", text: "ac + b(ab)*" },
      { key: "b", text: "(ac + b)(aac + ab)*" },
      { key: "c", text: "(aca + ba)(b + ac)*" },
      { key: "d", text: "Both b and c" }
    ],
    answer: "b",
    solution: `From <code>0</code> to accepting state <code>2</code> we take either <code>ac</code> or <code>b</code>. From <code>2</code> back to <code>2</code> we go via <code>0</code>: either <code>a(ac)</code> or <code>a(b)</code>. Thus $R = (ac + b)(aac + ab)^*$.<br>Answer: (b).`
  },
  {
    id: 14129, displayId: "Q119", subject: "Theory of Computation", topic: "Finite Automata", type: "MSQ", marks: 1,
    question: `Consider the following FSA (start: <code>0</code>, final: <code>3</code>):<pre class="code-block">State | 0 | 1
-&gt; 0  | 3 | 1   (with self-loop 0--1--&gt;0 and 0--1--&gt;1, NFA)
   1  | 0 | 2   (and 1--0--&gt;2)
   2  | 3 | 2
  (3) | 1 | 2</pre>Which of the following statements is/are true?`,
    options: [
      { key: "a", text: "The FSA accepts 011111101." },
      { key: "b", text: "The FSA accepts 11101000." },
      { key: "c", text: "The FSA rejects 0000." },
      { key: "d", text: "The FSA accepts all bit strings with an odd number of 0s." }
    ],
    answer: ["b"],
    solution: `In the PDF's handwritten trace:<br>&bull; (a) <code>011111101</code> ends in state <code>2</code> (reject).<br>&bull; (b) <code>11101000</code> ends in state <code>3</code> (accept).<br>&bull; (c) <code>0000</code> reaches <code>0&rarr;3&rarr;1&rarr;2&rarr;3</code> (accept, so "rejects" is false).<br>&bull; (d) <code>00000</code> is rejected (false).<br>Answer: (b).`
  },
  {
    id: 14130, displayId: "Q120", subject: "Theory of Computation", topic: "Finite Automata", type: "MCQ", marks: 1,
    question: `What is the language accepted by the following DFA (start: <code>q0</code>, final: <code>q3, q4</code>)?<pre class="code-block">State | 0  | 1
-&gt; q0 | q2 | q1
   q1 | q3 | q1
   q2 | q4 | q2
  (q3)| q3 | q3
  (q4)| q4 | q4</pre>`,
    options: [
      { key: "a", text: "0*1*" },
      { key: "b", text: "1*0*" },
      { key: "c", text: "(1+0)*1*(0+1)*" },
      { key: "d", text: "(1+0)1*0(0+1)*" }
    ],
    answer: "d",
    solution: `From <code>q0</code>, either <code>1</code> goes to <code>q1</code> or <code>0</code> goes to <code>q2</code>. Both <code>q1</code> and <code>q2</code> loop on <code>1</code> and transition on <code>0</code> to accepting trap states <code>q3, q4</code>. Hence $R = (1+0)1^*0(0+1)^*$.<br>Answer: (d).`
  },
  {
    id: 14131, displayId: "Q121", subject: "Theory of Computation", topic: "Finite Automata", type: "MCQ", marks: 1,
    question: `The regular expression for the following automaton (start: <code>a</code>, final: <code>c</code>):<pre class="code-block">State | 0 | 1
-&gt; a  | a | b (also 1 from b-&gt;a)
   b  | c | a
  (c) | b | c</pre>is:`,
    options: [
      { key: "a", text: "(011)*10(00 + 1)*" },
      { key: "b", text: "0*11*10(00 + 1)*" },
      { key: "c", text: "(0+11)*10(00)*1*" },
      { key: "d", text: "(0+11)*10(00 + 1)*" }
    ],
    answer: "d",
    solution: `Cycles at <code>a</code>: $0$ and $11$, so $(0+11)^*$. Transition to <code>c</code>: $10$. Cycles at <code>c</code>: $00$ and $1$, so $(00+1)^*$. Together: $(0+11)^*10(00+1)^*$.<br>Answer: (d).`
  },
  {
    id: 14132, displayId: "Q122", subject: "Theory of Computation", topic: "Finite Automata", type: "MCQ", marks: 1,
    question: `What is the regular expression corresponding to the following finite state automaton (start: <code>1</code>, final: <code>1</code>)?<pre class="code-block">-&gt; (1) --(a,b)--&gt; 2
    2  --(a)--&gt; 2
    2  --(b)--&gt; 3
    3  --(b)--&gt; 2
    3  --(a)--&gt; (1)</pre>`,
    options: [
      { key: "a", text: "((a + b)(a*(bb)*)*b(λ + a))*" },
      { key: "b", text: "a(a*(bb)*)*b + b(a*(bb)*)*a" },
      { key: "c", text: "(a + b)(a*(bb)*)*a" },
      { key: "d", text: "None" }
    ],
    answer: "d",
    solution: `(a) generates <code>abab</code>, which the automaton rejects (<code>1&rarr;2&rarr;3&rarr;1&rarr;2</code>). (b) and (c) do not generate $\\lambda$, which the automaton accepts.<br>Answer: (d).`
  },
  {
    id: 14133, displayId: "Q123", subject: "Theory of Computation", topic: "Finite Automata", type: "NAT", marks: 1,
    question: `How many of the following regular expressions denote a subset of the language recognized by the DFA below (start: <code>0</code>, final: <code>0</code>)?<pre class="code-block">State | 0 | 1
-&gt; (0)| 0 | 1
    1 | 2 | 0
    2 | 1 | 2</pre>(1) $0^*(11)^*0^*$ &nbsp;&nbsp; (2) $0^*1(10^*1)^*1$<br>(3) $0^*1(10^*1)^*10^*$ &nbsp;&nbsp; (4) $0^*1(10^*1)0(100)^*$ &nbsp;&nbsp; (5) $(0^*1(10^*1)^*10^* + 0^*)^*$`,
    answer: "4",
    solution: `The DFA accepts binary numbers divisible by 3: $(0 + 1(01^*0)^*1)^*$.<br>&bull; (1), (2), (3), (5) all generate subsets of $L$.<br>&bull; (4) generates <code>1100</code>, which is not divisible by 3 (ends in state <code>2</code>).<br>Thus <strong>4</strong> expressions denote subsets of $L$.<br>Answer: 4.`
  },
  {
    id: 14134, displayId: "Q125", subject: "Theory of Computation", topic: "Finite Automata", type: "MSQ", marks: 1,
    question: `What will be the regular expression for the following automaton (start: <code>1</code>, final: <code>1</code>)?<pre class="code-block">-&gt; (1) --(a)--&gt; (1)
   (1) --(a,b)--&gt; 2
    2  --(b)--&gt; (1)</pre>`,
    options: [
      { key: "a", text: "a*(a+b)b" },
      { key: "b", text: "a*(a+b)ba*" },
      { key: "c", text: "a*{((a+b)b)*a* + λ}" },
      { key: "d", text: "(a + (a+b)b)*" }
    ],
    answer: ["d"],
    solution: `Every loop returning to state <code>1</code> is either <code>a</code> or <code>(a+b)b</code>. Therefore $R = (a + (a+b)b)^*$.<br>Answer: (d).`
  },
  {
    id: 14135, displayId: "Q126", subject: "Theory of Computation", topic: "Finite Automata", type: "MCQ", marks: 1,
    question: `What is the language accepted by the following automaton (start: <code>1</code>, final: <code>3</code>)?<pre class="code-block">-&gt; 1 --(a)--&gt; 2
   1 --(b)--&gt; 4
   2 --(a,b)--&gt; (3)
   4 --(a,b)--&gt; (3)
  (3) --(a,b)--&gt; 2</pre>`,
    options: [
      { key: "a", text: "Any string that starts or ends with b" },
      { key: "b", text: "Strings with an even number of characters" },
      { key: "c", text: "Strings with an even number of characters and length at least 2" },
      { key: "d", text: "Strings with an even number of a's or b's and length at least 2" }
    ],
    answer: "c",
    solution: `Starting at <code>1</code> (not accepting), every 2 symbols return to accepting state <code>3</code>, and odd lengths reach <code>2</code> or <code>4</code>. So it accepts all strings of even length $\\ge 2$.<br>Answer: (c).`
  },
  {
    id: 14136, displayId: "Q127", subject: "Theory of Computation", topic: "Finite Automata", type: "MCQ", marks: 1,
    question: `The language accepted by the following DFA (start: <code>A</code>, final: <code>C</code>) is:<pre class="code-block">State | 0 | 1
-&gt; A  | B | q_rej
   B  | C | q_rej
  (C) | C | D
   D  | D | C
q_rej | q_rej | q_rej</pre>`,
    options: [
      { key: "a", text: "All strings of the form 0+w, where w contains an even number of ones." },
      { key: "b", text: "All strings of the form 000+w, where w contains an even number of ones." },
      { key: "c", text: "All strings of the form 00+w, where w contains an odd number of ones." },
      { key: "d", text: "All strings of the form 00+w, where w contains an even number of ones." }
    ],
    answer: "d",
    solution: `To reach <code>C</code>, a string must begin with at least two <code>0</code>s (<code>00</code>). Between <code>C</code> and <code>D</code>, <code>0</code> loops and <code>1</code> toggles parity, accepting when the remaining suffix $w$ has an even number of <code>1</code>s.<br>Answer: (d).`
  },
  {
    id: 14137, displayId: "Q128", subject: "Theory of Computation", topic: "Finite Automata", type: "MCQ", marks: 1,
    question: `The language accepted by the 3&times;4 grid DFA (start: <code>1A</code>, final: <code>3C</code>, bottom-right trap <code>3D</code>; moving right reads <code>a</code>, moving down reads <code>b</code>; row 3 loops on <code>b</code>, col D loops on <code>a</code>, <code>3D</code> loops on <code>a,b</code>) is:`,
    options: [
      { key: "a", text: "L = {w | n_a(w) divisible by 4 and n_b(w) divisible by 3}" },
      { key: "b", text: "L = {w | w has exactly two a's and at least two b's}" },
      { key: "c", text: "L = {w | w has exactly two a's and n_b(w) divisible by 2}" },
      { key: "d", text: "L = {w | w has at least two a's and n_b(w) divisible by 2}" }
    ],
    answer: "b",
    solution: `Reaching column <code>C</code> from <code>A</code> requires exactly 2 <code>a</code>'s (a 3rd <code>a</code> goes to column <code>D</code>, which can never return). Reaching row <code>3</code> from <code>1</code> requires at least 2 <code>b</code>'s (additional <code>b</code>'s loop on row <code>3</code>).<br>Answer: (b).`
  },
  {
    id: 14138, displayId: "Q129", subject: "Theory of Computation", topic: "Finite Automata", type: "MCQ", marks: 1,
    question: `The language accepted by the 2&times;4 grid DFA (start: <code>1A</code>, final: <code>1B, 1C</code>; horizontal right edge reads <code>b</code> with self-loop on col <code>D</code>; vertical edges swap row 1 &harr; row 2 on <code>a</code>) is:`,
    options: [
      { key: "a", text: "L = {w | w has an even number of a's and one or two b's}" },
      { key: "b", text: "L = {w | w has an even number of a's and at least two b's}" },
      { key: "c", text: "L = {w | w has at least two a's and one or two b's}" },
      { key: "d", text: "L = {w | w has at least two a's and one or two b's (duplicate)}" }
    ],
    answer: "a",
    solution: `Row <code>1</code> tracks an even number of <code>a</code>'s. Columns <code>B</code> and <code>C</code> correspond to exactly 1 or 2 <code>b</code>'s. Accepting states <code>1B</code> and <code>1C</code> therefore accept strings with an even number of <code>a</code>'s and one or two <code>b</code>'s.<br>Answer: (a).`
  },
  {
    id: 14139, displayId: "Q130", subject: "Theory of Computation", topic: "Finite Automata", type: "MCQ", marks: 1,
    question: `Consider the DFA $D$ (start: <code>S0</code>, final: <code>S6</code>, dead state <code>R</code>):<pre class="code-block">S0 --1--&gt; S1 --0--&gt; S2 --0--&gt; S3
(S0--0, S1--1, S2--1 all go to dead state R)
S3 --0--&gt; S3,  S3 --1--&gt; S4
S4 --0--&gt; S5,  S4 --1--&gt; S4
S5 --0--&gt; S3,  S5 --1--&gt; (S6)
(S6) --0--&gt; S5, (S6) --1--&gt; S4</pre>Which language is equivalent to $L(D)$?`,
    options: [
      { key: "a", text: "All strings containing substring 100101" },
      { key: "b", text: "All strings starting with 10 and ending with 01" },
      { key: "c", text: "All strings starting with 100 and ending with 101" },
      { key: "d", text: "All strings of length greater than or equal to six" }
    ],
    answer: "c",
    solution: `States <code>S0&rarr;S1&rarr;S2&rarr;S3</code> enforce the prefix <code>100</code> (anything else goes to trap state <code>R</code>). States <code>S3, S4, S5, S6</code> track the suffix ending in <code>101</code>.<br>Answer: (c).`
  },
  {
    id: 14140, displayId: "Q131", subject: "Theory of Computation", topic: "Finite Automata", type: "MCQ", marks: 1,
    question: `The following DFA (start: <code>s0</code>, final: <code>s3</code>):<pre class="code-block">State | 0  | 1
-&gt; s0 | s0 | s1
   s1 | s2 | s1
   s2 | s0 | s3
  (s3)| s2 | s1</pre>accepts:`,
    options: [
      { key: "a", text: "All strings that contain 101 as substring" },
      { key: "b", text: "All strings that end with 101" },
      { key: "c", text: "All strings that do not end with 0" },
      { key: "d", text: "All strings that end with 01" }
    ],
    answer: "b",
    solution: `<code>s0</code> = no match, <code>s1</code> = ends in <code>1</code>, <code>s2</code> = ends in <code>10</code>, <code>s3</code> = ends in <code>101</code>.<br>Answer: (b).`
  },
  {
    id: 14141, displayId: "Q132", subject: "Theory of Computation", topic: "Finite Automata", type: "MCQ", marks: 1,
    question: `The following DFA (start: <code>s0</code>, final: <code>s2, s4</code>):<pre class="code-block">State | 0  | 1
-&gt; s0 | s1 | s3
   s1 | s2 | s3
  (s2)| s2 | s3
   s3 | s1 | s4
  (s4)| s1 | s4</pre>accepts:`,
    options: [
      { key: "a", text: "(00+11)+" },
      { key: "b", text: "All strings containing 00 and 11 as substrings" },
      { key: "c", text: "All strings ending with 00 or 11" },
      { key: "d", text: "All strings of length greater than or equal to two" }
    ],
    answer: "c",
    solution: `<code>s1</code> = ends in <code>0</code>, <code>s2</code> = ends in <code>00</code> (accept), <code>s3</code> = ends in <code>1</code>, <code>s4</code> = ends in <code>11</code> (accept).<br>Answer: (c).`
  },
  {
    id: 14142, displayId: "Q133", subject: "Theory of Computation", topic: "Finite Automata", type: "MCQ", marks: 1,
    question: `The following DFA (start: <code>S0</code>, final: <code>S6</code>):<pre class="code-block">S0 --0--&gt; S0, S0 --1--&gt; S1
S1 --0--&gt; S0, S1 --1--&gt; S2
S2 --0--&gt; S0, S2 --1--&gt; S3
S3 --0--&gt; S4, S3 --1--&gt; S3
S4 --0--&gt; S5, S4 --1--&gt; S3
S5 --0--&gt; (S6), S5 --1--&gt; S3
(S6) --0--&gt; (S6), (S6) --1--&gt; S3</pre>accepts:`,
    options: [
      { key: "a", text: "All strings containing 111 as a substring" },
      { key: "b", text: "All strings containing 111 and 000 as substrings" },
      { key: "c", text: "All strings starting with 111 and ending with 000" },
      { key: "d", text: "All strings containing 111 as a substring and ending with 000" }
    ],
    answer: "d",
    solution: `<code>S0..S3</code> detect the substring <code>111</code>. Once in <code>S3</code>, <code>S3..S6</code> track consecutive trailing <code>0</code>s and accept iff the string ends with <code>000</code>.<br>Answer: (d).`
  },
  {
    id: 14143, displayId: "Q134", subject: "Theory of Computation", topic: "DFA/NFA Equivalence", type: "MCQ", marks: 1,
    question: `Which of the following finite automata accepts a different language than the other three?<br>&bull; (a) Single accepting start state <code>A</code> with self-loop <code>a, b</code>.<br>&bull; (b) Start <code>A</code> --(&epsilon;)--&gt; accepting <code>B</code> with self-loop <code>a, b</code>.<br>&bull; (c) Start <code>A</code> --(&epsilon;)--&gt; accepting <code>B</code> (loop <code>a</code>), and <code>A</code> --(&epsilon;)--&gt; accepting <code>C</code> (loop <code>b</code>).<br>&bull; (d) Accepting start <code>1</code> --(a)--&gt; accepting <code>2</code> (loop <code>a</code>), and <code>1</code> (loop <code>b</code>), <code>2</code> --(b)--&gt; <code>1</code>.`,
    options: [
      { key: "a", text: "(a)" },
      { key: "b", text: "(b)" },
      { key: "c", text: "(c)" },
      { key: "d", text: "(d)" }
    ],
    answer: "c",
    solution: `(a), (b), and (d) all accept $(a+b)^*$. Automaton (c) accepts $a^* + b^*$, which is different.<br>Answer: (c).`
  },
  {
    id: 14144, displayId: "Q135", subject: "Theory of Computation", topic: "DFA/NFA Equivalence", type: "MCQ", marks: 1,
    question: `Consider the following two DFAs:<pre class="code-block">DFA1 (start: 0, final: 4):
  0 --b--&gt; 1, 0 --a--&gt; 2
  1 --b--&gt; 1, 1 --a--&gt; 3
  2 --b--&gt; 3, 2 --a--&gt; 4
  3 --b--&gt; 3, 3 --a--&gt; 4

DFA2 (start: 0, final: 2):
  0 --b--&gt; 0, 0 --a--&gt; 1
  1 --b--&gt; 1, 1 --a--&gt; (2)</pre>If $L_1 = L(\\text{DFA1})$ and $L_2 = L(\\text{DFA2})$, which of the following is true?`,
    options: [
      { key: "a", text: "L1 ⊂ L2" },
      { key: "b", text: "L2 ⊂ L1" },
      { key: "c", text: "L1 = L2" },
      { key: "d", text: "L1 != L2" }
    ],
    answer: "c",
    solution: `Both DFAs simplify to the regular expression $b^*ab^*a$, so $L_1 = L_2$. (DFA2 is the minimized version of DFA1.)<br>Answer: (c).`
  }
];
