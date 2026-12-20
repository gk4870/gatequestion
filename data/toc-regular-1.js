window.TOC_REGULAR_1 = [
  {
    id: 14001, displayId: "Q1", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the following grammar $G$:<pre class="code-block">S -&gt; aSa | aAa
A -&gt; Bb
B -&gt; c</pre>The grammar $G$ belongs to which type of Chomsky classification?`,
    options: [
      { key: "a", text: "Type 3" },
      { key: "b", text: "Type 2 but not Type 3" },
      { key: "c", text: "Type 1 but not Type 2" },
      { key: "d", text: "Type 0 but not Type 1" }
    ],
    answer: "b",
    solution: `Every production has a single non-terminal on the LHS, so $G$ is context-free (Type 2). It generates $L = \\{a^n c b a^n \\mid n \\ge 1\\}$, which is not regular (and the rules are neither right-linear nor left-linear). Hence it is Type 2 but not Type 3.<br>Answer: (b).`
  },
  {
    id: 14002, displayId: "Q2", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the following grammar $G$ with start symbol $S$:<pre class="code-block">S -&gt; aSC | T
T -&gt; bTd | R
dC -&gt; Cd
RC -&gt; Cr
R -&gt; &epsilon;</pre>What is the highest type number that can be assigned to the grammar?`,
    options: [
      { key: "a", text: "Type 0" },
      { key: "b", text: "Type 1" },
      { key: "c", text: "Type 2" },
      { key: "d", text: "Type 3" }
    ],
    answer: "a",
    solution: `Because of the shrinking production $R \\to \\varepsilon$ ($|R| = 1 > |\\varepsilon| = 0$) along with context-sensitive productions $dC \\to Cd$ and $RC \\to Cr$ (LHS length &gt; 1), the grammar is neither Type 2 nor Type 1. It is an unrestricted grammar (Type 0).<br><em>Note:</em> In the PDF, the production writes <code>RC -&gt; Cr</code> (lowercase <code>r</code>).<br>Answer: (a).`
  },
  {
    id: 14003, displayId: "Q3", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the following grammar $G$ with start symbol $S$:<pre class="code-block">S -&gt; Aa
A -&gt; Ba
B -&gt; abc</pre>What is the highest type number that can be assigned to the grammar?`,
    options: [
      { key: "a", text: "Type 0" },
      { key: "b", text: "Type 1" },
      { key: "c", text: "Type 2" },
      { key: "d", text: "Type 3" }
    ],
    answer: "d",
    solution: `All productions are left-linear regular productions ($A \\to B\\alpha$ or $A \\to \\alpha$). The language generated is $L = \\{abcaa\\}$, which is finite and therefore regular (Type 3).<br>Answer: (d).`
  },
  {
    id: 14004, displayId: "Q4", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `What is the highest type number that can be assigned to the following grammar?<pre class="code-block">S -&gt; aA | bB
A -&gt; aB | bC
B -&gt; aB | bB
C -&gt; aC | bC | &lambda;</pre>`,
    options: [
      { key: "a", text: "Type 0" },
      { key: "b", text: "Type 1" },
      { key: "c", text: "Type 2" },
      { key: "d", text: "Type 3" }
    ],
    answer: "d",
    solution: `All productions are right-linear regular productions. Note that $B$ is non-terminating (it has no base production to terminals), so only the path $S \\to aA \\to abC$ terminates, giving $L = ab(a+b)^*$, which is regular (Type 3).<br>Answer: (d).`
  },
  {
    id: 14005, displayId: "Q5", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the following grammar $G$ with starting symbol $S$:<pre class="code-block">S -&gt; bTbb
T -&gt; bTbb | Acccb
A -&gt; aAc | &lambda;</pre>What is the highest type number that can be assigned to the grammar?`,
    options: [
      { key: "a", text: "Type 0" },
      { key: "b", text: "Type 1" },
      { key: "c", text: "Type 2" },
      { key: "d", text: "Type 3" }
    ],
    answer: "c",
    solution: `Every production has a single non-terminal on the LHS, so $G$ is context-free (Type 2). It generates $L = \\{b^m a^n c^{n+3} b^{2m+1} \\mid m \\ge 1, n \\ge 0\\}$, which is not regular.<br>Answer: (c).`
  },
  {
    id: 14006, displayId: "Q6", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `The following grammar $G = (N, T, P, S)$ with $N = \\{S, A, B, C, D, E\\}$, $T = \\{a, b, c\\}$, and productions:<pre class="code-block">S -&gt; aAB
AB -&gt; CD
CD -&gt; CE
C -&gt; aC
C -&gt; b
bE -&gt; bc</pre>is:`,
    options: [
      { key: "a", text: "Type 3" },
      { key: "b", text: "Type 2 but not Type 3" },
      { key: "c", text: "Type 1 but not Type 2" },
      { key: "d", text: "Type 0 but not Type 1" }
    ],
    answer: "c",
    solution: `Every production satisfies $|\\alpha| \\le |\\beta|$ (non-contracting), so it is context-sensitive (Type 1). Productions like $AB \\to CD$, $CD \\to CE$, and $bE \\to bc$ have more than one symbol on the LHS, so it is not Type 2.<br>Answer: (c).`
  },
  {
    id: 14007, displayId: "Q7", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `The following grammar $G = (N, T, P, S)$ with $N = \\{S, A, B, C, D, E\\}$, $T = \\{a, b, c\\}$, and productions:<pre class="code-block">S -&gt; ABCD
BCD -&gt; DE
D -&gt; aD
D -&gt; a
E -&gt; bE
E -&gt; c</pre>is:`,
    options: [
      { key: "a", text: "Type 3" },
      { key: "b", text: "Type 2 but not Type 3" },
      { key: "c", text: "Type 1 but not Type 2" },
      { key: "d", text: "Type 0 but not Type 1" }
    ],
    answer: "d",
    solution: `The production $BCD \\to DE$ has $|BCD| = 3 > |DE| = 2$, violating the Type 1 (non-contracting) condition. Thus it is Type 0 but not Type 1.<br>Answer: (d).`
  },
  {
    id: 14008, displayId: "Q8", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `A grammar has the following productions:<pre class="code-block">S -&gt; aSSb | a | bSa</pre>Which of the following sentences is in the language generated by this grammar?`,
    options: [
      { key: "a", text: "aaaaabb" },
      { key: "b", text: "aabbaabb" },
      { key: "c", text: "bbbaabbaa" },
      { key: "d", text: "All of the answers above are correct" }
    ],
    answer: "a",
    solution: `Derivation of <code>aaaaabb</code>:<br>$S \\Rightarrow aSSb \\Rightarrow a(a)SSb$ — more precisely: $S \\Rightarrow aSSb \\Rightarrow aaSb \\Rightarrow aa(aSSb)b \\Rightarrow aaa(a)(a)bb = aaaaabb$.<br>Answer: (a).`
  },
  {
    id: 14009, displayId: "Q9", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the grammar below, with start symbol $S$:<pre class="code-block">S -&gt; AS | SB | &lambda;
A -&gt; Aa | a
B -&gt; Bb | b</pre>Which of the following strings cannot be generated by this grammar?`,
    options: [
      { key: "a", text: "a" },
      { key: "b", text: "abb" },
      { key: "c", text: "abba" },
      { key: "d", text: "aaabbb" }
    ],
    answer: "c",
    solution: `The grammar generates $L = \\{a^m b^n \\mid m, n \\ge 0\\}$ because $A$ only prepends $a$'s to the left of $S$ and $B$ only appends $b$'s to the right of $S$. The string <code>abba</code> has an $a$ after $b$, so it cannot be derived.<br>Answer: (c).`
  },
  {
    id: 14010, displayId: "Q10", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the following grammar $G$:<pre class="code-block">S -&gt; AB | aB
A -&gt; aab | &lambda;
B -&gt; bbA</pre>If the language accepted by $G$ is $L(G)$, then which of the following sets of strings is a subset of $L(G)$?`,
    options: [
      { key: "a", text: "{bbaa, abb, bb}" },
      { key: "b", text: "{bbaa, bba, abb}" },
      { key: "c", text: "{aab, abb}" },
      { key: "d", text: "None of these" }
    ],
    answer: "d",
    solution: `The language generated is $L(G) = \\{bb, bbaab, aabbb, aabbbaab, abb, abbaab\\}$. Neither <code>bbaa</code> (in A, B) nor <code>aab</code> (in C) is in $L(G)$.<br>Answer: (d).`
  },
  {
    id: 14011, displayId: "Q11", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the language $L = \\{w : \\text{for some } u \\in \\Sigma^*, w = u^R u\\}$. Which of the following strings belong to $L$?<br>(i) <code>aaabbb</code> &nbsp;&nbsp; (ii) <code>abab</code><br>(iii) <code>abba</code> &nbsp;&nbsp; (iv) $\\lambda$`,
    options: [
      { key: "a", text: "(i) and (ii)" },
      { key: "b", text: "(iii) only" },
      { key: "c", text: "(iv) only" },
      { key: "d", text: "(iii) and (iv)" }
    ],
    answer: "d",
    solution: `$L$ is the set of all even-length palindromes. <code>abba</code> (with $u = ba$) and $\\lambda$ (with $u = \\lambda$) belong to $L$. <code>aaabbb</code> and <code>abab</code> are not palindromes.<br>Answer: (d).`
  },
  {
    id: 14012, displayId: "Q12", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the grammar $G$:<pre class="code-block">S -&gt; AB
A -&gt; 0A1 | 2
B -&gt; 1B | 3A</pre>Which of the following strings is in $L(G)$?`,
    options: [
      { key: "a", text: "0211300021" },
      { key: "b", text: "021300211" },
      { key: "c", text: "00213021" },
      { key: "d", text: "0021113002111" }
    ],
    answer: "b",
    solution: `The grammar generates $L = \\{0^n 2 1^n 1^m 3 0^i 2 1^i \\mid n, m, i \\ge 0\\}$. Choosing $n = 1, m = 0, i = 2$ gives <code>021300211</code>.<br>Answer: (b).`
  },
  {
    id: 14013, displayId: "Q13", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Identify in the list below a sentence of length 6 that is generated by the grammar:<pre class="code-block">S -&gt; (S)S | &lambda;</pre>`,
    options: [
      { key: "a", text: "( ) ( ) ( )" },
      { key: "b", text: ") ) ) ( ( (" },
      { key: "c", text: ") ) ( ( ) (" },
      { key: "d", text: ") ( ( ) ( )" }
    ],
    answer: "a",
    solution: `The grammar generates balanced parentheses. Derivation of <code>()()()</code>: $S \\Rightarrow (S)S \\Rightarrow (S)(S)S \\Rightarrow (S)(S)(S)S \\Rightarrow ()()()$.<br>Answer: (a).`
  },
  {
    id: 14014, displayId: "Q14", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the following grammar $G$:<pre class="code-block">S -&gt; AB
A -&gt; 0A1 | 2
B -&gt; 1B | 3A</pre>Which of the following strings are in $L(G)$?<br>(i) <code>021300211</code> &nbsp;&nbsp; (ii) <code>002111300211</code><br>(iii) <code>00211100211</code> &nbsp;&nbsp; (iv) <code>0021113002111</code>`,
    options: [
      { key: "a", text: "i and ii" },
      { key: "b", text: "iii only" },
      { key: "c", text: "iii and iv" },
      { key: "d", text: "i, ii and iv" }
    ],
    answer: "a",
    solution: `$L(G) = \\{0^n 2 1^n 1^m 3 0^i 2 1^i \\mid n, m, i \\ge 0\\}$.<br>(i) $n=1, m=0, i=2 \\implies$ <code>021300211</code> (valid).<br>(ii) $n=2, m=1, i=2 \\implies$ <code>002111300211</code> (valid).<br>(iii) Missing <code>3</code>. (iv) After <code>3</code>, counts of <code>0</code> and <code>1</code> do not match ($2 \\ne 3$).<br>Answer: (a).`
  },
  {
    id: 14015, displayId: "Q15", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `A grammar is described as follows:<pre class="code-block">S -&gt; aS
S -&gt; b
S -&gt; bA
A -&gt; bB
B -&gt; a</pre>Which of the following strings cannot be derived from the above grammar?`,
    options: [
      { key: "a", text: "abba" },
      { key: "b", text: "abbb" },
      { key: "c", text: "bba" },
      { key: "d", text: "aab" }
    ],
    answer: "b",
    solution: `The language generated is $L = a^* b (\\lambda + ba)$. Therefore <code>abba</code>, <code>bba</code>, and <code>aab</code> are valid, while <code>abbb</code> cannot be generated.<br>Answer: (b).`
  },
  {
    id: 14016, displayId: "Q16", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Which of the following strings cannot be derived from the symbol $S$ using the rules $S \\to SS \\mid aaa \\mid aaaaa$?`,
    options: [
      { key: "a", text: "aaaaaa" },
      { key: "b", text: "aaaaaaa" },
      { key: "c", text: "aaaaaaaa" },
      { key: "d", text: "aaaaaaaaa" }
    ],
    answer: "b",
    solution: `Generated lengths are positive linear combinations $3n + 5m$ ($n, m \\ge 0$).<br>&bull; $6 = 3+3$ (valid)<br>&bull; $7$ cannot be written as $3n + 5m$ (invalid)<br>&bull; $8 = 3+5$ (valid)<br>&bull; $9 = 3+3+3$ (valid).<br><em>PDF quirk:</em> The handwritten solution correctly states $a^7$ can't be generated, then accidentally writes "Hence (B) can be generated" instead of "cannot be generated".<br>Answer: (b).`
  },
  {
    id: 14017, displayId: "Q17", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the grammar given below:<pre class="code-block">S -&gt; xB | yA
A -&gt; x | xS | yAA
B -&gt; y | yS | xBB</pre>Consider the following strings:<br>i. <code>xxyyyxyxyxy</code> &nbsp;&nbsp; ii. <code>yyxxyyxx</code><br>iii. <code>yxxyxyxy</code> &nbsp;&nbsp; iv. <code>xxyyxy</code><br>Which of the above strings are generated by the grammar?`,
    options: [
      { key: "a", text: "i and ii only" },
      { key: "b", text: "ii, iii and iv only" },
      { key: "c", text: "i, ii and iii only" },
      { key: "d", text: "All the above" }
    ],
    answer: "b",
    solution: `This grammar generates all non-empty strings with equal numbers of $x$'s and $y$'s.<br>(i) <code>xxyyyxyxyxy</code> has 5 $x$'s and 6 $y$'s &mdash; cannot be derived.<br>(ii) <code>yyxxyyxx</code> (4 $x$, 4 $y$) &mdash; derivable.<br>(iii) <code>yxxyxyxy</code> (4 $x$, 4 $y$) &mdash; derivable.<br>(iv) <code>xxyyxy</code> (3 $x$, 3 $y$) &mdash; derivable.<br>Answer: (b).`
  },
  {
    id: 14018, displayId: "Q18", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the following context-free grammar over $\\Sigma = \\{a, b, c\\}$ with $S$ as start symbol:<pre class="code-block">S -&gt; abScT | abcT
T -&gt; bT | b</pre>Which of the following strings is not generated by the given grammar?`,
    options: [
      { key: "a", text: "ababcbbcbbb" },
      { key: "b", text: "ababcbcb" },
      { key: "c", text: "abababcbcbbcbb" },
      { key: "d", text: "ababcbcbbcb" }
    ],
    answer: "d",
    solution: `The grammar generates $(ab)^n c (b^+ c)^{n-1} b^+$, where the number of <code>ab</code> blocks equals the number of <code>c</code>'s. In (d) <code>ababcbcbbcb</code>, there are 2 <code>ab</code> blocks but 3 <code>c</code>'s, so it cannot be derived.<br>Answer: (d).`
  },
  {
    id: 14019, displayId: "Q19", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the following grammar:<pre class="code-block">S -&gt; XY | W
X -&gt; aXb | &lambda;
Y -&gt; cY | &lambda;
W -&gt; aWc | Z
Z -&gt; bZ | &lambda;</pre>What is the language generated by this grammar?`,
    options: [
      { key: "a", text: "{ a^i b^j c^k | i, j, k >= 0, and i = j = k }" },
      { key: "b", text: "{ a^i b^j c^k | i, j, k >= 0, and i = j or i = k }" },
      { key: "c", text: "{ a^i b^j c^k | i, j, k >= 0, and i = j or j = k }" },
      { key: "d", text: "{ a^i b^j c^k | i, j, k >= 0, and i != j or i != k }" }
    ],
    answer: "b",
    solution: `$S \\to XY$ generates $L_1 = \\{a^n b^n c^m \\mid n, m \\ge 0\\}$ (so $i = j$).<br>$S \\to W$ generates $L_2 = \\{a^n b^m c^n \\mid n, m \\ge 0\\}$ (so $i = k$).<br>Thus $L = L_1 \\cup L_2 = \\{a^i b^j c^k \\mid i, j, k \\ge 0 \\text{ and } (i = j \\text{ or } i = k)\\}$.<br>Answer: (b).`
  },
  {
    id: 14020, displayId: "Q20", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the following grammar:<pre class="code-block">S -&gt; aSc | X
X -&gt; bXc | &lambda;</pre>What is the language generated by this grammar?`,
    options: [
      { key: "a", text: "{ a^i b^j c^k | i, j, k >= 0, and i + j = k }" },
      { key: "b", text: "{ a^i b^j c^k | i, j, k >= 0, and i = j + k }" },
      { key: "c", text: "{ a^i b^j c^k | i, j, k >= 0, and k = i - j }" },
      { key: "d", text: "None of the above" }
    ],
    answer: "a",
    solution: `$S$ generates $n$ $a$'s matched with $n$ $c$'s, and inside it $X$ generates $m$ $b$'s matched with $m$ $c$'s. Thus $L = \\{a^n b^m c^{n+m} \\mid n, m \\ge 0\\}$, i.e., $i + j = k$.<br>Answer: (a).`
  },
  {
    id: 14021, displayId: "Q21", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the following grammar:<pre class="code-block">S -&gt; AX | YC
A -&gt; aA | &lambda;
C -&gt; cC | &lambda;
X -&gt; bXc | &lambda;
Y -&gt; aYb | &lambda;</pre>$L(G)$ is:`,
    options: [
      { key: "a", text: "L(a*b*c*)" },
      { key: "b", text: "{a^n b^n c^n | n >= 0}" },
      { key: "c", text: "{a^i b^j c^k | i = j or j = k}" },
      { key: "d", text: "None of the above" }
    ],
    answer: "c",
    solution: `$S \\to AX$ gives $L_1 = \\{a^m b^n c^n\\}$ ($j = k$), and $S \\to YC$ gives $L_2 = \\{a^n b^n c^m\\}$ ($i = j$). So $L(G) = L_1 \\cup L_2 = \\{a^i b^j c^k \\mid i = j \\text{ or } j = k\\}$.<br>Answer: (c).`
  },
  {
    id: 14022, displayId: "Q22", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `What is the language of the grammar with the following production rules?<pre class="code-block">S -&gt; ASb | c
A -&gt; a</pre>`,
    options: [
      { key: "a", text: "{a^n c b^n | n ∈ N}" },
      { key: "b", text: "{xcb | x ∈ {a}*}" },
      { key: "c", text: "{acy | y ∈ {b}*}" },
      { key: "d", text: "All of the answers above are incorrect" }
    ],
    answer: "d",
    solution: `Simplifying gives $S \\to aSb \\mid c$, so $L = \\{a^n c b^n \\mid n \\ge 0\\}$. Because option (a) writes $n \\in \\mathbb{N}$ without specifying whether $0 \\in \\mathbb{N}$, the PDF marks (d) as correct.<br>Answer: (d).`
  },
  {
    id: 14023, displayId: "Q23", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Which language is generated by the grammar $G$ given by the productions?<pre class="code-block">S -&gt; aSa | aBa
B -&gt; bB | b</pre>`,
    options: [
      { key: "a", text: "L(G) = { a^n b^m a^n | n > 0, m > 0 }" },
      { key: "b", text: "L(G) = { a^n b^m a^n | n > 0, m < 0 }" },
      { key: "c", text: "L(G) = { b a^n b | n > 0, m > 0 }" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `$S$ wraps $B$ with $n \\ge 1$ matching $a$'s on each side, and $B$ produces $m \\ge 1$ $b$'s. Thus $L(G) = \\{a^n b^m a^n \\mid n > 0, m > 0\\}$.<br>Answer: (a).`
  },
  {
    id: 14024, displayId: "Q24", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the following grammar $G$:<pre class="code-block">S -&gt; aSbb | &lambda;</pre>The language generated by the above grammar is:`,
    options: [
      { key: "a", text: "L = {a^n b^n : n >= 0}" },
      { key: "b", text: "L = {a^n b^{2n} : n >= 0}" },
      { key: "c", text: "L = {a^m b^n : n >= 0}" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: `Each application of $S \\to aSbb$ adds one $a$ on the left and two $b$'s on the right, terminating with $\\lambda$. Thus $L = \\{a^n b^{2n} \\mid n \\ge 0\\}$.<br>Answer: (b).`
  },
  {
    id: 14025, displayId: "Q25", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `The language generated by the following grammar is:<pre class="code-block">S -&gt; 0S1 | C
C -&gt; 1C0 | &lambda;</pre>`,
    options: [
      { key: "a", text: "L1 = {0^n 1^m 0^m 1^n | n, m >= 0}" },
      { key: "b", text: "L1 = {0^m 1^{2n} 0^n 1^n | n, m >= 0}" },
      { key: "c", text: "L1 = {0^n 1^m 0^{2m} 1^n | n, m >= 0}" },
      { key: "d", text: "L = {0^n 1^n 1^m 0^m | n, m >= 0}" }
    ],
    answer: "a",
    solution: `$S$ generates $0^n C 1^n$ and $C$ generates $1^m 0^m$, giving $L = \\{0^n 1^m 0^m 1^n \\mid n, m \\ge 0\\}$.<br>Answer: (a).`
  },
  {
    id: 14026, displayId: "Q26", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the following grammar $G$ with start symbol $S$ over $\\Sigma = \\{a, b\\}$:<pre class="code-block">S -&gt; aSaa | B
B -&gt; bB | &lambda;</pre>The language generated by $G$ is:<br>$L_1 = \\{a^n b^n a^{2m} \\mid n, m \\ge 0\\}$, &nbsp; $L_2 = \\{a^n b^{2m} \\mid n, m \\ge 0\\}$,<br>$L_3 = \\{a^n b^m a^{2n} \\mid n, m \\ge 0\\}$, &nbsp; $L_4 = \\{a^n b^m a^{2m} \\mid n, m \\ge 0\\}$.`,
    options: [
      { key: "a", text: "L1" },
      { key: "b", text: "L2" },
      { key: "c", text: "L3" },
      { key: "d", text: "L4" }
    ],
    answer: "c",
    solution: `Each recursive step of $S$ adds $a$ on the left and $aa$ on the right; $B$ generates $b^m$ ($m \\ge 0$). Thus $L(G) = \\{a^n b^m a^{2n} \\mid n, m \\ge 0\\} = L_3$.<br>Answer: (c).`
  },
  {
    id: 14027, displayId: "Q27", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the following language:<br>$L = \\{a^k b^{2k} \\mid k \\ge 2\\}$<br>Which of the following grammars generates $L$?`,
    options: [
      { key: "a", text: "S -> aSbb | λ" },
      { key: "b", text: "S -> aSbb | abb" },
      { key: "c", text: "S -> aSbb | aabbbb" },
      { key: "d", text: "S -> aX | bbY,  X -> aX | λ,  Y -> bbY | λ" }
    ],
    answer: "c",
    solution: `(a) generates $k \\ge 0$. (b) generates $k \\ge 1$. (c) starts with base case <code>aabbbb</code> ($k = 2$) and adds $a$ and $bb$ together, giving $\\{a^k b^{2k} \\mid k \\ge 2\\}$. (d) generates $aa^* + bb(bb)^*$.<br>Answer: (c).`
  },
  {
    id: 14028, displayId: "Q28", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Which of the following grammars generates the language $L = \\{ab^n \\mid n \\ge 0\\} \\cup \\{(ba)^m \\mid m \\ge 0\\}$?`,
    options: [
      { key: "a", text: "S -> abS | baS | λ" },
      { key: "b", text: "S -> aX | bY,  X -> bX | λ,  Y -> baY | λ" },
      { key: "c", text: "S -> aX | baY,  X -> bX | λ,  Y -> baY | λ" },
      { key: "d", text: "None of the above" }
    ],
    answer: "d",
    solution: `(a) generates <code>abba</code>, which is not in $L$. (b) generates $ab^* + b(ba)^*$. (c) generates $ab^* + (ba)^+$, which is missing $\\lambda$.<br><em>Note:</em> In the PDF's handwritten solution for (b), <code>Y -&gt; baY | λ</code> was accidentally copied as <code>X -&gt; baY | λ</code>.<br>Answer: (d).`
  },
  {
    id: 14029, displayId: "Q29", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the grammar $G$ with productions:<pre class="code-block">S -&gt; aA | &lambda;
A -&gt; bS</pre>Which of the following languages is generated by $G$?`,
    options: [
      { key: "a", text: "L = {a^n b^n | n > 0}" },
      { key: "b", text: "L = {a^n b^m | n > 0, m > 0}" },
      { key: "c", text: "L = {(ab)^n | n >= 0}" },
      { key: "d", text: "L = {(ab)^n | n > 0}" }
    ],
    answer: "c",
    solution: `Substituting $A$ gives $S \\to abS \\mid \\lambda$, so $L = \\{(ab)^n \\mid n \\ge 0\\}$.<br>Answer: (c).`
  },
  {
    id: 14030, displayId: "Q30", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Which language is generated by the grammar $G$ given by the productions?<pre class="code-block">S -&gt; aSdd | A
A -&gt; bAc | bc</pre>`,
    options: [
      { key: "a", text: "L(G) = { a^n b^m c^m d^{2n} | n >= 0, m > 0 }" },
      { key: "b", text: "L(G) = { a^m b^m c^n d^{2n} | n >= 0, m > 0 }" },
      { key: "c", text: "L(G) = { a^i b^m c^m d^{2n} | i > 0, n >= 0, m > 0 }" },
      { key: "d", text: "L(G) = { a^n b^i c^j d^{2n} | n >= 0, i > 0, j > 0 }" }
    ],
    answer: "a",
    solution: `$S$ produces $a^n A d^{2n}$ ($n \\ge 0$) and $A$ produces $b^m c^m$ ($m > 0$). So $L(G) = \\{a^n b^m c^m d^{2n} \\mid n \\ge 0, m > 0\\}$.<br>Answer: (a).`
  },
  {
    id: 14031, displayId: "Q31", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the following grammar $G$ with start symbol $S$ over $\\Sigma = \\{a, b\\}$:<pre class="code-block">S -&gt; aXa | bXb | a | b
X -&gt; aX | bX | &lambda;</pre>The language generated by $G$ is:`,
    options: [
      { key: "a", text: "All strings that start and end with the same symbol." },
      { key: "b", text: "All nonempty strings that start and end with different symbols." },
      { key: "c", text: "All nonempty strings that start and end with the same symbol." },
      { key: "d", text: "None of the above." }
    ],
    answer: "c",
    solution: `$X$ generates $(a+b)^*$, so $L = a(a+b)^*a + b(a+b)^*b + a + b$, which is all nonempty strings that start and end with the same symbol (excludes $\\lambda$).<br>Answer: (c).`
  },
  {
    id: 14032, displayId: "Q32", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `The language generated by the following grammar is:<pre class="code-block">S -&gt; aB | bA
A -&gt; a | aS | bAA
B -&gt; b | bS | aBB</pre>`,
    options: [
      { key: "a", text: "Strings contain equal number of a's and equal number of b's." },
      { key: "b", text: "Strings contain odd number of a's and odd number of b's." },
      { key: "c", text: "Strings contain odd number of a's and even number of b's." },
      { key: "d", text: "Strings contain even number of a's and even number of b's." }
    ],
    answer: "a",
    solution: `$A$ generates strings with one more $a$ than $b$, and $B$ generates strings with one more $b$ than $a$. Thus $S \\to aB \\mid bA$ generates all non-empty strings with equal numbers of $a$'s and $b$'s.<br>Answer: (a).`
  },
  {
    id: 14033, displayId: "Q33", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the following grammar:<pre class="code-block">S -&gt; 0S0 | 0S1 | 1S0 | 1S1 | 0</pre>What is the language generated by this grammar?`,
    options: [
      { key: "a", text: "{w ∈ {0, 1}* | the length of w is odd}" },
      { key: "b", text: "{w ∈ {0, 1}* | the length of w is odd and the middle symbol is 0}" },
      { key: "c", text: "{w ∈ {0, 1}* | the length of w is odd and the middle symbol is 1}" },
      { key: "d", text: "{w ∈ {0, 1}* | w contains 0 in middle}" }
    ],
    answer: "b",
    solution: `Each recursive production adds one terminal on the left and one on the right, and the base case puts <code>0</code> in the middle. Thus $|w| = 2n+1$ (odd) with middle symbol <code>0</code>.<br>Answer: (b).`
  },
  {
    id: 14034, displayId: "Q34", subject: "Theory of Computation", topic: "Regular Languages & Grammars", type: "MCQ", marks: 1,
    question: `Consider the following grammar $G$ with start symbol $S$ over $\\Sigma = \\{a, b\\}$:<pre class="code-block">S -&gt; Aa | MS | SMA
A -&gt; Aa | &lambda;
M -&gt; &lambda; | MM | bMa | aMb</pre>The language generated by $G$ is:`,
    options: [
      { key: "a", text: "All strings with more a's than b's." },
      { key: "b", text: "All strings with one more a than b's." },
      { key: "c", text: "All strings with more b's than a's." },
      { key: "d", text: "All strings with equal a's and b's." }
    ],
    answer: "a",
    solution: `$M$ generates all strings with equal numbers of $a$'s and $b$'s, and $A$ generates $a^*$. Since $S$ starts with $Aa$ (at least one extra $a$) and can prepend balanced strings or append $MA$, $L(G)$ is the set of all strings with strictly more $a$'s than $b$'s.<br>Answer: (a).`
  },
  {
    id: 14035, displayId: "Q35", subject: "Theory of Computation", topic: "Regular Expressions", type: "NAT", marks: 1,
    question: `How many of the following are true?<br>(i) $baa \\in a^*b^*a^*b^*$<br>(ii) $b^*a^* \\cap a^*b^* = a^* \\cup b^*$<br>(iii) $a^*b^* \\cap c^*d^* = \\emptyset$<br>(iv) $abcd \\in (a(cd)^*b)^*$`,
    answer: "2",
    solution: `&bull; (i) <strong>True:</strong> $a^0 b^1 a^2 b^0 = baa$.<br>&bull; (ii) <strong>True:</strong> A string cannot have both all $a$'s after $b$'s and all $b$'s after $a$'s unless it contains only $a$'s or only $b$'s ($a^* \\cup b^*$).<br>&bull; (iii) <strong>False:</strong> $a^*b^* \\cap c^*d^* = \\{\\lambda\\} \\ne \\emptyset$.<br>&bull; (iv) <strong>False:</strong> Every <code>a</code> must be followed by $(cd)^*b$, so <code>abcd</code> cannot be generated.<br>Hence <strong>2</strong> statements are true.<br>Answer: 2.`
  },
  {
    id: 14036, displayId: "Q36", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Determine whether the strings <code>1001</code> and <code>110</code> belong to the languages described by the following regular expressions (in order):<br>1. $10^*1^*$ &nbsp;&nbsp; 2. $(10)^* + (1)^*$ &nbsp;&nbsp; 3. $(00)^*1^*(01)^*1$ &nbsp;&nbsp; 4. $(00)^*1^*(01)1$ &nbsp;&nbsp; 5. $0^*(10+1)^*$`,
    options: [
      { key: "a", text: "(i) only: For 1001 : T, F, F, F, F" },
      { key: "b", text: "(ii) only: For 110 : F, F, F, F, T" },
      { key: "c", text: "Both (i) and (ii)" },
      { key: "d", text: "Neither (i) nor (ii)" }
    ],
    answer: "c",
    solution: `For <code>1001</code>: $10^2 1^1$ matches (1) &rarr; T; fails (2), (3), (4), (5) &rarr; <strong>T, F, F, F, F</strong>.<br>For <code>110</code>: fails (1), (2), (3), (4); matches (5) as $0^0(1)(10)$ &rarr; <strong>F, F, F, F, T</strong>.<br>Both (i) and (ii) are correct.<br>Answer: (c).`
  },
  {
    id: 14037, displayId: "Q37", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Which of the following is NOT in the set of strings denoted by the regular expression $R = (a^*bc^*)^*$?`,
    options: [
      { key: "a", text: "aabc" },
      { key: "b", text: "bacd" },
      { key: "c", text: "abcbc" },
      { key: "d", text: "babbc" }
    ],
    answer: "b",
    solution: `<code>bacd</code> contains the symbol <code>d</code> which is not in the alphabet $\\{a, b, c\\}$ of $R$ (and has <code>a</code> before <code>c</code> without a <code>b</code> between them).<br>Answer: (b).`
  },
  {
    id: 14038, displayId: "Q38", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Which of the following strings are generated by the regular expression $(ab)^* \\cdot \\lambda \\cdot (a + b + \\emptyset) \\cdot ba$?<br>(i) $\\lambda$ &nbsp;&nbsp; (ii) <code>aba</code> &nbsp;&nbsp; (iii) <code>ababba</code> &nbsp;&nbsp; (iv) <code>abababa</code>`,
    options: [
      { key: "a", text: "ii, iii and iv only" },
      { key: "b", text: "ii and iv only" },
      { key: "c", text: "i and ii only" },
      { key: "d", text: "All the above" }
    ],
    answer: "b",
    solution: `The expression simplifies to $(ab)^*(a+b)ba$.<br>&bull; (i) $\\lambda$: cannot be generated (min length 3).<br>&bull; (ii) <code>aba</code>: $(ab)^0(a)(ba)$. Valid.<br>&bull; (iii) <code>ababba</code>: length is even (6), whereas all strings in this language have odd length ($2k+3$). Invalid.<br>&bull; (iv) <code>abababa</code>: $(ab)^2(a)(ba)$. Valid.<br>Answer: (b).`
  },
  {
    id: 14039, displayId: "Q39", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Which of the following strings is a member of the language described by the regular expression $(a^*ba^*ba^*ba^*)^*$?`,
    options: [
      { key: "a", text: "bbbb" },
      { key: "b", text: "bbaaabb" },
      { key: "c", text: "bbaaabbbabb" },
      { key: "d", text: "bbabbbab" }
    ],
    answer: "d",
    solution: `The regular expression generates all strings where the number of $b$'s is a multiple of 3.<br>&bull; (a) <code>bbbb</code>: 4 $b$'s.<br>&bull; (b) <code>bbaaabb</code>: 4 $b$'s.<br>&bull; (c) <code>bbaaabbbabb</code>: 7 $b$'s.<br>&bull; (d) <code>bbabbbab</code>: 6 $b$'s (multiple of 3) &mdash; valid.<br>Answer: (d).`
  },
  {
    id: 14040, displayId: "Q40", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Someone has asserted that the following two regular expressions describe the same language: $R_1 = ((ab^*a) + (ba^*b))^*$ and $R_2 = ((ab^*a) + b^*)^*$. Which of the following strings is contained in one of the languages but not in the other?`,
    options: [
      { key: "a", text: "ababab" },
      { key: "b", text: "bbbbbb" },
      { key: "c", text: "abba" },
      { key: "d", text: "bbabba" }
    ],
    answer: "a",
    solution: `$R_1$ generates <code>ababab</code> as $(aba)(bab)$. However, $R_2$ cannot generate <code>ababab</code> because every <code>a</code> must be paired via $ab^*a$ (with only $b$'s between them), so the substring <code>aba</code> followed by <code>bab</code> cannot be partitioned.<br>Answer: (a).`
  },
  {
    id: 14041, displayId: "Q41", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `The regular expression $b^*ab^*ab^*ab^*$ represents the language:`,
    options: [
      { key: "a", text: "L = {w : w ∈ Σ*, n_a(w) = 3}" },
      { key: "b", text: "L = {w : w ∈ Σ*, n_a(w) <= 3}" },
      { key: "c", text: "L = {w : w ∈ Σ*, n_a(w) >= 3}" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: `There are exactly three literal <code>a</code>'s surrounded by any number of <code>b</code>'s, so $n_a(w) = 3$.<br>Answer: (a).`
  },
  {
    id: 14042, displayId: "Q42", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `The regular expression $b^* + b^*ab^* + b^*ab^*ab^*$ represents the language:`,
    options: [
      { key: "a", text: "L = {w : w ∈ Σ*, n_a(w) = 2}" },
      { key: "b", text: "L = {w : w ∈ Σ*, n_a(w) <= 2}" },
      { key: "c", text: "L = {w : w ∈ Σ*, n_a(w) >= 2}" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: `The three terms represent 0, 1, and 2 occurrences of <code>a</code>, respectively. Thus $n_a(w) \\le 2$.<br>Answer: (b).`
  },
  {
    id: 14043, displayId: "Q43", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Which of the following pairs of regular expressions are equivalent?<br>I. $(01 + 0)^*0 \\iff 0(10 + 0)^*$<br>II. $0(120)^*12 \\iff 01(201)^*2$<br>III. $\\emptyset^* \\iff \\lambda^*$<br>IV. $(0^*1^*)^* \\iff (1^*0^*)^*$`,
    options: [
      { key: "a", text: "I, III and IV only" },
      { key: "b", text: "II and III only" },
      { key: "c", text: "II, III and IV only" },
      { key: "d", text: "All the above" }
    ],
    answer: "d",
    solution: `All four are standard regular expression identities:<br>I. By shifting identity $(PQ)^*P = P(QP)^*$.<br>II. $0(120)^*12 = 01(201)^*2$ by shifting.<br>III. $\\emptyset^* = \\{\\lambda\\} = \\lambda^*$.<br>IV. Both equal $(0+1)^*$.<br>Answer: (d).`
  },
  {
    id: 14044, displayId: "Q44", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Regular expression $r = (aa^*b)^*(aa^* + \\lambda)$ is equivalent to:<br>(I) $(ab)^*(a + \\lambda)$ &nbsp;&nbsp; (II) $a^*(ab)^*$<br>(III) $(b + ba)^*$ &nbsp;&nbsp; (IV) $(a + ab)^*$ &nbsp;&nbsp; (V) $(aa^*b)^*$`,
    options: [
      { key: "a", text: "IV and V" },
      { key: "b", text: "I, II and III" },
      { key: "c", text: "II, IV and V" },
      { key: "d", text: "IV only" }
    ],
    answer: "d",
    solution: `$r$ generates all strings where every $b$ is preceded by at least one $a$ (no <code>bb</code> and does not start with <code>b</code>).<br>&bull; (I) rejects <code>aaa</code>.<br>&bull; (II) rejects <code>abaaa</code>.<br>&bull; (III) generates <code>b</code>, which $r$ does not.<br>&bull; (IV) $(a+ab)^*$ is equivalent to $r$.<br>&bull; (V) cannot end with <code>a</code> (rejects <code>a</code>, <code>abaa</code>).<br>Answer: (d).`
  },
  {
    id: 14045, displayId: "Q45", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Identify the pairs of regular expressions that are equivalent:<br>(I) $(ab)^+$ and $(ab)^*ab$<br>(II) $ab^*$ and $(ab)^*$<br>(III) $(a \\mid b^+)$ and $(a \\mid (b)^+)$<br>(IV) $(a^+)^*$ and $a^+$<br>(V) $a^*a(ba^*a)^*$ and $(a + ab)^*a$`,
    options: [
      { key: "a", text: "I, II and III only" },
      { key: "b", text: "I and III only" },
      { key: "c", text: "I, III and V only" },
      { key: "d", text: "All are equivalent" }
    ],
    answer: "c",
    solution: `&bull; (I) True: $A^+ = A^*A$.<br>&bull; (II) False: <code>abb</code> is in $ab^*$ but not $(ab)^*$.<br>&bull; (III) True.<br>&bull; (IV) False: $\\lambda$ is in $(a^+)^*$ but not $a^+$.<br>&bull; (V) True: both represent all strings ending in <code>a</code> with no <code>bb</code>.<br>Answer: (c).`
  }
];
