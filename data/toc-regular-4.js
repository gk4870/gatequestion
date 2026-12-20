window.TOC_REGULAR_4 = [
  {
    id: 14151, displayId: "Q136", subject: "Theory of Computation", topic: "DFA Minimization", type: "NAT", marks: 1,
    question: `What is the minimum number of states in a DFA that recognizes all bit strings with a multiple of three <code>1</code>'s (e.g., <code>111</code>, <code>111111</code>, <code>1110</code>, <code>0111</code>, <code>10011</code>, etc.)?`,
    answer: "3",
    solution: `We track the count of <code>1</code>'s modulo 3: remainders <code>0</code> (start &amp; final), <code>1</code>, and <code>2</code>. On <code>0</code>, stay in the same state; on <code>1</code>, move cyclically to the next state. Minimal DFA has <strong>3</strong> states.<br>Answer: 3.`
  },
  {
    id: 14152, displayId: "Q137", subject: "Theory of Computation", topic: "DFA Minimization", type: "NAT", marks: 1,
    question: `What is the minimum number of states in a DFA recognizing $L = \\{w \\in \\{a, b\\}^* \\mid w \\text{ has at least three } a\\text{'s and at least two } b\\text{'s}\\}$?`,
    answer: "12",
    solution: `For at least $m$ $a$'s and at least $n$ $b$'s, the minimal DFA has $(m+1)(n+1)$ states. Here $(3+1)(2+1) = 4 \\times 3 = 12$ states.<br>Answer: 12.`
  },
  {
    id: 14153, displayId: "Q138", subject: "Theory of Computation", topic: "DFA Minimization", type: "NAT", marks: 1,
    question: `Consider $L = \\{w \\in \\{a, b\\}^* \\mid \\text{every } a \\text{ in } w \\text{ is followed immediately by } bb\\}$. What is the minimum number of states in a DFA for $L$?`,
    answer: "4",
    solution: `Minimal DFA has <strong>4</strong> states:<br>&bull; <code>q0</code> (start, final): on <code>b</code> &rarr; <code>q0</code>, on <code>a</code> &rarr; <code>q1</code><br>&bull; <code>q1</code> (need <code>bb</code>): on <code>b</code> &rarr; <code>q2</code>, on <code>a</code> &rarr; <code>trap</code><br>&bull; <code>q2</code> (need <code>b</code>): on <code>b</code> &rarr; <code>q0</code>, on <code>a</code> &rarr; <code>trap</code><br>&bull; <code>trap</code>: loops on <code>a, b</code>.<br>Answer: 4.`
  },
  {
    id: 14154, displayId: "Q139", subject: "Theory of Computation", topic: "DFA Minimization", type: "NAT", marks: 1,
    question: `What is the minimum number of states in a DFA for $L = \\{ab^na^m \\mid n > 3, m > 2\\}$?`,
    answer: "10",
    solution: `Minimum string is $ab^4a^3$ of length $1 + 4 + 3 = 8$. That takes $8 + 1 = 9$ states plus 1 trap state = <strong>10</strong> states.<br>Answer: 10.`
  },
  {
    id: 14155, displayId: "Q140", subject: "Theory of Computation", topic: "DFA Minimization", type: "NAT", marks: 1,
    question: `What is the minimum number of states in the DFA for $L = \\{w \\in \\{a, b\\}^* \\mid (n_a(w) + 2n_b(w)) \\bmod 3 < 2\\}$?`,
    answer: "3",
    solution: `We track $(n_a(w) + 2n_b(w)) \\bmod 3 \\in \\{0, 1, 2\\}$, giving <strong>3</strong> states (with states <code>0</code> and <code>1</code> accepting). On <code>a</code> add 1 mod 3; on <code>b</code> add 2 mod 3.<br>Answer: 3.`
  },
  {
    id: 14156, displayId: "Q141(i)", subject: "Theory of Computation", topic: "DFA Minimization", type: "NAT", marks: 1,
    question: `How many states are required to construct the minimized DFA over $\\{a, b\\}$ for the language $\\{a, aa, aaa, aaaa\\}$?`,
    answer: "6",
    solution: `States for $0, 1, 2, 3, 4$ consecutive $a$'s (with 1–4 accepting) plus 1 dead/trap state (for any <code>b</code> or 5+ <code>a</code>'s) = <strong>6</strong> states.<br>Answer: 6.`
  },
  {
    id: 14157, displayId: "Q141(ii)", subject: "Theory of Computation", topic: "DFA Minimization", type: "NAT", marks: 1,
    question: `How many states are required to construct the minimized DFA over $\\{a, b\\}$ for all strings NOT in $\\{a, aa, aaa, aaaa\\}$?`,
    answer: "6",
    solution: `This is the complement of Q141(i). Complementing a minimal DFA preserves the number of states: <strong>6</strong> states.<br>Answer: 6.`
  },
  {
    id: 14158, displayId: "Q141(iii)", subject: "Theory of Computation", topic: "DFA Minimization", type: "NAT", marks: 1,
    question: `How many states are required to construct the minimized DFA over $\\{a, b\\}$ for all strings whose length is divisible by 2 or 3?`,
    answer: "6",
    solution: `By the product automaton of $|w| \\bmod 2$ (2 states) and $|w| \\bmod 3$ (3 states), we get $2 \\times 3 = 6$ states, all distinguishable under minimization.<br>Answer: 6.`
  },
  {
    id: 14159, displayId: "Q141(v)", subject: "Theory of Computation", topic: "DFA Minimization", type: "NAT", marks: 1,
    question: `How many states are required to construct the minimized DFA over $\\{a, b\\}$ for all strings NOT matching the regular expression $(\\emptyset^*)^*$?`,
    answer: "2",
    solution: `$(\\emptyset^*)^* = \\{\\lambda\\}$, so its complement is $(a+b)^+$. Its minimal DFA has <strong>2</strong> states.<br>Answer: 2.`
  },
  {
    id: 14160, displayId: "Q142", subject: "Theory of Computation", topic: "DFA Minimization", type: "NAT", marks: 1,
    question: `Consider the following DFA $D$ over $\\Sigma = \\{a, b, c\\}$ (start: <code>0</code>, final: <code>4</code>):<pre class="code-block">State | a | b | c
-&gt; 0  | 1 | 3 | 0
   1  | 2 | 3 | 4
   2  | 1 | 3 | 4
   3  | 3 | 3 | 4
  (4) | 4 | 4 | 4</pre>The number of states in the minimized DFA will be:`,
    answer: "3",
    solution: `States <code>1, 2, 3</code> are all non-accepting and behave identically with respect to equivalence classes (transition to <code>[123]</code> on <code>a, b</code> and to <code>4</code> on <code>c</code>). Merging them gives <code>{0, [123], 4}</code> = <strong>3</strong> states.<br>Answer: 3.`
  },
  {
    id: 14161, displayId: "Q143", subject: "Theory of Computation", topic: "DFA Minimization", type: "NAT", marks: 1,
    question: `Consider the following DFA over $\\{a, b\\}$ (start: <code>q0</code>, final: <code>q3</code>):<pre class="code-block">State | a  | b
-&gt; q0 | q1 | q3
   q1 | q2 | q3
   q2 | q0 | q3
  (q3)| q1 | q3</pre>How many states does the minimized DFA have?`,
    answer: "2",
    solution: `States <code>q0, q1, q2</code> are all non-accepting and transition to <code>q3</code> on <code>b</code> and to each other on <code>a</code>. Merging <code>{q0, q1, q2}</code> gives <strong>2</strong> states: <code>[q012]</code> and <code>q3</code>.<br>Answer: 2.`
  },
  {
    id: 14162, displayId: "Q144", subject: "Theory of Computation", topic: "DFA Minimization", type: "NAT", marks: 1,
    question: `Consider the finite automaton $MDL = (\\{S, S_1, S_2, S_3, D_1, D_2\\}, \\{a, b, c\\}, \\delta, S, \\{D_1, D_2\\})$:<pre class="code-block">State | a  | b  | c
-&gt; S  | S1 | S2 | S3
   S1 | D1 | S2 | S3
   S2 | S1 | D2 | S3
   S3 | S1 | S2 | D2
 (D1) | D1 | D1 | D1
 (D2) | D2 | D2 | D2</pre>The minimum number of states in the equivalent DFA is:`,
    answer: "5",
    solution: `The two accepting trap states <code>D1</code> and <code>D2</code> are equivalent and merge into <code>D12</code>. None of <code>S, S1, S2, S3</code> can be merged. Total = <strong>5</strong> states.<br>Answer: 5.`
  },
  {
    id: 14163, displayId: "Q145", subject: "Theory of Computation", topic: "DFA Minimization", type: "NAT", marks: 2,
    question: `Consider the following $\\lambda$-NFA (start: <code>q0</code>, final: <code>q1</code>):<pre class="code-block">-&gt; q0 --(λ, a)--&gt; (q1),  q0 --(b)--&gt; q2
  (q1) --(b)--&gt; (q1),    (q1) --(b)--&gt; q3
   q2 --(λ)--&gt; q3
   q3 --(a)--&gt; q0,        q3 --(b)--&gt; q2,  q3 --(a)--&gt; q3</pre>The number of states in the equivalent minimized DFA will be:`,
    answer: "4",
    solution: `After $\\lambda$-closure removal and subset construction:<br>&bull; $\\{q_0\\}$ (accept, <code>a&rarr;{q1}</code>, <code>b&rarr;{q1,q2,q3}</code>)<br>&bull; $\\{q_1\\}$ (accept, <code>a&rarr;trap</code>, <code>b&rarr;{q1,q3}</code>)<br>&bull; $\\{q_1,q_2,q_3\\}, \\{q_1,q_3\\}, \\{q_0,q_1,q_3\\}$ merge into a single accepting state <code>q0123</code> (loops on <code>a,b</code>)<br>&bull; <code>trap</code> (non-accept, loops on <code>a,b</code>).<br>Total = <strong>4</strong> states.<br>Answer: 4.`
  },
  {
    id: 14164, displayId: "Q146", subject: "Theory of Computation", topic: "DFA Minimization", type: "NAT", marks: 2,
    question: `Consider the 7-state DFA (start: <code>q_λ</code>, final: <code>q_11</code>) whose minimization partitions are:<br>$\\pi_0 = \\{\\{q_\\lambda, q_0, q_1, q_{00}, q_{01}, q_{10}\\}, \\{q_{11}\\}\\}$<br>$\\pi_1 = \\pi_2 = \\pi_3 = \\{\\{q_\\lambda, q_0, q_{00}, q_{10}\\}, \\{q_{01}, q_1\\}, \\{q_{11}\\}\\}$.<br>The number of states in the equivalent minimized DFA will be:`,
    answer: "3",
    solution: `The DFA accepts strings ending in <code>11</code>. Its minimal partition has 3 blocks: <code>{q_λ, q_0, q_00, q_10}</code> (does not end in 1), <code>{q_1, q_01}</code> (ends in single 1), and <code>{q_11}</code> (accepting, ends in 11). Total = <strong>3</strong> states.<br>Answer: 3.`
  },
  {
    id: 14165, displayId: "Q147", subject: "Theory of Computation", topic: "DFA Minimization", type: "NAT", marks: 2,
    question: `Consider the $\\varepsilon$-NFA recognizing $L = a(ba)^*(a^* + b^*)$ (start: <code>q0</code>):<pre class="code-block">q0 --a--&gt; q1,  q1 --b--&gt; q0
q1 --ε--&gt; (q2) [loop a]
q1 --ε--&gt; (q3) [loop b]</pre>The number of states in the equivalent minimized DFA will be:`,
    answer: "5",
    solution: `Subset construction on the $\\varepsilon$-free NFA gives 5 distinguishable states: <code>{q0}</code>, <code>{q1}</code> (accept), <code>{q2}</code> (accept), <code>{q0,q3}</code> (accept), and <code>trap</code>. Total = <strong>5</strong> states.<br>Answer: 5.`
  },
  {
    id: 14166, displayId: "Q148", subject: "Theory of Computation", topic: "DFA Minimization", type: "NAT", marks: 1,
    question: `Consider the following DFA $D$ over $\\Sigma = \\{a, b, c\\}$ (start: <code>0</code>, final: <code>3, 4</code>):<pre class="code-block">State | a | b | c
-&gt; 0  | 1 | 3 | 0
   1  | 2 | 3 | 3
   2  | 1 | 3 | 4
  (3) | 3 | 3 | 4
  (4) | 4 | 4 | 3</pre>The number of states in the equivalent minimized DFA is:`,
    answer: "3",
    solution: `States <code>3</code> and <code>4</code> are both accepting and map to <code>{3, 4}</code> on all inputs &rarr; merge into <code>[34]</code>. States <code>1</code> and <code>2</code> are non-accepting and transition to <code>[12]</code> on <code>a</code> and <code>[34]</code> on <code>b, c</code> &rarr; merge into <code>[12]</code>. Minimized DFA has <code>{0, [12], [34]}</code> = <strong>3</strong> states.<br><em>Note:</em> The final digit line in the PDF image is slightly clipped at the bottom margin, but the merged 3-row transition table is shown completely.<br>Answer: 3.`
  },
  {
    id: 14167, displayId: "Q149", subject: "Theory of Computation", topic: "DFA Minimization", type: "NAT", marks: 2,
    question: `How many states exist in the minimized DFA for $L = \\{wxw^R \\mid w \\in (a+b)^+ \\text{ and } x \\in (a+b)^*\\}$?`,
    answer: "5",
    solution: `Because $w$ can be taken as a single symbol, $L$ is the set of all strings of length $\\ge 2$ that start and end with the same symbol. Minimal DFA has <strong>5</strong> states: <code>q0</code> (start), <code>q1</code> (starts with <code>a</code>, ends in <code>b</code>), <code>q13</code> (starts &amp; ends with <code>a</code>, accept), <code>q2</code> (starts with <code>b</code>, ends in <code>a</code>), and <code>q23</code> (starts &amp; ends with <code>b</code>, accept).<br>Answer: 5.`
  },
  {
    id: 14168, displayId: "Q150", subject: "Theory of Computation", topic: "DFA Minimization", type: "MCQ", marks: 2,
    question: `What is the minimum number of states of an equivalent DFA corresponding to the following NFA over $\\Sigma = \\{a, b, c\\}$?<pre class="code-block">-&gt; q0 --(a)--&gt; (q1),  (q1) --(b)--&gt; (q1)
   q0 --(a)--&gt; (q2),  (q2) --(c)--&gt; (q2)</pre>`,
    options: [
      { key: "a", text: "2" },
      { key: "b", text: "3" },
      { key: "c", text: "4" },
      { key: "d", text: "5" }
    ],
    answer: "d",
    solution: `Subset construction produces 5 distinguishable states: <code>q0</code>, <code>q12</code> (accept), <code>q1</code> (accept), <code>q2</code> (accept), and <code>q_t</code> (trap).<br>Answer: (d).`
  },
  {
    id: 14169, displayId: "Q151", subject: "Theory of Computation", topic: "DFA Minimization", type: "NAT", marks: 1,
    question: `What is the minimum number of states required to construct the equivalent DFA of the following $\\varepsilon$-NFA (start: <code>q1</code>, final: <code>qF</code>)?<pre class="code-block">-&gt; q1 --(0)--&gt; q1,  q1 --(ε)--&gt; (qF),  q1 --(1)--&gt; q2
   q2 --(1)--&gt; q2,  q2 --(0)--&gt; (qF)
  (qF) --(0,1)--&gt; (qF)</pre>`,
    answer: "1",
    solution: `Since $q_1 \\xrightarrow{\\varepsilon} q_F$ and $q_F$ loops on both <code>0</code> and <code>1</code>, $\\varepsilon\\text{-closure}(q_1) = \\{q_1, q_F\\}$ makes <code>q1</code> accepting and all transitions stay within accepting states. Thus the language is $(0+1)^*$, needing only <strong>1</strong> state.<br>Answer: 1.`
  },
  {
    id: 14170, displayId: "Q152", subject: "Theory of Computation", topic: "DFA Minimization", type: "MCQ", marks: 1,
    question: `Suppose we apply minimization to the following DFA over $\\{a, b\\}$ (start: <code>q1</code>, final: <code>q1, q2</code>):<pre class="code-block">State | a  | b
-&gt;(q1)| q2 | q3
  (q2)| q2 | q4
   q3 | q3 | q3
   q4 | q3 | q4</pre>Which of the following correctly describes the resulting minimized DFA $M$?`,
    options: [
      { key: "a", text: "M has 3 states, 1 of which is accepting." },
      { key: "b", text: "M has 3 states, 2 of which are accepting." },
      { key: "c", text: "M has 2 states, 1 of which is accepting." },
      { key: "d", text: "M has 4 states, 2 of which are accepting." }
    ],
    answer: "c",
    solution: `Accepting states <code>{q1, q2}</code> are equivalent, and non-accepting states <code>{q3, q4}</code> are equivalent. Thus $M$ has 2 states, 1 of which is accepting.<br>Answer: (c).`
  },
  {
    id: 14171, displayId: "Q153", subject: "Theory of Computation", topic: "DFA Minimization", type: "MCQ", marks: 1,
    question: `Suppose DFA $D_1$ has 7 states (3 final) and DFA $D_2$ has 6 states (4 final). In the product DFA for $L(D_1) \\cap L(D_2)$, what is the maximum number of final states?`,
    options: [
      { key: "a", text: "12" },
      { key: "b", text: "9" },
      { key: "c", text: "3" },
      { key: "d", text: "1" }
    ],
    answer: "a",
    solution: `For intersection, a pair $(p, q)$ is final iff both $p \\in F_1$ and $q \\in F_2$. Maximum final states $= |F_1| \\times |F_2| = 3 \\times 4 = 12$.<br>Answer: (a).`
  },
  {
    id: 14172, displayId: "Q154", subject: "Theory of Computation", topic: "DFA Minimization", type: "MCQ", marks: 1,
    question: `Suppose DFA $D_1$ has 7 states (3 final) and DFA $D_2$ has 6 states (4 final). In the product DFA for $L(D_1) \\cup L(D_2)$, how many final states are there (at most)?`,
    options: [
      { key: "a", text: "42" },
      { key: "b", text: "34" },
      { key: "c", text: "2" },
      { key: "d", text: "18" }
    ],
    answer: "b",
    solution: `Total states $= 7 \\times 6 = 42$. Non-final states $= (7 - 3)(6 - 4) = 4 \\times 2 = 8$. Therefore final states $= 42 - 8 = 34$.<br>Answer: (b).`
  },
  {
    id: 14173, displayId: "Q155", subject: "Theory of Computation", topic: "Finite Automata", type: "MCQ", marks: 1,
    question: `Suppose we have a DFA $D = (Q, \\Sigma, \\delta, q_0, F)$ and know that $D$ accepts every string. What can we infer about $D$?`,
    options: [
      { key: "a", text: "Every state in D is a final state." },
      { key: "b", text: "There is at least 1 state in D that is not final." },
      { key: "c", text: "Every reachable state from q0 in D is a final state." },
      { key: "d", text: "There is only 1 character in the alphabet." }
    ],
    answer: "c",
    solution: `$D$ may contain unreachable non-final states (so (a) is false), and it can have just 1 accepting state (so (b) is false). However, every state reachable from $q_0$ must be final.<br>Answer: (c).`
  },
  {
    id: 14174, displayId: "Q156", subject: "Theory of Computation", topic: "Regularity Testing", type: "MCQ", marks: 1,
    question: `Let $A = \\{0^n 1^m \\mid n \\le m\\}$ and $B = \\{0^n 1^m \\mid m \\le n\\}$. Which of the following options are <strong>incorrect</strong>?<br>(i) $A \\cup B$ is regular.<br>(ii) $A \\cap B$ is regular.<br>(iii) Both $A$ and $B$ are regular.`,
    options: [
      { key: "a", text: "ii & iii only" },
      { key: "b", text: "i & ii only" },
      { key: "c", text: "i & iii only" },
      { key: "d", text: "All" }
    ],
    answer: "a",
    solution: `&bull; (i) True: $A \\cup B = 0^*1^*$, which is regular.<br>&bull; (ii) False: $A \\cap B = \\{0^n 1^n\\}$ is non-regular.<br>&bull; (iii) False: neither $A$ nor $B$ is regular.<br>Answer: (a).`
  },
  {
    id: 14175, displayId: "Q157", subject: "Theory of Computation", topic: "Regularity Testing", type: "MCQ", marks: 1,
    question: `Which of the following languages is regular?`,
    options: [
      { key: "a", text: "L1 = {wz : |w| = |z|, w ∈ (a+b)* and z ∈ (b+c)*}" },
      { key: "b", text: "L2 = {w : every a in w is followed by at least one b and at least one c}" },
      { key: "c", text: "L3 = {w : w does not have the same number of a's, b's, and c's}" },
      { key: "d", text: "L4 = {w : w contains the same number of patterns ac and abc}" }
    ],
    answer: "b",
    solution: `$L_2$ can be expressed by the regular expression $b^*c^*(ab^+c^+)^*b^*c^*$ (no unbounded counting required). $L_1, L_3, L_4$ are non-regular.<br><em>Note:</em> Q162 in the PDF is an exact duplicate of Q157 and is omitted.<br>Answer: (b).`
  },
  {
    id: 14176, displayId: "Q158", subject: "Theory of Computation", topic: "Regularity Testing", type: "MCQ", marks: 1,
    question: `Which of the following is/are regular?<br>(i) $L_1 = \\{a^k b^m c^n \\mid (k = m \\text{ or } m = n) \\text{ and } k+m+n \\ge 2\\}$<br>(ii) $L_2 = \\{a^k b^m c^n \\mid (k = m \\text{ or } m = n) \\text{ and } k+m+n \\le 2\\}$<br>(iii) $L_3 = \\{a^k b^m c^n \\mid k+m+n \\ge 2\\}$`,
    options: [
      { key: "a", text: "i, ii, iii only" },
      { key: "b", text: "ii, iii only" },
      { key: "c", text: "ii only" },
      { key: "d", text: "iii only" }
    ],
    answer: "b",
    solution: `&bull; (i) Not regular (unbounded equality comparison).<br>&bull; (ii) Regular (finite language).<br>&bull; (iii) Regular (subset of $a^*b^*c^*$ with length $\\ge 2$).<br>Answer: (b).`
  },
  {
    id: 14177, displayId: "Q159", subject: "Theory of Computation", topic: "Regularity Testing", type: "MCQ", marks: 1,
    question: `Which of the following languages over $\\Sigma = \\{a, b\\}$ are <strong>not</strong> regular?<br>(i) $\\{a^m b^n \\mid m, n \\in \\mathbb{N}\\}$<br>(ii) $\\{a^m b^n \\mid m \\le n\\}$<br>(iii) $\\{a^m b^n \\mid m+n \\le 4\\}$<br>(iv) $\\{w \\in \\Sigma^* \\mid w \\notin L\\}$ where $L$ is regular<br>(v) $\\{w \\in \\Sigma^* \\mid w \\notin L\\}$ where $L$ is not regular`,
    options: [
      { key: "a", text: "i and iii only" },
      { key: "b", text: "i, iii and iv only" },
      { key: "c", text: "ii and v only" },
      { key: "d", text: "ii, iv and v only" }
    ],
    answer: "c",
    solution: `(i) is $a^*b^*$ (regular). (iii) is finite (regular). (iv) is complement of regular (regular). Only (ii) and (v) are not regular.<br>Answer: (c).`
  },
  {
    id: 14178, displayId: "Q160", subject: "Theory of Computation", topic: "Regularity Testing", type: "MCQ", marks: 1,
    question: `Which of the following languages over $\\{a, b\\}$ is/are <strong>not</strong> regular?<br>(i) $L_1 = \\{w \\mid w \\text{ is not a palindrome}\\}$<br>(ii) $L_2 = \\{a^k \\mid k \\text{ is a multiple of } 4\\}$<br>(iii) $L_3 = \\{a^k \\mid k \\bmod 6 = 1 \\text{ or } 5\\}$<br>(iv) $L_4 = \\{wxw \\mid x \\text{ is any non-empty string and } |w| \\le 3\\}$`,
    options: [
      { key: "a", text: "i and iv only" },
      { key: "b", text: "ii and iii only" },
      { key: "c", text: "iii and iv only" },
      { key: "d", text: "i only" }
    ],
    answer: "d",
    solution: `&bull; (i) Complement of palindromes is non-regular.<br>&bull; (ii) $(aaaa)^*$ is regular.<br>&bull; (iii) Periodic modulo 6 &rarr; regular.<br>&bull; (iv) Finite union over $|w| \\le 3$ &rarr; regular.<br>Answer: (d).`
  },
  {
    id: 14179, displayId: "Q161", subject: "Theory of Computation", topic: "Regularity Testing", type: "MCQ", marks: 1,
    question: `Which of the following languages over $\\{a, b\\}$ is/are regular?<br>(i) $L_1 = \\{ww \\mid w \\in \\{a\\}^*\\}$<br>(ii) $L_2 = \\{ww \\mid w \\in \\{a, b\\}^*\\}$<br>(iii) $L_3 = \\{w_1 w_2 \\mid w_1 \\in \\{a\\}^* \\text{ and } w_2 \\in \\{b\\}^*\\}$<br>(iv) $L_4 = \\{w \\in \\{a, b\\}^* \\mid n_a(w) = n_b(w)\\}$<br>(v) $L_5 = \\{w \\in \\{a, b\\}^* \\mid n_a(w) = n_b(w) \\le 128\\}$`,
    options: [
      { key: "a", text: "i, iii and v only" },
      { key: "b", text: "iii and v only" },
      { key: "c", text: "ii and iv only" },
      { key: "d", text: "i, ii and iii only" }
    ],
    answer: "a",
    solution: `&bull; (i) Unary squares $(aa)^*$ &rarr; regular.<br>&bull; (ii) Non-regular (CSL).<br>&bull; (iii) $a^*b^*$ &rarr; regular.<br>&bull; (iv) Non-regular (CFL).<br>&bull; (v) Finite &rarr; regular.<br>Answer: (a).`
  },
  {
    id: 14180, displayId: "Q163", subject: "Theory of Computation", topic: "Regularity Testing", type: "MCQ", marks: 1,
    question: `Which of the following languages are <strong>not</strong> regular?<br>(i) $L_1 = \\{a^{k!} : k \\ge 1\\}$<br>(ii) $L_2 = \\{a^k : k \\text{ is a perfect square}\\}$<br>(iii) $L_3 = \\{w \\in \\{a, b\\}^* : |w| = 4 \\cdot n_a(w)\\}$`,
    options: [
      { key: "a", text: "L1 and L2 only" },
      { key: "b", text: "L2 and L3 only" },
      { key: "c", text: "L1 and L3 only" },
      { key: "d", text: "All the above" }
    ],
    answer: "d",
    solution: `All three require unbounded counting/non-periodic growth (factorial, perfect square, and ratio $|w| = 4n_a(w)$), so none is regular.<br>Answer: (d).`
  },
  {
    id: 14181, displayId: "Q164", subject: "Theory of Computation", topic: "Regularity Testing", type: "MCQ", marks: 1,
    question: `Which of the following languages is/are regular?<br>i) $L_1 = \\{w \\in \\{0, 1\\}^* \\mid (n_0(w) - n_1(w)) \\bmod 3 = 0\\}$<br>ii) $L_2 = \\{w \\in \\{0, 1\\}^* \\mid (|n_0(w) - n_1(w)| \\bmod 3) = 1\\}$`,
    options: [
      { key: "a", text: "i only" },
      { key: "b", text: "ii only" },
      { key: "c", text: "Both L1 and L2" },
      { key: "d", text: "Neither L1 nor L2" }
    ],
    answer: "c",
    solution: `Both can be recognized by finite automata: $L_1$ uses 3 states (difference mod 3), and the PDF notes $L_2$ is also regular (5 states: $q_{-2}, q_{-1}, q_0, q_1, q_2$).<br>Answer: (c).`
  },
  {
    id: 14182, displayId: "Q165", subject: "Theory of Computation", topic: "Regularity Testing", type: "MCQ", marks: 1,
    question: `Which of the following languages is/are regular?<br>i) $L_1 = \\{a^n b^l : n \\ge 100, l \\le 100\\}$<br>ii) $L_2 = \\{uww^Rv : u, v, w \\in \\{a, b\\}^+\\}$<br>iii) $L_3 = \\{uu^Rv : u, v \\in \\{a, b\\}^+\\}$`,
    options: [
      { key: "a", text: "i and ii only" },
      { key: "b", text: "i and iii only" },
      { key: "c", text: "i, ii & iii" },
      { key: "d", text: "None of the three" }
    ],
    answer: "a",
    solution: `&bull; (i) Regular: $a^{100}a^*(\\lambda + b + b^2 + \\dots + b^{100})$.<br>&bull; (ii) Regular: since $w$ can be length 1, $L_2 = (a+b)^+(aa + bb)(a+b)^+$.<br>&bull; (iii) Not regular: cannot match an arbitrary prefix $u$ with $u^R$.<br>Answer: (a).`
  },
  {
    id: 14183, displayId: "Q166", subject: "Theory of Computation", topic: "Regularity Testing", type: "MCQ", marks: 1,
    question: `Which of the following languages is/are regular?<br>$L_1 = \\{uww^Rv : u, v, w \\in \\{a, b\\}^+\\}$<br>$L_2 = \\{uww^Rv : u, v, w \\in \\{a, b\\}^+, |u| \\ge |v|\\}$<br>$L_3 = \\{ww^Rv : v, w \\in \\{a, b\\}^+\\}$`,
    options: [
      { key: "a", text: "L1 only" },
      { key: "b", text: "L2 and L3 only" },
      { key: "c", text: "L1 and L2 only" },
      { key: "d", text: "L1 and L3 only" }
    ],
    answer: "a",
    solution: `$L_1 = (a+b)^+(aa+bb)(a+b)^+$ is regular. $L_2$ requires $|u| \\ge |v|$ (non-regular) and $L_3$ requires prefix palindrome $ww^R$ (non-regular).<br>Answer: (a).`
  },
  {
    id: 14184, displayId: "Q167", subject: "Theory of Computation", topic: "Regularity Testing", type: "MCQ", marks: 1,
    question: `Which of the following languages are <strong>not</strong> regular?<br>$L_1 = \\{a^n b^l a^k : k \\ge n + l\\}$<br>$L_2 = \\{a^n b^l : n + l \\ge 0\\}$<br>$L_3 = \\{a^n b^k : n \\ge 100 \\text{ and } k \\le 100\\}$`,
    options: [
      { key: "a", text: "L1 only" },
      { key: "b", text: "L2 and L3 only" },
      { key: "c", text: "L1 and L2 only" },
      { key: "d", text: "L1 and L3 only" }
    ],
    answer: "a",
    solution: `$L_2 = a^*b^*$ and $L_3 = a^{100}a^*(\\lambda + b + \\dots + b^{100})$ are both regular. Only $L_1$ requires unbounded comparison $k \\ge n + l$, so it is not regular.<br>Answer: (a).`
  },
  {
    id: 14185, displayId: "Q168", subject: "Theory of Computation", topic: "Regularity Testing", type: "MCQ", marks: 1,
    question: `Which of the following languages is/are regular?<br>$L_1 = \\{a^k b^k : k \\ge 1\\} \\cup \\{a^k b^l : k \\ge 1, l \\ge 1\\}$<br>$L_2 = \\{a^{k+1} b^{k+1} : k \\ge 0\\} \\cup \\{a^{k+1} b^{k+3} : k \\ge 0\\}$<br>$L_3 = \\{ww : w \\in \\{a\\}^+\\}$`,
    options: [
      { key: "a", text: "All the above" },
      { key: "b", text: "L2 and L3 only" },
      { key: "c", text: "L1 and L2 only" },
      { key: "d", text: "L1 and L3 only" }
    ],
    answer: "d",
    solution: `$L_1 = a^+b^+$ (regular). $L_3 = (aa)^+$ (regular). $L_2$ requires matching counts of $a$'s and $b$'s (non-regular).<br>Answer: (d).`
  },
  {
    id: 14186, displayId: "Q169", subject: "Theory of Computation", topic: "Regularity Testing", type: "MCQ", marks: 1,
    question: `Which of the following languages is/are regular?<br>1. $L = \\{a^n b^m a^n : m, n \\ge 0\\}$<br>2. $L = \\{a^n a^n a^n b^m b^m b^m : m, n \\ge 0\\}$<br>3. $L = \\{a^n b^m : m \\ne n \\text{ and } m \\le 10, n \\ge 0\\}$`,
    options: [
      { key: "a", text: "2 only" },
      { key: "b", text: "2 & 3 only" },
      { key: "c", text: "1 only" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `&bull; (1) Non-regular (needs to match $n$).<br>&bull; (2) $(aaa)^*(bbb)^*$ &rarr; regular.<br>&bull; (3) Finite union $\\bigcup_{m=0}^{10} (a^* - \\{a^m\\})b^m$ &rarr; regular.<br>Answer: (b).`
  },
  {
    id: 14187, displayId: "Q170", subject: "Theory of Computation", topic: "Regularity Testing", type: "MCQ", marks: 1,
    question: `Which of the following languages is/are <strong>not</strong> regular?<br>1. $L = \\{xy : x \\in L_1 \\text{ and } y \\notin L_1\\}$ where $L_1$ is regular<br>2. $L = \\{w_1 w_2 : w_1, w_2 \\in L_2\\}$ where $L_2$ is regular<br>3. $L = \\{a^{i^3} : i \\ge 0 \\text{ and } \\Sigma = \\{a\\}\\}$`,
    options: [
      { key: "a", text: "1 & 3 only" },
      { key: "b", text: "2 only" },
      { key: "c", text: "3 only" },
      { key: "d", text: "All" }
    ],
    answer: "c",
    solution: `(1) $L_1 \\cdot \\overline{L_1}$ is regular. (2) $L_2 \\cdot L_2$ is regular. (3) Cubes $a^{i^3}$ grow non-linearly and are not regular.<br>Answer: (c).`
  },
  {
    id: 14188, displayId: "Q171", subject: "Theory of Computation", topic: "Regularity Testing", type: "MSQ", marks: 1,
    question: `Which of the following languages is/are regular?`,
    options: [
      { key: "a", text: "L1 = { wxw^R | w, x ∈ {a, b}* }" },
      { key: "b", text: "L2 = { a^n b^{2m} | m <= 1000 or n >= 1000 }" },
      { key: "c", text: "L3 = { a^p b^q c^r | p < 10 and q > 100 and r >= 0 }" },
      { key: "d", text: "L4 = { a^n b^n w | n >= 0 and w ∈ {a, b}* }" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `&bull; (a) Taking $w = \\lambda$ absorbs everything into $x$, so $L_1 = (a+b)^*$ (regular).<br>&bull; (b) Union of two regular languages (regular).<br>&bull; (c) Bounded $p, q$ with $r \\ge 0$ (regular).<br>&bull; (d) Taking $n = 0$ gives $L_4 = (a+b)^*$ (regular).<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 14189, displayId: "Q172", subject: "Theory of Computation", topic: "Regularity Testing", type: "MSQ", marks: 1,
    question: `Which of the following languages is/are <strong>not</strong> regular?`,
    options: [
      { key: "a", text: "L1 = { w^R x w | w, x ∈ Σ* }" },
      { key: "b", text: "L2 = { w w^R x | w, x ∈ Σ+ }" },
      { key: "c", text: "L3 = { w x w^R | w, x ∈ Σ+ }" },
      { key: "d", text: "L4 = { w x w | w, x ∈ Σ+ }" }
    ],
    answer: ["b", "d"],
    solution: `&bull; (a) $w = \\lambda \\implies \\Sigma^*$ (regular).<br>&bull; (b) Requires non-empty even palindrome prefix $ww^R$ (non-regular).<br>&bull; (c) All strings of length $\\ge 3$ starting and ending with the same symbol (regular).<br>&bull; (d) Requires repeating a non-empty string $w$ (non-regular).<br>Answer: (b), (d).`
  },
  {
    id: 14190, displayId: "Q173", subject: "Theory of Computation", topic: "Regularity Testing", type: "MSQ", marks: 1,
    question: `Which of the following languages is/are <strong>not</strong> regular?`,
    options: [
      { key: "a", text: "L = { w : n_a(w) != n_b(w) }" },
      { key: "b", text: "L = { a^i b^j c^k : i >= j + k }" },
      { key: "c", text: "L = { a^i b^j c^k : j != 2i + k }" },
      { key: "d", text: "L = { a^i b^j c^k : i = j or j != k }" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `All four require unbounded arithmetic comparison between counts of symbols, which finite automata cannot perform. Hence none of them is regular.<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 14191, displayId: "Q174", subject: "Theory of Computation", topic: "Regularity Testing", type: "MCQ", marks: 1,
    question: `If $L_1 = \\{1^p : p \\text{ is prime}\\}$ and $L_2 = \\{1^{2^i} : i \\ge 0\\}$, then which of the following statements is/are true?<br>I. $\\{(L_1)^+ \\cup \\emptyset^*\\}$ is regular.<br>II. $(L_2)^*$ is regular.<br>III. $(L_1 \\cdot (L_2 \\cup \\lambda))^*$ is regular.`,
    options: [
      { key: "a", text: "I & II only" },
      { key: "b", text: "II & III only" },
      { key: "c", text: "I & III only" },
      { key: "d", text: "All the above" }
    ],
    answer: "d",
    solution: `&bull; I: $L_1^* = 1^* - \\{1\\} = 11^+ + \\lambda$ (since every integer $\\ge 2$ is a sum of primes, 2 and 3) &rarr; regular.<br>&bull; II: Since $1 = 1^{2^0} \\in L_2$, $(L_2)^* = 1^*$ &rarr; regular.<br>&bull; III: Since $L_1$ contains $1^2, 1^3, \\dots$ and $\\lambda \\in L_2 \\cup \\lambda$, the Kleene star equals $11^+ + \\lambda$ &rarr; regular.<br>Answer: (d).`
  },
  {
    id: 14192, displayId: "Q175", subject: "Theory of Computation", topic: "Regularity Testing", type: "MSQ", marks: 1,
    question: `Let $L_1$ and $L_2$ be two regular languages over $\\Sigma$. Which of the following is/are regular?`,
    options: [
      { key: "a", text: "L = { x ∈ Σ* | either x ∈ L1 or x ∈ L2 }" },
      { key: "b", text: "L = { x ∈ Σ* | x ∈ L1 but x ∉ L2 }" },
      { key: "c", text: "L = { x ∈ Σ* | xy ∈ L1 or xy ∈ L2 for some y ∈ Σ* }" },
      { key: "d", text: "L = { x ∈ Σ* | xy ∈ L1 and |x| = |y| }" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `Regular languages are closed under: (a) union $L_1 \\cup L_2$, (b) difference $L_1 - L_2$, (c) prefix $\\text{Prefix}(L_1 \\cup L_2)$, and (d) half $\\text{Half}(L_1)$. All four are regular.<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 14193, displayId: "Q176", subject: "Theory of Computation", topic: "Regularity Testing", type: "MCQ", marks: 1,
    question: `Which of the following languages is regular?`,
    options: [
      { key: "a", text: "L = { a^k : k is not a perfect square }" },
      { key: "b", text: "L = { a^k : k is a perfect cube }" },
      { key: "c", text: "L = { a^k : k is either prime or a product of two or more prime numbers }" },
      { key: "d", text: "L = { a^k : k = 2^i for some i >= 0 }" }
    ],
    answer: "c",
    solution: `Every integer $k \\ge 2$ is either prime or composite (product of two or more primes). So (c) is $aa^+$, which is regular. (a), (b), (d) are non-regular.<br>Answer: (c).`
  },
  {
    id: 14194, displayId: "Q177", subject: "Theory of Computation", topic: "Regularity Testing", type: "MSQ", marks: 1,
    question: `Which of the following languages is/are <strong>not</strong> regular?`,
    options: [
      { key: "a", text: "L = { a^i b^j c^k : i + j + k > 4 }" },
      { key: "b", text: "L = { a^i b^j c^k : i < 10, j > 5 and k > i }" },
      { key: "c", text: "L = { a^i b^j : i + 2j is a prime number }" },
      { key: "d", text: "L = { a^i b^j : |i - j| = 3 }" }
    ],
    answer: ["c", "d"],
    solution: `&bull; (a) Regular (length &gt; 4 in $a^*b^*c^*$).<br>&bull; (b) Regular (finite union over $i \\in \\{0,\\dots,9\\}$).<br>&bull; (c) Non-regular (primality check).<br>&bull; (d) Non-regular ($\\{a^i b^{i+3}\\} \\cup \\{a^{i+3} b^i\\}$).<br>Answer: (c), (d).`
  },
  {
    id: 14195, displayId: "Q178", subject: "Theory of Computation", topic: "Regularity Testing", type: "MSQ", marks: 1,
    question: `Which of the following languages is/are regular?`,
    options: [
      { key: "a", text: "L = { a^i b^j : i = j or i < j or i > j }" },
      { key: "b", text: "L = { a^n b^n : n >= 1 } ∪ { a^n b^m : n, m >= 1 }" },
      { key: "c", text: "L = { w1w2 : w1 = w2 and w1, w2 ∈ Σ* } ∩ { a^n b^n : n >= 1 }" },
      { key: "d", text: "L = { a^n : n = k^3 for some k >= 0 }" }
    ],
    answer: ["a", "b", "c"],
    solution: `&bull; (a) $a^*b^*$ (regular).<br>&bull; (b) $a^+b^+$ (regular).<br>&bull; (c) $\\emptyset$ (regular, because no $a^nb^n$ with $n \\ge 1$ has form $ww$).<br>&bull; (d) Perfect cubes are non-regular.<br>Answer: (a), (b), (c).`
  },
  {
    id: 14196, displayId: "Q179", subject: "Theory of Computation", topic: "Regularity Testing", type: "MSQ", marks: 1,
    question: `Which of the following is/are true?`,
    options: [
      { key: "a", text: "Union of two non-regular languages is always non-regular." },
      { key: "b", text: "Union of a regular language with a disjoint non-regular language is always non-regular." },
      { key: "c", text: "L((ab*ba*) ∩ (ba*ab*)) = {ε}." },
      { key: "d", text: "L = {1^n : n <= 1000 and n is prime}. A DFA accepting L may have less than 900 states." }
    ],
    answer: ["b"],
    solution: `&bull; (a) False: $L \\cup \\overline{L} = \\Sigma^*$ is regular.<br>&bull; (b) True: if $R \\cup N$ were regular, then since $R \\cap N = \\emptyset$, $N = (R \\cup N) - R$ would be regular &mdash; contradiction.<br>&bull; (c) False: intersection is $\\emptyset$, not $\\{\\varepsilon\\}$.<br>&bull; (d) False: 997 is prime, so a DFA needs at least 999 states.<br>Answer: (b).`
  },
  {
    id: 14197, displayId: "Q180", subject: "Theory of Computation", topic: "Regularity Testing", type: "MCQ", marks: 1,
    question: `Which of the following languages are <strong>not</strong> regular?<br>1. $L = \\{wwww^R : w \\in \\{a, b\\}^*\\}$<br>2. $L = \\{w \\in \\{a, b\\}^* \\mid w = w^R\\}$<br>3. $L = \\{w \\in \\{a, b\\}^* \\mid w \\text{ has more } a\\text{'s than } b\\text{'s}\\}$<br>4. $L = \\{a^{2n} b^{4n} a^n\\}$`,
    options: [
      { key: "a", text: "1 & 2 only" },
      { key: "b", text: "2, 3 & 4 only" },
      { key: "c", text: "1, 3 & 4 only" },
      { key: "d", text: "All the above" }
    ],
    answer: "d",
    solution: `None of the four languages is regular: (1) is CSL, (2) is palindromes (CFL), (3) is CFL, and (4) is CSL.<br>Answer: (d).`
  }
];
