window.TOC_REGULAR_5 = [
  {
    id: 14201, displayId: "Q181", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `Given that $L$ is regular and:<br>$L_1 = \\{wx : w \\in \\Sigma^* \\text{ and } x \\in L\\}$<br>$L_2 = \\{w : wx \\in L \\text{ and } |w| = |x|\\}$<br>$L_3 = \\{w : wx \\in L_1 \\text{ for some } x \\in L_2\\}$<br>Which of the above languages is/are regular?`,
    options: [
      { key: "a", text: "L1, L2 only" },
      { key: "b", text: "L2, L3 only" },
      { key: "c", text: "L1, L3 only" },
      { key: "d", text: "All are regular" }
    ],
    answer: "d",
    solution: `&bull; $L_1 = \\Sigma^* L$ (concatenation of regular languages) &rarr; regular.<br>&bull; $L_2 = \\text{Half}(L)$ (half-length prefix of regular language) &rarr; regular.<br>&bull; $L_3 = L_1 / L_2$ (right quotient of regular languages) &rarr; regular.<br>Answer: (d).`
  },
  {
    id: 14202, displayId: "Q182", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `Which of the following statements is/are true?<br>I. If $A$ is non-regular and $B \\subseteq A$, then $B$ must be non-regular.<br>II. If $(L_1 \\cdot L_2 \\cup L_3)$ is regular, $L_3$ is regular, and $\\overline{L_2}$ is regular, then $L_1$ must be regular.`,
    options: [
      { key: "a", text: "I only" },
      { key: "b", text: "II only" },
      { key: "c", text: "Both" },
      { key: "d", text: "Neither I nor II" }
    ],
    answer: "d",
    solution: `&bull; I is false: $B = \\{\\lambda\\}$ (regular) is a subset of $A = \\{a^nb^n\\}$ (non-regular).<br>&bull; II is false: take $L_1 = \\{a^nb^n\\}$, $L_2 = \\emptyset$ (regular), $L_3 = a^*$ (regular). Then $L_1L_2 \\cup L_3 = a^*$ is regular, yet $L_1$ is non-regular.<br>Answer: (d).`
  },
  {
    id: 14203, displayId: "Q183", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `Select the correct statement(s):<br>1. A DFA with $n$ states must accept at least one string of length greater than $n$.<br>2. A DFA with $n$ states that accepts an infinite language must accept at least one string $x$ such that $2n < |x| \\le 3n$.<br>3. If $R$ is regular and $L \\cup R$ is regular, then $L$ must be regular.<br>4. If $F$ is finite and $L - F$ is regular, then $L$ must be regular.`,
    options: [
      { key: "a", text: "2 only" },
      { key: "b", text: "1 and 3 only" },
      { key: "c", text: "2 and 4 only" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: `&bull; (1) False: a DFA accepting only $\\lambda$ has no string of length &gt; $n$.<br>&bull; (2) True (pumping property of infinite DFAs).<br>&bull; (3) False: $L = \\{a^nb^n\\}, R = a^*b^* \\implies L \\cup R = a^*b^*$ (regular).<br>&bull; (4) True: $L = (L - F) \\cup (L \\cap F)$, a union of a regular language and a finite language, so $L$ is regular.<br>Answer: (c).`
  },
  {
    id: 14204, displayId: "Q184", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `Which of the following is/are correct?<br>S1: Let $r_1$ and $r_2$ be two regular expressions. Then $L((r_1 + r_2)^*) = L((r_1^*r_2^*)^*)$.<br>S2: Let $L_4 = L_1 \\cdot L_2 \\cdot L_3$. If $L_1$ and $L_2$ are regular and $L_3$ is not regular, it is possible that $L_4$ is regular.`,
    options: [
      { key: "a", text: "Only S1" },
      { key: "b", text: "Only S2" },
      { key: "c", text: "Both S1 & S2" },
      { key: "d", text: "Neither S1 nor S2" }
    ],
    answer: "c",
    solution: `&bull; S1 is true: standard regular expression identity.<br>&bull; S2 is true: if $L_1 = \\emptyset$, then $L_4 = \\emptyset$, which is regular regardless of $L_3$.<br>Answer: (c).`
  },
  {
    id: 14205, displayId: "Q185", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `Which of the following is/are correct?<br>S1: If $L_1 \\subseteq L \\subseteq L_2$ where $L_1$ and $L_2$ are regular, then $L$ must be regular.<br>S2: $\\{w = xyzy \\mid x, y, z \\in \\{0, 1\\}^+\\}$ is regular.`,
    options: [
      { key: "a", text: "Only S1" },
      { key: "b", text: "Only S2" },
      { key: "c", text: "Both S1 & S2" },
      { key: "d", text: "Neither S1 nor S2" }
    ],
    answer: "b",
    solution: `&bull; S1 is false: $\\emptyset \\subseteq \\{a^nb^n\\} \\subseteq (a+b)^*$.<br>&bull; S2 is true: taking $|y| = 1$ gives $(0+1)^+ 0 (0+1)^+ 0 + (0+1)^+ 1 (0+1)^+ 1$, which is regular.<br>Answer: (b).`
  },
  {
    id: 14206, displayId: "Q186", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `Which of the following statements is/are correct?<br>S1: $(\\emptyset^* \\cdot \\emptyset)^* \\cdot \\emptyset^* = \\emptyset$<br>S2: $\\{xyx^R \\mid x, y \\in \\{a, b\\}^+\\}$ is regular.`,
    options: [
      { key: "a", text: "Only S1" },
      { key: "b", text: "Only S2" },
      { key: "c", text: "Both S1 & S2" },
      { key: "d", text: "Neither S1 nor S2" }
    ],
    answer: "b",
    solution: `&bull; S1 is false: $(\\lambda \\cdot \\emptyset)^* \\cdot \\lambda = \\emptyset^* \\cdot \\lambda = \\{\\lambda\\} \\ne \\emptyset$.<br>&bull; S2 is true: taking $|x| = 1$ gives $a(a+b)^+a + b(a+b)^+b$, which is regular.<br>Answer: (b).`
  },
  {
    id: 14207, displayId: "Q187", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `Which of the following statements is/are correct?<br>S1: If $L_1 \\cdot L_2$ is regular, then at least one of $L_1$ or $L_2$ is regular.<br>S2: If $L_1 \\cdot L_2$ is non-regular, then at least one of $L_1$ or $L_2$ is non-regular.`,
    options: [
      { key: "a", text: "Only S1" },
      { key: "b", text: "Only S2" },
      { key: "c", text: "Both S1 & S2" },
      { key: "d", text: "None of them" }
    ],
    answer: "b",
    solution: `&bull; S1 is false: take $L_1 = \\{a^p : p \\text{ prime}\\}$ and $L_2 = \\{a^q : q \\text{ not prime}\\}$; their concatenation is $aa^+$, which is regular.<br>&bull; S2 is true: contrapositive of closure of regular languages under concatenation.<br>Answer: (b).`
  },
  {
    id: 14208, displayId: "Q188", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `Select the correct statement:`,
    options: [
      { key: "a", text: "If L1 is regular and L2 ⊆ L1, then L2 is regular as well." },
      { key: "b", text: "If L1 is regular and L2 is not regular, then L1 ∪ L2 is not regular." },
      { key: "c", text: "If L1 is regular and L1 ∪ L2 is not regular, then L2 is not regular." },
      { key: "d", text: "If L1 is regular and L2 is not regular, then L1 ∩ L2 is not regular." }
    ],
    answer: "c",
    solution: `If $L_2$ were regular, then since $L_1$ is regular, $L_1 \\cup L_2$ would be regular (closure under union) &mdash; contradiction. Counterexamples: (a) $\\{a^nb^n\\} \\subseteq a^*b^*$; (b) $a^*b^* \\cup \\{a^nb^n\\} = a^*b^*$; (d) $\\emptyset \\cap \\{a^nb^n\\} = \\emptyset$.<br>Answer: (c).`
  },
  {
    id: 14209, displayId: "Q189", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `Select the correct statements:<br>(1) $L_1 = L_2$ if and only if $L_1^* = L_2^*$<br>(2) For any languages $L_1, L_2, L_3$: $L_1(L_2 \\cap L_3) \\subseteq (L_1L_2) \\cap (L_1L_3)$<br>(3) For any languages $L_1, L_2, L_3$: $(L_1L_2) \\cap (L_1L_3) \\subseteq L_1(L_2 \\cap L_3)$`,
    options: [
      { key: "a", text: "1 and 3" },
      { key: "b", text: "2 and 3" },
      { key: "c", text: "2 only" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: `&bull; (1) False: $L_1 = \\emptyset, L_2 = \\{\\lambda\\} \\implies L_1^* = L_2^* = \\{\\lambda\\}$ but $L_1 \\ne L_2$.<br>&bull; (2) True.<br>&bull; (3) False: $L_1 = \\{ba, b\\}, L_2 = \\{ab, a\\}, L_3 = \\{b, \\lambda\\}$. Then <code>bab</code> is in $(L_1L_2) \\cap (L_1L_3)$ but not in $L_1(L_2 \\cap L_3)$.<br>Answer: (c).`
  },
  {
    id: 14210, displayId: "Q190", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `Consider the following statements:<br>1. An infinite language can have an infinite complement.<br>2. All infinite languages have infinite complements.<br>3. The union of infinitely many regular languages is always regular.<br>Which of the above statements is/are true?`,
    options: [
      { key: "a", text: "1 only" },
      { key: "b", text: "1 and 2 only" },
      { key: "c", text: "1 and 3 only" },
      { key: "d", text: "2 and 3 only" }
    ],
    answer: "a",
    solution: `&bull; (1) True: $L = a(a+b)^*$ and $\\overline{L} = \\{\\lambda\\} \\cup b(a+b)^*$ are both infinite.<br>&bull; (2) False: $\\Sigma^*$ is infinite with complement $\\emptyset$ (finite).<br>&bull; (3) False: $\\bigcup_{n \\ge 1} \\{a^nb^n\\}$ is non-regular.<br>Answer: (a).`
  },
  {
    id: 14211, displayId: "Q191", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `Consider the following statements:<br>1. If $L$ is regular, then so is $\\{xx : x \\in L\\}$.<br>2. If $L$ is regular, then so is $\\{xy : x, y \\in L\\}$.<br>3. Let $A = \\{1^{2^p} : p \\text{ is prime}\\}$. Then $A^*$ is regular.<br>Which of the above statements are true?`,
    options: [
      { key: "a", text: "1 only" },
      { key: "b", text: "1 and 2 only" },
      { key: "c", text: "1 and 3 only" },
      { key: "d", text: "2 and 3 only" }
    ],
    answer: "d",
    solution: `&bull; (1) False: for $L = (a+b)^*$, $\\{xx\\}$ is non-regular.<br>&bull; (2) True: concatenation $L \\cdot L$ of regular languages is regular.<br>&bull; (3) True: $A$ contains $1^4$ and $1^8$, so $A^* = (1^4)^*$ is regular.<br>Answer: (d).`
  },
  {
    id: 14212, displayId: "Q192", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `Select the correct statements:<br>S1: If $L_1$ and $L_2$ are non-regular, then $L_1 \\cup L_2$ is also non-regular.<br>S2: If $L_1$ is non-regular and $L_2$ is regular, then $L_1 \\cdot L_2$ may be regular.<br>S3: If $L_1 \\cup L_2$ and $L_2$ are regular, then $L_1$ may not be regular.`,
    options: [
      { key: "a", text: "S1 and S2 only" },
      { key: "b", text: "S2 and S3 only" },
      { key: "c", text: "S1 and S3 only" },
      { key: "d", text: "All the above" }
    ],
    answer: "b",
    solution: `&bull; S1 is false: $\\{a^mb^n : m \\ge n\\} \\cup \\{a^mb^n : n \\ge m\\} = a^*b^*$ (regular).<br>&bull; S2 is true: $L_2 = \\emptyset \\implies L_1L_2 = \\emptyset$ (regular).<br>&bull; S3 is true: $L_1 = \\{a^nb^n\\}, L_2 = a^*b^*$.<br>Answer: (b).`
  },
  {
    id: 14213, displayId: "Q194", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `Let $L_1$ and $L_2$ be two languages over $\\Sigma$ such that $L_1 \\cdot L_2$ is non-regular. Which of the following statements is NOT always true?`,
    options: [
      { key: "a", text: "L1 complement is not regular." },
      { key: "b", text: "L1 ∪ L1 complement is regular." },
      { key: "c", text: "L1, L2 ⊆ Σ*" },
      { key: "d", text: "L1 ∪ L2 contains infinitely many strings." }
    ],
    answer: "a",
    solution: `Take $L_1 = a^*b^*$ (regular) and $L_2 = \\{a^nb^n\\}$ (non-regular). Then $L_1L_2$ is non-regular, yet $\\overline{L_1}$ is regular. So (a) is not always true.<br>Answer: (a).`
  },
  {
    id: 14214, displayId: "Q195", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `Let $L = 01^* + 10^*$. Which of the following is a regular expression for $L^R$ (reverse of $L$)?`,
    options: [
      { key: "a", text: "0*1 + 1*0" },
      { key: "b", text: "1*0 + 01*" },
      { key: "c", text: "1*0 + 0*1" },
      { key: "d", text: "(10)* + (01)*" }
    ],
    answer: "c",
    solution: `$L^R = (01^*)^R + (10^*)^R = 1^*0 + 0^*1$. (Note: (a) and (c) are mathematically identical; the PDF key is (c).)<br>Answer: (c).`
  },
  {
    id: 14215, displayId: "Q196", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `The set of non-regular languages is closed under which of the following operations?`,
    options: [
      { key: "a", text: "Complement" },
      { key: "b", text: "Union" },
      { key: "c", text: "Intersection" },
      { key: "d", text: "Concatenation" }
    ],
    answer: "a",
    solution: `If $\\overline{L}$ were regular, then $L = \\overline{\\overline{L}}$ would be regular &mdash; contradiction. Thus non-regular languages are closed under complement (and not under union, intersection, or concatenation).<br>Answer: (a).`
  },
  {
    id: 14216, displayId: "Q198", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `The right quotient is defined as $L_1 / L_2 = \\{x : y \\in L_2, xy \\in L_1\\}$. If $L_1 = L(a^*ba^+)$ and $L_2 = \\{aba^*\\}$, what is $L_1 / L_2$?`,
    options: [
      { key: "a", text: "a*" },
      { key: "b", text: "a+" },
      { key: "c", text: "a*b" },
      { key: "d", text: "a+b" }
    ],
    answer: "a",
    solution: `A string $x$ satisfies $x \\cdot aba^k \\in a^*ba^+$ iff $x \\in a^*$ (note $x = \\lambda$ works with $y = aba$). Therefore $L_1 / L_2 = a^*$.<br>Answer: (a).`
  },
  {
    id: 14217, displayId: "Q199", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `Which of the following strings is NOT in the Kleene closure of the language $\\{abb, ba, bba\\}$?`,
    options: [
      { key: "a", text: "abbbabbaabb" },
      { key: "b", text: "abbbba" },
      { key: "c", text: "abbbbababb" },
      { key: "d", text: "abbbabbababbaba" }
    ],
    answer: "c",
    solution: `&bull; (a) <code>abb · ba · bba · abb</code> (in $L^*$).<br>&bull; (b) <code>abb · bba</code> (in $L^*$).<br>&bull; (c) <code>abbbbababb</code> cannot be partitioned into $\\{abb, ba, bba\\}$.<br>Answer: (c).`
  },
  {
    id: 14218, displayId: "Q200", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `Let $L_1 = \\{a, ab, c, d, \\lambda\\}$, $L_2 = \\{d\\}$, and $L_3 = L_1 \\cdot L_2$. Which string is NOT in $L_3$?`,
    options: [
      { key: "a", text: "a" },
      { key: "b", text: "abd" },
      { key: "c", text: "cd" },
      { key: "d", text: "d" }
    ],
    answer: "a",
    solution: `$L_3 = \\{ad, abd, cd, dd, d\\}$. Every string ends with <code>d</code>, so <code>a</code> is not in $L_3$.<br>Answer: (a).`
  },
  {
    id: 14219, displayId: "Q201", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `If $L = \\{001, 1101, 101\\}$, then $\\text{Prefix}(L)$ is:`,
    options: [
      { key: "a", text: "{λ, 0, 00, 001, 1, 11, 110, 1101, 1, 10, 101}" },
      { key: "b", text: "{λ, 0, 00, 001, 1, 11, 110, 1101, 10, 101}" },
      { key: "c", text: "{λ, 1, 01, 001, 101, 1101}" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `Taking the union of prefixes of <code>001</code>, <code>1101</code>, and <code>101</code> (without duplicating <code>1</code>) gives $\\{\\lambda, 0, 00, 001, 1, 11, 110, 1101, 10, 101\\}$.<br>Answer: (b).`
  },
  {
    id: 14220, displayId: "Q202", subject: "Theory of Computation", topic: "Closure Properties", type: "MCQ", marks: 1,
    question: `If $L = \\{001, 1101, 101\\}$, then $\\text{Suffix}(L)$ is:`,
    options: [
      { key: "a", text: "{λ, 0, 00, 001, 1, 11, 110, 1101, 1, 10, 101}" },
      { key: "b", text: "{λ, 1, 01, 001, 101, 1101, 10, 110}" },
      { key: "c", text: "{λ, 1, 01, 001, 101, 1101}" },
      { key: "d", text: "None of the above" }
    ],
    answer: "c",
    solution: `Union of suffixes of <code>001</code>, <code>1101</code>, and <code>101</code> is $\\{\\lambda, 1, 01, 001, 101, 1101\\}$.<br>Answer: (c).`
  },
  {
    id: 14221, displayId: "Q203", subject: "Theory of Computation", topic: "Regular Grammars", type: "MCQ", marks: 1,
    question: `Consider the following NFA (start: <code>S</code>, final: <code>B</code>):<pre class="code-block">-&gt; S --(1)--&gt; S,  S --(0)--&gt; A
   A --(1)--&gt; A,  A --(0)--&gt; (B),  A --(0)--&gt; C
  (B) --(0)--&gt; C
   C --(1)--&gt; (B), C --(0)--&gt; C</pre>Which grammar generates the language accepted by this NFA?`,
    options: [
      { key: "a", text: "S -> 1S|0A, A -> 1A|0B|0C, B -> 0C, C -> 1B|0C" },
      { key: "b", text: "S -> 1S|0A, A -> 1A|0B, B -> 0C|λ, C -> 1B|0C" },
      { key: "c", text: "S -> 1S|0A, A -> 1A|0B|0C, B -> 0C|λ, C -> 1B|0C|λ" },
      { key: "d", text: "S -> 1S|0A, A -> 1A|0B|0C, B -> 0C|λ, C -> 1B|0C" }
    ],
    answer: "d",
    solution: `Translating each transition directly and adding $\\lambda$ only for accepting state <code>B</code> gives option (d).<br>Answer: (d).`
  },
  {
    id: 14222, displayId: "Q204", subject: "Theory of Computation", topic: "Regular Grammars", type: "MCQ", marks: 1,
    question: `Consider the following NFA (start: <code>q0</code>, final: <code>q1</code>):<pre class="code-block">-&gt; q0 --(a)--&gt; q0,  q0 --(b)--&gt; (q1)
  (q1) --(a)--&gt; q2
   q2 --(b)--&gt; (q1)</pre>Which regular grammar corresponds to this NFA (with $S=q_0, A=q_1, B=q_2$)?`,
    options: [
      { key: "a", text: "S -> bA | aS,  A -> aB | λ,  B -> bA" },
      { key: "b", text: "S -> bA | aS,  A -> bB | λ,  B -> bA" },
      { key: "c", text: "S -> Ba,       A -> aB | λ,  B -> bA" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: `Translating states directly: $S \\to aS \\mid bA$, $A \\to aB \\mid \\lambda$ (accepting), and $B \\to bA$.<br>Answer: (a).`
  },
  {
    id: 14223, displayId: "Q205", subject: "Theory of Computation", topic: "Regular Grammars", type: "MCQ", marks: 1,
    question: `Consider the NFA $M$ accepting $(10)^*$ (start &amp; final: <code>q0</code>; <code>q0 --1--&gt; q1 --0--&gt; q0</code>). Which of the following is a <strong>left-linear</strong> grammar for $L(M)$?`,
    options: [
      { key: "a", text: "S -> 1S0 | λ" },
      { key: "b", text: "S -> 10S | λ" },
      { key: "c", text: "S -> 1A | λ,  A -> 0S" },
      { key: "d", text: "S -> A0 | λ,  A -> S1" }
    ],
    answer: "d",
    solution: `(a) is context-free, not regular. (b) and (c) are right-linear. (d) $S \\to A0 \\mid \\lambda, A \\to S1$ is left-linear and generates $(10)^*$.<br>Answer: (d).`
  },
  {
    id: 14224, displayId: "Q206", subject: "Theory of Computation", topic: "Regular Grammars", type: "NAT", marks: 1,
    question: `How many of the following statement(s) is/are true?<br>(i) $G = (\\{S\\}, \\{a\\}, S, \\{S \\to Saaa \\mid aS \\mid a\\})$ generates a non-regular language.<br>(ii) $G = (\\{S\\}, \\{a\\}, S, \\{S \\to aSSa \\mid aS \\mid a\\})$ generates a regular language.<br>(iii) $G = (\\{S\\}, \\{a, b\\}, S, \\{S \\to bSb \\mid aSa \\mid a \\mid b\\})$ generates a regular language.<br>(iv) $G = (\\{S\\}, \\{a, b\\}, S, \\{S \\to bSa \\mid \\lambda \\mid a\\})$ generates a non-regular language.`,
    answer: "2",
    solution: `&bull; (i) False: generates $a^+$ (regular).<br>&bull; (ii) True: generates $a^+$ (regular).<br>&bull; (iii) False: odd-length palindromes (non-regular CFL).<br>&bull; (iv) True: $\\{b^na^n\\} \\cup \\{b^na^{n+1}\\}$ (non-regular CFL).<br>Thus <strong>2</strong> statements are true.<br>Answer: 2.`
  },
  {
    id: 14225, displayId: "Q207", subject: "Theory of Computation", topic: "Regular Grammars", type: "MCQ", marks: 1,
    question: `Consider grammar $G$:<pre class="code-block">S -&gt; abA
A -&gt; baB
B -&gt; aA | bb</pre>How many states are required to construct the minimized DFA for $L(G)$?`,
    options: [
      { key: "a", text: "2" },
      { key: "b", text: "3" },
      { key: "c", text: "4" },
      { key: "d", text: "More than 4" }
    ],
    answer: "d",
    solution: `$L(G) = abba(aba)^*bb$. The shortest string has length 6 (<code>abbabb</code>), so any DFA requires more than 4 states.<br>Answer: (d).`
  },
  {
    id: 14226, displayId: "Q208", subject: "Theory of Computation", topic: "Regular Grammars", type: "MCQ", marks: 1,
    question: `For $L = \\{a^n b^m : n \\ge 2, m \\ge 3\\}$, which of the following is a <strong>left-linear</strong> grammar for $L$?`,
    options: [
      { key: "a", text: "S -> S1S2, S1 -> aaA, A -> aA|λ, S2 -> bbbB, B -> bB|λ" },
      { key: "b", text: "S -> S1bbb, S1 -> S1b|A, A -> aaB, B -> aB|λ" },
      { key: "c", text: "S -> aaA, A -> aA|B, B -> bbbC, C -> bC|λ" },
      { key: "d", text: "None of these" }
    ],
    answer: "d",
    solution: `(a) is neither left- nor right-linear. (b) mixes left-linear ($S_1 \\to S_1b$) with right-linear ($A \\to aaB, B \\to aB$), so it is not strictly left-linear. (c) is right-linear.<br>Answer: (d).`
  },
  {
    id: 14227, displayId: "Q209", subject: "Theory of Computation", topic: "Regular Grammars", type: "MCQ", marks: 1,
    question: `For $L = \\{a^n b^m : n \\ge 2, m \\ge 3\\}$, which of the following is a <strong>right-linear</strong> grammar for $L$?`,
    options: [
      { key: "a", text: "S -> S1S2, S1 -> aaA, A -> aA|λ, S2 -> bbbB, B -> bB|λ" },
      { key: "b", text: "S -> S1bbb, S1 -> S1b|A, A -> aaB, B -> aB|λ" },
      { key: "c", text: "S -> aaA, A -> aA|B, B -> bbbC, C -> bC|λ" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `In (c), every production is right-linear and generates $aa^+bbb^+ = \\{a^nb^m : n \\ge 2, m \\ge 3\\}$.<br>Answer: (c).`
  },
  {
    id: 14228, displayId: "Q210", subject: "Theory of Computation", topic: "Regular Grammars", type: "MCQ", marks: 1,
    question: `Consider grammar $G$:<pre class="code-block">S -&gt; aA | bB | &lambda;
A -&gt; bC | aS
B -&gt; aC | bS
C -&gt; aB | bA</pre>Which language is generated by $G$?`,
    options: [
      { key: "a", text: "L = {w : n_a(w) + n_b(w) is even}" },
      { key: "b", text: "L = {w : |n_a(w) - n_b(w)| is even}" },
      { key: "c", text: "L = {w : n_a(w) and n_b(w) are both even}" },
      { key: "d", text: "L = {w : n_a(w) and n_b(w) are both odd}" }
    ],
    answer: "c",
    solution: `The 4 non-terminals track the parities $(n_a \\bmod 2, n_b \\bmod 2)$: $S = (E,E)$, $A = (O,E)$, $B = (E,O)$, $C = (O,O)$. Only $S$ terminates with $\\lambda$, so both $n_a(w)$ and $n_b(w)$ are even.<br>Answer: (c).`
  },
  {
    id: 14229, displayId: "Q211", subject: "Theory of Computation", topic: "Regular Grammars", type: "MCQ", marks: 1,
    question: `Consider grammar $G$:<pre class="code-block">S -&gt; aA | bB
A -&gt; abA | &lambda;
B -&gt; ccB | &lambda;</pre>Which regular expression corresponds to $L(G)$?`,
    options: [
      { key: "a", text: "a(ab)*b(cc)*" },
      { key: "b", text: "a(ab)+b(cc)+" },
      { key: "c", text: "a(ab)* + b(cc)*" },
      { key: "d", text: "a(ab)+ + b(cc)+" }
    ],
    answer: "c",
    solution: `$A \\implies (ab)^*$ and $B \\implies (cc)^*$, so $S \\to aA \\mid bB$ gives $a(ab)^* + b(cc)^*$.<br>Answer: (c).`
  },
  {
    id: 14230, displayId: "Q212", subject: "Theory of Computation", topic: "Regular Grammars", type: "MCQ", marks: 1,
    question: `The language generated by $S \\to AaAaAaA, \\; A \\to aA \\mid bA \\mid \\lambda$ over $\\Sigma = \\{a, b\\}$ is:`,
    options: [
      { key: "a", text: "All strings over Σ* with at least three a's." },
      { key: "b", text: "All strings over Σ* with at most three a's." },
      { key: "c", text: "All strings over Σ* with at least three a's or three b's." },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `$A$ generates $(a+b)^*$, so $S$ generates $(a+b)^*a(a+b)^*a(a+b)^*a(a+b)^*$, i.e., all strings with at least three <code>a</code>'s.<br>Answer: (a).`
  },
  {
    id: 14231, displayId: "Q213", subject: "Theory of Computation", topic: "Regular Grammars", type: "MCQ", marks: 1,
    question: `Consider grammar $G$:<pre class="code-block">S -&gt; XY
X -&gt; aX | bX | a
Y -&gt; Ya | Yb | b</pre>The regular expression for $L(G)$ is:`,
    options: [
      { key: "a", text: "(a + b)+" },
      { key: "b", text: "(a + b)*ab(a + b)*" },
      { key: "c", text: "(a + b)+ab(a + b)+" },
      { key: "d", text: "(a + b)+(a + b)+" }
    ],
    answer: "b",
    solution: `$X$ generates $(a+b)^*a$ and $Y$ generates $b(a+b)^*$, so $S \\to XY$ generates $(a+b)^*ab(a+b)^*$.<br>Answer: (b).`
  },
  {
    id: 14232, displayId: "Q214", subject: "Theory of Computation", topic: "Homomorphisms", type: "MCQ", marks: 1,
    question: `<strong>Data for Q214–Q215:</strong> Let $\\Sigma_1 = \\{0, 1, 2\\}$, $\\Sigma_2 = \\{a, b, c, d\\}$, and $h(0) = aab$, $h(1) = aabc$, $h(2) = cccd$.<br>Then the homomorphic image of $L = \\{010, 102, 1011, 0100\\}$ is:`,
    options: [
      { key: "a", text: "{aabaabcaab, aabcaabccccd, aabcaabaabaab, aabaabcaabaab}" },
      { key: "b", text: "{aabaabcaab, aabcaabcccd, aabcaabaabaabc, aabaabcaabaab}" },
      { key: "c", text: "{aabaabcaab, aabcaabcccd, aabcaabaabaab, aabaabcaabaabc}" },
      { key: "d", text: "{aabaabcaab, aabcaabcccd, aabcaabaabcaabc, aabaabcaabaab}" }
    ],
    answer: "d",
    solution: `$h(010) = aabaabcaab$, $h(102) = aabcaabcccd$, $h(1011) = aabcaabaabcaabc$, $h(0100) = aabaabcaabaab$. Matches (d).<br>Answer: (d).`
  },
  {
    id: 14233, displayId: "Q215", subject: "Theory of Computation", topic: "Homomorphisms", type: "MCQ", marks: 1,
    question: `Using $h$ from Q214 ($h(0) = aab, h(1) = aabc, h(2) = cccd$), if $h(L) = \\{aabaabaabccccdaab, cccdaabccccdaabaabc\\}$, then $L$ is:`,
    options: [
      { key: "a", text: "{00020, 21201}" },
      { key: "b", text: "{00120, 20201}" },
      { key: "c", text: "{00120, 21201}" },
      { key: "d", text: "{00020, 20201}" }
    ],
    answer: "c",
    solution: `<code>aab·aab·aabc·cccd·aab</code> = <code>00120</code> and <code>cccd·aabc·cccd·aab·aabc</code> = <code>21201</code>.<br>Answer: (c).`
  },
  {
    id: 14234, displayId: "Q216", subject: "Theory of Computation", topic: "Homomorphisms", type: "MCQ", marks: 1,
    question: `Let $A = \\{xx \\mid x \\in \\{a, b\\}^*\\}$ and define homomorphism $h : \\{a, b\\}^* \\to \\{0, 1\\}^*$ with $h(a) = 00$, $h(b) = \\varepsilon$. What is $h(A)$?`,
    options: [
      { key: "a", text: "{0^{4n} | n >= 0}" },
      { key: "b", text: "{0^n | n >= 0}" },
      { key: "c", text: "{0^{2n} | n >= 0}" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `If $x$ has $n$ occurrences of <code>a</code>, then $h(x) = 0^{2n}$, so $h(xx) = h(x)h(x) = 0^{4n}$. Thus $h(A) = \\{0^{4n} \\mid n \\ge 0\\}$.<br>Answer: (a).`
  },
  {
    id: 14235, displayId: "Q217", subject: "Theory of Computation", topic: "Homomorphisms", type: "MCQ", marks: 1,
    question: `<strong>Data for Q217–Q219:</strong> Let $h : \\{0,1,2\\}^* \\to \\{a,b\\}^*$ with $h(0) = a, h(1) = ab, h(2) = ba$.<br>What is $h(21120)$?`,
    options: [
      { key: "a", text: "baababbaa" },
      { key: "b", text: "bababbaa" },
      { key: "c", text: "bbaababbaa" },
      { key: "d", text: "abaababbaa" }
    ],
    answer: "a",
    solution: `$h(21120) = ba \\cdot ab \\cdot ab \\cdot ba \\cdot a = baababbaa$.<br>Answer: (a).`
  },
  {
    id: 14236, displayId: "Q218", subject: "Theory of Computation", topic: "Homomorphisms", type: "MCQ", marks: 1,
    question: `Using $h$ from Q217, if $L = 01^*2$, then what is $h(L)$?`,
    options: [
      { key: "a", text: "aab(ab)*ba" },
      { key: "b", text: "(ab)*ba" },
      { key: "c", text: "a(ab)*ba" },
      { key: "d", text: "aa(ab)*ab" }
    ],
    answer: "c",
    solution: `$h(01^*2) = h(0)(h(1))^*h(2) = a(ab)^*ba$.<br>Answer: (c).`
  },
  {
    id: 14237, displayId: "Q219", subject: "Theory of Computation", topic: "Homomorphisms", type: "MCQ", marks: 1,
    question: `Using $h$ from Q217, if $L = a(ba)^*$, then what is $h^{-1}(L)$?`,
    options: [
      { key: "a", text: "02*1*0" },
      { key: "b", text: "02*" },
      { key: "c", text: "1*0" },
      { key: "d", text: "02* ∪ 1*0" }
    ],
    answer: "d",
    solution: `Note $a(ba)^* = (ab)^*a$. So a string in $\\{0,1,2\\}^*$ maps into $L$ either as $02^*$ ($a(ba)^*$) or as $1^*0$ ($(ab)^*a$).<br>Answer: (d).`
  },
  {
    id: 14238, displayId: "Q220", subject: "Theory of Computation", topic: "Pumping Lemma", type: "MCQ", marks: 1,
    question: `The pumping lemma for regular languages implies that:`,
    options: [
      { key: "a", text: "Every regular language contains a string that can be pumped." },
      { key: "b", text: "All strings in a regular language can be written as uvw so that uv^iw is also in the language for i >= 0." },
      { key: "c", text: "A regular language is infinite if and only if it contains a string that can be pumped." },
      { key: "d", text: "Regular languages are closed under the regular operations." }
    ],
    answer: "b",
    solution: `By the pumping lemma, every sufficiently long string in a regular language can be decomposed as $uvw$ such that $uv^iw \\in L$ for all $i \\ge 0$.<br>Answer: (b).`
  },
  {
    id: 14239, displayId: "Q221", subject: "Theory of Computation", topic: "Pumping Lemma", type: "MCQ", marks: 1,
    question: `The language $L = \\{a^n b^m \\mid n > m \\ge 0\\}$ is:`,
    options: [
      { key: "a", text: "Not regular because a^{p+1}b^p cannot be pumped" },
      { key: "b", text: "Regular because it is a subset of a*b*" },
      { key: "c", text: "Regular because it is described by a regular expression" },
      { key: "d", text: "Not regular because a^p b^p cannot be pumped" }
    ],
    answer: "a",
    solution: `For pumping length $p$, choose $s = a^{p+1}b^p \\in L$. Since $|uv| \\le p$, $v$ consists only of $a$'s ($|v| \\ge 1$). Pumping down ($i = 0$) leaves at most $p$ $a$'s and $p$ $b$'s, violating $n > m$. (d) fails because $a^pb^p \\notin L$.<br>Answer: (a).`
  },
  {
    id: 14240, displayId: "Q222", subject: "Theory of Computation", topic: "Pumping Lemma", type: "MSQ", marks: 1,
    question: `Consider $L = \\{a^i b^j \\mid j < i\\}$. Which of the following strings can be used in a pumping lemma proof that $L$ is not regular (pumping length $n$)?`,
    options: [
      { key: "a", text: "a^n b^n" },
      { key: "b", text: "a^{2n} b^n" },
      { key: "c", text: "a^{2n+1} b^{2n}" },
      { key: "d", text: "(ab)^n a" }
    ],
    answer: ["b", "c"],
    solution: `(a) and (d) are not in $L$. Both (b) $a^{2n}b^n$ and (c) $a^{2n+1}b^{2n}$ belong to $L$ and fail when pumped down ($i = 0$). (The PDF prints both (b) and (c) as the MSQ answer.)<br>Answer: (b), (c).`
  },
  {
    id: 14241, displayId: "Q223", subject: "Theory of Computation", topic: "Pumping Lemma", type: "MCQ", marks: 1,
    question: `The pumping lemma for regular languages can be proved by:`,
    options: [
      { key: "a", text: "Showing that an NFA can be converted to an equivalent DFA." },
      { key: "b", text: "Showing that the regular languages are closed under the regular operations." },
      { key: "c", text: "Showing that an NFA computation must repeat a state." },
      { key: "d", text: "Showing that a DFA computation must repeat a state." }
    ],
    answer: "d",
    solution: `By the pigeonhole principle, any DFA with $p$ states processing a string of length $\\ge p$ must repeat a state, creating a pumpable loop.<br>Answer: (d).`
  },
  {
    id: 14242, displayId: "Q224", subject: "Theory of Computation", topic: "Pumping Lemma", type: "MCQ", marks: 1,
    question: `To show $L = \\{w \\in \\Sigma^* \\mid w \\text{ is a palindrome}\\}$ is not regular using the pumping lemma, which is a good string choice (pumping length $p$)?`,
    options: [
      { key: "a", text: "a^p b b a^p" },
      { key: "b", text: "a^p" },
      { key: "c", text: "b a^p b" },
      { key: "d", text: "All of the above" }
    ],
    answer: "a",
    solution: `For $s = a^p bb a^p$, $|uv| \\le p$ forces $v$ to lie inside the leading $a^p$. Pumping $v$ breaks the palindrome symmetry.<br>Answer: (a).`
  },
  {
    id: 14243, displayId: "Q225", subject: "Theory of Computation", topic: "Pumping Lemma", type: "MCQ", marks: 1,
    question: `$\\{a^n b^m : n > m > 0\\}$ is:`,
    options: [
      { key: "a", text: "Not regular because a^{p+1}b^p cannot be pumped" },
      { key: "b", text: "Regular because it is a subset of a*b*" },
      { key: "c", text: "Not regular because a^p b^p cannot be pumped" },
      { key: "d", text: "Regular because it is described by a regular expression" }
    ],
    answer: "a",
    solution: `Same proof as Q221: choose $s = a^{p+1}b^p \\in L$; pumping down ($i = 0$) violates $n > m$.<br>Answer: (a).`
  },
  {
    id: 14244, displayId: "Q226", subject: "Theory of Computation", topic: "Pumping Lemma", type: "MCQ", marks: 1,
    question: `Let $L$ be the regular language $(11)^*0^*1^*$ and $L' = \\{(11)^n 1 0^m 1^m \\mid n, m \\ge 0\\}$. Then $L \\cup L'$ is:`,
    options: [
      { key: "a", text: "Regular by closure under union" },
      { key: "b", text: "Not regular because it contains 0^m 1^m" },
      { key: "c", text: "Regular because you can always pump by setting v to be the leading 1 or 11" },
      { key: "d", text: "Not regular because L' is not regular, because 10^p1^p cannot be pumped in L'" }
    ],
    answer: "d",
    solution: `$L$ and $L'$ are disjoint (strings in $L$ have even leading 1s; strings in $L'$ have odd leading 1s). Thus $(L \\cup L') - L = L'$, which is non-regular (pumping $10^p1^p$ fails). Hence $L \\cup L'$ is not regular.<br>Answer: (d).`
  },
  {
    id: 14245, displayId: "Q227", subject: "Theory of Computation", topic: "Pumping Lemma", type: "NAT", marks: 1,
    question: `How many of the following statements are <strong>false</strong>?<br>1. The pumping lemma for regular languages is about proving a language to be regular.<br>2. The language $\\{ww : w \\in \\Sigma^*, |w| \\ge 2\\}$ is not regular.<br>3. The language $\\{w \\in \\{a, b\\}^* : n_a(w) = n_b(w)\\}$ is not regular.<br>4. The language $\\{w \\in \\{a, b\\}^* : n_{ab}(w) = n_{ba}(w)\\}$ is not regular.<br>5. Every non-regular language is infinite.`,
    answer: "2",
    solution: `&bull; (1) <strong>False:</strong> Pumping lemma is used to prove a language is <em>not</em> regular (necessary condition, not sufficient).<br>&bull; (2) True.<br>&bull; (3) True.<br>&bull; (4) <strong>False:</strong> Every string starting and ending with the same symbol (plus $\\lambda$, length 1) has equal counts of <code>ab</code> and <code>ba</code>, which is regular.<br>&bull; (5) True (every finite language is regular).<br>Hence <strong>2</strong> statements are false.<br>Answer: 2.`
  }
];
