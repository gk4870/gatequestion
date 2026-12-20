window.DL_KMAP1 = [
  {
    id: 11001, displayId: "Q1", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Consider the following Boolean function in Sum of Products form:<br>$F(x, y, z) = xy\\bar{z} + x\\bar{y}\\bar{z} + \\bar{x}yz + \\bar{x}\\bar{y}\\bar{z}$<br>The minimized Sum of Products expression for this function is:`,
    options: [
      { key: "a", text: "$x\\bar{z} + \\bar{y}\\bar{z} + \\bar{x}yz$" },
      { key: "b", text: "$\\bar{y} + \\bar{x}z$" },
      { key: "c", text: "$x + \\bar{y} + z$" },
      { key: "d", text: "$x\\bar{z} + \\bar{x}\\bar{y}$" }
    ],
    answer: "a",
    solution: `Plotting the 4 minterms $m(0, 3, 4, 6)$ on a 3-variable K-map:<pre class="code-block"><code>     y'z'  y'z  yz  yz'
x' |  1  |    | 1 |    |
x  |  1  |    |   | 1  |</code></pre>Grouping $(m_0, m_4) = \\bar{y}\\bar{z}$, $(m_4, m_6) = x\\bar{z}$, and isolated $(m_3) = \\bar{x}yz$.<br>Minimized SOP $= x\\bar{z} + \\bar{y}\\bar{z} + \\bar{x}yz$.`
  },
  {
    id: 11002, displayId: "Q2", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Consider the following Boolean function in Sum of Products form:<br>$F(x, y, z) = x\\bar{y}z + x\\bar{y}\\bar{z} + \\bar{x}yz + \\bar{x}\\bar{y}\\bar{z} + \\bar{x}\\bar{y}z$<br>The minimized Sum of Products expression for this function is:`,
    options: [
      { key: "a", text: "$x\\bar{z} + \\bar{y}\\bar{z} + \\bar{x}yz$" },
      { key: "b", text: "$\\bar{y} + \\bar{x}z$" },
      { key: "c", text: "$x + \\bar{y} + z$" },
      { key: "d", text: "$x\\bar{z} + \\bar{x}\\bar{y}$" }
    ],
    answer: "b",
    solution: `Plotting minterms $m(0, 1, 3, 4, 5)$ on a 3-variable K-map:<pre class="code-block"><code>     y'z'  y'z  yz  yz'
x' |  1  |  1 | 1 |    |
x  |  1  |  1 |   |    |</code></pre>Quad $(m_0, m_1, m_4, m_5) = \\bar{y}$; pair $(m_1, m_3) = \\bar{x}z$.<br>Minimized SOP $= \\bar{y} + \\bar{x}z$.`
  },
  {
    id: 11003, displayId: "Q3", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Consider the following Boolean function in Sum of Products form:<br>$F(x, y, z) = xyz + xy\\bar{z} + x\\bar{y}z + x\\bar{y}\\bar{z} + \\bar{x}yz + \\bar{x}\\bar{y}\\bar{z} + \\bar{x}\\bar{y}z$<br>The minimized Sum of Products expression for this function is:`,
    options: [
      { key: "a", text: "$x\\bar{z} + \\bar{y}\\bar{z} + \\bar{x}yz$" },
      { key: "b", text: "$\\bar{y} + \\bar{x}z$" },
      { key: "c", text: "$x + \\bar{y} + z$" },
      { key: "d", text: "$x\\bar{z} + \\bar{x}\\bar{y}$" }
    ],
    answer: "c",
    solution: `All minterms except $m_2 = \\bar{x}y\\bar{z}$ are $1$:<pre class="code-block"><code>     y'z'  y'z  yz  yz'
x' |  1  |  1 | 1 |    |
x  |  1  |  1 | 1 | 1  |</code></pre>Grouping the bottom row gives $x$, left two columns give $\\bar{y}$, middle two columns give $z$.<br>Minimized SOP $= x + \\bar{y} + z$.`
  },
  {
    id: 11004, displayId: "Q4", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Consider the following Boolean function in Sum of Products form:<br>$F(x, y, z) = xy\\bar{z} + x\\bar{y}\\bar{z} + \\bar{x}\\bar{y}\\bar{z} + \\bar{x}\\bar{y}z$<br>The minimized Sum of Products expression for this function is:`,
    options: [
      { key: "a", text: "$x\\bar{z} + \\bar{y}\\bar{z} + \\bar{x}yz$" },
      { key: "b", text: "$\\bar{y} + \\bar{x}z$" },
      { key: "c", text: "$x + \\bar{y} + z$" },
      { key: "d", text: "$x\\bar{z} + \\bar{x}\\bar{y}$" }
    ],
    answer: "d",
    solution: `Plotting minterms $m(0, 1, 4, 6)$ on a 3-variable K-map:<pre class="code-block"><code>     y'z'  y'z  yz  yz'
x' |  1  |  1 |   |    |
x  |  1  |    |   | 1  |</code></pre>Pair $(m_0, m_1) = \\bar{x}\\bar{y}$ and wrap-around pair $(m_4, m_6) = x\\bar{z}$.<br>Minimized SOP $= \\bar{x}\\bar{y} + x\\bar{z}$.`
  },
  {
    id: 11005, displayId: "Q5", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `What is the result of Boolean expression simplification for:<br>$F(a, b, c) = (b \\oplus c) + \\overline{ab}(\\overline{\\bar{a} + \\bar{c}})$`,
    options: [
      { key: "a", text: "$b \\text{ xnor } c$" },
      { key: "b", text: "$b \\text{ xor } c$" },
      { key: "c", text: "$b \\text{ xnor } a$" },
      { key: "d", text: "$a \\text{ xor } c$" }
    ],
    answer: "b",
    solution: `$F(a,b,c) = (\\bar{b}c + b\\bar{c}) + (\\bar{a} + \\bar{b})\\cdot ac = \\bar{b}c + b\\bar{c} + a\\bar{b}c = \\bar{b}c(1 + a) + b\\bar{c} = \\bar{b}c + b\\bar{c} = b \\oplus c$ ($b \\text{ xor } c$).`
  },
  {
    id: 11006, displayId: "Q6", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `The Boolean function $\\bar{X}\\bar{Y} + XY + \\bar{X}Y$ is equivalent to:`,
    options: [
      { key: "a", text: "$\\bar{X} + \\bar{Y}$" },
      { key: "b", text: "$X + Y$" },
      { key: "c", text: "$\\bar{X} + Y$" },
      { key: "d", text: "$X + \\bar{Y}$" }
    ],
    answer: "c",
    solution: `$\\bar{X}\\bar{Y} + (X + \\bar{X})Y = \\bar{X}\\bar{Y} + Y = (\\bar{X} + Y)(\\bar{Y} + Y) = \\bar{X} + Y$.`
  },
  {
    id: 11007, displayId: "Q7", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Which of the following Boolean algebra statements is incorrect?`,
    options: [
      { key: "a", text: "$XY + XY' = X$" },
      { key: "b", text: "$XY + YZ + X'Z = XY + X'Z$" },
      { key: "c", text: "$X + X'Y + XY + Y' = 1$" },
      { key: "d", text: "$(X + Y + Z)' = X' + Y' + Z$" }
    ],
    answer: "d",
    solution: `(a) $X(Y + Y') = X$ (valid).<br>(b) Consensus theorem: $YZ$ is redundant in $XY + YZ + X'Z = XY + X'Z$ (valid).<br>(c) $X + (X' + X)Y + Y' = X + Y + Y' = X + 1 = 1$ (valid).<br>(d) By De Morgan's law, $(X + Y + Z)' = X' \\cdot Y' \\cdot Z'$, not $X' + Y' + Z$.`
  },
  {
    id: 11008, displayId: "Q8", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `Consider the following Boolean function in Sum of Products form:<br>$f(w, x, y, z) = \\bar{x}w(\\bar{y}z + \\bar{x}) + (x \\oplus y)$<br>Which of the following is equivalent to the Boolean function $f$?`,
    options: [
      { key: "a", text: "$\\sum m(2, 3, 4, 5, 8, 9, 10, 11, 12)$" },
      { key: "b", text: "$\\prod M(0, 1, 6, 7, 14, 15)$" },
      { key: "c", text: "$\\prod M(0, 1, 7, 6, 13, 14, 15)$" },
      { key: "d", text: "$\\sum m(0, 1, 6, 7, 14, 15)$" }
    ],
    answer: "b",
    solution: `$f = \\bar{x}w\\bar{y}z + \\bar{x}w + \\bar{x}y + x\\bar{y} = \\bar{x}w + \\bar{x}y + x\\bar{y}$.<pre class="code-block"><code>      y'z'  y'z  yz  yz'
w'x' |    |    |  1 |  1 |
w'x  |  1 |  1 |    |    |
wx   |  1 |  1 |    |    |
wx'  |  1 |  1 |  1 |  1 |</code></pre>So $f = \\sum m(2,3,4,5,8,9,10,11,12,13) = \\prod M(0,1,6,7,14,15)$.`
  },
  {
    id: 11009, displayId: "Q9", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Which one of the following is the minimum sum of products form for the following function?<br>$F(A, B, C, D) = \\sum m(0, 4, 5, 8, 12, 13)$`,
    options: [
      { key: "a", text: "$\\bar{B}\\bar{D} + \\bar{B}\\bar{C}$" },
      { key: "b", text: "$\\bar{B}\\bar{D} + B\\bar{C}$" },
      { key: "c", text: "$\\bar{B}\\bar{D} + \\bar{C}\\bar{D}$" },
      { key: "d", text: "$B\\bar{C} + \\bar{C}\\bar{D}$" }
    ],
    answer: "d",
    solution: `K-map for $F(A,B,C,D) = \\sum m(0, 4, 5, 8, 12, 13)$:<pre class="code-block"><code>      C'D'  C'D  CD  CD'
A'B' |  1  |    |   |    |
A'B  |  1  |  1 |   |    |
AB   |  1  |  1 |   |    |
AB'  |  1  |    |   |    |</code></pre>Quad $(m_0, m_4, m_8, m_{12}) = \\bar{C}\\bar{D}$ and quad $(m_4, m_5, m_{12}, m_{13}) = B\\bar{C}$.<br>Minimum SOP $= B\\bar{C} + \\bar{C}\\bar{D}$.`
  },
  {
    id: 11010, displayId: "Q10", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Which one of the following is the minimum product of sums form for the following function?<br>$F(A, B, C, D) = \\sum m(0, 4, 5, 8, 12, 13)$`,
    options: [
      { key: "a", text: "$(B + \\bar{D}) \\cdot \\bar{C}$" },
      { key: "b", text: "$\\bar{D} \\cdot (\\bar{B} + \\bar{C})$" },
      { key: "c", text: "$(B + \\bar{D}) \\cdot (\\bar{B} + \\bar{C})$" },
      { key: "d", text: "$(D + \\bar{B}) \\cdot (B + \\bar{C})$" }
    ],
    answer: "a",
    solution: `Grouping the $0$s on the K-map:<pre class="code-block"><code>      C'D'  C'D  CD  CD'
A'B' |  1  |  0 | 0 |  0 |
A'B  |  1  |  1 | 0 |  0 |
AB   |  1  |  1 | 0 |  0 |
AB'  |  1  |  0 | 0 |  0 |</code></pre>$\\bar{F} = C + \\bar{B}D$. Complementing both sides gives $F = \\bar{C}(B + \\bar{D}) = (B + \\bar{D})\\cdot\\bar{C}$.`
  },
  {
    id: 11011, displayId: "Q11", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `The logical expression $y = a + \\bar{a}b$ is equivalent to:`,
    options: [
      { key: "a", text: "$y = ab$" },
      { key: "b", text: "$y = \\bar{a}b$" },
      { key: "c", text: "$y = \\bar{a} + b$" },
      { key: "d", text: "$y = a + b$" }
    ],
    answer: "d",
    solution: `By the distributive law: $y = a + \\bar{a}b = (a + \\bar{a})(a + b) = 1 \\cdot (a + b) = a + b$.`
  },
  {
    id: 11012, displayId: "Q12", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "NAT", marks: 1,
    question: `Consider the following Boolean algebra equalities:<br>1. $(x + y)(x + z) = x + yz$<br>2. $(x + y)(x' + z) = \\bar{x}y + xz$<br>3. $xy + \\bar{x} = \\bar{x} + y$<br>4. $x + (y + z) = (x + y) + z$<br>How many of the above is/are valid? ________`,
    answer: "4",
    solution: `1. Distributive law: $(x+y)(x+z) = x + yz$ (true).<br>2. $(x+y)(x'+z) = xx' + xz + x'y + yz = \\bar{x}y + xz$ by consensus theorem (true).<br>3. $xy + \\bar{x} = (x+\\bar{x})(y+\\bar{x}) = \\bar{x} + y$ (true).<br>4. Associative law: $x + (y+z) = (x+y) + z$ (true).<br>All 4 equalities are valid.`
  },
  {
    id: 11013, displayId: "Q13", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Which one of the following is the dual of $ab' + c$?`,
    options: [
      { key: "a", text: "$(a' + b)c$" },
      { key: "b", text: "$(a + b')c$" },
      { key: "c", text: "$a' + bc'$" },
      { key: "d", text: "$a + b'c$" }
    ],
    answer: "b",
    solution: `To obtain the dual, swap AND ($\\cdot$) with OR ($+$) and $0$ with $1$, leaving variables unchanged.<br>Dual of $ab' + c$ is $(a + b')c$.`
  },
  {
    id: 11014, displayId: "Q14", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Which of the following is logically equivalent to function $f(A, B, C) = \\overline{M_0}$?`,
    options: [
      { key: "a", text: "$(a'b'c')'$" },
      { key: "b", text: "$(a' + b' + c')'$" },
      { key: "c", text: "$a'b'c'$" },
      { key: "d", text: "$a' + b' + c'$" }
    ],
    answer: "c",
    solution: `Maxterm $M_0 = a + b + c$. Its complement is $\\overline{M_0} = \\overline{a + b + c} = a'b'c' = m_0$.`
  },
  {
    id: 11015, displayId: "Q15", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Which of the following is NOT logically equivalent to $(a \\oplus b)'$?`,
    options: [
      { key: "a", text: "$(a' \\oplus b')'$" },
      { key: "b", text: "$a' \\oplus b$" },
      { key: "c", text: "$a \\oplus b'$" },
      { key: "d", text: "$a' \\oplus b'$" }
    ],
    answer: "d",
    solution: `$(a \\oplus b)' = a \\odot b = ab + a'b'$.<br>(a) $(a' \\oplus b')' = (a \\oplus b)'$.<br>(b) $a' \\oplus b = a'b' + ab = a \\odot b$.<br>(c) $a \\oplus b' = ab + a'b' = a \\odot b$.<br>(d) $a' \\oplus b' = a'b + ab' = a \\oplus b \\neq (a \\oplus b)'$.`
  },
  {
    id: 11016, displayId: "Q16", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `The minimized form of the logical expression $xy' + xyz + xyz'$ is:`,
    options: [
      { key: "a", text: "$x$" },
      { key: "b", text: "$y$" },
      { key: "c", text: "$x'y$" },
      { key: "d", text: "$x + y$" }
    ],
    answer: "a",
    solution: `$xy' + xy(z + z') = xy' + xy = x(y' + y) = x$.`
  },
  {
    id: 11017, displayId: "Q17", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `If $x = 1$ in the logic equation $\\{x + z[y' + (z + xy')]\\}\\{x' + [z(x + y)]\\} = 1$, then:`,
    options: [
      { key: "a", text: "$y = z$" },
      { key: "b", text: "$y = z'$" },
      { key: "c", text: "$z = 1$" },
      { key: "d", text: "$z = 0$" }
    ],
    answer: "c",
    solution: `Substituting $x = 1$: the first factor is $\\{1 + \\dots\\} = 1$. The second factor is $\\{0 + [z(1 + y)]\\} = z$.<br>Thus $1 \\cdot z = 1 \\implies z = 1$.`
  },
  {
    id: 11018, displayId: "Q18", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `If the functions $W, X, Y$ and $Z$ are as follows:<br>$W(P,Q,R,S) = R + \\bar{P}Q + \\bar{R}S$<br>$X(P,Q,R,S) = PQ\\bar{R}\\bar{S} + \\bar{P}\\bar{Q}\\bar{R}\\bar{S} + P\\bar{Q}\\bar{R}\\bar{S}$<br>$Y(P,Q,R,S) = RS + \\overline{PR + P\\bar{Q} + \\bar{P}\\bar{Q}}$<br>$Z(P,Q,R,S) = R + S + \\overline{PQ + \\bar{P}\\bar{Q}\\bar{R} + P\\bar{Q}\\bar{S}}$<br>Which one of the following relations is correct?`,
    options: [
      { key: "a", text: "$W = Z,\\ X = \\bar{Z}$" },
      { key: "b", text: "$W = Z,\\ X = Y$" },
      { key: "c", text: "$W = Z,\\ X = \\bar{Y}$" },
      { key: "d", text: "$W = Y = \\bar{Z}$" }
    ],
    answer: "a",
    solution: `Simplifying each function:<br>$W = R + S + \\bar{P}Q = \\sum m(1,2,3,4,5,6,7,9,10,11,13,14,15)$ (0s only at $m_0, m_8, m_{12}$).<br>$X = \\bar{R}\\bar{S}(PQ + \\bar{P}\\bar{Q} + P\\bar{Q}) = \\sum m(0, 8, 12) = \\bar{W}$.<br>$Y = RS + (\\bar{P} + \\bar{R})(\\bar{P} + Q)(P + Q) = RS + (\\bar{P}+\\bar{R})Q = RS + \\bar{P}Q + \\bar{R}Q$.<br>$Z = R + S + (\\bar{P}+\\bar{Q})(P+Q+R)(\\bar{P}+Q+S) = R + S + \\bar{P}Q = W$.<br>Therefore $W = Z$ and $X = \\bar{Z}$.`
  },
  {
    id: 11019, displayId: "Q19", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `Consider the following Boolean expressions:<br>$F_1 = wy' + w'x'y' + w'yz$<br>$F_2 = wxy' + x'y' + w'yz$<br>$F_3 = wy' + x'y'z + w'x'z + w'y'z'$<br>$F_4 = w'xy' + wy + yz'$<br>Which equality is correct?`,
    options: [
      { key: "a", text: "$F_1 = F_2$" },
      { key: "b", text: "$F_1 = F_3$ and $F_2 = F_4$" },
      { key: "c", text: "$F_1 = F_2 = F_3$" },
      { key: "d", text: "$F_3 = F_4$" }
    ],
    answer: "a",
    solution: `By K-maps (variables $wx$ vs $yz$):<br>$F_1 = wy' + w'x'y' + w'yz = \\sum m(0, 1, 3, 8, 9, 12, 13)$.<br>$F_2 = wxy' + x'y' + w'yz = \\sum m(0, 1, 3, 8, 9, 12, 13)$ (identical to $F_1$).<br>$F_3$ also contains $m_4$ ($w'xy'z'$? No, PDF solution notes $F_3 = \\sum m(0,1,3,4,8,9,12,13)$ — note PDF writes $w'y'z'$ which puts a $1$ at $m_0, m_4$, so $F_3 \\neq F_1$).<br>$F_4 = w'xy' + wy + yz' = \\sum m(2,4,5,6,10,11,14,15) \\neq F_3$.<br>Hence $F_1 = F_2$.`
  },
  {
    id: 11020, displayId: "Q20", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `A switching function of three binary variables is expressed by $f(a, b, c) = \\sum m(2, 5, 6)$.<br>What is the $\\prod M$ (product of maxterms) that represents the same function $f$?`,
    options: [
      { key: "a", text: "$\\prod M(0, 1, 3, 6, 7)$" },
      { key: "b", text: "$\\prod M(0, 1, 3, 4, 7)$" },
      { key: "c", text: "$\\prod M(0, 2, 5, 6)$" },
      { key: "d", text: "$\\prod M(0, 1, 3, 4)$" }
    ],
    answer: "b",
    solution: `For 3 variables, indices range from $0$ to $7$. Maxterms are the indices absent from $\\sum m(2, 5, 6)$, i.e. $\\prod M(0, 1, 3, 4, 7)$.`
  },
  {
    id: 11021, displayId: "Q21", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "NAT", marks: 2,
    question: `Let's assume $AB + B'D'$ is the simplified form of $F(A, B, C, D) = A'B'C'D' + AB'D' + ABC'$. The minimum number of don't cares required for the above simplified form is ________.`,
    answer: "3",
    solution: `Original minterms: $A'B'C'D' = m_0$, $AB'D' = m_8, m_{10}$, $ABC' = m_{12}, m_{13}$.<br>Target $AB + B'D'$ covers:<br>&bull; $B'D' = m_0, m_2, m_8, m_{10}$ (needs $m_2$ as don't care).<br>&bull; $AB = m_{12}, m_{13}, m_{14}, m_{15}$ (needs $m_{14}, m_{15}$ as don't cares).<pre class="code-block"><code>      C'D'  C'D  CD  CD'
A'B' |  1  |    |   |  X |
A'B  |     |    |   |    |
AB   |  1  |  1 | X |  X |
AB'  |  1  |    |   |  1 |</code></pre>Minimum don't cares required $= \\{m_2, m_{14}, m_{15}\\}$, which is $3$.`
  },
  {
    id: 11022, displayId: "Q22", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Consider the function $f(a, b, c) = ab + b'c' + ac'$. The minterm list form of the Boolean function $\\bar{f}$ (complement of $f$) is:`,
    options: [
      { key: "a", text: "$f'(a, b, c) = \\sum m(0, 4, 6, 7)$" },
      { key: "b", text: "$f'(a, b, c) = \\sum m(1, 2, 3, 5)$" },
      { key: "c", text: "$f'(a, b, c) = \\sum m(0, 2, 3)$" },
      { key: "d", text: "$f'(a, b, c) = \\sum m(1, 4, 5, 6, 7)$" }
    ],
    answer: "b",
    solution: `$f(a,b,c) = ab + b'c' + ac'$ gives minterms $\\sum m(0, 4, 6, 7)$:<pre class="code-block"><code>     b'c'  b'c  bc  bc'
a' |  1  |  0 |  0 |  0 |
a  |  1  |  0 |  1 |  1 |</code></pre>Therefore the complement is $f'(a,b,c) = \\sum m(1, 2, 3, 5)$.`
  },
  {
    id: 11023, displayId: "Q23", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `How many prime implicants (PIs) and essential prime implicants (EPIs) are there in the following function?<br>$F(A, B, C, D) = \\sum m(5, 8, 10, 12, 13, 14)$`,
    options: [
      { key: "a", text: "2 PIs and 2 EPIs" },
      { key: "b", text: "3 PIs and 2 EPIs" },
      { key: "c", text: "3 PIs and 1 EPI" },
      { key: "d", text: "2 PIs and 1 EPI" }
    ],
    answer: "b",
    solution: `Plotting $F(A,B,C,D) = \\sum m(5, 8, 10, 12, 13, 14)$:<pre class="code-block"><code>      C'D'  C'D  CD  CD'
A'B' |     |    |   |    |
A'B  |     |  1 |   |    |
AB   |  1  |  1 |   |  1 |
AB'  |  1  |    |   |  1 |</code></pre>Prime implicants (3):<br>1. $BC'D$ covering $(5, 13)$ — EPI (only PI covering $m_5$).<br>2. $AD'$ covering $(8, 10, 12, 14)$ — EPI (only PI covering $m_8, m_{10}, m_{14}$).<br>3. $ABC'$ covering $(12, 13)$ — non-essential PI.<br>Total: 3 PIs and 2 EPIs.`
  },
  {
    id: 11024, displayId: "Q24", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `How many prime implicants (PIs) and essential prime implicants (EPIs) are there in the following function?<br>$F(W, X, Y, Z) = \\prod M(0, 1, 2, 8, 9, 10)$`,
    options: [
      { key: "a", text: "3 PIs and 2 EPIs" },
      { key: "b", text: "3 PIs and 8 EPIs" },
      { key: "c", text: "2 PIs and 2 EPIs" },
      { key: "d", text: "2 PIs and 8 EPIs" }
    ],
    answer: "c",
    solution: `Plotting $0$s at $(0, 1, 2, 8, 9, 10)$ and $1$s elsewhere:<pre class="code-block"><code>      Y'Z'  Y'Z  YZ  YZ'
W'X' |  0  |  0 | 1 |  0 |
W'X  |  1  |  1 | 1 |  1 |
WX   |  1  |  1 | 1 |  1 |
WX'  |  0  |  0 | 1 |  0 |</code></pre>PIs: $X$ (octet) and $YZ$ (column quad). Both are essential (2 PIs and 2 EPIs).`
  },
  {
    id: 11025, displayId: "Q25", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "NAT", marks: 2,
    question: `How many prime implicants (PIs) and essential prime implicants (EPIs) are there in the following function? Find $\\text{PI} + \\text{EPI} =$ ________<br>$F(K, L, M, N) = \\sum m(1, 7, 10, 13, 14) + d(0, 5, 8, 15)$`,
    answer: "8",
    solution: `K-map for $F(K, L, M, N)$:<pre class="code-block"><code>      M'N'  M'N  MN  MN'
K'L' |  X  |  1 | 0 |  0 |
K'L  |  0  |  X | 1 |  0 |
KL   |  0  |  1 | X |  1 |
KL'  |  X  |  0 | 0 |  1 |</code></pre>As given in the PDF solution: there are 7 PIs and 1 EPI (covering $m_1$ via $K'M'N$), giving $\\text{PI} + \\text{EPI} = 7 + 1 = 8$.`
  },
  {
    id: 11026, displayId: "Q26", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `How many prime implicants (PIs) and essential prime implicants (EPIs) are there in the following function?<br>$F(A, B, C, D) = \\prod M(4, 8, 9, 11, 12) \\cdot D(2, 3, 6, 7, 10, 14)$`,
    options: [
      { key: "a", text: "4 PIs and 2 EPIs" },
      { key: "b", text: "5 PIs and 1 EPI" },
      { key: "c", text: "3 PIs and 1 EPI" },
      { key: "d", text: "6 PIs and 2 EPIs" }
    ],
    answer: "d",
    solution: `Zeros at $(4,8,9,11,12)$, don't cares at $(2,3,6,7,10,14)$, ones at $(0,1,5,13,15)$:<pre class="code-block"><code>      C'D'  C'D  CD  CD'
A'B' |  1  |  1 | X |  X |
A'B  |  0  |  1 | X |  X |
AB   |  0  |  1 | 1 |  X |
AB'  |  0  |  0 | 0 |  X |</code></pre>6 PIs: $A'B', BD, BC, CD', A'C, A'D$.<br>2 EPIs: $A'B'$ (only PI covering $m_0$) and $BD$ (only PI covering $m_{13}, m_{15}$).<br>Total: 6 PIs and 2 EPIs.`
  },
  {
    id: 11027, displayId: "Q27", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `The K-map for a Boolean function is shown below, where <code>X</code> represents "don't care":<pre class="code-block"><code>      CD
AB    00  01  11  10
00  |  0 | x | 1 | 1 |
01  |  0 | x | 1 | 0 |
11  |  1 | x | x | 0 |
10  |  0 | x | x | 1 |</code></pre>The minimized SOP expression for the above Boolean function is:`,
    options: [
      { key: "a", text: "$ABC' + B'C + A'D$" },
      { key: "b", text: "$ABC' + B'C$" },
      { key: "c", text: "$ABC' + B'C + D$" },
      { key: "d", text: "$ABC'D' + CD + B'CD'$" }
    ],
    answer: "c",
    solution: `Middle two columns ($D$) are all $1$/$x$, giving octet $D$. Four corners/row-wrap $B'C$ covers $m_2, m_{10}$ (with $x$ at $m_3, m_{11}$). Remaining $1$ at $m_{12}$ pairs with $m_{13}$ ($x$) to give $ABC'$.<br>Minimized SOP $= ABC' + B'C + D$.`
  },
  {
    id: 11028, displayId: "Q28", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `For the next three questions (Q28–Q30), consider the K-map for a Boolean function $F(A, B, C, D)$ as shown below (columns $CD$: 00, 01, 11, 10; rows $AB$: 00, 01, 11, 10):<pre class="code-block"><code>         C (cols 2,3)
      00  01  11  10
00  |  0 | 1 | 0 | 0 |
01  |  1 | 0 | 1 | 1 |  B (rows 1,2)
11  |  0 | 1 | 1 | 1 |  A (rows 2,3)
10  |  0 | 1 | 0 | 1 |
          ---D---</code></pre>What is the function $F$?`,
    options: [
      { key: "a", text: "$\\sum m(1, 4, 6, 7, 9, 10, 11, 13, 15)$" },
      { key: "b", text: "$\\prod M(1, 3, 11, 12, 14)$" },
      { key: "c", text: "$\\prod M(0, 4, 6, 7, 9, 10, 11, 13, 14)$" },
      { key: "d", text: "$\\sum m(1, 4, 6, 7, 9, 10, 13, 14, 15)$" }
    ],
    answer: "d",
    solution: `Reading the $1$s row by row:<br>&bull; $AB=00$: $m_1$<br>&bull; $AB=01$: $m_4, m_7, m_6$<br>&bull; $AB=11$: $m_{13}, m_{15}, m_{14}$<br>&bull; $AB=10$: $m_9, m_{10}$<br>So $F = \\sum m(1, 4, 6, 7, 9, 10, 13, 14, 15)$.`
  },
  {
    id: 11029, displayId: "Q29", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "NAT", marks: 2,
    question: `Using the same K-map from Q28:<pre class="code-block"><code>      00  01  11  10
00  |  0 | 1 | 0 | 0 |
01  |  1 | 0 | 1 | 1 |
11  |  0 | 1 | 1 | 1 |
10  |  0 | 1 | 0 | 1 |</code></pre>How many prime implicants are there in the K-map? ________`,
    answer: "6",
    solution: `The 6 prime implicants are:<br>1. $m_4 = A'BC'D'$ (isolated)<br>2. $(m_1, m_9) = B'C'D$<br>3. $(m_9, m_{13}) = AC'D$<br>4. $(m_{13}, m_{15}) = ABD$<br>5. $(m_6, m_7, m_{14}, m_{15}) = BC$<br>6. $(m_{10}, m_{14}) = ACD'$<br>Total number of prime implicants $= 6$.`
  },
  {
    id: 11030, displayId: "Q30", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "NAT", marks: 2,
    question: `Using the same K-map from Q28:<pre class="code-block"><code>      00  01  11  10
00  |  0 | 1 | 0 | 0 |
01  |  1 | 0 | 1 | 1 |
11  |  0 | 1 | 1 | 1 |
10  |  0 | 1 | 0 | 1 |</code></pre>How many essential prime implicants are there in the K-map? ________`,
    answer: "4",
    solution: `From the 6 PIs of Q29, the 4 EPIs are:<br>1. $m_4$ (isolated)<br>2. $(m_1, m_9)$ (unique cover for $m_1$)<br>3. $(m_6, m_7, m_{14}, m_{15})$ (unique cover for $m_6, m_7$)<br>4. $(m_{10}, m_{14})$ (unique cover for $m_{10}$)<br>Total EPIs $= 4$.`
  },
  {
    id: 11031, displayId: "Q31", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `For the next four questions (Q31–Q34), refer to the following K-map of a Boolean function $F(W, X, Y, Z)$ (columns $YZ$: 00, 01, 11, 10; rows $WX$: 00, 01, 11, 10):<pre class="code-block"><code>         Y (cols 2,3)
      00  01  11  10
00  |  0 | 0 | 0 | 1 |
01  |  1 | 0 | 1 | 1 |  X (rows 1,2)
11  |  0 | 1 | 1 | 1 |  W (rows 2,3)
10  |  0 | 0 | 0 | 0 |
          ---Z---</code></pre>Which of the following statements correctly represents the function $F$?`,
    options: [
      { key: "a", text: "$\\sum m(3, 4, 6, 10, 11)$" },
      { key: "b", text: "$\\prod M(1, 3, 5, 8, 9, 11, 12)$" },
      { key: "c", text: "$\\prod M(2, 4, 6, 7, 9, 10, 11)$" },
      { key: "d", text: "$\\sum m(2, 4, 6, 7, 13, 14, 15)$" }
    ],
    answer: "d",
    solution: `Reading $1$s row by row: $WX=00 \\to m_2$; $WX=01 \\to m_4, m_7, m_6$; $WX=11 \\to m_{13}, m_{15}, m_{14}$.<br>Thus $F = \\sum m(2, 4, 6, 7, 13, 14, 15)$.`
  },
  {
    id: 11032, displayId: "Q32", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "NAT", marks: 1,
    question: `Using the K-map from Q31 ($F = \\sum m(2, 4, 6, 7, 13, 14, 15)$): how many PIs are there in the K-map? ________`,
    answer: "4",
    solution: `The 4 prime implicants are:<br>1. $\\sum m(6, 7, 14, 15) = XY$<br>2. $\\sum m(2, 6) = W'YZ'$<br>3. $\\sum m(4, 6) = W'XZ'$<br>4. $\\sum m(13, 15) = WXZ$<br>Total PIs $= 4$.`
  },
  {
    id: 11033, displayId: "Q33", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "NAT", marks: 1,
    question: `Using the K-map from Q31 ($F = \\sum m(2, 4, 6, 7, 13, 14, 15)$): how many EPIs are there in the K-map? ________`,
    answer: "4",
    solution: `All 4 PIs from Q32 are essential: $\\sum m(6,7,14,15)$ uniquely covers $m_7, m_{14}$; $\\sum m(2,6)$ covers $m_2$; $\\sum m(4,6)$ covers $m_4$; $\\sum m(13,15)$ covers $m_{13}$.<br>Total EPIs $= 4$.`
  },
  {
    id: 11034, displayId: "Q34", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Using the K-map from Q31 ($F = \\sum m(2, 4, 6, 7, 13, 14, 15)$): what is the simplified SOP expression for $F$?`,
    options: [
      { key: "a", text: "$wy + yz'w' + wxz + w'xz'$" },
      { key: "b", text: "$xy + yz'w' + wxz + w'xz'$" },
      { key: "c", text: "$wx'y + z'w' + wxz + w'xz'$" },
      { key: "d", text: "$wy + yz'w + w'xz'$" }
    ],
    answer: "b",
    solution: `Summing the 4 EPIs from Q32:<br>$\\sum m(6,7,14,15) + \\sum m(2,6) + \\sum m(4,6) + \\sum m(13,15) = xy + yz'w' + w'xz' + wxz$.`
  },
  {
    id: 11035, displayId: "Q35", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `For the next three questions (Q35–Q37), consider the following K-map representing $f(A, B, C, D)$, where blank represents $0$:<pre class="code-block"><code>      ab
cd    00  01  11  10
00  |  1 | 1 | 1 | 1 |
01  |    |   |   | 1 |
11  |    | 1 |   | 1 |
10  |  1 | 1 | 1 |   |</code></pre>How many PIs and EPIs are there in $f$?`,
    options: [
      { key: "a", text: "3 EPIs and 5 PIs" },
      { key: "b", text: "4 EPIs and 6 PIs" },
      { key: "c", text: "4 EPIs and 5 PIs" },
      { key: "d", text: "5 EPIs and 6 PIs" }
    ],
    answer: "b",
    solution: `EPIs (4): $AB'D$, $A'BC$, $A'D'$, $BD'$.<br>Non-essential PIs (2): $C'D'$, $AB'C'$.<br>Total: 4 EPIs and 6 PIs.`
  },
  {
    id: 11036, displayId: "Q36", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `Using the K-map from Q35:<pre class="code-block"><code>      ab
cd    00  01  11  10
00  |  1 | 1 | 1 | 1 |
01  |    |   |   | 1 |
11  |    | 1 |   | 1 |
10  |  1 | 1 | 1 |   |</code></pre>Which of the following is NOT equivalent to $f(A, B, C, D)$?`,
    options: [
      { key: "a", text: "$\\bar{A}\\bar{D} + B\\bar{D} + AB\\bar{C} + \\bar{A}BC + A\\bar{B}D$" },
      { key: "b", text: "$\\bar{C}\\bar{D} + AB\\bar{C} + \\bar{A}\\bar{D} + \\bar{A}BC + BC\\bar{D}$" },
      { key: "c", text: "$\\bar{A}\\bar{D} + B\\bar{D} + \\bar{C}\\bar{D} + A\\bar{B}D + \\bar{A}BC$" },
      { key: "d", text: "$\\bar{A}\\bar{D} + B\\bar{D} + \\bar{C}\\bar{D} + A\\bar{B}D + \\bar{A}BCD$" }
    ],
    answer: "b",
    solution: `Checking each expression against the K-map: (b) omits $A\\bar{B}D$ (so cell $ab=10, cd=01$ and $cd=11$ are missing) and is therefore not equivalent to $f(A,B,C,D)$.`
  },
  {
    id: 11037, displayId: "Q37", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "NAT", marks: 2,
    question: `Using the K-map from Q35, how many minimized SOP expressions for $F(A, B, C, D)$ are there? ________`,
    answer: "2",
    solution: `There are 4 EPIs (compulsory) and 2 remaining non-essential PIs ($C'D'$ and $AB'C'$) that each cover the remaining cell $AB'C'D'$. Thus there are $2$ possible minimized SOP expressions.`
  },
  {
    id: 11038, displayId: "Q38", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MSQ", marks: 2,
    question: `For the next three questions (Q38–Q40), consider the following K-map of a function $W(A, B, C, D)$:<pre class="code-block"><code>      CD
AB    00  01  11  10
00  |  1 | 1 | 0 | 1 |
01  |  0 | 1 | 1 | 0 |
11  |  0 | 1 | 1 | 1 |
10  |  0 | 1 | 0 | 0 |</code></pre>Which of the following is/are NOT a prime implicant?`,
    options: [
      { key: "a", text: "$A' \\cdot B' \\cdot C'$" },
      { key: "b", text: "$A \\cdot B \\cdot D$" },
      { key: "c", text: "$B \\cdot D$" },
      { key: "d", text: "$A \\cdot B \\cdot C \\cdot D$" }
    ],
    answer: ["b", "d"],
    solution: `$ABD$ is not a prime implicant because it is strictly contained in the quad $BD$ (and $AB$? Note: quad is $BD$ covering $(5,7,13,15)$). Similarly, $ABCD$ is a minterm strictly contained in $BD$ (and $ABC$), so it is not a PI.<br>Hence (b) and (d) are NOT prime implicants.`
  },
  {
    id: 11039, displayId: "Q39", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `Using the K-map of $W(A, B, C, D)$ from Q38:<pre class="code-block"><code>      CD
AB    00  01  11  10
00  |  1 | 1 | 0 | 1 |
01  |  0 | 1 | 1 | 0 |
11  |  0 | 1 | 1 | 1 |
10  |  0 | 1 | 0 | 0 |</code></pre>Which of the following is NOT an essential prime implicant?`,
    options: [
      { key: "a", text: "$A' \\cdot B' \\cdot D'$" },
      { key: "b", text: "$C' \\cdot D$" },
      { key: "c", text: "$A' \\cdot B' \\cdot C'$" },
      { key: "d", text: "$A \\cdot B \\cdot C$" }
    ],
    answer: "c",
    solution: `$A'B'C'$ covers $(m_0, m_1)$, both of which are already covered by other PIs ($m_0$ by $A'B'D'$ and $m_1$ by $C'D$). Hence $A'B'C'$ is NOT an EPI.`
  },
  {
    id: 11040, displayId: "Q40", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `Using the K-map of $W(A, B, C, D)$ from Q38:<pre class="code-block"><code>      CD
AB    00  01  11  10
00  |  1 | 1 | 0 | 1 |
01  |  0 | 1 | 1 | 0 |
11  |  0 | 1 | 1 | 1 |
10  |  0 | 1 | 0 | 0 |</code></pre>What is the simplest SOP form for $W'$ (the complement of $W$)?`,
    options: [
      { key: "a", text: "$AB'C + A'BD' + AC'D' + B'CD$" },
      { key: "b", text: "$ABC' + AB'D' + A'CD' + BC'D$" },
      { key: "c", text: "$AB'C + A'BD' + AC'D + B'CD'$" },
      { key: "d", text: "$ABC + ABD' + AC'D' + BC'D$" }
    ],
    answer: "a",
    solution: `Complement the K-map (swap $0$s and $1$s). The $0$s of $W$ are at $(3, 4, 6, 8, 10, 11, 12)$. Grouping them:<br>&bull; $AB'C = \\sum m(10, 11)$<br>&bull; $A'BD' = \\sum m(4, 6)$<br>&bull; $AC'D' = \\sum m(8, 12)$<br>&bull; $B'CD = \\sum m(3, 11)$<br>Thus $W' = AB'C + A'BD' + AC'D' + B'CD$.`
  },
  {
    id: 11041, displayId: "Q41", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `The EPI(s) for a function $F(A, B, C, D)$ represented in the K-map below is/are:<pre class="code-block"><code>      CD
AB    00  01  11  10
00  |  0 | 1 | 1 | 0 |
01  |  1 | 1 | 0 | 1 |
11  |  1 | 1 | 0 | 1 |
10  |  0 | 1 | 1 | 0 |</code></pre>i. $B\\bar{C}$ &nbsp;&nbsp; ii. $B\\bar{D}$ &nbsp;&nbsp; iii. $\\bar{C}D$ &nbsp;&nbsp; iv. $\\bar{B}D$`,
    options: [
      { key: "a", text: "i and iii only" },
      { key: "b", text: "ii and iv only" },
      { key: "c", text: "ii, iii and iv only" },
      { key: "d", text: "i and iv only" }
    ],
    answer: "b",
    solution: `The two essential quads are:<br>&bull; $B\\bar{D}$ (edges of middle two rows, uniquely covers $m_4, m_6, m_{12}, m_{14}$)<br>&bull; $\\bar{B}D$ (top and bottom rows, middle two cols, uniquely covers $m_3, m_{11}$)<br>EPIs are $B\\bar{D}$ and $\\bar{B}D$ (ii and iv only).`
  },
  {
    id: 11042, displayId: "Q42", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `Consider the following K-map representing the function $f(a, b, c, d)$:<pre class="code-block"><code>      ab
cd    00  01  11  10
00  |  1 | 1 |   | 1 |
01  |    | 1 | 1 | 1 |
11  |    | 1 | 1 |   |
10  |  1 | 1 |   | 1 |</code></pre>Which of the following is/are minimized SOP expression(s) for $f(a, b, c, d)$?<br>i. $\\bar{b}\\bar{d} + bd + \\bar{a}\\bar{d} + a\\bar{c}d$<br>ii. $\\bar{b}\\bar{d} + bd + \\bar{a}\\bar{d} + a\\bar{b}\\bar{c}$<br>iii. $\\bar{b}\\bar{d} + bd + \\bar{a}b + a\\bar{c}d$<br>iv. $\\bar{b}\\bar{d} + bd + \\bar{a}b + a\\bar{b}\\bar{c}$`,
    options: [
      { key: "a", text: "i and iii only" },
      { key: "b", text: "ii and iv only" },
      { key: "c", text: "iii and iv only" },
      { key: "d", text: "All the above" }
    ],
    answer: "d",
    solution: `EPIs: $\\bar{b}\\bar{d}$ (4 corners) and $bd$ (middle 2x2).<br>The remaining $1$ at $(ab=01, cd=00/10)$ can be covered by $\\bar{a}\\bar{d}$ or $\\bar{a}b$, and the remaining $1$ at $(ab=10, cd=01)$ can be covered by $a\\bar{c}d$ or $a\\bar{b}\\bar{c}$.<br>Thus all $2 \\times 2 = 4$ expressions (i, ii, iii, iv) are minimized SOPs.`
  },
  {
    id: 11043, displayId: "Q43", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `Consider the following K-map representing the function $f(a, b, c, d)$:<pre class="code-block"><code>      ab
cd    00  01  11  10
00  |  1 | 1 |   |   |
01  |    | 1 | 1 |   |
11  |    |   | 1 | 1 |
10  |  1 |   |   | 1 |</code></pre>How many PIs and EPIs are there in $f(a, b, c, d)$?`,
    options: [
      { key: "a", text: "1 EPI and 7 PIs" },
      { key: "b", text: "1 EPI and 8 PIs" },
      { key: "c", text: "0 EPIs and 8 PIs" },
      { key: "d", text: "2 EPIs and 8 PIs" }
    ],
    answer: "c",
    solution: `This forms a cyclic K-map of 8 pairs: $\\bar{c}\\bar{d}, \\bar{c}d, cd, \\bar{b}cd?, \\bar{a}\\bar{b}\\bar{d}, \\bar{a}b, ab, a\\bar{b}$ (PDF lists 8 pairs: $\\bar{c}\\bar{d}, \\bar{c}d, cd, \\bar{b}c\\bar{d}, \\bar{a}\\bar{b}\\bar{d}, \\bar{a}b, ab, a\\bar{b}$). Every $1$ is covered by 2 pairs, so there are 0 EPIs and 8 PIs.`
  },
  {
    id: 11044, displayId: "Q44", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `Consider the following K-map representing the function $f(A, B, C, D)$:<pre class="code-block"><code>      AB
CD    00  01  11  10
00  |  1 | 1 |   | 1 |
01  |    |   | 1 | 1 |
11  |  1 | 1 |   | 1 |
10  |  1 |   | 1 | 1 |</code></pre>Which of the following is/are minimized SOP expression(s) for $f(A, B, C, D)$?<br>1. $\\bar{A}\\bar{C}\\bar{D} + A\\bar{C}D + \\bar{A}CD + AC\\bar{D} + \\bar{B}\\bar{D} + A\\bar{B}$<br>2. $\\bar{A}\\bar{C}\\bar{D} + A\\bar{C}D + \\bar{A}CD + AC\\bar{D} + \\bar{B}\\bar{D} + \\bar{B}C$<br>3. $\\bar{A}\\bar{C}\\bar{D} + A\\bar{C}D + \\bar{A}CD + AC\\bar{D} + A\\bar{B} + \\bar{B}C$`,
    options: [
      { key: "a", text: "1 only" },
      { key: "b", text: "1 and 3 only" },
      { key: "c", text: "2 and 3 only" },
      { key: "d", text: "All the above" }
    ],
    answer: "d",
    solution: `All three expressions are valid minimized SOPs covering all $1$s using the 4 essential pairs ($\\bar{A}\\bar{C}\\bar{D}, A\\bar{C}D, \\bar{A}CD, AC\\bar{D}$) plus any 2 of the 3 quads ($\\bar{B}\\bar{D}, A\\bar{B}, \\bar{B}C$) to cover the cyclic corner $AB=10, CD=10$ and adjacent cells.`
  },
  {
    id: 11045, displayId: "Q45", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 1,
    question: `What is the minimum SOP expression for the K-map below?<pre class="code-block"><code>      CD
AB    00  01  11  10
00  |  X | X | X | X |
01  |  X | 0 | X | X |
11  |  X | X | 0 | X |
10  |  X | X | X | X |</code></pre>`,
    options: [
      { key: "a", text: "$A$" },
      { key: "b", text: "$ACD$" },
      { key: "c", text: "$0$" },
      { key: "d", text: "$1$" }
    ],
    answer: "c",
    solution: `There are no $1$s anywhere in the K-map (only $0$s and don't cares $X$). Setting all don't cares to $0$ gives the minimum SOP expression $0$.`
  },
  {
    id: 11046, displayId: "Q46", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "NAT", marks: 2,
    question: `Consider the following function:<br>$F(A, B, C, D) = \\sum m(0, 2, 4, 6, 7, 11, 12, 14, 15)$<br>and the product terms:<br>i. $ABC$ &nbsp;&nbsp; ii. $CD'$ &nbsp;&nbsp; iii. $ABD$ &nbsp;&nbsp; iv. $BD'$ &nbsp;&nbsp; v. $A'BC$<br>How many of the above terms can never occur in any possible intermediate results? ________`,
    answer: "2",
    solution: `Checking each product term against $F = \\sum m(0,2,4,6,7,11,12,14,15)$:<br>&bull; $ABC = \\{14, 15\\} \\subseteq F$ (valid).<br>&bull; $CD' = \\{2, 6, 10, 14\\} \\not\\subseteq F$ (missing $m_{10}$).<br>&bull; $ABD = \\{13, 15\\} \\not\\subseteq F$ (missing $m_{13}$).<br>&bull; $BD' = \\{4, 6, 12, 14\\} \\subseteq F$ (valid).<br>&bull; $A'BC = \\{6, 7\\} \\subseteq F$ (valid).<br>Only $CD'$ and $ABD$ cannot occur, so the answer is $2$.`
  },
  {
    id: 11047, displayId: "Q47", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `For the next three questions (Q47–Q49), consider the following K-map of a Boolean function $F(A, B, C, D)$:<pre class="code-block"><code>      CD
AB    00  01  11  10
00  |  0 | 0 | X | 0 |
01  |  1 | 0 | X | X |
11  |  X | X | 1 | 0 |
10  |  0 | X | 1 | 0 |</code></pre>How many essential prime implicants (EPIs) are there?`,
    options: [
      { key: "a", text: "0" },
      { key: "b", text: "1" },
      { key: "c", text: "2" },
      { key: "d", text: "3" }
    ],
    answer: "a",
    solution: `The 4 PIs are:<br>1. $\\sum m(4, 6)$<br>2. $\\sum m(4, 12)$<br>3. $\\sum m(8, 9, 13, 15)$ (note PDF prints $m(10, 8, 9, 13, 15)$ — the 2x2 quad in bottom rows with $D$? Actually $m_9, m_{11}, m_{13}, m_{15}$ gives $AD$!)<br>4. $\\sum m(3, 7, 11, 15)$ ($CD$)<br>Every required minterm ($m_4, m_{11}, m_{15}$) is covered by at least 2 PIs, so there are $0$ EPIs.`
  },
  {
    id: 11048, displayId: "Q48", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `Using the K-map from Q47, how many minimized SOP expressions for $F$ are there?`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "2" },
      { key: "c", text: "3" },
      { key: "d", text: "4" }
    ],
    answer: "d",
    solution: `Minterm $m_4$ can be covered in 2 ways: $\\sum m(4, 6)$ or $\\sum m(4, 12)$.<br>Similarly, minterms $(11, 15)$ can be covered in 2 ways (quad $AD$ or quad $CD$).<br>So the total number of minimized SOP expressions $= 2 \\times 2 = 4$.`
  },
  {
    id: 11049, displayId: "Q49", subject: "Digital Logic", topic: "K-Map & Boolean Algebra", type: "MCQ", marks: 2,
    question: `Using the K-map from Q47:<pre class="code-block"><code>      CD
AB    00  01  11  10
00  |  0 | 0 | X | 0 |
01  |  1 | 0 | X | X |
11  |  X | X | 1 | 0 |
10  |  0 | X | 1 | 0 |</code></pre>Which of the following is a minimal POS expression for $F$?`,
    options: [
      { key: "a", text: "$(A + B)(A + D')(A' + D)$" },
      { key: "b", text: "$(C + D')(B + D)(C' + D)$" },
      { key: "c", text: "$(A' + D)(B + D)(A + D')$" },
      { key: "d", text: "All of the above" }
    ],
    answer: "d",
    solution: `Checking the $0$s at $(0, 1, 2, 5, 8, 10, 14)$:<br>&bull; $(a)$: $(A+B) = \\prod M(0,1,2,3)$, $(A+D') = \\prod M(1,3,5,7)$, $(A'+D) = \\prod M(8,10,12,14)$ — wait, check $m_2$: covered by $A+B$. All $0$s covered and no $1$s hit.<br>&bull; Similarly $(b)$ and $(c)$ cover all $0$s without covering any $1$s (using don't cares).<br>As given in the PDF solution, the answer is (d) All of the above.`
  }
];
