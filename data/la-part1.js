window.LA_PART1 = [
  {
    id: 1001,
    displayId: "Q1",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MSQ",
    marks: 1,
    question: "Let $A$ be a matrix of order $m \\times n$. Which of the following statements is/are always true?",
    options: [
      { key: "a", text: "The total number of elements in $A$ is $m \\times n$." },
      { key: "b", text: "$m$ and $n$ are positive integers." },
      { key: "c", text: "$m \\times n$ is always a composite integer." },
      { key: "d", text: "$m$ and $n$ are relatively prime to each other." }
    ],
    answer: ["a", "b"],
    solution: "(a) True: an $m \\times n$ matrix has $mn$ elements. (b) True: rows and columns must be positive integers. (c) False: a $5 \\times 1$ matrix has 5 (prime) elements. (d) False: a $5 \\times 25$ matrix exists, and $\\gcd(5,25)=5\\neq 1$."
  },
  {
    id: 1002,
    displayId: "Q2",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MSQ",
    marks: 1,
    question: "Let $A$ be a matrix of order $m \\times n$ and $a_{ij}$ represent the element in the $i^{\\text{th}}$ row and $j^{\\text{th}}$ column of $A$. Which of the following condition(s) must be true?",
    options: [
      { key: "a", text: "$1 \\le i \\le m$ and $1 \\le j \\le n$" },
      { key: "b", text: "$\\forall i\\,\\forall j\\;(a_{ij} \\in \\mathbb{Z})$; where $\\mathbb{Z}$ represents the set of integers." },
      { key: "c", text: "$\\forall i\\,\\forall j\\;(a_{ij} \\in \\mathbb{R})$; where $\\mathbb{R}$ represents the set of real numbers." },
      { key: "d", text: "$\\forall i\\,\\forall j\\;(a_{ij} \\in \\mathbb{C})$; where $\\mathbb{C}$ represents the set of complex numbers." }
    ],
    answer: ["a", "d"],
    solution: "(a) True: row index $i$ runs from $1$ to $m$ and column index $j$ runs from $1$ to $n$. (b), (c) False: matrix entries can be non-integers or complex numbers. (d) True: every real or integer entry is also in $\\mathbb{C}$."
  },
  {
    id: 1003,
    displayId: "Q3",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "NAT",
    marks: 1,
    question: "How many different matrices are possible with $120$ elements if all the elements are ones?",
    answer: "16",
    solution: "Since all elements are identical (1s), the number of distinct matrices equals the number of possible orders $(m \\times n)$ with $mn = 120$, i.e., the total number of divisors of $120$. Since $120 = 2^3 \\times 3^1 \\times 5^1$, divisors $= (3+1)(1+1)(1+1) = 4 \\times 2 \\times 2 = 16$."
  },
  {
    id: 1004,
    displayId: "Q4",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "NAT",
    marks: 1,
    question: "Total number of possible matrices of order $3 \\times 3$ with each entry $0$ or $1$ is",
    answer: "512",
    solution: "There are $3 \\times 3 = 9$ entries, each with $2$ choices ($0$ or $1$). Total matrices $= 2^{9} = 512$."
  },
  {
    id: 1005,
    displayId: "Q5",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "NAT",
    marks: 1,
    question: "If you have to construct a matrix with $252$ elements, then how many different orders are possible?",
    answer: "18",
    solution: "Find the total number of positive divisors of $252 = 2^2 \\times 3^2 \\times 7^1$: $(2+1)(2+1)(1+1) = 3 \\times 3 \\times 2 = 18$."
  },
  {
    id: 1006,
    displayId: "Q6",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "NAT",
    marks: 1,
    question: "Let there be $50$ different elements $(1, 2, 3, \\dots, 50)$. What is the total number of possible orders of matrices which can be formed using these elements?",
    answer: "6",
    solution: "Prime factorization of $50 = 2^1 \\times 5^2$. Total number of divisors (possible orders) $= (1+1)(2+1) = 2 \\times 3 = 6$."
  },
  {
    id: 1007,
    displayId: "Q7",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "NAT",
    marks: 1,
    question: "Let there be $10$ different elements $(1, 2, 3, \\dots, 10)$. What is the total number of matrices which can be formed using these elements (repetition not allowed)? (Give exact value.)",
    answer: "14515200",
    accept: ["4 × 10!", "4*10!", "14515200"],
    solution: "Possible orders with $10$ elements: $(1\\times 10)$, $(10\\times 1)$, $(2\\times 5)$, $(5\\times 2)$ — total $4$ orders. For each order there are $10!$ arrangements. Total matrices $= 4 \\times 10! = 4 \\times 3628800 = 14515200$."
  },
  {
    id: 1008,
    displayId: "Q8",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "NAT",
    marks: 1,
    question: "For a $10 \\times 10$ matrix $A = [a_{ij}]$ whose elements are given by $a_{ij} = i + j$, where $1 \\le i \\le 10$ and $1 \\le j \\le 10$, what is the value of $\\sum_{i=1}^{10} \\sum_{j=1}^{10} a_{ij}$?",
    answer: "1100",
    solution: "$$\\sum_{i=1}^{10}\\sum_{j=1}^{10}(i+j) = 10\\sum_{i=1}^{10} i + 10\\sum_{j=1}^{10} j = 20 \\times \\frac{10\\times 11}{2} = 20 \\times 55 = 1100$$"
  },
  {
    id: 1009,
    displayId: "Q9",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "NAT",
    marks: 1,
    question: "Consider the following equation: $$\\begin{bmatrix} x + y + z \\\\ x + z \\\\ y + z \\end{bmatrix} = \\begin{bmatrix} 9 \\\\ 5 \\\\ 7 \\end{bmatrix}$$ What is the value of $x - y + z$?",
    answer: "1",
    solution: "Equating entries: $x+y+z=9$, $x+z=5$, $y+z=7$. Substituting $x+z=5$ gives $y=4$. Then $z=7-4=3$ and $x=5-3=2$. Thus $x-y+z = 2-4+3 = 1$."
  },
  {
    id: 1010,
    displayId: "Q10",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "NAT",
    marks: 1,
    question: "If matrix $A = \\begin{bmatrix} 1 & -1 \\\\ -1 & 1 \\end{bmatrix}$ and $A^2 = kA$, then what is the value of $k$?",
    answer: "2",
    solution: "$$A^2 = \\begin{bmatrix} 1 & -1 \\\\ -1 & 1 \\end{bmatrix}\\begin{bmatrix} 1 & -1 \\\\ -1 & 1 \\end{bmatrix} = \\begin{bmatrix} 2 & -2 \\\\ -2 & 2 \\end{bmatrix} = 2A$$ Comparing with $A^2 = kA$, we get $k = 2$."
  },
  {
    id: 1011,
    displayId: "Q11",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MSQ",
    marks: 1,
    question: "If $A$ is a matrix of order $m \\times n$, then which of the following statements is/are **False**?",
    options: [
      { key: "a", text: "If $A$ is a horizontal matrix then $m \\times n = m$." },
      { key: "b", text: "If $A$ is a vertical matrix then $m \\times n = n$." },
      { key: "c", text: "If $m \\times n = m$ then $A$ is a horizontal matrix." },
      { key: "d", text: "If $m \\times n = n$ then $A$ is a vertical matrix." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "(a) False: a $2\\times 5$ matrix is horizontal ($m<n$), yet $2\\times 5 \\neq 2$. (b) False: a $5\\times 2$ matrix is vertical ($m>n$), yet $5\\times 2 \\neq 2$. (c) False: $mn=m \\implies n=1$, which is a column (vertical) matrix, not horizontal. (d) False: $mn=n \\implies m=1$, which is a row (horizontal) matrix, not vertical. (Note: the PDF answer key lists C, D due to a handwritten slip confusing row/column matrices.)"
  },
  {
    id: 1012,
    displayId: "Q12",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MSQ",
    marks: 1,
    question: "If $A$ is a matrix of order $m \\times n$, then which of the following statements is/are true?",
    options: [
      { key: "a", text: "If $n = m$ then $A$ is called a square matrix." },
      { key: "b", text: "If $n < m$ then $A$ is called a vertical matrix." },
      { key: "c", text: "If $n > m$ then $A$ is called a horizontal matrix." },
      { key: "d", text: "The minimum value of $m \\times n$ is neither a prime nor a composite number." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "(a) True by definition. (b) True: more rows than columns ($m>n$) gives a vertical matrix. (c) True: more columns than rows ($n>m$) gives a horizontal matrix. (d) True: minimum $m=1, n=1 \\implies mn=1$, which is neither prime nor composite."
  },
  {
    id: 1013,
    displayId: "Q13",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MSQ",
    marks: 1,
    question: "Consider the matrix $A = \\begin{bmatrix} a & 0 & 0 \\\\ 0 & b & e \\\\ 0 & d & c \\end{bmatrix}$. Which of the following statements is/are true?",
    options: [
      { key: "a", text: "If $d = e = 0$ then $A$ is a diagonal matrix." },
      { key: "b", text: "If $d = e = 0$ and $a = b = c$ then $A$ is a scalar matrix." },
      { key: "c", text: "If $d = 0$ and $e \\neq 0$, then $A$ is an upper triangular matrix." },
      { key: "d", text: "If $e = 0$ and $d \\neq 0$, then $A$ is a lower triangular matrix." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "When $d=e=0$, all off-diagonal entries are zero, so $A$ is diagonal (and scalar if $a=b=c$). When $d=0, e\\neq 0$, all entries below the main diagonal are zero (upper triangular). When $e=0, d\\neq 0$, all entries above the main diagonal are zero (lower triangular)."
  },
  {
    id: 1014,
    displayId: "Q14",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "NAT",
    marks: 1,
    question: "How many of the following types of matrix are always square?\n\ni. Identity Matrix\nii. Upper Triangular Matrix\niii. Null Matrix\niv. Lower Triangular Matrix\nv. Singular Matrix",
    answer: "4",
    solution: "Identity, upper triangular, lower triangular, and singular matrices (since determinant is only defined for square matrices) are always square. A null matrix can be rectangular. Therefore, $4$ types are always square."
  },
  {
    id: 1015,
    displayId: "Q15",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MSQ",
    marks: 1,
    question: "Consider the two matrices $A = \\begin{bmatrix} 20 & 0 & 0 \\\\ 0 & 10 & 0 \\\\ 0 & 0 & 5 \\end{bmatrix}$ and $B = \\begin{bmatrix} 5 & 0 & 0 \\\\ 0 & 10 & 0 \\\\ 0 & 0 & 20 \\end{bmatrix}$. Which of the following statements is/are true?",
    options: [
      { key: "a", text: "$(5A + 7B)$ is a diagonal matrix." },
      { key: "b", text: "$2AB$ is a diagonal matrix." },
      { key: "c", text: "$AB$ is a scalar matrix." },
      { key: "d", text: "$AB = BA$." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "Sum and product of diagonal matrices of the same order are diagonal and commute ($AB = BA$). Here $AB = \\operatorname{diag}(100, 100, 100) = 100I$, which is both diagonal and scalar. All four statements are true."
  },
  {
    id: 1016,
    displayId: "Q16",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MSQ",
    marks: 1,
    question: "Which of the following statements is/are true about a square matrix $A$ of order $n$?",
    options: [
      { key: "a", text: "If all the elements of the matrix $A$ are zeroes then $A$ is a diagonal matrix." },
      { key: "b", text: "If $A$ is a diagonal matrix then $A$ is a scalar matrix." },
      { key: "c", text: "If $A$ is a scalar matrix then $A$ is a diagonal matrix." },
      { key: "d", text: "If $A$ is a scalar matrix with scalar value one then $A$ is an identity matrix." }
    ],
    answer: ["a", "c", "d"],
    solution: "(a) True: all square null matrices have zero off-diagonal entries, hence are diagonal. (b) False: diagonal entries need not be equal. (c) True: scalar matrices are special diagonal matrices. (d) True: $1\\cdot I_n = I_n$."
  },
  {
    id: 1017,
    displayId: "Q17",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MSQ",
    marks: 1,
    question: "Which of the following statements is/are true about a square matrix $A$ of order $n$?",
    options: [
      { key: "a", text: "If $A$ is a scalar matrix of order $n$ with scalar value $p$, then trace of $A$ is $n \\times p$." },
      { key: "b", text: "If $A$ is an identity matrix of order $n$ then trace of $A$ is $n$." },
      { key: "c", text: "If the trace of a diagonal matrix $A$ is $n$ then $A$ is an identity matrix." },
      { key: "d", text: "If the trace of a scalar matrix $A$ is $n$ then $A$ is an identity matrix." }
    ],
    answer: ["a", "b", "d"],
    solution: "(a) True: $\\operatorname{tr}(pI_n) = \\sum_{i=1}^{n} p = np$. (b) True: $\\operatorname{tr}(I_n) = n$. (c) False: e.g. $\\operatorname{diag}(0, 0, \\dots, n)$ has trace $n$ but is not $I_n$. (d) True: for a scalar matrix $pI_n$, $np = n \\implies p = 1 \\implies A = I_n$."
  },
  {
    id: 1018,
    displayId: "Q18",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MCQ",
    marks: 1,
    question: "If $A$ is a diagonal matrix of order $n$ and its diagonal elements are defined by $d_i = 6i^2 - 2i + 1$ for $1 \\le i \\le n$, then the trace of $A$ is equal to",
    options: [
      { key: "a", text: "$2n^2 + 2n + 1$" },
      { key: "b", text: "$2n^3 + 2n^2 + 1$" },
      { key: "c", text: "$2n^3 + 2n^2 + n$" },
      { key: "d", text: "$2n^3 + 2n^2 + 2n$" }
    ],
    answer: "c",
    solution: "$$\\operatorname{tr}(A) = \\sum_{i=1}^n (6i^2 - 2i + 1) = 6\\cdot\\frac{n(n+1)(2n+1)}{6} - 2\\cdot\\frac{n(n+1)}{2} + n$$$$= n(n+1)(2n+1 - 1) + n = n(2n^2 + 2n + 1) = 2n^3 + 2n^2 + n$$"
  },
  {
    id: 1019,
    displayId: "Q19",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "NAT",
    marks: 1,
    question: "Suppose your matrix contains only five numbers $0, 1, 2, 3$ and $4$. How many lower triangular matrices of order $3$ are possible? [Assume diagonal elements are non-zero.]",
    answer: "8000",
    solution: "In a $3 \\times 3$ lower triangular matrix, the $3$ entries above the diagonal must be $0$. The $3$ diagonal entries are non-zero ($4$ choices each) and the $3$ entries below the diagonal have $5$ choices each. Required ways $= 4^3 \\times 5^3 = 64 \\times 125 = 8000$."
  },
  {
    id: 1020,
    displayId: "Q20",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MCQ",
    marks: 1,
    question: "Minimum number of zeroes in an upper triangular matrix of order $n$ is",
    options: [
      { key: "a", text: "$n^2 - \\frac{n}{2}$" },
      { key: "b", text: "$\\frac{n^2}{2}$" },
      { key: "c", text: "$\\frac{n^2 - n}{2}$" },
      { key: "d", text: "$\\frac{n^2 + n}{2}$" }
    ],
    answer: "c",
    solution: "In an upper triangular matrix of order $n$, all entries strictly below the main diagonal must be $0$: $0 + 1 + 2 + \\dots + (n-1) = \\frac{n(n-1)}{2} = \\frac{n^2 - n}{2}$."
  },
  {
    id: 1021,
    displayId: "Q21",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MCQ",
    marks: 1,
    question: "Maximum number of distinct entries in an upper triangular matrix of order $n$ is",
    options: [
      { key: "a", text: "$n^2 - \\frac{n}{2} + 1$" },
      { key: "b", text: "$\\frac{n^2 + n}{2}$" },
      { key: "c", text: "$\\frac{n^2 - n}{2} + 1$" },
      { key: "d", text: "$\\frac{n^2 + n}{2} + 1$" }
    ],
    answer: "d",
    solution: "There are $1 + 2 + \\dots + n = \\frac{n(n+1)}{2} = \\frac{n^2 + n}{2}$ entries on and above the diagonal (all can be distinct non-zero values), plus $1$ distinct value ($0$) below the diagonal. Total $= \\frac{n^2 + n}{2} + 1$."
  },
  {
    id: 1022,
    displayId: "Q22",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "NAT",
    marks: 1,
    question: "Let $A = \\begin{bmatrix} 2 & 4 \\\\ 3 & -5 \\\\ 6 & -1 \\end{bmatrix}$, $B = \\begin{bmatrix} p & 3 \\\\ -1 & q \\\\ u & 1 \\end{bmatrix}$, and $C = \\begin{bmatrix} 5 & r \\\\ s & 3 \\\\ 0 & t \\end{bmatrix}$. If $A + B - 2C = 0$, what is the value of $p + q + r + s - t - u$?",
    answer: "29.5",
    solution: "Equating entries of $A + B = 2C$: $p-8=0 \\Rightarrow p=8$; $7-2r=0 \\Rightarrow r=3.5$; $2-2s=0 \\Rightarrow s=1$; $q-11=0 \\Rightarrow q=11$; $6+u=0 \\Rightarrow u=-6$; $-2t=0 \\Rightarrow t=0$. Thus $p+q+r+s-t-u = 8+11+3.5+1-0-(-6) = 29.5$."
  },
  {
    id: 1023,
    displayId: "Q23",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MCQ",
    marks: 2,
    question: "If $A = \\begin{bmatrix} 0 & -\\tan\\frac{x}{2} \\\\ \\tan\\frac{x}{2} & 0 \\end{bmatrix}$, then $(I - A)\\begin{bmatrix} \\cos x & -\\sin x \\\\ \\sin x & \\cos x \\end{bmatrix}$ is equal to",
    options: [
      { key: "a", text: "$I + 2A$" },
      { key: "b", text: "$I - A$" },
      { key: "c", text: "$I + A$" },
      { key: "d", text: "$A^2$" }
    ],
    answer: "c",
    solution: "Let $t = \\tan(x/2)$. Then $\\cos x = \\frac{1-t^2}{1+t^2}$ and $\\sin x = \\frac{2t}{1+t^2}$. Multiplying $\\begin{bmatrix} 1 & t \\\\ -t & 1 \\end{bmatrix} \\frac{1}{1+t^2}\\begin{bmatrix} 1-t^2 & -2t \\\\ 2t & 1-t^2 \\end{bmatrix}$ gives $\\frac{1}{1+t^2}\\begin{bmatrix} 1+t^2 & -t(1+t^2) \\\\ t(1+t^2) & 1+t^2 \\end{bmatrix} = \\begin{bmatrix} 1 & -t \\\\ t & 1 \\end{bmatrix} = I + A$."
  },
  {
    id: 1024,
    displayId: "Q24",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "NAT",
    marks: 1,
    question: "Consider the equation $$\\begin{bmatrix} 1 & x & 1 \\end{bmatrix} \\begin{bmatrix} 1 & 3 & 2 \\\\ 0 & 5 & 1 \\\\ 0 & 3 & 2 \\end{bmatrix} \\begin{bmatrix} 1 \\\\ 1 \\\\ x \\end{bmatrix} = 0$$ If the roots of the equation are $p$ and $q$, then $p + q$ is equal to",
    answer: "-9",
    solution: "First product: $\\begin{bmatrix} 1 & 6+5x & 4+x \\end{bmatrix}$. Multiplying by $\\begin{bmatrix} 1 \\\\ 1 \\\\ x \\end{bmatrix}$ gives $1 + 6 + 5x + 4x + x^2 = 0 \\implies x^2 + 9x + 7 = 0$. Sum of roots $p + q = -9$."
  },
  {
    id: 1025,
    displayId: "Q25",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MCQ",
    marks: 1,
    question: "If $A = \\begin{bmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 1 \\\\ p & q & r \\end{bmatrix}$, then $qA + rA^2$ is equal to",
    options: [
      { key: "a", text: "$A^3 + pI$" },
      { key: "b", text: "$A^3 - pI$" },
      { key: "c", text: "$A^3$" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: "Characteristic equation $|A - \\lambda I| = 0$ gives $-\\lambda^3 + r\\lambda^2 + q\\lambda + p = 0$. By Cayley-Hamilton theorem, $A^3 - rA^2 - qA - pI = 0 \\implies qA + rA^2 = A^3 - pI$."
  },
  {
    id: 1026,
    displayId: "Q26",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MSQ",
    marks: 1,
    question: "Let $A$ and $B$ be two matrices. Which of the following statements is/are always true?",
    options: [
      { key: "a", text: "$AB \\neq BA$" },
      { key: "b", text: "$(AB = AC) \\implies (B = C)$" },
      { key: "c", text: "If $AB = O$ (null matrix) then either $A = O$ or $B = O$." },
      { key: "d", text: "$A(B + C) = AB + AC$" }
    ],
    answer: ["d"],
    solution: "(a) False: matrix multiplication can commute in special cases (e.g., $AI = IA$). (b) False: fails if $A$ is singular or zero. (c) False: e.g. $\\begin{bmatrix}1 & 1\\end{bmatrix}\\begin{bmatrix}1 \\\\ -1\\end{bmatrix} = [0]$. (d) True: matrix multiplication distributes over addition."
  },
  {
    id: 1027,
    displayId: "Q27",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MCQ",
    marks: 1,
    question: "Consider the matrices $A_{2\\times 3}, B_{4\\times 3}, C_{5\\times 2}, D_{3\\times 4}$ and $E_{4\\times 5}$. The order of $[D^T B^T]^T \\cdot E \\cdot (CA)$ will be",
    options: [
      { key: "a", text: "$4 \\times 2$" },
      { key: "b", text: "$4 \\times 3$" },
      { key: "c", text: "$5 \\times 2$" },
      { key: "d", text: "$5 \\times 3$" }
    ],
    answer: "b",
    solution: "$D^T$ is $4\\times 3$, $B^T$ is $3\\times 4 \\implies D^T B^T$ is $4\\times 4 \\implies (D^T B^T)^T$ is $4\\times 4$. Also $CA$ is $(5\\times 2)(2\\times 3) = 5\\times 3$. So $(4\\times 4)(4\\times 5)(5\\times 3) = 4\\times 3$."
  },
  {
    id: 1028,
    displayId: "Q28",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "NAT",
    marks: 1,
    question: "There are three matrices $P_{4\\times 2}, Q_{2\\times 5}$ and $R_{5\\times 7}$. The minimum number of scalar multiplications required to compute the matrix $PQR$ is",
    answer: "126",
    solution: "Case I: $(PQ)R = (4\\times 2\\times 5) + (4\\times 5\\times 7) = 40 + 140 = 180$. Case II: $P(QR) = (2\\times 5\\times 7) + (4\\times 2\\times 7) = 70 + 56 = 126$. Minimum is $126$."
  },
  {
    id: 1029,
    displayId: "Q29",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MSQ",
    marks: 1,
    question: "Let $A$ and $B$ be two matrices of order $m \\times n$ and $q \\times p$, respectively. Which of the following statements is/are true?",
    options: [
      { key: "a", text: "$AB$ exists when $n = q$." },
      { key: "b", text: "If $m = p = n = q$ then $AB$ and $BA$ both exist." },
      { key: "c", text: "$AB$ and $BA$ both exist if and only if $A$ and $B$ are square matrices of the same order." },
      { key: "d", text: "$AB$ and $BA$ both exist $\\iff m = p$ and $n = q$." }
    ],
    answer: ["a", "b", "d"],
    solution: "(a) True: inner dimensions match ($n=q$). (b) True: square matrices of same order always allow both products. (c) False: e.g. $A_{2\\times 3}$ and $B_{3\\times 2}$ are non-square yet both $AB$ ($2\\times 2$) and $BA$ ($3\\times 3$) exist. (d) True: $AB$ requires $n=q$ and $BA$ requires $p=m$."
  },
  {
    id: 1030,
    displayId: "Q30",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MSQ",
    marks: 1,
    question: "Which of the following matrices is/are idempotent ($A^2 = A$)?",
    options: [
      { key: "a", text: "$\\begin{bmatrix} 2 & -2 & -4 \\\\ -1 & 3 & 4 \\\\ 1 & -2 & -3 \\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix} 4 & 3 & 3 \\\\ -1 & 0 & -1 \\\\ -4 & -4 & -3 \\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix} 2 & -2 & 4 \\\\ -1 & 3 & 4 \\\\ 1 & -2 & -3 \\end{bmatrix}$" },
      { key: "d", text: "$\\begin{bmatrix} -5 & -8 & 0 \\\\ 3 & 5 & 0 \\\\ 1 & 2 & -1 \\end{bmatrix}$" }
    ],
    answer: ["a"],
    solution: "For (a), $A^2 = A$ (all 9 entries match). For (b), $(B^2)_{11} = 1 \\neq 4$. For (c), $(C^2)_{11} = 10 \\neq 2$. For (d), $(D^2)_{11} = 1 \\neq -5$. Only (a) is idempotent."
  },
  {
    id: 1031,
    displayId: "Q31",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MSQ",
    marks: 1,
    question: "Which of the following matrices is/are involutory ($A^2 = I$)?",
    options: [
      { key: "a", text: "$\\begin{bmatrix} 1 & -2 & -4 \\\\ -1 & 0 & 4 \\\\ 1 & -2 & 0 \\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix} 4 & 3 & 3 \\\\ -1 & 0 & -1 \\\\ -4 & -4 & -3 \\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix} 2 & -2 & 4 \\\\ 0 & 3 & 4 \\\\ 0 & -2 & -3 \\end{bmatrix}$" },
      { key: "d", text: "$\\begin{bmatrix} -5 & -8 & 0 \\\\ 3 & 5 & 0 \\\\ 1 & 2 & -1 \\end{bmatrix}$" }
    ],
    answer: ["b", "d"],
    solution: "Checking $A^2 = I$: (a) $(A^2)_{11} = -1 \\neq 1$. (b) $B^2 = I_3$. (c) $(C^2)_{11} = 4 \\neq 1$. (d) $D^2 = I_3$. Thus (b) and (d) are involutory."
  },
  {
    id: 1032,
    displayId: "Q32",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "NAT",
    marks: 1,
    question: "If the matrix $A = \\begin{bmatrix} 1 & 1 & 3 \\\\ 5 & 2 & 6 \\\\ -2 & -1 & -3 \\end{bmatrix}$ is nilpotent, what is the index (class) of $A$?",
    answer: "3",
    solution: "$$A^2 = \\begin{bmatrix} 0 & 0 & 0 \\\\ 3 & 3 & 9 \\\\ -1 & -1 & -3 \\end{bmatrix} \\neq O, \\quad A^3 = A^2 A = \\begin{bmatrix} 0 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix} = O$$ Hence the nilpotency index is $3$."
  },
  {
    id: 1033,
    displayId: "Q33",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MSQ",
    marks: 1,
    question: "If $A$ is a periodic matrix with period $4$, then which of the following statements is/are true?",
    options: [
      { key: "a", text: "$A^4 = A$" },
      { key: "b", text: "$A^2 = A^{10}$" },
      { key: "c", text: "$A^5 = A^{25}$" },
      { key: "d", text: "$A^4 = A^{1000}$" }
    ],
    answer: ["b", "c", "d"],
    solution: "Period $4$ means $A^{4+1} = A$, i.e. $A^5 = A$. (a) False. (b) True: $A^{10} = A^5\\cdot A^5 = A\\cdot A = A^2$. (c) True: $A^{25} = (A^5)^5 = A^5$. (d) True: $A^{1000} = (A^5)^{200} = A^{200} = A^{40} = A^8 = A^5\\cdot A^3 = A^4$."
  },
  {
    id: 1034,
    displayId: "Q34",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MSQ",
    marks: 1,
    question: "Which of the following statements is/are true?",
    options: [
      { key: "a", text: "For any square matrix $A$, $2(A + A^T)^T$ is a symmetric matrix." },
      { key: "b", text: "For any square matrix $A$, $\\frac{1}{2}(A - A^T)^T$ is a skew-symmetric matrix." },
      { key: "c", text: "If $A$ and $B$ are two symmetric matrices then $A + B$ is also a symmetric matrix." },
      { key: "d", text: "If $A$ and $B$ are two symmetric matrices and $AB$ exists then $AB$ is also a symmetric matrix." }
    ],
    answer: ["a", "b", "c"],
    solution: "(a) True: $[2(A+A^T)^T]^T = 2(A+A^T) = 2(A+A^T)^T$. (b) True: $[\\frac{1}{2}(A-A^T)^T]^T = \\frac{1}{2}(A-A^T) = -\\frac{1}{2}(A-A^T)^T$. (c) True: $(A+B)^T = A^T+B^T = A+B$. (d) False: $(AB)^T = B^T A^T = BA$, which equals $AB$ only if $A$ and $B$ commute."
  },
  {
    id: 1035,
    displayId: "Q35",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MSQ",
    marks: 1,
    question: "Let $A$ be a square matrix of order $n$. Which of the following statements is/are true?",
    options: [
      { key: "a", text: "If $A^T = A$ then $A$ is a symmetric matrix." },
      { key: "b", text: "If $A^T = -A$ then $A$ is a skew-symmetric matrix." },
      { key: "c", text: "If $A^T = A^{-1}$ then $A$ is an orthogonal matrix." },
      { key: "d", text: "The determinant of an orthogonal matrix always has a modulus of $1$." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "All four are standard definitions/properties: symmetric ($A^T=A$), skew-symmetric ($A^T=-A$), orthogonal ($A^T=A^{-1}$, hence $|A|^2 = 1 \\implies ||A|| = 1$)."
  },
  {
    id: 1036,
    displayId: "Q36",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MSQ",
    marks: 1,
    question: "Let $A^T$ represent the transpose of $A$, $\\bar{A}$ the conjugate of $A$, and $A^\\theta$ the conjugate transpose of $A$. Which of the following statements is/are true?",
    options: [
      { key: "a", text: "$(AB)^T = (BA)^T$" },
      { key: "b", text: "$(AB)^\\theta = (BA)^\\theta$" },
      { key: "c", text: "$\\overline{AB} = \\bar{B}\\bar{A}$" },
      { key: "d", text: "$\\overline{AB} = \\bar{A}\\bar{B}$" }
    ],
    answer: ["d"],
    solution: "Since $(AB)^T = B^T A^T$ and $(AB)^\\theta = B^\\theta A^\\theta$, options (a), (b), and (c) are false in general. Complex conjugation preserves product order: $\\overline{AB} = \\bar{A}\\bar{B}$."
  },
  {
    id: 1037,
    displayId: "Q37",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MSQ",
    marks: 1,
    question: "If $A = \\begin{bmatrix} \\cos x & -\\sin x \\\\ \\sin x & \\cos x \\end{bmatrix}$, then for what value(s) of $x$ is $A$ an identity matrix?",
    options: [
      { key: "a", text: "$90^\\circ$" },
      { key: "b", text: "$180^\\circ$" },
      { key: "c", text: "$360^\\circ$" },
      { key: "d", text: "$0^\\circ$" }
    ],
    answer: ["c", "d"],
    solution: "For $A = I$, we need $\\cos x = 1$ and $\\sin x = 0$, which holds for $x = 2n\\pi$, i.e. $0^\\circ, 360^\\circ, \\dots$"
  },
  {
    id: 1038,
    displayId: "Q38",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MCQ",
    marks: 1,
    question: "If $A = \\begin{bmatrix} \\cos x & -\\sin x \\\\ \\sin x & \\cos x \\end{bmatrix}$ and $A + A^T = I$, then the value of $x$ is",
    options: [
      { key: "a", text: "$\\frac{\\pi}{6}$" },
      { key: "b", text: "$\\frac{\\pi}{3}$" },
      { key: "c", text: "$\\pi$" },
      { key: "d", text: "$\\frac{3\\pi}{2}$" }
    ],
    answer: "b",
    solution: "$A + A^T = \\begin{bmatrix} 2\\cos x & 0 \\\\ 0 & 2\\cos x \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} \\implies \\cos x = \\frac{1}{2} \\implies x = \\frac{\\pi}{3}$."
  },
  {
    id: 1039,
    displayId: "Q39",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MCQ",
    marks: 1,
    question: "If $A = \\begin{bmatrix} i & 2i-1 & 2 \\\\ 2+i & 5 & 2i \\\\ -i+1 & -2i & 3-i \\end{bmatrix}$, then the conjugate matrix $\\bar{A}$ is equal to",
    options: [
      { key: "a", text: "$\\begin{bmatrix} -i & 2i+1 & 2 \\\\ 2-i & 5 & -2i \\\\ -i-1 & 2i & 3+i \\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix} -i & -2i-1 & 2 \\\\ 2-i & 5 & -2i \\\\ i+1 & -2i & 3+i \\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix} -i & 2i+1 & -2 \\\\ 2-i & -5 & -2i \\\\ -i-1 & 2i & 3+i \\end{bmatrix}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "d",
    solution: "Taking the complex conjugate of every entry ($a+ib \\to a-ib$): $$\\bar{A} = \\begin{bmatrix} -i & -2i-1 & 2 \\\\ 2-i & 5 & -2i \\\\ i+1 & 2i & 3+i \\end{bmatrix}$$ Option (b) has $-2i$ instead of $+2i$ in the $(3,2)$ entry, so the exact answer is (d) None of these."
  },
  {
    id: 1040,
    displayId: "Q40",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MCQ",
    marks: 1,
    question: "If $A = \\begin{bmatrix} i & 2i-1 & 2 \\\\ 2+i & 5 & 2i \\\\ -i+1 & -2i & 3-i \\end{bmatrix}$, then the conjugate transpose $A^\\theta$ is equal to",
    options: [
      { key: "a", text: "$\\begin{bmatrix} i & 2i-1 & -i+1 \\\\ 2i-1 & 5 & -2i \\\\ 2 & -2i & 3-i \\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix} i & 2i-1 & 2 \\\\ 2+i & 5 & 2i \\\\ -i+1 & -2i & 3-i \\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix} -i & 2-i & i+1 \\\\ -2i-1 & 5 & 2i \\\\ 2 & -2i & 3+i \\end{bmatrix}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: "First conjugate: $\\bar{A} = \\begin{bmatrix} -i & -2i-1 & 2 \\\\ 2-i & 5 & -2i \\\\ i+1 & 2i & 3+i \\end{bmatrix}$. Taking the transpose gives $A^\\theta = (\\bar{A})^T = \\begin{bmatrix} -i & 2-i & i+1 \\\\ -2i-1 & 5 & 2i \\\\ 2 & -2i & 3+i \\end{bmatrix}$."
  },
  {
    id: 1041,
    displayId: "Q41",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MSQ",
    marks: 1,
    question: "Which of the following matrices is/are Hermitian ($A^\\theta = A$)?",
    options: [
      { key: "a", text: "$\\begin{bmatrix} 2 & i-1 & -i+1 \\\\ -i-1 & 2i & 0 \\\\ i+1 & 0 & -1 \\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix} 2 & i-1 & -i+1 \\\\ -i-1 & 2 & -2i \\\\ i+1 & 2i & -1 \\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix} 0 & i & 2-i \\\\ -i & 0 & i+1 \\\\ 2+i & -i+1 & 0 \\end{bmatrix}$" },
      { key: "d", text: "$\\begin{bmatrix} 1 & i & 2-i \\\\ -i & 1 & i+1 \\\\ 2+i & -i+1 & 1 \\end{bmatrix}$" }
    ],
    answer: ["b", "c", "d"],
    solution: "A Hermitian matrix has real diagonal entries and satisfies $a_{ji} = \\overline{a_{ij}}$. (a) fails because $a_{22} = 2i$ is not real. (b), (c), and (d) satisfy all conditions."
  },
  {
    id: 1042,
    displayId: "Q42",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MSQ",
    marks: 1,
    question: "Which of the following matrices is/are skew-Hermitian ($A^\\theta = -A$)?",
    options: [
      { key: "a", text: "$\\begin{bmatrix} 0 & i & 2i \\\\ i & 0 & i/2 \\\\ 2i & i/2 & 0 \\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix} 0 & 1 & 2 \\\\ -1 & 0 & 3 \\\\ -2 & -3 & 0 \\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix} 0 & i-1 & 2-i \\\\ i+1 & 0 & i \\\\ -(2+i) & i & 0 \\end{bmatrix}$" },
      { key: "d", text: "$\\begin{bmatrix} 0 & -(5+i) & i/2 \\\\ 5-i & 2i & 1 \\\\ i/2 & -1 & -i \\end{bmatrix}$" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "A skew-Hermitian matrix has diagonal entries that are either $0$ or purely imaginary, and satisfies $a_{ji} = -\\overline{a_{ij}}$. Checking each pair $(i,j)$ confirms all four matrices (a), (b), (c), and (d) satisfy $A^\\theta = -A$. (Note: the PDF checks a, b, and d and skips c.)"
  },
  {
    id: 1043,
    displayId: "Q43",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MCQ",
    marks: 1,
    question: "If $A$ is a skew-symmetric matrix, then:\n(i) $A^{2k}$ is always symmetric where $k$ is any positive integer.\n(ii) $A^{2k+1}$ is always skew-symmetric where $k$ is any positive integer.",
    options: [
      { key: "a", text: "(i) only" },
      { key: "b", text: "(ii) only" },
      { key: "c", text: "Both" },
      { key: "d", text: "Neither (i) nor (ii)" }
    ],
    answer: "c",
    solution: "Since $A^T = -A$: $(A^{2k})^T = (A^T)^{2k} = (-A)^{2k} = A^{2k}$ (symmetric), and $(A^{2k+1})^T = (A^T)^{2k+1} = (-A)^{2k+1} = -A^{2k+1}$ (skew-symmetric). Both statements are true."
  },
  {
    id: 1044,
    displayId: "Q44",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MCQ",
    marks: 2,
    question: "Let $A$ be a skew-symmetric matrix of order $n$, and $B = (I - A)(I + A)^{-1}$, where $I$ is the identity matrix of order $n$. Then $B$ is",
    options: [
      { key: "a", text: "Idempotent matrix" },
      { key: "b", text: "Symmetric matrix" },
      { key: "c", text: "Orthogonal matrix" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: "Since $A^T = -A$, $B^T = ((I+A)^{-1})^T(I-A)^T = (I-A)^{-1}(I+A)$. Because $(I-A)$ and $(I+A)$ commute, $(I-A)^{-1}(I+A) = (I+A)(I-A)^{-1} = B^{-1}$. Thus $B^T = B^{-1}$, so $B$ is orthogonal."
  },
  {
    id: 1045,
    displayId: "Q45",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MCQ",
    marks: 1,
    question: "Maximum number of distinct entries in a skew-symmetric matrix of order $n \\times n$ is",
    options: [
      { key: "a", text: "$\\frac{n(n-1)}{2} + 1$" },
      { key: "b", text: "$n(n-1)$" },
      { key: "c", text: "$n(n-1) + 1$" },
      { key: "d", text: "$\\frac{n(n+1)}{2} + 1$" }
    ],
    answer: "c",
    solution: "All $n$ diagonal entries are $0$ ($1$ distinct value). All remaining $n^2 - n = n(n-1)$ off-diagonal entries can be distinct (using $\\pm x$ pairs for non-zero $x$). Total $= n(n-1) + 1$."
  },
  {
    id: 1046,
    displayId: "Q46",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MCQ",
    marks: 2,
    question: "Consider the matrix $A = \\begin{bmatrix} 0 & 2\\beta & \\gamma \\\\ \\alpha & \\beta & -\\gamma \\\\ \\alpha & -\\beta & \\gamma \\end{bmatrix}$. If $\\alpha, \\beta, \\gamma$ are positive real numbers (PDF prints 'integers') and $A$ is orthogonal, what is the value of $\\alpha\\beta\\gamma$?",
    options: [
      { key: "a", text: "$\\frac{1}{2}$" },
      { key: "b", text: "$\\frac{1}{3}$" },
      { key: "c", text: "$\\frac{5}{6}$" },
      { key: "d", text: "$\\frac{1}{6}$" }
    ],
    answer: "d",
    solution: "From $AA^T = I$: $4\\beta^2 + \\gamma^2 = 1$, $2\\beta^2 - \\gamma^2 = 0$, and $\\alpha^2 + \\beta^2 + \\gamma^2 = 1$. Solving gives $\\beta = \\frac{1}{\\sqrt{6}}$, $\\gamma = \\frac{1}{\\sqrt{3}}$, $\\alpha = \\frac{1}{\\sqrt{2}}$. Hence $\\alpha\\beta\\gamma = \\frac{1}{\\sqrt{36}} = \\frac{1}{6}$."
  },
  {
    id: 1047,
    displayId: "Q47",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "MCQ",
    marks: 1,
    question: "A real $2 \\times 2$ matrix $M$ such that $M^2 = \\begin{bmatrix} -1 & 0 \\\\ 0 & -1-\\epsilon \\end{bmatrix}$",
    options: [
      { key: "a", text: "exists for all $\\epsilon > 0$" },
      { key: "b", text: "does not exist for any $\\epsilon > 0$" },
      { key: "c", text: "exists for some $\\epsilon > 0$" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: "If $\\lambda_1, \\lambda_2$ are the eigenvalues of $M$, then $\\lambda_1^2, \\lambda_2^2$ are $-1$ and $-1-\\epsilon$, so the eigenvalues of $M$ are purely imaginary with distinct moduli ($1$ and $\\sqrt{1+\\epsilon}$). A real $2\\times 2$ matrix cannot have two non-real eigenvalues that are not complex conjugates. Hence no such real matrix exists for any $\\epsilon > 0$."
  },
  {
    id: 1048,
    displayId: "Q48",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "NAT",
    marks: 1,
    question: "Let $A = \\begin{bmatrix} \\omega & 0 \\\\ 0 & \\omega \\end{bmatrix}$, where $\\omega$ is a cube root of unity. If $A = kA^{70}$, then $k$ is equal to",
    answer: "1",
    solution: "$A^{70} = \\begin{bmatrix} \\omega^{70} & 0 \\\\ 0 & \\omega^{70} \\end{bmatrix} = \\begin{bmatrix} (\\omega^3)^{23}\\omega & 0 \\\\ 0 & (\\omega^3)^{23}\\omega \\end{bmatrix} = \\begin{bmatrix} \\omega & 0 \\\\ 0 & \\omega \\end{bmatrix} = A$. Therefore $k = 1$."
  },
  {
    id: 1049,
    displayId: "Q49",
    subject: "Linear Algebra",
    topic: "Matrices & Types",
    type: "NAT",
    marks: 1,
    question: "If all the entries of a square matrix of order $2$ belong to $\\{0, 1\\}$, then the number of possible matrices that can commute with $\\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$ is",
    answer: "4",
    solution: "Let $B = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$. $AB = BA$ gives $\\begin{bmatrix} a+c & b+d \\\\ c & d \\end{bmatrix} = \\begin{bmatrix} a & a+b \\\\ c & c+d \\end{bmatrix}$, so $c = 0$ and $a = d$. With $a(=d) \\in \\{0,1\\}$ and $b \\in \\{0,1\\}$, there are $2 \\times 2 = 4$ such matrices."
  }
];
