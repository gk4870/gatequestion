window.LA_PART3 = [
  {
    id: 1090,
    displayId: "Q90",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "MSQ",
    marks: 1,
    question: "Which of the following matrices is/are in echelon form (following the PDF convention requiring leading entries to be $1$)?",
    options: [
      { key: "a", text: "$\\begin{bmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix} 1 & 4 & 3 & 2 \\\\ 0 & 3 & 2 & 4 \\\\ 0 & 0 & 2 & 1 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$" },
      { key: "d", text: "$\\begin{bmatrix} 0 & 0 & 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 & 0 & 0 \\end{bmatrix}$" }
    ],
    answer: ["d"],
    solution: "(a) Not in echelon form: zero row is not at the bottom. (b) Rejected by the PDF because its leading entries in rows 2 and 3 are $3$ and $2$ instead of $1$ (note: in standard textbooks, (b) is valid row echelon form). (c) Not in echelon form: pivot in row 2 is not strictly to the right of pivot in row 1. (d) Zero matrix trivially satisfies all echelon form conditions."
  },
  {
    id: 1091,
    displayId: "Q91",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "NAT",
    marks: 1,
    question: "The rank of the matrix $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 5 & 6 & 7 \\\\ 9 & 10 & 11 \\end{bmatrix}$ is",
    answer: "2",
    solution: "Apply $R_3 \\to R_3 + R_1 = [10, 12, 14] = 2R_2$. Then $R_2 \\to 2R_2 - R_3 = [0, 0, 0]$. Two non-zero independent rows remain, so $\\operatorname{rank}(A) = 2$."
  },
  {
    id: 1092,
    displayId: "Q92",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "NAT",
    marks: 1,
    question: "The rank of the matrix $A = \\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 1 & 1 \\\\ 1 & 1 & 1 \\end{bmatrix}$ is",
    answer: "1",
    solution: "Apply $R_2 \\to R_2 - R_1$ and $R_3 \\to R_3 - R_1$ to get only $1$ non-zero row. Hence $\\operatorname{rank}(A) = 1$."
  },
  {
    id: 1093,
    displayId: "Q93",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "NAT",
    marks: 1,
    question: "The rank of the matrix $A = \\begin{bmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 0 \\\\ 1 & 1 & 2 \\end{bmatrix}$ is",
    answer: "3",
    solution: "Apply $R_3 \\to R_3 - R_1 - R_2 = [0, 0, 1]$. All $3$ rows are non-zero in echelon form (and $|A| = 1 \\neq 0$), so $\\operatorname{rank}(A) = 3$."
  },
  {
    id: 1094,
    displayId: "Q94",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "MSQ",
    marks: 1,
    question: "Which of the following statements is/are true?",
    options: [
      { key: "a", text: "The number of non-zero rows in echelon form of matrix $A$ is the rank of $A$." },
      { key: "b", text: "If there exists at least one minor of order $3$ in $A_{4\\times 4}$ which is non-zero, then the rank of $A$ is $3$." },
      { key: "c", text: "If there exists at least one minor of order $3$ in $A_{3\\times 3}$ which is non-zero, then the rank of $A$ is $3$." },
      { key: "d", text: "If the rank of $A_{4\\times 4}$ is $2$ then all minors of order $3$ in $A$ are zero." }
    ],
    answer: ["a", "c", "d"],
    solution: "(a) True by definition. (b) False: a $4\\times 4$ matrix with a non-zero $3\\times 3$ minor could still have rank $4$. (c) True: for $A_{3\\times 3}$, max rank is $3$. (d) True: if rank is $m$, all minors of order $> m$ must vanish."
  },
  {
    id: 1095,
    displayId: "Q95",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "MSQ",
    marks: 1,
    question: "Consider a matrix $A$ of order $4 \\times 5$. Which of the following statements is/are true?",
    options: [
      { key: "a", text: "The maximum rank of $A$ is $4$." },
      { key: "b", text: "The minimum rank of $A$ is $1$." },
      { key: "c", text: "The minimum rank of $A$ is $0$." },
      { key: "d", text: "The maximum rank of $A$ is $5$." }
    ],
    answer: ["a", "c"],
    solution: "For an $m \\times n$ matrix, maximum rank $= \\min(m, n) = \\min(4, 5) = 4$, and minimum rank $= 0$ (for the null matrix)."
  },
  {
    id: 1096,
    displayId: "Q96",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "MSQ",
    marks: 1,
    question: "Which of the following statements is/are true?",
    options: [
      { key: "a", text: "If a matrix is not a null matrix then its rank is always greater than one." },
      { key: "b", text: "The rank of unit matrix $I_n$ is $n$." },
      { key: "c", text: "The rank of a diagonal matrix is the number of non-zero diagonal elements." },
      { key: "d", text: "The rank of the transpose of $A$ is equal to the rank of $A$." }
    ],
    answer: ["b", "c", "d"],
    solution: "(a) False: a non-zero matrix has rank $\\ge 1$ (it can be equal to $1$). (b), (c), and (d) are all standard true properties of matrix rank."
  },
  {
    id: 1097,
    displayId: "Q97",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "MSQ",
    marks: 1,
    question: "If $r(A)$ represents the rank of $A$, then which of the following statements is/are true?",
    options: [
      { key: "a", text: "If $A$ and $B$ are square matrices of the same order $n$, then $r(AB) \\ge r(A) + r(B) - n$." },
      { key: "b", text: "If $A$ and $B$ are two matrices of the same order, then $r(AB) \\le \\min(r(A), r(B))$." },
      { key: "c", text: "If $A$ and $B$ are two matrices of the same order, then $r(A + B) \\le r(A) + r(B)$." },
      { key: "d", text: "If $A$ and $B$ are two matrices of the same order, then $r(A - B) \\ge r(A) - r(B)$." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "All four are standard rank inequalities (Sylvester's inequality, product rank bound, subadditivity, and reverse triangle inequality)."
  },
  {
    id: 1098,
    displayId: "Q98",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "MCQ",
    marks: 1,
    question: "Find the rank and nullity of the matrix $A = \\begin{bmatrix} 1 & 2 & 1 \\\\ -2 & -3 & 1 \\\\ 3 & 5 & 0 \\end{bmatrix}$.",
    options: [
      { key: "a", text: "$\\text{Rank}(A) = 2,\\; \\text{Nullity} = 0$" },
      { key: "b", text: "$\\text{Rank}(A) = 3,\\; \\text{Nullity} = 0$" },
      { key: "c", text: "$\\text{Rank}(A) = 2,\\; \\text{Nullity} = 1$" },
      { key: "d", text: "$\\text{Rank}(A) = 1,\\; \\text{Nullity} = 2$" }
    ],
    answer: "c",
    solution: "Row operations: $R_2\\to R_2+2R_1 = [0,1,3]$, $R_3\\to R_3-3R_1 = [0,-1,-3]$, then $R_3\\to R_3+R_2 = [0,0,0]$. Thus $\\text{Rank}(A) = 2$ and $\\text{Nullity} = 3 - 2 = 1$. (Note: the PDF prints Answer: B right above its own solution proving Rank = 2, Nullity = 1.)"
  },
  {
    id: 1099,
    displayId: "Q99",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "NAT",
    marks: 1,
    question: "Consider the matrix $M = \\begin{bmatrix} 1 & -2 & 3 & 4 & 5 \\\\ 2 & -3 & 4 & 5 & 6 \\\\ -1 & 0 & 1 & 2 & 3 \\end{bmatrix}$. What is the rank of $M$?",
    answer: "2",
    solution: "Apply $R_2 \\to R_2 - 2R_1 = [0,1,-2,-3,-4]$ and $R_3 \\to R_3 + R_1 = [0,-2,4,6,8]$. Then $R_3 \\to R_3 + 2R_2 = [0,0,0,0,0]$. Number of non-zero rows $= 2$, so $\\operatorname{rank}(M) = 2$."
  },
  {
    id: 1100,
    displayId: "Q100",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "NAT",
    marks: 1,
    question: "Consider the matrix $A = \\begin{bmatrix} 1 & 2 & -1 & 3 \\\\ 2 & 4 & 1 & -2 \\\\ 3 & 6 & 3 & -7 \\end{bmatrix}$. What is the rank of $A$?",
    answer: "2",
    solution: "All four $3\\times 3$ minors vanish (e.g., notice $R_3 = 2R_2 - R_1$). The $2\\times 2$ minor $\\begin{vmatrix} 2 & -1 \\\\ 4 & 1 \\end{vmatrix} = 6 \\neq 0$, so $\\operatorname{rank}(A) = 2$."
  },
  {
    id: 1101,
    displayId: "Q101",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "NAT",
    marks: 1,
    question: "Consider the matrix $A = \\begin{bmatrix} 0 & 1 & 2 & 1 \\\\ 1 & 2 & 3 & 2 \\\\ 3 & 1 & 1 & 3 \\end{bmatrix}$. What is the rank of $A$?",
    answer: "3",
    solution: "Swap $R_1 \\leftrightarrow R_2$, then $R_3 \\to R_3 - 3R_1 = [0, -5, -8, -3]$, then $R_3 \\to R_3 + 5R_2 = [0, 0, 2, 2]$. Three non-zero rows remain, so $\\operatorname{rank}(A) = 3$."
  },
  {
    id: 1102,
    displayId: "Q102",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "NAT",
    marks: 2,
    question: "How many $3 \\times 3$ matrices are there which are in reduced row echelon form and have rank $1$? [Assume entries are either $0$ or $1$.]",
    answer: "7",
    solution: "Since rank is $1$, rows 2 and 3 must be zero. In RREF, the first non-zero entry of row 1 must be $1$, and entries to its right can be $0$ or $1$: $[1, x, x]$ gives $4$ matrices, $[0, 1, x]$ gives $2$ matrices, $[0, 0, 1]$ gives $1$ matrix. Total $= 4 + 2 + 1 = 7$."
  },
  {
    id: 1103,
    displayId: "Q103",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "MCQ",
    marks: 1,
    question: "Consider a matrix $A = [a_{ij}]$ with $1 \\le i \\le n$, $1 \\le j \\le n$, $n \\ge 3$, and $a_{ij} = i + j$. The rank of $A$ is",
    options: [
      { key: "a", text: "$1$" },
      { key: "b", text: "$2$" },
      { key: "c", text: "$n - 1$" },
      { key: "d", text: "$n - 2$" }
    ],
    answer: "b",
    solution: "For every row $i$, $R_i = [i+1, i+2, \\dots, i+n] = i\\cdot[1,1,\\dots,1] + [1,2,\\dots,n]$. Every row is a linear combination of the two independent vectors $[1,1,\\dots,1]$ and $[1,2,\\dots,n]$, so $\\operatorname{rank}(A) = 2$ for all $n \\ge 3$."
  },
  {
    id: 1104,
    displayId: "Q104",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "NAT",
    marks: 1,
    question: "If the matrix $A = \\begin{bmatrix} 4 \\\\ 7 \\\\ 6 \\end{bmatrix}\\begin{bmatrix} 3 & 2 & 1 \\end{bmatrix}$, then the rank of $A$ is",
    answer: "1",
    solution: "An outer product $uv^T$ of two non-zero vectors always has rank $1$."
  },
  {
    id: 1105,
    displayId: "Q105",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "NAT",
    marks: 1,
    question: "If the matrix $A = \\begin{bmatrix} 3 & 2 & 3 \\end{bmatrix}\\begin{bmatrix} 4 \\\\ 6 \\\\ 8 \\end{bmatrix}$, then the rank of $A$ is",
    answer: "1",
    solution: "$A = [3(4) + 2(6) + 3(8)] = [48]$, a non-zero $1\\times 1$ matrix. Hence $\\operatorname{rank}(A) = 1$."
  },
  {
    id: 1106,
    displayId: "Q106",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "NAT",
    marks: 1,
    question: "If the matrix $A = \\begin{bmatrix} 3 & 2 & -3 \\end{bmatrix}\\begin{bmatrix} 4 \\\\ 6 \\\\ 8 \\end{bmatrix}$, then the rank of $A$ is",
    answer: "0",
    solution: "$A = [3(4) + 2(6) - 3(8)] = [12 + 12 - 24] = [0]$, the null matrix. Hence $\\operatorname{rank}(A) = 0$."
  },
  {
    id: 1107,
    displayId: "Q107",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "NAT",
    marks: 1,
    question: "If the matrix $A = \\begin{bmatrix} 5 \\\\ 10 \\\\ 2 \\\\ 7 \\\\ 11 \\\\ 13 \\end{bmatrix}$, then the rank of $A$ is",
    answer: "1",
    solution: "$A$ is a non-zero $6 \\times 1$ column vector. Its maximum possible rank is $\\min(6,1) = 1$, and it has non-zero entries, so $\\operatorname{rank}(A) = 1$."
  },
  {
    id: 1108,
    displayId: "Q108",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "NAT",
    marks: 1,
    question: "If the matrix $A = \\begin{bmatrix} 5 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 7 & 0 \\\\ 0 & 0 & 0 & 8 \\end{bmatrix}$, then the rank of $A$ is",
    answer: "4",
    solution: "A diagonal matrix has rank equal to its number of non-zero diagonal entries. Here all $4$ diagonal entries are non-zero, so $\\operatorname{rank}(A) = 4$."
  },
  {
    id: 1109,
    displayId: "Q109",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "MSQ",
    marks: 1,
    question: "Which of the following statements is/are true?",
    options: [
      { key: "a", text: "The rank of a triangular matrix is the order of that matrix." },
      { key: "b", text: "The rank of an upper triangular matrix is the order of that matrix." },
      { key: "c", text: "The rank of an invertible matrix is the order of that matrix." },
      { key: "d", text: "If $A$ and $B$ are two non-singular matrices of order $n$, then the rank of $AB$ is $n$." }
    ],
    answer: ["c", "d"],
    solution: "(a), (b) False: a triangular matrix can have zero diagonal entries (e.g., the null matrix), so its rank can be less than its order. (c) True: invertible $\\iff |A| \\neq 0 \\iff \\operatorname{rank}(A) = n$. (d) True: $|AB| = |A||B| \\neq 0 \\implies \\operatorname{rank}(AB) = n$."
  },
  {
    id: 1110,
    displayId: "Q110",
    subject: "Linear Algebra",
    topic: "Rank of Matrix",
    type: "NAT",
    marks: 1,
    question: "Consider a diagonal matrix $D$ of order $100$ with diagonal elements $d_i$ ($i \\in [1, 100]$) defined by $$d_i = \\begin{cases} i - 1 & \\text{if } i \\text{ is odd} \\\\ 2i - 4 & \\text{if } i \\text{ is even} \\end{cases}$$ The rank of $D$ is equal to",
    answer: "98",
    solution: "Zero diagonal entries occur when $i - 1 = 0 \\implies i = 1$ (odd) and $2i - 4 = 0 \\implies i = 2$ (even). The remaining $100 - 2 = 98$ diagonal entries are non-zero, so $\\operatorname{rank}(D) = 98$."
  },
  {
    id: 1111,
    displayId: "Q111",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "NAT",
    marks: 1,
    question: "For what value of $p$ (PDF writes 'k') will the following set of equations have no solution?\n$$2x + 3y = 5$$\n$$3x + py = 10$$",
    answer: "4.5",
    accept: ["4.5", "9/2"],
    solution: "For no solution, $\\operatorname{rank}(A) < \\operatorname{rank}([A|C])$, which requires $|A| = 2p - 9 = 0 \\implies p = 4.5$. (Check: $\\frac{2}{3} = \\frac{3}{4.5} \\neq \\frac{5}{10}$.)"
  },
  {
    id: 1112,
    displayId: "Q112",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "NAT",
    marks: 2,
    question: "For which real value of $k$ does the following system have infinitely many solutions?\n$$x + ky + k^2z = 1, \\quad kx + y + kz = -1, \\quad k^2x + ky + z = 1$$",
    answer: "-1",
    solution: "$|A| = (1 - k^2)^2 = 0 \\implies k = \\pm 1$. For $k = 1$, the first two equations are $x+y+z=1$ and $x+y+z=-1$ (inconsistent). For $k = -1$, all three equations reduce to $x - y + z = 1$ (infinitely many solutions)."
  },
  {
    id: 1113,
    displayId: "Q113",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "If the system of equations $x + ay = 0$, $az + y = 0$, and $ax + z = 0$ has infinitely many solutions, then the value of $a$ is",
    options: [
      { key: "a", text: "$-1$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$-1$" },
      { key: "d", text: "No real value" }
    ],
    answer: "a",
    solution: "$|A| = \\begin{vmatrix} 1 & a & 0 \\\\ 0 & 1 & a \\\\ a & 0 & 1 \\end{vmatrix} = 1 + a^3 = 0 \\implies a = -1$. (Note: PDF accidentally duplicates $-1$ in both options (a) and (c); PDF selects (a).)"
  },
  {
    id: 1114,
    displayId: "Q114",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MSQ",
    marks: 1,
    question: "Consider the system of equations:\n$$x + 2y + 3z = 6$$\n$$x + 3y + 4z = 8$$\n$$2x + 2y + kz = 12$$\nIf the system has a unique solution, then the value of $k$ would be",
    options: [
      { key: "a", text: "$4$" },
      { key: "b", text: "$3$" },
      { key: "c", text: "$2$" },
      { key: "d", text: "$6$" }
    ],
    answer: ["b", "c", "d"],
    solution: "For a unique solution, $|A| \\neq 0$: $1(3k-8) - 2(k-8) + 3(2-6) = k - 4 \\neq 0 \\implies k \\neq 4$. Thus (b), (c), and (d) are correct."
  },
  {
    id: 1115,
    displayId: "Q115",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "NAT",
    marks: 1,
    question: "Consider the system: $x + 3y + 2z = 10$, $2.5x + 7.5y + 5z = 25$, $1.5x + 4.5y + kz = 15$. For which value(s) of $k$ is the system consistent?",
    answer: "For any real value of k",
    accept: ["any real value", "all real values", "for any real value of k"],
    solution: "Apply $R_2 \\to R_2 - 2.5R_1 = [0,0,0\\mid 0]$ and $R_3 \\to R_3 - 1.5R_1 = [0,0,k-3\\mid 0]$. If $k=3$, $\\operatorname{rank}(A)=\\operatorname{rank}(A|B)=1$. If $k\\neq 3$, $\\operatorname{rank}(A)=\\operatorname{rank}(A|B)=2$. Thus the system is consistent for **any real value of $k$**."
  },
  {
    id: 1116,
    displayId: "Q116",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "Let $a, b, c$ be positive real numbers. The following system of equations in $x, y, z$:\n$$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} - \\frac{z^2}{c^2} = 1, \\quad \\frac{x^2}{a^2} - \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 1, \\quad -\\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 1$$\nhas",
    options: [
      { key: "a", text: "no solution" },
      { key: "b", text: "unique solution" },
      { key: "c", text: "infinitely many solutions" },
      { key: "d", text: "finitely many solutions" }
    ],
    answer: "d",
    solution: "Let $X = x^2/a^2, Y = y^2/b^2, Z = z^2/c^2$. The linear system has non-zero determinant, giving the unique positive solution $X = Y = Z = 1$. Hence $x = \\pm a, y = \\pm b, z = \\pm c$, giving $2^3 = 8$ (finitely many) solutions."
  },
  {
    id: 1117,
    displayId: "Q117",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "Consider the system: $2x + 5y + 7z = 52$, $x + y + z = 9$, $2x + y - z = 0$. The system has",
    options: [
      { key: "a", text: "Unique solution" },
      { key: "b", text: "Infinitely many solutions" },
      { key: "c", text: "Finitely many solutions" },
      { key: "d", text: "No solution" }
    ],
    answer: "a",
    solution: "Reducing $[A|B]$ to echelon form gives $\\begin{bmatrix} 1 & 1 & 1 & 9 \\\\ 0 & 3 & 5 & 34 \\\\ 0 & 0 & -4 & -20 \\end{bmatrix}$. Since $\\rho(A) = \\rho([A|B]) = 3$ (number of variables), the system has a unique solution."
  },
  {
    id: 1118,
    displayId: "Q118",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "Consider the system: $4x - 2y + 5z = 6$, $3x + 3y + 8z = 4$, $x - 5y - 3z = 5$. The system has",
    options: [
      { key: "a", text: "Unique solution" },
      { key: "b", text: "Infinitely many solutions" },
      { key: "c", text: "Finitely many solutions" },
      { key: "d", text: "No solution" }
    ],
    answer: "d",
    solution: "Row reduction yields $\\begin{bmatrix} 1 & -5 & -3 & 5 \\\\ 0 & 18 & 17 & -11 \\\\ 0 & 0 & 0 & -3 \\end{bmatrix}$. Here $\\rho(A) = 2 < \\rho([A|B]) = 3$, so the system is inconsistent and has no solution."
  },
  {
    id: 1119,
    displayId: "Q119",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "Consider the system: $x + 2y + z = 4$, $2x + y + 2z = 5$, $x - y + z = 1$. The system has",
    options: [
      { key: "a", text: "Unique solution" },
      { key: "b", text: "Infinitely many solutions" },
      { key: "c", text: "Finitely many solutions" },
      { key: "d", text: "No solution" }
    ],
    answer: "b",
    solution: "Row reduction gives $\\begin{bmatrix} 1 & 2 & 1 & 4 \\\\ 0 & -3 & 0 & -3 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$. Since $\\rho(A) = \\rho([A|B]) = 2 < 3$, the system has infinitely many solutions."
  },
  {
    id: 1120,
    displayId: "Q120",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "Consider the equation $x^2 + y^2 = 5$, where $x, y \\in \\mathbb{Z}$. The system has",
    options: [
      { key: "a", text: "Unique solution" },
      { key: "b", text: "Infinitely many solutions" },
      { key: "c", text: "Finitely many solutions" },
      { key: "d", text: "No solution" }
    ],
    answer: "c",
    solution: "The integer pairs $(x, y)$ satisfying $x^2 + y^2 = 5$ are $(\\pm 1, \\pm 2)$ and $(\\pm 2, \\pm 1)$ — $8$ solutions in total (PDF handwritten solution lists only $4$), which is finite."
  },
  {
    id: 1121,
    displayId: "Q121",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "Consider the equation $x + y + z = 5$, where $x, y, z \\in \\mathbb{Z}$. The system has",
    options: [
      { key: "a", text: "Unique solution" },
      { key: "b", text: "Infinitely many solutions" },
      { key: "c", text: "Finitely many solutions" },
      { key: "d", text: "No solution" }
    ],
    answer: "b",
    solution: "Since integers can be negative, zero, or positive, there are infinitely many triplets $(x, y, z)$ summing to $5$ (e.g., for $x=0$, $(0, -k, k+5)$ for all $k \\in \\mathbb{Z}$)."
  },
  {
    id: 1122,
    displayId: "Q122",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "Consider the equation $x + y + z = 5$, where $x, y, z \\in \\mathbb{N} = \\{1, 2, 3, \\dots\\}$. The system has",
    options: [
      { key: "a", text: "Unique solution" },
      { key: "b", text: "Infinitely many solutions" },
      { key: "c", text: "Finitely many solutions" },
      { key: "d", text: "No solution" }
    ],
    answer: "c",
    solution: "The number of positive integer solutions is $\\binom{5-1}{3-1} = \\binom{4}{2} = 6$, which is finite."
  },
  {
    id: 1123,
    displayId: "Q123",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "Consider the equation $x + y + z = 5$, where $x, y$ and $z$ are non-negative integers. The system has",
    options: [
      { key: "a", text: "Unique solution" },
      { key: "b", text: "Infinitely many solutions" },
      { key: "c", text: "Finitely many solutions" },
      { key: "d", text: "No solution" }
    ],
    answer: "c",
    solution: "The number of non-negative integer solutions is $\\binom{5+3-1}{3-1} = \\binom{7}{2} = 21$ (PDF handwritten note writes 27), which is finite."
  },
  {
    id: 1124,
    displayId: "Q124",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "Consider the system: $x + 2y + z = 5$; $2x + 4y + 2z = 10$. The system has",
    options: [
      { key: "a", text: "Unique solution" },
      { key: "b", text: "Infinitely many solutions" },
      { key: "c", text: "Finitely many solutions" },
      { key: "d", text: "No solution" }
    ],
    answer: "b",
    solution: "The second equation is twice the first, so $\\rho(A) = \\rho([A|B]) = 1 < 3$ (number of variables). Thus the system has infinitely many solutions."
  },
  {
    id: 1125,
    displayId: "Q125",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "Consider the system: $x + 2y + z = 5$; $2x + 4y + 2z = 15$. The system has",
    options: [
      { key: "a", text: "Unique solution" },
      { key: "b", text: "Infinitely many solutions" },
      { key: "c", text: "Finitely many solutions" },
      { key: "d", text: "No solution" }
    ],
    answer: "d",
    solution: "$R_2 - 2R_1 = [0, 0, 0 \\mid 5]$. Thus $\\rho(A) = 1 < \\rho([A|B]) = 2$, so the system is inconsistent and has no solution."
  },
  {
    id: 1126,
    displayId: "Q126",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MSQ",
    marks: 1,
    question: "Consider the system: $ax + by + cz = 5$; $px + qy + rz = 15$, where all variables are real numbers. Then",
    options: [
      { key: "a", text: "For some $a, b, c$, the system may have a unique solution." },
      { key: "b", text: "For some $a, b, c$, the system may have infinitely many solutions." },
      { key: "c", text: "For some $a, b, c$, the system may not have any solution." },
      { key: "d", text: "There doesn't exist any $a, b, c$ for which the system has a unique solution." }
    ],
    answer: ["b", "c", "d"],
    solution: "There are only $2$ equations in $3$ variables, so a unique solution is never possible ((a) false, (d) true). If $(p,q,r) = 3(a,b,c)$, there are infinitely many solutions ((b) true). If $(p,q,r) = (a,b,c)$, the system is inconsistent ((c) true)."
  },
  {
    id: 1127,
    displayId: "Q127",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "NAT",
    marks: 1,
    question: "$A$ is a $7 \\times 8$ real matrix and $AX = B$ is an inconsistent system of equations. The highest possible rank of $A$ is",
    answer: "6",
    solution: "If $\\operatorname{rank}(A) = 7$, then $\\operatorname{rank}([A|B])$ would also be $7$ (since it has only $7$ rows), forcing consistency. For inconsistency we need $\\operatorname{rank}(A) < \\operatorname{rank}([A|B]) \\le 7$, so the highest possible rank of $A$ is $6$."
  },
  {
    id: 1128,
    displayId: "Q128",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "Consider the system: $x + 2y + 3z = 6$; $2x + 4y - 6z = k$; $3x + 6y - 3z = k^2$. For what real values of $k$ does the system have infinitely many solutions?",
    options: [
      { key: "a", text: "$k = -2$ or $3$" },
      { key: "b", text: "$k = 2$ or $-3$" },
      { key: "c", text: "$k = 2$ or $3$" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: "Apply $R_2 \\to R_2 - 2R_1 = [0, 0, -12 \\mid k-12]$ and $R_3 \\to R_3 - 3R_1 = [0, 0, -12 \\mid k^2-18]$. For infinitely many solutions, $k^2 - 18 = k - 12 \\implies k^2 - k - 6 = 0 \\implies (k-3)(k+2) = 0 \\implies k = -2$ or $3$."
  },
  {
    id: 1129,
    displayId: "Q129",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "Consider the system: $x + 2y + 3z = 6$; $2x + 4y - 6z = k$; $3x + 6y - 3z = k^2$. For what real values of $k$ does the system have a unique solution?",
    options: [
      { key: "a", text: "$k = 3$ or $4$" },
      { key: "b", text: "$k = 0$" },
      { key: "c", text: "$k = -3$ or $4$" },
      { key: "d", text: "None" }
    ],
    answer: "d",
    solution: "Since column 2 of $A$ is twice column 1, $|A| = 0$ regardless of $k$. Thus a unique solution never exists."
  },
  {
    id: 1130,
    displayId: "Q130",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "Consider the system: $x + 2y + 3z = 6$; $2x + 4y - 6z = k$; $3x + 6y - 3z = k^2$. For what real values of $k$ is the system inconsistent?",
    options: [
      { key: "a", text: "$k \\neq -2$" },
      { key: "b", text: "$k = 0$" },
      { key: "c", text: "$k \\neq 3$" },
      { key: "d", text: "$k \\neq -2$ and $k \\neq 3$" }
    ],
    answer: "d",
    solution: "From the row reduction in Q128, inconsistency occurs when $k^2 - 18 \\neq k - 12$, i.e., $k \\neq -2$ and $k \\neq 3$."
  },
  {
    id: 1131,
    displayId: "Q131",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "For what values of $\\lambda$ and $k$ does the system $x + y + z = 6$, $x + 2y + 3z = 10$, $x + 2y + \\lambda z = k$ have a unique solution?",
    options: [
      { key: "a", text: "$\\lambda \\neq 3$ or $k \\neq 10$" },
      { key: "b", text: "$\\lambda \\neq 3$ and $k \\neq 10$" },
      { key: "c", text: "$\\lambda = 3$ and $k = 10$" },
      { key: "d", text: "$\\lambda = 3$ or $k \\neq 10$" }
    ],
    answer: "b",
    solution: "$|A| = \\lambda - 3 \\neq 0 \\implies \\lambda \\neq 3$, and $k$ can actually be **any** real value. Among the given options, the PDF selects (b)."
  },
  {
    id: 1132,
    displayId: "Q132",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "For what values of $\\lambda$ and $k$ does the system $x + y + z = 6$, $x + 2y + 3z = 10$, $x + 2y + \\lambda z = k$ have infinitely many solutions?",
    options: [
      { key: "a", text: "$\\lambda \\neq 3$ or $k \\neq 10$" },
      { key: "b", text: "$\\lambda \\neq 3$ and $k \\neq 10$" },
      { key: "c", text: "$\\lambda = 3$ and $k = 10$" },
      { key: "d", text: "$\\lambda = 3$ and $k \\neq 10$" }
    ],
    answer: "c",
    solution: "Applying $R_3 \\to R_3 - R_2$ gives $[0, 0, \\lambda - 3 \\mid k - 10]$. For infinitely many solutions, $\\lambda = 3$ and $k = 10$."
  },
  {
    id: 1133,
    displayId: "Q133",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "For what values of $\\lambda$ and $k$ does the system $x + y + z = 6$, $x + 2y + 3z = 10$, $x + 2y + \\lambda z = k$ have no solution?",
    options: [
      { key: "a", text: "$\\lambda \\neq 3$ or $k \\neq 10$" },
      { key: "b", text: "$\\lambda \\neq 3$ and $k = 10$" },
      { key: "c", text: "$\\lambda = 3$ and $k = 10$" },
      { key: "d", text: "$\\lambda = 3$ and $k \\neq 10$" }
    ],
    answer: "d",
    solution: "When $\\lambda = 3$ and $k \\neq 10$, the last row becomes $[0, 0, 0 \\mid k - 10]$ with $k - 10 \\neq 0$, giving $\\rho(A) = 2 < \\rho([A|B]) = 3$ (no solution)."
  },
  {
    id: 1134,
    displayId: "Q134",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "NAT",
    marks: 1,
    question: "The system of linear equations $(4k - 1)x + y + z = 0$, $-y + z = 0$, $(4k - 1)z = 0$ has a non-trivial solution if $k =$",
    answer: "0.25",
    accept: ["0.25", "1/4"],
    solution: "For a non-trivial solution, $|A| = 0$. The matrix is upper triangular with determinant $-(4k - 1)^2 = 0 \\implies k = \\frac{1}{4} = 0.25$."
  },
  {
    id: 1135,
    displayId: "Q135",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 2,
    question: "Consider the system: $x + y + 2z = 4$, $2x - y - 6z = -5$, $3x + 7y - 10z = 0$, $x + 2y = 3$. The number of solutions for this system is",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "infinitely many" },
      { key: "d", text: "finitely many" }
    ],
    answer: "b",
    solution: "Row reducing the $4 \\times 4$ augmented matrix yields $\\rho(A) = \\rho([A|B]) = 3$ (equal to the number of variables), so there is exactly $1$ (unique) solution."
  },
  {
    id: 1136,
    displayId: "Q136",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 2,
    question: "Consider the system: $x + y + 2z = 4$, $2x - y - 6z = -5$, $3x + 7y - 10z = 0$, $x - z = 1$. The number of solutions for this system is",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "infinitely many" },
      { key: "d", text: "finitely many" }
    ],
    answer: "a",
    solution: "Row reduction yields the last row $[0, 0, 0 \\mid -88]$, so $\\rho(A) = 3 < \\rho([A|B]) = 4$. The system is inconsistent ($0$ solutions)."
  },
  {
    id: 1137,
    displayId: "Q137",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 2,
    question: "Consider the system: $x + y + 2z = 4$, $2x - y - 6z = -5$, $2x + 2y + 4z = 8$, $3x - 4z = -1$. The number of solutions for this system is",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "infinitely many" },
      { key: "d", text: "finitely many" }
    ],
    answer: "c",
    solution: "After row reduction, two rows become all zeroes and $\\rho(A) = \\rho([A|B]) = 2 < 3$. Hence there are infinitely many solutions."
  },
  {
    id: 1138,
    displayId: "Q138",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "Consider systems each consisting of $m$ linear equations in $n$ variables:\n(i) If $m < n$, then there exists a system which has a solution.\n(ii) If $m < n$, then none of these systems has a solution.\n(iii) If $m < n$, then all such systems have a solution.",
    options: [
      { key: "a", text: "(i) only" },
      { key: "b", text: "(ii) only" },
      { key: "c", text: "(i) & (iii) only" },
      { key: "d", text: "Data insufficient" }
    ],
    answer: "a",
    solution: "When $m < n$, a system may have infinitely many solutions (e.g., homogeneous) or no solution (inconsistent). Thus only (i) is true."
  },
  {
    id: 1139,
    displayId: "Q139",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "Consider systems each consisting of $m$ linear equations in $n$ variables:\n(i) If $m > n$, then there exists a system which has a solution.\n(ii) If $m > n$, then none of these systems has a solution.\n(iii) If $m > n$, then all such systems have a solution.",
    options: [
      { key: "a", text: "(i) only" },
      { key: "b", text: "(ii) only" },
      { key: "c", text: "(i) & (iii) only" },
      { key: "d", text: "Data insufficient" }
    ],
    answer: "a",
    solution: "When $m > n$, a system may have a unique solution, infinitely many solutions, or no solution. Thus only (i) is true."
  },
  {
    id: 1140,
    displayId: "Q140",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "Consider systems each consisting of $m$ linear equations in $n$ variables:\n(i) If $m = n$, then there exists a system which has a solution.\n(ii) If $m = n$, then none of these systems has a solution.\n(iii) If $m = n$, then all such systems have a solution.",
    options: [
      { key: "a", text: "(i) only" },
      { key: "b", text: "(ii) only" },
      { key: "c", text: "(i) & (iii) only" },
      { key: "d", text: "Data insufficient" }
    ],
    answer: "a",
    solution: "When $m = n$, a system may have a unique solution, infinitely many solutions, or no solution. Thus only (i) is true."
  },
  {
    id: 1141,
    displayId: "Q141",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MSQ",
    marks: 1,
    question: "Consider the homogeneous system: $3x - 5y + 7z = 0$; $x - 2y + z = 0$; $2x + 3y - 8z = 0$. The system has",
    options: [
      { key: "a", text: "Only trivial solution." },
      { key: "b", text: "Infinitely many solutions." },
      { key: "c", text: "One trivial solution and two linearly independent non-trivial solutions." },
      { key: "d", text: "No solution." }
    ],
    answer: ["a"],
    solution: "$|A| = 3(16-3) + 5(-8-2) + 7(3+4) = 39 - 50 + 49 = 38 \\neq 0$. Thus the homogeneous system has only the trivial solution $x = y = z = 0$."
  },
  {
    id: 1142,
    displayId: "Q142",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MSQ",
    marks: 1,
    question: "Consider the homogeneous system: $3x - 5y + 7z = 0$; $x - 2y + z = 0$; $4x - 7y + 8z = 0$. The system has",
    options: [
      { key: "a", text: "Only trivial solution." },
      { key: "b", text: "Infinitely many solutions." },
      { key: "c", text: "One trivial solution and two linearly independent non-trivial solutions." },
      { key: "d", text: "No solution." }
    ],
    answer: ["b"],
    solution: "Since $R_3 = R_1 + R_2$, $|A| = 0$ and $\\operatorname{rank}(A) = 2$. Hence there are infinitely many solutions with $n - r = 3 - 2 = 1$ linearly independent non-trivial solution (NOT $2$). (Note: PDF marks both b and c.)"
  },
  {
    id: 1143,
    displayId: "Q143",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MCQ",
    marks: 1,
    question: "Let $A$ be a non-singular matrix of order $100$ and $AX = O$. Then the system has",
    options: [
      { key: "a", text: "Only trivial solution." },
      { key: "b", text: "Infinitely many solutions." },
      { key: "c", text: "One trivial solution and two linearly independent non-trivial solutions." },
      { key: "d", text: "No solution." }
    ],
    answer: "a",
    solution: "Since $|A| \\neq 0$, $A^{-1}$ exists, so $X = A^{-1}O = O$ is the unique (trivial) solution."
  },
  {
    id: 1144,
    displayId: "Q144",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "MSQ",
    marks: 1,
    question: "Consider a square matrix $A$ of order $100$ with rank $60$. If $AX = O$, then the system has",
    options: [
      { key: "a", text: "Only trivial solution." },
      { key: "b", text: "Infinitely many solutions." },
      { key: "c", text: "One trivial solution and $40$ linearly independent non-trivial solutions." },
      { key: "d", text: "No solution." }
    ],
    answer: ["b", "c"],
    solution: "Since $r = 60 < n = 100$, the system has infinitely many solutions, with nullity $n - r = 100 - 60 = 40$ linearly independent non-trivial solutions."
  },
  {
    id: 1145,
    displayId: "Q145",
    subject: "Linear Algebra",
    topic: "System of Equations",
    type: "NAT",
    marks: 1,
    question: "Consider a square matrix $A$ of order $100$. If the system $AX = O$ has $25$ linearly independent solutions, what is the rank of $A$?",
    answer: "75",
    solution: "Number of linearly independent solutions $= n - r \\implies 25 = 100 - r \\implies r = 75$."
  }
];
