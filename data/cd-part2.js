window.CD_PART2 = [
  {
    id: 9048, displayId: "Q48", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MCQ", marks: 1,
    question: `Consider the following grammar over the alphabet $\\{c, d, e\\}$:
<pre class="code-block"><code>S -&gt; ABA
A -&gt; Bc | dA | ε
B -&gt; eA | Af</code></pre>
Which of the following set represents $\\text{FIRST}(A)$?`,
    options: [
      { key: "a", text: "$\\{e, d, \\epsilon\\}$" },
      { key: "b", text: "$\\{c, d\\}$" },
      { key: "c", text: "$\\{d, \\epsilon\\}$" },
      { key: "d", text: "$\\{e, d, f, \\epsilon\\}$" }
    ],
    answer: "d",
    solution: `$\\text{FIRST}(A)$ contains $d$ and $\\epsilon$ from $A \\to dA \\mid \\epsilon$, plus $\\text{FIRST}(B)$ from $A \\to Bc$. Since $B \\to eA \\mid Af$ and $A \\Rightarrow^* \\epsilon$, $\\text{FIRST}(B) = \\{e, f\\}$. Thus $\\text{FIRST}(A) = \\{e, d, f, \\epsilon\\}$.`
  },
  {
    id: 9049, displayId: "Q49", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MCQ", marks: 1,
    question: `Consider the following grammar over the alphabet $\\{c, d, e\\}$:
<pre class="code-block"><code>S -&gt; ABA
A -&gt; Bc | dA | ε
B -&gt; eA | Af</code></pre>
Which of the following set represents $\\text{FOLLOW}(A)$?`,
    options: [
      { key: "a", text: "$\\{c, d, \\$, f\\}$" },
      { key: "b", text: "$\\{c, d\\}$" },
      { key: "c", text: "$\\{e, c, d\\}$" },
      { key: "d", text: "$\\{e, \\$, c, d, f\\}$" }
    ],
    answer: "d",
    solution: `From $S \\to ABA$, $\\text{FOLLOW}(A)$ gets $\\text{FIRST}(B) = \\{e, f\\}$ and $\\text{FOLLOW}(S) = \\{\\$\\}$. From $B \\to eA$, $\\text{FOLLOW}(A)$ gets $\\text{FOLLOW}(B)$, which includes $c$ (from $A \\to Bc$), $d, e, f, \\$$ (from $S \\to ABA$). From $B \\to Af$, it gets $f$. Combining gives $\\text{FOLLOW}(A) = \\{e, \\$, c, d, f\\}$.`
  },
  {
    id: 9050, displayId: "Q50", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MCQ", marks: 1,
    question: `Let $G$ be the following grammar:
<pre class="code-block"><code>E -&gt; EAE | (E) | -E | id
A -&gt; + | - | * | /</code></pre>
The $\\text{FIRST}$ of $E$ contains:`,
    options: [
      { key: "a", text: "$\\{\\$, (, -, \\text{id}\\}$" },
      { key: "b", text: "$\\{(, -, \\text{id}\\}$" },
      { key: "c", text: "$\\{(, -\\}$" },
      { key: "d", text: "$\\{(, -, \\text{id}, \\epsilon\\}$" }
    ],
    answer: "b",
    solution: `From $E \\to (E) \\mid -E \\mid \\text{id}$, the leading terminals are $(, -, \\text{id}$. Thus $\\text{FIRST}(E) = \\{(, -, \\text{id}\\}$.`
  },
  {
    id: 9051, displayId: "Q51", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MCQ", marks: 1,
    question: `Let $G$ be the following grammar:
<pre class="code-block"><code>E -&gt; EAE | (E) | -E | id
A -&gt; + | - | * | /</code></pre>
The $\\text{FOLLOW}$ of $E$ contains:`,
    options: [
      { key: "a", text: "$\\{\\$, +, *, /, (, ), -, \\text{id}\\}$" },
      { key: "b", text: "$\\{\\$, +, -, *, /, )\\}$" },
      { key: "c", text: "$\\{\\$, +, -, *, /, ), \\text{id}\\}$" },
      { key: "d", text: "$\\{+, *, /, (, -, \\text{id}\\}$" }
    ],
    answer: "b",
    solution: `Since $E$ is the start symbol, $\\$ \\in \\text{FOLLOW}(E)$. From $E \\to EAE$, $\\text{FIRST}(A) = \\{+, -, *, /\\} \\subseteq \\text{FOLLOW}(E)$. From $E \\to (E)$, $) \\in \\text{FOLLOW}(E)$. Thus $\\text{FOLLOW}(E) = \\{\\$, +, -, *, /, )\\}$.`
  },
  {
    id: 9052, displayId: "Q52", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MSQ", marks: 2,
    question: `Consider the following grammar:
<pre class="code-block"><code>S -&gt; AB | BAB
A -&gt; SA | ba
B -&gt; a | ε</code></pre>
Which of the following statement is/are true?`,
    options: [
      { key: "a", text: "$\\text{FIRST}(S) = \\text{FIRST}(A)$" },
      { key: "b", text: "$\\text{FIRST}(B) \\subseteq \\text{FOLLOW}(S)$" },
      { key: "c", text: "$\\text{FOLLOW}(S) = \\text{FOLLOW}(A) = \\text{FOLLOW}(B)$" },
      { key: "d", text: "$\\text{FIRST}(B) \\cap \\text{FOLLOW}(B) = \\emptyset$" }
    ],
    answer: ["a", "b", "c"],
    solution: `$\\text{FIRST}(S) = \\{a, b\\}$, $\\text{FIRST}(A) = \\{a, b\\}$, $\\text{FIRST}(B) = \\{a, \\epsilon\\}$.<br>$\\text{FOLLOW}(S) = \\text{FOLLOW}(A) = \\text{FOLLOW}(B) = \\{\\$, a, b\\}$.<br>Hence (a), (b), and (c) are true; (d) is false since $\\text{FIRST}(B) \\cap \\text{FOLLOW}(B) = \\{a\\} \\neq \\emptyset$.`
  },
  {
    id: 9053, displayId: "Q53", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MSQ", marks: 2,
    question: `Consider the following grammar:
<pre class="code-block"><code>S -&gt; ACB | CbB | Ba
A -&gt; da | BC
B -&gt; g | ε
C -&gt; h | ε</code></pre>
Which of the following statement is/are true?`,
    options: [
      { key: "a", text: "$\\text{FIRST}(S) = \\{d, g, \\epsilon, h, a, b\\}$ and $\\text{FOLLOW}(S) = \\{b, \\$, h, g\\}$" },
      { key: "b", text: "$\\text{FIRST}(A) = \\{d, g, h, \\epsilon\\}$ and $\\text{FOLLOW}(A) = \\{g, h, \\$\\}$" },
      { key: "c", text: "$\\text{FIRST}(B) = \\{g, \\epsilon\\}$ and $\\text{FOLLOW}(B) = \\{a, \\$, h, g\\}$" },
      { key: "d", text: "$\\text{FIRST}(C) = \\{h, \\epsilon\\}$ and $\\text{FOLLOW}(C) = \\{b, \\$, h, g\\}$" }
    ],
    answer: ["b", "c", "d"],
    solution: `$\\text{FIRST}$ sets: $S=\\{d, g, h, b, a, \\epsilon\\}$, $A=\\{d, g, h, \\epsilon\\}$, $B=\\{g, \\epsilon\\}$, $C=\\{h, \\epsilon\\}$.<br>$\\text{FOLLOW}$ sets: $S=\\{\\$\\}$, $A=\\{h, g, \\$\\}$, $B=\\{\\$, a, h, g\\}$, $C=\\{g, \\$, b, h\\}$.<br>Thus (b), (c), and (d) are true.`
  },
  {
    id: 9054, displayId: "Q54", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MCQ", marks: 1,
    question: `Consider the following grammar:
<pre class="code-block"><code>S -&gt; A!
A -&gt; -AB | id C
B -&gt; -B | ε
C -&gt; ε | id</code></pre>
The $\\text{FIRST}$ set contains:`,
    options: [
      { key: "a", text: "$\\text{FIRST}(S)=\\{-,\\text{id}\\}$, $\\text{FIRST}(A)=\\{-,\\text{id}\\}$, $\\text{FIRST}(B)=\\{-,\\epsilon\\}$, $\\text{FIRST}(C)=\\{\\epsilon,\\text{id}\\}$" },
      { key: "b", text: "$\\text{FIRST}(S)=\\{-,\\text{id},!\\}$, $\\text{FIRST}(A)=\\{-,\\text{id}\\}$, $\\text{FIRST}(B)=\\{-,\\epsilon,\\text{id}\\}$, $\\text{FIRST}(C)=\\{\\epsilon,\\text{id}\\}$" },
      { key: "c", text: "$\\text{FIRST}(S)=\\{-,\\text{id}\\}$, $\\text{FIRST}(A)=\\{-,\\text{id}\\}$, $\\text{FIRST}(B)=\\{-,\\epsilon,\\text{id}\\}$, $\\text{FIRST}(C)=\\{\\epsilon,\\text{id}\\}$" },
      { key: "d", text: "$\\text{FIRST}(S)=\\{-,\\text{id},\\epsilon\\}$, $\\text{FIRST}(A)=\\{-,\\text{id},\\epsilon\\}$, $\\text{FIRST}(B)=\\{-,\\epsilon\\}$, $\\text{FIRST}(C)=\\{\\epsilon,\\text{id}\\}$" }
    ],
    answer: "a",
    solution: `$\\text{FIRST}(A) = \\{-, \\text{id}\\}$, so $\\text{FIRST}(S) = \\text{FIRST}(A) = \\{-, \\text{id}\\}$. From their productions, $\\text{FIRST}(B) = \\{-, \\epsilon\\}$ and $\\text{FIRST}(C) = \\{\\epsilon, \\text{id}\\}$.`
  },
  {
    id: 9055, displayId: "Q55", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MCQ", marks: 1,
    question: `Consider the following grammar:
<pre class="code-block"><code>S -&gt; A!
A -&gt; -AB | id C
B -&gt; -B | ε
C -&gt; ε | id</code></pre>
The $\\text{FOLLOW}$ set contains:`,
    options: [
      { key: "a", text: "$\\text{FOLLOW}(S)=\\{\\$\\}$, $\\text{FOLLOW}(A)=\\{-,!\\}$, $\\text{FOLLOW}(B)=\\{-\\}$, $\\text{FOLLOW}(C)=\\{-,!\\}$" },
      { key: "b", text: "$\\text{FOLLOW}(S)=\\{\\$,!\\}$, $\\text{FOLLOW}(A)=\\{-,!\\}$, $\\text{FOLLOW}(B)=\\{-,\\text{id}\\}$, $\\text{FOLLOW}(C)=\\{\\text{id}\\}$" },
      { key: "c", text: "$\\text{FOLLOW}(S)=\\{\\$\\}$, $\\text{FOLLOW}(A)=\\{-,!\\}$, $\\text{FOLLOW}(B)=\\{-,!\\}$, $\\text{FOLLOW}(C)=\\{-,!\\}$" },
      { key: "d", text: "$\\text{FOLLOW}(S)=\\{\\$\\}$, $\\text{FOLLOW}(A)=\\{-,\\text{id}\\}$, $\\text{FOLLOW}(B)=\\{-\\}$, $\\text{FOLLOW}(C)=\\{\\text{id}\\}$" }
    ],
    answer: "c",
    solution: `$\\text{FOLLOW}(S) = \\{\\$\\}$. From $S \\to A!$, $! \\in \\text{FOLLOW}(A)$. From $A \\to -AB$, $\\text{FIRST}(B) - \\{\\epsilon\\} = \\{-\\} \\subseteq \\text{FOLLOW}(A)$ and since $B \\Rightarrow^* \\epsilon$, $\\text{FOLLOW}(A) \\subseteq \\text{FOLLOW}(B)$. Thus $\\text{FOLLOW}(A) = \\text{FOLLOW}(B) = \\text{FOLLOW}(C) = \\{!, -\\}$.`
  },
  {
    id: 9056, displayId: "Q56", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "NAT", marks: 2,
    question: `Consider the following grammar $G$:
<pre class="code-block"><code>S -&gt; ABC | aSCAa
A -&gt; BC | BaA
B -&gt; bC | cSa | λ
C -&gt; Cb | Cc | λ</code></pre>
How many of the following statements is/are true for $G$? ________<br>
1. $\\text{FIRST}(S)$ is $\\{a, b, c, \\lambda\\}$.<br>
2. $\\text{FIRST}(cdS)$ is $\\{c\\}$.<br>
3. $\\text{FIRST}(ba)$ is $\\{b\\}$.<br>
4. $\\text{FOLLOW}(S)$ is $\\{b, c, \\$\\}$.<br>
5. $\\text{FOLLOW}(A)$ is $\\{a, b, c, \\$\\}$.`,
    answer: "4",
    solution: `$\\text{FIRST}(S) = \\{a, b, c, \\lambda\\}$ (1 true). $\\text{FIRST}(cdS) = \\{c\\}$ (2 true). $\\text{FIRST}(ba) = \\{b\\}$ (3 true). $\\text{FOLLOW}(S) = \\{\\$, b, c, a\\}$ (4 false, missing $a$). $\\text{FOLLOW}(A) = \\{\\$, b, c, a\\}$ (5 true). Total true statements = <b>4</b>.`
  },
  {
    id: 9057, displayId: "Q57", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MCQ", marks: 2,
    question: `Consider the following grammar $G$:
<pre class="code-block"><code>S -&gt; ZaSb | XYc
X -&gt; cSd | λ
Y -&gt; dSXZe | λ
Z -&gt; eSf</code></pre>
Match Column I with Column II:<br>
i. $\\text{FIRST}(S)$ &nbsp;|&nbsp; 1. $\\{\\$, b, c, d, e, f\\}$<br>
ii. $\\text{FOLLOW}(S)$ &nbsp;|&nbsp; 2. $\\{c\\}$<br>
iii. $\\text{FIRST}(X)$ &nbsp;|&nbsp; 3. $\\{c, d, e\\}$<br>
iv. $\\text{FOLLOW}(Y)$ &nbsp;|&nbsp; 4. $\\{a, e\\}$<br>
v. $\\text{FOLLOW}(Z)$ &nbsp;|&nbsp; 5. $\\{c, d, e, \\lambda\\}$<br>
vi. $\\text{FIRST}(Y) \\cup \\text{FOLLOW}(X)$ &nbsp;|&nbsp; 6. $\\{c, \\lambda\\}$<br>
vii. $\\text{FIRST}(Z)$ &nbsp;|&nbsp; 7. $\\{e\\}$`,
    options: [
      { key: "a", text: "i-3, ii-1, iii-2, iv-2, v-4, vi-5, vii-7" },
      { key: "b", text: "i-3, ii-1, iii-6, iv-2, v-4, vi-4, vii-7" },
      { key: "c", text: "i-3, ii-6, iii-1, iv-2, v-4, vi-5, vii-7" },
      { key: "d", text: "i-3, ii-1, iii-6, iv-2, v-4, vi-5, vii-7" }
    ],
    answer: "d",
    solution: `$\\text{FIRST}(S)=\\{c, d, e\\}$ (3), $\\text{FOLLOW}(S)=\\{\\$, b, c, d, e, f\\}$ (1), $\\text{FIRST}(X)=\\{c, \\lambda\\}$ (6), $\\text{FOLLOW}(Y)=\\{c\\}$ (2), $\\text{FOLLOW}(Z)=\\{a, e\\}$ (4), $\\text{FIRST}(Y)\\cup\\text{FOLLOW}(X)=\\{d,\\lambda\\}\\cup\\{c,d,e\\}=\\{c,d,e,\\lambda\\}$ (5), $\\text{FIRST}(Z)=\\{e\\}$ (7).`
  },
  {
    id: 9058, displayId: "Q58", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MCQ", marks: 1,
    question: `Consider the following grammar:
<pre class="code-block"><code>A -&gt; xA | yA | yC
C -&gt; c</code></pre>
If we do left factoring to the above grammar, the resulting grammar will be:`,
    options: [
      { key: "a", text: "A → xA | yB &nbsp; B → A | C &nbsp; C → c" },
      { key: "b", text: "A → xA | yB &nbsp; B → A | y &nbsp; C → c" },
      { key: "c", text: "A → xA | yB &nbsp; B → Ay | C &nbsp; C → c" },
      { key: "d", text: "A → xA | yB &nbsp; B → Ay | y &nbsp; C → c" }
    ],
    answer: "a",
    solution: `Factoring out the common prefix $y$ from $A \\to yA \\mid yC$ gives $A \\to xA \\mid yB$, $B \\to A \\mid C$, $C \\to c$.`
  },
  {
    id: 9059, displayId: "Q59", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MCQ", marks: 1,
    question: `Consider the following grammar $G$:
<pre class="code-block"><code>S -&gt; Sa | bL
L -&gt; ScL | Sd | a
A -&gt; Aaa | aa</code></pre>
After removing left recursion from $G$, the resulting grammar will be:`,
    options: [
      { key: "a", text: "S → bLS' &nbsp; S' → aS' | ε &nbsp; L → ScL | Sd | a &nbsp; A → aaA' &nbsp; A' → aaA' | ε" },
      { key: "b", text: "S' → bLS' &nbsp; S → aS' | ε &nbsp; L → ScL | Sd | a &nbsp; A → aaA' | ε" },
      { key: "c", text: "S' → bLS &nbsp; S' → aS' | ε &nbsp; L → ScL | Sd | a &nbsp; A → aaA' &nbsp; A' → aaA' | ε" },
      { key: "d", text: "S → bLS' &nbsp; S' → aS | ε &nbsp; L → ScL | Sd | a &nbsp; A → aaA' &nbsp; A' → aaA' | ε" }
    ],
    answer: "a",
    solution: `Applying $X \\to X\\alpha \\mid \\beta \\implies X \\to \\beta X', X' \\to \\alpha X' \\mid \\epsilon$ to $S$ and $A$ yields: $S \\to bLS', S' \\to aS' \\mid \\epsilon$, $L \\to ScL \\mid Sd \\mid a$, and $A \\to aaA', A' \\to aaA' \\mid \\epsilon$.`
  },
  {
    id: 9060, displayId: "Q60", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MSQ", marks: 2,
    question: `Which of the following grammar(s) has/have left-recursive rules?`,
    options: [
      { key: "a", text: "S → Sa | Sbb | cS | d" },
      { key: "b", text: "S → aS | Aa &nbsp; A → Bc | d &nbsp; B → bB | Ac" },
      { key: "c", text: "S → Aab | aBc &nbsp; A → aA | Bc &nbsp; B → Bb | c" },
      { key: "d", text: "S → aS | Aa &nbsp; A → Bc | d &nbsp; B → bB | c" }
    ],
    answer: ["a", "b", "c"],
    solution: `(a) Direct left recursion in $S \\to Sa \\mid Sbb$.<br>(b) Indirect left recursion: $A \\Rightarrow Bc \\Rightarrow Acc$.<br>(c) Direct left recursion in $B \\to Bb$.<br>(d) No left recursion.`
  },
  {
    id: 9061, displayId: "Q61", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MSQ", marks: 2,
    question: `Which of the following grammar is/are not left-factored grammar?`,
    options: [
      { key: "a", text: "S → aA | bB &nbsp; A → Bc | d &nbsp; B → bB | cB | c" },
      { key: "b", text: "S → AB | BC &nbsp; A → bA | c &nbsp; B → bB" },
      { key: "c", text: "S → aS | a" },
      { key: "d", text: "S → aS | bS | ε" }
    ],
    answer: ["a", "b", "c"],
    solution: `(a) $B \\to cB \\mid c$ shares prefix $c$.<br>(b) $S \\to AB \\mid BC$ has $\\text{FIRST}(A) \\cap \\text{FIRST}(B) = \\{b\\} \\neq \\emptyset$.<br>(c) $S \\to aS \\mid a$ shares prefix $a$.<br>(d) Properly left-factored.`
  },
  {
    id: 9062, displayId: "Q62", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MSQ", marks: 2,
    question: `Consider the following grammar $G$:
<pre class="code-block"><code>A -&gt; Aa | Aab | a | ab</code></pre>
Let the language generated by $G$ be $L(G)$. A grammar $G'$ is said to be an LRE grammar if it doesn't have left-recursive rules and $L(G') = L(G)$.<br>
Which of the following grammar is/are <b>not</b> LRE?`,
    options: [
      { key: "a", text: "A → abA' &nbsp; A' → aA' | abA' | λ" },
      { key: "b", text: "A → aA' &nbsp; A' → aA' | abA' | λ" },
      { key: "c", text: "A → aA | abA' &nbsp; A' → aA' | abA' | λ" },
      { key: "d", text: "A → aA' | abA' &nbsp; A' → aA' | abA' | λ" }
    ],
    answer: ["a", "b", "c"],
    solution: `Eliminating left recursion from $A \\to Aa \\mid Aab \\mid a \\mid ab$ gives $A \\to aA' \\mid abA'$, $A' \\to aA' \\mid abA' \\mid \\lambda$ (option D). Thus A, B, and C are not LRE.`
  },
  {
    id: 9063, displayId: "Q63", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MSQ", marks: 2,
    question: `Consider the grammar $G$:
<pre class="code-block"><code>S -&gt; 0S | 0S0 | 1S | 1 | 0</code></pre>
Which of the following grammar is/are equivalent to $G$ and left factored?`,
    options: [
      { key: "a", text: "S → 0X | 1X &nbsp; X → 0X | 1X | ε" },
      { key: "b", text: "S → 0X | 1Y &nbsp; X → SZ | ε &nbsp; Z → 0 | ε &nbsp; Y → S | ε" },
      { key: "c", text: "S → 0Y | 11 &nbsp; Y → 1X | SS0S &nbsp; X → S | λ" },
      { key: "d", text: "S → 0S1 | ε" }
    ],
    answer: ["a", "b"],
    solution: `Option (b) directly left-factors $G$. The language generated by $G$ is $(0+1)^+$, which is also generated by the left-factored grammar in option (a).`
  },
  {
    id: 9064, displayId: "Q64", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MSQ", marks: 2,
    question: `Consider the left-recursive grammar:
<pre class="code-block"><code>S -&gt; Sa | Sb | cc | dd | λ</code></pre>
Which of the following grammar is/are equivalent to $G$ and doesn't have left-recursion?`,
    options: [
      { key: "a", text: "S → aS' | c &nbsp; S' → ccS' | ddS' | λ" },
      { key: "b", text: "S → aS' | cc | dd &nbsp; S' → ccS' | ddS' | λ" },
      { key: "c", text: "S → ccS' | ddS' | S' &nbsp; S' → aS' | bS' | λ" },
      { key: "d", text: "S → ccS' | ddS' | S' &nbsp; S' → aS' | bS' | a | b | abS' | λ" }
    ],
    answer: ["c", "d"],
    solution: `Standard left-recursion elimination gives (c): $S \\to ccS' \\mid ddS' \\mid S'$, $S' \\to aS' \\mid bS' \\mid \\lambda$. Option (d) adds redundant derivations of $(a+b)^*$, so it generates the exact same language without left recursion.`
  },
  {
    id: 9065, displayId: "Q65", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MSQ", marks: 2,
    question: `Consider the following grammar $G$ over the alphabet $\\{a, b, c, d, e\\}$:
<pre class="code-block"><code>S -&gt; abA | bB | cCd
A -&gt; Bc | dA | λ
B -&gt; Ae | c | cC
C -&gt; cC | λ</code></pre>
The above grammar $G$ is not LL(1) because:`,
    options: [
      { key: "a", text: "It is ambiguous." },
      { key: "b", text: "There exists left recursion." },
      { key: "c", text: "There exists a production rule which is not left factored. So, left-factoring is required." },
      { key: "d", text: "$\\text{FIRST}(S) \\cap \\text{FOLLOW}(S) \\neq \\emptyset$" }
    ],
    answer: ["a", "b", "c"],
    solution: `(a) Ambiguous: string $bc$ has two parse trees ($B \\to c$ and $B \\to cC$ with $C \\to \\lambda$).<br>(b) Indirect left recursion: $A \\Rightarrow Bc \\Rightarrow Aec$.<br>(c) $B \\to Ae \\mid c \\mid cC$ is not left factored.<br>(d) False since $\\text{FIRST}(S) = \\{a, b, c\\}$ and $\\text{FOLLOW}(S) = \\{\\$\\}$.`
  },
  {
    id: 9066, displayId: "Q66", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MSQ", marks: 2,
    question: `Consider the following grammar $G$:
<pre class="code-block"><code>S -&gt; A!
A -&gt; -AB | id C
B -&gt; -B | ε
C -&gt; ε | id</code></pre>
Which of the following statement is/are <b>False</b>?`,
    options: [
      { key: "a", text: "G is not LL(1) because there doesn't exist left factored production rules." },
      { key: "b", text: "G is not LL(1) because there exists left recursion in the grammar." },
      { key: "c", text: "G is not LL(1) because it is ambiguous." },
      { key: "d", text: "G is not LL(1)." }
    ],
    answer: ["a", "b", "c"],
    solution: `The grammar is left-factored, has no left recursion, and is unambiguous — so (a), (b), and (c) are false. However, $\\text{FIRST}(B) = \\{-, \\epsilon\\}$ and $\\text{FOLLOW}(B) = \\{!, -\\}$, so $\\text{FIRST}(B) \\cap \\text{FOLLOW}(B) = \\{-\\} \\neq \\emptyset$, making $G$ not LL(1). Thus (d) is true.`
  },
  {
    id: 9067, displayId: "Q67", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MSQ", marks: 2,
    question: `Consider the following grammar:
<pre class="code-block"><code>S -&gt; aS | Ab | b
A -&gt; XYZ | ε
X -&gt; cS | bS | ε
Y -&gt; dS | ε
Z -&gt; eS</code></pre>
Which of the following statement is/are true?`,
    options: [
      { key: "a", text: "The above grammar is not LL(1) because G has left recursive rules." },
      { key: "b", text: "The above grammar is not LL(1) because G is ambiguous." },
      { key: "c", text: "The above grammar is not LL(1) because $\\text{FIRST}(A) \\cap \\text{FOLLOW}(A) \\neq \\emptyset$." },
      { key: "d", text: "The above grammar is LL(1)." }
    ],
    answer: ["b", "c"],
    solution: `$\\text{FIRST}(A) = \\{c, b, d, e, \\epsilon\\}$ and $\\text{FOLLOW}(A) = \\{b\\}$, so $\\text{FIRST}(A) \\cap \\text{FOLLOW}(A) = \\{b\\} \\neq \\emptyset$. Also string $b$ has two parse trees ($S \\to b$ and $S \\to Ab \\to b$). Thus (b) and (c) are true.`
  },
  {
    id: 9068, displayId: "Q68", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MCQ", marks: 1,
    question: `Consider the grammar: $S \\to a \\mid aS \\mid bS \\mid b$. Which smallest class of grammar does this grammar belong to?`,
    options: [
      { key: "a", text: "LL(1)" },
      { key: "b", text: "LL(2)" },
      { key: "c", text: "LL(3)" },
      { key: "d", text: "LL(0)" }
    ],
    answer: "b",
    solution: `To distinguish between $S \\to a$ and $S \\to aS$ (or $S \\to b$ and $S \\to bS$), a lookahead of 2 symbols is needed. Thus it belongs to LL(2).`
  },
  {
    id: 9069, displayId: "Q69", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MSQ", marks: 2,
    question: `Which of the grammar is/are LL(1)?`,
    options: [
      { key: "a", text: "S → aAbC &nbsp; A → bBaC &nbsp; B → bB | λ &nbsp; C → cC | c" },
      { key: "b", text: "S → bB | cC &nbsp; A → aB | bC &nbsp; B → cC | aA &nbsp; C → cC | λ" },
      { key: "c", text: "S → cAaB &nbsp; A → AB | BC | a &nbsp; B → bB | λ &nbsp; C → aC | c" },
      { key: "d", text: "S → aAbc &nbsp; A → bA | c | cd" }
    ],
    answer: ["b"],
    solution: `(a) Not LL(1): $C \\to cC \\mid c$ is not left factored.<br>(b) LL(1).<br>(c) Not LL(1): $A \\to AB$ is left recursive.<br>(d) Not LL(1): $A \\to c \\mid cd$ is not left factored.`
  },
  {
    id: 9070, displayId: "Q70", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MSQ", marks: 2,
    question: `Which of the grammar is/are LL(1)?`,
    options: [
      { key: "a", text: "S → aAB | Bb &nbsp; A → aA | b | λ &nbsp; B → aaB | b | λ" },
      { key: "b", text: "S → SAS | (S) | -S | id &nbsp; A → + | - | * | /" },
      { key: "c", text: "S → bA | aB &nbsp; A → a | aS | bAA &nbsp; B → b | bS | aBB" },
      { key: "d", text: "S → bS | aaS | c" }
    ],
    answer: ["d"],
    solution: `(a) Ambiguous ($aab$ has two parse trees) → not LL(1).<br>(b) Left recursive ($S \\to SAS$) → not LL(1).<br>(c) Not left factored ($A \\to a \\mid aS$) → not LL(1).<br>(d) Disjoint FIRST sets $\\{b\\}, \\{a\\}, \\{c\\}$ → LL(1).`
  },
  {
    id: 9071, displayId: "Q71", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "NAT", marks: 2,
    question: `Consider the following grammars:
<pre class="code-block"><code>G1: S -&gt; ABC    A -&gt; bAa | aB | λ    B -&gt; aBb | λ    C -&gt; cCc | λ
G2: S -&gt; (S) | SS | λ
G3: S -&gt; aSb | ab | λ
G4: S -&gt; aS | Sb | λ
G5: S -&gt; aSbS | bSaS | λ</code></pre>
How many of the above grammars is/are LL(1)? ________`,
    answer: "0",
    solution: `G1: $\\lambda \\in \\text{FIRST}(B)$ and $\\text{FIRST}(B) \\cap \\text{FOLLOW}(B) = \\{a\\} \\neq \\emptyset$.<br>G2: left recursive ($S \\to SS$).<br>G3: not left factored ($S \\to aSb \\mid ab$).<br>G4: left recursive ($S \\to Sb$).<br>G5: ambiguous ($abab$ has two parse trees).<br>Total LL(1) grammars = <b>0</b>.`
  },
  {
    id: 9072, displayId: "Q72", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MSQ", marks: 2,
    question: `Which of the following statement is/are true?`,
    options: [
      { key: "a", text: "The grammar $G$: $S \\to S+S \\mid S-S \\mid S*S \\mid S/S \\mid 0$ has look-ahead 2." },
      { key: "b", text: "Every LL($k-1$) is LL($k$) but not vice-versa." },
      { key: "c", text: "In any grammar, for every non-terminal $V$, if $(\\text{FIRST}(V) \\cap \\text{FOLLOW}(V)) \\neq \\emptyset$ and $\\lambda \\in \\text{FIRST}(V)$, then grammar is not LL(1)." },
      { key: "d", text: "If a grammar $G$ is unambiguous, $G$ has no left-recursion and $G$ is left-factored, then $G$ is always LL(1)." }
    ],
    answer: ["a", "b", "c"],
    solution: `According to the PDF answer key: (a), (b), and (c) are true, while (d) is false (those conditions are necessary but not sufficient for LL(1)).`
  },
  {
    id: 9073, displayId: "Q73", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MCQ", marks: 1,
    question: `A recursive-descent parser with one-token look ahead is possible for which of the following grammars?`,
    options: [
      { key: "a", text: "An ambiguous grammar." },
      { key: "b", text: "A grammar containing left recursion." },
      { key: "c", text: "A grammar with overlapping FIRST sets." },
      { key: "d", text: "An LL(1) grammar." }
    ],
    answer: "d",
    solution: `An LL(1) grammar can be parsed deterministically by a recursive-descent parser with one token of lookahead.`
  },
  {
    id: 9074, displayId: "Q74", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MCQ", marks: 2,
    question: `For the grammar below, a partial LL(1) parsing table is also presented. Entries that need to be filled are indicated as E1, E2, and E3.
<pre class="code-block"><code>A -&gt; Bb | a
B -&gt; cA | ε

     | a      | b  | c      | $
-----+--------+----+--------+---
A    | A -&gt; a | E1 | E3     |
B    |        | E2 | B -&gt; cA|</code></pre>
The appropriate entries for E1, E2, and E3 are:`,
    options: [
      { key: "a", text: "E1: A→Bb &nbsp; E2: B→ε &nbsp; E3: B→cA" },
      { key: "b", text: "E1: A→Bb &nbsp; E2: error &nbsp; E3: A→Bb" },
      { key: "c", text: "E1: A→Bb &nbsp; E2: B→ε &nbsp; E3: A→Bb" },
      { key: "d", text: "E1: A→Bb &nbsp; E2: error &nbsp; E3: B→cA" }
    ],
    answer: "b",
    solution: `$\\text{FIRST}(A) = \\{a, b, c\\}$, $\\text{FOLLOW}(A) = \\{\\$, b\\}$, $\\text{FIRST}(B) = \\{c, \\epsilon\\}$, $\\text{FOLLOW}(B) = \\{b\\}$. Thus $E1 = (A, b): A \\to Bb$, $E3 = (A, c): A \\to Bb$. In the PDF key, E2 is marked <b>error</b> (answer B).`
  },
  {
    id: 9075, displayId: "Q75", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "NAT", marks: 2,
    question: `Consider the following grammar: $S \\to AB$, $A \\to aAb \\mid \\epsilon$, $B \\to c \\mid \\epsilon$. The LL(1) parse table for the grammar is:
<pre class="code-block"><code>  | a        | b      | c      | $
--+----------+--------+--------+-------
S | S -&gt; AB  |        | S -&gt; AB| S -&gt; AB
A | A -&gt; aAb | A -&gt; ε | A -&gt; ε | A -&gt; ε
B |          |        | B -&gt; c | B -&gt; ε</code></pre>
Using the above LL(1) parse table to parse the input <code>"abc"</code>, the maximum number of symbols in the stack at a time will be (stack initially contains <code>$</code>): ________`,
    answer: "5",
    solution: `Stack trace (bottom to top): <code>$S</code> (2) → <code>$BA</code> (3) → <code>$BbAa</code> (5) → match <code>a</code>: <code>$BbA</code> (4) → <code>$Bb</code> (3) → match <code>b</code>: <code>$B</code> (2) → <code>$c</code> (2) → match <code>c</code>: <code>$</code> (1). Maximum stack size = <b>5</b>.`
  },
  {
    id: 9076, displayId: "Q76", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MCQ", marks: 1,
    question: `Which of the following describes all languages that can be parsed using an LL($k$) parser?`,
    options: [
      { key: "a", text: "all LL(k) and LR(k) languages" },
      { key: "b", text: "all languages" },
      { key: "c", text: "all LL(j) languages such that j ≤ k" },
      { key: "d", text: "all LL(0) languages" }
    ],
    answer: "c",
    solution: `An LL($k$) parser can parse all LL($j$) languages for $j \\le k$.`
  },
  {
    id: 9077, displayId: "Q77", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MCQ", marks: 2,
    question: `Which of the following strings over $\\{a, b\\}$ is <b>not</b> accepted by the LL(1) parsing algorithm with the following parse table? The start symbol is $S$.
<pre class="code-block"><code>  | a   | b | c  | $
--+-----+---+----+---
S | Tc  | ε | Tc | ε
T | aSb |   | ε  |</code></pre>`,
    options: [
      { key: "a", text: "$\\epsilon$" },
      { key: "b", text: "$ab$" },
      { key: "c", text: "$acbc$" },
      { key: "d", text: "$c$" }
    ],
    answer: "b",
    solution: `Tracing <code>ab$</code>: <code>$S</code> → <code>$cT</code> → <code>$cbSa</code> → match <code>a</code>: <code>$cbS</code> on input <code>b$</code> → <code>$cb</code> → match <code>b</code>: <code>$c</code> on input <code>$</code> → error (expected <code>c</code>). Thus <code>ab</code> is not accepted.`
  },
  {
    id: 9078, displayId: "Q78", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MCQ", marks: 1,
    question: `Which one of the following statements about LL(1) grammars is true?`,
    options: [
      { key: "a", text: "Every unambiguous grammar is LL(1)." },
      { key: "b", text: "Every grammar in Chomsky normal form is LL(1)." },
      { key: "c", text: "Every regular grammar is LL(1)." },
      { key: "d", text: "In the worst case, the LL(1) parsing algorithm may require space proportional to the length of the input string." }
    ],
    answer: "d",
    solution: `During parsing, the stack depth can grow proportionally to $O(n)$ where $n$ is the input string length.`
  },
  {
    id: 9079, displayId: "Q79", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MCQ", marks: 1,
    question: `Which one of the following grammars is LL(1)?`,
    options: [
      { key: "a", text: "S → TU, &nbsp; T → ε | aT, &nbsp; U → ε | bS" },
      { key: "b", text: "S → Ta | Tb, &nbsp; T → ε | c" },
      { key: "c", text: "S → ε | ST, &nbsp; T → a | b" },
      { key: "d", text: "S → ε | TU, &nbsp; T → ε | a, &nbsp; U → ε | b" }
    ],
    answer: "a",
    solution: `(b) Not left factored ($S \\to Ta \\mid Tb$).<br>(c) Left recursive ($S \\to ST$).<br>(d) Ambiguous ($\\epsilon$ can be derived in two ways).<br>(a) is LL(1).`
  },
  {
    id: 9080, displayId: "Q80", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MCQ", marks: 1,
    question: `Which of the following grammars is unsuitable as the basis for a recursive descent parser? (In each case $A$ is the start symbol for the grammar.)`,
    options: [
      { key: "a", text: "A → aA | bA | ε" },
      { key: "b", text: "A → Bc | a &nbsp; B → Ab | ε" },
      { key: "c", text: "A → aAc | bAc | ε" },
      { key: "d", text: "A → Bc | a &nbsp; B → bA | ε" }
    ],
    answer: "b",
    solution: `Grammar (b) has indirect left recursion ($A \\Rightarrow Bc \\Rightarrow Abc$), so it is unsuitable for a recursive descent parser.`
  },
  {
    id: 9081, displayId: "Q81", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MSQ", marks: 2,
    question: `Consider the following context-free grammar $G$:
<pre class="code-block"><code>S -&gt; aAB | CbB | AcC
A -&gt; aABC | λ
B -&gt; bBcC | λ
C -&gt; cCd | λ</code></pre>
A predictive parsing table is constructed for $G$:
<pre class="code-block"><code>  | a  | b  | c  | d  | $
--+----+----+----+----+---
S | E1 |    |    |    |
A |    | E2 |    |    | E6
B |    |    |    |    | E3
C |    |    | E4 | E7 | E5</code></pre>
Which of the following is/are true?`,
    options: [
      { key: "a", text: "Cell (A, a) contains A → aABC." },
      { key: "b", text: "Cell (S, b) and Cell (S, c) contain one common production rule." },
      { key: "c", text: "Cell (B, c) contains B → bBcC | λ." },
      { key: "d", text: "Cell (C, d) contains C → cCd." }
    ],
    answer: ["a", "b"],
    solution: `$\\text{FIRST}(S)=\\{a,c,b\\}$, $\\text{FIRST}(A)=\\{a,\\lambda\\}$, $\\text{FIRST}(B)=\\{b,\\lambda\\}$, $\\text{FIRST}(C)=\\{c,\\lambda\\}$.<br>(a) True: $(A, a)$ has $A \\to aABC$.<br>(b) True: both $(S, b)$ and $(S, c)$ contain $S \\to CbB$.<br>(c) False: $c \\notin \\text{FIRST}(B)$ and $B$ only places $\\lambda$ under $\\text{FOLLOW}(B)$; PDF key marks (c) false.<br>(d) False: $(C, d)$ has $C \\to \\lambda$ (not $C \\to cCd$).`
  },
  {
    id: 9082, displayId: "Q82", subject: "Compiler Design", topic: "Syntax Analysis & LL(1) Parsing", type: "MSQ", marks: 2,
    question: `For the same context-free grammar $G$ and predictive parsing table in Q81, which of the following statement is/are true?`,
    options: [
      { key: "a", text: "G is not LL(1) because Cell (C, b) contains multiple entries." },
      { key: "b", text: "G is not LL(1) because Cell (C, c) contains multiple entries." },
      { key: "c", text: "G is not LL(1) because Cell (B, b) contains multiple entries." },
      { key: "d", text: "G is LL(1)." }
    ],
    answer: ["b", "c"],
    solution: `Cell $(C, c)$ has multiple entries ($C \\to cCd$ and $C \\to \\lambda$), and Cell $(B, b)$ has multiple entries ($B \\to bBcC$ and $B \\to \\lambda$). Cell $(C, b)$ has only a single entry ($C \\to \\lambda$). Thus (b) and (c) are true.`
  }
];
