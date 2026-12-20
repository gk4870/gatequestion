window.LA_PART4 = [
  {
    id: 1146,
    displayId: "Q146",
    subject: "Linear Algebra",
    topic: "Eigenvalues & Eigenvectors",
    type: "MCQ",
    marks: 1,
    question: "The eigenvalues of the matrix $\\begin{bmatrix} 6 & -2 \\\\ 1 & 3 \\end{bmatrix}$ are",
    options: [
      { key: "a", text: "$3, 6$" },
      { key: "b", text: "$4, 5$" },
      { key: "c", text: "$2, 10$" },
      { key: "d", text: "$-4, -5$" }
    ],
    answer: "b",
    solution: "Sum of eigenvalues $= \\operatorname{tr}(A) = 6 + 3 = 9$, and product $= |A| = 18 - (-2) = 20$. Only $4, 5$ satisfy both ($4+5=9, 4\\times 5=20$)."
  },
  {
    id: 1147,
    displayId: "Q147",
    subject: "Linear Algebra",
    topic: "Eigenvalues & Eigenvectors",
    type: "MCQ",
    marks: 1,
    question: "The eigenvalues of the matrix $\\begin{bmatrix} 2 & 2 \\\\ 1 & 3 \\end{bmatrix}$ are",
    options: [
      { key: "a", text: "$3, 2$" },
      { key: "b", text: "$4, 1$" },
      { key: "c", text: "$5, 0$" },
      { key: "d", text: "$6, -1$" }
    ],
    answer: "b",
    solution: "Sum $= \\operatorname{tr}(A) = 5$ and product $= |A| = 6 - 2 = 4$. The eigenvalues are $4$ and $1$."
  },
  {
    id: 1148,
    displayId: "Q148",
    subject: "Linear Algebra",
    topic: "Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "The sum of the smallest and largest eigenvalues of the matrix $\\begin{bmatrix} 2 & -3 & 0 \\\\ 2 & -5 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$ is",
    answer: "-3",
    solution: "One eigenvalue is $\\lambda = 1$ from the lower-right block. For the upper-left $2\\times 2$ block $\\begin{bmatrix} 2 & -3 \\\\ 2 & -5 \\end{bmatrix}$, trace $= -3$ and det $= -4$, giving $\\lambda = 1, -4$. All eigenvalues: $1, 1, -4$. Smallest + largest $= -4 + 1 = -3$."
  },
  {
    id: 1149,
    displayId: "Q149",
    subject: "Linear Algebra",
    topic: "Eigenvalues & Eigenvectors",
    type: "MCQ",
    marks: 1,
    question: "For the matrix $\\begin{bmatrix} 2 & -3 & 0 \\\\ 2 & -5 & 0 \\\\ 0 & 0 & 3 \\end{bmatrix}$, the eigenvalues are",
    options: [
      { key: "a", text: "$1, 3, 4$" },
      { key: "b", text: "$1, -3, 4$" },
      { key: "c", text: "$1, 3, -4$" },
      { key: "d", text: "$1, 2, -3$" }
    ],
    answer: "c",
    solution: "Trace $= 2 - 5 + 3 = 0$ and determinant $= 3(-10 + 6) = -12$. Checking options: $1 + 3 - 4 = 0$ and $1(3)(-4) = -12$. Thus eigenvalues are $1, 3, -4$."
  },
  {
    id: 1150,
    displayId: "Q150",
    subject: "Linear Algebra",
    topic: "Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "Consider the matrix $\\begin{bmatrix} 2 & 0 & 1 \\\\ -5 & 3 & 1 \\\\ 4 & -2 & -1 \\end{bmatrix}$. What is the sum of non-zero eigenvalues of $A$?",
    answer: "4",
    solution: "Characteristic equation $|A - \\lambda I| = 0$ gives $\\lambda^3 - 4\\lambda^2 - \\lambda + 4 = 0 \\implies (\\lambda-4)(\\lambda-1)(\\lambda+1) = 0$. The eigenvalues are $1, -1, 4$ (all non-zero). Sum $= 1 - 1 + 4 = 4$. (Note: PDF page 133 prints Answer: 0 erroneously, while the handwritten solution on page 134 correctly finds $4$.)"
  },
  {
    id: 1151,
    displayId: "Q151",
    subject: "Linear Algebra",
    topic: "Eigenvalues & Eigenvectors",
    type: "MCQ",
    marks: 1,
    question: "Consider the matrix $A = \\begin{bmatrix} 2 & 0 & 0 \\\\ 0 & 3 & 4 \\\\ 0 & 4 & 9 \\end{bmatrix}$. The eigenvalues of $A$ are",
    options: [
      { key: "a", text: "$1, 3, 10$" },
      { key: "b", text: "$1, 2, 11$" },
      { key: "c", text: "$1, 4, 9$" },
      { key: "d", text: "$0, 1, 13$" }
    ],
    answer: "b",
    solution: "Trace $= 2 + 3 + 9 = 14$ and $|A| = 2(27 - 16) = 22$. Only $1, 2, 11$ satisfy $1+2+11=14$ and $1\\times 2\\times 11 = 22$."
  },
  {
    id: 1152,
    displayId: "Q152",
    subject: "Linear Algebra",
    topic: "Eigenvalues & Eigenvectors",
    type: "MCQ",
    marks: 1,
    question: "Consider the matrix $A = \\begin{bmatrix} 1 & 0 & -1 \\\\ 1 & 0 & 0 \\\\ -2 & 2 & 1 \\end{bmatrix}$. The smallest and largest eigenvalues are",
    options: [
      { key: "a", text: "$1, 2$" },
      { key: "b", text: "$0, 2$" },
      { key: "c", text: "$-1, 1$" },
      { key: "d", text: "$-1, 2$" }
    ],
    answer: "d",
    solution: "Trace $= 2$ and $|A| = -1(2 - 0) = -2$. Eigenvalues are $-1, 1, 2$ (sum $= 2$, product $= -2$). Smallest and largest are $-1, 2$."
  },
  {
    id: 1153,
    displayId: "Q153",
    subject: "Linear Algebra",
    topic: "Eigenvalues & Eigenvectors",
    type: "MCQ",
    marks: 1,
    question: "Consider the matrix $A = \\begin{bmatrix} 1 & -1 & 0 \\\\ -1 & 2 & -1 \\\\ 0 & -1 & 1 \\end{bmatrix}$. The eigenvalues of $A$ are",
    options: [
      { key: "a", text: "$1, 1, 2$" },
      { key: "b", text: "$0, 1, 3$" },
      { key: "c", text: "$0, 0, 4$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "Trace $= 4$ and $|A| = 1(2-1) + 1(-1-0) = 0$. Checking $|A-\\lambda I|=0$ gives $\\lambda(\\lambda-1)(\\lambda-3) = 0$, so eigenvalues are $0, 1, 3$."
  },
  {
    id: 1154,
    displayId: "Q154",
    subject: "Linear Algebra",
    topic: "Eigenvalues & Eigenvectors",
    type: "MSQ",
    marks: 1,
    question: "Consider the matrix $A = \\begin{bmatrix} 1 & -1 & 0 \\\\ -1 & 2 & -1 \\\\ 0 & -1 & 1 \\end{bmatrix}$. Which of the following vector(s) is/are eigenvector(s) of $A$ corresponding to the eigenvalue $3$?",
    options: [
      { key: "a", text: "$\\begin{bmatrix} -1 \\\\ 2 \\\\ -1 \\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix} 1 \\\\ 0 \\\\ -1 \\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix} 1 \\\\ 1 \\\\ 1 \\end{bmatrix}$" },
      { key: "d", text: "$\\begin{bmatrix} 1 \\\\ -2 \\\\ 1 \\end{bmatrix}$" }
    ],
    answer: ["a", "d"],
    solution: "Checking $AX = 3X$: for (a), $A[-1,2,-1]^T = [-3,6,-3]^T = 3X$ (yes). For (b), $A[1,0,-1]^T = [1,0,-1]^T$ ($\\lambda=1$). For (c), $A[1,1,1]^T = [0,0,0]^T$ ($\\lambda=0$). For (d), $A[1,-2,1]^T = [3,-6,3]^T = 3X$ (yes)."
  },
  {
    id: 1155,
    displayId: "Q155",
    subject: "Linear Algebra",
    topic: "Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "The number of linearly independent eigenvectors of $\\begin{bmatrix} 3 & 1 \\\\ 0 & 3 \\end{bmatrix}$ is",
    answer: "1",
    solution: "Eigenvalues are $3, 3$. For $\\lambda = 3$, $A - 3I = \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$ has rank $1$. Nullity $= 2 - 1 = 1$ linearly independent eigenvector."
  },
  {
    id: 1156,
    displayId: "Q156",
    subject: "Linear Algebra",
    topic: "Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "The number of linearly independent eigenvectors of $\\begin{bmatrix} 1 & 5 & 3 \\\\ 0 & 2 & -2 \\\\ 0 & 0 & -3 \\end{bmatrix}$ is",
    answer: "3",
    solution: "The matrix is upper triangular, so its eigenvalues are its diagonal entries $1, 2, -3$. Since all $3$ are distinct, there are $3$ linearly independent eigenvectors."
  },
  {
    id: 1157,
    displayId: "Q157",
    subject: "Linear Algebra",
    topic: "Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "The number of linearly independent eigenvectors of $\\begin{bmatrix} 1 & -2 & -3 \\\\ 0 & 2 & 4 \\\\ 0 & 0 & 2 \\end{bmatrix}$ is",
    answer: "2",
    solution: "Upper triangular matrix with eigenvalues $1, 2, 2$. For $\\lambda = 1$, nullity $= 1$. For $\\lambda = 2$, $A - 2I = \\begin{bmatrix} -1 & -2 & -3 \\\\ 0 & 0 & 4 \\\\ 0 & 0 & 0 \\end{bmatrix}$ has rank $2$, so nullity $= 3 - 2 = 1$. Total LI eigenvectors $= 1 + 1 = 2$."
  },
  {
    id: 1158,
    displayId: "Q158",
    subject: "Linear Algebra",
    topic: "Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "The number of linearly independent eigenvectors of $\\begin{bmatrix} 2 & -3 & 0 \\\\ 2 & -5 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$ is",
    answer: "3",
    solution: "Eigenvalues are $1, 1, -4$. For $\\lambda = -4$, geometric multiplicity $= 1$. For $\\lambda = 1$, $A - I = \\begin{bmatrix} 1 & -3 & 0 \\\\ 2 & -6 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}$ has rank $1$, so geometric multiplicity $= 3 - 1 = 2$. Total linearly independent eigenvectors $= 2 + 1 = 3$. (Note: PDF prints Answer: 2 by incorrectly counting distinct eigenvalues instead of geometric multiplicities.)"
  },
  {
    id: 1159,
    displayId: "Q159",
    subject: "Linear Algebra",
    topic: "Eigenvalues & Eigenvectors",
    type: "MSQ",
    marks: 1,
    question: "Which of the following vector(s) is/are eigenvectors of the matrix $A = \\begin{bmatrix} 2 & 2 \\\\ 1 & 3 \\end{bmatrix}$?",
    options: [
      { key: "a", text: "$\\begin{bmatrix} 0 \\\\ 0 \\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix} -2 \\\\ 1 \\end{bmatrix}$" },
      { key: "d", text: "$\\begin{bmatrix} 5 \\\\ 5 \\end{bmatrix}$" }
    ],
    answer: ["b", "c", "d"],
    solution: "By definition, the zero vector cannot be an eigenvector. Eigenvalues are $1$ and $4$. For $\\lambda=1$, $[-2,1]^T$ is an eigenvector. For $\\lambda=4$, $[1,1]^T$ and any non-zero multiple like $[5,5]^T$ are eigenvectors."
  },
  {
    id: 1160,
    displayId: "Q160",
    subject: "Linear Algebra",
    topic: "Eigenvalues & Eigenvectors",
    type: "MSQ",
    marks: 1,
    question: "Which of the following vector(s) is/are eigenvectors of the matrix $\\begin{bmatrix} 2 & -3 & 0 \\\\ 2 & -5 & 0 \\\\ 0 & 0 & 3 \\end{bmatrix}$?",
    options: [
      { key: "a", text: "$\\begin{bmatrix} 3 \\\\ 1 \\\\ 0 \\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix} 0 \\\\ 0 \\\\ 1 \\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix} 1 \\\\ 2 \\\\ 0 \\end{bmatrix}$" },
      { key: "d", text: "$\\begin{bmatrix} -3 \\\\ -1 \\\\ 1 \\end{bmatrix}$" }
    ],
    answer: ["a", "b", "c"],
    solution: "Eigenvalues are $1, 3, -4$. Corresponding eigenvectors: for $\\lambda=1$, $[3,1,0]^T$ (a); for $\\lambda=3$, $[0,0,1]^T$ (b); for $\\lambda=-4$, $[1,2,0]^T$ (c). (d) is not an eigenvector."
  },
  {
    id: 1161,
    displayId: "Q161",
    subject: "Linear Algebra",
    topic: "Eigenvalues & Eigenvectors",
    type: "MSQ",
    marks: 2,
    question: "Consider the matrix $A = \\begin{bmatrix} 2 & 0 & 0 \\\\ 0 & 3 & 4 \\\\ 0 & 4 & 9 \\end{bmatrix}$. Which of the following vector(s) **cannot** be an eigenvector of $A$? (PDF answer key: a, b, d — note: check signs carefully.)",
    options: [
      { key: "a", text: "$\\begin{bmatrix} 0 \\\\ 1 \\\\ 2 \\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix} 0 \\\\ -2 \\\\ 1 \\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix} 1 \\\\ 2 \\\\ 0 \\end{bmatrix}$" },
      { key: "d", text: "$\\begin{bmatrix} 3 \\\\ 0 \\\\ 0 \\end{bmatrix}$" }
    ],
    answer: ["c"],
    solution: "Eigenvalues are $1, 2, 11$. Checking $AX = \\lambda X$: (a) $A[0,1,2]^T = [0,11,22]^T = 11X$ (IS an eigenvector). (b) $A[0,-2,1]^T = [0,-2,1]^T = 1X$ (IS an eigenvector). (c) $A[1,2,0]^T = [2,6,8]^T$ (NOT an eigenvector). (d) $A[3,0,0]^T = [6,0,0]^T = 2X$ (IS an eigenvector). Thus only (c) cannot be an eigenvector. (Note: the PDF misread its own question 'cannot be' and listed a, b, d — which are the actual eigenvectors!)"
  },
  {
    id: 1162,
    displayId: "Q162",
    subject: "Linear Algebra",
    topic: "Eigenvalues & Eigenvectors",
    type: "MSQ",
    marks: 2,
    question: "Consider the matrix $A = \\begin{bmatrix} 1 & 0 & -1 \\\\ 1 & 0 & 0 \\\\ -2 & 2 & 1 \\end{bmatrix}$. Which of the following vector(s) is/are eigenvectors of $A$?",
    options: [
      { key: "a", text: "$\\begin{bmatrix} 0 \\\\ -1 \\\\ 2 \\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix} 0 \\\\ -2 \\\\ 1 \\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix} 1 \\\\ 1 \\\\ 0 \\end{bmatrix}$" },
      { key: "d", text: "$\\begin{bmatrix} 2 \\\\ 1 \\\\ -2 \\end{bmatrix}$" }
    ],
    answer: ["c", "d"],
    solution: "Eigenvalues are $1, 2, -1$. For $\\lambda=1$, eigenvector is $[1,1,0]^T$ (c). For $\\lambda=2$, eigenvector is $[2,1,-2]^T$ (d). For $\\lambda=-1$, eigenvector is $[1,-1,2]^T$ (neither a nor b)."
  },
  {
    id: 1163,
    displayId: "Q163",
    subject: "Linear Algebra",
    topic: "Eigenvalues & Eigenvectors",
    type: "MSQ",
    marks: 1,
    question: "If $A$ is a skew-Hermitian matrix of order $n \\times n$, then (per PDF key):",
    options: [
      { key: "a", text: "The eigenvalue of $A$ is purely imaginary for all even values of $n$." },
      { key: "b", text: "The eigenvalue of $A$ is either purely imaginary or $0$ for all odd values of $n$." },
      { key: "c", text: "Determinant of $A$ is always a perfect square for all even values of $n$." },
      { key: "d", text: "Determinant of $A$ is always $0$ for all odd values of $n$." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "PDF states all four statements are true as properties of skew-Hermitian matrices. (Mathematical note: strictly, these exact statements apply to *real skew-symmetric* matrices — for skew-Hermitian matrices, $0$ can occur for even $n$ too, $|A|$ for odd $n$ need not be $0$, and $|A|$ for even $n$ is real but not necessarily a perfect square.)"
  },
  {
    id: 1164,
    displayId: "Q164",
    subject: "Linear Algebra",
    topic: "Eigenvalues & Eigenvectors",
    type: "MCQ",
    marks: 1,
    question: "If the characteristic equation of a $3 \\times 3$ matrix $A$ is $A^3 - 6A^2 + 9A - 14I = 0$, then the trace and determinant of $A$ are",
    options: [
      { key: "a", text: "$6, 14$" },
      { key: "b", text: "$-6, 14$" },
      { key: "c", text: "$6, -14$" },
      { key: "d", text: "$-6, -14$" }
    ],
    answer: "a",
    solution: "For $\\lambda^3 - 6\\lambda^2 + 9\\lambda - 14 = 0$: $\\operatorname{tr}(A) = \\text{sum of roots} = -(-6) = 6$, and $|A| = \\text{product of roots} = -(-14) = 14$."
  },
  {
    id: 1165,
    displayId: "Q165",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "MSQ",
    marks: 1,
    question: "Which of the following statements is/are true for all real symmetric matrices?",
    options: [
      { key: "a", text: "All the eigenvalues are positive." },
      { key: "b", text: "All the eigenvalues are real." },
      { key: "c", text: "Determinant of $A$ is real." },
      { key: "d", text: "Trace is always real." }
    ],
    answer: ["b", "c", "d"],
    solution: "A real symmetric matrix is Hermitian, so all its eigenvalues are real (not necessarily positive — e.g. $-I$). Therefore both determinant (product of eigenvalues) and trace (sum of eigenvalues) are real."
  },
  {
    id: 1166,
    displayId: "Q166",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "MSQ",
    marks: 1,
    question: "Which of the following statements is/are true?",
    options: [
      { key: "a", text: "All the eigenvalues of a Hermitian matrix are real." },
      { key: "b", text: "All the eigenvalues of a skew-Hermitian matrix are either purely imaginary or zero." },
      { key: "c", text: "All the eigenvalues of a skew-symmetric matrix are either purely imaginary or zero." },
      { key: "d", text: "Trace of a skew-Hermitian matrix is zero." }
    ],
    answer: ["a", "b", "c"],
    solution: "(a), (b), and (c) are standard spectral theorems. (d) False: diagonal entries of a skew-Hermitian matrix can be non-zero purely imaginary numbers, so the trace need not be zero."
  },
  {
    id: 1167,
    displayId: "Q167",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "MSQ",
    marks: 1,
    question: "Which of the following statements is/are true?",
    options: [
      { key: "a", text: "The eigenvalues of a unitary matrix are of unit modulus." },
      { key: "b", text: "The eigenvalues of an orthogonal matrix are of unit modulus." },
      { key: "c", text: "One of the eigenvalues of a square nilpotent matrix is always zero." },
      { key: "d", text: "Every eigenvalue of an idempotent matrix is either $0$ or $1$." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "All four are standard eigenvalue properties: unitary/orthogonal ($|\\lambda| = 1$), nilpotent ($\\lambda^k = 0 \\implies \\lambda = 0$), idempotent ($\\lambda^2 = \\lambda \\implies \\lambda \\in \\{0, 1\\}$)."
  },
  {
    id: 1168,
    displayId: "Q168",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "MSQ",
    marks: 1,
    question: "Which of the following statements is/are true?",
    options: [
      { key: "a", text: "If $2$ is an eigenvalue of matrix $A$ then there exists a non-zero vector $X$ such that $AX = 2X$." },
      { key: "b", text: "If there are $10$ distinct eigenvalues of matrix $A$ then there will be $10$ linearly independent eigenvectors." },
      { key: "c", text: "There always exists exactly one eigenvector corresponding to a particular eigenvalue of a matrix." },
      { key: "d", text: "If $X$ is an eigenvector of matrix $A$, then $X$ cannot correspond to more than one eigenvalue of $A$." }
    ],
    answer: ["a", "b", "d"],
    solution: "(a) True by definition. (b) True: eigenvectors corresponding to distinct eigenvalues are linearly independent. (c) False: any non-zero scalar multiple of an eigenvector is also an eigenvector (and repeated eigenvalues can have multiple LI eigenvectors). (d) True: if $AX = \\lambda_1 X = \\lambda_2 X$ with $X \\neq 0$, then $\\lambda_1 = \\lambda_2$."
  },
  {
    id: 1169,
    displayId: "Q169",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "MSQ",
    marks: 1,
    question: "If $[2\\;-1\\;3]^T$ is an eigenvector of matrix $A$ corresponding to the eigenvalue $2$, which of the following statements is/are true?",
    options: [
      { key: "a", text: "$[-4\\;2\\;-6]^T$ is also an eigenvector of $A$ corresponding to any other eigenvalue." },
      { key: "b", text: "$[-4\\;2\\;-6]^T$ is also an eigenvector of $A$ corresponding to the same eigenvalue $2$." },
      { key: "c", text: "$[-4\\;2\\;-6]^T$ cannot be an eigenvector of $A$ corresponding to any other eigenvalue." },
      { key: "d", text: "It may be possible that $[2\\;-1\\;3]^T$ is also an eigenvector of $A$ corresponding to another eigenvalue (say $3$)." }
    ],
    answer: ["b", "c"],
    solution: "If $AX = 2X$, then $A(-2X) = -2(AX) = 2(-2X)$. So $-2X = [-4\\;2\\;-6]^T$ is an eigenvector for the same eigenvalue $2$, and cannot correspond to any other eigenvalue."
  },
  {
    id: 1170,
    displayId: "Q170",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "MCQ",
    marks: 1,
    question: "The trace and determinant of a $2 \\times 2$ matrix are $2$ and $-48$, respectively. Its eigenvalues are",
    options: [
      { key: "a", text: "$6, 8$" },
      { key: "b", text: "$12, -4$" },
      { key: "c", text: "$-6, 8$" },
      { key: "d", text: "$-8, 6$" }
    ],
    answer: "c",
    solution: "$\\lambda_1 + \\lambda_2 = 2$ and $\\lambda_1\\lambda_2 = -48 \\implies \\lambda^2 - 2\\lambda - 48 = 0 \\implies (\\lambda - 8)(\\lambda + 6) = 0 \\implies \\lambda = -6, 8$."
  },
  {
    id: 1171,
    displayId: "Q171",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "If the eigenvalues of $A$ are $2, 4, 5$, what is the value of $\\operatorname{tr}(A) + |A|$?",
    answer: "51",
    solution: "$\\operatorname{tr}(A) = 2 + 4 + 5 = 11$ and $|A| = 2 \\times 4 \\times 5 = 40$. Sum $= 11 + 40 = 51$."
  },
  {
    id: 1172,
    displayId: "Q172",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "If the eigenvalues of $A$ are $2, 4, 5$, what is the value of $\\operatorname{tr}(A^{-1})$?",
    answer: "0.95",
    accept: ["0.95", "19/20"],
    solution: "Eigenvalues of $A^{-1}$ are $\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{5}$. Thus $\\operatorname{tr}(A^{-1}) = \\frac{10 + 5 + 4}{20} = \\frac{19}{20} = 0.95$."
  },
  {
    id: 1173,
    displayId: "Q173",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "If the eigenvalues of $A$ are $2, 4, 5$, what is the value of $|A^{-1}|$?",
    answer: "0.025",
    accept: ["0.025", "1/40"],
    solution: "$|A^{-1}| = \\frac{1}{2} \\times \\frac{1}{4} \\times \\frac{1}{5} = \\frac{1}{40} = 0.025$."
  },
  {
    id: 1174,
    displayId: "Q174",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "If the eigenvalues of $A$ are $2, 4, 5$, what is the value of $|5A^{-1}|$?",
    answer: "3.125",
    solution: "$|5A^{-1}| = 5^3 |A^{-1}| = 125 \\times 0.025 = 3.125$."
  },
  {
    id: 1175,
    displayId: "Q175",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "If the eigenvalues of $A$ are $2, 4, 5$, what is the value of $|5A|$?",
    answer: "5000",
    solution: "$|5A| = 5^3 |A| = 125 \\times 40 = 5000$."
  },
  {
    id: 1176,
    displayId: "Q176",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "If the eigenvalues of $A$ are $2, 4, 5$, what is the value of $\\operatorname{tr}(5A^{-1})$?",
    answer: "4.75",
    solution: "$\\operatorname{tr}(5A^{-1}) = 5\\,\\operatorname{tr}(A^{-1}) = 5 \\times 0.95 = 4.75$."
  },
  {
    id: 1177,
    displayId: "Q177",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "If the eigenvalues of $A$ are $2, 4, 5$, what is the value of $\\operatorname{tr}(5A)$?",
    answer: "55",
    solution: "$\\operatorname{tr}(5A) = 5\\,\\operatorname{tr}(A) = 5 \\times 11 = 55$."
  },
  {
    id: 1178,
    displayId: "Q178",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "If the eigenvalues of $A$ are $2, 4, 5$, what is the value of $\\operatorname{tr}(A^2)$?",
    answer: "45",
    solution: "Eigenvalues of $A^2$ are $2^2, 4^2, 5^2$. Thus $\\operatorname{tr}(A^2) = 4 + 16 + 25 = 45$."
  },
  {
    id: 1179,
    displayId: "Q179",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "If the eigenvalues of $A$ are $2, 4, 5$, what is the value of $|5A^2|$?",
    answer: "200000",
    solution: "$|5A^2| = 5^3 |A|^2 = 125 \\times 40^2 = 125 \\times 1600 = 200000$."
  },
  {
    id: 1180,
    displayId: "Q180",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "If the eigenvalues of $A$ are $2, 4, 5$, what is the value of $|\\operatorname{adj} A|$?",
    answer: "1600",
    solution: "$|\\operatorname{adj} A| = |A|^{n-1} = 40^{3-1} = 40^2 = 1600$."
  },
  {
    id: 1181,
    displayId: "Q181",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "If the eigenvalues of $A$ are $2, 4, 5$, what is the value of $|4(\\operatorname{adj} A^{-1})|$?",
    answer: "0.04",
    accept: ["0.04", "1/25"],
    solution: "$\\operatorname{adj}(A^{-1}) = |A^{-1}| A = \\frac{1}{40}A$. Thus $|4\\operatorname{adj}(A^{-1})| = \\left(\\frac{4}{40}\\right)^3 |A| = (0.1)^3 \\times 40 = 0.04$."
  },
  {
    id: 1182,
    displayId: "Q182",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "If the eigenvalues of $A$ are $2, 4, 5$, what is the value of $\\operatorname{tr}(\\operatorname{adj} A)$?",
    answer: "38",
    solution: "$\\operatorname{tr}(\\operatorname{adj} A) = \\operatorname{tr}(|A|A^{-1}) = 40\\,\\operatorname{tr}(A^{-1}) = 40 \\times 0.95 = 38$."
  },
  {
    id: 1183,
    displayId: "Q183",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "MSQ",
    marks: 1,
    question: "Which of the following sets of vectors is/are linearly dependent?",
    options: [
      { key: "a", text: "$\\{[1,1,1], [2,2,2], [3,3,3]\\}$" },
      { key: "b", text: "$\\{[0,1,0], [1,0,0], [1,1,0]\\}$" },
      { key: "c", text: "$\\{[2,4,8], [4,8,16], [0,3,1]\\}$" },
      { key: "d", text: "$\\{[1,2,3], [3,3,3], [4,5,6]\\}$" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "(a) $[1,1,1]+[2,2,2]-[3,3,3]=0$. (b) $[0,1,0]+[1,0,0]-[1,1,0]=0$. (c) $2[2,4,8]-[4,8,16]+0[0,3,1]=0$. (d) $[1,2,3]+[3,3,3]-[4,5,6]=0$. All four sets are linearly dependent."
  },
  {
    id: 1184,
    displayId: "Q184",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "MSQ",
    marks: 1,
    question: "Which of the following sets of vectors is/are linearly independent?",
    options: [
      { key: "a", text: "$\\left\\{\\begin{bmatrix} 2 \\\\ -1 \\\\ 3 \\end{bmatrix}, \\begin{bmatrix} 0 \\\\ 1 \\\\ 0 \\end{bmatrix}, \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\end{bmatrix}\\right\\}$" },
      { key: "b", text: "$\\left\\{\\begin{bmatrix} -3 \\\\ 0 \\\\ 2 \\end{bmatrix}, \\begin{bmatrix} 1 \\\\ 5 \\\\ 0 \\end{bmatrix}, \\begin{bmatrix} 0 \\\\ 4 \\\\ 5 \\end{bmatrix}\\right\\}$" },
      { key: "c", text: "$\\left\\{\\begin{bmatrix} 2 \\\\ 4 \\\\ 6 \\end{bmatrix}, \\begin{bmatrix} 5 \\\\ 10 \\\\ 15 \\end{bmatrix}, \\begin{bmatrix} 0 \\\\ 0 \\\\ 0 \\end{bmatrix}\\right\\}$" },
      { key: "d", text: "$\\left\\{\\begin{bmatrix} 2 \\\\ -1 \\\\ -3 \\end{bmatrix}, \\begin{bmatrix} 5 \\\\ 0 \\\\ -1 \\end{bmatrix}, \\begin{bmatrix} -3 \\\\ -1 \\\\ -2 \\end{bmatrix}\\right\\}$" }
    ],
    answer: ["a", "b"],
    solution: "(a) Determinant $= -3 \\neq 0$ (LI). (b) Determinant $= -3(25) - 1(10) = -85 \\neq 0$ (LI). (c) Contains the zero vector (LD). (d) $v_1 - v_2 - v_3 = 0$ (LD)."
  },
  {
    id: 1185,
    displayId: "Q185",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "In the LU decomposition of the matrix $\\begin{bmatrix} 3 & 4 \\\\ 1 & 2 \\end{bmatrix}$, if the diagonal elements of $L$ are both $1$, then the lower diagonal entry $u_{22}$ of $U$ is (up to two decimal digits):",
    answer: "0.67",
    accept: ["0.67", "0.66", "2/3"],
    solution: "$\\begin{bmatrix} 1 & 0 \\\\ l_{21} & 1 \\end{bmatrix}\\begin{bmatrix} u_{11} & u_{12} \\\\ 0 & u_{22} \\end{bmatrix} = \\begin{bmatrix} 3 & 4 \\\\ 1 & 2 \\end{bmatrix}$. We get $u_{11}=3, u_{12}=4, l_{21}=1/3$, and $u_{22} = 2 - \\frac{1}{3}(4) = \\frac{2}{3} \\approx 0.67$."
  },
  {
    id: 1186,
    displayId: "Q186",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "NAT",
    marks: 1,
    question: "In the LU decomposition of the matrix $\\begin{bmatrix} 3 & 4 \\\\ 1 & 2 \\end{bmatrix}$, if the diagonal elements of $U$ are both $1$, then the lower diagonal entry $l_{22}$ of $L$ is (up to two decimal digits):",
    answer: "0.67",
    accept: ["0.67", "0.66", "2/3"],
    solution: "$\\begin{bmatrix} l_{11} & 0 \\\\ l_{21} & l_{22} \\end{bmatrix}\\begin{bmatrix} 1 & u_{12} \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 3 & 4 \\\\ 1 & 2 \\end{bmatrix}$. We get $l_{11}=3, u_{12}=4/3, l_{21}=1$, and $l_{22} = 2 - 1(\\frac{4}{3}) = \\frac{2}{3} \\approx 0.67$."
  },
  {
    id: 1187,
    displayId: "Q187",
    subject: "Linear Algebra",
    topic: "Properties of Eigenvalues & Eigenvectors",
    type: "MSQ",
    marks: 1,
    question: "If the eigenvalues of matrix $A_{4\\times 4}$ are $1, 2, 3, 4$, then which of the following statements is/are true?",
    options: [
      { key: "a", text: "The matrix $A$ is invertible." },
      { key: "b", text: "The matrix $A$ is diagonalizable." },
      { key: "c", text: "The matrix $A$ has four linearly independent eigenvectors." },
      { key: "d", text: "Rank of $A$ is $4$." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "$|A| = 1\\times 2\\times 3\\times 4 = 24 \\neq 0$, so $A$ is invertible and $\\operatorname{rank}(A) = 4$. Since all $4$ eigenvalues are distinct, $A$ has $4$ linearly independent eigenvectors and is diagonalizable."
  }
];
