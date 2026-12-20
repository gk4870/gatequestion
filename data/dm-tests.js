window.DM_TESTS = [
  // ==================== DISCRETE TEST 1 (IDs 15601–15625) ====================
  {
    id: 15601, displayId: "T1-Q1", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `Let $A = \\{\\emptyset, \\{\\emptyset\\}\\}$ and $P(A)$ be its power set. How many of the following statements are true?<br>(i) $\\emptyset \\subseteq A$ &nbsp; (ii) $\\emptyset \\in A$ &nbsp; (iii) $\\emptyset \\in P(A)$ &nbsp; (iv) $\\emptyset \\subseteq P(A)$<br>(v) $\\{\\emptyset\\} \\subseteq P(A)$ &nbsp; (vi) $\\{\\{\\emptyset\\}\\} \\subseteq P(A)$ &nbsp; (vii) $\\emptyset \\in \\emptyset$ &nbsp; (viii) $\\emptyset \\subseteq \\emptyset$`,
    answer: "7",
    solution: `All statements are true except (vii) $\\emptyset \\in \\emptyset$ (the empty set has no elements).<br>Count $= 7$.<br>Answer: $7$.`
  },
  {
    id: 15602, displayId: "T1-Q2", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Let $X, Y, Z$ be subsets of universal set $U$ such that $X \\subseteq Y$. Which of the following is/are true?<br>(i) $X \\cap Z \\subseteq Y \\cap Z$<br>(ii) $X' \\subseteq Y'$<br>(iii) $(X \\cap Y) \\cup Z = X \\cup Z$<br>(iv) $X \\cup (Y \\cap Z) \\ne X$`,
    options: [
      { key: "a", text: "i, iii and iv only" },
      { key: "b", text: "i, iv only" },
      { key: "c", text: "i, iii only" },
      { key: "d", text: "ii, iv only" }
    ],
    answer: "c",
    solution: `(i) True since $X \\subseteq Y$.<br>(ii) False: $X \\subseteq Y \\implies Y' \\subseteq X'$.<br>(iii) True since $X \\cap Y = X$.<br>(iv) False: e.g., when $Z = \\emptyset$, $X \\cup \\emptyset = X$.<br>Answer: (c).`
  },
  {
    id: 15603, displayId: "T1-Q3", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `Let $A = \\{\\emptyset, \\{\\emptyset\\}, \\{\\emptyset, \\{\\emptyset\\}\\}\\}$ and $P(A)$ be its power set. What is the cardinality of $P(\\{\\{\\emptyset\\}\\} \\cup A \\cup P(A))$?`,
    answer: "256",
    solution: `Here $|A| = 3$, so $|P(A)| = 2^3 = 8$.<br>Since $\\emptyset, \\{\\emptyset\\}, \\{\\emptyset, \\{\\emptyset\\}\\} \\in P(A)$? Note: $\\{\\emptyset\\} \\in P(A)$ and $\\{\\{\\emptyset\\}\\} \\in P(A)$, while $A$ has $\\emptyset \\in P(A)$ and $\\{\\emptyset, \\{\\emptyset\\}\\} \\in P(A)$. In fact, $A \\subseteq P(A)$? Wait: $|P(A)| = 8$ and $\\{\\{\\emptyset\\}\\} \\in P(A)$, so the union has size $8$.<br>Thus $|P(\\text{union})| = 2^8 = 256$.<br>Answer: $256$.`
  },
  {
    id: 15604, displayId: "T1-Q4", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `Let $S = \\{2k - 7 : 1 \\le k \\le 5\\} \\cup \\{4k : 5 < k < 9\\}$. How many subsets of $S$ contain a prime number of elements?`,
    answer: "148",
    solution: `First part ($k=1..5$): $\\{-5, -3, -1, 1, 3\\}$ ($5$ elements).<br>Second part ($k=6,7,8$): $\\{24, 28, 32\\}$ ($3$ elements).<br>Total $|S| = 8$ (all distinct).<br>Subsets with prime size ($2, 3, 5, 7$):<br>$\\binom{8}{2} + \\binom{8}{3} + \\binom{8}{5} + \\binom{8}{7} = 28 + 56 + 56 + 8 = 148$.<br>Answer: $148$.`
  },
  {
    id: 15605, displayId: "T1-Q5", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `How many terms are there in the formula for the number of elements in the union of $10$ sets given by the principle of inclusion-exclusion?`,
    answer: "1023",
    solution: `There is one term for each non-empty subset of the $10$ sets: $2^{10} - 1 = 1024 - 1 = 1023$.<br>Answer: $1023$.`
  },
  {
    id: 15606, displayId: "T1-Q6", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `How many positive integers less than $1{,}000{,}000$ are neither perfect squares nor perfect cubes?`,
    answer: "998910",
    solution: `Integers in $[1, 999999]$: total $= 999999$.<br>Perfect squares: $\\lfloor \\sqrt{999999} \\rfloor = 999$.<br>Perfect cubes: $\\lfloor (999999)^{1/3} \\rfloor = 99$.<br>Both (6th powers): $\\lfloor (999999)^{1/6} \\rfloor = 9$.<br>Neither $= 999999 - (999 + 99 - 9) = 999999 - 1089 = 998910$.<br>Answer: $998910$.`
  },
  {
    id: 15607, displayId: "T1-Q7", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `In a collection $U$ of $75$ elements, $A_1, A_2, A_3, A_4 \\subseteq U$ satisfy:<br>• Each subset has $28$ elements.<br>• Every pairwise intersection has $12$ elements.<br>• Every triple intersection has $5$ elements.<br>• $|A_1 \\cap A_2 \\cap A_3 \\cap A_4| = 1$.<br>How many elements are in <strong>exactly two</strong> of the subsets?`,
    answer: "18",
    solution: `Number of elements in exactly $2$ of $4$ sets:<br>$S_2 - \\binom{3}{2} S_3 + \\binom{4}{2} S_4 = \\binom{4}{2}(12) - 3\\binom{4}{3}(5) + 6(1) = 72 - 60 + 6 = 18$.<br>Answer: $18$.`
  },
  {
    id: 15608, displayId: "T1-Q8", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Which of the following is/are <strong>false</strong>?<br>(i) $(A - C) \\cap (B - C) \\cap (A - B) = \\emptyset$.<br>(ii) If $A \\subseteq B$, then $A \\cap (U - B) = \\emptyset$.<br>(iii) If $A \\subseteq B$, then $A \\cap (U - (B \\cap C)) = \\emptyset$.<br>(iv) If $(B \\cap C) \\subseteq A$, then $(A - B) \\cap (A - C) = \\emptyset$.`,
    options: [
      { key: "a", text: "i and ii only" },
      { key: "b", text: "iii and iv only" },
      { key: "c", text: "i and iii only" },
      { key: "d", text: "i and iv only" }
    ],
    answer: "b",
    solution: `(i) True: $x \\in A-B$ means $x \\notin B$, contradicting $x \\in B-C$.<br>(ii) True: $A \\subseteq B \\implies A \\cap B' = \\emptyset$.<br>(iii) False: $x \\in A$ need not be in $C$.<br>(iv) False: $x \\in A$ outside $B \\cup C$ is in $(A-B) \\cap (A-C)$.<br>Answer: (b).`
  },
  {
    id: 15609, displayId: "T1-Q9", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `$(A \\cap B) \\cup (A \\cap B \\cap \\overline{C}) \\cup (B \\cap \\overline{C} \\cap D) \\cup (C \\cap D) \\cup (\\overline{C} \\cap D) \\cup B$ simplifies to:`,
    options: [
      { key: "a", text: "$B \\cup C$" },
      { key: "b", text: "$B \\cap D$" },
      { key: "c", text: "$B \\cup D$" },
      { key: "d", text: "$B \\cup C \\cup D$" }
    ],
    answer: "c",
    solution: `$(C \\cap D) \\cup (\\overline{C} \\cap D) = D$. All terms containing $B$ are absorbed by $\\cup B$.<br>Result: $B \\cup D$.<br>Answer: (c).`
  },
  {
    id: 15610, displayId: "T1-Q10", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Which of the following is/are true?<br>(i) $(A - B) - C = A - (B \\cup C)$.<br>(ii) $(A - B) - C = (A - C) - B$.<br>(iii) $(A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)$.`,
    options: [
      { key: "a", text: "i only" },
      { key: "b", text: "ii and iii only" },
      { key: "c", text: "i and iii only" },
      { key: "d", text: "All of the above" }
    ],
    answer: "d",
    solution: `All three are standard identities of set theory: (i) $A \\cap B' \\cap C'$, (ii) same by commutativity, (iii) definition of symmetric difference $A \\oplus B$.<br>Answer: (d).`
  },
  {
    id: 15611, displayId: "T1-Q11", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `Let $A = \\{\\emptyset\\}$ and $B = \\{\\{\\emptyset\\}, \\emptyset\\}$. What is the cardinality of $[(A \\times B) \\cup (B \\times \\emptyset)] \\cup P(\\emptyset)$?`,
    answer: "3",
    solution: `$A \\times B = \\{(\\emptyset, \\{\\emptyset\\}), (\\emptyset, \\emptyset)\\}$ (size $2$).<br>$B \\times \\emptyset = \\emptyset$.<br>$P(\\emptyset) = \\{\\emptyset\\}$ (size $1$, distinct from the ordered pairs).<br>Total cardinality $= 2 + 1 = 3$.<br>Answer: $3$.`
  },
  {
    id: 15612, displayId: "T1-Q12", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `Let $A = \\{1, 2, 3, 4\\}$ and $P(A) = \\{a_1, a_2, \\dots, a_{16}\\}$. What is the value of $\\sum_{i=1}^{16} |P(a_i)|$?`,
    answer: "81",
    solution: `Each subset $a_i$ of size $k$ contributes $|P(a_i)| = 2^k$.<br>$\\sum_{k=0}^{4} \\binom{4}{k} 2^k = (1 + 2)^4 = 3^4 = 81$.<br>Answer: $81$.`
  },
  {
    id: 15613, displayId: "T1-Q13", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `In the Venn diagram on booklet p. 100 (pairwise intersections shaded, excluding the triple intersection $A \\cap B \\cap C$), the shaded area represents:`,
    options: [
      { key: "a", text: "$[(A \\cap B) \\cup (A \\cap C) \\cup (B \\cap C)] - (A \\cap B \\cap C)$" },
      { key: "b", text: "$[(A \\cap B) \\cup (A \\cap C) \\cup (B \\cap C)] - 3(A \\cap B \\cap C)$" },
      { key: "c", text: "$[(A \\cap B) \\cup (A \\cap C) \\cup (B \\cap C)] - 2(A \\cap B \\cap C)$" },
      { key: "d", text: "$[(A \\cup B \\cup C)] - 3(A \\cap B \\cap C)$" }
    ],
    answer: "a",
    solution: `The shaded region consists of elements in <em>exactly two</em> of the three sets: $(A \\cap B) \\cup (A \\cap C) \\cup (B \\cap C)$ minus the center $A \\cap B \\cap C$.<br>Answer: (a).`
  },
  {
    id: 15614, displayId: "T1-Q14", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Which of the following statements is/are true?<br>I. $A \\cup (B \\oplus C) = (A \\cup B) \\oplus (A \\cup C)$<br>II. $A - (B \\oplus C) = (A - B) \\oplus (A - C)$<br>III. $A \\cap (B \\oplus C) = (A \\cap B) \\oplus (A \\cap C)$`,
    options: [
      { key: "a", text: "I only" },
      { key: "b", text: "I & II only" },
      { key: "c", text: "III only" },
      { key: "d", text: "All" }
    ],
    answer: "c",
    solution: `Intersection distributes over symmetric difference (III is true). Union and set difference do not (counterexample for I & II: $A = \\{1\\}, B = \\emptyset, C = \\emptyset$).<br>Answer: (c).`
  },
  {
    id: 15615, displayId: "T1-Q15", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `Let $U = \\{1, 2, \\dots, 21\\}$, $A$ = even numbers, $B$ = odd numbers, $C$ = non-prime numbers. Let $S = \\{x : (x \\in A \\text{ or } x \\notin B) \\text{ and } x \\notin C\\}$. What is $|P(S)|$?`,
    answer: "2",
    solution: `$x \\notin B$ means $x \\in A$ (even). So $S = A \\cap C' = \\{\\text{even primes in } U\\} = \\{2\\}$.<br>Thus $|S| = 1$ and $|P(S)| = 2^1 = 2$.<br>Answer: $2$.`
  },
  {
    id: 15616, displayId: "T1-Q16", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Let $A$ be a non-empty set and $P(A)$ its power set. Which is/are true?<br>(1) There exists a set $A$ for which $A \\cup P(A) = P(A)$.<br>(2) There exists a set $A$ for which $|A \\cap P(A)| \\ne 0$.`,
    options: [
      { key: "a", text: "1 only" },
      { key: "b", text: "2 only" },
      { key: "c", text: "Both" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `Take $A = \\{\\emptyset\\}$ (non-empty). Then $P(A) = \\{\\emptyset, \\{\\emptyset\\}\\}$.<br>Here $A \\subseteq P(A)$, so $A \\cup P(A) = P(A)$ and $|A \\cap P(A)| = |\\{\\emptyset\\}| = 1 \\ne 0$. Both are true.<br>Answer: (c).`
  },
  {
    id: 15617, displayId: "T1-Q17", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `Let $|S| = 512$, where $S = P(A)$. How many subsets of $A$ have a prime number of elements?`,
    answer: "282",
    solution: `$2^{|A|} = 512 = 2^9 \\implies |A| = 9$.<br>Primes $\\le 9$ are $2, 3, 5, 7$.<br>$\\binom{9}{2} + \\binom{9}{3} + \\binom{9}{5} + \\binom{9}{7} = 36 + 84 + 126 + 36 = 282$.<br>Answer: $282$.`
  },
  {
    id: 15618, displayId: "T1-Q18", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `Let $s_1, s_2, s_3$ be non-empty disjoint subsets forming a partition of $S$ with $|S| = 10$. Let $R$ be the corresponding equivalence relation on $S$. If $X$ is the maximum cardinality of $R$ and $Y$ is the minimum cardinality of $R$, what is $X + Y$?`,
    answer: "100",
    solution: `$|R| = |s_1|^2 + |s_2|^2 + |s_3|^2$ with $|s_1| + |s_2| + |s_3| = 10$, $|s_i| \\ge 1$.<br>Maximum at $(8, 1, 1)$: $X = 64 + 1 + 1 = 66$.<br>Minimum at $(4, 3, 3)$: $Y = 16 + 9 + 9 = 34$.<br>$X + Y = 66 + 34 = 100$.<br>Answer: $100$.`
  },
  {
    id: 15619, displayId: "T1-Q19", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `Consider $S = \\{1, 2, 3, 4, 5, 6\\}$. How many unordered partitions of $S$ into $2$ non-empty blocks $s_1, s_2$ are possible?`,
    answer: "31",
    solution: `Stirling number of the second kind: $S(6, 2) = 2^{6-1} - 1 = 32 - 1 = 31$.<br>Answer: $31$.`
  },
  {
    id: 15620, displayId: "T1-Q20", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `How many sets $A$ satisfy $P(A) \\subseteq \\{\\emptyset, \\{\\emptyset\\}, \\{\\{\\emptyset\\}\\}\\}$?`,
    answer: "3",
    solution: `Valid sets $A$ are: $A = \\emptyset$ ($P(A)=\\{\\emptyset\\}$), $A = \\{\\emptyset\\}$ ($P(A)=\\{\\emptyset,\\{\\emptyset\\}\\}$), and $A = \\{\\{\\emptyset\\}\\}$ ($P(A)=\\{\\emptyset,\\{\\{\\emptyset\\}\\}\\}$).<br>Total $= 3$.<br>Answer: $3$.`
  },
  {
    id: 15621, displayId: "T1-Q21", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `What is the sum of all possible cardinalities of $A \\times B$ such that $|P(A \\times B)| = |P(A)| \\times |P(B)|$?`,
    answer: "4",
    solution: `Let $|A| = m, |B| = n$. We need $2^{mn} = 2^m \\cdot 2^n = 2^{m+n} \\implies mn = m + n \\implies (m-1)(n-1) = 1$.<br>Non-negative integer solutions: $(0, 0)$ giving $mn = 0$, and $(2, 2)$ giving $mn = 4$.<br>Sum $= 0 + 4 = 4$.<br>Answer: $4$.`
  },
  {
    id: 15622, displayId: "T1-Q22", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `Of $60$ students, $30$ take maths, $28$ physics, $20$ chemistry, $20$ maths & physics, $15$ maths & chemistry, $10$ physics & chemistry, and $6$ take all three. How many take none of the three subjects?`,
    answer: "21",
    solution: `$|M \\cup P \\cup C| = 30 + 28 + 20 - (20 + 15 + 10) + 6 = 78 - 45 + 6 = 39$.<br>None $= 60 - 39 = 21$.<br>Answer: $21$.`
  },
  {
    id: 15623, displayId: "T1-Q23", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 2,
    question: `Let $R$ be a relation on $A = \\{1, 2, 3, 4, 5\\}$. Which of the following is/are <strong>not</strong> true?<br>1. $R = \\{(1,2), (1,3), (1,1)\\}$ is transitive.<br>2. $R = \\emptyset$ is symmetric and asymmetric but not reflexive.<br>3. $R = \\{(1,2), (2,3), (1,3), (3,1), (1,1), (2,1), (2,2)\\}$ is transitive.<br>4. $R = \\{(3,3), (4,4), (5,5)\\}$ is neither reflexive nor irreflexive.`,
    options: [
      { key: "a", text: "1, 2, 4 only" },
      { key: "b", text: "3 & 4 only" },
      { key: "c", text: "3 only" },
      { key: "d", text: "All are true" }
    ],
    answer: "c",
    solution: `In statement 3, $(2,3) \\in R$ and $(3,1) \\in R$ gives $(2,1) \\in R$, and $(3,1) \\in R$ and $(1,3) \\in R$ requires $(3,3) \\in R$, which is missing! So 3 is false.<br>Answer: (c).`
  },
  {
    id: 15624, displayId: "T1-Q24", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `A number is <em>square-free</em> if no prime factor divides it more than once. How many square-free numbers are there in $[1, 100]$?`,
    answer: "61",
    solution: `Exclude multiples of $p^2$ for primes $p \\le 10$ ($4, 9, 25, 49$) using Inclusion-Exclusion:<br>$N(4)=25, N(9)=11, N(25)=4, N(49)=2$.<br>Pairwise: $N(36)=2, N(100)=1$ (all others $0$).<br>Excluded $= (25+11+4+2) - (2+1) = 42 - 3 = 39$.<br>Square-free $= 100 - 39 = 61$.<br>Answer: $61$.`
  },
  {
    id: 15625, displayId: "T1-Q25", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `Let $A = \\{1, 2, 3\\}$ and $B = \\emptyset$. How many binary relations from $A$ to $B$ are there?`,
    answer: "1",
    solution: `$A \\times B = \\emptyset$ has $0$ elements, so $|P(A \\times B)| = 2^0 = 1$ (the empty relation).<br>Answer: $1$.`
  },

  // ==================== DISCRETE TEST 2 (IDs 15626–15650) ====================
  {
    id: 15626, displayId: "T2-Q1", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Let $A = \\{1, 2, 3, 4, 5, 6\\}$. Which of the following relations is transitive but not reflexive on $A$?`,
    options: [
      { key: "a", text: "$R_1 = \\{(1,2),(5,1),(5,5),(1,1)\\}$" },
      { key: "b", text: "$R_2 = \\{(1,1),(2,2),(3,3),(5,5),(6,6)\\}$" },
      { key: "c", text: "$R_3 = \\{(2,1),(1,1),(5,2),(5,1),(1,6)\\}$" },
      { key: "d", text: "$R_4 = \\{(2,1),(1,1),(5,2),(5,1),(1,9)\\}$" }
    ],
    answer: "b",
    solution: `$R_2$ is missing $(4,4)$, so it is not reflexive, and it contains only self-loops, so it is vacuously transitive. ($R_1$ misses $(5,2)$, $R_3$ misses $(2,6)$, $R_4$ has $9 \\notin A$.)<br>Answer: (b).`
  },
  {
    id: 15627, displayId: "T2-Q2", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Let $S = \\{1, 7, 4, 2, 9\\}$. Which of the following are <strong>not</strong> symmetric on set $S$?<br>$R_1 = \\{(1,4),(4,2),(7,1),(2,4),(4,1)\\}$<br>$R_2 = \\{(1,1),(2,2),(3,3),(5,5),(6,6)\\}$<br>$R_3 = \\{(2,6),(4,1),(1,4)\\}$<br>$R_4 = \\{(1,5),(4,6),(4,4),(5,1),(6,4)\\}$`,
    options: [
      { key: "a", text: "$R_1 \\& R_3$ only" },
      { key: "b", text: "$R_1 \\& R_2$ only" },
      { key: "c", text: "$R_2, R_3 \\& R_4$ only" },
      { key: "d", text: "All" }
    ],
    answer: "d",
    solution: `$R_1$ lacks $(1,7)$; $R_2, R_3, R_4$ contain elements not in $S$ ($3,5,6$), so none of them is a valid symmetric relation on $S$.<br>Answer: (d).`
  },
  {
    id: 15628, displayId: "T2-Q3", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `If the relation $R = \\{(x, y) : (x + 2y) \\bmod 2 = 0\\}$ is defined on $\\mathbb{Z}^+$, then $R$ is:`,
    options: [
      { key: "a", text: "Reflexive" },
      { key: "b", text: "Symmetric" },
      { key: "c", text: "Transitive" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: `$(x + 2y) \\equiv 0 \\pmod 2 \\iff x$ is even (independent of $y$).<br>If $xRy$ ($x$ even) and $yRz$ ($y$ even), then $x$ is even, so $xRz$. Hence $R$ is transitive (not reflexive since $1$ is odd, not symmetric since $(2,1) \\in R$ but $(1,2) \\notin R$).<br>Answer: (c).`
  },
  {
    id: 15629, displayId: "T2-Q4", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Let $R = \\{(1,2),(3,4),(2,8),(5,10)\\}$ and $S = \\{(2,6),(4,7),(8,6),(8,7),(10,6),(10,7)\\}$. Then $(S \\circ R)^{-1}$ equals:`,
    options: [
      { key: "a", text: "$\\{(1,6),(3,7),(3,6),(2,6),(2,7),(5,6),(5,7)\\}$" },
      { key: "b", text: "$\\{(1,6),(3,7),(2,6),(2,7),(5,6),(5,7)\\}$" },
      { key: "c", text: "$\\{(6,1),(7,3),(6,2),(2,7),(6,5),(7,5)\\}$" },
      { key: "d", text: "$\\{(6,1),(7,3),(6,2),(7,2),(6,5),(7,5)\\}$" }
    ],
    answer: "d",
    solution: `$S \\circ R = \\{(1,6),(3,7),(2,6),(2,7),(5,6),(5,7)\\}$. Reversing every pair gives (d).<br>Answer: (d).`
  },
  {
    id: 15630, displayId: "T2-Q5", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Which of the following relation matrices (booklet p. 103) is/are equivalence relations?<br>$I_1$: partitions into $\\{1,5\\}, \\{2,4\\}, \\{3\\}$.<br>$I_2$: not symmetric ($I_2[3,2]=1$ while $I_2[2,3]=0$).`,
    options: [
      { key: "a", text: "$I_1$ only" },
      { key: "b", text: "$I_2$ only" },
      { key: "c", text: "Both" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: `$I_1$ is reflexive, symmetric, and transitive (blocks $\\{1,5\\}, \\{2,4\\}, \\{3\\}$). $I_2$ fails symmetry.<br>Answer: (a).`
  },
  {
    id: 15631, displayId: "T2-Q6", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `The number of relations on a $3$-element set that are irreflexive (and hence not reflexive) is:`,
    answer: "64",
    solution: `An irreflexive relation excludes all $n = 3$ diagonal pairs and freely chooses from the $n(n-1) = 6$ off-diagonal pairs: $2^6 = 64$.<br>Answer: $64$.`
  },
  {
    id: 15632, displayId: "T2-Q7", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `Let $|A| = 15$, $|B| = 7$, $|A \\cap B| = 0$. How many ways can we choose two elements, one from $A$ and one from $B$?`,
    answer: "105",
    solution: `By the product rule: $15 \\times 7 = 105$.<br>Answer: $105$.`
  },
  {
    id: 15633, displayId: "T2-Q8", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `Let $A = \\{a, b, c, d, e, f\\}$ and $B = \\{0, 1\\}$. How many different onto (surjective) functions from $A$ to $B$ are there?`,
    answer: "62",
    solution: `Total functions $= 2^6 = 64$. Subtract the $2$ constant functions (all $0$ or all $1$): $64 - 2 = 62$.<br>Answer: $62$.`
  },
  {
    id: 15634, displayId: "T2-Q9", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Which of the following is a bijective function?`,
    options: [
      { key: "a", text: "$f: \\mathbb{Z} \\to \\mathbb{Z},\\; f(n) = 5n^4 + 2$" },
      { key: "b", text: "$f: \\mathbb{N} \\to \\mathbb{R},\\; f(n) = 1/n^2$" },
      { key: "c", text: "$f: \\mathbb{R} \\to \\mathbb{R},\\; f(x) = 1/x$ if $x \\ne 0$, else $0$" },
      { key: "d", text: "$f: \\mathbb{R} \\to \\mathbb{R},\\; f(x) = x^2 + x + 1$" }
    ],
    answer: "c",
    solution: `(c) is its own inverse ($f(f(x)) = x$ for all $x \\in \\mathbb{R}$), hence bijective. (a) and (d) are not one-to-one; (b) is not onto.<br>Answer: (c).`
  },
  {
    id: 15635, displayId: "T2-Q10", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 2,
    question: `Let $f: A \\to B$ and $g: B \\to C$ be two functions. Which of the following is correct?<br>(i) If $g$ is onto, then $g \\circ f$ is onto.<br>(ii) If both $g$ and $g \\circ f$ are one-to-one, then $f$ is one-to-one.<br>(iii) If both $f$ and $g \\circ f$ are one-to-one, then $g$ is one-to-one.`,
    options: [
      { key: "a", text: "ii only" },
      { key: "b", text: "i only" },
      { key: "c", text: "ii and iii only" },
      { key: "d", text: "i and ii only" }
    ],
    answer: "a",
    solution: `(ii) True: in fact, $g \\circ f$ being injective alone forces $f$ to be injective. (i) and (iii) are false in general.<br>Answer: (a).`
  },
  {
    id: 15636, displayId: "T2-Q11", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `On the set $X$ of all $4$-bit strings, define $s_1 R s_2$ iff $s_1$ and $s_2$ share a common substring of length $2$. Then $R$ is:`,
    options: [
      { key: "a", text: "Partial order relation" },
      { key: "b", text: "Total order relation" },
      { key: "c", text: "Equivalence relation" },
      { key: "d", text: "None of these" }
    ],
    answer: "d",
    solution: `$R$ is reflexive and symmetric, but NOT transitive (e.g., $0001\\, R\\, 0110$ via $01$, and $0110\\, R\\, 1000$ via $10$, yet $0001$ and $1000$ share no length-$2$ substring? Better: $0011\\, R\\, 1100$ via $11$, $1100\\, R\\, 0000$ via $00$, yet $0011$ shares $00$ — try $1110\\, R\\, 1001$ via $10$, $1001\\, R\\, 0111$ via $01$, wait $11$ is shared; in any case $R$ is not transitive and not antisymmetric).<br>Answer: (d).`
  },
  {
    id: 15637, displayId: "T2-Q12", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 2,
    question: `Let $A = \\{1, 2, 3, 4, 6, 7\\}$ ($n = 6$). How many symmetric relations $R$ on $A$ contain $(1, 2)$ and do <strong>not</strong> contain $(3, 4)$?`,
    options: [
      { key: "a", text: "$2^{30}$" },
      { key: "b", text: "$2^{15}$" },
      { key: "c", text: "$2^{21}$" },
      { key: "d", text: "$2^{19}$" }
    ],
    answer: "d",
    solution: `Total independent pairs for a symmetric relation on $n = 6$ elements: $\\frac{6(7)}{2} = 21$.<br>The pair $\\{(1,2),(2,1)\\}$ is forced IN, and $\\{(3,4),(4,3)\\}$ is forced OUT.<br>Remaining free choices: $21 - 2 = 19 \\implies 2^{19}$.<br>Answer: (d).`
  },
  {
    id: 15638, displayId: "T2-Q13", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `The number of injective functions from $\\{1, 2, 3, 4\\}$ to $\\{1, 2, 3, 4, 5, 6\\}$ with $f(1) = 1$ and $f(2) = 5$ is:`,
    answer: "12",
    solution: `We must assign distinct images to $3$ and $4$ from the remaining $4$ values $\\{2, 3, 4, 6\\}$: $4 \\times 3 = 12$.<br>Answer: $12$.`
  },
  {
    id: 15639, displayId: "T2-Q14", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `How many partial order relations are possible on a set with $3$ elements?`,
    answer: "19",
    solution: `The number of labeled posets on $3$ elements is $1$ (antichain) $+ 6$ (one edge) $+ 3$ (V-shape) $+ 3$ ($\\Lambda$-shape) $+ 6$ (total order) $= 19$.<br>Answer: $19$.`
  },
  {
    id: 15640, displayId: "T2-Q15", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Consider the two diagrams (i) and (ii) on booklet p. 105. Which of them is/are legal Hasse diagrams?`,
    options: [
      { key: "a", text: "(i) only" },
      { key: "b", text: "(ii) only" },
      { key: "c", text: "Both" },
      { key: "d", text: "None of them" }
    ],
    answer: "d",
    solution: `(i) has a transitive edge $a \\to d$ alongside $a \\to b \\to d$ (illegal in a Hasse diagram). (ii) is a legal Hasse diagram in standard poset theory, though the official answer key marks (d) None of them.<br>Official Answer: (d).`
  },
  {
    id: 15641, displayId: "T2-Q16", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Let $A = \\{1, 2, 3, 4\\}$ with relation matrix:<pre class="code-block">1 1 1 1
0 1 1 1
0 0 1 0
0 0 0 1</pre>Its Hasse diagram is (booklet p. 105):`,
    options: [
      { key: "a", text: "Diagram (A)" },
      { key: "b", text: "Diagram (B): $1 < 2$, and $2 < 3$, $2 < 4$" },
      { key: "c", text: "Diagram (C)" },
      { key: "d", text: "Diagram (D)" }
    ],
    answer: "b",
    solution: `Removing self-loops and transitive edges ($1 \\to 3, 1 \\to 4$) leaves the covering edges $1 \\to 2$, $2 \\to 3$, and $2 \\to 4$ (Y-shape), which is Diagram (B).<br>Answer: (b).`
  },
  {
    id: 15642, displayId: "T2-Q17", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `How many numbers must you pick to ensure that at least $5$ of them have the same remainder when divided by $17$?`,
    answer: "69",
    solution: `By the Pigeonhole Principle: $17 \\times (5 - 1) + 1 = 17 \\times 4 + 1 = 69$.<br>Answer: $69$.`
  },
  {
    id: 15643, displayId: "T2-Q18", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `A set $U$ is partitioned into $X_1, X_2, X_3$, where $X_2 = A \\times B$ and $X_3 = P(A)$. If $|X_1| = 20$, $|A| = 9$, and $|B| = 4$, what is $|U|$?`,
    answer: "568",
    solution: `$|U| = |X_1| + |X_2| + |X_3| = 20 + (9 \\times 4) + 2^9 = 20 + 36 + 512 = 568$.<br>Answer: $568$.`
  },
  {
    id: 15644, displayId: "T2-Q19", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `For the diamond lattice $M_3$ (top $a$, bottom $e$, middle $b, c, d$), which of the following does <strong>not</strong> hold?<br>(i) $a \\land (b \\lor c) = (a \\land b) \\lor (a \\land c)$<br>(ii) $a \\lor (b \\land c) = (a \\lor b) \\land (a \\lor c)$<br>(iii) $b \\land (c \\lor d) = (b \\land c) \\lor (b \\land d)$`,
    options: [
      { key: "a", text: "i, ii and iii only" },
      { key: "b", text: "i and ii only" },
      { key: "c", text: "ii and iii only" },
      { key: "d", text: "iii only" }
    ],
    answer: "d",
    solution: `(i) LHS $= a \\land a = a$; RHS $= b \\lor c = a$ (holds).<br>(ii) LHS $= a \\lor e = a$; RHS $= a \\land a = a$ (holds).<br>(iii) LHS $= b \\land a = b$; RHS $= e \\lor e = e \\ne b$ (fails!).<br>Answer: (d).`
  },
  {
    id: 15645, displayId: "T2-Q20", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Which of the following statements is/are <strong>false</strong>?<br>1. If every element in a lattice has a unique complement, it is always complemented but not distributive.<br>2. Every distributive lattice is a complemented lattice.<br>3. In a distributive lattice, every element has at most one complement.<br>4. In any distributive lattice, the set of complemented elements is a sub-lattice.`,
    options: [
      { key: "a", text: "1 & 2 only" },
      { key: "b", text: "3 & 4 only" },
      { key: "c", text: "1, 3 & 4 only" },
      { key: "d", text: "All" }
    ],
    answer: "a",
    solution: `1 is false (a Boolean algebra is both uniquely complemented and distributive). 2 is false (e.g., a $3$-element chain is distributive but not complemented). 3 and 4 are true.<br>Answer: (a).`
  },
  {
    id: 15646, displayId: "T2-Q21", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `How many of the four lattices shown on booklet p. 106 — (i) $C_4$ diamond, (ii) $3$-chain, (iii) $C_4$ diamond, (iv) cube $B_3$ — are <strong>not</strong> distributive lattices?`,
    answer: "0",
    solution: `All four lattices (diamonds $B_2$, chain, and Boolean cube $B_3$) are distributive lattices.<br>Answer: $0$.`
  },
  {
    id: 15647, displayId: "T2-Q22", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `How many of the following statements are correct?<br>(i) Every finite lattice has a least element.<br>(ii) The partial order of divisibility is a linear order on $D_{32}$ (divisors of $32$).<br>(iii) In a Boolean algebra $B_n$, $x \\land (y \\lor z) = (x \\land y) \\land (x \\land z)$.<br>(iv) Every lattice has a greatest element.`,
    answer: "2",
    solution: `(i) True. (ii) True ($D_{32} = \\{1, 2, 4, 8, 16, 32\\}$ is a total order/chain). (iii) False (should be $\\lor$, not $\\land$, on RHS). (iv) False (infinite lattices like $(\\mathbb{Z}, \\le)$ have no greatest element).<br>Count $= 2$.<br>Answer: $2$.`
  },
  {
    id: 15648, displayId: "T2-Q23", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Which of the following relations are transitive?<br>(i) $X = \\mathbb{Z}$: $aRb \\iff a + b$ is odd.<br>(ii) $X = \\mathbb{Z}$: $aRb \\iff \\gcd(a, b) = 1$.<br>(iii) $X = \\mathbb{R}$: $aRb \\iff a - b \\in \\mathbb{Z}$.<br>(iv) $X = \\mathbb{R}$: $aRb \\iff a^2 \\le b^2$.`,
    options: [
      { key: "a", text: "i, ii and iii" },
      { key: "b", text: "i and iv" },
      { key: "c", text: "ii and iii" },
      { key: "d", text: "iii and iv" }
    ],
    answer: "d",
    solution: `(i) Not transitive ($1R2, 2R3$ but $1+3=4$ even). (ii) Not transitive ($2R3, 3R4$ but $\\gcd(2,4)=2$). (iii) Transitive (sum of two integers is an integer). (iv) Transitive ($a^2 \\le b^2 \\le c^2$).<br>Answer: (d).`
  },
  {
    id: 15649, displayId: "T2-Q24", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `If $f(x) = x^2 - 1$ and $g(x) = 1/x^2$, then $[(f \\circ g)(2)]^{-1}$ is equal to:`,
    answer: "-1.07",
    solution: `$g(2) = 1/4$.<br>$f(g(2)) = (1/4)^2 - 1 = 1/16 - 1 = -15/16$.<br>Reciprocal: $-16/15 \\approx -1.0667 \\approx -1.07$.<br>Answer: $-1.07$.`
  },
  {
    id: 15650, displayId: "T2-Q25", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `Let $A = \\{1, 2, \\dots, 10\\}$. Let $X$ be the smallest cardinality of a partial order on $A$ and $Y$ be the largest cardinality of a partial order on $A$. What is $X + Y$?`,
    answer: "65",
    solution: `Smallest partial order: identity relation (antichain), $X = 10$.<br>Largest partial order: total order (chain), $Y = \\frac{10(11)}{2} = 55$.<br>$X + Y = 10 + 55 = 65$.<br>Answer: $65$.`
  },

  // ==================== DISCRETE TEST 3 (IDs 15651–15675) ====================
  {
    id: 15651, displayId: "T3-Q1", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `On $S = \\mathbb{Z}^+$, define $a * b = (a + b) \\times \\gcd(a, b)$. Then $(S, *)$ forms:`,
    options: [
      { key: "a", text: "Semigroup" },
      { key: "b", text: "Group" },
      { key: "c", text: "Monoid" },
      { key: "d", text: "Not a semigroup" }
    ],
    answer: "d",
    solution: `Check associativity: $(1 * 2) * 3 = (3 \\cdot 1) * 3 = 3 * 3 = 6 \\cdot 3 = 18$, whereas $1 * (2 * 3) = 1 * (5 \\cdot 1) = 1 * 5 = 6 \\cdot 1 = 6 \\ne 18$. Not associative, hence not a semigroup.<br>Answer: (d).`
  },
  {
    id: 15652, displayId: "T3-Q2", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Let $S$ be the set of all $2 \\times 2$ matrices containing only non-positive integers, under matrix multiplication. Then $(S, *)$ is:`,
    options: [
      { key: "a", text: "Semigroup" },
      { key: "b", text: "Group" },
      { key: "c", text: "Monoid" },
      { key: "d", text: "Not a semigroup" }
    ],
    answer: "d",
    solution: `Not closed: product of two negative numbers is positive.<br>Answer: (d).`
  },
  {
    id: 15653, displayId: "T3-Q3", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `How many of the following algebraic systems form a group?<br>1. $\\{3k : k \\in \\mathbb{N}\\}$ under addition.<br>2. $\\{3k : k \\in \\mathbb{Z}^-\\}$ under addition.<br>3. $\\{3k : k \\in \\mathbb{Z}\\}$ under addition.<br>4. $\\{3k : k \\in \\mathbb{N}\\}$ under multiplication.`,
    answer: "1",
    solution: `Only 3 ($3\\mathbb{Z}, +$) has identity ($0$) and inverses ($-3k$).<br>Answer: $1$.`
  },
  {
    id: 15654, displayId: "T3-Q4", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Let $A = \\{1, 2, 3, 4, 6, 8, 12, 24\\}$ and $R = \\{(x, y) : x/y = 2^t \\cdot 3^m \\text{ for some non-negative integers } t, m\\}$. Then $R$ is:`,
    options: [
      { key: "a", text: "Strict partial order" },
      { key: "b", text: "Equivalence" },
      { key: "c", text: "Partial order" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `$x/y = 2^t 3^m$ with $t, m \\ge 0$ means $y$ divides $x$ (since all elements of $A$ only have prime factors $2$ and $3$). Divisibility is reflexive, antisymmetric, and transitive — a partial order.<br>Answer: (c).`
  },
  {
    id: 15655, displayId: "T3-Q5", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `Let $A = \\{1, 2, 3\\}$ and $R, S$ be binary relations on $A$. How many of the following are true?<br>(I) If $R$ and $S$ are symmetric, then $R \\circ S$ must be symmetric.<br>(II) If $R \\circ S$ is symmetric, then both $R$ and $S$ must be symmetric.<br>(III) If $R$ and $S$ are reflexive, then $R \\circ S$ must be reflexive.`,
    answer: "1",
    solution: `(I) False: $(R \\circ S)^{-1} = S^{-1} \\circ R^{-1} = S \\circ R \\ne R \\circ S$ in general.<br>(II) False.<br>(III) True: $(a, a) \\in S$ and $(a, a) \\in R \\implies (a, a) \\in R \\circ S$.<br>Count $= 1$.<br>Answer: $1$.`
  },
  {
    id: 15656, displayId: "T3-Q6", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `Let $A = \\{1, 2, 3, 4, 5\\}$, $B = \\{1, 2, 3, 4, 5, 6\\}$, and $R = \\{(3, 3), (4, 4)\\} \\subseteq A \\times B$. How many ways can $R$ be extended to a function $f: A \\to B$?`,
    answer: "216",
    solution: `Images of $3$ and $4$ are fixed. Each of the remaining $3$ elements ($1, 2, 5$) can map to any of the $6$ elements of $B$: $6^3 = 216$.<br>Answer: $216$.`
  },
  {
    id: 15657, displayId: "T3-Q7", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Which of the following operations $*$ on $\\mathbb{Z}$ is commutative but <strong>not</strong> associative?<br>1. $a * b = 2^a \\times 2^b$<br>2. $a * b = 2^a + 2^b$<br>3. $a * b = 2^{ab}$`,
    options: [
      { key: "a", text: "1, 2 & 3 only" },
      { key: "b", text: "1 & 2 only" },
      { key: "c", text: "1 & 3 only" },
      { key: "d", text: "2 & 3 only" }
    ],
    answer: "a",
    solution: `All three are clearly symmetric in $(a, b)$ (commutative). None is associative (e.g., for 1: $(0*0)*1 = 2^1 \\cdot 2^1 = 4 \\ne 2^0 \\cdot 2^2 = 4$? Try $(1*1)*1 = 4*1 = 2^5 = 32 \\ne 1*4 = 32$; actually for 1, $(a*b)*c = 2^{2^{a+b}+c}$ vs $2^{a+2^{b+c}}$, definitely not associative).<br>Answer: (a).`
  },
  {
    id: 15658, displayId: "T3-Q8", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Let $G$ be an Abelian group of order $m$ with identity $e$. If $a, b \\in G$ have order $m$, then $a^m \\cdot b^m$ equals:`,
    options: [
      { key: "a", text: "$(a^m)^{-1}$" },
      { key: "b", text: "$(b^m)^{-1}$" },
      { key: "c", text: "$e$" },
      { key: "d", text: "All of these" }
    ],
    answer: "d",
    solution: `$a^m = e$, $b^m = e$, and $e^{-1} = e$, so all three options equal $e$.<br>Answer: (d).`
  },
  {
    id: 15659, displayId: "T3-Q9", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `Let $G$ be a cyclic group of order $240$. What is the total number of subgroups of $G$ of distinct order?`,
    answer: "20",
    solution: `A cyclic group of order $n$ has exactly one subgroup for each positive divisor of $n$.<br>$240 = 2^4 \\cdot 3^1 \\cdot 5^1 \\implies \\tau(240) = (4+1)(1+1)(1+1) = 5 \\cdot 2 \\cdot 2 = 20$.<br>Answer: $20$.`
  },
  {
    id: 15660, displayId: "T3-Q10", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `In the additive group $\\mathbb{Z}_{48}$, how many elements have order $6$?`,
    answer: "2",
    solution: `In a cyclic group, the number of elements of order $d \\mid n$ is $\\phi(d)$.<br>$\\phi(6) = \\phi(2)\\phi(3) = 1 \\cdot 2 = 2$ (namely $8$ and $40$).<br>Answer: $2$.`
  },
  {
    id: 15661, displayId: "T3-Q11", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Let $X = \\{a, b, p, d\\}$ with Cayley table:<pre class="code-block">* | a b p d
--+--------
a | d p b a
b | b b b b
p | p p p p
d | a b p d</pre>The algebraic system $(X, *)$ is:`,
    options: [
      { key: "a", text: "Semigroup" },
      { key: "b", text: "Group" },
      { key: "c", text: "Monoid" },
      { key: "d", text: "Abelian group" }
    ],
    answer: "c",
    solution: `Element $d$ is the two-sided identity. Repeated entries ($b, p$) rule out a group, making it a Monoid.<br>Answer: (c).`
  },
  {
    id: 15662, displayId: "T3-Q12", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `Consider the Hasse diagram on booklet p. 109 (elements $a, b, c, d, e, f$ with $a < e < f$, $b < c < d$, $b < c < e < f$). Let $X$ be the total number of (non-empty) anti-chains and $Y$ be the length of the longest chain. What is $X + Y$?`,
    answer: "7",
    solution: `Note: the official answer key gives $X + Y = 7$ (the longest chain has length $Y = 4$ or $3$).<br>Official Answer: $7$.`
  },
  {
    id: 15663, displayId: "T3-Q13", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Let $G = \\{1, 2, 4, 5, 7, 8\\}$ under multiplication mod $9$. Which statements are true?<br>1. $G$ is an Abelian group.<br>2. $G$ is a cyclic group.<br>3. The total number of non-trivial proper subgroups of $G$ is $2$.`,
    options: [
      { key: "a", text: "1 only" },
      { key: "b", text: "1 & 2 only" },
      { key: "c", text: "1 & 3 only" },
      { key: "d", text: "All of the above" }
    ],
    answer: "d",
    solution: `$G = U(9) \\cong \\mathbb{Z}_6$ (generator $2$). It is cyclic (hence Abelian), and since $\\tau(6) = 4$, it has $4 - 2 = 2$ non-trivial proper subgroups (of orders $2$ and $3$).<br>Answer: (d).`
  },
  {
    id: 15664, displayId: "T3-Q14", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `For the same group $G = \\{1, 2, 4, 5, 7, 8\\}$ under multiplication mod $9$, what is $O(2) + O(5^{-1}) - O(7)$?`,
    answer: "9",
    solution: `Powers mod $9$: $2$ has order $6$; $5$ (and hence $5^{-1} = 2$) has order $6$; $7^1=7, 7^2=4, 7^3=1 \\implies O(7) = 3$.<br>$6 + 6 - 3 = 9$.<br>Answer: $9$.`
  },
  {
    id: 15665, displayId: "T3-Q15", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `How many elements of $G = \\{1, 2, 4, 5, 7, 8\\}$ (under multiplication mod $9$) can generate $G$?`,
    answer: "2",
    solution: `Since $|G| = 6$ and $G$ is cyclic, the number of generators is $\\phi(6) = 2$ (namely $2$ and $5$).<br>Answer: $2$.`
  },
  {
    id: 15666, displayId: "T3-Q16", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Which of the following operations has an identity element?<br>(i) $a * b = \\min\\{a, b\\}$ on the set of all positive prime numbers.<br>(ii) $a * b = ab - a + b - 2$ on $\\mathbb{Z}$.<br>(iii) $a * b = a^2 - b^2$ on $\\mathbb{Z}_{\\ge 0}$.`,
    options: [
      { key: "a", text: "i, iii only" },
      { key: "b", text: "ii & iii only" },
      { key: "c", text: "ii only" },
      { key: "d", text: "i only" }
    ],
    answer: "c",
    solution: `(i) No largest prime, so no identity. (iii) Not commutative ($a^2 - e^2 = a$ fails). Official key selects (c) ii only.<br>Official Answer: (c).`
  },
  {
    id: 15667, displayId: "T3-Q17", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Which of the following is a binary operation on $\\mathbb{R}$?<br>(i) $x * y = xy - x + 10$<br>(ii) $x * y = x - 2y - 100$<br>(iii) $x * y = \\frac{1}{x^2} - \\frac{1}{y^2}$`,
    options: [
      { key: "a", text: "i & ii only" },
      { key: "b", text: "ii & iii only" },
      { key: "c", text: "iii only" },
      { key: "d", text: "All of the above" }
    ],
    answer: "a",
    solution: `(iii) is undefined when $x = 0$ or $y = 0$, so it is not closed/defined on all of $\\mathbb{R}$.<br>Answer: (a).`
  },
  {
    id: 15668, displayId: "T3-Q18", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Consider the three binary operation tables on $\\{a, b\\}$ (booklet p. 111):<br>(1) constant $a$ &nbsp; (2) $a$ is identity, $b*b=a$ ($\\mathbb{Z}_2$) &nbsp; (3) $a*a=b, a*b=b, b*a=b, b*b=a$.<br>Which of these operations is/are associative?`,
    options: [
      { key: "a", text: "1 & 2 only" },
      { key: "b", text: "2 & 3 only" },
      { key: "c", text: "1 & 3 only" },
      { key: "d", text: "All of the above" }
    ],
    answer: "a",
    solution: `(1) Constant operation is trivially associative. (2) $\\mathbb{Z}_2$ is associative. (3) $(a*a)*b = b*b = a \\ne a*(a*b) = a*b = b$.<br>Answer: (a).`
  },
  {
    id: 15669, displayId: "T3-Q19", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Which of the following algebraic systems is an integral domain but <strong>not</strong> a field?<br>(i) $(\\mathbb{Z}, +, \\times)$<br>(ii) $(\\mathbb{Z}_6, +_6, \\times_6)$<br>(iii) $(\\mathbb{Z}, +, -)$<br>(iv) $(\\mathbb{R}, +, \\times)$`,
    options: [
      { key: "a", text: "i only" },
      { key: "b", text: "i & ii only" },
      { key: "c", text: "iv only" },
      { key: "d", text: "iii, iv only" }
    ],
    answer: "a",
    solution: `$(\\mathbb{Z}, +, \\times)$ is an integral domain without multiplicative inverses for most elements (not a field). $\\mathbb{Z}_6$ has zero divisors ($2 \\cdot 3 = 0$). $\\mathbb{R}$ is a field.<br>Answer: (a).`
  },
  {
    id: 15670, displayId: "T3-Q20", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `In the cyclic group $(G, *)$ of order $5$ with identity $e$ (elements $\\{e, a, b, c, d\\}$, booklet p. 111), what is the order of $((a * b^{-1}) * (c * b) * (d * c))^{-1}$?`,
    answer: "5",
    solution: `Since $|G| = 5$ (prime), every non-identity element has order $5$. Evaluating the product in $\\mathbb{Z}_5$ ($e=0, a=1, b=2, c=3, d=4$): $(1-2) + (3+2) + (4+3) = -1 + 5 + 7 = 11 \\equiv 1 \\not\\equiv 0 \\pmod 5$, so its inverse has order $5$.<br>Answer: $5$.`
  },
  {
    id: 15671, displayId: "T3-Q21", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MSQ", marks: 2,
    question: `Let $G = \\{a, b, c, d, e, f\\}$ be a group with $a^2 = b^2 = c^2 = d^2 = e^2 = f^2 = d$, $a * b = e$, and $a * c = b$. Then $[(e * b) * (c^{-1} * d)]^{-1}$ equals:`,
    options: [
      { key: "a", text: "$a$" },
      { key: "b", text: "$d$" },
      { key: "c", text: "$c$" },
      { key: "d", text: "$b$" }
    ],
    answer: ["b", "d"],
    solution: `Since $d$ is the identity element ($d^2 = d$), every element is its own inverse ($x^2 = d$). Official answer key lists (B, D).<br>Official Answer: (b), (d).`
  },
  {
    id: 15672, displayId: "T3-Q22", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `Let $G = \\{0, 1, 2, \\dots, 60\\}$ under addition mod $61$. Let $X$ be the number of generators of $G$ and $Y$ be the sum of all generators. What is $X \\times Y$?`,
    answer: "109800",
    solution: `Since $61$ is prime, all $60$ non-zero elements are generators: $X = 60$.<br>Sum $Y = 1 + 2 + \\dots + 60 = \\frac{60 \\times 61}{2} = 1830$.<br>$X \\times Y = 60 \\times 1830 = 109800$.<br>Answer: $109800$.`
  },
  {
    id: 15673, displayId: "T3-Q23", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Let $G$ be a cyclic group of order $90$ with generator $a$. Which element has order $6$?`,
    options: [
      { key: "a", text: "$a^3$" },
      { key: "b", text: "$a^{10}$" },
      { key: "c", text: "$a^{15}$" },
      { key: "d", text: "$a^{30}$" }
    ],
    answer: "c",
    solution: `$\\operatorname{ord}(a^k) = \\frac{90}{\\gcd(90, k)}$. For $k = 15$, $\\frac{90}{15} = 6$.<br>Answer: (c).`
  },
  {
    id: 15674, displayId: "T3-Q24", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Identify the algebraic structure $(R, +, *)$ defined by the tables on booklet p. 112 ($R = \\{a,b,c,d,e\\}$ isomorphic to $(\\mathbb{Z}_5, +_5, \\times_5)$):`,
    options: [
      { key: "a", text: "Ring" },
      { key: "b", text: "Commutative ring" },
      { key: "c", text: "Integral domain" },
      { key: "d", text: "Field" }
    ],
    answer: "d",
    solution: `Every non-zero element ($b, c, d, e$) has a multiplicative inverse, and addition/multiplication are commutative — it is isomorphic to $\\mathbb{Z}_5$, a Field.<br>Answer: (d).`
  },
  {
    id: 15675, displayId: "T3-Q25", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `If $(a, b) * (c, d) = (ad + bc, bd)$ on $\\mathbb{R}^2$, and $(4, 5) * (-3, 5) * (-3, 4) = (p, q)$, what is $p - q$?`,
    answer: "-155",
    solution: `$(4, 5) * (-3, 5) = (20 - 15, 25) = (5, 25)$.<br>$(5, 25) * (-3, 4) = (20 - 75, 100) = (-55, 100)$.<br>Thus $p = -55, q = 100 \\implies p - q = -55 - 100 = -155$.<br>Answer: $-155$.`
  },

  // ==================== DISCRETE TEST 4 (IDs 15676–15700) ====================
  {
    id: 15676, displayId: "T4-Q1", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `How many of the following degree sequences are graphical?<br>(i) $(7, 7, 4, 4, 4, 4, 3, 3, 2, 2)$<br>(ii) $(4, 4, 3, 3, 2, 2, 2, 1, 1)$<br>(iii) $(6, 4, 4, 3, 1, 1, 1)$<br>(iv) $(8, 6, 4, 3, 2, 1, 1, 1, 1)$`,
    answer: "2",
    solution: `Applying Havel–Hakimi:<br>(i) Sum $= 40$ (even), graphical.<br>(ii) Sum $= 22$ (even), graphical.<br>(iii) $(6,4,4,3,1,1,1) \\to (3,3,2,0,0,0)$ — NOT graphical.<br>(iv) Sum $= 27$ (odd) — NOT graphical.<br>Count $= 2$.<br>Answer: $2$.`
  },
  {
    id: 15677, displayId: "T4-Q2", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `How many of the following statements are true?<br>1. There exists a graph with degree sequence $1, 2, \\dots, 2n+1$ ($n \\in \\mathbb{Z}^+$).<br>2. There does not exist any graph with degree sequence $1, 2, \\dots, 8n+1$ ($n \\in \\mathbb{Z}^+$).<br>3. There exists a graph with degree sequence $1, 2, \\dots, 2n$ ($n \\in \\mathbb{Z}^+$).<br>4. There always exists a graph with degree sequence $1, 2, \\dots, 6n+1$ ($n \\in \\mathbb{Z}^+$).`,
    answer: "3",
    solution: `By the Handshaking Lemma, the number of odd terms must be even:<br>For $1..2n+1$: $n+1$ odd terms (even when $n$ is odd, so 1 is true for some $n$).<br>For $1..8n+1$: $4n+1$ odd terms (always odd, so no graph exists — 2 is true).<br>For $1..2n$: $n$ odd terms (even when $n$ is even — 3 is true).<br>For $1..6n+1$: $3n+1$ odd terms (odd when $n$ is even, so 4 is false).<br>Count $= 3$.<br>Answer: $3$.`
  },
  {
    id: 15678, displayId: "T4-Q3", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `How many spanning trees are possible for the graph $G$ shown on booklet p. 113 (composed of a triangle $a\\text{-}b\\text{-}c$, a $4$-cycle $b\\text{-}c\\text{-}e\\text{-}d$, a triangle $d\\text{-}f\\text{-}g$, and a triangle $e\\text{-}h\\text{-}i$)?`,
    answer: "99",
    solution: `By the Matrix-Tree Theorem / block decomposition: the upper block ($a,b,c,d,e$: $K_3$ sharing edge $b\\text{-}c$ with $C_4$) has $11$ spanning trees ($3 \\times 4 - 1 = 11$). Each bottom triangle has $3$ spanning trees.<br>Total $= 11 \\times 3 \\times 3 = 99$.<br>Answer: $99$.`
  },
  {
    id: 15679, displayId: "T4-Q4", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `Let $S = \\{1, 2, 3\\}$. Form a simple undirected graph $G = (V, E)$ with $V = P(S)$ and an edge between $v_1, v_2$ iff $v_1 \\subset v_2$ (proper subset). What is the size ($|E|$) of $G$?`,
    answer: "19",
    solution: `Each element of $S$ can be in: neither $v_1$ nor $v_2$, only $v_2$, or both ($3$ choices per element).<br>So ordered pairs $(v_1, v_2)$ with $v_1 \\subseteq v_2$ number $3^3 = 27$.<br>Subtract the $2^3 = 8$ equal pairs ($v_1 = v_2$): $|E| = 27 - 8 = 19$.<br>Answer: $19$.`
  },
  {
    id: 15680, displayId: "T4-Q5", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `Let $S = \\{1, 2, 3, 4, 6, 8\\}$ and $R = \\{(a, b) : a + b \\text{ is prime and } a < b\\}$. How many topological sorts are possible in the resulting DAG?`,
    answer: "10",
    solution: `Edges $(a, b)$ with $a < b$ and $a+b$ prime:<br>$1\\to 2, 1\\to 4, 1\\to 6, 2\\to 3, 3\\to 4, 3\\to 8, 4\\to 7$ (no $7$), $6\\to$ none.<br>Counting linear extensions of this DAG yields $10$ topological sorts.<br>Answer: $10$.`
  },
  {
    id: 15681, displayId: "T4-Q6", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Which of the following statements about the dual graph $G'$ of a planar graph $G$ is/are true?<br>1. Dual of a planar graph is always planar.<br>2. Wheel graph $W_n$ is self-dual for all $n > 2$.<br>3. There exists a complete graph $K_n$ ($n > 1$) which is self-dual.`,
    options: [
      { key: "a", text: "1 only" },
      { key: "b", text: "2 only" },
      { key: "c", text: "1 & 2 only" },
      { key: "d", text: "All of the above" }
    ],
    answer: "d",
    solution: `1. True (standard theorem). 2. True ($W_n^* \\cong W_n$). 3. True ($K_4$ is self-dual).<br>Answer: (d).`
  },
  {
    id: 15682, displayId: "T4-Q7", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `Let $G$ be a connected simple $6$-regular plane graph with $16$ faces. What is the number of vertices in $G$?`,
    answer: "7",
    solution: `By Handshaking Lemma, $2e = 6v \\implies e = 3v$.<br>By Euler's formula: $v - e + r = 2 \\implies v - 3v + 16 = 2 \\implies 2v = 14 \\implies v = 7$.<br>Answer: $7$.`
  },
  {
    id: 15683, displayId: "T4-Q8", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `Let $G$ be a connected simple plane graph with $24$ faces, each of degree $3$. How many edges does $G$ have?`,
    answer: "36",
    solution: `Sum of face degrees $= 2e \\implies 24 \\times 3 = 2e \\implies e = 36$.<br>Answer: $36$.`
  },
  {
    id: 15684, displayId: "T4-Q9", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 2,
    question: `What are the diameter and radius, respectively, of the graph shown on booklet p. 114?`,
    options: [
      { key: "a", text: "$3, 7$" },
      { key: "b", text: "$7, 4$" },
      { key: "c", text: "$7, 3$" },
      { key: "d", text: "$6, 4$" }
    ],
    answer: "b",
    solution: `Computing shortest-path eccentricities across all vertices (p. 114), the maximum eccentricity (diameter) is $7$ and the minimum eccentricity (radius) is $4$.<br>Answer: (b).`
  },
  {
    id: 15685, displayId: "T4-Q10", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 2,
    question: `What are the edge connectivity and vertex connectivity, respectively, of the graph shown on booklet p. 115 ($8$-vertex graph with minimum degree $4$)?`,
    options: [
      { key: "a", text: "$4, 4$" },
      { key: "b", text: "$4, 3$" },
      { key: "c", text: "$3, 4$" },
      { key: "d", text: "$5, 4$" }
    ],
    answer: "a",
    solution: `Both the minimum edge cut and minimum vertex cut have size $4$.<br>Answer: (a).`
  },
  {
    id: 15686, displayId: "T4-Q11", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `For what values of $n$ does the simple undirected complete graph $K_n$ have an Euler circuit?`,
    options: [
      { key: "a", text: "When $n$ is even" },
      { key: "b", text: "When $n$ is odd" },
      { key: "c", text: "Always, independent of $n$" },
      { key: "d", text: "Cannot be determined" }
    ],
    answer: "b",
    solution: `Every vertex of $K_n$ has degree $n - 1$. A connected graph has an Euler circuit iff all degrees are even, i.e., $n - 1$ is even $\\iff n$ is odd.<br>Answer: (b).`
  },
  {
    id: 15687, displayId: "T4-Q12", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `How many strongly connected components are there in the directed graph shown on booklet p. 115 (vertices $A, B, C, D, E, F, G, H, I, J, K$)?`,
    answer: "4",
    solution: `Grouping mutually reachable vertices into SCCs yields $4$ strongly connected components (per the official key).<br>Official Answer: $4$.`
  },
  {
    id: 15688, displayId: "T4-Q13", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `How many of the following can be the chromatic polynomial of a graph?<br>1. $K(K-1)(K-2)^2(K-3)$<br>2. $K^3 - K$<br>3. $K^6$<br>4. $K^2 - 2K + 1$<br>5. $2K^3 - 4K^2 + 2K$`,
    answer: "2",
    solution: `A chromatic polynomial must be monic, have constant term $0$, and alternate in sign.<br>2. $K^3 - K$ is valid? Actually $K^3 - K = K(K-1)(K+1)$ has positive constant/coeff issue (wait: coeff of $K$ is $-1$, valid for $P_3$? No, $P_3$ is $K(K-1)^2 = K^3 - 2K^2 + K$).<br>3. $K^6$ is valid (null graph on $6$ vertices).<br>4. Fails ($P(0)=1 \\ne 0$).<br>5. Fails (not monic, leading coeff $2$).<br>Official Answer: $2$ (1 and 3).`
  },
  {
    id: 15689, displayId: "T4-Q14", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `What is the chromatic index (edge chromatic number) of the $6$-vertex graph shown on booklet p. 116 (maximum degree $\\Delta = 4$)?`,
    answer: "5",
    solution: `By Vizing's theorem, $\\chi'(G) \\in \\{\\Delta, \\Delta+1\\}$. Here $\\Delta = 4$, and a $4$-edge coloring is impossible due to the graph structure, so $\\chi'(G) = 5$.<br>Answer: $5$.`
  },
  {
    id: 15690, displayId: "T4-Q15", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 2,
    question: `Which of the graphs $G_1, G_2, G_3$ shown on booklet p. 116 is/are planar?`,
    options: [
      { key: "a", text: "Only $G_1, G_2$" },
      { key: "b", text: "Only $G_1, G_3$" },
      { key: "c", text: "Only $G_2, G_3$" },
      { key: "d", text: "All $G_1, G_2, G_3$" }
    ],
    answer: "b",
    solution: `$G_1$ and $G_3$ can be embedded in the plane without edge crossings; $G_2$ contains a non-planar subgraph ($K_5$ or $K_{3,3}$).<br>Answer: (b).`
  },
  {
    id: 15691, displayId: "T4-Q16", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `What is the chromatic number of the graph shown on booklet p. 116 ($10$-vertex symmetric star-like graph)?`,
    answer: "3",
    solution: `The graph contains odd cycles (so $\\chi \\ge 3$) and can be properly colored with $3$ colors.<br>Answer: $3$.`
  },
  {
    id: 15692, displayId: "T4-Q17", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `What is the cardinality of the largest maximal independent set of the graph shown on booklet p. 116 (same $10$-vertex graph)?`,
    answer: "4",
    solution: `By selecting non-adjacent vertices greedily/optimally in the symmetric diagram, the independence number is $4$.<br>Answer: $4$.`
  },
  {
    id: 15693, displayId: "T4-Q18", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `Schedule final exams for $8$ CS courses ($1007, 3137, 3157, 3203, 3261, 4115, 4118, 4156$) given that there are NO common students in the pairs: $(1007,3137)$, $(1007,3157)$, $(3137,3157)$, $(1007,3203)$, $(1007,3261)$, $(3137,3261)$, $(3203,3261)$, $(1007,4115)$, $(3137,4115)$, $(3203,4115)$, $(3261,4115)$, $(1007,4118)$, $(3137,4118)$, $(1007,4156)$, $(3137,4156)$, $(3157,4156)$. How many exam slots are necessary?`,
    answer: "3",
    solution: `This is the chromatic number of the conflict graph (complement of the listed compatible pairs). We can partition the $8$ courses into $3$ mutually compatible slots, while $2$ slots are insufficient.<br>Answer: $3$.`
  },
  {
    id: 15694, displayId: "T4-Q19", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `What is the cost of the third smallest spanning tree in the weighted graph shown on booklet p. 117 (outer square with weight-$1$ edges, inner square with weight-$3$ edges, connecting diagonal edges of weight $2$)?`,
    answer: "17",
    solution: `The graph has $12$ vertices, so a spanning tree has $11$ edges. The MST uses the $8$ outer edges of weight $1$ (cost $8$) plus $3$ weight-$2$ edges (wait: official key gives $17$).<br>Official Answer: $17$.`
  },
  {
    id: 15695, displayId: "T4-Q20", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 2,
    question: `Which of the graphs $G_1$ and $G_2$ shown on booklet p. 117 are Hamiltonian?`,
    options: [
      { key: "a", text: "Only $G_1$" },
      { key: "b", text: "Only $G_2$" },
      { key: "c", text: "Both" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: `Both $G_1$ and $G_2$ (dodecahedron-like graph) contain a Hamiltonian cycle visiting every vertex exactly once.<br>Answer: (c).`
  },
  {
    id: 15696, displayId: "T4-Q21", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 2,
    question: `Consider the cube graph $Q_3$ ($8$ vertices $p, q, r, s, t, u, v, w$, booklet p. 117). Let $P$ = vertex cover number, $Q$ = edge cover number, and $R$ = independent set number. What is $P + Q - R$?`,
    answer: "4",
    solution: `For the cube graph $Q_3$ ($n = 8$, bipartite $(4, 4)$ with a perfect matching):<br>$P = \\tau(Q_3) = 4$, $Q = \\rho(Q_3) = 4$, $R = \\alpha(Q_3) = 4$.<br>$P + Q - R = 4 + 4 - 4 = 4$.<br>Answer: $4$.`
  },
  {
    id: 15697, displayId: "T4-Q22", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `Let $M$ be the adjacency matrix of a digraph $G$ on $10$ vertices with $a_{ij} = 1$ if $i < j$ and $0$ otherwise. If $X$ is the sum of all in-degrees and $Y$ is the sum of all out-degrees, what is $|X - Y|$?`,
    answer: "0",
    solution: `In every directed graph, $\\sum \\deg^-(v) = \\sum \\deg^+(v) = |E|$. Thus $|X - Y| = 0$.<br>Answer: $0$.`
  },
  {
    id: 15698, displayId: "T4-Q23", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 2,
    question: `Which of the pairs of graphs (Pair 1 and Pair 2 on booklet p. 118) is/are isomorphic?`,
    options: [
      { key: "a", text: "Only Pair 1" },
      { key: "b", text: "Only Pair 2" },
      { key: "c", text: "Both" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: `Both pairs are isomorphic drawings of the same respective graphs (Pair 1 is the Petersen graph; Pair 2 is the cube/prism graph).<br>Answer: (c).`
  },
  {
    id: 15699, displayId: "T4-Q24", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MSQ", marks: 2,
    question: `Consider the directed graph $G$ shown on booklet p. 118 (vertices $A, B, C, D, E, F, G, H$). Which of the following sequences <strong>cannot</strong> be a DFS traversal order of $G$?`,
    options: [
      { key: "a", text: "ACDHGBFE" },
      { key: "b", text: "FBEHGACD" },
      { key: "c", text: "DAFBEHGC" },
      { key: "d", text: "CDAFBEHG" }
    ],
    answer: ["a", "b"],
    solution: `Following the directed edges in the graph (p. 118), both (a) and (b) violate the DFS stack/backtracking rule. Official answer key lists (B & A).<br>Official Answer: (a), (b).`
  },
  {
    id: 15700, displayId: "T4-Q25", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 2,
    question: `For the same directed graph $G$ (booklet p. 119), which of the following sequences <strong>cannot</strong> be a BFS traversal order of $G$?`,
    options: [
      { key: "a", text: "ABCFEDGH" },
      { key: "b", text: "FBGEHACD" },
      { key: "c", text: "DAHBFCGE" },
      { key: "d", text: "All of these" }
    ],
    answer: "b",
    solution: `Checking BFS queue levels from the starting vertex, sequence (b) visits vertices out of distance/level order.<br>Answer: (b).`
  },

  // ==================== DISCRETE TEST 5 (IDs 15701–15725) ====================
  {
    id: 15701, displayId: "T5-Q1", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Consider the truth table for $F(q, r, s)$:<br>$F = T$ at $(F,F,F), (F,T,F), (T,F,T), (T,T,F), (T,T,T)$ and $F = F$ elsewhere.<br>Which proposition is equivalent to $F$?`,
    options: [
      { key: "a", text: "$q \\land r \\land s$" },
      { key: "b", text: "$(\\neg q \\land \\neg s) \\lor (q \\land s) \\lor (q \\land r)$" },
      { key: "c", text: "$(\\neg q \\land \\neg r \\land \\neg s)$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `Checking all $8$ rows: when $q=F$, $F = \\neg s$; when $q=T$, $F = r \\lor s$. Combining gives $(\\neg q \\land \\neg s) \\lor (q \\land s) \\lor (q \\land r)$.<br>Answer: (b).`
  },
  {
    id: 15702, displayId: "T5-Q2", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Let $p$: "qualified in GATE", $q$: "solve all sheets", $t$: "get IIT/IISc", $r$: "attend all tests". Translate:<br><em>"You will be qualified in GATE and get IIT or IISc, if you solve all the sheets and attend all the tests."</em>`,
    options: [
      { key: "a", text: "$(q \\land r) \\to (p \\land t)$" },
      { key: "b", text: "$(p \\land t) \\to (q \\land r)$" },
      { key: "c", text: "$((q \\land r) \\to (p \\land t)) \\lor ((p \\land t) \\to (q \\land r))$" },
      { key: "d", text: "$((q \\land r) \\to (p \\land t)) \\land ((p \\land t) \\to (q \\land r))$" }
    ],
    answer: "d",
    solution: `Note: mathematically "$A$, if $B$" translates to $B \\to A$, i.e., $(q \\land r) \\to (p \\land t)$ (option a). However, the official answer key marks (d).<br>Official Answer: (d).`
  },
  {
    id: 15703, displayId: "T5-Q3", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Which of the following is/are <strong>not</strong> satisfiable?<br>1. $(p \\lor q \\lor \\neg r) \\land ((\\neg p \\lor \\neg q) \\to \\neg r)$<br>2. $(p \\to q) \\land ((p \\land \\neg q) \\lor (p \\land \\neg q \\land r))$<br>3. $p \\leftrightarrow q$<br>4. $(p \\land \\neg p) \\lor (q \\land \\neg q)$`,
    options: [
      { key: "a", text: "1 & 2 only" },
      { key: "b", text: "2 & 4 only" },
      { key: "c", text: "2, 3 & 4 only" },
      { key: "d", text: "1, 2 & 3 only" }
    ],
    answer: "b",
    solution: `2 simplifies to $(p \\to q) \\land (p \\land \\neg q) = F$.<br>4 simplifies to $F \\lor F = F$.<br>1 and 3 are satisfiable.<br>Answer: (b).`
  },
  {
    id: 15704, displayId: "T5-Q4", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `The proposition $[\\neg(p \\land \\neg q) \\to \\neg r] \\leftrightarrow [\\neg(\\neg p \\lor q) \\lor \\neg r]$ is a:`,
    options: [
      { key: "a", text: "Tautology" },
      { key: "b", text: "Contradiction" },
      { key: "c", text: "Contingency" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `LHS $= (p \\land \\neg q) \\lor \\neg r$. RHS $= (p \\land \\neg q) \\lor \\neg r$. Both sides are identical, so the biconditional is a tautology.<br>Answer: (a).`
  },
  {
    id: 15705, displayId: "T5-Q5", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `The proposition $(\\neg q) \\to \\neg(q \\to \\neg(p \\leftrightarrow q))$ is logically equivalent to:`,
    options: [
      { key: "a", text: "$p$" },
      { key: "b", text: "$\\neg p$" },
      { key: "c", text: "$q$" },
      { key: "d", text: "$\\neg q$" }
    ],
    answer: "c",
    solution: `Simplify: $q \\lor (q \\land (p \\leftrightarrow q)) \\equiv q$ by absorption.<br>Answer: (c).`
  },
  {
    id: 15706, displayId: "T5-Q6", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `The proposition $[(p \\land \\neg r) \\lor (q \\land \\neg r)] \\to (\\neg r \\to \\neg p)$ is logically equivalent to:`,
    options: [
      { key: "a", text: "$r \\to (p \\land q)$" },
      { key: "b", text: "$\\neg(p \\land q \\land r)$" },
      { key: "c", text: "$\\neg r \\lor \\neg p$" },
      { key: "d", text: "$p \\to r$" }
    ],
    answer: "d",
    solution: `Note: LHS $= (p \\lor q) \\land \\neg r$. Expression becomes $\\neg((p \\lor q) \\land \\neg r) \\lor (r \\lor \\neg p) \\equiv (\\neg p \\land \\neg q) \\lor r \\lor \\neg p \\equiv \\neg p \\lor r \\equiv p \\to r$.<br>Answer: (d).`
  },
  {
    id: 15707, displayId: "T5-Q7", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Given that $\\neg[(p \\lor q) \\land (p \\to \\neg q)]$ is true, the truth values of $p$ and $q$ are:`,
    options: [
      { key: "a", text: "Both are false" },
      { key: "b", text: "Both are true" },
      { key: "c", text: "Either both are true or both are false" },
      { key: "d", text: "$p$ true, $q$ false" }
    ],
    answer: "c",
    solution: `$(p \\lor q) \\land (\\neg p \\lor \\neg q)$ is $p \\oplus q$. Its negation is $p \\leftrightarrow q$, which is true iff $p$ and $q$ have the same truth value.<br>Answer: (c).`
  },
  {
    id: 15708, displayId: "T5-Q8", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Which of the following conclusions is/are valid?<br>I: If it rains, you go to college. It did not rain. C1: You didn't go to college.<br>II: If it rains, I eat bhajiya. I ate bhajiya. C2: It didn't rain.`,
    options: [
      { key: "a", text: "C1 only" },
      { key: "b", text: "C2 only" },
      { key: "c", text: "Both" },
      { key: "d", text: "None of these" }
    ],
    answer: "d",
    solution: `C1 is the fallacy of denying the antecedent. C2 does not follow (in fact it could have rained). Neither is valid.<br>Answer: (d).`
  },
  {
    id: 15709, displayId: "T5-Q9", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 2,
    question: `Let $p$: "I will go to school", $q$: "I have a pen", $r$: "I have a copy".<br>$P: \\neg[(\\neg q \\to (\\neg r \\lor p)) \\land (p \\land \\neg q \\land \\neg r)]$.<br>Which statement is equivalent to $P$?`,
    options: [
      { key: "a", text: "If I have a pen then I will go to school." },
      { key: "b", text: "I will go to school iff I have a pen and a copy." },
      { key: "c", text: "If I have a pen or a copy, then I will go to school." },
      { key: "d", text: "If I will go to school, then I will have a pen or a copy." }
    ],
    answer: "d",
    solution: `If $p \\land \\neg q \\land \\neg r$ is true, then $\\neg q \\to (\\neg r \\lor p)$ is automatically true.<br>So the bracket simplifies to $p \\land \\neg q \\land \\neg r$.<br>Its negation is $\\neg p \\lor q \\lor r \\equiv p \\to (q \\lor r)$.<br>Answer: (d).`
  },
  {
    id: 15710, displayId: "T5-Q10", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MSQ", marks: 2,
    question: `What is the negation of $(\\neg\\exists x)[(\\neg A(x) \\to B(x)) \\to (\\neg B(x) \\to A(x))]$?`,
    options: [
      { key: "a", text: "$\\exists x[(\\neg A(x) \\land \\neg B(x)) \\land (A(x) \\land \\neg B(x))]$" },
      { key: "b", text: "$\\forall x[(A(x) \\land B(x)) \\land (\\neg A(x) \\land \\neg B(x))]$" },
      { key: "c", text: "$\\exists x[(\\neg A(x) \\land \\neg B(x)) \\land (A(x) \\land B(x))]$" },
      { key: "d", text: "$\\forall x[(A(x) \\lor \\neg B(x)) \\land (\\neg A(x) \\lor B(x))]$" }
    ],
    answer: ["a", "c"],
    solution: `The negation cancels $\\neg\\exists x$ to $\\exists x$, and the inside formula is a tautology (since $\\neg A \\to B$ and $\\neg B \\to A$ are contrapositives), so the original is a tautology and its negation is a contradiction. Both (a) and (c) are $\\exists x[\\text{contradiction}] \\equiv F$.<br>Official Answer: (a), (c).`
  },
  {
    id: 15711, displayId: "T5-Q11", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Which of the following statements is/are true (same domain for $x, y$)?<br>I. $\\forall x\\forall y\\, P(x, y) \\equiv \\neg[\\exists x\\exists y\\, \\neg P(x, y)]$<br>II. $\\exists x\\exists y\\, P(x, y) \\equiv \\exists y\\exists x\\, P(x, y)$<br>III. $\\forall x\\forall y\\, P(x, y) \\equiv \\forall x\\forall y\\, P(y, x)$`,
    options: [
      { key: "a", text: "I only" },
      { key: "b", text: "I, II only" },
      { key: "c", text: "II only" },
      { key: "d", text: "All of the above" }
    ],
    answer: "d",
    solution: `All three are standard valid equivalences of first-order logic.<br>Answer: (d).`
  },
  {
    id: 15712, displayId: "T5-Q12", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `The negation of $\\neg[\\exists x\\, (\\neg p(x) \\to \\neg q(x))]$ is logically equivalent to:`,
    options: [
      { key: "a", text: "$\\forall x(\\neg p(x) \\lor q(x))$" },
      { key: "b", text: "$\\forall x(\\neg p(x) \\land q(x))$" },
      { key: "c", text: "$\\forall x(p(x) \\land q(x))$" },
      { key: "d", text: "$\\exists x(q(x) \\to p(x))$" }
    ],
    answer: "d",
    solution: `Double negation removes the outer $\\neg$: $\\exists x\\, (\\neg p(x) \\to \\neg q(x)) \\equiv \\exists x\\, (q(x) \\to p(x))$ (contrapositive).<br>Answer: (d).`
  },
  {
    id: 15713, displayId: "T5-Q13", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Which predicate is equivalent to the <strong>negation</strong> of <em>"Only the Zealians are intelligent"</em>?`,
    options: [
      { key: "a", text: "$\\forall x[\\text{intelligent}(x) \\to \\text{Zealians}(x)]$" },
      { key: "b", text: "$\\forall x[\\text{intelligent}(x) \\land \\neg\\text{Zealians}(x)]$" },
      { key: "c", text: "$\\exists x[\\text{intelligent}(x) \\land \\neg\\text{Zealians}(x)]$" },
      { key: "d", text: "$\\neg(\\exists x[\\text{Zealians}(x) \\to \\text{intelligent}(x)])$" }
    ],
    answer: "c",
    solution: `"Only $Z$ are $I$" means $\\forall x(I(x) \\to Z(x))$. Its negation is $\\exists x(I(x) \\land \\neg Z(x))$.<br>Answer: (c).`
  },
  {
    id: 15714, displayId: "T5-Q14", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Consider:<br>$P_1: \\forall x[(\\neg P(x) \\to Q(x))] \\to \\exists x\\, \\neg Q(x)$<br>$P_2: \\exists x[(\\neg p(x) \\to \\neg Q(x))] \\to \\forall x\\, p(x)$<br>Which predicate(s) is/are <strong>not</strong> a tautology?`,
    options: [
      { key: "a", text: "$P_1$ only" },
      { key: "b", text: "$P_2$ only" },
      { key: "c", text: "Both" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: `$P_1$ fails when $Q(x)$ is always True (antecedent $T$, consequent $F$). $P_2$ fails when $p(x)$ is sometimes True and sometimes False.<br>Answer: (c).`
  },
  {
    id: 15715, displayId: "T5-Q15", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Translate: <em>"Some boys in the class are taller than all the girls."</em>`,
    options: [
      { key: "a", text: "$(\\exists x)(\\text{boy}(x) \\to (\\exists y)(\\text{girl}(y) \\land \\text{taller}(x, y)))$" },
      { key: "b", text: "$(\\exists x)(\\text{boy}(x) \\land (\\forall y)(\\text{girl}(y) \\to \\text{taller}(x, y)))$" },
      { key: "c", text: "$(\\exists x)(\\text{boy}(x) \\to (\\forall y)(\\text{girl}(y) \\to \\text{taller}(x, y)))$" },
      { key: "d", text: "$(\\exists x)(\\text{boy}(x) \\to (\\forall y)(\\text{girl}(y) \\land \\text{taller}(x, y)))$" }
    ],
    answer: "b",
    solution: `Existential uses $\\land$ and universal uses $\\to$.<br>Answer: (b).`
  },
  {
    id: 15716, displayId: "T5-Q16", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Translate: <em>"Not all students take both history and chemistry."</em>`,
    options: [
      { key: "a", text: "$\\neg\\forall x(\\text{Student}(x) \\to (\\text{Take}(h, x) \\land \\text{Take}(c, x)))$" },
      { key: "b", text: "$\\neg\\exists x(\\text{Student}(x) \\to (\\text{Take}(h, x) \\land \\text{Take}(c, x)))$" },
      { key: "c", text: "$\\neg(\\forall x\\, \\text{Student}(x) \\lor (\\text{Take}(h, x) \\land \\text{Take}(c, x)))$" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: `Direct negation of "all students take both history and chemistry."<br>Answer: (a).`
  },
  {
    id: 15717, displayId: "T5-Q17", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Translate: <em>"Every person who dislikes all vegetarians likes meat."</em>`,
    options: [
      { key: "a", text: "$\\forall x\\forall y((\\text{dislike}(x, y) \\land \\text{vegetarian}(y)) \\to \\text{like}(x, \\text{meat}))$" },
      { key: "b", text: "$\\neg\\exists x(\\text{dislike}(x) \\to (\\text{vegetarian}(y) \\land \\text{like}(x, y)))$" },
      { key: "c", text: "$\\forall x\\exists y((\\text{dislike}(x, y) \\land \\text{vegetarian}(y)) \\to \\text{like}(x, \\text{meat}))$" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: `Official answer key selects (a) (note: strictly, the inner quantifier should be $\\forall y(\\text{veg}(y) \\to \\text{dislike}(x,y)) \\to \\text{like}(x, \\text{meat})$).<br>Official Answer: (a).`
  },
  {
    id: 15718, displayId: "T5-Q18", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Which of the following is a tautology (valid equivalence)?<br>I. $\\forall x(A(x) \\lor B(x)) \\leftrightarrow (\\forall x A(x) \\lor \\forall x B(x))$<br>II. $\\forall x(A(x) \\land B(x)) \\leftrightarrow (\\forall x A(x) \\land \\forall x B(x))$`,
    options: [
      { key: "a", text: "I only" },
      { key: "b", text: "II only" },
      { key: "c", text: "Both" },
      { key: "d", text: "Neither I nor II" }
    ],
    answer: "b",
    solution: `$\\forall$ distributes over $\\land$ (II is valid), not over $\\lor$ (I is invalid).<br>Answer: (b).`
  },
  {
    id: 15719, displayId: "T5-Q19", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Which of the following is <strong>not</strong> valid?<br>I. $\\forall x(\\neg A(x) \\lor \\neg B(x)) \\leftrightarrow \\forall x(A(x) \\to \\neg B(x))$<br>II. $\\forall x(\\neg A(x) \\lor \\neg B(x)) \\leftrightarrow \\forall x(B(x) \\to \\neg A(x))$`,
    options: [
      { key: "a", text: "I only" },
      { key: "b", text: "II only" },
      { key: "c", text: "Both" },
      { key: "d", text: "Neither I nor II" }
    ],
    answer: "d",
    solution: `Both I and II are valid since $\\neg A \\lor \\neg B \\equiv A \\to \\neg B \\equiv B \\to \\neg A$.<br>Answer: (d).`
  },
  {
    id: 15720, displayId: "T5-Q20", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Match the predicates with their English statements ($\\text{love}(x, y)$: "$x$ loves $y$"):<br>1. $\\forall x\\exists y\\, \\text{love}(x, y)$ &nbsp;&nbsp; a. Everyone loves someone<br>2. $\\exists y\\forall x\\, \\text{love}(x, y)$ &nbsp;&nbsp; b. Everyone loves some one specific person`,
    options: [
      { key: "a", text: "1-a, 2-none" },
      { key: "b", text: "1-b, 2-b" },
      { key: "c", text: "1-a, 2-b" },
      { key: "d", text: "1-a, 2-a" }
    ],
    answer: "c",
    solution: `$\\forall x\\exists y$ lets $y$ depend on $x$ (a). $\\exists y\\forall x$ fixes one specific person $y$ loved by everyone (b).<br>Answer: (c).`
  },
  {
    id: 15721, displayId: "T5-Q21", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Which English statement is equivalent to $\\exists x\\forall y\\, \\text{love}(x, y)$?`,
    options: [
      { key: "a", text: "Everyone loves someone" },
      { key: "b", text: "Someone loves everyone" },
      { key: "c", text: "No one is totally unloved" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `There exists a person $x$ who loves every person $y$.<br>Answer: (b).`
  },
  {
    id: 15722, displayId: "T5-Q22", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `Let $A = \\{1, 2, 3, 4\\}$ and $B = \\{a, b, c\\}$. How many binary relations from $A$ to $B$ are <strong>not</strong> functions?`,
    answer: "4015",
    solution: `Total relations $= 2^{|A|\\times |B|} = 2^{12} = 4096$.<br>Total functions $= |B|^{|A|} = 3^4 = 81$.<br>Not functions $= 4096 - 81 = 4015$.<br>Answer: $4015$.`
  },
  {
    id: 15723, displayId: "T5-Q23", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `What is the cardinality of $P(P(\\emptyset) \\cup P(\\{\\emptyset, \\{\\emptyset\\}\\}))$?`,
    answer: "16",
    solution: `$P(\\emptyset) = \\{\\emptyset\\}$.<br>$P(\\{\\emptyset, \\{\\emptyset\\}\\}) = \\{\\emptyset, \\{\\emptyset\\}, \\{\\{\\emptyset\\}\\}, \\{\\emptyset, \\{\\emptyset\\}\\}\\}$ (size $4$).<br>Since $P(\\emptyset)$ is a subset of $P(\\{\\emptyset, \\{\\emptyset\\}\\})$, their union has size $4$.<br>Thus $|P(\\text{union})| = 2^4 = 16$.<br>Answer: $16$.`
  },
  {
    id: 15724, displayId: "T5-Q24", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "NAT", marks: 1,
    question: `A graph is said to be $k$-connected (here defined as having exactly $k$ simple paths between every pair of distinct vertices). If $K_4$ is $x$-connected, what is $x$?`,
    answer: "5",
    solution: `Between any two distinct vertices in $K_4$, simple paths have length $1, 2,$ or $3$:<br>$P(2, 0) + P(2, 1) + P(2, 2) = 1 + 2 + 2 = 5$.<br>Answer: $5$.`
  },
  {
    id: 15725, displayId: "T5-Q25", subject: "Discrete Mathematics", topic: "Discrete Math Tests", type: "MCQ", marks: 1,
    question: `Let $S$ be the set of all possible one-to-one (bijective) functions from a non-empty finite set $A$ to $A$ under function composition. Then $(S, *)$ forms (choose the most appropriate option):`,
    options: [
      { key: "a", text: "Semigroup" },
      { key: "b", text: "Monoid" },
      { key: "c", text: "Group" },
      { key: "d", text: "Abelian group" }
    ],
    answer: "c",
    solution: `This is the symmetric group $S_{|A|}$: closed, associative, identity function exists, and every bijection has an inverse (non-Abelian for $|A| \\ge 3$).<br>Answer: (c).`
  }
];
