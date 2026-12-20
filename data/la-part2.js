window.LA_PART2 = [
  {
    id: 1050,
    displayId: "Q50",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MCQ",
    marks: 1,
    question: "If $A = \\begin{bmatrix} 3 & -1 \\\\ 4 & 1 \\end{bmatrix}$, then $\\operatorname{adj}(A)$ is equivalent to",
    options: [
      { key: "a", text: "$\\begin{bmatrix} 1 & 1 \\\\ -4 & 3 \\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix} -1 & 1 \\\\ -4 & -3 \\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix} 1 & 4 \\\\ -1 & 3 \\end{bmatrix}$" },
      { key: "d", text: "$\\begin{bmatrix} 1 & -4 \\\\ 1 & 3 \\end{bmatrix}$" }
    ],
    answer: "a",
    solution: "For $\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$, $\\operatorname{adj}(A) = \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}$. Hence $\\operatorname{adj}(A) = \\begin{bmatrix} 1 & 1 \\\\ -4 & 3 \\end{bmatrix}$."
  },
  {
    id: 1051,
    displayId: "Q51",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MCQ",
    marks: 1,
    question: "If $A = \\begin{bmatrix} 1 & 2 & 0 \\\\ -1 & 0 & 1 \\\\ 2 & 0 & 2 \\end{bmatrix}$, then $\\operatorname{adj}(A)$ is equivalent to",
    options: [
      { key: "a", text: "$\\begin{bmatrix} 0 & 4 & 0 \\\\ -4 & 2 & 4 \\\\ 2 & -1 & 2 \\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix} 0 & -4 & 0 \\\\ 4 & 2 & -4 \\\\ 2 & 1 & 2 \\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix} 0 & -4 & 2 \\\\ 4 & 2 & -1 \\\\ 0 & 4 & 2 \\end{bmatrix}$" },
      { key: "d", text: "$\\begin{bmatrix} 12 & 4 & -12 \\\\ -4 & 2 & 4 \\\\ 2 & -1 & 8 \\end{bmatrix}$" }
    ],
    answer: "c",
    solution: "Cofactor matrix $C = \\begin{bmatrix} 0 & 4 & 0 \\\\ -4 & 2 & 4 \\\\ 2 & -1 & 2 \\end{bmatrix}$. Taking the transpose gives $\\operatorname{adj}(A) = C^T = \\begin{bmatrix} 0 & -4 & 2 \\\\ 4 & 2 & -1 \\\\ 0 & 4 & 2 \\end{bmatrix}$."
  },
  {
    id: 1052,
    displayId: "Q52",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MCQ",
    marks: 1,
    question: "Let $A$ be a square matrix of order $n$ and $k$ be a natural number. Which of the following is the simplified expression for $\\operatorname{adj}(kA)$?",
    options: [
      { key: "a", text: "$k^{n-1}\\,\\operatorname{adj}(A)$" },
      { key: "b", text: "$k^{(n-1)^2}\\,\\operatorname{adj}(A)$" },
      { key: "c", text: "$k^n\\,\\operatorname{adj}(A)$" },
      { key: "d", text: "$k^{n^2}\\,\\operatorname{adj}(A)$" }
    ],
    answer: "a",
    solution: "$\\operatorname{adj}(kA) = (kA)^{-1}|kA| = k^{-1}A^{-1}\\cdot k^n|A| = k^{n-1}(A^{-1}|A|) = k^{n-1}\\operatorname{adj}(A)$."
  },
  {
    id: 1053,
    displayId: "Q53",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "NAT",
    marks: 1,
    question: "If $|\\operatorname{adj}(\\operatorname{adj} A)| = |A|^{2n^2 - 7n + 7}$, then what is the sum of all possible values of $n$?",
    answer: "5",
    solution: "Using $|\\operatorname{adj}(\\operatorname{adj} A)| = |A|^{(n-1)^2}$: $(n-1)^2 = 2n^2 - 7n + 7 \\implies n^2 - 2n + 1 = 2n^2 - 7n + 7 \\implies n^2 - 5n + 6 = 0 \\implies n = 2, 3$. Sum $= 2 + 3 = 5$."
  },
  {
    id: 1054,
    displayId: "Q54",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "NAT",
    marks: 1,
    question: "For which value of $x$ will the matrix $\\begin{bmatrix} 8 & x & 0 \\\\ 4 & 0 & 2 \\\\ 12 & 6 & 0 \\end{bmatrix}$ become singular?",
    answer: "4",
    solution: "Setting determinant to $0$: $8(0-12) - x(0-24) + 0 = 0 \\implies -96 + 24x = 0 \\implies x = 4$."
  },
  {
    id: 1055,
    displayId: "Q55",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "NAT",
    marks: 2,
    question: "If $M$ is a $3 \\times 3$ matrix where $M^T M = I$ and $|M| = 1$, then what is the value of $|M - I|$?",
    answer: "0",
    solution: "$(M-I)^T = M^T - I = M^T - M^T M = M^T(I-M)$. Taking determinants: $|M-I| = |M^T||I-M| = 1\\cdot (-1)^3|M-I| = -|M-I| \\implies 2|M-I| = 0 \\implies |M-I| = 0$."
  },
  {
    id: 1056,
    displayId: "Q56",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MSQ",
    marks: 1,
    question: "If $A$ is an idempotent matrix, then possible value(s) of $|A|$ is/are",
    options: [
      { key: "a", text: "$1$" },
      { key: "b", text: "$-1$" },
      { key: "c", text: "$0$" },
      { key: "d", text: "None" }
    ],
    answer: ["a", "c"],
    solution: "For an idempotent matrix, $A^2 = A \\implies |A|^2 = |A| \\implies |A|(|A|-1) = 0 \\implies |A| = 0$ or $|A| = 1$."
  },
  {
    id: 1057,
    displayId: "Q57",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MSQ",
    marks: 1,
    question: "If $A$ is an involutory matrix, then possible value(s) of $|A^{-1}|$ is/are",
    options: [
      { key: "a", text: "$1$" },
      { key: "b", text: "$-1$" },
      { key: "c", text: "$0$" },
      { key: "d", text: "None" }
    ],
    answer: ["a", "b"],
    solution: "For an involutory matrix, $A^2 = I \\implies A^{-1} = A$ and $|A|^2 = 1 \\implies |A^{-1}| = |A| = \\pm 1$."
  },
  {
    id: 1058,
    displayId: "Q58",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "NAT",
    marks: 1,
    question: "If $A = \\begin{bmatrix} 50 & 15 \\\\ 40 & 20 \\end{bmatrix}$, then what is the value of $|A^T A^{-1}|$?",
    answer: "1",
    solution: "$|A^T A^{-1}| = |A^T|\\,|A^{-1}| = |A|\\cdot\\frac{1}{|A|} = 1$."
  },
  {
    id: 1059,
    displayId: "Q59",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "NAT",
    marks: 1,
    question: "If $A = \\begin{bmatrix} 5 & 15 \\\\ 6 & 20 \\end{bmatrix}$, then what is the value of $|A \\cdot A^T|$?",
    answer: "100",
    solution: "$|A| = 5(20) - 15(6) = 100 - 90 = 10$. Hence $|A\\cdot A^T| = |A|\\,|A^T| = |A|^2 = 10^2 = 100$."
  },
  {
    id: 1060,
    displayId: "Q60",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "NAT",
    marks: 1,
    question: "If $A = \\begin{bmatrix} 5 & 14 \\\\ 7 & 20 \\end{bmatrix}$, then what is the value of $|A^{10}|$?",
    answer: "1024",
    solution: "$|A| = 5(20) - 14(7) = 100 - 98 = 2$. Hence $|A^{10}| = |A|^{10} = 2^{10} = 1024$."
  },
  {
    id: 1061,
    displayId: "Q61",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "NAT",
    marks: 1,
    question: "If $|A| = 20$, then what is the value of $|A^{-1}|$?",
    answer: "0.05",
    accept: ["0.05", "1/20"],
    solution: "$|A^{-1}| = |A|^{-1} = \\frac{1}{20} = 0.05$."
  },
  {
    id: 1062,
    displayId: "Q62",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "NAT",
    marks: 1,
    question: "If $A = \\begin{bmatrix} 5 & 12 \\\\ 4 & 10 \\end{bmatrix}$, then what is the value of $|\\operatorname{adj} A|$?",
    answer: "2",
    solution: "For order $n = 2$, $|\\operatorname{adj} A| = |A|^{n-1} = |A|^1 = 5(10) - 12(4) = 50 - 48 = 2$."
  },
  {
    id: 1063,
    displayId: "Q63",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "NAT",
    marks: 1,
    question: "Let $A$ be a square matrix of order $4$ and $|A| = 2$. What is the value of $|\\operatorname{adj}(\\operatorname{adj} A)|$?",
    answer: "512",
    solution: "$|\\operatorname{adj}(\\operatorname{adj} A)| = |A|^{(n-1)^2} = 2^{(4-1)^2} = 2^9 = 512$."
  },
  {
    id: 1064,
    displayId: "Q64",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MCQ",
    marks: 1,
    question: "Let $A$ be a square matrix of order $3$ such that $|A| = |A^T A^{-1}|$. Then $\\operatorname{adj}(\\operatorname{adj} A)$ is equivalent to",
    options: [
      { key: "a", text: "$4A$" },
      { key: "b", text: "$3A$" },
      { key: "c", text: "$2A$" },
      { key: "d", text: "$A$" }
    ],
    answer: "d",
    solution: "$|A| = |A^T A^{-1}| = |A|\\cdot |A|^{-1} = 1$. Using $\\operatorname{adj}(\\operatorname{adj} A) = |A|^{n-2} A = 1^{3-2} A = A$."
  },
  {
    id: 1065,
    displayId: "Q65",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "NAT",
    marks: 2,
    question: "Let $A$ be a square matrix of order $4$ such that $\\big||A^T \\cdot |A||\\cdot A\\big| = |A|^k$. What is the value of $k$?",
    answer: "21",
    solution: "For order $n$: $\\big||A^T \\cdot |A|| \\cdot A\\big| = \\big||A|^n |A^T|\\cdot A\\big| = \\big||A|^{n+1} A\\big| = (|A|^{n+1})^n |A| = |A|^{n(n+1)+1}$. For $n = 4$, $k = 4(5) + 1 = 21$."
  },
  {
    id: 1066,
    displayId: "Q66",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "NAT",
    marks: 1,
    question: "Consider two square matrices $A$ and $B$ of the same order such that $|A| = 30$ and $|B| = 50$. What is the value of $|AB|$?",
    answer: "1500",
    solution: "$|AB| = |A|\\cdot |B| = 30 \\times 50 = 1500$."
  },
  {
    id: 1067,
    displayId: "Q67",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MCQ",
    marks: 1,
    question: "Which of the following matrices can never be invertible?",
    options: [
      { key: "a", text: "Idempotent Matrix" },
      { key: "b", text: "Involutory Matrix" },
      { key: "c", text: "Nilpotent Matrix" },
      { key: "d", text: "Orthogonal Matrix" }
    ],
    answer: "c",
    solution: "For a nilpotent matrix, $A^k = O \\implies |A|^k = 0 \\implies |A| = 0$. Every nilpotent matrix is singular and therefore never invertible. (The identity matrix is idempotent, involutory, and orthogonal, and is invertible.)"
  },
  {
    id: 1068,
    displayId: "Q68",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "NAT",
    marks: 2,
    question: "How many distinct real solutions does the following equation have? $$\\begin{vmatrix} x & x^2 & 1+x^3 \\\\ 2x & 4x^2 & 1+8x^3 \\\\ 3x & 9x^2 & 1+27x^3 \\end{vmatrix} = 10$$",
    answer: "2",
    solution: "Factor $x$ from $C_1$ and $x^2$ from $C_2$: $x^3(12x^3 + 2) = 10 \\implies 6x^6 + x^3 - 5 = 0$. Let $t = x^3$: $6t^2 + t - 5 = 0 \\implies (6t-5)(t+1) = 0 \\implies t = \\frac{5}{6}, -1$. Each gives one real cube root: $x = (5/6)^{1/3}$ and $x = -1$. Total $= 2$ distinct real solutions."
  },
  {
    id: 1069,
    displayId: "Q69",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MSQ",
    marks: 1,
    question: "If the adjoint of a $3 \\times 3$ matrix $P$ is $\\begin{bmatrix} 1 & 4 & 4 \\\\ 2 & 1 & 7 \\\\ 1 & 1 & 3 \\end{bmatrix}$, then the possible value(s) of $|P|$ is/are",
    options: [
      { key: "a", text: "$-2$" },
      { key: "b", text: "$-1$" },
      { key: "c", text: "$1$" },
      { key: "d", text: "$2$" }
    ],
    answer: ["a", "d"],
    solution: "$|\\operatorname{adj}(P)| = |P|^{3-1} = |P|^2$. Computing the determinant: $1(3-7) - 4(6-7) + 4(2-1) = -4 + 4 + 4 = 4$. Thus $|P|^2 = 4 \\implies |P| = \\pm 2$."
  },
  {
    id: 1070,
    displayId: "Q70",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MSQ",
    marks: 2,
    question: "Which of the following values of $\\alpha$ satisfy the equation $$\\begin{vmatrix} (1+\\alpha)^2 & (1+2\\alpha)^2 & (1+3\\alpha)^2 \\\\ (2+\\alpha)^2 & (2+2\\alpha)^2 & (2+3\\alpha)^2 \\\\ (3+\\alpha)^2 & (3+2\\alpha)^2 & (3+3\\alpha)^2 \\end{vmatrix} = -648\\alpha?$$",
    options: [
      { key: "a", text: "$-4$" },
      { key: "b", text: "$-9$" },
      { key: "c", text: "$0$" },
      { key: "d", text: "$9$" }
    ],
    answer: ["b", "c"],
    solution: "For $\\alpha = 0$, all columns are identical so LHS $= 0 =$ RHS. Expanding or substituting $\\alpha = -9$ gives LHS $= 5832 = -648(-9) =$ RHS. Thus $\\alpha = -9$ and $\\alpha = 0$ satisfy the equation."
  },
  {
    id: 1071,
    displayId: "Q71",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MCQ",
    marks: 1,
    question: "The value of $\\begin{vmatrix} a+b+2c & a & b \\\\ c & b+c+2a & b \\\\ c & a & c+a+2b \\end{vmatrix}$ is equivalent to",
    options: [
      { key: "a", text: "$(a+b+c)^2$" },
      { key: "b", text: "$(a+b+c)^3$" },
      { key: "c", text: "$2(a+b+c)^3$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: "Apply $C_1 \\to C_1 + C_2 + C_3$ and factor out $2(a+b+c)$. Then apply $C_2 \\to C_2 - C_1$ and $C_3 \\to C_3 - C_2$ (or $R_2\\to R_2-R_1, R_3\\to R_3-R_1$) to get an upper triangular determinant with diagonal entries $(1, a+b+c, a+b+c)$. Value $= 2(a+b+c)^3$."
  },
  {
    id: 1072,
    displayId: "Q72",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MCQ",
    marks: 1,
    question: "The value of $\\begin{vmatrix} y+z & x & x \\\\ y & z+x & y \\\\ z & z & x+y \\end{vmatrix}$ is equivalent to",
    options: [
      { key: "a", text: "$xyz$" },
      { key: "b", text: "$2xyz$" },
      { key: "c", text: "$3xyz$" },
      { key: "d", text: "$4xyz$" }
    ],
    answer: "d",
    solution: "Expanding along the first row: $(y+z)(zx+x^2+xy) - x(xy+y^2-yz) + x(yz-z^2-zx) = 4xyz$."
  },
  {
    id: 1073,
    displayId: "Q73",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MCQ",
    marks: 2,
    question: "If $D_1 = \\begin{vmatrix} a & b & c \\\\ c & a & b \\\\ b & c & a \\end{vmatrix}$ and $D_2 = \\begin{vmatrix} b+c & c+a & a+b \\\\ a+b & b+c & c+a \\\\ c+a & a+b & b+c \\end{vmatrix}$, what is the relation between $D_1$ and $D_2$?",
    options: [
      { key: "a", text: "$D_2 = D_1$" },
      { key: "b", text: "$D_2 = -D_1$" },
      { key: "c", text: "$D_2 = 2D_1$" },
      { key: "d", text: "$D_2 = -2D_1$" }
    ],
    answer: "c",
    solution: "$D_1 = a^3+b^3+c^3-3abc = (a+b+c)(a^2+b^2+c^2-ab-bc-ca)$. In $D_2$, apply $R_1 \\to R_1+R_2+R_3$ and factor out $2(a+b+c)$; simplifying gives $D_2 = 2(a+b+c)(a^2+b^2+c^2-ab-bc-ca) = 2D_1$."
  },
  {
    id: 1074,
    displayId: "Q74",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "NAT",
    marks: 1,
    question: "If $a, b, c$ are in arithmetic progression (A.P.), then what is the value of the determinant $$\\begin{vmatrix} x+1 & x+2 & x+a \\\\ x+2 & x+3 & x+b \\\\ x+3 & x+4 & x+c \\end{vmatrix}?$$",
    answer: "0",
    solution: "Apply $R_2 \\to R_2 - R_1$ and $R_3 \\to R_3 - R_2$. The new rows are $[1, 1, b-a]$ and $[1, 1, c-b]$. Since $a,b,c$ are in A.P., $b-a = c-b$, so $R_2 = R_3$, hence determinant $= 0$."
  },
  {
    id: 1075,
    displayId: "Q75",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "NAT",
    marks: 2,
    question: "If $\\alpha + \\beta + \\gamma = 0$, then what is the value of the determinant $$\\begin{vmatrix} 1 & \\cos\\gamma & \\cos\\beta \\\\ \\cos\\gamma & 1 & \\cos\\alpha \\\\ \\cos\\beta & \\cos\\alpha & 1 \\end{vmatrix}?$$",
    answer: "0",
    solution: "Expanding gives $1 - \\cos^2\\alpha - \\cos^2\\beta - \\cos^2\\gamma + 2\\cos\\alpha\\cos\\beta\\cos\\gamma$. Using $\\gamma = -(\\alpha+\\beta)$, $\\cos\\gamma = \\cos(\\alpha+\\beta)$, and simplifying yields $0$ identically."
  },
  {
    id: 1076,
    displayId: "Q76",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "NAT",
    marks: 1,
    question: "If $x = -9$ is a root of $\\begin{vmatrix} x & 3 & 7 \\\\ 2 & x & 2 \\\\ 7 & 6 & x \\end{vmatrix} = 0$, then what is the sum of the other two roots?",
    answer: "9",
    solution: "The coefficient of $x^2$ in the determinant expansion is $0$, so the sum of all three roots is $0$. Since one root is $-9$, the sum of the other two roots is $9$. (Specifically, the roots are $-9, 2, 7$.)"
  },
  {
    id: 1077,
    displayId: "Q77",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MCQ",
    marks: 2,
    question: "Let $\\omega = \\frac{-1 + \\sqrt{3}i}{2}$. Then the value of the determinant $\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & -1-\\omega^2 & \\omega^2 \\\\ 1 & \\omega^2 & \\omega^4 \\end{vmatrix}$ is",
    options: [
      { key: "a", text: "$3\\omega$" },
      { key: "b", text: "$3\\omega(\\omega - 1)$" },
      { key: "c", text: "$3\\omega^2$" },
      { key: "d", text: "$3\\omega(1 - \\omega)$" }
    ],
    answer: "b",
    solution: "Using $1+\\omega+\\omega^2 = 0$ and $\\omega^3 = 1$, we have $-1-\\omega^2 = \\omega$ and $\\omega^4 = \\omega$. Evaluating the determinant gives $(1-\\omega)^3 = 1 - \\omega^3 - 3\\omega + 3\\omega^2 = 3\\omega(\\omega - 1)$."
  },
  {
    id: 1078,
    displayId: "Q78",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "NAT",
    marks: 1,
    question: "Let $D$ be a diagonal matrix of order $3$ with diagonal elements $3, 4$ and $5$. What is the value of $|D|$?",
    answer: "60",
    solution: "The determinant of a diagonal matrix is the product of its diagonal entries: $|D| = 3 \\times 4 \\times 5 = 60$."
  },
  {
    id: 1079,
    displayId: "Q79",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MCQ",
    marks: 1,
    question: "The inverse of the $2 \\times 2$ matrix $\\begin{bmatrix} 5 & 2 \\\\ 3 & 1 \\end{bmatrix}$ is",
    options: [
      { key: "a", text: "$\\begin{bmatrix} -5 & -2 \\\\ -3 & -1 \\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix} 1 & -2 \\\\ -3 & 5 \\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix} -1 & 2 \\\\ 3 & -5 \\end{bmatrix}$" },
      { key: "d", text: "$\\begin{bmatrix} -5 & 3 \\\\ 2 & -1 \\end{bmatrix}$" }
    ],
    answer: "c",
    solution: "$|A| = 5(1) - 2(3) = -1$. $A^{-1} = \\frac{1}{-1}\\begin{bmatrix} 1 & -2 \\\\ -3 & 5 \\end{bmatrix} = \\begin{bmatrix} -1 & 2 \\\\ 3 & -5 \\end{bmatrix}$."
  },
  {
    id: 1080,
    displayId: "Q80",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MCQ",
    marks: 1,
    question: "The inverse of the matrix $\\begin{bmatrix} 4-2i & 3 \\\\ 4 & 4+2i \\end{bmatrix}$ is",
    options: [
      { key: "a", text: "$\\frac{1}{8}\\begin{bmatrix} 4-2i & -3 \\\\ -4 & 4+2i \\end{bmatrix}$" },
      { key: "b", text: "$\\frac{1}{8}\\begin{bmatrix} 4+2i & -3 \\\\ -4 & 4-2i \\end{bmatrix}$" },
      { key: "c", text: "$\\frac{1}{8}\\begin{bmatrix} -4+2i & 4 \\\\ 3 & -4-2i \\end{bmatrix}$" },
      { key: "d", text: "Doesn't exist" }
    ],
    answer: "b",
    solution: "$|A| = (4-2i)(4+2i) - 12 = (16+4) - 12 = 8$. Hence $A^{-1} = \\frac{1}{8}\\begin{bmatrix} 4+2i & -3 \\\\ -4 & 4-2i \\end{bmatrix}$."
  },
  {
    id: 1081,
    displayId: "Q81",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MSQ",
    marks: 1,
    question: "Let $A$ and $B$ be invertible matrices. Then $(B(AB^{-1})^{-1}A)^{-1}$ is/are equivalent to",
    options: [
      { key: "a", text: "$B^{-1}B^{-1}$" },
      { key: "b", text: "$(B^2)^{-1}$" },
      { key: "c", text: "$(B^{-1})^2$" },
      { key: "d", text: "$B^{-1}$" }
    ],
    answer: ["a", "b", "c"],
    solution: "$(AB^{-1})^{-1} = BA^{-1}$. So $(B(BA^{-1})A)^{-1} = (B^2 I)^{-1} = (B^2)^{-1} = (B^{-1})^2 = B^{-1}B^{-1}$. Options (a), (b), and (c) are all equivalent."
  },
  {
    id: 1082,
    displayId: "Q82",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MCQ",
    marks: 1,
    question: "If $A = \\begin{bmatrix} 5 & 0 & 0 \\\\ 0 & 4 & 0 \\\\ 0 & 0 & 8 \\end{bmatrix}$, then $A^{-1}$ is equivalent to",
    options: [
      { key: "a", text: "$\\frac{1}{40}\\begin{bmatrix} 5 & 0 & 0 \\\\ 0 & 4 & 0 \\\\ 0 & 0 & 8 \\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix} 0.02 & 0 & 0 \\\\ 0 & 0.25 & 0 \\\\ 0 & 0 & 0.125 \\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix} 0.2 & 0 & 0 \\\\ 0 & 0.25 & 0 \\\\ 0 & 0 & 0.125 \\end{bmatrix}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: "The inverse of a non-singular diagonal matrix is the diagonal matrix of reciprocals: $\\operatorname{diag}(1/5, 1/4, 1/8) = \\operatorname{diag}(0.2, 0.25, 0.125)$."
  },
  {
    id: 1083,
    displayId: "Q83",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MCQ",
    marks: 1,
    question: "If $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 1 & 3 & 5 \\\\ 1 & 5 & 12 \\end{bmatrix}$, then $A^{-1}$ is equivalent to",
    options: [
      { key: "a", text: "$\\begin{bmatrix} 11 & -9 & 1 \\\\ -7 & 9 & -2 \\\\ 2 & -3 & 1 \\end{bmatrix}$" },
      { key: "b", text: "$\\frac{1}{2}\\begin{bmatrix} 11 & -7 & 2 \\\\ -9 & 9 & -3 \\\\ 1 & -2 & 1 \\end{bmatrix}$" },
      { key: "c", text: "$\\frac{1}{3}\\begin{bmatrix} 11 & -9 & 1 \\\\ -7 & 9 & -2 \\\\ 2 & -3 & 1 \\end{bmatrix}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: "Checking $A \\cdot A^{-1} = I$: the $(1,1)$ entry for (a) is $11-14+6 = 3 \\neq 1$; for (b) is $\\frac{11-18+3}{2} = -2 \\neq 1$; for (c) is $\\frac{3}{3} = 1$, and multiplying out gives $I_3$."
  },
  {
    id: 1084,
    displayId: "Q84",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MSQ",
    marks: 1,
    question: "For a matrix $A = \\begin{bmatrix} 3/5 & 4/5 \\\\ x & 3/5 \\end{bmatrix}$, the transpose is equal to the inverse ($A^T = A^{-1}$). The possible value(s) of $x$ is/are",
    options: [
      { key: "a", text: "$0.8$" },
      { key: "b", text: "$-0.8$" },
      { key: "c", text: "$1.25$" },
      { key: "d", text: "$-1.25$" }
    ],
    answer: ["b"],
    solution: "Since $A^T = A^{-1}$, $A$ is orthogonal ($AA^T = I$). The dot product of the two rows must be $0$: $\\frac{3}{5}x + \\frac{4}{5}\\cdot\\frac{3}{5} = 0 \\implies x = -\\frac{4}{5} = -0.8$. Also $x^2 + (3/5)^2 = 1$ holds for $x = -0.8$. (Note: the PDF answer key lists C = 1.25 due to an algebraic slip comparing $A^T$ with $A^{-1}$ without using orthogonality.)"
  },
  {
    id: 1085,
    displayId: "Q85",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MSQ",
    marks: 1,
    question: "If $R = \\begin{bmatrix} 2 & 1 & 1 \\\\ 0 & 3 & 0 \\\\ 1 & 0 & 0 \\end{bmatrix}$, then which of the following statements is/are true?",
    options: [
      { key: "a", text: "The top row of $R^{-1}$ is $\\begin{bmatrix} 0 & 0 & -3 \\end{bmatrix}$." },
      { key: "b", text: "The top row of $\\operatorname{adj}(R)$ is $\\begin{bmatrix} 0 & 0 & -3 \\end{bmatrix}$." },
      { key: "c", text: "$|R| = -3$" },
      { key: "d", text: "$|\\operatorname{adj} R| = 9$" }
    ],
    answer: ["b", "c", "d"],
    solution: "$|R| = 1(0 - 3) = -3$, so $|\\operatorname{adj} R| = (-3)^2 = 9$. Cofactors of column 1 are $C_{11}=0, C_{21}=0, C_{31}=-3$, so the top row of $\\operatorname{adj}(R) = C^T$ is $[0\\;0\\;-3]$. The top row of $R^{-1} = \\frac{1}{-3}\\operatorname{adj}(R)$ is $[0\\;0\\;1]$, not $[0\\;0\\;-3]$."
  },
  {
    id: 1086,
    displayId: "Q86",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MSQ",
    marks: 1,
    question: "If $A^{-1} = \\begin{bmatrix} 0 & 1 & 0 \\\\ 1 & 0 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$, then which of the following statements is/are true?",
    options: [
      { key: "a", text: "$A^{-1} = A$" },
      { key: "b", text: "$A^{-1} = A^T$" },
      { key: "c", text: "$A = A^T$" },
      { key: "d", text: "$A = \\begin{bmatrix} 1 & 0 & 0 \\\\ 1 & 0 & 0 \\\\ 0 & 1 & 0 \\end{bmatrix}$" }
    ],
    answer: ["a", "b", "c"],
    solution: "This is a permutation matrix swapping rows 1 and 2, which is symmetric and self-inverse: $A = A^T = A^{-1}$. Hence (a), (b), and (c) are true."
  },
  {
    id: 1087,
    displayId: "Q87",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "NAT",
    marks: 1,
    question: "Let $A = \\begin{bmatrix} 4 & 0 \\\\ -0.2 & 5 \\end{bmatrix}$ and $A^{-1} = \\begin{bmatrix} x & 0 \\\\ y & 0.2 \\end{bmatrix}$. What is the value of $x + y$?",
    answer: "0.26",
    solution: "$|A| = 20$. $A^{-1} = \\frac{1}{20}\\begin{bmatrix} 5 & 0 \\\\ 0.2 & 4 \\end{bmatrix}$. So $x = \\frac{5}{20} = 0.25$ and $y = \\frac{0.2}{20} = 0.01$. Hence $x + y = 0.26$."
  },
  {
    id: 1088,
    displayId: "Q88",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MSQ",
    marks: 1,
    question: "Let $A, B, C, D$ and $E$ be $n \\times n$ matrices, each with non-zero determinant. If $AB^{-1}D = C^{-1}E$, then $B$ is/are equivalent to",
    options: [
      { key: "a", text: "$(DECA)^{-1}$" },
      { key: "b", text: "$A^{-1}C^{-1}ED^{-1}$" },
      { key: "c", text: "$(A^{-1}C^{-1}ED^{-1})^{-1}$" },
      { key: "d", text: "$DE^{-1}CA$" }
    ],
    answer: ["c", "d"],
    solution: "Left-multiply by $A^{-1}$ and right-multiply by $D^{-1}$: $B^{-1} = A^{-1}C^{-1}ED^{-1}$. Taking the inverse of both sides gives $B = (A^{-1}C^{-1}ED^{-1})^{-1} = DE^{-1}CA$."
  },
  {
    id: 1089,
    displayId: "Q89",
    subject: "Linear Algebra",
    topic: "Adjoint, Determinant & Inverse",
    type: "MCQ",
    marks: 1,
    question: "A square non-singular matrix $A$ satisfies $A^2 - A + 2I = 0$. Then $A^{-1}$ is equal to",
    options: [
      { key: "a", text: "$I - A$" },
      { key: "b", text: "$\\frac{1}{2}(I - A)$" },
      { key: "c", text: "$I + A$" },
      { key: "d", text: "$\\frac{1}{2}(I + A)$" }
    ],
    answer: "b",
    solution: "Multiply by $A^{-1}$: $A - I + 2A^{-1} = 0 \\implies 2A^{-1} = I - A \\implies A^{-1} = \\frac{1}{2}(I - A)$."
  }
];
