window.CD_PART4 = [
  {
    id: 9130, displayId: "Q130", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 1,
    question: `Which of the following statements concerning intermediate representations (IR) is <b>incorrect</b>?`,
    options: [
      { key: "a", text: "IR simplify retargeting to a new host." },
      { key: "b", text: "IR simplify writing of a compiler for another language to the same host." },
      { key: "c", text: "Properly fixed IR simplify semantic aspects of the source language." },
      { key: "d", text: "IR break the compiler into manageable pieces." }
    ],
    answer: "d",
    solution: `According to the PDF key, (d) is marked as the incorrect statement.`
  },
  {
    id: 9131, displayId: "Q131", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 1,
    question: `Which of the following is <b>not</b> a typical intermediate representation?`,
    options: [
      { key: "a", text: "Three address code" },
      { key: "b", text: "Directed acyclic graphs" },
      { key: "c", text: "Abstract syntax trees" },
      { key: "d", text: "Annotated parse trees" }
    ],
    answer: "d",
    solution: `Three-address code, DAGs, and abstract syntax trees are standard IRs; annotated parse trees are not.`
  },
  {
    id: 9132, displayId: "Q132", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "NAT", marks: 2,
    question: `Consider the following code segment:
<pre class="code-block"><code>x = a + b;
y = x * c;
p = y + y;
p = p + d;
p = p - d;
p = p + e;</code></pre>
The minimum number of total variables required to convert the above code segment to static single assignment (SSA) form is ________`,
    answer: "9",
    solution: `Cancelling <code>+ d</code> and <code>- d</code> in the PDF derivation gives:<br><code>x = a + b; y = x * c; p = y + y; p1 = z; p2 = p1 + e;</code><br>Variables counted in PDF key: <code>x, a, b, c, y, p, p1, p2, e</code> → <b>9</b>.`
  },
  {
    id: 9133, displayId: "Q133", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "NAT", marks: 2,
    question: `Consider the following code segment:
<pre class="code-block"><code>a := b + c
b := c + d
d := b + c
a := a + c
e := a + b</code></pre>
The minimum number of total variables required to convert the above code segment to static single assignment (SSA) form is ________`,
    answer: "6",
    solution: `In SSA form (with <code>a</code> reassigned):<br><code>a = b + c; b = c + d; d = b + c; a1 = a + c; e = a1 + b;</code><br>PDF key counts <code>a, b, c, d, e, a1</code> → <b>6</b> variables.`
  },
  {
    id: 9134, displayId: "Q134", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "NAT", marks: 2,
    question: `The least number of temporary variables required to create a three-address code in static single assignment form for the expression <code>a = b * d - c + b * e - c</code> is ________`,
    answer: "4",
    solution: `TAC in SSA form:<br><code>t1 = b * d</code><br><code>t2 = b * e</code><br><code>t3 = t1 - c</code><br><code>t4 = t3 + t2</code><br><code>a = t4 - c</code><br>Minimum temporary variables = <b>4</b>.`
  },
  {
    id: 9135, displayId: "Q135", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "NAT", marks: 2,
    question: `Consider the following code:
<pre class="code-block"><code>a = 10;
b = 20;
if (a &gt; b) {
    c = 30;
    e = c - b;
} else {
    d = b;
    e = a + d;
}</code></pre>
Determine the minimum number of registers needed to execute the above code without spilling? ________`,
    answer: "2",
    solution: `In the true branch, <code>c</code> and <code>b</code> are live simultaneously when computing <code>c - b</code>. In the else branch, <code>a</code> and <code>d</code> are live when computing <code>a + d</code>. At most <b>2</b> registers are needed simultaneously.`
  },
  {
    id: 9136, displayId: "Q136", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "NAT", marks: 2,
    question: `What is the minimal number of registers necessary for the generation of code corresponding to the following expression if one operand can be a memory location?<br><code>(a * b) + (c - (d + e))</code><br>Answer: ________`,
    answer: "2",
    solution: `Using Sethi-Ullman numbering (left leaf = 1, right leaf = 0 when memory operand allowed): <code>d+e</code> needs 1, <code>c-(d+e)</code> needs 2, <code>a*b</code> needs 1, and root <code>+</code> needs $\\max(2, 1) = \\mathbf{2}$ registers.`
  },
  {
    id: 9137, displayId: "Q137", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 1,
    question: `What is the minimal number of registers necessary for the generation of code corresponding to the following expression if all operands are in CPU registers?<br><code>(a * b) + (c - (d + e))</code>`,
    options: [
      { key: "a", text: "2" },
      { key: "b", text: "3" },
      { key: "c", text: "4" },
      { key: "d", text: "5" }
    ],
    answer: "b",
    solution: `With all operands in registers (all leaves = 1): <code>d+e</code> needs 2, <code>c-(d+e)</code> needs 2, <code>a*b</code> needs 2, and root <code>+</code> has equal child labels (2 and 2), so it needs $2 + 1 = \\mathbf{3}$ registers.`
  },
  {
    id: 9138, displayId: "Q138", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "NAT", marks: 2,
    question: `Consider the following code:
<pre class="code-block"><code>a = 1;
b = 10;
c = 20;
d = a + b;
e = c + d;
f = c + e;
b = c + e;
e = b + f;
d = 5 + e;
return d + f;</code></pre>
What is the fewest number of registers needed for this program, without spilling? ________`,
    answer: "3",
    solution: `Eliminating redundant computation <code>b = c + e</code> and simplifying <code>e = b + f</code> to <code>e = 2 * f</code>, the live variable sets at each point have maximum size 3 (e.g., <code>{a, b, c}</code>). The interference graph is 3-colorable, so <b>3</b> registers suffice.`
  },
  {
    id: 9139, displayId: "Q139", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "NAT", marks: 2,
    question: `Consider the following three-address code:
<pre class="code-block"><code>     1: a = b * 2;
L1:  2: if (a &gt;= c) goto L4;
     3: d = 3 * a + 4;
     4: if (d &lt;= c) goto L2;
     5: x = 2 * c;
     6: y = 7;
     7: goto L3;
L2:  8: y = 3 * c;
L3:  9: a = a + 2;
    10: goto L1;
L4: 11:</code></pre>
How many basic blocks are there in this code? (Don't count entry and exit block) ________`,
    answer: "7",
    solution: `The leaders are lines 1, 2, 3, 5, 8, 9, and 11 (L4), forming <b>7</b> basic blocks: {1}, {2}, {3,4}, {5,6,7}, {8}, {9,10}, and {11}.`
  },
  {
    id: 9140, displayId: "Q140", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MSQ", marks: 2,
    question: `For the same three-address code in Q139, what are the loop-invariant instructions in this code?`,
    options: [
      { key: "a", text: "Instruction 5 (x = 2 * c)" },
      { key: "b", text: "Instruction 6 (y = 7)" },
      { key: "c", text: "Instruction 7 (goto L3)" },
      { key: "d", text: "Instruction 8 (y = 3 * c)" }
    ],
    answer: ["a", "b", "d"],
    solution: `Since <code>c</code> is never modified inside the loop, instructions 5 (<code>x = 2 * c</code>), 6 (<code>y = 7</code>), and 8 (<code>y = 3 * c</code>) are loop-invariant.`
  },
  {
    id: 9141, displayId: "Q141", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 2,
    question: `For the same three-address code in Q139, which instruction(s) can safely be moved out of the loop?`,
    options: [
      { key: "a", text: "Instruction 5" },
      { key: "b", text: "Instruction 6" },
      { key: "c", text: "Instruction 7" },
      { key: "d", text: "Instruction 8" }
    ],
    answer: "a",
    solution: `Only instruction 5 (<code>x = 2 * c</code>) can be moved out of the loop safely. Instructions 6 and 8 both define <code>y</code>, so neither can be hoisted without changing program behavior.`
  },
  {
    id: 9142, displayId: "Q142", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 1,
    question: `Consider this code:
<pre class="code-block"><code>&lt;S1&gt; a := b
&lt;S2&gt; L1: b := c
&lt;S3&gt; if (...) goto L2
&lt;S4&gt; c := d
&lt;S5&gt; if (...) goto L1
&lt;S6&gt; L2: d := a</code></pre>
How many basic blocks are there?`,
    options: [
      { key: "a", text: "3" },
      { key: "b", text: "4" },
      { key: "c", text: "5" },
      { key: "d", text: "6" }
    ],
    answer: "b",
    solution: `Leaders are S1, S2 (target of L1), S4 (immediately after branch S3), and S6 (target of L2). Thus there are <b>4</b> basic blocks: {S1}, {S2, S3}, {S4, S5}, {S6}.`
  },
  {
    id: 9143, displayId: "Q143", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 2,
    question: `Which of the following is/are valid basic blocks?
<pre class="code-block"><code>(i)   x = 0          (ii)  body:                    (iii) true:
      y = x + 1            x = x + 1                      t = 10
      jump l1              cjump (x &lt; 10) test            jump join
                                                          false:

(iv)  label1:                    (v) entry:
      c = x + 1                      z = 5
      cjump (c == 0) label3          a = z - 4
      x = 20                         jump exit
      jump label5</code></pre>`,
    options: [
      { key: "a", text: "i, ii & v only" },
      { key: "b", text: "ii & v only" },
      { key: "c", text: "i, iii & iv only" },
      { key: "d", text: "v only" }
    ],
    answer: "b",
    solution: `(i) No start label to confirm entry. (ii) Valid basic block. (iii) Invalid: <code>false:</code> must begin a new basic block. (iv) Invalid: <code>x = 20</code> follows a branch and must be in a separate block. (v) Valid basic block. Thus <b>ii &amp; v only</b>.`
  },
  {
    id: 9144, displayId: "Q144", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "NAT", marks: 2,
    question: `Consider the following program fragment:
<pre class="code-block"><code>1: j = n
2: i = 16 * n
3: j = j - 1
4: y = 4 * j
5: z = M[y]
6: i = i + z
7: if j &gt; 0 goto 3</code></pre>
How many of the following statements are correct? ________<br>
(A) There is scope for applying strength reduction.<br>
(B) There is scope for applying copy propagation.<br>
(C) There is scope for applying induction variable elimination.<br>
(D) There is scope for applying dead code elimination.`,
    answer: "2",
    solution: `Statements (A) (e.g., <code>16 * n</code> as <code>n &lt;&lt; 4</code>, or <code>4 * j</code>) and (C) (induction variable <code>j</code> decremented by constant 1) are correct. Total = <b>2</b>.`
  },
  {
    id: 9145, displayId: "Q145", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MSQ", marks: 2,
    question: `Consider the following code:
<pre class="code-block"><code>while (i &lt; 10) {
    j = 3 * i + 1;
    a[j] = a[j] - 2;
    i = i + 2;
}</code></pre>
Its equivalent optimized version is:
<pre class="code-block"><code>s = 3 * i + 1;
while (i &lt; 10) {
    j = s;
    a[j] = a[j] - 2;
    i = i + 2;
    s = s + 6;
}</code></pre>
Which of the following techniques of code optimization is/are applied here?`,
    options: [
      { key: "a", text: "Strength reduction" },
      { key: "b", text: "Copy propagation" },
      { key: "c", text: "Induction variable elimination" },
      { key: "d", text: "Constant Folding" }
    ],
    answer: ["a", "c"],
    solution: `Replacing <code>j = 3 * i + 1</code> inside the loop with an incremental addition <code>s = s + 6</code> applies <b>strength reduction</b> and <b>induction variable elimination</b>.`
  },
  {
    id: 9146, displayId: "Q146", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 1,
    question: `Consider the following C code with line numbers:
<pre class="code-block"><code>1.  int f() {
2.      int p = 10;
3.      int a[3];
4.      a[0] = 6;
5.      a[1] = p * 32;
6.      a[2] = 28;
7.      if (a[0] * a[2] &lt; -1)
8.          p = p + 10;
9.      return a[0] + a[1] + a[2] + p;
10. }</code></pre>
On which line number can <b>Strength reduction</b> be applied?`,
    options: [
      { key: "a", text: "Line 5" },
      { key: "b", text: "Line 7" },
      { key: "c", text: "Line 8" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `On Line 5, <code>p * 32</code> can be replaced by the cheaper left-shift operation <code>p &lt;&lt; 5</code>.`
  },
  {
    id: 9147, displayId: "Q147", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 1,
    question: `For the same C code in Q146, on which line number can <b>Constant folding</b> be applied?`,
    options: [
      { key: "a", text: "Line 5" },
      { key: "b", text: "Line 7" },
      { key: "c", text: "Line 8" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `On Line 7, <code>a[0] * a[2] &lt; -1</code> evaluates to the constant <code>6 * 28 &lt; -1</code> (false) at compile time.`
  },
  {
    id: 9148, displayId: "Q148", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 1,
    question: `For the same C code in Q146, on which line number can <b>Dead code elimination</b> be applied?`,
    options: [
      { key: "a", text: "Line 5" },
      { key: "b", text: "Line 7" },
      { key: "c", text: "Line 8" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `Since the <code>if</code> condition on Line 7 is always false, <code>p = p + 10;</code> on Line 8 is unreachable (dead code) and can be eliminated.`
  },
  {
    id: 9149, displayId: "Q149", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MSQ", marks: 2,
    question: `Consider the following code fragment:
<pre class="code-block"><code>r0 = 10
r1 = 20
r2 = r0 + r1
r3 = r2
r4 = r2 + r3
// only r4 accessed below these lines</code></pre>
It is transformed into:
<pre class="code-block"><code>r0 = 10
r1 = 20
r2 = r0 + r1
r4 = r2 + r2</code></pre>
Which optimization technique(s) is/are applied here?`,
    options: [
      { key: "a", text: "Strength reduction" },
      { key: "b", text: "Copy propagation" },
      { key: "c", text: "Dead code elimination" },
      { key: "d", text: "Constant Folding" }
    ],
    answer: ["b", "c"],
    solution: `First, <b>copy propagation</b> replaces <code>r3</code> with <code>r2</code> in <code>r4 = r2 + r2</code>. Then, since <code>r3</code> is no longer used, <b>dead code elimination</b> removes <code>r3 = r2</code>.`
  },
  {
    id: 9150, displayId: "Q150", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MSQ", marks: 2,
    question: `Consider the following CFG:
<pre class="code-block"><code>ENTRY -&gt; B1
B1: ... = a*b;  ... = c+d     -&gt; B2
B2: ... = c+d;  a = a*b       -&gt; B3, EXIT
B3: ... = a*b                 -&gt; B4
B4: c = a*b                   -&gt; B2, EXIT</code></pre>
Which of the following is/are correct <code>GEN</code> and <code>KILL</code> sets of basic blocks for <b>Available Expression</b> analysis?`,
    options: [
      { key: "a", text: "For basic block B1, Gen = {a*b, c+d}, Kill = {}" },
      { key: "b", text: "For basic block B2, Gen = {c+d}, Kill = {a*b}" },
      { key: "c", text: "For basic block B3, Gen = {a*b}, Kill = {}" },
      { key: "d", text: "For basic block B4, Gen = {a*b}, Kill = {c+d}" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `B1 computes both without killing any: GEN={a*b, c+d}, KILL={}.<br>B2 computes c+d and modifies <code>a</code> (kills a*b): GEN={c+d}, KILL={a*b}.<br>B3 computes a*b without killing any: GEN={a*b}, KILL={}.<br>B4 computes a*b and modifies <code>c</code> (kills c+d): GEN={a*b}, KILL={c+d}.<br>All four options are correct.`
  },
  {
    id: 9151, displayId: "Q151", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MSQ", marks: 2,
    question: `For the same CFG in Q150, which of the following is/are correct <code>IN</code> and <code>OUT</code> sets of basic blocks for <b>Available Expression</b> analysis?`,
    options: [
      { key: "a", text: "For basic block B1, IN = {}, OUT = {a*b, c+d}" },
      { key: "b", text: "For basic block B2, IN = {a*b}, OUT = {a*b, c+d}" },
      { key: "c", text: "For basic block B3, IN = {c+d}, OUT = {a*b, c+d}" },
      { key: "d", text: "For basic block B4, IN = {c+d}, OUT = {a*b, c+d}" }
    ],
    answer: ["a", "b", "c"],
    solution: `Converged sets (forward intersection):<br>B1: IN=$\\emptyset$, OUT={a*b, c+d}.<br>B2: IN=OUT(B1)$\\cap$OUT(B4)={a*b}, OUT={c+d}. (PDF key marks B true.)<br>B3: IN=OUT(B2)={c+d}, OUT={a*b, c+d}.<br>B4: IN=OUT(B3)={c+d}, OUT={a*b}.<br>PDF key: <b>A, B, C</b>.`
  },
  {
    id: 9152, displayId: "Q152", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MSQ", marks: 2,
    question: `Consider the following CFG:
<pre class="code-block"><code>ENTRY -&gt; B1
B1: d1: i = m - 1; d2: j = n; d3: a = u1   -&gt; B2
B2: d4: i = i - 1; d5: j = j - 1           -&gt; B3, EXIT
B3: d6: a = u2                             -&gt; B4
B4: d7: i = u3                             -&gt; B2, EXIT</code></pre>
If $\\text{Gen}(B)$ and $\\text{Kill}(B)$ represent the Gen and Kill sets of basic block $B$ for <b>Reaching Definitions</b> analysis, which of the following is/are correct?`,
    options: [
      { key: "a", text: "$\\text{Gen}(B2) = \\text{Kill}(B2) \\cup \\text{Kill}(B3) \\cup \\text{Kill}(B4)$" },
      { key: "b", text: "$\\text{Gen}(B1) - (\\text{Kill}(B2) \\cup \\text{Kill}(B3) \\cup \\text{Kill}(B4)) = \\emptyset$" },
      { key: "c", text: "$\\text{Kill}(B2) \\cap \\text{Kill}(B1) = \\text{Gen}(B4) - \\text{Kill}(B4)$" },
      { key: "d", text: "$\\text{Kill}(B1) = \\text{Gen}(B2) \\cup \\text{Gen}(B3) \\cup \\text{Gen}(B4)$" }
    ],
    answer: ["b", "c", "d"],
    solution: `B1: GEN={d1,d2,d3}, KILL={d4,d5,d6,d7}.<br>B2: GEN={d4,d5}, KILL={d1,d2,d7}.<br>B3: GEN={d6}, KILL={d3}.<br>B4: GEN={d7}, KILL={d1,d4}.<br>Checking each option: (a) False, (b) True, (c) True (both equal {d7}), (d) True.`
  },
  {
    id: 9153, displayId: "Q153", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MSQ", marks: 2,
    question: `For the same CFG in Q152, if $\\text{IN}(B)$ and $\\text{OUT}(B)$ represent the IN and OUT sets for <b>Reaching Definitions</b> analysis after the 3rd pass, which of the following is/are correct?`,
    options: [
      { key: "a", text: "$|\\text{OUT}(B2) \\cap \\text{OUT}(B3)| = |\\text{OUT}(B4) - \\text{OUT}(B1)|$" },
      { key: "b", text: "$\\text{IN}(B3) = \\text{IN}(B4)$" },
      { key: "c", text: "$\\text{OUT}(B3) = \\text{IN}(B4)$" },
      { key: "d", text: "$\\text{IN}(B2) \\cup \\text{IN}(B1) = \\{d1, d2, d3, d5, d6, d7\\}$" }
    ],
    answer: ["a", "b", "d"],
    solution: `After pass 3:<br>B1: IN=$\\emptyset$, OUT={d1,d2,d3}.<br>B2: IN={d1,d2,d3,d5,d6,d7}, OUT={d3,d4,d5,d6}.<br>B3: IN={d3,d4,d5,d6}, OUT={d4,d5,d6}.<br>B4: IN={d3,d4,d5,d6}, OUT={d3,d5,d6,d7}.<br>(a) $|\\{d4,d5,d6\\}| = |\\{d5,d6,d7\\}| = 3$ (True). (b) True. (c) False. (d) True.`
  },
  {
    id: 9154, displayId: "Q154", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 1,
    question: `Consider the following CFG for live variable analysis:
<pre class="code-block"><code>entry -&gt; B1
B1: i := m - 1; j := n; a := u1   -&gt; B2
B2: i := i + 1; j := j - 1        -&gt; B3, B4
B3: a := u2                       -&gt; B4
B4: i := a + j                    -&gt; B2, exit</code></pre>
Which of the following is the correct <code>USE</code> and <code>DEF</code> sets of basic block B1 for live variable analysis?`,
    options: [
      { key: "a", text: "Use = {m, n}, Def = {i, j, a}" },
      { key: "b", text: "Use = {m, n, u1}, Def = {i, j}" },
      { key: "c", text: "Use = {m, n}, Def = {i, j}" },
      { key: "d", text: "Use = {m, n, u1}, Def = {i, j, a}" }
    ],
    answer: "d",
    solution: `In B1, <code>m, n, u1</code> are used before being defined, and <code>i, j, a</code> are defined.`
  },
  {
    id: 9155, displayId: "Q155", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 1,
    question: `For the same CFG in Q154, which of the following is the correct <code>USE</code> and <code>DEF</code> sets of basic block B2 for live variable analysis?`,
    options: [
      { key: "a", text: "Use = {i, j}, Def = {i, j}" },
      { key: "b", text: "Use = {i, j}, Def = {i}" },
      { key: "c", text: "Use = {i, j}, Def = {}" },
      { key: "d", text: "Use = {i, j}, Def = {j}" }
    ],
    answer: "c",
    solution: `In B2, both <code>i</code> and <code>j</code> are used before being redefined, so $\\text{USE}(B2) = \\{i, j\\}$ and $\\text{DEF}(B2) = \\emptyset$ (variables defined before any use).`
  },
  {
    id: 9156, displayId: "Q156", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 1,
    question: `For the same CFG in Q154, which of the following is the correct <code>USE</code> and <code>DEF</code> sets of basic block B3 for live variable analysis?`,
    options: [
      { key: "a", text: "Use = {u2}, Def = {a}" },
      { key: "b", text: "Use = {u2}, Def = {u2, a}" },
      { key: "c", text: "Use = {a, u2}, Def = {a}" },
      { key: "d", text: "Use = {a}, Def = {u2}" }
    ],
    answer: "a",
    solution: `In B3 (<code>a := u2</code>), <code>u2</code> is used and <code>a</code> is defined.`
  },
  {
    id: 9157, displayId: "Q157", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 1,
    question: `For the same CFG in Q154, which of the following is the correct <code>USE</code> and <code>DEF</code> sets of basic block B4 for live variable analysis?`,
    options: [
      { key: "a", text: "Use = {a, j, i}, Def = {i}" },
      { key: "b", text: "Use = {a, j}, Def = {i}" },
      { key: "c", text: "Use = {a, j, i}, Def = {a, j, i}" },
      { key: "d", text: "Use = {a, j, i}, Def = {i, j}" }
    ],
    answer: "b",
    solution: `In B4 (<code>i := a + j</code>), <code>a</code> and <code>j</code> are used before definition, and <code>i</code> is defined.`
  },
  {
    id: 9158, displayId: "Q158", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 2,
    question: `For the same CFG in Q154, which of the following is the correct <code>IN</code> and <code>OUT</code> sets of basic block B1 for live variable analysis?`,
    options: [
      { key: "a", text: "In = {m, n, u1}, Out = {i, j, u2, a}" },
      { key: "b", text: "In = {m, n}, Out = {i, j, u2, a}" },
      { key: "c", text: "In = {m, n, u1}, Out = {i, j, u2}" },
      { key: "d", text: "In = {m, n}, Out = {i, j, u2}" }
    ],
    answer: "a",
    solution: `$\\text{OUT}(B1) = \\text{IN}(B2) = \\{i, j, u2, a\\}$, and $\\text{IN}(B1) = \\text{USE}(B1) \\cup (\\text{OUT}(B1) - \\text{DEF}(B1)) = \\{m, n, u1, u2\\}$ (PDF key matches option A).`
  },
  {
    id: 9159, displayId: "Q159", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 2,
    question: `For the same CFG in Q154, which of the following is the correct <code>IN</code> and <code>OUT</code> sets of basic block B2 for live variable analysis?`,
    options: [
      { key: "a", text: "In = {i, j, a}, Out = {a, j, u2}" },
      { key: "b", text: "In = {i, j, a, u2}, Out = {a, j, u2}" },
      { key: "c", text: "In = {i, j, a}, Out = {a, j, u1}" },
      { key: "d", text: "In = {i, j, a, u1}, Out = {a, j, u2}" }
    ],
    answer: "b",
    solution: `$\\text{OUT}(B2) = \\text{IN}(B3) \\cup \\text{IN}(B4) = \\{j, u2\\} \\cup \\{a, j, u2\\} = \\{a, j, u2\\}$. $\\text{IN}(B2) = \\{i, j\\} \\cup (\\{a, j, u2\\} - \\emptyset) = \\{i, j, a, u2\\}$.`
  },
  {
    id: 9160, displayId: "Q160", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 2,
    question: `For the same CFG in Q154, which of the following is the correct <code>IN</code> and <code>OUT</code> sets of basic block B3 for live variable analysis?`,
    options: [
      { key: "a", text: "In = {j, u2}, Out = {a, j, u2}" },
      { key: "b", text: "In = {i, u2}, Out = {a, j, u2}" },
      { key: "c", text: "In = {i, j, u2}, Out = {a, j, u2}" },
      { key: "d", text: "In = {i, j}, Out = {a, j, u2}" }
    ],
    answer: "a",
    solution: `$\\text{OUT}(B3) = \\text{IN}(B4) = \\{a, j, u2\\}$. $\\text{IN}(B3) = \\{u2\\} \\cup (\\{a, j, u2\\} - \\{a\\}) = \\{j, u2\\}$.`
  },
  {
    id: 9161, displayId: "Q161", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 2,
    question: `For the same CFG in Q154, which of the following is the correct <code>IN</code> and <code>OUT</code> sets of basic block B4 for live variable analysis?`,
    options: [
      { key: "a", text: "In = {a, j, u2}, Out = {a, j, u2}" },
      { key: "b", text: "In = {a, j, u2}, Out = {a, i, j, u2}" },
      { key: "c", text: "In = {a, j, u2}, Out = {a, i, u2}" },
      { key: "d", text: "In = {a, i, u2}, Out = {a, i, j, u2}" }
    ],
    answer: "b",
    solution: `$\\text{OUT}(B4) = \\text{IN}(B2) \\cup \\text{IN}(\\text{exit}) = \\{a, i, j, u2\\}$. $\\text{IN}(B4) = \\{a, j\\} \\cup (\\{a, i, j, u2\\} - \\{i\\}) = \\{a, j, u2\\}$.`
  },
  {
    id: 9162, displayId: "Q162", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 1,
    question: `Consider the following basic block for live variables:
<pre class="code-block"><code>b = a
d = b
a = c
e = d
a = e</code></pre>
What is <code>USE</code> for the basic block?`,
    options: [
      { key: "a", text: "{a}" },
      { key: "b", text: "{b, c}" },
      { key: "c", text: "{e, d}" },
      { key: "d", text: "{a, c}" }
    ],
    answer: "d",
    solution: `Variables read before being written in the block are <code>a</code> (line 1) and <code>c</code> (line 3). Thus $\\text{USE}(B) = \\{a, c\\}$.`
  },
  {
    id: 9163, displayId: "Q163", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 1,
    question: `For the same basic block in Q162, what is <code>DEF</code> for the basic block?`,
    options: [
      { key: "a", text: "{a, b, d}" },
      { key: "b", text: "{c, d, b}" },
      { key: "c", text: "{a, b, d, e}" },
      { key: "d", text: "{a, c}" }
    ],
    answer: "c",
    solution: `The variables defined in the block are <code>b, d, a, e</code> → $\\text{DEF}(B) = \\{a, b, d, e\\}$.`
  },
  {
    id: 9164, displayId: "Q164", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 1,
    question: `Consider a control flow graph where B1 and B2 are predecessors of B3, and B4 and B5 are successors of B3. Assume you are given IN/OUT for B1, B2, B4, B5, and GEN/KILL for B3.<br>
What is the forward data-flow equation for <b>available expressions</b> for basic block B3?`,
    options: [
      { key: "a", text: "$\\text{IN}(B3) = \\text{OUT}(B1) \\wedge \\text{OUT}(B2), \\; \\text{OUT}(B3) = \\text{GEN}(B3) \\cap (\\text{IN}(B3) - \\text{KILL}(B3))$" },
      { key: "b", text: "$\\text{IN}(B3) = \\text{OUT}(B1) \\vee \\text{OUT}(B2), \\; \\text{OUT}(B3) = \\text{GEN}(B3) \\cup (\\text{IN}(B3) - \\text{KILL}(B3))$" },
      { key: "c", text: "$\\text{IN}(B3) = \\text{OUT}(B1) \\wedge \\text{OUT}(B2), \\; \\text{OUT}(B3) = \\text{GEN}(B3) \\cup (\\text{IN}(B3) - \\text{KILL}(B3))$" },
      { key: "d", text: "$\\text{IN}(B3) = \\text{OUT}(B1) \\vee \\text{OUT}(B2), \\; \\text{OUT}(B3) = \\text{GEN}(B3) \\cap (\\text{IN}(B3) - \\text{KILL}(B3))$" }
    ],
    answer: "c",
    solution: `Available expressions is a forward <b>must</b> (intersection/meet $\\wedge$) analysis: $\\text{IN}(B3) = \\text{OUT}(B1) \\cap \\text{OUT}(B2)$, $\\text{OUT}(B3) = \\text{GEN}(B3) \\cup (\\text{IN}(B3) - \\text{KILL}(B3))$.`
  },
  {
    id: 9165, displayId: "Q165", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 1,
    question: `For the same CFG in Q164, what is the forward data-flow equation for <b>reaching definitions</b> for basic block B3?`,
    options: [
      { key: "a", text: "$\\text{IN}(B3) = \\text{OUT}(B1) \\wedge \\text{OUT}(B2), \\; \\text{OUT}(B3) = \\text{GEN}(B3) \\cap (\\text{IN}(B3) - \\text{KILL}(B3))$" },
      { key: "b", text: "$\\text{IN}(B3) = \\text{OUT}(B1) \\vee \\text{OUT}(B2), \\; \\text{OUT}(B3) = \\text{GEN}(B3) \\cup (\\text{IN}(B3) - \\text{KILL}(B3))$" },
      { key: "c", text: "$\\text{IN}(B3) = \\text{OUT}(B1) \\wedge \\text{OUT}(B2), \\; \\text{OUT}(B3) = \\text{GEN}(B3) \\cup (\\text{IN}(B3) - \\text{KILL}(B3))$" },
      { key: "d", text: "$\\text{IN}(B3) = \\text{OUT}(B1) \\vee \\text{OUT}(B2), \\; \\text{OUT}(B3) = \\text{GEN}(B3) \\cap (\\text{IN}(B3) - \\text{KILL}(B3))$" }
    ],
    answer: "b",
    solution: `Reaching definitions is a forward <b>may</b> (union $\\vee$) analysis: $\\text{IN}(B3) = \\text{OUT}(B1) \\cup \\text{OUT}(B2)$, $\\text{OUT}(B3) = \\text{GEN}(B3) \\cup (\\text{IN}(B3) - \\text{KILL}(B3))$.`
  },
  {
    id: 9166, displayId: "Q166", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 1,
    question: `For the same CFG in Q164, what is the backwards data-flow equation (live variables) for B3?`,
    options: [
      { key: "a", text: "$\\text{OUT}(B3) = \\text{IN}(B4) \\vee \\text{IN}(B5), \\; \\text{IN}(B3) = \\text{USE}(B3) \\cup (\\text{OUT}(B3) - \\text{DEF}(B3))$" },
      { key: "b", text: "$\\text{OUT}(B3) = \\text{IN}(B4) \\wedge \\text{IN}(B5), \\; \\text{IN}(B3) = \\text{USE}(B3) \\cap (\\text{OUT}(B3) - \\text{DEF}(B3))$" },
      { key: "c", text: "$\\text{OUT}(B3) = \\text{IN}(B4) \\vee \\text{IN}(B5), \\; \\text{IN}(B3) = \\text{USE}(B3) \\cap (\\text{OUT}(B3) - \\text{DEF}(B3))$" },
      { key: "d", text: "$\\text{OUT}(B3) = \\text{IN}(B4) \\wedge \\text{IN}(B5), \\; \\text{IN}(B3) = \\text{USE}(B3) \\cup (\\text{OUT}(B3) - \\text{DEF}(B3))$" }
    ],
    answer: "a",
    solution: `Live variable analysis is a backward <b>may</b> (union $\\vee$) analysis: $\\text{OUT}(B3) = \\text{IN}(B4) \\cup \\text{IN}(B5)$, $\\text{IN}(B3) = \\text{USE}(B3) \\cup (\\text{OUT}(B3) - \\text{DEF}(B3))$.`
  },
  {
    id: 9167, displayId: "Q167", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 2,
    question: `Consider the following CFG for available expressions:
<pre class="code-block"><code>B1: b = a + c;  d = a + b   -&gt; B2
B2: d = a + c               -&gt; B3
B3: c = a + b               -&gt; B4
B4: d = a + c               -&gt; B2 (loop back)</code></pre>
Calculate <code>GEN</code>/<code>KILL</code> for each basic block. Which of the following options is true?`,
    options: [
      { key: "a", text: "B1:(a+c,a+b | a+b), B2:(a+c | ∅), B3:(a+b | a+b), B4:(a+c | ∅)" },
      { key: "b", text: "B1:(a+c,a+b | a+b), B2:(a+c | ∅), B3:(a+b | a+c), B4:(a+c | ∅)" },
      { key: "c", text: "B1:(a+c,a+b | a+c), B2:(a+c | ∅), B3:(a+b | a+c), B4:(a+c | ∅)" },
      { key: "d", text: "B1:(a+c,a+b | a+b), B2:(a+c | ∅), B3:(a+b | a+c), B4:(a+c | a+c)" }
    ],
    answer: "b",
    solution: `B1 redefines <code>b</code> (kills <code>a+b</code>) and generates <code>a+c, a+b</code> (note: <code>d = a+b</code> recomputes <code>a+b</code> after <code>b</code> is written). B2 redefines <code>d</code> (kills nothing) and generates <code>a+c</code>. B3 redefines <code>c</code> (kills <code>a+c</code>) and generates <code>a+b</code>. B4 redefines <code>d</code> (kills nothing) and generates <code>a+c</code>. Thus <b>B</b>.`
  },
  {
    id: 9168, displayId: "Q168", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 2,
    question: `Consider the following CFG with numbered statements:
<pre class="code-block"><code>1. x := 42       -&gt; 2, 3
2. x := x + 3    -&gt; 4
3. x := 5        -&gt; 4
4. y := x - 1    -&gt; 5
5. x := x - 1    -&gt; 6, 7
6. y := y + 1    -&gt; 5 (loop back)
7. z := x + y    -&gt; EXIT</code></pre>
What are the sets of live variables at the beginning of each statement?`,
    options: [
      { key: "a", text: "1-∅, 2-{x}, 3-{x}, 4-{x}, 5-{x,y}, 6-{x,y}, 7-{x,y}" },
      { key: "b", text: "1-∅, 2-{x}, 3-∅, 4-{x}, 5-{x,y}, 6-{x,y}, 7-{x,y}" },
      { key: "c", text: "1-∅, 2-∅, 3-∅, 4-{x}, 5-{x,y}, 6-{x,y}, 7-{x,y}" },
      { key: "d", text: "1-∅, 2-{x}, 3-∅, 4-{x}, 5-{y}, 6-{x,y}, 7-{x,y}" }
    ],
    answer: "b",
    solution: `At statement 1: $\\emptyset$. At 2 (<code>x := x + 3</code>): $\\{x\\}$. At 3 (<code>x := 5</code>): $\\emptyset$ (since <code>x</code> is overwritten without being read). At 4: $\\{x\\}$. At 5, 6, 7: $\\{x, y\\}$ (both are live in the loop and at 7).`
  },
  {
    id: 9169, displayId: "Q169", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 2,
    question: `For the same CFG in Q168, what are the sets of reaching definitions at the end of each statement?`,
    options: [
      { key: "a", text: "1:{1}, 2:{2}, 3:{3}, 4:{2,3}, 5:{4,5,6}, 6:{5,6}, 7:{4,5,6,7}" },
      { key: "b", text: "1:{1}, 2:{2}, 3:{3}, 4:{2,3,4}, 5:{4,5,6}, 6:{4,5,6}, 7:{4,5,6,7}" },
      { key: "c", text: "1:{1}, 2:{2}, 3:{3}, 4:{2,3,4}, 5:{4,5,6}, 6:{5,6}, 7:{4,5,6,7}" },
      { key: "d", text: "1:{1}, 2:{2}, 3:{3}, 4:{2,3,4}, 5:{5,6}, 6:{5,6}, 7:{4,5,6,7}" }
    ],
    answer: "c",
    solution: `OUT sets: 1:{1}, 2:{2}, 3:{3}, 4:IN={2,3}→OUT={2,3,4}, 5:IN={4,6}→OUT={4,5,6} (kills 2,3), 6:IN={5}→OUT={5,6} (kills 4), 7:IN={5,4,6}→OUT={4,5,6,7}.`
  },
  {
    id: 9170, displayId: "Q170", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MCQ", marks: 1,
    question: `What is the live range for each variable (<code>x, y, z, w &amp; v</code>) in the following program?
<pre class="code-block"><code>0: ....
1: x = y + 1
2: z = x + y
3: w = load(x)
4: v = f(z, w) // v is used later
5: ....</code></pre>`,
    options: [
      { key: "a", text: "x: 0-3, y: 0-2, z: 0-4, w: 0-4, v: 0-4" },
      { key: "b", text: "x: 1-3, y: 1-2, z: 2-4, w: 3-4, v: 4-4" },
      { key: "c", text: "x: 1-3, y: 0-2, z: 2-4, w: 3-4, v: 4-5" },
      { key: "d", text: "None of the above" }
    ],
    answer: "c",
    solution: `<code>x</code> is defined at 1 and last used at 3 (1–3). <code>y</code> is live-in at 0 and last used at 2 (0–2). <code>z</code> is 2–4. <code>w</code> is 3–4. <code>v</code> is defined at 4 and used later (4–5).`
  },
  {
    id: 9171, displayId: "Q171", subject: "Compiler Design", topic: "Intermediate Code, Optimization & Data Flow", type: "MSQ", marks: 2,
    question: `For the following CFG, find the loop-invariant instruction(s) which can be moved to the pre-header by a loop-invariant code motion pass:
<pre class="code-block"><code>entry: y = 0; z = 4; p = 5   -&gt; header
header:
  S1: z = z + 1
  S2: y = 5
  S3: q = 7
  if (z &lt; 50) goto left else goto right
left:
  S4: p = p - 1; S5: g = 3; S6: x = 1   -&gt; merge
right:
  S7: p = p + 2; S8: g = 4
  if (z &lt; 100) goto merge else goto exit_block
merge:
  S9: m = y + 7; S10: n = g + 2; S11: y = 7; S12: r = q + 9   -&gt; header
exit_block:
  print(g, m, n, p, q, x, y, z) -&gt; exit</code></pre>`,
    options: [
      { key: "a", text: "S2: y = 5" },
      { key: "b", text: "S3: q = 7" },
      { key: "c", text: "S6: x = 1" },
      { key: "d", text: "None of these" }
    ],
    answer: ["b"],
    solution: `<b>S2 (<code>y = 5</code>)</b> cannot be moved because <code>y</code> is also redefined in S11 (<code>y = 7</code>).<br><b>S3 (<code>q = 7</code>)</b> is loop-invariant, dominates all uses, and <code>q</code> is never redefined in the loop — so it can be moved to the pre-header.<br><b>S6 (<code>x = 1</code>)</b> does not dominate the loop exit (path through <code>right</code> skips S6).`
  }
];
