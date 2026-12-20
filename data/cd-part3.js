window.CD_PART3 = [
  {
    id: 9083, displayId: "Q83", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 1,
    question: `Consider the following grammar:
<pre class="code-block"><code>0: S -&gt; X
1: X -&gt; aXc
2: X -&gt; XX
3: X -&gt; b</code></pre>
What is $\\text{Closure}(X \\to X \\cdot X)$?`,
    options: [
      { key: "a", text: "$X \\to X \\cdot X, \\; X \\to \\cdot aXc, \\; X \\to \\cdot XX, \\; X \\to \\cdot b$" },
      { key: "b", text: "$X \\to X \\cdot X, \\; X \\to \\cdot aXc, \\; X \\to \\cdot b$" },
      { key: "c", text: "$X \\to X \\cdot X, \\; X \\to aX \\cdot c, \\; X \\to \\cdot b$" },
      { key: "d", text: "$X \\to X \\cdot X, \\; X \\to aX \\cdot c, \\; X \\to \\cdot XX, \\; X \\to \\cdot b$" }
    ],
    answer: "a",
    solution: `Since the dot precedes non-terminal $X$, we add all productions of $X$ with the dot at the beginning: $X \\to \\cdot aXc$, $X \\to \\cdot XX$, and $X \\to \\cdot b$.`
  },
  {
    id: 9084, displayId: "Q84", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "NAT", marks: 1,
    question: `Consider the following grammar $S \\to Sa \\mid b$. How many states are there in the SLR(1) parsing table for this grammar? ________`,
    answer: "4",
    solution: `Augmented grammar: $S' \\to S$, $S \\to Sa \\mid b$.<br>$I_0$: $\\{S'\\to\\cdot S, S\\to\\cdot Sa, S\\to\\cdot b\\}$.<br>$I_1 = \\text{goto}(I_0, S)$: $\\{S'\\to S\\cdot, S\\to S\\cdot a\\}$.<br>$I_2 = \\text{goto}(I_0, b)$: $\\{S\\to b\\cdot\\}$.<br>$I_3 = \\text{goto}(I_1, a)$: $\\{S\\to Sa\\cdot\\}$.<br>Total $= 4$ states.`
  },
  {
    id: 9085, displayId: "Q85", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "NAT", marks: 2,
    question: `Consider the following augmented grammar:
<pre class="code-block"><code>S -&gt; E
E -&gt; EE+
E -&gt; EE!
E -&gt; a</code></pre>
How many states are there in the SLR parser table of the above grammar? ________`,
    answer: "6",
    solution: `The canonical LR(0) collection has 6 states:<br>$I_0$: $S\\to\\cdot E, E\\to\\cdot EE+, E\\to\\cdot EE!, E\\to\\cdot a$.<br>$I_1 = \\text{goto}(I_0, E)$: $S\\to E\\cdot, E\\to E\\cdot E+, E\\to E\\cdot E!, E\\to\\cdot EE+, E\\to\\cdot EE!, E\\to\\cdot a$.<br>$I_2 = \\text{goto}(I_1, E)$: $E\\to EE\\cdot+, E\\to EE\\cdot!, E\\to E\\cdot E+, E\\to E\\cdot E!, E\\to\\cdot EE+, E\\to\\cdot EE!, E\\to\\cdot a$.<br>$I_3 = \\text{goto}(I_2, !)$: $E\\to EE!\\cdot$.<br>$I_4 = \\text{goto}(I_2, +)$: $E\\to EE+\\cdot$.<br>$I_5 = \\text{goto}(I_0, a)$: $E\\to a\\cdot$.<br>Total $= 6$ states.`
  },
  {
    id: 9086, displayId: "Q86", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 2,
    question: `Which type of conflict occurs in the SLR table of the following grammar?
<pre class="code-block"><code>S -&gt; aB
S -&gt; bA
B -&gt; b
B -&gt; bS
A -&gt; a
A -&gt; aB</code></pre>`,
    options: [
      { key: "a", text: "Shift-Reduce Conflict" },
      { key: "b", text: "Reduce-Reduce Conflict" },
      { key: "c", text: "Both (A) and (B)" },
      { key: "d", text: "Neither (a) nor (b)" }
    ],
    answer: "d",
    solution: `$\\text{FOLLOW}(S) = \\text{FOLLOW}(B) = \\text{FOLLOW}(A) = \\{\\$\\}$. All reduce items ($B\\to b\\cdot$, $A\\to a\\cdot$, etc.) only place reductions under $\\$$, while all shifts occur on terminals $a$ and $b$. Hence there are no conflicts.`
  },
  {
    id: 9087, displayId: "Q87", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "NAT", marks: 2,
    question: `Consider the following augmented grammar:
<pre class="code-block"><code>S' -&gt; S
S  -&gt; aSb
S  -&gt; c</code></pre>
How many states are there in the LR(1) parser table of the above grammar? ________`,
    answer: "10",
    solution: `In CLR(1), items with lookahead $\\$$ and items with lookahead $b$ remain in separate states:<br>$I_0$: $\\{S'\\to\\cdot S,\\$; S\\to\\cdot aSb,\\$; S\\to\\cdot c,\\$\\}$, $I_1(S)$: $\\{S'\\to S\\cdot,\\$\\}$, $I_2(a)$, $I_3(c)$, $I_4(S\\text{ from }I_2)$, $I_5(a\\text{ from }I_2)$, $I_6(c\\text{ from }I_2)$, $I_7(b\\text{ from }I_4)$, $I_8(S\\text{ from }I_5)$, $I_9(b\\text{ from }I_8)$. Total $= 10$ states.`
  },
  {
    id: 9088, displayId: "Q88", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 2,
    question: `Consider the following augmented grammar:
<pre class="code-block"><code>S -&gt; B
B -&gt; BE+ | -E
E -&gt; e | Ee | ε</code></pre>
The following is an incomplete DFA of LR(1) parsing states:
<pre class="code-block"><code>State 0: [S -&gt; ·B, $], (missing B items) --B--&gt; State 3, --(-)---&gt; State 2
State 1: [E -&gt; e·, e/+] --e--&gt; State 3
State 2: [B -&gt; -·E, $/e/+], [E -&gt; ·e, $/e/+], [E -&gt; ·Ee, $/e/+], [E -&gt; ·, $/e/+]
         --E--&gt; State 4, --e--&gt; State 9
State 3: (missing items) --E--&gt; State 5, --e--&gt; State 1
State 4: [B -&gt; -E·, $/e/+], [E -&gt; E·e, $/e/+] --e--&gt; State 6
State 5: [B -&gt; BE·+, (missing)], [E -&gt; E·e, e/+] --e--&gt; State 7, --+--&gt; State 8
State 6: [E -&gt; Ee·, $/e/+]
State 7: [E -&gt; Ee·, e/+]
State 8: [B -&gt; BE+·, (missing)]
State 9: [E -&gt; e·, $/e/+]</code></pre>
What are the missing entries of state 0?`,
    options: [
      { key: "a", text: "$S \\to \\cdot B, \\$ \\quad B \\to \\cdot BE+, \\$ \\quad B \\to \\cdot -E, \\$$" },
      { key: "b", text: "$S \\to \\cdot B, \\$ \\quad B \\to \\cdot BE+, \\$+ \\quad B \\to \\cdot -E, \\$+" },
      { key: "c", text: "$S \\to \\cdot B, \\$ \\quad B \\to \\cdot BE+, \\$e \\quad B \\to \\cdot -E, \\$e$" },
      { key: "d", text: "$S \\to \\cdot B, \\$ \\quad B \\to \\cdot BE+, \\$+e \\quad B \\to \\cdot -E, \\$+e$" }
    ],
    answer: "d",
    solution: `From $S \\to \\cdot B, \\$$ we add $B \\to \\cdot BE+, \\$$ and $B \\to \\cdot -E, \\$$. Then from $B \\to \\cdot BE+$, $\\text{FIRST}(E+) = \\{e, +\\}$ (since $E \\to \\epsilon$), so both $e$ and $+$ are added to the lookahead of $B$. Thus lookahead of $B$ in State 0 is $\\$+e$.`
  },
  {
    id: 9089, displayId: "Q89", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 2,
    question: `For the same augmented grammar and incomplete LR(1) DFA in Q88, what are the missing entries of state 3?`,
    options: [
      { key: "a", text: "$S\\to B\\cdot,\\$ \\quad B\\to B\\cdot E+,\\$ \\quad E\\to\\cdot e,+ \\quad E\\to\\cdot Ee,+ \\quad E\\to\\cdot,+$" },
      { key: "b", text: "$S\\to B\\cdot,\\$ \\quad B\\to B\\cdot E+,\\$+ \\quad E\\to\\cdot e,+ \\quad E\\to\\cdot Ee,+ \\quad E\\to\\cdot,+$" },
      { key: "c", text: "$S\\to B\\cdot,\\$ \\quad B\\to B\\cdot E+,\\$+ \\quad E\\to\\cdot e,\\$+ \\quad E\\to\\cdot Ee,\\$+ \\quad E\\to\\cdot,\\$+" },
      { key: "d", text: "$S\\to B\\cdot,\\$ \\quad B\\to B\\cdot E+,\\$+e \\quad E\\to\\cdot e,+e \\quad E\\to\\cdot Ee,+e \\quad E\\to\\cdot,+e$" }
    ],
    answer: "d",
    solution: `State 3 is $\\text{goto}(\\text{State 0}, B)$, giving $S \\to B\\cdot, \\$$ and $B \\to B\\cdot E+, \\$+e$. Closure on $\\cdot E+$ adds $E \\to \\cdot e, +e$, $E \\to \\cdot Ee, +e$, and $E \\to \\cdot, +e$.`
  },
  {
    id: 9090, displayId: "Q90", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 1,
    question: `For the same augmented grammar and LR(1) DFA in Q88, what are the symbols present in the missing lookahead of the item $B \\to BE\\cdot+$ in state 5?`,
    options: [
      { key: "a", text: "$\\$$" },
      { key: "b", text: "$\\$ / e$" },
      { key: "c", text: "$+ / e$" },
      { key: "d", text: "$\\$ / e / +$" }
    ],
    answer: "d",
    solution: `Advancing the dot over $E$ from $B \\to B\\cdot E+, \\$+e$ in state 3 preserves the lookahead $\\$+e$.`
  },
  {
    id: 9091, displayId: "Q91", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 1,
    question: `For the same augmented grammar and LR(1) DFA in Q88, what are the symbols present in the missing lookahead of the item $B \\to BE+\\cdot$ in state 8?`,
    options: [
      { key: "a", text: "$\\$$" },
      { key: "b", text: "$\\$ / e$" },
      { key: "c", text: "$+ / e$" },
      { key: "d", text: "$\\$ / e / +$" }
    ],
    answer: "d",
    solution: `Advancing the dot over $+$ from $B \\to BE\\cdot+, \\$+e$ in state 5 preserves the lookahead $\\$+e$.`
  },
  {
    id: 9092, displayId: "Q92", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MSQ", marks: 2,
    question: `Consider the following grammar $G$:
<pre class="code-block"><code>S -&gt; aSBc | ac
B -&gt; Bc | ba</code></pre>
Construct the SLR parsing table for $G$ and identify which of the following statement is/are true?`,
    options: [
      { key: "a", text: "There are nine items (states) in the SLR table of the given grammar." },
      { key: "b", text: "There are six reduce entries in the SLR table of the given grammar." },
      { key: "c", text: "There are two GOTO entries in the SLR table of the given grammar." },
      { key: "d", text: "There exists shift-reduce conflict in SLR parsing table." }
    ],
    answer: ["a", "b"],
    solution: `The SLR(1) automaton has 9 states ($I_0$–$I_8$), no conflicts, 6 reduce entries ($r2$ on $b,\\$$; $r1$ on $b,\\$$; $r3$ on $c$; $r4$ on $c$), and 3 GOTO entries (not 2). Thus (a) and (b) are true.`
  },
  {
    id: 9093, displayId: "Q93", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 2,
    question: `For the same grammar $G$ in Q92 ($S \\to aSBc \\mid ac$, $B \\to Bc \\mid ba$), construct the CLR parsing table and identify which of the following statements is/are true?<br>
1. There are total 17 CLR items (states) in the table.<br>
2. There is a Reduce-Reduce conflict in the CLR table of the given grammar.<br>
3. The production $B \\to ba$ is extended two times with different look-ahead.`,
    options: [
      { key: "a", text: "1 only" },
      { key: "b", text: "1 & 2 only" },
      { key: "c", text: "3 only" },
      { key: "d", text: "None" }
    ],
    answer: "d",
    solution: `The CLR(1) table has 14 states (so 1 is false). There is no Reduce-Reduce conflict (2 is false), and $B \\to ba$ appears only with lookahead $c$ (3 is false). Thus the answer is <b>None</b>.`
  },
  {
    id: 9094, displayId: "Q94", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 2,
    question: `Consider the following grammar:
<pre class="code-block"><code>X -&gt; YaYb | ZbZa
Y -&gt; ε
Z -&gt; ε</code></pre>
The above grammar is:`,
    options: [
      { key: "a", text: "LL(1) and LR(0) but not SLR and CLR" },
      { key: "b", text: "LL(1) but not LR(0), SLR and CLR" },
      { key: "c", text: "LL(1) and CLR but not LR(0) and SLR" },
      { key: "d", text: "not LL(1), LR(0), SLR and CLR" }
    ],
    answer: "c",
    solution: `$\\text{FIRST}(X)=\\{a,b\\}$, $\\text{FOLLOW}(Y)=\\{a,b\\}$, $\\text{FOLLOW}(Z)=\\{a,b\\}$. Since the two alternatives of $X$ start with disjoint terminals $a$ and $b$, it is LL(1) and therefore CLR(1). In LR(0)/SLR(1), state $I_0$ has a reduce-reduce conflict between $Y\\to\\epsilon\\cdot$ and $Z\\to\\epsilon\\cdot$ on both $a$ and $b$.`
  },
  {
    id: 9095, displayId: "Q95", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 2,
    question: `Which of the following set of production rules form item $I_0$ while running the CLR parsing algorithm for the given grammar?
<pre class="code-block"><code>1. S -&gt; aS
2. S -&gt; aA
3. S -&gt; Ba
4. A -&gt; a
5. B -&gt; AbC
6. C -&gt; bb
7. S -&gt; bS</code></pre>`,
    options: [
      { key: "a", text: "$S'\\to\\cdot S,\\$; S\\to\\cdot aS,\\$; S\\to\\cdot bS,\\$; S\\to\\cdot Ba,\\$; B\\to\\cdot AbC,a; A\\to\\cdot a,a; C\\to\\cdot bb,b$" },
      { key: "b", text: "$S'\\to\\cdot S,\\$; S\\to\\cdot aS,\\$; S\\to\\cdot bS,\\$; S\\to\\cdot Ba,\\$; B\\to\\cdot AbC,a; A\\to\\cdot a,b; C\\to\\cdot bb,\\$$" },
      { key: "c", text: "$S'\\to\\cdot S,\\$; S\\to\\cdot aS,\\$; S\\to\\cdot bS,\\$; S\\to\\cdot Ba,\\$; S\\to\\cdot aA,\\$; B\\to\\cdot AbC,a; A\\to\\cdot a,b$" },
      { key: "d", text: "$S'\\to\\cdot S,\\$; S\\to\\cdot aS,\\$; S\\to\\cdot bS,\\$; S\\to\\cdot Ba,\\$; B\\to\\cdot AbC,b; A\\to\\cdot a,a$" }
    ],
    answer: "c",
    solution: `Closure of $[S' \\to \\cdot S, \\$]$ adds all $S$-productions with lookahead $\\$$ ($aS, bS, Ba, aA$), then $B \\to \\cdot AbC$ with lookahead $a$ (from $S\\to Ba$), then $A \\to \\cdot a$ with lookahead $b$ (from $B\\to AbC$).`
  },
  {
    id: 9096, displayId: "Q96", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "NAT", marks: 2,
    question: `What is the maximum number of conflicting entries, which can be found in a single cell, in the SLR parsing table of the following grammar? ________
<pre class="code-block"><code>S -&gt; SAB | AB | SBC
A -&gt; AB | a
B -&gt; BAB | b
C -&gt; b | c</code></pre>`,
    answer: "6",
    solution: `According to the PDF SLR(1) table construction (14 states $I_0$–$I_{13}$), there are <b>6</b> conflicting cells total in the SLR(1) parsing table (in states $I_7, I_8, I_{13}$).`
  },
  {
    id: 9097, displayId: "Q97", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 1,
    question: `Consider the following states in an LR(1) parser for a grammar $G$:
<pre class="code-block"><code>State 1:          State 2:          State 3:          State 4:
[A -&gt; ab·, c]     [A -&gt; ab·, c]     [A -&gt; ab·, c]     [A -&gt; ab·, b]
[A -&gt; b·, a]      [A -&gt; b·, b]      [A -&gt; ·b, c]      [A -&gt; b·, c]
[A -&gt; ·ba, b]     [A -&gt; b·a, c]     [A -&gt; b·a, c]     [A -&gt; b·a, c]</code></pre>
Which of the following statement is true?`,
    options: [
      { key: "a", text: "The grammar G is LALR(1) grammar." },
      { key: "b", text: "The grammar G is Not a LALR(1) because no two states can be merged." },
      { key: "c", text: "Not a LALR(1) because during merging there exists reduce-reduce conflict." },
      { key: "d", text: "Not a LALR(1) because corresponding LR(1) parser contains shift reduce conflict." }
    ],
    answer: "c",
    solution: `States 2 and 4 share the same LR(0) core. Merging them yields $[A\\to ab\\cdot, b/c]$ and $[A\\to b\\cdot, b/c]$, creating a reduce-reduce conflict on both $b$ and $c$.`
  },
  {
    id: 9098, displayId: "Q98", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 1,
    question: `Consider the following sets of LR(1) items in the states of an LR(1) parser:
<pre class="code-block"><code>State 0:        State 1:        State 2:        State 3:
[A -&gt; ·a, b]    [A -&gt; ·a, a]    [A -&gt; ·a, c]    [A -&gt; ·a, b]
[A -&gt; a·, c]    [A -&gt; ·a, b]    [A -&gt; a·, b]    [B -&gt; ·a, b]
[B -&gt; a·, b]    [B -&gt; a·, b]    [B -&gt; a·, a]</code></pre>
Which of the following states would be merged in an LALR(1) parser?`,
    options: [
      { key: "a", text: "State 0 and 2" },
      { key: "b", text: "State 0 and 1" },
      { key: "c", text: "State 1 and 2" },
      { key: "d", text: "None of the above states can be merged" }
    ],
    answer: "a",
    solution: `States 0 and 2 have the exact same LR(0) core: $\\{A\\to\\cdot a, A\\to a\\cdot, B\\to a\\cdot\\}$. Therefore, they are merged in LALR(1).`
  },
  {
    id: 9099, displayId: "Q99", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 2,
    question: `Consider the grammar:
<pre class="code-block"><code>S -&gt; AaAb
S -&gt; BbBa
A -&gt; ε
B -&gt; ε</code></pre>
Which of the following is TRUE?`,
    options: [
      { key: "a", text: "The grammar is SLR(1)" },
      { key: "b", text: "The grammar is not LALR(1)" },
      { key: "c", text: "The grammar is not LR(1)" },
      { key: "d", text: "The grammar generates at least 5 strings." }
    ],
    answer: "c",
    solution: `The PDF answer header marks <b>C</b>. (Note: the grammar actually has a reduce-reduce conflict in SLR(1) since $\\text{FOLLOW}(A)=\\text{FOLLOW}(B)=\\{a,b\\}$, and only generates 2 strings $\\{ab, ba\\}$; the PDF's own CLR(1) trace shows it has no conflicts in LR(1)/LALR(1).)`
  },
  {
    id: 9100, displayId: "Q100", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 2,
    question: `Consider the grammar:
<pre class="code-block"><code>S -&gt; AS | b
A -&gt; SA | a</code></pre>
Which of the following is TRUE?`,
    options: [
      { key: "a", text: "The grammar is SLR(1)" },
      { key: "b", text: "The grammar is LALR(1)" },
      { key: "c", text: "The grammar is LR(1)" },
      { key: "d", text: "The grammar is ambiguous" }
    ],
    answer: "a",
    solution: `$\\text{FOLLOW}(A) = \\{b\\}$ and $\\text{FOLLOW}(S) = \\{\\$, a\\}$. The PDF's SLR(1) automaton shows no conflicts, so the PDF key marks <b>A</b>.`
  },
  {
    id: 9101, displayId: "Q101", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MSQ", marks: 1,
    question: `Which of the following statements is/are true?`,
    options: [
      { key: "a", text: "An unambiguous grammar has same leftmost and rightmost derivation." },
      { key: "b", text: "An LL(1) parser is a top-down parser." },
      { key: "c", text: "LALR is more powerful than SLR." },
      { key: "d", text: "An ambiguous grammar can never be LR(k) for any k." }
    ],
    answer: ["b", "c", "d"],
    solution: `(a) False: an unambiguous grammar has a unique parse tree, though the leftmost and rightmost derivation step orders may differ.<br>(b), (c), and (d) are all true.`
  },
  {
    id: 9102, displayId: "Q102", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 1,
    question: `Which one of the following statements is <b>false</b> for the SLR(1) and LALR(1) parsing tables for a context-free grammar?`,
    options: [
      { key: "a", text: "The reduce entries in both the tables may be different." },
      { key: "b", text: "The error entries in both the tables may be different." },
      { key: "c", text: "The goto part of both tables may be different." },
      { key: "d", text: "The shift entries in both the tables may be identical." }
    ],
    answer: "c",
    solution: `Both SLR(1) and LALR(1) have the same LR(0) state cores, so their GOTO tables (and shift entries) are identical.`
  },
  {
    id: 9103, displayId: "Q103", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "NAT", marks: 1,
    question: `We have a grammar with no epsilon and unit productions (i.e. of type $A \\to \\epsilon$ and $A \\to B$) to parse a string with 50 tokens. What is the maximum number of reduce moves that can be taken by a bottom-up parser for this grammar? ________`,
    answer: "49",
    solution: `Without $\\epsilon$- or unit productions, the maximum number of reduce moves for a string of $n$ tokens is $n - 1 = 50 - 1 = 49$.`
  },
  {
    id: 9104, displayId: "Q104", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "NAT", marks: 2,
    question: `Consider the following CFG:
<pre class="code-block"><code>S -&gt; aAbB | bAaB
A -&gt; aA | λ
B -&gt; bbB | b | λ</code></pre>
How many of the following is/are <b>not</b> a left sentential form for this language? ________<br>
1. <code>aaaAbbB</code> &nbsp; 2. <code>baaAaB</code> &nbsp; 3. <code>aaaabbB</code> &nbsp; 4. <code>bAabbbB</code> &nbsp; 5. <code>babbbb</code> &nbsp; 6. <code>bbbbbbba</code>`,
    answer: "4",
    solution: `Only (2) <code>baaAaB</code> and (5) <code>babbbb</code> are valid left sentential forms. The other 4 (1, 3, 4, 6) are not left sentential forms (1, 3, 4 expand $B$ before $A$ is eliminated; 6 is not in the language).`
  },
  {
    id: 9105, displayId: "Q105", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MSQ", marks: 1,
    question: `Which of the following statement is/are true?`,
    options: [
      { key: "a", text: "If G is unambiguous then every right-sentential form has a unique handle." },
      { key: "b", text: "Any prefix of a right sentential form which appears on the stack of a bottom-up parser is a viable prefix." },
      { key: "c", text: "Not all prefixes of a right sentential form are viable prefixes." },
      { key: "d", text: "Every handle is a viable prefix." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `All four statements are marked true in the PDF key.`
  },
  {
    id: 9106, displayId: "Q106", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "NAT", marks: 2,
    question: `Consider the following grammar $G$:
<pre class="code-block"><code>S -&gt; aSbAc | a | b
A -&gt; cAb | aA | λ</code></pre>
If string <code>"abbcaabc"</code> is generated by $G$ and a bottom-up parser is used to parse this string, then how many different handles will be there? ________`,
    answer: "5",
    solution: `The distinct handles reduced while parsing <code>abbcaabc</code> are: $b$, $\\lambda$, $aA$, $cAb$, and $aSbAc$ → <b>5</b> different handles.`
  },
  {
    id: 9107, displayId: "Q107", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "NAT", marks: 2,
    question: `Consider the following grammar $G$:
<pre class="code-block"><code>S -&gt; aSbAc | a | b
A -&gt; cAb | aA | λ</code></pre>
If string <code>"abbcaabc"</code> is generated by $G$ and a bottom-up parser is used to parse this string, then how many of the following is/are viable prefixes? ________<br>
1. <code>aSbA</code> &nbsp; 2. <code>aSbaA</code> &nbsp; 3. <code>aSbc</code> &nbsp; 4. <code>aSbcA</code> &nbsp; 5. <code>abb</code>`,
    answer: "4",
    solution: `According to the PDF key, the viable prefixes among the list are 1, 2, 3, and 4 (<code>aSbA</code>, <code>aSbaA</code>, <code>aSbc</code>, <code>aSbcA</code>) → <b>4</b>.`
  },
  {
    id: 9108, displayId: "Q108", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MSQ", marks: 2,
    question: `Consider the following grammar:
<pre class="code-block"><code>S -&gt; 0S1 | 01</code></pre>
Which of the following string is/are viable prefixes of the grammar?`,
    options: [
      { key: "a", text: "01" },
      { key: "b", text: "001" },
      { key: "c", text: "00011" },
      { key: "d", text: "00S1" }
    ],
    answer: ["a", "b", "d"],
    solution: `01, 001, and 00S1 can all appear on the shift-reduce stack (e.g., while parsing <code>000111</code>). 00011 cannot appear without reducing the innermost <code>01</code> first.`
  },
  {
    id: 9109, displayId: "Q109", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MSQ", marks: 1,
    question: `Which of the following features cannot be captured by CFG?`,
    options: [
      { key: "a", text: "Syntax of if-then-else statement" },
      { key: "b", text: "Syntax of recursive procedures" },
      { key: "c", text: "Whether a variable is declared before its use" },
      { key: "d", text: "Matching nested parenthesis" }
    ],
    answer: ["c"],
    solution: `Checking whether a variable is declared before its use is context-sensitive and cannot be captured by a context-free grammar.`
  },
  {
    id: 9110, displayId: "Q110", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 1,
    question: `Which of the following describes a handle (as applicable to LR-parsing) appropriately?`,
    options: [
      { key: "a", text: "It is the position in a sentential form where the next shift or reduce operation will occur." },
      { key: "b", text: "It is a non-terminal whose production will be used for reduction in the next step." },
      { key: "c", text: "It is a production that may be used for reduction in a future step along with a position in the sentential form where the next shift or reduce operation will occur." },
      { key: "d", text: "It is the production p that will be used for reduction in the next step along with a position in the sentential form where the right hand side of the production may be found." }
    ],
    answer: "d",
    solution: `By definition, a handle is a substring matching the RHS of a production $p$, together with its position in the right-sentential form, whose reduction reverses one step of the rightmost derivation.`
  },
  {
    id: 9111, displayId: "Q111", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 1,
    question: `Consider the following grammar and action/goto tables:
<pre class="code-block"><code>S' -&gt; S
0: S -&gt; ABb    1: A -&gt; ε    2: A -&gt; aA    3: B -&gt; b    4: B -&gt; cB

State | a  | b  | c  | $      || A | B | S
------+----+----+----+--------++---+---+---
  0   | s1 | r1 | r1 |        || 3 |   | 9
  1   | s1 | r1 | r1 |        || 2 |   |
  2   |    |    | r2 |        ||   |   |
  3   |    | s7 | s8 |        ||   | 4 |
  4   |    | s5 |    |        ||   |   |
  5   |    |    |    | r0     ||   |   |
  6   |    | r4 |    |        ||   |   |
  7   |    | r3 |    |        ||   |   |
  8   |    | s7 | s8 |        ||   | 6 |
  9   |    |    |    | accept ||   |   |</code></pre>
What next step is taken by the parser if the stack contains <code>0, a, 1, A, 2</code> and the input string is <code>ccbb$</code>?`,
    options: [
      { key: "a", text: "s8" },
      { key: "b", text: "r2" },
      { key: "c", text: "s7" },
      { key: "d", text: "not a valid state" }
    ],
    answer: "b",
    solution: `Top of stack is state <code>2</code> and lookahead symbol is <code>c</code>. Looking up $\\text{ACTION}[2, c] = r2$.`
  },
  {
    id: 9112, displayId: "Q112", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 1,
    question: `Using the same LR action/goto table from Q111, what next step is taken by the parser if the stack contains <code>0, A, 3, B, 4, b, 5</code> and the input string is <code>$</code>?`,
    options: [
      { key: "a", text: "s8" },
      { key: "b", text: "r2" },
      { key: "c", text: "r0" },
      { key: "d", text: "not a valid state" }
    ],
    answer: "c",
    solution: `Top of stack is state <code>5</code> and lookahead symbol is <code>$</code>. Looking up $\\text{ACTION}[5, \\$] = r0$.`
  },
  {
    id: 9113, displayId: "Q113", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 1,
    question: `Consider the following grammar:
<pre class="code-block"><code>expr   -&gt; expr + term | expr - term | term
term   -&gt; term * factor | term / factor | factor
factor -&gt; digit | ( expr )
digit  -&gt; 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9</code></pre>
Which operator has the highest precedence?`,
    options: [
      { key: "a", text: "+" },
      { key: "b", text: "-" },
      { key: "c", text: "*" },
      { key: "d", text: "()" }
    ],
    answer: "d",
    solution: `Parentheses <code>()</code> appear deepest in the grammar hierarchy (at <code>factor</code>), so they have the highest precedence.`
  },
  {
    id: 9114, displayId: "Q114", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 1,
    question: `For the expression grammar in Q113, the operator <code>+</code> is ________ associative.`,
    options: [
      { key: "a", text: "Left" },
      { key: "b", text: "Right" },
      { key: "c", text: "not associative" },
      { key: "d", text: "can't say" }
    ],
    answer: "a",
    solution: `The production <code>expr -> expr + term</code> is left-recursive, making <code>+</code> left-associative.`
  },
  {
    id: 9115, displayId: "Q115", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 1,
    question: `For the expression grammar in Q113, the operator <code>-</code> is ________ associative.`,
    options: [
      { key: "a", text: "Left" },
      { key: "b", text: "Right" },
      { key: "c", text: "not associative" },
      { key: "d", text: "can't say" }
    ],
    answer: "a",
    solution: `The production <code>expr -> expr - term</code> is left-recursive, making <code>-</code> left-associative.`
  },
  {
    id: 9116, displayId: "Q116", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 1,
    question: `For the expression grammar in Q113, the operator <code>*</code> is ________ associative.`,
    options: [
      { key: "a", text: "Left" },
      { key: "b", text: "Right" },
      { key: "c", text: "not associative" },
      { key: "d", text: "can't say" }
    ],
    answer: "a",
    solution: `The production <code>term -> term * factor</code> is left-recursive, making <code>*</code> left-associative.`
  },
  {
    id: 9117, displayId: "Q117", subject: "Compiler Design", topic: "LR Parsing (SLR, CLR, LALR)", type: "MCQ", marks: 1,
    question: `For the expression grammar in Q113, the operator <code>/</code> is ________ associative.`,
    options: [
      { key: "a", text: "Left" },
      { key: "b", text: "Right" },
      { key: "c", text: "not associative" },
      { key: "d", text: "can't say" }
    ],
    answer: "a",
    solution: `The production <code>term -> term / factor</code> is left-recursive, making <code>/</code> left-associative.`
  },
  {
    id: 9118, displayId: "Q118", subject: "Compiler Design", topic: "Syntax-Directed Translation (SDD/SDT)", type: "MCQ", marks: 1,
    question: `What output will be printed by the following SDD when the input is <code>"ababb"</code>?
<pre class="code-block"><code>S -&gt; aS {print "x"}
S -&gt; bS {print "y"}
S -&gt; a  {print "w"}
S -&gt; b  {print "z"}</code></pre>`,
    options: [
      { key: "a", text: "xxyyz" },
      { key: "b", text: "zyxxy" },
      { key: "c", text: "zyyxx" },
      { key: "d", text: "zyxyx" }
    ],
    answer: "d",
    solution: `Bottom-up evaluation reduces the rightmost <code>b</code> first (prints <code>z</code>), then <code>bS</code> (<code>y</code>), <code>aS</code> (<code>x</code>), <code>bS</code> (<code>y</code>), and <code>aS</code> (<code>x</code>). Output: <b>zyxyx</b>.`
  },
  {
    id: 9119, displayId: "Q119", subject: "Compiler Design", topic: "Syntax-Directed Translation (SDD/SDT)", type: "MCQ", marks: 1,
    question: `What does the following translation scheme compute?
<pre class="code-block"><code>E -&gt; T R
R -&gt; + T { print("+") } R1
R -&gt; ε
T -&gt; id { print(id.name) }</code></pre>`,
    options: [
      { key: "a", text: "A simple translation scheme that converts infix expressions to corresponding postfix expressions." },
      { key: "b", text: "A simple translation scheme that converts infix expressions to corresponding prefix expressions." },
      { key: "c", text: "A simple translation scheme that converts postfix expressions to corresponding prefix expressions." },
      { key: "d", text: "A simple translation scheme that converts postfix expressions to corresponding infix expressions." }
    ],
    answer: "a",
    solution: `For input <code>2+3+5</code>, it prints <code>2</code>, <code>3</code>, <code>+</code>, <code>5</code>, <code>+</code> → <code>23+5+</code>, which is postfix notation.`
  },
  {
    id: 9120, displayId: "Q120", subject: "Compiler Design", topic: "Syntax-Directed Translation (SDD/SDT)", type: "MCQ", marks: 2,
    question: `Consider the grammar with the following translation rules and $E$ as the start symbol:
<pre class="code-block"><code>E -&gt; E1 # T   {E.value = E1.value * T.value}
E -&gt; T        {E.value = T.value}
T -&gt; T1 &amp; F   {T.value = T1.value + F.value}
T -&gt; F        {T.value = F.value}
F -&gt; num      {F.value = num.value}</code></pre>
What is the <code>E.value</code> for the root of the parse tree for the expression: <code>3 # 4 &amp; 5 # 6 &amp; 3</code>?`,
    options: [
      { key: "a", text: "216" },
      { key: "b", text: "231" },
      { key: "c", text: "243" },
      { key: "d", text: "102" }
    ],
    answer: "c",
    solution: `<code>&amp;</code> (addition) has higher precedence than <code>#</code> (multiplication): $3 \\times (4+5) \\times (6+3) = 3 \\times 9 \\times 9 = 243$.`
  },
  {
    id: 9121, displayId: "Q121", subject: "Compiler Design", topic: "Syntax-Directed Translation (SDD/SDT)", type: "MCQ", marks: 1,
    question: `Given the Syntax-Directed Definition below with the synthesized attribute <code>val</code>, compute the value of the expression <code>(3+4) * (5+6)</code>:
<pre class="code-block"><code>L -&gt; E        L.val = E.val
E -&gt; T        E.val = T.val
E -&gt; E1 + T   E.val = E1.val + T.val
T -&gt; F        T.val = F.val
T -&gt; T1 * F   T.val = T1.val * F.val
F -&gt; ( E )    F.val = E.val
F -&gt; digit    F.val = digit.lexval</code></pre>`,
    options: [
      { key: "a", text: "29" },
      { key: "b", text: "77" },
      { key: "c", text: "88" },
      { key: "d", text: "18" }
    ],
    answer: "b",
    solution: `$(3+4) \\times (5+6) = 7 \\times 11 = 77$.`
  },
  {
    id: 9122, displayId: "Q122", subject: "Compiler Design", topic: "Syntax-Directed Translation (SDD/SDT)", type: "MCQ", marks: 1,
    question: `Consider the following SDT:
<pre class="code-block"><code>E -&gt; E1 + T   {E.val = E1.val + T.val}
E -&gt; T        {E.val = T.val}
T -&gt; id       {T.val = id}</code></pre>
The above SDD is:`,
    options: [
      { key: "a", text: "S-attributed" },
      { key: "b", text: "L-attributed" },
      { key: "c", text: "Both a and b" },
      { key: "d", text: "Inherited attributed" }
    ],
    answer: "c",
    solution: `Every attribute depends only on the node's children, so it is S-attributed. Since every S-attributed SDD is also L-attributed, both (a) and (b) hold.`
  },
  {
    id: 9123, displayId: "Q123", subject: "Compiler Design", topic: "Syntax-Directed Translation (SDD/SDT)", type: "MCQ", marks: 1,
    question: `Consider the following SDT:
<pre class="code-block"><code>B -&gt; 0    {val(B) = 0}
B -&gt; 1    {val(B) = 1}
L -&gt; B    {val(L) = val(B); len(L) = 1}
L -&gt; L1 B {val(L) = 2*val(L1) + val(B); len(L) = len(L1) + 1}
N -&gt; L    {val(N) = val(L); len(N) = len(L)}</code></pre>
The above SDD is:`,
    options: [
      { key: "a", text: "S-attributed" },
      { key: "b", text: "L-attributed" },
      { key: "c", text: "Both a and b" },
      { key: "d", text: "Inherited attributed" }
    ],
    answer: "c",
    solution: `All attributes are synthesized (depend only on children), so the SDD is both S-attributed and L-attributed.`
  },
  {
    id: 9124, displayId: "Q124", subject: "Compiler Design", topic: "Syntax-Directed Translation (SDD/SDT)", type: "MSQ", marks: 1,
    question: `Which of the following is/are true of attribute grammars?`,
    options: [
      { key: "a", text: "Every S-attributed grammar is also L-attributed." },
      { key: "b", text: "A symbol in an attribute grammar can have synthesized attributes or inherited attributes, but not both." },
      { key: "c", text: "L-attributed grammars can naturally be evaluated during a bottom-up (LR) parse." },
      { key: "d", text: "Every attributed grammar also has a natural expression as a context-free grammar with action routines." }
    ],
    answer: ["a"],
    solution: `(a) True. (b) False: a symbol may have both synthesized and inherited attributes. (c) False: L-attributed grammars are naturally evaluated top-down. (d) False.`
  },
  {
    id: 9125, displayId: "Q125", subject: "Compiler Design", topic: "Syntax-Directed Translation (SDD/SDT)", type: "MCQ", marks: 1,
    question: `Consider the following Syntax-Directed Definition:
<pre class="code-block"><code>A -&gt; BC    {A.i = B.i; C.i = B.s}
C -&gt; BAC   {C.s = A.s}</code></pre>
The above definition is:`,
    options: [
      { key: "a", text: "S-attributed" },
      { key: "b", text: "L-attributed" },
      { key: "c", text: "Inherited-attributed" },
      { key: "d", text: "Both a & b" }
    ],
    answer: "b",
    solution: `Attributes depend only on the parent, left sibling ($B.s$ for $C.i$), and children — satisfying L-attributed rules.`
  },
  {
    id: 9126, displayId: "Q126", subject: "Compiler Design", topic: "Syntax-Directed Translation (SDD/SDT)", type: "MCQ", marks: 1,
    question: `Consider the following Syntax-Directed Definition:
<pre class="code-block"><code>E -&gt; (* E1 E2)  {E.z = E1.z - E2.z}
E -&gt; (+ E1 E2)  {E.z = E1.z ^ E2.z}
E -&gt; (- E1)     {E.z = E1.z}
E -&gt; num        {E.z = num.z}</code></pre>
The above definition is:`,
    options: [
      { key: "a", text: "S-attributed" },
      { key: "b", text: "L-attributed" },
      { key: "c", text: "Inherited-attributed" },
      { key: "d", text: "Both a & b" }
    ],
    answer: "d",
    solution: `Every attribute value depends only on its children, so it is S-attributed and hence also L-attributed.`
  },
  {
    id: 9127, displayId: "Q127", subject: "Compiler Design", topic: "Syntax-Directed Translation (SDD/SDT)", type: "NAT", marks: 2,
    question: `Consider the following attributed grammar:
<pre class="code-block"><code>E -&gt; E1 % T   {E0.v = 2 + E1.v + T.v}
E -&gt; E1 # T   {E0.v = 3 * E1.v - T.v}
E -&gt; T        {E.v = 5 + T.v}
T -&gt; a        {T.v = 3}
T -&gt; b        {T.v = 2}
T -&gt; c        {T.v = 1}</code></pre>
What is the value for <code>E.v</code> at the root of the parse tree for the expression <code>"a # c"</code>? ________`,
    answer: "23",
    solution: `$T(a).v = 3 \\implies E_1.v = 5 + 3 = 8$. $T(c).v = 1$. At root: $E_0.v = 3 \\times 8 - 1 = 23$.`
  },
  {
    id: 9128, displayId: "Q128", subject: "Compiler Design", topic: "Syntax-Directed Translation (SDD/SDT)", type: "MCQ", marks: 1,
    question: `Consider the following Syntax-Directed Definition:
<pre class="code-block"><code>S -&gt; #AB   {A.val = S.val * B.val}
A -&gt; @B    {B.val = -A.val}
B -&gt; id    {id.val = B.val}</code></pre>
The above definition is:`,
    options: [
      { key: "a", text: "S-attributed" },
      { key: "b", text: "L-attributed" },
      { key: "c", text: "Inherited-attributed" },
      { key: "d", text: "Both a & c" }
    ],
    answer: "c",
    solution: `In $S \\to \\#AB$, $A.\\text{val}$ depends on its right sibling $B.\\text{val}$, so it is not L-attributed and not S-attributed — it is inherited-attributed.`
  },
  {
    id: 9129, displayId: "Q129", subject: "Compiler Design", topic: "Syntax-Directed Translation (SDD/SDT)", type: "NAT", marks: 2,
    question: `Consider the following grammar and associated semantic actions:
<pre class="code-block"><code>S -&gt; ABCD  { x = 11 * x + 1; }
D -&gt; d     { x = 7 * x + 1; }
C -&gt; cc    { x = 5 * x + 1; }
B -&gt; Bb    { x = 3 * x + 1; }
B -&gt; b     { x = x + 1; }
A -&gt; gBa   { x = 2 * x + 1; }</code></pre>
The variable <code>x</code> is global—i.e., all semantic actions update the same <code>x</code>. Assume <code>x</code> is initialized to 0 before parsing. What is the final value of <code>x</code> in a bottom-up parse of the input string <code>"gbbabbccd"</code>? ________`,
    answer: "12024",
    solution: `Reduction order (left-to-right, bottom-up):<br>1. $B\\to b$: $x = 0+1 = 1$<br>2. $B\\to Bb$: $x = 3(1)+1 = 4$<br>3. $A\\to gBa$: $x = 2(4)+1 = 9$<br>4. $B\\to b$: $x = 9+1 = 10$<br>5. $B\\to Bb$: $x = 3(10)+1 = 31$<br>6. $C\\to cc$: $x = 5(31)+1 = 156$<br>7. $D\\to d$: $x = 7(156)+1 = 1093$<br>8. $S\\to ABCD$: $x = 11(1093)+1 = \\mathbf{12024}$.`
  }
];
