window.LA_PART5 = [
  {
    id: 1188,
    displayId: "Q188",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "NAT",
    marks: 2,
    question: "It is given that $A$ is a diagonal matrix of order $4$ and all the diagonal elements of $A$ are positive integers. If $\\operatorname{tr}(A) = 10$, how many such matrices $A$ are possible?",
    answer: "84",
    solution: "We need positive integer solutions to $x + y + z + w = 10$. By stars and bars, the number of solutions is $\\binom{10-1}{4-1} = \\binom{9}{3} = \\frac{9\\times 8\\times 7}{6} = 84$."
  },
  {
    id: 1189,
    displayId: "Q189",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MSQ",
    marks: 2,
    question: "Let $X$ and $Y$ be $3 \\times 3$ non-zero skew-symmetric matrices and $Z$ be an arbitrary $3 \\times 3$ non-zero symmetric matrix. Which of the following matrices is/are skew-symmetric?",
    options: [
      { key: "a", text: "$Y^3 Z^4 - Z^4 Y^3$" },
      { key: "b", text: "$X^{44} + Y^{44}$" },
      { key: "c", text: "$X^4 Z^3 - Z^3 X^4$" },
      { key: "d", text: "$X^{23} + Y^{23}$" }
    ],
    answer: ["c", "d"],
    solution: "Here $(X^n)^T = (-1)^n X^n$, $(Y^n)^T = (-1)^n Y^n$, $(Z^n)^T = Z^n$. (a) $(Y^3 Z^4 - Z^4 Y^3)^T = Z^4(-Y^3) - (-Y^3)Z^4 = Y^3 Z^4 - Z^4 Y^3$ (symmetric). (b) Symmetric. (c) $(X^4 Z^3 - Z^3 X^4)^T = Z^3 X^4 - X^4 Z^3 = -(X^4 Z^3 - Z^3 X^4)$ (skew-symmetric). (d) $(X^{23}+Y^{23})^T = -(X^{23}+Y^{23})$ (skew-symmetric)."
  },
  {
    id: 1190,
    displayId: "Q190",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "NAT",
    marks: 2,
    question: "It is given that $A$ is a diagonal matrix of order $4$ and all the diagonal elements of $A$ are positive integers. If $|A| = 20$, how many such matrices $A$ are possible?",
    answer: "40",
    solution: "Unordered positive integer factorizations of $20$ into $4$ factors: $(1,1,1,20)$ has $\\frac{4!}{3!}=4$ permutations; $(1,1,2,10)$ has $\\frac{4!}{2!}=12$; $(1,1,4,5)$ has $12$; $(1,2,2,5)$ has $12$. Total $= 4 + 12 + 12 + 12 = 40$."
  },
  {
    id: 1191,
    displayId: "Q191",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "NAT",
    marks: 2,
    question: "If $A$ and $B$ are two square matrices such that $A^2 B = BA$, and $(AB)^{10} = A^k B^{10}$, what is the value of $k$?",
    answer: "1023",
    solution: "$(AB)^1 = A^1 B^1$; $(AB)^2 = A(BA)B = A^3 B^2$; $(AB)^3 = A^3 B^2 AB = A^3 B(A^2 B)B = A^7 B^3$. In general, $(AB)^n = A^{2^n - 1} B^n$. For $n = 10$, $k = 2^{10} - 1 = 1023$."
  },
  {
    id: 1192,
    displayId: "Q192",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 2,
    question: "Let $M$ and $N$ be two $3 \\times 3$ non-singular symmetric matrices such that $MN = NM$. Then $M^2 N^2 (M^T N)^{-1} (MN^{-1})^T$ is equal to",
    options: [
      { key: "a", text: "$M^2$" },
      { key: "b", text: "$N^2$" },
      { key: "c", text: "$-M^2$" },
      { key: "d", text: "$MN$" }
    ],
    answer: "a",
    solution: "Using $M^T = M$, $N^T = N$, and $MN = NM$: $M^2 N^2 (N^{-1} M^{-1})(N^{-1} M) = M^2 (N^2 N^{-1})(M^{-1} M) N^{-1} = M^2 N N^{-1} = M^2$."
  },
  {
    id: 1193,
    displayId: "Q193",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "NAT",
    marks: 2,
    question: "Let $A = \\begin{bmatrix} 2 & -1 & 3 \\\\ 2 & -1 & 3 \\\\ 3 & 2 & -1 \\end{bmatrix}$ satisfy $A^3 + KA^2 + \\lambda A + PI = 0$. The value of $K + P - \\lambda$ is equal to",
    answer: "16",
    solution: "The characteristic equation $|A - \\lambda I| = 0$ simplifies to $-\\lambda^3 + 16\\lambda = 0$, so $A^3 - 16A = 0$. Comparing gives $K = 0$, $\\lambda = -16$, $P = 0$. Hence $K + P - \\lambda = 0 + 0 - (-16) = 16$."
  },
  {
    id: 1194,
    displayId: "Q194",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 2,
    question: "Let $a$ be a complex (non-real) root of the equation $x^4 - 2x^2 - 3 = 0$. If $A = \\begin{bmatrix} 0 & a^2 & 0 \\\\ 0 & 0 & a^6 \\\\ a^{10} & 0 & 0 \\end{bmatrix}$, then $A^{26}$ is",
    options: [
      { key: "a", text: "$I$" },
      { key: "b", text: "$A$" },
      { key: "c", text: "$A^2$" },
      { key: "d", text: "$A^3$" }
    ],
    answer: "c",
    solution: "$x^4 - 2x^2 - 3 = (x^2 - 3)(x^2 + 1) = 0$. Since $a$ is non-real, $a^2 = -1$, so $a^6 = (-1)^3 = -1$ and $a^{10} = (-1)^5 = -1$. Then $A^3 = (-1)^3 I = -I$, so $A^6 = I$. Therefore $A^{26} = (A^6)^4 A^2 = A^2$."
  },
  {
    id: 1195,
    displayId: "Q195",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 1,
    question: "Let $M$ be a matrix of order $n \\times n$ and each element of $M$ belongs to $\\{0, 1, 2, \\dots, k\\}$. What is the probability of $M$ being a lower triangular matrix?",
    options: [
      { key: "a", text: "$k^{\\frac{n(n+1)}{2}}$" },
      { key: "b", text: "$(k+1)^{\\frac{n(n+1)}{2}}$" },
      { key: "c", text: "$(k+1)^{\\frac{n(n-1)}{2}}$" },
      { key: "d", text: "$(k+1)^{\\frac{n(1-n)}{2}}$" }
    ],
    answer: "d",
    solution: "Each of the $\\frac{n(n-1)}{2}$ entries strictly above the main diagonal must be $0$, each with probability $\\frac{1}{k+1}$. Thus $P = \\left(\\frac{1}{k+1}\\right)^{\\frac{n(n-1)}{2}} = (k+1)^{\\frac{n(1-n)}{2}}$."
  },
  {
    id: 1196,
    displayId: "Q196",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "NAT",
    marks: 1,
    question: "Let $M$ be a square matrix of order $n$ ($n \\ge 2$), in which each element is from $\\{0, 1, 2, \\dots, k\\}$. What is the probability of $M$ being a lower triangular matrix if it is known that the first row has $1$ in all of its entries?",
    answer: "0",
    solution: "For $M$ to be lower triangular, all entries in the first row except $m_{11}$ must be $0$. Since all entries in the first row are $1$, the probability is $0$."
  },
  {
    id: 1197,
    displayId: "Q197",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 2,
    question: "Let $P = \\begin{bmatrix} 1 & 0 & 0 \\\\ 4 & 1 & 0 \\\\ 16 & 4 & 1 \\end{bmatrix}$ and $I$ be the identity matrix of order $3$. If $Q = [q_{ij}]$ satisfies $P^{50} - Q = I$, then $\\frac{q_{31} + q_{32}}{q_{21}}$ equals",
    options: [
      { key: "a", text: "$52$" },
      { key: "b", text: "$103$" },
      { key: "c", text: "$201$" },
      { key: "d", text: "$205$" }
    ],
    answer: "b",
    solution: "Write $P = I + A$ where $A = \\begin{bmatrix} 0 & 0 & 0 \\\\ 4 & 0 & 0 \\\\ 16 & 4 & 0 \\end{bmatrix}$. Then $A^2 = \\begin{bmatrix} 0 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 16 & 0 & 0 \\end{bmatrix}$ and $A^3 = O$. By binomial expansion, $Q = P^{50} - I = 50A + \\binom{50}{2}A^2 = 50A + 1225A^2$. So $q_{21} = 200$, $q_{32} = 200$, $q_{31} = 50(16) + 1225(16) = 1275\\times 16 = 20400$. Thus $\\frac{20400 + 200}{200} = 103$."
  },
  {
    id: 1198,
    displayId: "Q198",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 2,
    question: "If $P$ is a $3 \\times 3$ matrix such that $P^T = 2P + I$, then there exists a non-zero column matrix $X = [x\\;y\\;z]^T$ such that",
    options: [
      { key: "a", text: "$PX = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0 \\end{bmatrix}$" },
      { key: "b", text: "$PX = X$" },
      { key: "c", text: "$PX = 2X$" },
      { key: "d", text: "$PX = -X$" }
    ],
    answer: "d",
    solution: "Taking transpose of $P^T = 2P + I$ gives $P = 2P^T + I = 2(2P + I) + I = 4P + 3I \\implies 3P = -3I \\implies P = -I$. Therefore $PX = -X$."
  },
  {
    id: 1199,
    displayId: "Q199",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "NAT",
    marks: 2,
    question: "If $P = \\begin{bmatrix} 1 & 2 & a \\\\ 0 & 1 & 4 \\\\ 0 & 0 & 1 \\end{bmatrix}$ and $P^n = \\begin{bmatrix} 1 & 18 & 2007 \\\\ 0 & 1 & 36 \\\\ 0 & 0 & 1 \\end{bmatrix}$, then what is the value of $\\frac{a + n}{100}$?",
    answer: "2",
    solution: "Write $P = I + N$ with $N = \\begin{bmatrix} 0 & 2 & a \\\\ 0 & 0 & 4 \\\\ 0 & 0 & 0 \\end{bmatrix}$, $N^2 = \\begin{bmatrix} 0 & 0 & 8 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}$, $N^3 = O$. Then $P^n = I + nN + \\frac{n(n-1)}{2}N^2 = \\begin{bmatrix} 1 & 2n & na + 4n(n-1) \\\\ 0 & 1 & 4n \\\\ 0 & 0 & 1 \\end{bmatrix}$. Equating gives $2n = 18 \\implies n = 9$, and $9a + 4(9)(8) = 2007 \\implies 9a = 1719 \\implies a = 191$. Hence $\\frac{a+n}{100} = \\frac{191+9}{100} = 2$."
  },
  {
    id: 1200,
    displayId: "Q200",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MSQ",
    marks: 2,
    question: "If $X$ and $Y$ are $n \\times n$ matrices with real entries (with $X, Y$ invertible in d), which of the following statements is/are TRUE?",
    options: [
      { key: "a", text: "If $X$ is diagonal with distinct diagonal entries and $XY = YX$, then $Y$ is also diagonal." },
      { key: "b", text: "If $X^2$ is diagonal, then $X$ is diagonal." },
      { key: "c", text: "If $X$ is diagonal and $XY = YX$ for all $Y$, then $X = \\lambda I$ for some $\\lambda \\in \\mathbb{R}$." },
      { key: "d", text: "$Y\\,\\operatorname{adj}(X^{-1}Y)\\,\\operatorname{adj}(X) = Y$ (PDF prints without $|Y|$ factor; see note)." }
    ],
    answer: ["a", "c", "d"],
    solution: "(a) True: distinct diagonal entries force all off-diagonal entries of $Y$ to vanish. (b) False: e.g. $X = \\begin{bmatrix} 1 & 2 \\\\ 3 & -1 \\end{bmatrix}$ has $X^2 = 7I$ (diagonal). (c) True: commuting with all matrices implies scalar multiple of $I$. (d) PDF marks (d) true using $\\operatorname{adj}(X^{-1}Y) = |X^{-1}Y|(X^{-1}Y)^{-1}$, though strictly the product equals $|Y|Y$ unless $|Y|=1$."
  },
  {
    id: 1201,
    displayId: "Q201",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "NAT",
    marks: 2,
    question: "If $A$ is a $2 \\times 2$ matrix such that $\\operatorname{tr}(A) = 3$ and $\\operatorname{tr}(A^3) = -18$, then the value of $|A|$ is",
    answer: "5",
    solution: "Let $x = |A|$. By Cayley-Hamilton, $A^2 = 3A - xI$. Taking trace: $\\operatorname{tr}(A^2) = 3(3) - 2x = 9 - 2x$. Also $A^3 = 3A^2 - xA$, so $-18 = 3(9 - 2x) - 3x = 27 - 9x \\implies 9x = 45 \\implies x = 5$."
  },
  {
    id: 1202,
    displayId: "Q202",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MSQ",
    marks: 1,
    question: "Let $AX = B$ be a system of equations where $A, X, B$ have orders $4\\times 4$, $4\\times 1$, and $4\\times 1$, respectively. Which of the following statements is/are true?",
    options: [
      { key: "a", text: "If $A$ is non-singular then the system always has a unique solution." },
      { key: "b", text: "If $A$ is singular then the system may have infinitely many solutions." },
      { key: "c", text: "If $A$ is singular and $B = O$ then the system always has infinitely many solutions." },
      { key: "d", text: "If $A$ is singular and $B \\neq O$ then the system has no solution." }
    ],
    answer: ["a", "b", "c"],
    solution: "(a) True: $X = A^{-1}B$. (b) True: when $\\rho(A) = \\rho([A|B]) < 4$. (c) True: homogeneous system with $|A|=0$ always has infinitely many solutions. (d) False: it can have infinitely many solutions if $B$ lies in the column space of $A$."
  },
  {
    id: 1203,
    displayId: "Q203",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MSQ",
    marks: 1,
    question: "Consider the system of equations:\n$$x + 2y + 3z = p$$\n$$4x + 8y + kz = q$$\nWhich of the following statements is/are true?",
    options: [
      { key: "a", text: "The system has a unique solution if $k \\neq 12$." },
      { key: "b", text: "The system has infinitely many solutions if $k = 12$ and $q = 4p$." },
      { key: "c", text: "The system has no solution if $k = 12$ and $q \\neq 4p$." },
      { key: "d", text: "The system has a unique solution for some real values of $p, k$ and $q$." }
    ],
    answer: ["b", "c"],
    solution: "There are only $2$ equations in $3$ variables, so a unique solution is never possible ((a), (d) false). Applying $R_2 \\to R_2 - 4R_1$ gives $[0, 0, k-12 \\mid q-4p]$. If $k=12, q=4p$, infinitely many solutions ((b) true). If $k=12, q\\neq 4p$, no solution ((c) true)."
  },
  {
    id: 1204,
    displayId: "Q204",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 1,
    question: "The system $x + 2y - 3z = a$, $2x + 3y + 3z = b$, $5x + 9y - 6z = c$ is consistent if $a, b, c$ satisfy",
    options: [
      { key: "a", text: "$7a - b - c = 0$" },
      { key: "b", text: "$3a + b - c = 0$" },
      { key: "c", text: "$3a - b + c = 0$" },
      { key: "d", text: "$7a - b + c = 0$" }
    ],
    answer: "b",
    solution: "Apply $R_2 \\to R_2 - 2R_1 = [0,-1,9\\mid b-2a]$ and $R_3 \\to R_3 - 5R_1 = [0,-1,9\\mid c-5a]$. For consistency, $b - 2a = c - 5a \\implies 3a + b - c = 0$."
  },
  {
    id: 1205,
    displayId: "Q205",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MSQ",
    marks: 1,
    question: "On $A = \\begin{bmatrix} 5 & 1 & 65 \\\\ 7 & 5 & 91 \\\\ 11 & 7 & 143 \\end{bmatrix}$, perform:\n1. Add the third row to the second row.\n2. Subtract the third column from the first column.\nIf the resultant matrix is $B$ and $BX = O$, which of the following statements is/are true?",
    options: [
      { key: "a", text: "System has two linearly independent solutions." },
      { key: "b", text: "$\\operatorname{Rank}(A) = \\operatorname{Rank}(B)$." },
      { key: "c", text: "One of the eigenvalues of $B$ is zero." },
      { key: "d", text: "$B$ is invertible." }
    ],
    answer: ["b", "c"],
    solution: "Elementary operations preserve both rank and determinant. Since $C_3 = 13C_1$, $|B| = |A| = 0$ and $\\operatorname{rank}(B) = \\operatorname{rank}(A) = 2$. Thus $B$ is not invertible, has eigenvalue $0$, and $BX = O$ has $3 - 2 = 1$ LI solution."
  },
  {
    id: 1206,
    displayId: "Q206",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MSQ",
    marks: 1,
    question: "Which of the following statements is/are true?",
    options: [
      { key: "a", text: "$\\lambda = -3$ is an eigenvalue of $\\begin{bmatrix} -1 & 4 \\\\ 6 & 9 \\end{bmatrix}$." },
      { key: "b", text: "$\\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix}$ is an eigenvector of $\\begin{bmatrix} 5 & 2 \\\\ 3 & 6 \\end{bmatrix}$." },
      { key: "c", text: "$\\begin{bmatrix} 1 \\\\ -2 \\\\ 2 \\end{bmatrix}$ is an eigenvector of $\\begin{bmatrix} 3 & 6 & 7 \\\\ 3 & 2 & 7 \\\\ 5 & 6 & 4 \\end{bmatrix}$." },
      { key: "d", text: "None of the above." }
    ],
    answer: ["a", "b"],
    solution: "(a) True: $|A + 3I| = \\begin{vmatrix} 2 & 4 \\\\ 6 & 12 \\end{vmatrix} = 0$. (b) True: $\\begin{bmatrix} 5 & 2 \\\\ 3 & 6 \\end{bmatrix}\\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} -3 \\\\ 3 \\end{bmatrix} = 3\\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix}$. (c) False: product is $[5, 13, 1]^T$, not a scalar multiple of $[1, -2, 2]^T$."
  },
  {
    id: 1207,
    displayId: "Q207",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MSQ",
    marks: 1,
    question: "If $A = \\begin{bmatrix} 1 & 2 & 2 \\\\ 2 & 1 & 2 \\\\ 2 & 2 & 1 \\end{bmatrix}$, which of the following statements is/are true?",
    options: [
      { key: "a", text: "$A^2 - 4A = 5I_3$" },
      { key: "b", text: "The eigenvalues of $A$ are $-1, -1, 5$." },
      { key: "c", text: "$|A^3| = 125$" },
      { key: "d", text: "Trace of $A$ is $3$." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "$\\operatorname{tr}(A) = 3$. Eigenvalues are $-1, -1, 5$, so $|A| = 5$ and $|A^3| = 5^3 = 125$. Notice $(A+I)(A-5I) = A^2 - 4A - 5I = O$, so $A^2 - 4A = 5I_3$. All four are true."
  },
  {
    id: 1208,
    displayId: "Q208",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 1,
    question: "Let $A = [a_{ij}]$ be a square matrix of order $n$ with $a_{ij} = 2i + 3j^2$. What is the sum of the eigenvalues of $A$?",
    options: [
      { key: "a", text: "$(2n + 3) + \\sum_{i=0}^n i$" },
      { key: "b", text: "$\\frac{1}{2}(2n + 3)\\sum_{i=0}^n i$" },
      { key: "c", text: "$(2n + 3)\\sum_{i=0}^n i$" },
      { key: "d", text: "$(2n + 1)\\sum_{i=0}^n i$" }
    ],
    answer: "c",
    solution: "$$\\operatorname{tr}(A) = \\sum_{i=1}^n (2i + 3i^2) = n(n+1) + \\frac{n(n+1)(2n+1)}{2} = (2n+3)\\frac{n(n+1)}{2} = (2n+3)\\sum_{i=0}^n i$$"
  },
  {
    id: 1209,
    displayId: "Q209",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 1,
    question: "A matrix has eigenvalues $-1$ and $-2$. The corresponding eigenvectors are $\\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix}$ and $\\begin{bmatrix} 1 \\\\ -2 \\end{bmatrix}$, respectively. The matrix is",
    options: [
      { key: "a", text: "$\\begin{bmatrix} 1 & 1 \\\\ -1 & -2 \\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix} 1 & 2 \\\\ -2 & -4 \\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix} -1 & 0 \\\\ 0 & -2 \\end{bmatrix}$" },
      { key: "d", text: "$\\begin{bmatrix} 0 & 1 \\\\ -2 & -3 \\end{bmatrix}$" }
    ],
    answer: "d",
    solution: "Checking $AX = \\lambda X$ on (d): $\\begin{bmatrix} 0 & 1 \\\\ -2 & -3 \\end{bmatrix}\\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix} = \\begin{bmatrix} -1 \\\\ 1 \\end{bmatrix} = -1\\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix}$, and $\\begin{bmatrix} 0 & 1 \\\\ -2 & -3 \\end{bmatrix}\\begin{bmatrix} 1 \\\\ -2 \\end{bmatrix} = \\begin{bmatrix} -2 \\\\ 4 \\end{bmatrix} = -2\\begin{bmatrix} 1 \\\\ -2 \\end{bmatrix}$."
  },
  {
    id: 1210,
    displayId: "Q210",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 2,
    question: "Consider a matrix $A = \\begin{bmatrix} -3 & 2 \\\\ -1 & 0 \\end{bmatrix}$. Then $A^9$ is equal to",
    options: [
      { key: "a", text: "$154A + 155I_2$" },
      { key: "b", text: "$512A + 511I_2$" },
      { key: "c", text: "$511A + 510I_2$" },
      { key: "d", text: "$309A + 104I_2$" }
    ],
    answer: "c",
    solution: "Characteristic equation: $\\lambda^2 + 3\\lambda + 2 = 0 \\implies \\lambda = -1, -2$. Write $A^9 = \\alpha A + \\beta I_2$. Substituting eigenvalues: $-1 = -\\alpha + \\beta$ and $-512 = -2\\alpha + \\beta$. Solving gives $\\alpha = 511, \\beta = 510$, so $A^9 = 511A + 510I_2$."
  },
  {
    id: 1211,
    displayId: "Q211",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 1,
    question: "Consider the matrix $A = \\begin{bmatrix} 1 & 4 \\\\ 2 & 3 \\end{bmatrix}$. There exist a non-singular matrix $S$ and diagonal matrix $D$ such that $S^{-1}AS = D$. What are $S$ and $D$?",
    options: [
      { key: "a", text: "$S = \\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}$ and $D = \\begin{bmatrix} 1 & 0 \\\\ 0 & 5 \\end{bmatrix}$" },
      { key: "b", text: "$S = \\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}$ and $D = \\begin{bmatrix} -1 & 0 \\\\ 0 & 5 \\end{bmatrix}$" },
      { key: "c", text: "$S = \\begin{bmatrix} -2 & 1 \\\\ 1 & 1 \\end{bmatrix}$ and $D = \\begin{bmatrix} -1 & 0 \\\\ 0 & 5 \\end{bmatrix}$" },
      { key: "d", text: "None of the above" }
    ],
    answer: "c",
    solution: "Eigenvalues: $\\operatorname{tr}(A) = 4, |A| = -5 \\implies \\lambda = -1, 5$. Eigenvectors: for $\\lambda=-1$, $[-2, 1]^T$; for $\\lambda=5$, $[1, 1]^T$. Hence $S = \\begin{bmatrix} -2 & 1 \\\\ 1 & 1 \\end{bmatrix}$ and $D = \\begin{bmatrix} -1 & 0 \\\\ 0 & 5 \\end{bmatrix}$."
  },
  {
    id: 1212,
    displayId: "Q212",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MSQ",
    marks: 1,
    question: "Which of the following statements is/are true?",
    options: [
      { key: "a", text: "The vectors $[1\\;2\\;-1], [2\\;3\\;0]$, and $[-1\\;2\\;5]$ span $\\mathbb{R}^3$." },
      { key: "b", text: "The vectors $[1\\;2\\;-1], [2\\;3\\;0]$, and $[-1\\;2\\;5]$ span a subspace of $\\mathbb{R}^3$ but do not span $\\mathbb{R}^3$." },
      { key: "c", text: "The vectors $[1\\;2\\;3], [4\\;5\\;6]$, and $[7\\;8\\;9]$ span $\\mathbb{R}^3$." },
      { key: "d", text: "The vectors $[1\\;2\\;3], [4\\;5\\;6]$, and $[7\\;8\\;9]$ span a subspace of $\\mathbb{R}^3$ but do not span $\\mathbb{R}^3$." }
    ],
    answer: ["a", "d"],
    solution: "$\\det\\begin{bmatrix} 1 & 2 & -1 \\\\ 2 & 3 & 0 \\\\ -1 & 2 & 5 \\end{bmatrix} = 15 - 20 - 7 = -12 \\neq 0$, so the first set spans $\\mathbb{R}^3$. $\\det\\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 9 \\end{bmatrix} = 0$, so the second set is dependent and spans only a proper subspace of $\\mathbb{R}^3$."
  },
  {
    id: 1213,
    displayId: "Q213",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MSQ",
    marks: 1,
    question: "Which of the following pairs of vectors is/are orthogonal?",
    options: [
      { key: "a", text: "$[1\\;2\\;3],\\; [5\\;-4\\;1]$" },
      { key: "b", text: "$[0\\;-1\\;0],\\; [1\\;0\\;-1]$" },
      { key: "c", text: "$[2\\;3\\;-1],\\; [7\\;-5\\;1]$" },
      { key: "d", text: "None of the above" }
    ],
    answer: ["a", "b"],
    solution: "Two vectors are orthogonal if their dot product is $0$: (a) $5 - 8 + 3 = 0$ (yes); (b) $0 + 0 + 0 = 0$ (yes); (c) $14 - 15 - 1 = -2 \\neq 0$ (no)."
  },
  {
    id: 1214,
    displayId: "Q214",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MSQ",
    marks: 1,
    question: "Which of the following statements is/are true?",
    options: [
      { key: "a", text: "The vectors $[1\\;2\\;3]$ and $[-1\\;2\\;5]$ are not orthogonal." },
      { key: "b", text: "The vectors $[0\\;0\\;1], [0\\;1\\;0]$ and $[1\\;0\\;0]$ are orthogonal." },
      { key: "c", text: "The vectors $[0\\;0\\;1], [0\\;1\\;0]$ and $[1\\;0\\;0]$ are linearly independent." },
      { key: "d", text: "The vectors $[0\\;0\\;1], [0\\;1\\;0]$ and $[1\\;0\\;0]$ span $\\mathbb{R}^3$." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "(a) $[1,2,3]\\cdot[-1,2,5] = -1 + 4 + 15 = 18 \\neq 0$ (not orthogonal). (b), (c), (d) They form the standard orthonormal basis of $\\mathbb{R}^3$, so they are orthogonal, linearly independent, and span $\\mathbb{R}^3$."
  },
  {
    id: 1215,
    displayId: "Q215",
    subject: "Linear Algebra",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 1,
    question: "Which of the following statements is/are true?\n(i) The set $\\{[1\\;2\\;1], [2\\;1\\;-4], [3\\;2\\;-1]\\}$ is an orthogonal basis of $\\mathbb{R}^3$.\n(ii) The set $\\{[1\\;2\\;1], [2\\;1\\;-4], [3\\;2\\;-1]\\}$ is an orthonormal basis of $\\mathbb{R}^3$.\n(iii) The set $\\left\\{\\left[\\frac{1}{\\sqrt{6}}\\;\\frac{2}{\\sqrt{6}}\\;\\frac{1}{\\sqrt{6}}\\right], \\left[\\frac{2}{\\sqrt{21}}\\;\\frac{1}{\\sqrt{21}}\\;\\frac{-4}{\\sqrt{21}}\\right], \\left[\\frac{3}{\\sqrt{14}}\\;\\frac{2}{\\sqrt{14}}\\;\\frac{-1}{\\sqrt{14}}\\right]\\right\\}$ is an orthonormal basis of $\\mathbb{R}^3$.",
    options: [
      { key: "a", text: "(i) only" },
      { key: "b", text: "(i) & (ii) only" },
      { key: "c", text: "(i) & (iii) only" },
      { key: "d", text: "(iii) only" }
    ],
    answer: "c",
    solution: "The PDF intends (i) and (iii) as true (normalized vectors in (iii) have norms $1$, whereas (ii) is not unit length). **PDF typo note**: the printed third vector $[3, 2, -1]$ is not actually orthogonal to $[1, 2, 1]$ ($3+4-1 = 6 \\neq 0$); the standard orthogonal vector is $[3, -2, 1]$ ($3-4+1 = 0$ and $6-2-4 = 0$)."
  }
];
