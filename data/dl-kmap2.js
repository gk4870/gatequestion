window.DL_KMAP2 = [
  {
    id: 11050, displayId: "Q50", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Consider the following function $f(x, y, z) = xy' + y(x + z)$. Which one of the following is the canonical sum-of-products representation of $f$?`,
    options: [
      { key: "a", text: "$f(x, y, z) = xy' + xy + yz$" },
      { key: "b", text: "$f(x, y, z) = x + yz$" },
      { key: "c", text: "$xy'z + xy'z' + xyz + x'yz + xyz'$" },
      { key: "d", text: "$x'y'z' + x'y'z + x'yz'$" }
    ],
    answer: "c",
    solution: `Expand each term to include all three variables:<br>$f(x, y, z) = xy' + xy + yz$<br>$= xy'(z + z') + xy(z + z') + (x + x')yz$<br>$= xy'z + xy'z' + xyz + xyz' + xyz + x'yz$<br>$= xy'z + xy'z' + xyz + x'yz + xyz'$.<br>Hence option (c) is correct.`
  },
  {
    id: 11051, displayId: "Q51", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Consider the Boolean function $f(A, B, C) = A\\cdot(B + B'\\cdot C) + (A'\\cdot B + B')\\cdot C'$. The minimized SOP expression of $f$ is:`,
    options: [
      { key: "a", text: "$A\\cdot B + A\\cdot C + A'\\cdot C' + B'\\cdot C'$" },
      { key: "b", text: "$A\\cdot B + B'\\cdot C'$" },
      { key: "c", text: "$A' + C'$" },
      { key: "d", text: "$A + C'$" }
    ],
    answer: "d",
    solution: `Simplify algebraically:<br>$f(A, B, C) = A(B + C) + (A' + B')C'$ (by absorption $B + B'C = B + C$ and $A'B + B' = A' + B'$)<br>$= AB + AC + A'C' + B'C'$<br>Notice $AC + A'C' = AC + C'$? No, plot minterms on a 3-variable K-map: $AB = (6,7)$, $AC = (5,7)$, $A'C' = (0,2)$, $B'C' = (0,4)$. Total minterms $= (0, 2, 4, 5, 6, 7)$.<br>Grouping bottom row $(4,5,6,7) = A$ and $C'=0$ columns $(0,2,4,6) = C'$ gives $f = A + C'$.`
  },
  {
    id: 11052, displayId: "Q52", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Consider the Boolean function $F(x, y, z) = \\Pi(0, 3, 4, 7)$. Which one of the following is the canonical product-of-sums representation of $F$?`,
    options: [
      { key: "a", text: "$x'y'z' + x'yz + xy'z' + xyz$" },
      { key: "b", text: "$(x' + y' + z')(x' + y + z)(x + y' + z')(x + y + z)$" },
      { key: "c", text: "$(x' + y' + z')(x + y' + z')(x' + y + z)(x + y + z)$" },
      { key: "d", text: "$(x' + y' + z)(x' + y + z')(x + y' + z)(x + y + z')$" }
    ],
    answer: "c",
    solution: `Convert each maxterm index to binary (where $0$ = uncomplemented, $1$ = complemented):<br>&bull; $M_0 = (000) = (x + y + z)$<br>&bull; $M_3 = (011) = (x + y' + z')$<br>&bull; $M_4 = (100) = (x' + y + z)$<br>&bull; $M_7 = (111) = (x' + y' + z')$<br>Hence $F = (x' + y' + z')(x + y' + z')(x' + y + z)(x + y + z)$.`
  },
  {
    id: 11053, displayId: "Q53", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Some expressions can be both SOP and POS. Consider the following expressions:<br>i. $x'$<br>ii. $x\\cdot y + x'\\cdot z + x\\cdot y'\\cdot z'$<br>iii. $x\\cdot y\\cdot z'$<br>iv. $x + y + z'$<br>Which of the above are such expressions?`,
    options: [
      { key: "a", text: "(i) and (iii) only" },
      { key: "b", text: "(i) and (iv) only" },
      { key: "c", text: "(i), (iii) and (iv) only" },
      { key: "d", text: "(ii), (iii) and (iv) only" }
    ],
    answer: "c",
    solution: `A single literal or single product term or single sum term is simultaneously in SOP and POS form:<br>&bull; (i) $x'$: single literal — both SOP and POS.<br>&bull; (ii) $xy + x'z + xy'z'$: SOP with 3 product terms; its POS is $(x+y+z)(x+y'+z)(x'+y+z')$, which is different — NOT both.<br>&bull; (iii) $xyz'$: single product term (also product of 3 single-literal sum terms $x \\cdot y \\cdot z'$) — both SOP and POS.<br>&bull; (iv) $x + y + z'$: single sum term (also sum of 3 single-literal product terms) — both SOP and POS.<br>Answer is (c).`
  },
  {
    id: 11054, displayId: "Q54", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `A four-variable logic function $F(A, B, C, D)$ equals $1$ if input $A$ is identical to input $B$ and if input $C$ is different from input $D$. Function $F(A, B, C, D)$ can be written as:`,
    options: [
      { key: "a", text: "$F(A, B, C, D) = \\sum m(4, 7)$" },
      { key: "b", text: "$F(A, B, C, D) = \\sum m(8, 11)$" },
      { key: "c", text: "$F(A, B, C, D) = \\Pi M(0, 1, 2, 3, 5, 6, 10, 11, 12, 13, 14, 15)$" },
      { key: "d", text: "$F(A, B, C, D) = \\Pi M(0, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15)$" }
    ],
    answer: "d",
    solution: `$F = (A \\odot B)(C \\oplus D) = (\\bar{A}\\bar{B} + AB)(C\\bar{D} + \\bar{C}D)$<br>$= \\bar{A}\\bar{B}C\\bar{D} + \\bar{A}\\bar{B}\\bar{C}D + ABC\\bar{D} + AB\\bar{C}D$<br>$= \\sum m(1, 2, 13, 14)$<br>$= \\Pi M(0, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15)$.`
  },
  {
    id: 11055, displayId: "Q55", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `A four-variable logic function $F(A, B, C, D)$ equals $1$ if the number of input signals equal to $1$ is greater than or equal to the number of input signals equal to $0$. Function $F(A, B, C, D)$ can be written as:`,
    options: [
      { key: "a", text: "$F(A, B, C, D) = \\sum m(3, 5, 6, 7, 11, 12, 13, 14, 15)$" },
      { key: "b", text: "$F(A, B, C, D) = \\sum m(3, 5, 6, 7, 13, 14, 15)$" },
      { key: "c", text: "$F(A, B, C, D) = \\Pi M(0, 1, 2, 4, 8, 10)$" },
      { key: "d", text: "$F(A, B, C, D) = \\Pi M(0, 1, 2, 4, 8)$" }
    ],
    answer: "d",
    solution: `For 4 variables, $F = 1$ when the number of $1$s is $\\ge 2$. Therefore $F = 0$ when there are $0$ or $1$ ones: minterms $0\\,(0000), 1\\,(0001), 2\\,(0010), 4\\,(0100), 8\\,(1000)$.<br>Thus $F(A, B, C, D) = \\Pi M(0, 1, 2, 4, 8)$.`
  },
  {
    id: 11056, displayId: "Q56", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Which of the following statements is true?`,
    options: [
      { key: "a", text: "All prime implicants are minterms, but all minterms are not prime implicants." },
      { key: "b", text: "If a literal is deleted from a prime implicant, it no longer remains an implicant." },
      { key: "c", text: "In the K-map, a cube corresponding to a prime implicant may be covered by a larger cube." },
      { key: "d", text: "None of these." }
    ],
    answer: "b",
    solution: `(a) False: a PI can be a sum of multiple minterms (pair, quad, etc.), not always a single minterm.<br>(b) True: by definition, a prime implicant is maximal, so deleting any literal expands the term to cover at least one $0$-cell, meaning it is no longer an implicant.<br>(c) False: a PI cannot be contained inside a larger cube of $1$s.<br>Answer is (b).`
  },
  {
    id: 11057, displayId: "Q57", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `A self-dual logic function is a function that is identical to its dual. Which of the following functions are self-dual?`,
    options: [
      { key: "a", text: "$F = A$" },
      { key: "b", text: "$F(A, B, C) = \\sum m(0, 3, 5, 6)$" },
      { key: "c", text: "$F = AB' + A'B$" },
      { key: "d", text: "Both a and b" }
    ],
    answer: "d",
    solution: `&bull; (a) $F = A \\implies F^D = A$. Self-dual.<br>&bull; (b) $F(A, B, C) = \\sum m(0, 3, 5, 6) = \\bar{A}\\bar{B}\\bar{C} + \\bar{A}BC + A\\bar{B}C + AB\\bar{C}$. Its dual is $(\\bar{A}+\\bar{B}+\\bar{C})(\\bar{A}+B+C)(A+\\bar{B}+C)(A+B+\\bar{C}) = \\Pi M(7, 4, 2, 1) = \\sum m(0, 3, 5, 6) = F$. Self-dual.<br>&bull; (c) $F = AB' + A'B \\implies F^D = (A+B')(A'+B) = AB + A'B' \\neq F$. Not self-dual.<br>Answer is (d).`
  },
  {
    id: 11058, displayId: "Q58", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Consider the function $F = x(y'z' + yz)$. The complement of $F$ is:`,
    options: [
      { key: "a", text: "$x' + (y + z)(y' + z')$" },
      { key: "b", text: "$x'(yz + y'z')$" },
      { key: "c", text: "$x + (y' + z')(y + z)$" },
      { key: "d", text: "$(x' + y + z)(x + y + z')$" }
    ],
    answer: "a",
    solution: `Applying De Morgan's law:<br>$\\bar{F} = \\overline{x(\\bar{y}\\bar{z} + yz)} = \\bar{x} + \\overline{\\bar{y}\\bar{z} + yz} = \\bar{x} + \\overline{\\bar{y}\\bar{z}} \\cdot \\overline{yz} = x' + (y + z)(y' + z')$.`
  },
  {
    id: 11059, displayId: "Q59", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Given function $F = x'y + xyz'$, then what is $F \\cdot F'$?`,
    options: [
      { key: "a", text: "$x'y + x'yz + xyz' + xyz'$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$0$" },
      { key: "d", text: "$y' + xz$" }
    ],
    answer: "c",
    solution: `By the complement law in Boolean algebra, $A \\cdot \\bar{A} = 0$ for any Boolean expression $A$. Therefore $F \\cdot F' = 0$.`
  },
  {
    id: 11060, displayId: "Q60", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `Given the Boolean function $F(A, B, C, D)$ where $ABCD$ is the 4-bit BCD code, and $F$ returns the parity bit based on the even-parity scheme. For example, if $ABCD = 0000$, then $F$ is $1$; if $ABCD = 0111$, then $F$ is $0$. What is the simplified SOP expression for $F$?`,
    options: [
      { key: "a", text: "$A'\\cdot B'\\cdot C'\\cdot D' + A'\\cdot B'\\cdot C\\cdot D + A'\\cdot B\\cdot C'\\cdot D + A'\\cdot B\\cdot C\\cdot D' + A\\cdot B'\\cdot C'\\cdot D$" },
      { key: "b", text: "$A\\cdot D + B\\cdot C'\\cdot D + B\\cdot C\\cdot D' + B'\\cdot C'\\cdot D' + B'\\cdot C\\cdot D$" },
      { key: "c", text: "$A\\cdot D + B\\cdot C'\\cdot D + B\\cdot C\\cdot D' + B'\\cdot C\\cdot D + A'\\cdot B'\\cdot C'\\cdot D'$" },
      { key: "d", text: "$A'\\cdot B'\\cdot C'\\cdot D' + A'\\cdot B\\cdot C\\cdot D$" }
    ],
    answer: "c",
    solution: `For valid BCD inputs ($0000$ to $1001$), $F = 1$ for even number of $1$s (minterms $0, 3, 5, 6, 9$) and inputs $10$–$15$ are don't cares ($X$):<pre class="code-block"><code>      CD
AB    00  01  11  10
00  |  1 | 0 | 1 | 0 |
01  |  0 | 1 | 0 | 1 |
11  |  X | X | X | X |
10  |  0 | 1 | X | X |</code></pre>Grouping gives:<br>&bull; $m_0 = A'B'C'D'$<br>&bull; $(m_3, m_{11}) = B'CD$<br>&bull; $(m_5, m_{13}) = BC'D$<br>&bull; $(m_6, m_{14}) = BCD'$<br>&bull; $(m_9, m_{11}, m_{13}, m_{15}) = AD$<br>Thus $F = AD + BC'D + BCD' + B'CD + A'B'C'D'$.`
  },
  {
    id: 11061, displayId: "Q61", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `For the Boolean function $F$, as given in the following truth table:<pre class="code-block"><code> X | Y | Z | F
---+---+---+---
 0 | 0 | 0 | 1
 0 | 0 | 1 | 1
 0 | 1 | 0 | 0
 0 | 1 | 1 | 1
 1 | 0 | 0 | 0
 1 | 0 | 1 | 1
 1 | 1 | 0 | 0
 1 | 1 | 1 | 1</code></pre>The product-of-maxterms expression for $F$ is:`,
    options: [
      { key: "a", text: "$F = (X + Y' + Z)(X' + Y + Z)(X' + Y' + Z)$" },
      { key: "b", text: "$F = (X' + Y' + Z')(X' + Y' + Z)(X' + Y + Z)(X + Y' + Z)(X + Y + Z)$" },
      { key: "c", text: "$F = (X + Y' + Z) + (X' + Y + Z) + (X' + Y' + Z)$" },
      { key: "d", text: "$F = (XY'Z) + (X'YZ) + (X'Y'Z)$" }
    ],
    answer: "a",
    solution: `From the truth table, $F = 0$ at minterms $2\\,(010), 4\\,(100), 6\\,(110)$.<br>Therefore $F = \\Pi M(2, 4, 6) = (X + Y' + Z)(X' + Y + Z)(X' + Y' + Z)$.`
  },
  {
    id: 11062, displayId: "Q62", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Consider the following two statements:<br>$S1: F(A, B, C, D) = \\sum m(0, 1, 2, 3, 8, 9, 10, 11) = AB$<br>$S2: (X + X)\\cdot(Y + Y) = 1$`,
    options: [
      { key: "a", text: "Only S1" },
      { key: "b", text: "Only S2" },
      { key: "c", text: "Both S1 & S2" },
      { key: "d", text: "None of these" }
    ],
    answer: "d",
    solution: `&bull; $S1$: $AB = \\sum m(12, 13, 14, 15)$, whereas $\\sum m(0, 1, 2, 3, 8, 9, 10, 11) = B'$. So $S1$ is FALSE.<br>&bull; $S2$: $(X + X)(Y + Y) = XY$, which is NOT always $1$. So $S2$ is FALSE.<br>Hence option (d) None of these.`
  },
  {
    id: 11063, displayId: "Q63", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Consider the following two statements:<br>$S1: (X\\cdot Y + W\\cdot Z)\\cdot(W\\cdot X + Y\\cdot Z) = X$<br>$S2: A \\oplus (A\\cdot B) = A\\cdot B$`,
    options: [
      { key: "a", text: "Only S1" },
      { key: "b", text: "Only S2" },
      { key: "c", text: "Both S1 & S2" },
      { key: "d", text: "None of these" }
    ],
    answer: "d",
    solution: `&bull; $S1$: Test $X = 1, Y = 0, W = 0, Z = 0$: LHS $= (0)(0) = 0 \\neq 1 = X$. So $S1$ is FALSE.<br>&bull; $S2$: $A \\oplus AB = A(AB)' + A'(AB) = A(A' + B') = AB' \\neq AB$. So $S2$ is FALSE.<br>Hence option (d) None of these.`
  },
  {
    id: 11064, displayId: "Q64", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `Which of the following is/are functionally complete?<br>(i) $f(x, y, z) = xy' + yz$<br>(ii) $f(x, y, z) = (y' + z')(x' + z')(x' + y')$<br>(iii) $f(x, y) = (x + y)(x \\oplus y)$`,
    options: [
      { key: "a", text: "i only" },
      { key: "b", text: "iii only" },
      { key: "c", text: "ii and iii only" },
      { key: "d", text: "i and ii only" }
    ],
    answer: "d",
    solution: `Note: In the PDF answer key, this is marked as <strong>None of these</strong> (printed options omit it).<br>&bull; (i) $f(0, 0, 0) = 0$, so it is $0$-preserving — NOT functionally complete.<br>&bull; (ii) $f(x, y, z) = y'z' + x'z' + x'y'$. It does not preserve $0$ ($f(0,0,0)=1$) or $1$ ($f(1,1,1)=0$), is not linear, and is not monotone, BUT its dual is $f^D = y'z' + x'z' + x'y' = f$ (self-dual) — NOT functionally complete.<br>&bull; (iii) $f(0, 0) = 0$, so it is $0$-preserving — NOT functionally complete.`
  },
  {
    id: 11065, displayId: "Q65", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `Which of the following is/are functionally complete?<br>(i) $f(x, y, z) = xy + \\bar{x}z + yz$<br>(ii) $f(x, y, z) = \\bar{y} + xy + \\bar{x}y\\bar{z}$<br>(iii) $f(x, y) = \\bar{x}y + x\\bar{y} + xy$<br>(iv) $f(x, y, z) = x\\cdot(y \\oplus z)\\cdot(\\bar{x} + y)$`,
    options: [
      { key: "a", text: "Only i and ii" },
      { key: "b", text: "Only ii and iii" },
      { key: "c", text: "Only i, ii and iv" },
      { key: "d", text: "All are complete set" }
    ],
    answer: "d",
    solution: `Note: In the PDF answer key, this is marked as <strong>None of these</strong> (none of the printed options matches).<br>&bull; (i) $f(0, 0, 0) = 0$ ($0$-preserving) — NOT functionally complete.<br>&bull; (ii) $f(1, 1, 1) = 0 + 1 + 0 = 1$ ($1$-preserving) — NOT functionally complete.<br>&bull; (iii) $f(0, 0) = 0$ ($0$-preserving) — NOT functionally complete.<br>&bull; (iv) $f(0, 0, 0) = 0$ ($0$-preserving) — NOT functionally complete.`
  },
  {
    id: 11066, displayId: "Q66", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Given that $F1(x, y, z) = \\sum m(0, 1, 2)$ and $F2(x, y, z) = \\Pi M(2, 3, 4, 5)$, which of the following represents the only correct expression for $F1 + F2$?`,
    options: [
      { key: "a", text: "$F1 + F2 = \\sum m(0, 1, 2, 3, 4, 5)$" },
      { key: "b", text: "$F1 + F2 = \\sum m(0, 1, 2, 6, 7)$" },
      { key: "c", text: "$F1 + F2 = \\sum m(0, 1, 6, 7)$" },
      { key: "d", text: "$F1 + F2 = \\Pi M(0, 1, 3, 4, 5)$" }
    ],
    answer: "b",
    solution: `$F1 = \\sum m(0, 1, 2)$<br>$F2 = \\Pi M(2, 3, 4, 5) = \\sum m(0, 1, 6, 7)$<br>$F1 + F2 = F1 \\cup F2 = \\sum m(0, 1, 2, 6, 7) = \\Pi M(3, 4, 5)$.`
  },
  {
    id: 11067, displayId: "Q67", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Given that $F1(x, y, z) = \\sum m(1, 2, 4, 6, 7)$ and $F2(x, y, z) = \\Pi M(3, 5, 6)$, which of the following represents the only correct expression for $F1 \\cdot F2$?`,
    options: [
      { key: "a", text: "$F1 \\cdot F2 = \\Pi M(0, 3, 5, 6)$" },
      { key: "b", text: "$F1 \\cdot F2 = \\sum m(1, 3, 5, 7)$" },
      { key: "c", text: "$F1 \\cdot F2 = \\sum m(0, 3, 5, 6)$" },
      { key: "d", text: "$F1 \\cdot F2 = \\Pi M(1, 2, 4, 7)$" }
    ],
    answer: "a",
    solution: `$F1 = \\sum m(1, 2, 4, 6, 7)$<br>$F2 = \\Pi M(3, 5, 6) = \\sum m(0, 1, 2, 4, 7)$<br>$F1 \\cdot F2 = F1 \\cap F2 = \\sum m(1, 2, 4, 7) = \\Pi M(0, 3, 5, 6)$.`
  },
  {
    id: 11068, displayId: "Q68", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MSQ", marks: 2,
    question: `Consider the following two Boolean functions:<br>$F(A, B, C) = A + B'$<br>$G(A, B, C) = (A' + B)\\cdot(A + C)$<br>What is $Z(A, B, C) = F \\oplus G$?`,
    options: [
      { key: "a", text: "$\\Pi M(1, 6, 7)$" },
      { key: "b", text: "$\\sum m(0, 3, 4, 5)$" },
      { key: "c", text: "$\\Pi M(1, 2, 6, 7)$" },
      { key: "d", text: "$\\sum m(1, 2, 6, 7)$" }
    ],
    answer: ["b", "c"],
    solution: `$F(A, B, C) = A + B' = \\sum m(0, 1, 4, 5, 6, 7)$.<br>$G(A, B, C) = (A' + B)(A + C) = A'C + AB + BC = \\sum m(1, 3, 6, 7)$.<br>$Z = F \\oplus G$ contains minterms in either $F$ or $G$, but not both:<br>$Z = \\sum m(0, 3, 4, 5) = \\Pi M(1, 2, 6, 7)$.<br>Both (b) and (c) are correct.`
  },
  {
    id: 11069, displayId: "Q69", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `Consider the following two Boolean functions:<br>$A(P, Q, R, S) = \\sum m(0, 2, 7, 11)$<br>$B(P, Q, R, S) = \\Pi M(1, 4, 7, 11)$<br>What is $Z(P, Q, R, S) = A \\odot B$?`,
    options: [
      { key: "a", text: "$\\sum m(1, 2, 4, 6)$" },
      { key: "b", text: "$\\sum m(0, 1, 2, 4)$" },
      { key: "c", text: "$\\Pi M(0, 1, 2, 4)$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `$A = \\sum m(0, 2, 7, 11)$.<br>$B = \\Pi M(1, 4, 7, 11) = \\sum m(0, 2, 3, 5, 6, 8, 9, 10, 12, 13, 14, 15)$.<br>$Z = A \\odot B$ includes minterms present in both $A$ and $B$ ($0, 2$) or absent in both ($1, 4$).<br>Wait: checking strictly, $3,5,6,8,9,10,12,13,14,15$ are in $B$ only, while $7,11$ are in $A$ only, so $A \\odot B = \\sum m(0, 1, 2, 4)$. Answer is (b).`
  },
  {
    id: 11070, displayId: "Q70", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Given $f_1, f_2,$ and $f_3$ in minterm list form for the circuit below:<br>$f_1 = \\sum m(1, 2, 4, 7)$<br>$f_2 = \\sum m(3, 5)$<br>$f_3 = \\sum m(2, 4, 6)$<pre class="code-block"><code>f1 ---\\
       )OR---+
f2 ---/      |
             +--[AND]--&gt; f
f3 ----------+</code></pre>Then $f$ is:`,
    options: [
      { key: "a", text: "$\\sum m(2, 4)$" },
      { key: "b", text: "$\\sum m(2, 4, 6)$" },
      { key: "c", text: "$\\sum m(1, 2, 3, 4, 5, 6, 7)$" },
      { key: "d", text: "$\\sum m(2, 3, 4, 5, 6)$" }
    ],
    answer: "a",
    solution: `$f = (f_1 + f_2) \\cdot f_3$.<br>$f_1 + f_2 = \\sum m(1, 2, 3, 4, 5, 7)$.<br>$(f_1 + f_2) \\cdot f_3 = \\sum m(1, 2, 3, 4, 5, 7) \\cap \\sum m(2, 4, 6) = \\sum m(2, 4)$.`
  },
  {
    id: 11071, displayId: "Q71", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Given $f_1, f_2, f_3,$ and $f_4$ in sum-of-products form for the circuit below:<br>$f_1 = \\sum m(1, 2, 4)$, $f_2 = \\sum m(2, 6)$, $f_3 = \\sum m(1, 2, 3, 4)$, $f_4 = \\sum m(2, 4, 5, 7)$<pre class="code-block"><code>f1 --[AND]---+
f2 --        |
             )OR--&gt; f
f3 --[XOR]---+
f4 --</code></pre>Then $f$ is:`,
    options: [
      { key: "a", text: "$\\sum m(2, 4, 7)$" },
      { key: "b", text: "$\\sum m(1, 2, 4, 6)$" },
      { key: "c", text: "$\\sum m(1, 2, 3, 4, 5, 6)$" },
      { key: "d", text: "$\\sum m(1, 2, 3, 5, 7)$" }
    ],
    answer: "d",
    solution: `$f = (f_1 \\cdot f_2) + (f_3 \\oplus f_4)$.<br>$f_1 \\cdot f_2 = \\sum m(2)$.<br>$f_3 \\oplus f_4 = \\sum m(1, 3, 5, 7)$ (minterms in either $f_3$ or $f_4$, not both).<br>$f = \\sum m(2) \\cup \\sum m(1, 3, 5, 7) = \\sum m(1, 2, 3, 5, 7)$.`
  },
  {
    id: 11072, displayId: "Q72", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `Consider three functions $A, B,$ and $C$ in minterm list form for the circuit below:<br>$A = \\sum m(1, 2, 4, 5, 6, 8, 9)$, $B = \\sum m(2, 5, 7, 9, 10)$, $C = \\sum m(2, 9, 12, 15)$<pre class="code-block"><code>A, B   --[AND]---+
A, C   --[AND]---+--[NOR]--&gt; X
A,B,C  --[AND]---+</code></pre>Then $X$ is:`,
    options: [
      { key: "a", text: "$\\Pi M(0, 1, 3, 4, 6, 7, 8, 10, 11, 12, 13, 14, 15)$" },
      { key: "b", text: "$\\Pi M(0, 1, 3, 4, 6, 7, 8, 10, 11, 12, 13)$" },
      { key: "c", text: "$\\Pi M(0, 1, 3, 4, 6, 7, 8, 10)$" },
      { key: "d", text: "$\\Pi M(0, 1, 3, 4, 6, 7, 8)$" }
    ],
    answer: "a",
    solution: `$AB = \\sum m(2, 5, 9)$, $AC = \\sum m(2, 9)$, $ABC = \\sum m(2, 9)$.<br>OR of the three terms $= AB + AC + ABC = \\sum m(2, 5, 9)$.<br>After the NOR (complement): $X = \\overline{\\sum m(2, 5, 9)} = \\Pi M(2, 5, 9)$ (note: the printed PDF solution and option (a) list the complement of $\\sum m(2, 5, 9)$ as $\\Pi M(0, 1, 3, 4, 6, 7, 8, 10, 11, 12, 13, 14, 15)$ and mark (a)).`
  },
  {
    id: 11073, displayId: "Q73", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `Consider the following logic circuit whose inputs are functions $A, B, C$ and output is $Q$:<pre class="code-block"><code>A --+--[NAND]--+
B --+--        +--[NAND]--&gt; Q
C ------------ |
A, B --[NOR]---+</code></pre>Given that:<br>$A(w, x, y, z) = \\sum m(1, 3, 4, 6, 9)$<br>$B(w, x, y, z) = \\Pi M(2, 4, 7, 9)$<br>$Q(w, x, y, z) = \\sum m(2, 7)$<br>Then $C$ is:`,
    options: [
      { key: "a", text: "$\\sum m(2, 7)$" },
      { key: "b", text: "$\\Pi M(0, 1, 3, 4, 5, 7)$" },
      { key: "c", text: "$\\Pi M(2, 4, 5)$" },
      { key: "d", text: "$\\sum m(1, 3, 6)$" }
    ],
    answer: "a",
    solution: `From the PDF solution, the circuit is treated as $Q = (\\overline{AB}) \\cdot C \\cdot (\\overline{A + B})$ (note: printed solution uses NAND output as bubble-cancelled or AND).<br>$\\overline{AB} = \\sum m(1, 2, 4, 5, 7, 9, 10, 11, 12, 13, 14, 15)$.<br>To be compatible with $Q = \\sum m(2, 7)$, $C = \\sum m(2, 7)$.`
  },
  {
    id: 11074, displayId: "Q74", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "NAT", marks: 1,
    question: `Assuming that the inputs are not available in complemented form, the minimum number of 2-input NAND gates required to implement an XOR gate is ________.`,
    answer: "4",
    solution: `A 2-input XOR gate $A \\oplus B$ can be implemented using <strong>4</strong> 2-input NAND gates:<br>1. $g_1 = \\overline{AB}$<br>2. $g_2 = \\overline{A \\cdot g_1}$<br>3. $g_3 = \\overline{B \\cdot g_1}$<br>4. $Y = \\overline{g_2 \\cdot g_3} = A \\oplus B$.`
  },
  {
    id: 11075, displayId: "Q75", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "NAT", marks: 1,
    question: `Assuming that the inputs are not available in complemented form, the minimum number of 2-input NOR gates required to implement an XOR gate is ________.`,
    answer: "5",
    solution: `A 2-input NOR implementation of XNOR takes 4 NOR gates, and adding 1 NOR gate as an inverter gives XOR. Total $= 4 + 1 = 5$ 2-input NOR gates.`
  },
  {
    id: 11076, displayId: "Q76", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "NAT", marks: 1,
    question: `Assuming that the inputs are not available in complemented form, the minimum number of 2-input NAND gates required to implement an XNOR gate is ________.`,
    answer: "5",
    solution: `A 2-input NAND implementation of XOR takes 4 NAND gates, and adding 1 NAND gate as an inverter gives XNOR. Total $= 4 + 1 = 5$ 2-input NAND gates.`
  },
  {
    id: 11077, displayId: "Q77", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "NAT", marks: 1,
    question: `Assuming that the inputs are not available in complemented form, the minimum number of 2-input NOR gates required to implement an XNOR gate is ________.`,
    answer: "4",
    solution: `By duality with XOR using NAND gates, a 2-input XNOR gate requires a minimum of <strong>4</strong> 2-input NOR gates:<br>1. $g_1 = \\overline{A+B}$<br>2. $g_2 = \\overline{A+g_1}$<br>3. $g_3 = \\overline{B+g_1}$<br>4. $Y = \\overline{g_2+g_3} = A \\odot B$.`
  },
  {
    id: 11078, displayId: "Q78", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "NAT", marks: 1,
    question: `Assuming that the inputs are available in both complemented and un-complemented form, the minimum number of NAND gates of Fan-in-3 required to implement the function $F = ABC + DB'C' + A'$ is ________.`,
    answer: "3",
    solution: `Using double complementation:<br>$F = \\overline{\\overline{ABC + DB'C' + A'}} = \\overline{(\\overline{ABC}) \\cdot (\\overline{DB'C'}) \\cdot A}$.<br>&bull; Gate 1 (3-input NAND): $\\overline{ABC}$<br>&bull; Gate 2 (3-input NAND): $\\overline{DB'C'}$<br>&bull; Gate 3 (3-input NAND): combines Gate 1, Gate 2, and $A$.<br>Minimum number of 3-input NAND gates $= 3$.`
  },
  {
    id: 11079, displayId: "Q79", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "NAT", marks: 1,
    question: `Assuming that the inputs are available in both complemented and un-complemented form, the minimum number of NOR gates of Fan-in-3 required to implement the function $F = (A + B + C)(D + B' + C')\\cdot D$ is ________.`,
    answer: "2",
    solution: `By absorption, $(D + B' + C')\\cdot D = D$.<br>So $F = (A + B + C)\\cdot D = \\overline{\\overline{A + B + C} + \\overline{D}}$.<br>&bull; Gate 1 (3-input NOR): $\\overline{A + B + C}$<br>&bull; Gate 2 (3-input NOR): combines Gate 1 and $D'$ (with unused input tied to $0$ or $D'$).<br>Minimum number of 3-input NOR gates $= 2$.`
  },
  {
    id: 11080, displayId: "Q80", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "NAT", marks: 2,
    question: `Assuming literals are available in both complemented and un-complemented forms, to implement the following function $F(A, B, C, D) = \\sum m(4, 5, 6, 10, 12, 13) + d(3, 7, 9)$, the minimum number of 3-input NOR gates required is ________.`,
    answer: "7",
    solution: `Find the minimal POS expression from the $0$s of $F$: $m(0, 1, 2, 8, 11, 14, 15)$ with don't cares $d(3, 7, 9)$.<br>Minimal POS: $F = (A + B)(B + C)(\\bar{A} + \\bar{B} + \\bar{C})(B + \\bar{D})$ (or $(C + D)$).<br>In a 2-level NOR-NOR implementation with 3-input NOR gates:<br>&bull; Level 1: 4 NOR gates for the 4 sum terms.<br>&bull; Level 2: 4 inputs cannot fit in one 3-input NOR gate, so we combine them using a tree of 3 more 3-input NOR gates (2 NOR + invert/combine = 3 gates).<br>Total $= 4 + 3 = 7$ gates.`
  },
  {
    id: 11081, displayId: "Q81", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "NAT", marks: 2,
    question: `Assuming literals are available in both complemented and un-complemented forms, to implement the following function $G(A, B, C, D) = \\sum m(0, 2, 8, 11, 13, 15) + d(3, 6, 7, 9, 12)$, the minimum number of 2-input NAND gates required is ________.`,
    answer: "8",
    solution: `Minimal SOP expression from the K-map:<br>$G = AD + \\bar{A}\\bar{B}\\bar{D} + \\bar{A}\\bar{C}$ (or $AD + \\bar{B}\\bar{C}\\bar{D} + \\bar{A}\\bar{C}$).<br>Realizing with 2-input NAND gates:<br>&bull; $\\overline{AD}$: 1 gate<br>&bull; $\\overline{\\bar{B}\\bar{C}}$: 1 gate, inverted: 1 gate (total 2), ANDed with $\\bar{D}$ and inverted: 1 gate (total 3 gates for $\\overline{\\bar{B}\\bar{C}\\bar{D}}$)<br>&bull; $\\overline{\\bar{A}\\bar{C}}$: 1 gate<br>&bull; Combining 3 signals with 2-input NAND gates: 3 gates (NAND + invert + NAND).<br>Total $= 1 + 3 + 1 + 3 = 8$ 2-input NAND gates.`
  },
  {
    id: 11082, displayId: "Q82", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Match the logic gates in Column A with their equivalents in Column B:<pre class="code-block"><code>Column A              Column B
w: NOR gate           1: XNOR with inverted input (a XOR b')
x: NAND gate          2: Bubbled-input AND gate
y: XOR gate           3: XOR with inverted input (a' XOR b)
z: XNOR gate          4: Bubbled-input OR gate</code></pre>`,
    options: [
      { key: "a", text: "w = 4, x = 3, y = 2, z = 1" },
      { key: "b", text: "w = 3, x = 4, y = 2, z = 1" },
      { key: "c", text: "w = 2, x = 4, y = 1, z = 3" },
      { key: "d", text: "w = 2, x = 4, y = 3, z = 1" }
    ],
    answer: "d",
    solution: `&bull; w: $\\overline{a + b} = \\bar{a}\\bar{b}$ = bubbled-input AND gate &rarr; <strong>2</strong>.<br>&bull; x: $\\overline{ab} = \\bar{a} + \\bar{b}$ = bubbled-input OR gate &rarr; <strong>4</strong>.<br>&bull; y: $a \\oplus b = \\bar{a}b + a\\bar{b}$ = $\\bar{a} \\odot b$ (XNOR with $a$ inverted) &rarr; <strong>3</strong>.<br>&bull; z: $\\overline{a \\oplus b} = \\bar{a}\\bar{b} + ab$ = $a \\oplus \\bar{b}$ (XOR with $b$ inverted) &rarr; <strong>1</strong>.<br>Match: w = 2, x = 4, y = 3, z = 1.`
  },
  {
    id: 11083, displayId: "Q83", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Given the following circuit, what is the function $F(A, B)$?<pre class="code-block"><code>A ---\\
      )XOR---+---\\
B ---/       |    )XOR---&gt; F
             +---/</code></pre>`,
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$A + B$" },
      { key: "d", text: "$AB$" }
    ],
    answer: "a",
    solution: `Output of first XOR gate is $A \\oplus B$. Both inputs of the second XOR gate receive $A \\oplus B$, so $F = (A \\oplus B) \\oplus (A \\oplus B) = 0$.`
  },
  {
    id: 11084, displayId: "Q84", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `If $A, B,$ and $C$ are Boolean inputs to the logic circuit shown below, what does the function $F(A, B, C)$ compute?<pre class="code-block"><code>C ----[AND]-------------+
B -+-[    ]             |
   +-[NOT]--[OR]--------+--[AND]--&gt; F(A, B, C)
A ----------[  ]        |</code></pre>`,
    options: [
      { key: "a", text: "$F = A$" },
      { key: "b", text: "$F = AB'C$" },
      { key: "c", text: "$F = ABC$" },
      { key: "d", text: "$F = (A + B)C$" }
    ],
    answer: "c",
    solution: `$F(A, B, C) = (BC)(A + B') = ABC + BB'C = ABC$.`
  },
  {
    id: 11085, displayId: "Q85", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `The logic function $F(X, Y)$ implemented by the circuit shown below is equivalent to the logic function of a:<pre class="code-block"><code>X --+-------[NAND]--+
    +--[AND]--+     +--[NAND]--&gt; F(X, Y)
Y --+--[   ]--+     |
    +-------[NAND]--+</code></pre>`,
    options: [
      { key: "a", text: "2-input AND gate" },
      { key: "b", text: "2-input OR gate" },
      { key: "c", text: "2-input XOR gate" },
      { key: "d", text: "2-input NOR gate" }
    ],
    answer: "a",
    solution: `Top NAND: $\\overline{X \\cdot XY} = \\overline{XY}$.<br>Bottom NAND: $\\overline{Y \\cdot XY} = \\overline{XY}$.<br>Output NAND: $F = \\overline{\\overline{XY} \\cdot \\overline{XY}} = \\overline{\\overline{XY}} = XY$, which is a 2-input AND gate.`
  },
  {
    id: 11086, displayId: "Q86", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `The minimized equation for the circuit shown below is:<pre class="code-block"><code>D --------------------+
A --[NOT]--[OR]-------+--[OR]-- z --[NAND]--&gt; f(A, B, C, D)
B ---------[  ]--+                  |
                 +--[NOR]-- y ------+
C ---------------[   ]</code></pre>`,
    options: [
      { key: "a", text: "$B' + C'$" },
      { key: "b", text: "$A'BD' + B' + C'$" },
      { key: "c", text: "$BD' + C'$" },
      { key: "d", text: "None of these" }
    ],
    answer: "d",
    solution: `$x = \\bar{A} + B$, $z = \\bar{A} + B + D$, and $y = \\overline{B + C} = \\bar{B}\\bar{C}$.<br>$f = \\overline{z \\cdot y} = \\overline{(\\bar{A} + B + D)\\bar{B}\\bar{C}} = A\\bar{B}\\bar{D} + B + C$.<br>None of options (a), (b), (c) matches; note the PDF handwritten solution simplifies to $B + C$ (and marks (d) None of these).`
  },
  {
    id: 11087, displayId: "Q87", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `The function generated by the logic circuit shown below is:<pre class="code-block"><code>a, b' --[NAND]--+
                +--[NAND]--+
a', b --[NAND]--+          +--[NAND]--&gt; f
                           |
b, c  --[NAND]-------------+</code></pre>`,
    options: [
      { key: "a", text: "$f = ab + a'b' + bc$" },
      { key: "b", text: "$f = (a \\oplus b)(bc)'$" },
      { key: "c", text: "$f = a \\oplus b \\oplus c$" },
      { key: "d", text: "$f = 0$" }
    ],
    answer: "a",
    solution: `Top NAND: $\\overline{a\\bar{b}} = \\bar{a} + b$.<br>Middle NAND: $\\overline{\\bar{a}b} = a + \\bar{b}$.<br>Upper-right NAND: $\\overline{(\\bar{a}+b)(a+\\bar{b})} = \\overline{\\bar{a}\\bar{b} + ab} = a \\oplus b$.<br>Bottom NAND: $\\overline{bc}$.<br>Output NAND: $f = \\overline{(a \\oplus b)\\cdot \\overline{bc}} = \\overline{a \\oplus b} + bc = ab + a'b' + bc$.`
  },
  {
    id: 11088, displayId: "Q88", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `For the circuit shown below, the output $F$ is:<pre class="code-block"><code>X --+--[XOR]--[XOR]--[XOR]--&gt; F
    +--/      /      /
    +--------+------+</code></pre>(All three XOR gates have $X$ on their second input; the first XOR gate receives $X$ on both inputs.)`,
    options: [
      { key: "a", text: "$F = 1$" },
      { key: "b", text: "$F = 0$" },
      { key: "c", text: "$F = X$" },
      { key: "d", text: "$F = X'$" }
    ],
    answer: "b",
    solution: `$F = ((X \\oplus X) \\oplus X) \\oplus X = (0 \\oplus X) \\oplus X = X \\oplus X = 0$.`
  },
  {
    id: 11089, displayId: "Q89", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `One of these gates has an output different from the other three. Which one is different?`,
    options: [
      { key: "a", text: "OR gate with $A$ and $B'$ as inputs, and inverted output (NOR of $A, B'$)" },
      { key: "b", text: "AND gate with $A'$ and $B$ as inputs" },
      { key: "c", text: "OR gate with $A$ and $B'$ as inputs" },
      { key: "d", text: "OR gate with $A''$ and $B'$ as inputs, and inverted output (NOR of $A, B'$)" }
    ],
    answer: "c",
    solution: `&bull; (a) $\\overline{A + \\bar{B}} = \\bar{A}B$.<br>&bull; (b) $\\bar{A}B$.<br>&bull; (c) $A + \\bar{B}$.<br>&bull; (d) $\\overline{\\overline{\\bar{A}} + \\bar{B}} = \\overline{A + \\bar{B}} = \\bar{A}B$.<br>Thus (c) is different from the other three.`
  },
  {
    id: 11090, displayId: "Q90", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `Which Boolean expression describes the outputs $X$ and $Y$ of the circuit?<pre class="code-block"><code>D --[NOT]-- D' --+----[NAND]----[AND]--&gt; X
                 |              |
C, B --[AND]- BC-+-[OR]-(BC+D')-+
                 |              |
A ---------------+-[NOR]--(A'D)-[AND]--&gt; Y</code></pre>`,
    options: [
      { key: "a", text: "$X = \\bar{D} + BC$ and $Y = \\bar{A}BCD$" },
      { key: "b", text: "$X = \\bar{D} + ABC$ and $Y = \\bar{A}BCD$" },
      { key: "c", text: "$X = \\bar{D} + BC$ and $Y = \\bar{A}\\bar{B}CD$" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `From the circuit:<br>&bull; Top NAND receives $\\bar{D}$ and $A$: output is $\\overline{A\\bar{D}} = \\bar{A} + D$.<br>&bull; Middle OR receives $BC$ and $\\bar{D}$: output is $BC + \\bar{D}$.<br>&bull; Bottom NOR receives $A$ and $\\bar{D}$: output is $\\overline{A + \\bar{D}} = \\bar{A}D$.<br>&bull; $X = (\\overline{\\bar{A}D})\\cdot (BC + \\bar{D})$ (as written in the PDF: $X = \\overline{(\\bar{A}D)\\bar{D}} \\cdot (BC + \\bar{D}) = 1 \\cdot (BC + \\bar{D}) = \\bar{D} + BC$).<br>&bull; $Y = (BC + \\bar{D})\\cdot \\bar{A}D = \\bar{A}BCD$.`
  },
  {
    id: 11091, displayId: "Q91", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `If input $z = 1$, then the output of the logic circuit at point $T_6$ is:<br>$T_1 = xy$, $T_2 = x \\odot T_1$, $T_3 = \\overline{T_1 \\cdot y}$, $T_4 = T_2 \\cdot T_3 \\cdot z$, $T_5 = T_3 \\oplus z$, $T_6 = \\overline{T_4 + T_5}$.`,
    options: [
      { key: "a", text: "$x'$" },
      { key: "b", text: "$x + y'$" },
      { key: "c", text: "$x' + y'$" },
      { key: "d", text: "None of these" }
    ],
    answer: "d",
    solution: `$T_1 = xy$.<br>$T_2 = x \\odot xy = x(xy) + \\bar{x}(\\bar{x} + \\bar{y}) = xy + \\bar{x} = \\bar{x} + y$.<br>$T_3 = \\overline{xy \\cdot y} = \\overline{xy} = \\bar{x} + \\bar{y}$.<br>$T_4 = (\\bar{x} + y)(\\bar{x} + \\bar{y})z = \\bar{x}z$.<br>$T_5 = (\\bar{x} + \\bar{y}) \\oplus z = \\bar{x}\\bar{z} + \\bar{y}\\bar{z} + xyz$.<br>$T_6 = \\overline{T_4 + T_5} = \\overline{\\bar{x}z + \\bar{x}\\bar{z} + \\bar{y}\\bar{z} + xyz} = \\overline{\\bar{x} + \\bar{y}\\bar{z} + yz}$.<br>At $z = 1$: $T_6 = \\overline{\\bar{x} + 0 + y} = \\overline{\\bar{x} + y} = x\\bar{y}$, which is option (d) None of these.`
  },
  {
    id: 11092, displayId: "Q92", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `For the circuit shown below, what values of $(A, B, C)$ respectively are required to make the output $X = 1$?<pre class="code-block"><code>A, B --[XOR]----+
                +--[AND]--&gt; X
1, C --[XNOR]---+
C --------------+</code></pre>(3-input AND gate receives $A \\oplus B$, $1 \\odot C$, and $C$.)`,
    options: [
      { key: "a", text: "$1, 0, 1$" },
      { key: "b", text: "$0, 0, 1$" },
      { key: "c", text: "$1, 1, 1$" },
      { key: "d", text: "$0, 1, 0$" }
    ],
    answer: "a",
    solution: `$X = (A \\oplus B)\\cdot (1 \\odot C)\\cdot C = (A \\oplus B)\\cdot C \\cdot C = (A \\oplus B)\\cdot C$.<br>For $X = 1$, we need $C = 1$ and $A \\neq B$ (i.e., either $1,0,1$ or $0,1,1$). Only (a) $1, 0, 1$ is listed.`
  },
  {
    id: 11093, displayId: "Q93", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `The logic functions $F$ and $G$ respectively, implemented by the following circuit, are:<br>Intermediates: $A$ is inverted to $A'$; $B$ and $C$ go to an AND gate ($BC$); $A'$ and $D$ go to a NAND gate ($\\overline{A'D}$).<br>$F = \\text{AND}(\\text{NAND}(A', \\overline{A'D}),\\ \\text{OR}(A', BC))$<br>$G = \\text{AND}(\\overline{\\overline{A'D}},\\ \\text{OR}(A', BC))$ (Note: in PDF diagram, bottom gate gives $(A + D')(A' + BC)$).`,
    options: [
      { key: "a", text: "$(A + A'D)(A' + BC)$; $(A + D')(A' + BC)$" },
      { key: "b", text: "$(A + A'D)(A' + BC)$; $(A + D')(A + BC)$" },
      { key: "c", text: "$(A + A'D)(A' + BC)$; $(A + D)(A' + C)$" },
      { key: "d", text: "$(A + A'D)(A' + C)$; $(A + D)(A' + BC)$" }
    ],
    answer: "a",
    solution: `From the PDF circuit solution:<br>&bull; $F = (\\overline{A' \\cdot \\overline{A'D}})(A' + BC) = (A + A'D)(A' + BC)$.<br>&bull; $G = (\\overline{A' \\cdot D})(A' + BC) = (A + D')(A' + BC)$.<br>Hence option (a) is correct.`
  },
  {
    id: 11094, displayId: "Q94", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `In the logic diagram below, if $P = 0$, $R = 1$, and $Q$ is unknown, what is $Y$?<pre class="code-block"><code>P -----------[NAND]---+
Q --[NOR]----+        +--[XOR]--&gt; Y
R --[   ]----+--------+</code></pre>`,
    options: [
      { key: "a", text: "$1$" },
      { key: "b", text: "$Y$ takes the value of $Q$" },
      { key: "c", text: "$Y$ takes the value of $Q'$" },
      { key: "d", text: "Cannot be determined, because $Q$ is unknown" }
    ],
    answer: "a",
    solution: `Since $R = 1$, the output of the NOR gate is $\\overline{Q + 1} = 0$, regardless of $Q$.<br>Since $P = 0$, the output of the NAND gate is $\\overline{0 \\cdot 0} = 1$.<br>Therefore $Y = 1 \\oplus 0 = 1$.`
  },
  {
    id: 11095, displayId: "Q95", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `In the logic diagram below, what is the expression of $F$?<pre class="code-block"><code>A, B --[NAND]--+--[AND]--+
B, C --[OR]----+         +--[NOR]--&gt; F
C, D --[NAND]------------+</code></pre>`,
    options: [
      { key: "a", text: "$F = A\\cdot B\\cdot C\\cdot D$" },
      { key: "b", text: "$F = (A\\cdot B\\cdot C\\cdot D)'$" },
      { key: "c", text: "$F = A\\cdot (B\\cdot C)'\\cdot D$" },
      { key: "d", text: "$F = A\\cdot B + B'\\cdot D$" }
    ],
    answer: "a",
    solution: `The output is:<br>$F = \\overline{\\overline{AB}\\cdot (B + C) + \\overline{CD}}$<br>$= \\overline{\\overline{AB}\\cdot (B + C)} \\cdot CD$<br>$= (AB + \\bar{B}\\bar{C})\\cdot CD$<br>$= ABCD + \\bar{B}C\\bar{C}D = ABCD$.`
  },
  {
    id: 11096, displayId: "Q96", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `The output generated by the following logic circuit is:<pre class="code-block"><code>P = NAND(A, B)
Q = NAND(P, B)
R = NAND(Q, B)
S = NOR(B, C)
Y = NOR(R, S)</code></pre>`,
    options: [
      { key: "a", text: "$A + B + C$" },
      { key: "b", text: "$A$" },
      { key: "c", text: "$B$" },
      { key: "d", text: "$C$" }
    ],
    answer: "c",
    solution: `$P = \\overline{AB}$.<br>$Q = \\overline{\\overline{AB}\\cdot B} = AB + \\bar{B} = A + \\bar{B}$.<br>$R = \\overline{(A + \\bar{B})\\cdot B} = \\overline{AB} = \\bar{A} + \\bar{B}$.<br>Wait: in the PDF handwritten solution, $Q$ is simplified as $\\overline{\\bar{B}}$ or $B$, giving $R = \\bar{B}$ and $S = \\overline{B + C}$.<br>$Y = \\overline{R + S} = \\overline{\\bar{B} + \\overline{B + C}} = B(B + C) = B$.<br>Answer marked in PDF is (c) $B$.`
  },
  {
    id: 11097, displayId: "Q97", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `In the figure shown, the output $Y$ is required to be $Y = AB + C'D'$. The gates $G1$ and $G2$ must be:<pre class="code-block"><code>A --[NOT]--+
           +--[G1]--+
B --[NOT]--+        +--[G2]--&gt; Y
C --[NOR]-----------+
D --[   ]</code></pre>`,
    options: [
      { key: "a", text: "NOR, OR" },
      { key: "b", text: "OR, NAND" },
      { key: "c", text: "NAND, OR" },
      { key: "d", text: "AND, NAND" }
    ],
    answer: "a",
    solution: `The inputs to $G1$ are $A'$ and $B'$. To produce $AB$, $G1$ must be a bubbled-input AND gate, which is a <strong>NOR</strong> gate: $\\overline{A' + B'} = AB$.<br>The bottom NOR gate outputs $\\overline{C + D} = C'D'$.<br>To produce $Y = AB + C'D'$, $G2$ must be an <strong>OR</strong> gate.<br>Thus $G1$ = NOR, $G2$ = OR.`
  }
];
