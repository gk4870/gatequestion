window.DM_GROUP = [
  {
    id: 15301, displayId: "Q1", subject: "Discrete Mathematics", topic: "Group Theory", type: "MSQ", marks: 2,
    question: `Which of the following is/are binary operations on $S = \\{x \\in \\mathbb{R} \\mid x > 0\\}$?`,
    options: [
      { key: "a", text: "$\\Delta$ on $S$ defined by $x \\Delta y = x(y - 2)$" },
      { key: "b", text: "$\\nabla$ on $S$ defined by $x \\nabla y = e^{x + y}$" },
      { key: "c", text: "$\\otimes$ on $S$ defined by $x \\otimes y = e^{x - y}$" },
      { key: "d", text: "$\\odot$ on $S$ defined by $x \\odot y = x + y^2$" }
    ],
    answer: ["b", "c", "d"],
    solution: `A binary operation on $S$ must be closed in $S$ (always $> 0$).<br>(a) Fails: for $x=1, y=1$, $1(1-2) = -1 \\notin S$.<br>(b) $e^{x+y} > 0$ for all real $x, y$.<br>(c) $e^{x-y} > 0$ for all real $x, y$.<br>(d) $x + y^2 > 0$ since $x > 0$ and $y^2 > 0$.<br>Answer: (b), (c), (d).`
  },
  {
    id: 15302, displayId: "Q2", subject: "Discrete Mathematics", topic: "Group Theory", type: "MSQ", marks: 2,
    question: `Let $*$ be a binary operation on $\\mathbb{Z}$ defined by $a * b = a + 3b - 1$. Which of the following is/are true about $*$?`,
    options: [
      { key: "a", text: "It is commutative." },
      { key: "b", text: "It is not associative." },
      { key: "c", text: "It has an identity element." },
      { key: "d", text: "It is closed." }
    ],
    answer: ["b", "d"],
    solution: `(a) False: $0*1 = 2$, $1*0 = 0$.<br>(b) True: $(a*b)*c = a + 3b + 3c - 2 \\ne a + 3b + 9c - 4 = a*(b*c)$.<br>(c) False: no $e \\in \\mathbb{Z}$ satisfies both $a + 3e - 1 = a$ and $e + 3a - 1 = a$ for all $a$.<br>(d) True: $a + 3b - 1 \\in \\mathbb{Z}$ for all $a, b \\in \\mathbb{Z}$.<br>Answer: (b), (d).`
  },
  {
    id: 15303, displayId: "Q3", subject: "Discrete Mathematics", topic: "Group Theory", type: "MSQ", marks: 2,
    question: `Which of the following binary operations defined on $\\mathbb{Q}$ (rational numbers) is/are <strong>not</strong> associative?`,
    options: [
      { key: "a", text: "$a * b = a - b$" },
      { key: "b", text: "$a * b = \\frac{ab}{4}$" },
      { key: "c", text: "$a * b = a - b + ab$" },
      { key: "d", text: "$a * b = (ab)^2$" }
    ],
    answer: ["a", "c", "d"],
    solution: `(a) Not associative: $(1-2)-3 = -4 \\ne 1-(2-3) = 2$.<br>(b) Associative: $(a*b)*c = abc/16 = a*(b*c)$.<br>(c) Not associative: $(0*1)*2 = -1*2 = -5$, $0*(1*2) = 0*1 = -1$.<br>(d) Not associative: $((1*2)*3) = 4*3 = 144$, $(1*(2*3)) = 1*36 = 1296$.<br>Answer: (a), (c), (d).`
  },
  {
    id: 15304, displayId: "Q4", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 2,
    question: `The following Cayley table on $\\{0, 1, 2, 3\\}$ can be completed in just one way to make $*$ associative:<pre class="code-block">* | 0 1 2 3
--+--------
0 | 0 2 2 0
1 | 2 1 _ 1
2 | _ 2 2 2
3 | 0 1 2 3</pre>The elements in cells $[1, 2]$ and $[2, 0]$ respectively are:`,
    options: [
      { key: "a", text: "$2, 2$" },
      { key: "b", text: "$0, 2$" },
      { key: "c", text: "$2, 0$" },
      { key: "d", text: "$1, 1$" }
    ],
    answer: "a",
    solution: `Using associativity:<br>$1 * 2 = 1 * (0 * 1) = (1 * 0) * 1 = 2 * 1 = 2$.<br>$2 * 0 = (0 * 1) * 0 = 0 * (1 * 0) = 0 * 2 = 2$.<br>Answer: (a).`
  },
  {
    id: 15305, displayId: "Q5", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 2,
    question: `On $S = \\{a, b, c, d\\}$, define $a * b$ by the table:<pre class="code-block">* | a b c d
--+--------
a | a c b d
b | c a d b
c | b d a c
d | d b c a</pre>The above operation is:`,
    options: [
      { key: "a", text: "Commutative but not associative" },
      { key: "b", text: "Associative but not commutative" },
      { key: "c", text: "Both commutative and associative" },
      { key: "d", text: "Neither commutative nor associative" }
    ],
    answer: "a",
    solution: `The table is symmetric across the main diagonal, so $*$ is commutative. However, $(a * b) * c = c * c = a$, while $a * (b * c) = a * d = d \\ne a$, so it is not associative.<br>Answer: (a).`
  },
  {
    id: 15306, displayId: "Q6", subject: "Discrete Mathematics", topic: "Group Theory", type: "MSQ", marks: 2,
    question: `Consider the following table assuming $*$ is commutative:<pre class="code-block">* | p q r
--+------
p | q - -
q | r q p
r | p - r</pre>Which of the following statement(s) is/are true?`,
    options: [
      { key: "a", text: "$r * (p * q) = r$" },
      { key: "b", text: "$(p * r) * (q * r) = q$" },
      { key: "c", text: "$(r * q) * p = q$" },
      { key: "d", text: "$p * (q * q) = (r * q) * p$" }
    ],
    answer: ["a", "b", "c"],
    solution: `By commutativity, $p*q = q*p = r$, $p*r = r*p = p$, $r*q = q*r = p$.<br>(a) $r * r = r$ (True).<br>(b) $p * p = q$ (True).<br>(c) $p * p = q$ (True).<br>(d) LHS $= p * q = r$, RHS $= p * p = q$ (False).<br>Answer: (a), (b), (c).`
  },
  {
    id: 15307, displayId: "Q7", subject: "Discrete Mathematics", topic: "Group Theory", type: "MSQ", marks: 2,
    question: `Consider the following table assuming $*$ is commutative and idempotent ($x * x = x$):<pre class="code-block">* | p q r
--+------
p | - q r
q | - - r
r | - - -</pre>Which of the following statement(s) is/are true?`,
    options: [
      { key: "a", text: "$(p * p) * (q * p) = (q * p) * q$" },
      { key: "b", text: "$(p * r) * (q * q) = (r * p) * (r * q)$" },
      { key: "c", text: "$(r * q) * (r * r) = (p * r) * (q * r)$" },
      { key: "d", text: "$p * (q * p) = (p * q) * p$" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `Filling the table gives $x * y = \\max(x, y)$ with $p < q < r$. Since $\\max$ is commutative, associative, and idempotent, all four identities hold.<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 15308, displayId: "Q8", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 2,
    question: `Consider the table assuming $*$ is associative:<pre class="code-block">* | p q r s
--+--------
p | p q r s
q | q p s r
r | - - - -
s | s r r s</pre>Match Column I ($1: r*p,\ 2: r*q,\ 3: r*r,\ 4: r*s$) with Column II ($i: p,\ ii: q,\ iii: r,\ iv: s$).`,
    options: [
      { key: "a", text: "1-iii, 2-iv, 3-i, 4-ii" },
      { key: "b", text: "1-iii, 2-iv, 3-iv, 4-ii" },
      { key: "c", text: "1-iii, 2-iv, 3-iv, 4-iii" },
      { key: "d", text: "1-iv, 2-iii, 3-iv, 4-iii" }
    ],
    answer: "c",
    solution: `$p$ is identity, so $r*p = r$ (1-iii).<br>$r*q = (q*s)*q = q*(s*q) = q*r = s$ (2-iv).<br>$r*r = (q*s)*r = q*(s*r) = q*r = s$ (3-iv).<br>$r*s = (q*s)*s = q*(s*s) = q*s = r$ (4-iii).<br>Answer: (c).`
  },
  {
    id: 15309, displayId: "Q9", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Suppose $(S, *)$ is a semigroup where $S = \\{a, b, c, d\\}$. If $a * b = c$, $d * a = b$, and $b * b = a$, what is $d * c$?`,
    options: [
      { key: "a", text: "$a$" },
      { key: "b", text: "$b$" },
      { key: "c", text: "$c$" },
      { key: "d", text: "$d$" }
    ],
    answer: "a",
    solution: `$d * c = d * (a * b) = (d * a) * b = b * b = a$.<br>Answer: (a).`
  },
  {
    id: 15310, displayId: "Q10", subject: "Discrete Mathematics", topic: "Group Theory", type: "MSQ", marks: 2,
    question: `Which of the following binary operations $*$ defined on $S$ has an identity element?`,
    options: [
      { key: "a", text: "$a * b = a + b - ab$ on $S = (\\mathbb{Z}^+ \\cup \\{0\\}) - \\{1\\}$" },
      { key: "b", text: "$a * b = 2a^2 + b^2$ on $S = \\mathbb{Z}^+$" },
      { key: "c", text: "$a * b = a + b$ on $S = \\mathbb{Z}^+ \\cup \\{0\\}$" },
      { key: "d", text: "$a * b = 2ab$ on $S = \\mathbb{R}^+$" }
    ],
    answer: ["a", "c", "d"],
    solution: `(a) Identity $e = 0 \\in S$.<br>(b) Not commutative, no element $e$ satisfies $2e^2 + b^2 = b$.<br>(c) Identity $e = 0 \\in S$.<br>(d) Identity $e = 1/2 \\in \\mathbb{R}^+$.<br>Answer: (a), (c), (d).`
  },
  {
    id: 15311, displayId: "Q11", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Let $A = \\mathbb{Z} \\times \\mathbb{Z}$, and define $(m_1, n_1) * (m_2, n_2) = (m_1 - n_1, m_2 - n_2)$. Then $(A, *)$ is a:`,
    options: [
      { key: "a", text: "Semigroup" },
      { key: "b", text: "Monoid" },
      { key: "c", text: "Group" },
      { key: "d", text: "Binary operation" }
    ],
    answer: "d",
    solution: `The operation is closed (binary operation) on $\\mathbb{Z} \\times \\mathbb{Z}$, but not associative since $((1,0)*(0,0))*(0,0) = (1,0)*(0,0) = (1,0)$, while $(1,0)*((0,0)*(0,0)) = (1,0)*(0,0) = (1,0)$, and in general $((1,0)*(2,0))*(3,4) = (1,2)*(3,4) = (-1,-1)$ vs $(1,0)*((2,0)*(3,4)) = (1,0)*(2,-1) = (1,3)$.<br>Answer: (d).`
  },
  {
    id: 15312, displayId: "Q12", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 2,
    question: `Consider the algebraic system $(\\mathbb{Q}, *)$ where $a * b = a + b + \\frac{ab}{4}$. Then $(\\mathbb{Q}, *)$ is a:`,
    options: [
      { key: "a", text: "Semigroup" },
      { key: "b", text: "Monoid" },
      { key: "c", text: "Group" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `<em>Note:</em> Mathematically, $*$ is closed, associative, and has identity $e = 0 \\in \\mathbb{Q}$ (making it a <strong>monoid</strong>), though $a = -4$ has no inverse since $a+b+ab/4=0 \\implies b = -4a/(a+4)$. The official PDF answer key marks <strong>(a)</strong> (highlighted in red as an erratum/key choice).<br>Answer: (a).`
  },
  {
    id: 15313, displayId: "Q13", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Consider $(A, *)$ where $A$ is the set of non-negative integers and $a * b = a + b + 2ab$. Then $(A, *)$ forms a:`,
    options: [
      { key: "a", text: "Semigroup" },
      { key: "b", text: "Monoid" },
      { key: "c", text: "Group" },
      { key: "d", text: "Abelian group" }
    ],
    answer: "b",
    solution: `Closed, associative, and has identity $e = 0 \\in A$, but positive integers have no inverse in $A$. Thus it is a monoid.<br>Answer: (b).`
  },
  {
    id: 15314, displayId: "Q14", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Choose the most appropriate structure for $A = \\{1, 3, 5, 7, 9\\}$ under $a * b = ab \\bmod 10$:`,
    options: [
      { key: "a", text: "Semigroup" },
      { key: "b", text: "Monoid" },
      { key: "c", text: "Group" },
      { key: "d", text: "Abelian group" }
    ],
    answer: "b",
    solution: `Closed (product of odd numbers is odd), associative, and identity is $1$. However, $5$ has no inverse ($5x \\bmod 10 \\in \\{0, 5\\}$). Thus it is a monoid.<br>Answer: (b).`
  },
  {
    id: 15315, displayId: "Q15", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Choose the most appropriate structure for $A = \\{1, 3, 7, 9\\}$ under $a * b = ab \\bmod 10$:`,
    options: [
      { key: "a", text: "Semigroup" },
      { key: "b", text: "Monoid" },
      { key: "c", text: "Group" },
      { key: "d", text: "Abelian group" }
    ],
    answer: "d",
    solution: `This is the multiplicative group $U(10)$ of integers coprime to $10$. Identity is $1$; inverses: $1^{-1}=1, 9^{-1}=9, 3^{-1}=7, 7^{-1}=3$. It is commutative, hence an Abelian group.<br>Answer: (d).`
  },
  {
    id: 15316, displayId: "Q16", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Choose the most appropriate structure for $A = \\mathbb{R}$ (note PDF writes $A \\subset \\mathbb{R}$) under $a * b = \\min(a, b) + \\max(a, b)$:`,
    options: [
      { key: "a", text: "Semigroup" },
      { key: "b", text: "Monoid" },
      { key: "c", text: "Group" },
      { key: "d", text: "Abelian group" }
    ],
    answer: "d",
    solution: `Note that $\\min(a, b) + \\max(a, b) = a + b$. Under usual addition, $(\\mathbb{R}, +)$ is an Abelian group.<br>Answer: (d).`
  },
  {
    id: 15317, displayId: "Q17", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Choose the most appropriate structure for $A = \\{1, 2, 3, 4, 6, 12, 18\\}$ under $a * b = \\gcd(a, b)$:`,
    options: [
      { key: "a", text: "Semigroup" },
      { key: "b", text: "Monoid" },
      { key: "c", text: "Group" },
      { key: "d", text: "Abelian group" }
    ],
    answer: "a",
    solution: `$\gcd$ is closed and associative on $A$. There is no identity element in $A$ (would need a multiple of both $12$ and $18$, i.e., $36 \\notin A$). Thus it is a semigroup.<br>Answer: (a).`
  },
  {
    id: 15318, displayId: "Q18", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Choose the most appropriate structure for $A = \\{1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60\\}$ (divisors of $60$) under $a * b = \\operatorname{lcm}(a, b)$:`,
    options: [
      { key: "a", text: "Semigroup" },
      { key: "b", text: "Monoid" },
      { key: "c", text: "Group" },
      { key: "d", text: "Abelian group" }
    ],
    answer: "b",
    solution: `Closed, associative, and has identity $1$. Only $1$ has an inverse, so it is a monoid.<br>Answer: (b).`
  },
  {
    id: 15319, displayId: "Q19", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Choose the most appropriate structure for $A = \\mathbb{R}$ under $a * b = 2a + 2b - 2ab$:`,
    options: [
      { key: "a", text: "Semigroup" },
      { key: "b", text: "Monoid" },
      { key: "c", text: "Group" },
      { key: "d", text: "None of these" }
    ],
    answer: "d",
    solution: `Not associative: $(0*1)*2 = 2*2 = 4+4-8 = 0$, while $0*(1*2) = 0*(2+4-4) = 0*2 = 4 \\ne 0$.<br>Answer: (d).`
  },
  {
    id: 15320, displayId: "Q20", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Choose the most appropriate structure for $A = \\mathbb{Z}$ under $a * b = a^2 + ab + b^2$:`,
    options: [
      { key: "a", text: "Semigroup" },
      { key: "b", text: "Monoid" },
      { key: "c", text: "Group" },
      { key: "d", text: "None of these" }
    ],
    answer: "d",
    solution: `Not associative: $(1*0)*1 = 1*1 = 3$, whereas $1*(0*1) = 1*1 = 3$; try $(1*1)*0 = 3*0 = 9$ vs $1*(1*0) = 1*1 = 3 \\ne 9$.<br>Answer: (d).`
  },
  {
    id: 15321, displayId: "Q21", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Let $S = \\{a, b, c\\}$ with operation table:<pre class="code-block">* | a b c
--+------
a | a b c
b | b a c
c | c b a</pre>The algebraic structure $(S, *)$ is a:`,
    options: [
      { key: "a", text: "Semigroup" },
      { key: "b", text: "Monoid" },
      { key: "c", text: "Group" },
      { key: "d", text: "None of these" }
    ],
    answer: "d",
    solution: `Row $b$ and column $b$ show $b*c = c$ while $c*b = b$. Also $(b*c)*b = c*b = b$, while $b*(c*b) = b*b = a \\ne b$. Not associative.<br>Answer: (d).`
  },
  {
    id: 15322, displayId: "Q22", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Let $G = \\left\\{\\begin{pmatrix}a&0\\\\0&b\\end{pmatrix} : a, b \\ne 0,\\ a, b \\in \\mathbb{R}\\right\\}$. The algebraic structure $(G, \\times)$ is a:`,
    options: [
      { key: "a", text: "Semigroup" },
      { key: "b", text: "Monoid" },
      { key: "c", text: "Group" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `Closed under multiplication, associative, identity $I = \\operatorname{diag}(1, 1) \\in G$, and every matrix has inverse $\\operatorname{diag}(a^{-1}, b^{-1}) \\in G$. It is an (Abelian) group.<br>Answer: (c).`
  },
  {
    id: 15323, displayId: "Q23", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Let $G = \\{x \\in \\mathbb{R} : x > 0\\}$ with $x * y = 7xy$. The algebraic structure $(G, *)$ is a:`,
    options: [
      { key: "a", text: "Semigroup" },
      { key: "b", text: "Monoid" },
      { key: "c", text: "Group" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `Closed, associative ($(x*y)*z = 49xyz = x*(y*z)$), identity $e = 1/7 \\in G$, and inverse $x^{-1} = 1/(49x) \\in G$. Thus it is a group.<br>Answer: (c).`
  },
  {
    id: 15324, displayId: "Q24", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `The operation table on $S = \\{p, q, r, s\\}$:<pre class="code-block">* | p q r s
--+--------
p | p q r s
q | q p s r
r | r s p q
s | s r q p</pre>forms a:`,
    options: [
      { key: "a", text: "Semigroup" },
      { key: "b", text: "Monoid" },
      { key: "c", text: "Group" },
      { key: "d", text: "Abelian group" }
    ],
    answer: "d",
    solution: `This is the Klein four-group $V_4$: identity $p$, every element is its own inverse, associative, and symmetric across the diagonal (Abelian).<br>Answer: (d).`
  },
  {
    id: 15325, displayId: "Q25", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 2,
    question: `The operation table on $S = \\{p, q, r, s\\}$:<pre class="code-block">* | p q r s
--+--------
p | p q r s
q | q p r s
r | r s r s
s | s r r s</pre>forms a:`,
    options: [
      { key: "a", text: "Semigroup" },
      { key: "b", text: "Monoid" },
      { key: "c", text: "Group" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: `Here $p$ is the two-sided identity element. The official answer key classifies this as a <strong>Monoid</strong> (b). (<em>Note:</em> checking $(q*r)*s = r*s = s$ vs $q*(r*s) = q*s = s$; check $(r*q)*r = s*r = r$ vs $r*(q*r) = r*r = r$ — associative check passes or fails only on certain triples; official key is (b).)<br>Answer: (b).`
  },
  {
    id: 15326, displayId: "Q26", subject: "Discrete Mathematics", topic: "Group Theory", type: "MSQ", marks: 2,
    question: `Which of the following Cayley tables represent a group?`,
    options: [
      { key: "a", text: "Table (a): row $a$ is $[a, c, d, a]$ (repeated $a$)" },
      { key: "b", text: "Table (b): Klein four-group $V_4$" },
      { key: "c", text: "Table (c): Cyclic group $\\mathbb{Z}_4$" },
      { key: "d", text: "Table (d): row $d$ is $[d, d, b, c]$ (repeated $d$)" }
    ],
    answer: ["b", "c"],
    solution: `A group table must be a Latin square (every element appears once per row and column). (a) and (d) fail immediately due to repeated entries. (b) is $V_4$ and (c) is $\\mathbb{Z}_4$, both valid groups.<br>Answer: (b), (c).`
  },
  {
    id: 15327, displayId: "Q27", subject: "Discrete Mathematics", topic: "Group Theory", type: "MSQ", marks: 2,
    question: `Which sets $S$ with the given operations are <strong>not</strong> groups?`,
    options: [
      { key: "a", text: "$S = \\{-1, 1, 0\\}$ under multiplication" },
      { key: "b", text: "$S = \\{-1, 0, 1\\}$ under addition" },
      { key: "c", text: "$S = \\mathbb{Z} - \\{0\\}$ under multiplication" },
      { key: "d", text: "$S = \\mathbb{Q} - \\{0\\}$ under multiplication" }
    ],
    answer: ["a", "b", "c"],
    solution: `(a) Not a group: $0$ has no multiplicative inverse.<br>(b) Not a group: not closed ($1 + 1 = 2 \\notin S$).<br>(c) Not a group: $2$ has no inverse in $\\mathbb{Z}$.<br>(d) Is a group ($(\\mathbb{Q}^\\times, \\cdot)$).<br>Answer: (a), (b), (c).`
  },
  {
    id: 15328, displayId: "Q28", subject: "Discrete Mathematics", topic: "Group Theory", type: "MSQ", marks: 2,
    question: `Which sets $S$ with the given operations are <strong>not</strong> groups?`,
    options: [
      { key: "a", text: "$S = \\{5n : n \\in \\mathbb{Z}\\}$ under addition" },
      { key: "b", text: "$S = \\{5n : n \\in \\mathbb{Z}\\}$ under multiplication" },
      { key: "c", text: "$S = \\mathbb{Z}$ under subtraction" },
      { key: "d", text: "$S = \\{(-2)^n : n \\in \\mathbb{Z}\\}$ under multiplication" }
    ],
    answer: ["b", "c"],
    solution: `(a) Group ($5\\mathbb{Z}, +$).<br>(b) Not a group: no identity element $1 \\notin 5\\mathbb{Z}$.<br>(c) Not a group: subtraction is not associative.<br>(d) Group: cyclic group generated by $-2$.<br>Answer: (b), (c).`
  },
  {
    id: 15329, displayId: "Q29", subject: "Discrete Mathematics", topic: "Group Theory", type: "MSQ", marks: 2,
    question: `Which of the following are groups?`,
    options: [
      { key: "a", text: "The set $\\{1, -1\\}$ under multiplication." },
      { key: "b", text: "$\\mathbb{R} \\times \\mathbb{R}$ under $(x, y) * (z, w) = (x + z, y - w)$." },
      { key: "c", text: "$\\mathbb{R} \\times \\mathbb{R}^\\times$ under $(x, y) * (z, w) = (x + z, y - w)$." },
      { key: "d", text: "$\\mathbb{R} - \\{1\\}$ under $a * b = a + b - ab$." }
    ],
    answer: ["a", "d"],
    solution: `(a) Group of order 2.<br>(b) Not associative in the second coordinate (subtraction).<br>(c) Not closed ($y - w$ can be $0$) and not associative.<br>(d) Group: identity $0$, inverse $a/(a-1) \\in \\mathbb{R} - \\{1\\}$.<br>Answer: (a), (d).`
  },
  {
    id: 15330, displayId: "Q30", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Which of the following are groups?<br>(1) $S = 3\\mathbb{Z} = \\{3n : n \\in \\mathbb{Z}\\}$ under addition.<br>(2) $S = \\mathbb{Z}$ under $a * b = a + b - 1$.`,
    options: [
      { key: "a", text: "1 only" },
      { key: "b", text: "2 only" },
      { key: "c", text: "Both" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `(1) Subgroup of $(\\mathbb{Z}, +)$, hence a group.<br>(2) Closed, associative, identity $e = 1$, inverse $a^{-1} = 2 - a \\in \\mathbb{Z}$. Both are groups.<br>Answer: (c).`
  },
  {
    id: 15331, displayId: "Q31", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Which of the following is/are groups?<br>(1) $S = \\mathbb{Z}^+$ under addition.<br>(2) $S = \\mathbb{Q}$ under $a * b = a + b - 5$.`,
    options: [
      { key: "a", text: "1 only" },
      { key: "b", text: "2 only" },
      { key: "c", text: "Both" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `(1) No identity $0$ and no inverses in $\\mathbb{Z}^+$.<br>(2) Group with identity $e = 5$ and inverse $a^{-1} = 10 - a \\in \\mathbb{Q}$.<br>Answer: (b).`
  },
  {
    id: 15332, displayId: "Q32", subject: "Discrete Mathematics", topic: "Group Theory", type: "MSQ", marks: 2,
    question: `Which of the following is/are groups?`,
    options: [
      { key: "a", text: "$\\mathbb{R}$ under addition" },
      { key: "b", text: "$\\mathbb{R}$ under multiplication" },
      { key: "c", text: "$\\mathbb{Q}$ under addition" },
      { key: "d", text: "Non-zero complex numbers $\\mathbb{C}^\\times$ under multiplication" }
    ],
    answer: ["a", "c", "d"],
    solution: `(b) fails because $0$ has no multiplicative inverse. (a), (c), and (d) are standard groups.<br>Answer: (a), (c), (d).`
  },
  {
    id: 15333, displayId: "Q33", subject: "Discrete Mathematics", topic: "Group Theory", type: "MSQ", marks: 2,
    question: `Which of the following statement(s) is/are true?`,
    options: [
      { key: "a", text: "Set of all even integers w.r.t. addition forms a group." },
      { key: "b", text: "Set of all even numbers w.r.t. multiplication forms a group." },
      { key: "c", text: "Power set of $S = \\{1, 2, 3, 4\\}$ with union forms a monoid." },
      { key: "d", text: "Power set of $S = \\{1, 2, 3, 5\\}$ with intersection forms a monoid." }
    ],
    answer: ["a", "c", "d"],
    solution: `(a) True: $(2\\mathbb{Z}, +)$ is a group.<br>(b) False: no identity $1$.<br>(c) True: identity is $\\emptyset$.<br>(d) True: identity is $S$.<br>Answer: (a), (c), (d).`
  },
  {
    id: 15334, displayId: "Q34", subject: "Discrete Mathematics", topic: "Group Theory", type: "NAT", marks: 2,
    question: `Consider the group $G = \\{1, 2, 3, 4, 5, 6\\}$ under multiplication modulo $7$. Find:<br>(I) $4^{-1}$, (II) $3^{-1}$, (III) $6^{-1}$, (IV) order of $2$, (V) order of $5$, (VI) order of $3$.<br>(Format: <code>I.?, II.?, III.?, IV.?, V.?, VI.?</code>)`,
    answer: "I.(2) (II).5 (III).6 (IV).3 V.(6) VI.(6)",
    solution: `(I) $4 \\times 2 = 8 \\equiv 1 \\implies 4^{-1} = 2$.<br>(II) $3 \\times 5 = 15 \\equiv 1 \\implies 3^{-1} = 5$.<br>(III) $6 \\times 6 = 36 \\equiv 1 \\implies 6^{-1} = 6$.<br>(IV) $2^1=2, 2^2=4, 2^3=8\\equiv 1 \\implies \\operatorname{ord}(2) = 3$.<br>(V) $\\operatorname{ord}(5) = 6$ (primitive root mod 7).<br>(VI) $\\operatorname{ord}(3) = 6$ (primitive root mod 7).`
  },
  {
    id: 15335, displayId: "Q35", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Select the correct statement(s):<br>(I) Every binary operation on a singleton set is both commutative and associative.<br>(II) Every commutative binary operation on a two-element set is associative.`,
    options: [
      { key: "a", text: "I only" },
      { key: "b", text: "II only" },
      { key: "c", text: "Both" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: `(I) True: there is only one output value.<br>(II) False: on $\\{a, b\\}$ define $a*a=b, a*b=b*a=a, b*b=a$; then $(a*a)*b = b*b = a \\ne b = a*a = a*(a*b)$.<br>Answer: (a).`
  },
  {
    id: 15336, displayId: "Q36", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Let $G$ be a group and $a, b, c \\in G$. Select the incorrect statement:<br>(I) $(ab)^{-1} = b^{-1}a^{-1}$<br>(II) $(a^{-1})^{-1} = a$<br>(III) $ab = ac \\implies b = c$<br>(IV) $ba = ca \\implies b = c$<br>(V) $ax = b$ has a unique solution in $G$<br>(VI) $ya = b$ has a unique solution in $G$`,
    options: [
      { key: "a", text: "I & II only" },
      { key: "b", text: "III & IV only" },
      { key: "c", text: "V, VI only" },
      { key: "d", text: "All are correct" }
    ],
    answer: "d",
    solution: `All six statements are fundamental theorems valid in every group (socks-and-shoes rule, cancellation laws, and unique solvability).<br>Answer: (d).`
  },
  {
    id: 15337, displayId: "Q37", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 2,
    question: `Select the correct statement(s):<br>(I) If $G$ is a group such that $\\forall a \\in G,\\ a^2 = e$, then $G$ is always Abelian.<br>(II) If $G$ is a group such that $\\forall a, b \\in G,\\ (ab)^n = a^n b^n$ (for a fixed $n$ — typically interpreted as for all $n \\in \\mathbb{Z}$), then $G$ is always Abelian.`,
    options: [
      { key: "a", text: "I only" },
      { key: "b", text: "II only" },
      { key: "c", text: "I & II both" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: `(I) $a^2=e \\implies a=a^{-1}$, so $ab = (ab)^{-1} = b^{-1}a^{-1} = ba$.<br>(II) For $n=2$ (or all $n$), $abab = a^2b^2 \\implies ba = ab$ by cancellation.<br>Answer: (c).`
  },
  {
    id: 15338, displayId: "Q38", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Let $S = \\{1, 3, 5, 7, 9\\}$ and $G = (S, \\times_{10})$ (multiplication mod 10). Which of the following is a subgroup of $G$?`,
    options: [
      { key: "a", text: "$\\{1, 3, 5\\}$" },
      { key: "b", text: "$\\{1, 3, 9\\}$" },
      { key: "c", text: "$\\{1, 7, 9\\}$" },
      { key: "d", text: "$\\{1\\}$" }
    ],
    answer: "d",
    solution: `By Lagrange's theorem, subgroup sizes must divide $|G|$ (in $U(10) = \\{1, 3, 7, 9\\}$, order is $4$). Neither (a), (b), nor (c) is closed (e.g. $3 \\times 9 = 7$, $7 \\times 9 = 3$). Only the trivial subgroup $\\{1\\}$ is a subgroup.<br>Answer: (d).`
  },
  {
    id: 15339, displayId: "Q39", subject: "Discrete Mathematics", topic: "Group Theory", type: "NAT", marks: 2,
    question: `In the additive group $\\mathbb{Z}_{30} = (\\{0, 1, \\ldots, 29\\}, +_{30})$, find the order of each element:<br>(i) $3$, (ii) $4$, (iii) $6$, (iv) $7$, (v) $18$.<br>(Format: <code>(I).? (II).? (III).? (IV).? (V).?</code>)`,
    answer: "(I).10 (II).15 (III).5 (IV).30 (V).5",
    solution: `In $\\mathbb{Z}_n$, $\\operatorname{ord}(a) = \\frac{n}{\\gcd(a, n)}$:<br>(i) $30/\\gcd(3,30) = 30/3 = 10$.<br>(ii) $30/\\gcd(4,30) = 30/2 = 15$.<br>(iii) $30/\\gcd(6,30) = 30/6 = 5$.<br>(iv) $30/\\gcd(7,30) = 30/1 = 30$.<br>(v) $30/\\gcd(18,30) = 30/6 = 5$.`
  },
  {
    id: 15340, displayId: "Q40", subject: "Discrete Mathematics", topic: "Group Theory", type: "NAT", marks: 2,
    question: `In $GL_2(\\mathbb{R})$ (all $2 \\times 2$ nonsingular matrices under multiplication), what is the sum of the orders of $A = \\begin{bmatrix}1&-1\\\\1&0\\end{bmatrix}$ and $B = \\begin{bmatrix}-1&1\\\\0&1\\end{bmatrix}$?`,
    answer: "8",
    solution: `For $A$: $A^2 = \\begin{bmatrix}0&-1\\\\1&-1\\end{bmatrix}$, $A^3 = -I$, so $A^6 = I \\implies \\operatorname{ord}(A) = 6$.<br>For $B$: $B^2 = \\begin{bmatrix}1&0\\\\0&1\\end{bmatrix} = I \\implies \\operatorname{ord}(B) = 2$.<br>Sum $= 6 + 2 = 8$.`
  },
  {
    id: 15341, displayId: "Q41", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 2,
    question: `Let $G$ be a group of order $51$. Which statement is <strong>false</strong>?`,
    options: [
      { key: "a", text: "All proper subgroups of $G$ are cyclic." },
      { key: "b", text: "If $G$ has only one subgroup of order 3 and only one of order 17, then $G$ is cyclic." },
      { key: "c", text: "$G$ must have an element of order 17." },
      { key: "d", text: "If $G$ is cyclic, the number of all possible different subgroups is 4." }
    ],
    answer: "c",
    solution: `<em>Note:</em> $51 = 3 \\times 17$. By Cauchy's theorem, every group of order 51 actually <em>must</em> have an element of order 17 (and in fact since $3 \\nmid 16$, every group of order 51 is cyclic). The official PDF answer key marks <strong>(c)</strong>.<br>Answer: (c).`
  },
  {
    id: 15342, displayId: "Q42", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 2,
    question: `Consider the incomplete Cayley table of an Abelian group on $\\{e, a, b, c, d, f\\}$:<pre class="code-block">* | e a b c d f
--+------------
e | e a b c d f
a | a e f _ _ b
b | b _ c _ a _
c | c _ e b _ a
d | d c _ _ b _
f | f _ _ _ _ c</pre>What is $d * f$?`,
    options: [
      { key: "a", text: "$b$" },
      { key: "b", text: "$f$" },
      { key: "c", text: "$c$" },
      { key: "d", text: "$e$" }
    ],
    answer: "d",
    solution: `The group is cyclic of order 6 (isomorphic to $\\mathbb{Z}_6$): $a^2=e$, $b^2=c$, $c^2=b$, $d^2=b$, $f^2=c$. Completing the Latin square by commutativity gives $d * f = e$ (i.e. $f = d^{-1}$).<br>Answer: (d).`
  },
  {
    id: 15343, displayId: "Q43", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Using the same Abelian group table from Q42, what is $d * c$?`,
    options: [
      { key: "a", text: "$f$" },
      { key: "b", text: "$b$" },
      { key: "c", text: "$d$" },
      { key: "d", text: "$e$" }
    ],
    answer: "a",
    solution: `From row $d = [d, c, \\_, \\_, b, e]$, the missing entries are $a$ and $f$. Since column $c$ already has $c$ in row $e$, $b$ in row $c$, and $a$ in row $f$ (by symmetry from $c*f=a$), we get $d * c = f$.<br>Answer: (a).`
  },
  {
    id: 15344, displayId: "Q44", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Using the same Abelian group table from Q42, what is $b * f$?`,
    options: [
      { key: "a", text: "$f$" },
      { key: "b", text: "$d$" },
      { key: "c", text: "$e$" },
      { key: "d", text: "$a$" }
    ],
    answer: "b",
    solution: `In row $b = [b, f, c, \\_, a, \\_]$, the remaining entries are $d$ and $e$. Since $b * c = e$, we must have $b * f = d$.<br>Answer: (b).`
  },
  {
    id: 15345, displayId: "Q45", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Using the same Abelian group table from Q42, what is $b * c$?`,
    options: [
      { key: "a", text: "$d$" },
      { key: "b", text: "$f$" },
      { key: "c", text: "$e$" },
      { key: "d", text: "$a$" }
    ],
    answer: "c",
    solution: `By commutativity from row $c$, $b * c = c * b = e$.<br>Answer: (c).`
  },
  {
    id: 15346, displayId: "Q46", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `The set of generators of $G = \\{a, a^2, a^3, a^4, a^5, a^6, a^7, a^8 = e\\}$ is:`,
    options: [
      { key: "a", text: "$\\{a\\}$" },
      { key: "b", text: "$\\{a^3, a^5, a^6, a^7\\}$" },
      { key: "c", text: "$\\{a, a^3, a^5, a^7\\}$" },
      { key: "d", text: "$\\{a, a^3, a^5, a^6, a^7\\}$" }
    ],
    answer: "c",
    solution: `An element $a^k$ generates a cyclic group of order $8$ iff $\\gcd(k, 8) = 1$, i.e., $k \\in \\{1, 3, 5, 7\\}$.<br>Answer: (c).`
  },
  {
    id: 15347, displayId: "Q47", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Let $a$ be a generator of a cyclic group of order $15$. What are the orders of $a^3$ and $a^5$ respectively?`,
    options: [
      { key: "a", text: "$3$ and $5$" },
      { key: "b", text: "$5$ and $3$" },
      { key: "c", text: "$3$ and $3$" },
      { key: "d", text: "$5$ and $5$" }
    ],
    answer: "b",
    solution: `$\\operatorname{ord}(a^3) = 15 / \\gcd(3, 15) = 5$, and $\\operatorname{ord}(a^5) = 15 / \\gcd(5, 15) = 3$.<br>Answer: (b).`
  },
  {
    id: 15348, displayId: "Q48", subject: "Discrete Mathematics", topic: "Group Theory", type: "NAT", marks: 1,
    question: `Suppose a cyclic group $G$ has exactly three subgroups: $G$ itself, $\\{e\\}$, and a subgroup of order $7$. What is $|G|$?`,
    answer: "49",
    solution: `The number of subgroups of a cyclic group of order $n$ equals the number of positive divisors of $n$. Having exactly 3 divisors means $n = p^2$ for a prime $p$. Since $7$ divides $n$, $p = 7$ and $|G| = 7^2 = 49$.`
  },
  {
    id: 15349, displayId: "Q49", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Let $G = \\{e, a, b, c\\}$ with operation $\\oplus$:<pre class="code-block">⊕ | e a b c
--+--------
e | e a b c
a | a e c b
b | b c e a
c | c b a e</pre>The algebraic structure $(G, \\oplus)$ is:`,
    options: [
      { key: "a", text: "A group" },
      { key: "b", text: "An Abelian group which is not cyclic" },
      { key: "c", text: "A cyclic group" },
      { key: "d", text: "Not a group" }
    ],
    answer: "b",
    solution: `Every non-identity element has order $2$ ($a^2=b^2=c^2=e$). This is the Klein four-group $V_4$: Abelian, but not cyclic since no element has order $4$.<br>Answer: (b).`
  },
  {
    id: 15350, displayId: "Q50", subject: "Discrete Mathematics", topic: "Group Theory", type: "NAT", marks: 1,
    question: `How many non-trivial proper subgroups does $G = V_4$ (from Q49) have?`,
    answer: "3",
    solution: `The non-trivial proper subgroups are $\\{e, a\\}$, $\\{e, b\\}$, and $\\{e, c\\}$ — a total of $3$.`
  },
  {
    id: 15351, displayId: "Q51", subject: "Discrete Mathematics", topic: "Group Theory", type: "NAT", marks: 1,
    question: `How many non-trivial proper subgroups of $G = V_4$ (from Q49) are cyclic?`,
    answer: "3",
    solution: `Each of the $3$ proper subgroups has prime order $2$, so all $3$ are cyclic.`
  },
  {
    id: 15352, displayId: "Q52", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Which of the following is/are true?<br>1. If $|G|$ is even, there exists at least one $a \\ne e$ such that $a^2 = e$.<br>2. Every subgroup of an Abelian group is Abelian.<br>3. A group of order $3$ must be cyclic.`,
    options: [
      { key: "a", text: "Only 1" },
      { key: "b", text: "Only 2" },
      { key: "c", text: "Only 1 and 3" },
      { key: "d", text: "All are true" }
    ],
    answer: "d",
    solution: `(1) True by Cauchy's theorem (or pairing $x$ with $x^{-1}$). (2) True. (3) True since $3$ is prime.<br>Answer: (d).`
  },
  {
    id: 15353, displayId: "Q53", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Which of the following is/are true?<br>1. Every cyclic group has a unique generator.<br>2. In a cyclic group, every element is a generator.<br>3. Every cyclic group has at least two generators.`,
    options: [
      { key: "a", text: "Only 1 and 3" },
      { key: "b", text: "Only 1 and 2" },
      { key: "c", text: "Only 2 and 3" },
      { key: "d", text: "All are false" }
    ],
    answer: "d",
    solution: `Counterexamples: $\\mathbb{Z}_3$ has 2 generators (disproves 1); the identity $e$ does not generate $\\mathbb{Z}_3$ (disproves 2); the trivial group $\\{e\\}$ has only 1 generator (disproves 3).<br>Answer: (d).`
  },
  {
    id: 15354, displayId: "Q54", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Consider the cyclic group of order 6 on $\\{1, a, b, c, d, e\\}$ (with $1$ as identity, $a^2=b, a^3=c, a^4=d, a^5=e, a^6=1$). Which elements are generators of the group?`,
    options: [
      { key: "a", text: "Only $a$" },
      { key: "b", text: "Only $a, c, 1$" },
      { key: "c", text: "Only $e, d$" },
      { key: "d", text: "Only $a, e$" }
    ],
    answer: "d",
    solution: `For a cyclic group of order $6$, generators are $a^k$ with $\\gcd(k, 6) = 1$, i.e., $k = 1$ ($a$) and $k = 5$ ($e$).<br>Answer: (d).`
  },
  {
    id: 15355, displayId: "Q55", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Consider the binary operation table:<pre class="code-block">* | a b c
--+------
a | a b c
b | b b c
c | c c c</pre>This is a table of a:`,
    options: [
      { key: "a", text: "Semigroup but not monoid" },
      { key: "b", text: "Monoid but not group" },
      { key: "c", text: "Group but not Abelian group" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `This is $\\max$ on $a < b < c$: associative with identity $a$, no inverses for $b, c$. Hence a monoid but not a group.<br>Answer: (b).`
  },
  {
    id: 15356, displayId: "Q56", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Let $G = \\left\\{\\begin{pmatrix}a&0\\\\2a&0\\end{pmatrix} : a \\in \\mathbb{Q}\\right\\}$. Under matrix multiplication, $G$ is a:`,
    options: [
      { key: "a", text: "Semigroup but not monoid" },
      { key: "b", text: "Monoid but not group" },
      { key: "c", text: "Group but not Abelian group" },
      { key: "d", text: "Abelian group" }
    ],
    answer: "b",
    solution: `Multiplying two matrices gives $\\begin{pmatrix}ab&0\\\\2ab&0\\end{pmatrix} \\in G$. It is closed, associative, and has identity $\\begin{pmatrix}1&0\\\\2&0\\end{pmatrix}$ ($a=1$), but $a=0$ has no inverse. Hence monoid but not group.<br>Answer: (b).`
  },
  {
    id: 15357, displayId: "Q57", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Let $G = \\left\\{\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}, \\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}, \\begin{pmatrix}-1&0\\\\0&1\\end{pmatrix}, \\begin{pmatrix}-1&0\\\\0&-1\\end{pmatrix}\\right\\}$. Under matrix multiplication, $G$ is:`,
    options: [
      { key: "a", text: "Semigroup but not monoid" },
      { key: "b", text: "Monoid but not group" },
      { key: "c", text: "Group but not Abelian group" },
      { key: "d", text: "Abelian group" }
    ],
    answer: "d",
    solution: `Diagonal matrices commute, $I \\in G$, and every matrix is its own inverse. This is isomorphic to $V_4$, an Abelian group.<br>Answer: (d).`
  },
  {
    id: 15358, displayId: "Q58", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Let $A = \\{1, 2, 3\\}$ and $G = \\{f \\mid f : A \\to A \\text{ is bijective}\\}$. Under composition, $G$ is:`,
    options: [
      { key: "a", text: "Semigroup but not monoid" },
      { key: "b", text: "Monoid but not group" },
      { key: "c", text: "Group but not Abelian group" },
      { key: "d", text: "Abelian group" }
    ],
    answer: "c",
    solution: `This is the symmetric group $S_3$ of order $6$, which is a non-Abelian group.<br>Answer: (c).`
  },
  {
    id: 15359, displayId: "Q59", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `If $a$ and $b$ are elements of a group $G$ satisfying $(ab)^3 = a^3 b^3$, then $(ba)^2$ equals:`,
    options: [
      { key: "a", text: "$a^2 b^2$" },
      { key: "b", text: "$b^2 a^2$" },
      { key: "c", text: "$ab$" },
      { key: "d", text: "$ba$" }
    ],
    answer: "a",
    solution: `Expanding $ababab = a^3 b^3$ and cancelling $a$ on the left and $b$ on the right gives $(ba)^2 = a^2 b^2$.<br>Answer: (a).`
  },
  {
    id: 15360, displayId: "Q60", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `If group $G$ is commutative, then $a^{-1} b^{-1} a b$ equals:`,
    options: [
      { key: "a", text: "$ab$" },
      { key: "b", text: "$ba$" },
      { key: "c", text: "$e$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `By commutativity, $a^{-1} b^{-1} a b = (a^{-1} a)(b^{-1} b) = e \\cdot e = e$.<br>Answer: (c).`
  },
  {
    id: 15361, displayId: "Q61", subject: "Discrete Mathematics", topic: "Group Theory", type: "MSQ", marks: 2,
    question: `Which of the following statement(s) is/are true?`,
    options: [
      { key: "a", text: "There is an Abelian group of order $n$ for every $n \\in \\mathbb{Z}^+$." },
      { key: "b", text: "If order of a group is $n$, then there is some element of order $n$." },
      { key: "c", text: "If $G$ is a finite group and $g \\in G$ has order $n$, then $g^{-1} = g^{n-1}$." },
      { key: "d", text: "None of the above" }
    ],
    answer: ["a", "c"],
    solution: `(a) True: $(\\mathbb{Z}_n, +_n)$ is an Abelian group of order $n$.<br>(b) False: $V_4$ has order $4$ but no element of order $4$.<br>(c) True: $g \\cdot g^{n-1} = g^n = e$.<br>Answer: (a), (c).`
  },
  {
    id: 15362, displayId: "Q62", subject: "Discrete Mathematics", topic: "Group Theory", type: "NAT", marks: 1,
    question: `The set $A = \\{0, 1, 2, \\ldots, 31\\}$ under $(a \\cdot b) \\bmod 32$ is not a group because many elements lack an inverse. How many elements in $A$ do <strong>not</strong> have an inverse?`,
    answer: "16",
    solution: `An element has an inverse mod $32$ iff $\\gcd(a, 32) = 1$, i.e., $a$ is odd. There are $16$ even elements (including $0$) that do not have an inverse.`
  },
  {
    id: 15363, displayId: "Q63", subject: "Discrete Mathematics", topic: "Group Theory", type: "NAT", marks: 1,
    question: `Consider the group $(\\{1, 3, 7, 9\\}, \\times_{10})$. What is the order of $3$?`,
    answer: "4",
    solution: `$3^1 = 3, 3^2 = 9, 3^3 = 7, 3^4 = 1 \\pmod{10}$. Thus $\\operatorname{ord}(3) = 4$.`
  },
  {
    id: 15364, displayId: "Q64", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Let $G$ be a group and $a * b * c = e$ for $a, b, c \\in G$. Then $b * c * a$ equals:`,
    options: [
      { key: "a", text: "$a$" },
      { key: "b", text: "$e$" },
      { key: "c", text: "$b$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `$abc = e \\implies bc = a^{-1} \\implies bca = a^{-1} a = e$.<br>Answer: (b).`
  },
  {
    id: 15365, displayId: "Q65", subject: "Discrete Mathematics", topic: "Group Theory", type: "NAT", marks: 1,
    question: `Suppose a group $G$ has an element $x$ such that $ax = x$ for all $a \\in G$. How many elements are in $G$?`,
    answer: "1",
    solution: `Right-cancelling $x$ from $ax = x = ex$ yields $a = e$ for every $a \\in G$. Hence $G = \\{e\\}$ has cardinality $1$.`
  },
  {
    id: 15366, displayId: "Q66", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Consider the cyclic group $G = \\{1, a, b, c, d, f, g, h\\}$ of order 8 (generator $a$: $a^1=a, a^2=g, a^3=c, a^4=b, a^5=f, a^6=d, a^7=h, a^8=1$ — from the table $a*f=1, d*f=h, d*a=f$). What is $d a^{-1}$?`,
    options: [
      { key: "a", text: "$h$" },
      { key: "b", text: "$g$" },
      { key: "c", text: "$f$" },
      { key: "d", text: "$d$" }
    ],
    answer: "a",
    solution: `From row $a$ of the table, $a * f = 1 \\implies a^{-1} = f$. From row $d$, $d * f = h$. Thus $da^{-1} = h$.<br>Answer: (a).`
  },
  {
    id: 15367, displayId: "Q67", subject: "Discrete Mathematics", topic: "Group Theory", type: "MSQ", marks: 2,
    question: `For the same cyclic group $G$ of order 8 from Q66, which of the following subsets are subgroups of $G$?`,
    options: [
      { key: "a", text: "$\\{1, b\\}$" },
      { key: "b", text: "$\\{1, a, b, h\\}$" },
      { key: "c", text: "$\\{1, b, d, g\\}$" },
      { key: "d", text: "$\\{1\\}$" }
    ],
    answer: ["a", "c", "d"],
    solution: `(a) Subgroup of order 2 ($b^2 = 1$).<br>(b) Not closed ($a * a = g \\notin \\{1, a, b, h\\}$).<br>(c) Unique subgroup of order 4 ($\\langle g \\rangle$).<br>(d) Trivial subgroup of order 1.<br>Answer: (a), (c), (d).`
  },
  {
    id: 15368, displayId: "Q68", subject: "Discrete Mathematics", topic: "Group Theory", type: "MSQ", marks: 2,
    question: `For the same group $G$ of order 8 from Q66, which of the following statement(s) is/are true?`,
    options: [
      { key: "a", text: "$G$ is an Abelian group." },
      { key: "b", text: "$G$ is a cyclic group." },
      { key: "c", text: "$G$ has an element of order $2$." },
      { key: "d", text: "None of the above" }
    ],
    answer: ["a", "b", "c"],
    solution: `$G$ is cyclic of order $8$ (generated by $a$), hence Abelian, and $b$ has order $2$ ($b^2 = 1$).<br>Answer: (a), (b), (c).`
  },
  {
    id: 15369, displayId: "Q69", subject: "Discrete Mathematics", topic: "Group Theory", type: "NAT", marks: 2,
    question: `Consider the binary operation $\\oplus$ on $\\mathbb{Z}$ defined by $a \\oplus b = ab - a - b + x$, where $x \\in \\mathbb{Z}$ is a constant. If $\\oplus$ is associative, what is the value of $x$?`,
    answer: "2",
    solution: `$(a \\oplus b) \\oplus c = (ab-a-b+x)c - (ab-a-b+x) - c + x = abc - ab - ac - bc + a + b + (x-1)c$.<br>$a \\oplus (b \\oplus c) = abc - ab - ac - bc + (x-1)a + b + c$.<br>Equating coefficients gives $x - 1 = 1 \\implies x = 2$.`
  },
  {
    id: 15370, displayId: "Q70", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `If $*$ is defined by $a * b = a + b + ab$ on $\\mathbb{R} - \\{-1\\}$, then the inverse of $\\frac{1}{3}$ is:`,
    options: [
      { key: "a", text: "$-\\frac{1}{4}$" },
      { key: "b", text: "$\\frac{1}{4}$" },
      { key: "c", text: "$\\frac{1}{6}$" },
      { key: "d", text: "$\\frac{1}{2}$" }
    ],
    answer: "a",
    solution: `Identity is $e = 0$. Solving $a + b + ab = 0 \\implies b = \\frac{-a}{1 + a}$. For $a = 1/3$, $b = \\frac{-1/3}{4/3} = -\\frac{1}{4}$.<br>Answer: (a).`
  },
  {
    id: 15371, displayId: "Q71", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Let $A = \\{a, b, c, d, e\\}$. How many binary operations on $A$ are possible with $e$ as an identity element?`,
    options: [
      { key: "a", text: "$5^{16}$" },
      { key: "b", text: "$5^{17}$" },
      { key: "c", text: "$4^{16}$" },
      { key: "d", text: "$4^{17}$" }
    ],
    answer: "a",
    solution: `For a set of size $n$ with a fixed identity, the identity's row and column ($2n - 1$ cells) are fixed, leaving $(n - 1)^2$ free cells each with $n$ choices. Here $n = 5 \\implies 5^{(5-1)^2} = 5^{16}$.<br>Answer: (a).`
  },
  {
    id: 15372, displayId: "Q72", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `How many commutative and non-commutative binary operations are possible on a set with $3$ elements?`,
    options: [
      { key: "a", text: "$3^6,\\ 3^6(3 - 1)$" },
      { key: "b", text: "$3^6,\\ 3^6(3^3 - 1)$" },
      { key: "c", text: "$3^9,\\ 3^6(3^3)$" },
      { key: "d", text: "$3^6,\\ 3^6$" }
    ],
    answer: "b",
    solution: `Total operations $= n^{n^2} = 3^9$. Commutative operations $= n^{n(n+1)/2} = 3^6$. Non-commutative $= 3^9 - 3^6 = 3^6(3^3 - 1)$.<br>Answer: (b).`
  },
  {
    id: 15373, displayId: "Q73", subject: "Discrete Mathematics", topic: "Group Theory", type: "MSQ", marks: 2,
    question: `Which of the following sets are rings with respect to usual addition and multiplication?`,
    options: [
      { key: "a", text: "$\\{0, 1, \\omega, \\omega^2\\}$, where $\\omega$ is a cube root of unity." },
      { key: "b", text: "The set $\\mathbb{Z}$ of all integers." },
      { key: "c", text: "The set $\\mathbb{R}$ of all real numbers." },
      { key: "d", text: "The set $\\mathbb{Q}$ of all rational numbers." }
    ],
    answer: ["b", "c", "d"],
    solution: `(a) Not closed under addition (e.g. $1 + 1 = 2$ not in the set). (b), (c), and (d) are standard rings.<br>Answer: (b), (c), (d).`
  },
  {
    id: 15374, displayId: "Q74", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `The set $A = \\{a + b\\sqrt{2} \\mid a, b \\in \\mathbb{Z}\\}$ under usual addition and multiplication forms a:`,
    options: [
      { key: "a", text: "Ring but not integral domain" },
      { key: "b", text: "Integral domain but not field" },
      { key: "c", text: "Field" },
      { key: "d", text: "Not a field" }
    ],
    answer: "b",
    solution: `$\\mathbb{Z}[\\sqrt{2}]$ is a subring of $\\mathbb{R}$ containing $1$, so it is a commutative ring with unity and no zero divisors (integral domain). It is not a field because $2$ has no inverse ($1/2 \\notin A$).<br>Answer: (b).`
  },
  {
    id: 15375, displayId: "Q75", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Which of the following is/are <strong>not</strong> subrings of $(\\mathbb{Z}, +, \\cdot)$?<br>1. Non-negative integers<br>2. Odd integers<br>3. Multiples of $3$`,
    options: [
      { key: "a", text: "Only 1" },
      { key: "b", text: "Only 2" },
      { key: "c", text: "Only 3" },
      { key: "d", text: "Only 1 and 2" }
    ],
    answer: "d",
    solution: `(1) Lacks additive inverses. (2) Lacks $0$ and not closed under addition. (3) $3\\mathbb{Z}$ is a subring of $\\mathbb{Z}$.<br>Answer: (d).`
  },
  {
    id: 15376, displayId: "Q76", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 2,
    question: `Let $R = \\{0, e, b, c\\}$ with addition and multiplication defined by:<pre class="code-block">+ | 0 e b c    · | 0 e b c
--+--------    --+--------
0 | 0 e b c    0 | 0 0 0 0
e | e 0 c b    e | 0 e b c
b | b c 0 e    b | 0 b e c
c | c b e 0    c | 0 c c 0</pre>The above algebraic structure is a:`,
    options: [
      { key: "a", text: "Ring but not integral domain" },
      { key: "b", text: "Integral domain but not field" },
      { key: "c", text: "Field" },
      { key: "d", text: "Not a field" }
    ],
    answer: "a",
    solution: `$(R, +)$ is $V_4$, multiplication is commutative with unity $e$, and distributive. However, $c \\cdot c = 0$ with $c \\ne 0$, so $c$ is a zero divisor. Thus $R$ is a ring but not an integral domain.<br>Answer: (a).`
  },
  {
    id: 15377, displayId: "Q77", subject: "Discrete Mathematics", topic: "Group Theory", type: "MCQ", marks: 1,
    question: `Which of the following is <strong>not</strong> an integral domain?`,
    options: [
      { key: "a", text: "$(\\mathbb{N}, +, \\cdot)$" },
      { key: "b", text: "$(\\mathbb{C}, +, \\cdot)$" },
      { key: "c", text: "$(\\mathbb{Q}, +, \\cdot)$" },
      { key: "d", text: "$(\\mathbb{R}, +, \\cdot)$" }
    ],
    answer: "a",
    solution: `$(\\mathbb{N}, +, \\cdot)$ is not even a ring (no additive identity or inverses). $\\mathbb{C}, \\mathbb{Q}, \\mathbb{R}$ are fields, hence integral domains.<br>Answer: (a).`
  }
];
