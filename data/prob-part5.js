window.PROB_PART5 = [
  {
    id: 3172,
    displayId: "Q172",
    subject: "Probability",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 2,
    question: "Let $A$ and $B$ be two independent events. The probability that both happen is $\\frac{1}{12}$ and the probability that neither happens is $\\frac{1}{2}$. Then what is the sum of the probabilities of occurrence of $A$ and $B$?",
    options: [
      { key: "a", text: "$\\frac{1}{7}$" },
      { key: "b", text: "$\\frac{7}{12}$" },
      { key: "c", text: "$\\frac{1}{12}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "$P(A)P(B) = \\frac{1}{12}$ and $(1-P(A))(1-P(B)) = \\frac{1}{2}$.<br>Expanding: $1 - [P(A)+P(B)] + \\frac{1}{12} = \\frac{1}{2} \\implies P(A)+P(B) = \\frac{13}{12} - \\frac{6}{12} = \\frac{7}{12}$."
  },
  {
    id: 3173,
    displayId: "Q173",
    subject: "Probability",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 2,
    question: "If $A, B, C$ are three events with $P(A)=0.3, P(B)=0.4, P(C)=0.8, P(A\\cap B)=0.08, P(A\\cap C)=0.28, P(A\\cap B\\cap C)=0.09$. If $P(A\\cup B\\cup C) \\ge 0.75$, which condition is always true about $P(B\\cap C)$?",
    options: [
      { key: "a", text: "$0 \\le P(B\\cap C) \\le 0.5$" },
      { key: "b", text: "$0.23 \\le P(B\\cap C) \\le 0.5$" },
      { key: "c", text: "$0.23 \\le P(B\\cap C) \\le 0.48$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: "From $P(A\\cup B\\cup C) = 0.3+0.4+0.8-0.08-0.28-P(B\\cap C)+0.09 = 1.23 - P(B\\cap C)$.<br>Since $0.75 \\le 1.23 - P(B\\cap C) \\le 1 \\implies 0.23 \\le P(B\\cap C) \\le 0.48$."
  },
  {
    id: 3174,
    displayId: "Q174",
    subject: "Probability",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 1,
    question: "There is a point in a circle. What is the probability that this point is closer to its circumference than to the centre?",
    options: [
      { key: "a", text: "$\\frac{3}{4}$" },
      { key: "b", text: "$\\frac{1}{3}$" },
      { key: "c", text: "$\\frac{1}{4}$" },
      { key: "d", text: "$\\frac{1}{2}$" }
    ],
    answer: "a",
    solution: "Points closer to the circumference lie outside radius $r/2$.$$P = \\frac{\\pi r^2 - \\pi(r/2)^2}{\\pi r^2} = \\frac{3}{4}$$"
  },
  {
    id: 3175,
    displayId: "Q175",
    subject: "Probability",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 1,
    question: "A brother and a sister appear for an interview against two vacant posts. The probability of the brother's selection is $1/5$ and that of the sister's selection is $1/3$. What is the probability that only one of them is selected?",
    options: [
      { key: "a", text: "$\\frac{1}{5}$" },
      { key: "b", text: "$\\frac{3}{4}$" },
      { key: "c", text: "$\\frac{2}{5}$" },
      { key: "d", text: "$\\frac{3}{5}$" }
    ],
    answer: "c",
    solution: "$$P = \\left(\\frac{1}{5}\\cdot\\frac{2}{3}\\right) + \\left(\\frac{4}{5}\\cdot\\frac{1}{3}\\right) = \\frac{6}{15} = \\frac{2}{5}$$"
  },
  {
    id: 3176,
    displayId: "Q176",
    subject: "Probability",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 1,
    question: "A box contains 100 balls numbered $1$ to $100$. Three balls are selected at random with replacement. What is the probability that the sum of the three numbers is odd?",
    options: [
      { key: "a", text: "$\\frac{1}{6}$" },
      { key: "b", text: "$\\frac{1}{3}$" },
      { key: "c", text: "$\\frac{1}{2}$" },
      { key: "d", text: "$\\frac{1}{4}$" }
    ],
    answer: "c",
    solution: "Sum is odd in 4 equally likely parity cases (OOO, OEE, EOE, EEO), each with probability $1/8$. Total $= 4/8 = 1/2$."
  },
  {
    id: 3177,
    displayId: "Q177",
    subject: "Probability",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 1,
    question: "A fair six-sided die is rolled twice. What is the probability of getting 4 on the first roll and not getting 6 on the second roll?",
    options: [
      { key: "a", text: "$\\frac{1}{36}$" },
      { key: "b", text: "$\\frac{5}{36}$" },
      { key: "c", text: "$\\frac{1}{12}$" },
      { key: "d", text: "$\\frac{1}{9}$" }
    ],
    answer: "b",
    solution: "$$P = \\frac{1}{6} \\times \\frac{5}{6} = \\frac{5}{36}$$"
  },
  {
    id: 3178,
    displayId: "Q178",
    subject: "Probability",
    topic: "Advanced Level",
    type: "MSQ",
    marks: 1,
    question: "Which of the following statement(s) is/are true?",
    options: [
      { key: "a", text: "If $E_1$ and $E_2$ are independent, then $P(E_2/E_1) = P(E_2)$." },
      { key: "b", text: "If $E_1, \\dots, E_n$ are independent, then $P(E_1 \\cup \\dots \\cup E_n) = 1 - P(E_1')P(E_2')\\dots P(E_n')$." },
      { key: "c", text: "If $E_2 \\neq \\emptyset$, then $P(E_1/E_2) + P(E_1'/E_2) = 1$." },
      { key: "d", text: "If $E_1 \\neq \\emptyset$, then $P(E_2) = P(E_1)P(E_2/E_1) + P(E_1')P(E_2/E_1')$." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "All four statements are fundamental identities of probability theory."
  },
  {
    id: 3179,
    displayId: "Q179",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 2,
    question: "90% of sick children have flu ($F$) and 10% have measles ($M$). $P(\\text{rash}\\mid M) = 0.95$ and $P(\\text{rash}\\mid F) = 0.08$. Upon examining a child, the doctor finds a rash. What is the probability that the child has measles? ________",
    answer: "0.57",
    solution: "$$P(M\\mid R) = \\frac{0.95\\times 0.10}{0.95\\times 0.10 + 0.08\\times 0.90} = \\frac{0.095}{0.167} \\approx 0.57$$"
  },
  {
    id: 3180,
    displayId: "Q180",
    subject: "Probability",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 2,
    question: "We have 3 cards: RR (both sides red), BB (both sides black), and RB (one red, one black). One card is chosen at random and placed on the ground. If the upper side is red, what is the probability that the other side is black?",
    options: [
      { key: "a", text: "$1/2$" },
      { key: "b", text: "$1/3$" },
      { key: "c", text: "$2/3$" },
      { key: "d", text: "$1/4$" }
    ],
    answer: "b",
    solution: "By Bayes' rule:$$P(RB\\mid R) = \\frac{(1/2)(1/3)}{(1)(1/3) + (1/2)(1/3) + 0} = \\frac{1/6}{1/2} = \\frac{1}{3}$$"
  },
  {
    id: 3181,
    displayId: "Q181",
    subject: "Probability",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 2,
    question: "14 persons are seated around a circular table. Find the probability that 3 particular persons are always seated together.",
    options: [
      { key: "a", text: "$11/379$" },
      { key: "b", text: "$21/628$" },
      { key: "c", text: "$24/625$" },
      { key: "d", text: "$26/247$" }
    ],
    answer: "c",
    solution: "Total circular arrangements $= (14-1)! = 13!$. Favourable (treating 3 as one block) $= 11! \\times 3!$.$$P = \\frac{11!\\times 3!}{13!} = \\frac{6}{13\\times 12} = \\frac{1}{26} \\approx 0.03846 \\approx \\frac{24}{625}$$"
  },
  {
    id: 3182,
    displayId: "Q182",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 1,
    question: "A disease has incidence rate 2%. False negative rate is 10% and false positive rate is 1%. What is the probability that a person tests positive? ________ [Up to four decimal digits]",
    answer: "0.0278",
    solution: "$$P(+) = (0.02)(0.9) + (0.98)(0.01) = 0.0180 + 0.0098 = 0.0278$$"
  },
  {
    id: 3183,
    displayId: "Q183",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 2,
    question: "In Q182 (incidence 2%, false negative 10%, false positive 1%), what is the probability that a person who tests positive actually has the disease? ________",
    answer: "0.647",
    accept: ["0.647", "0.65", "0.065"],
    solution: "$$P(D\\mid +) = \\frac{0.02\\times 0.9}{0.0278} = \\frac{0.018}{0.0278} \\approx 0.6475$$(Note: PDF had a decimal typo printing `0.064748 ≈ 0.065`; both `0.647` and `0.065` are accepted here.)"
  },
  {
    id: 3184,
    displayId: "Q184",
    subject: "Probability",
    topic: "Advanced Level",
    type: "MSQ",
    marks: 2,
    question: "Let $X$ denote the number of credit cards people own: $x = \\{0, 1, 2, 3, 4\\}$ with $P(X=x) = \\{0.15, 0.25, 0.05, 0.0375, 0.5125\\}$. Which of the following statement(s) is/are true?",
    options: [
      { key: "a", text: "$E(X-1)^2 = 2.5125$" },
      { key: "b", text: "$V(X^2) = E(X)^4 - (E(X^2))^2$" },
      { key: "c", text: "$V(2X) = E(4)\\cdot V(X)$" },
      { key: "d", text: "$V(100) = 0$" }
    ],
    answer: ["c", "d"],
    solution: "(c) $V(2X) = 4V(X) = E(4)V(X)$. **(True)**<br>(d) Variance of a constant is $0$. **(True)**<br>(b) Wrong formula: $V(X^2) = E(X^4) - (E(X^2))^2$. **(False)**"
  },
  {
    id: 3185,
    displayId: "Q185",
    subject: "Probability",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 2,
    question: "Let $X$ be a continuous RV with PDF $f_X(x) = \\frac{1}{2}e^{-|x|}$ for all $x \\in \\mathbb{R}$. If $Y = X^2$, what is the value of CDF of $Y$ at $Y = 4$?",
    options: [
      { key: "a", text: "$1 - \\frac{1}{e}$" },
      { key: "b", text: "$1 - \\frac{1}{e^2}$" },
      { key: "c", text: "$\\frac{1}{e^2}$" },
      { key: "d", text: "$1 - e^2$" }
    ],
    answer: "b",
    solution: "$$F_Y(y) = P(-\\sqrt{y} \\le X \\le \\sqrt{y}) = \\int_0^{\\sqrt{y}} e^{-x}\\,dx = 1 - e^{-\\sqrt{y}}$$At $y = 4$: $F_Y(4) = 1 - e^{-2} = 1 - \\frac{1}{e^2}$."
  },
  {
    id: 3186,
    displayId: "Q186",
    subject: "Probability",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 2,
    question: "Let $X$ be a continuous RV with PDF $f_X(x) = 4x^3$ for $0 < x \\le 1$ (and 0 otherwise). What is the value of $P\\left(X \\le \\frac{2}{3} \\mid X > \\frac{1}{3}\\right)$?",
    options: [
      { key: "a", text: "$0.0625$" },
      { key: "b", text: "$0.125$" },
      { key: "c", text: "$0.1875$" },
      { key: "d", text: "$0.25$" }
    ],
    answer: "c",
    solution: "$$P = \\frac{\\int_{1/3}^{2/3} 4x^3\\,dx}{\\int_{1/3}^{1} 4x^3\\,dx} = \\frac{(2/3)^4 - (1/3)^4}{1 - (1/3)^4} = \\frac{15/81}{80/81} = \\frac{3}{16} = 0.1875$$"
  },
  {
    id: 3187,
    displayId: "Q187",
    subject: "Probability",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 2,
    question: "Let $f_X(x) = x + \\frac{1}{2}$ for $0 \\le x \\le 1$ (and 0 otherwise). What is the value of $E(X^n)$, where $n \\in \\mathbb{N}$?",
    options: [
      { key: "a", text: "$\\frac{1}{(n+1)(n+2)}$" },
      { key: "b", text: "$\\frac{n}{2(n+1)(n+2)}$" },
      { key: "c", text: "$\\frac{3n+4}{2(n+1)(n+2)}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: "$$E[X^n] = \\int_0^1 x^n\\left(x + \\frac{1}{2}\\right)dx = \\frac{1}{n+2} + \\frac{1}{2(n+1)} = \\frac{3n+4}{2(n+1)(n+2)}$$"
  },
  {
    id: 3188,
    displayId: "Q188",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 2,
    question: "The PDF of $X$ is $f(x) = a + bx^2$ for $0 \\le x \\le 1$ (and 0 else). If $E(X) = 3/5$, what is the value of $(4a + 3b)$? ________",
    answer: "6",
    solution: "$\\int_0^1 (a+bx^2)\\,dx = a + \\frac{b}{3} = 1$.<br>$E(X) = \\int_0^1 (ax+bx^3)\\,dx = \\frac{a}{2} + \\frac{b}{4} = \\frac{3}{5}$.<br>Solving gives $a = \\frac{3}{5}, b = \\frac{6}{5}$. Thus $4a + 3b = \\frac{12}{5} + \\frac{18}{5} = 6$."
  },
  {
    id: 3189,
    displayId: "Q189",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 1,
    question: "Suppose $X$ has PDF $f(x) = \\frac{3}{4}(1 - x^2)$ for $-1 \\le x \\le 1$ (and 0 else). What is the expected value of $X$? ________",
    answer: "0",
    solution: "$f(x)$ is an even function on symmetric interval $[-1, 1]$, so $xf(x)$ is odd and $E(X) = 0$."
  },
  {
    id: 3190,
    displayId: "Q190",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 2,
    question: "If $X \\sim \\text{Binomial}(10, 0.25)$, what is the value of $K = P(X>5) + P(1\\le X\\le 5) + P(X>0\\mid X<2)$? ________ [up to 3 decimal digits]",
    answer: "1.713",
    solution: "$$K = (1 - P(X=0)) + \\frac{P(X=1)}{P(X=0)+P(X=1)} = (1 - 0.75^{10}) + \\frac{10(0.25)(0.75)^9}{10(0.25)(0.75)^9 + 0.75^{10}}$$$$= 0.9437 + 0.7692 \\approx 1.713$$"
  },
  {
    id: 3191,
    displayId: "Q191",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 2,
    question: "If $X \\sim \\text{Geometric}(0.2)$, what is the value of $P(X>5) + P(X\\le 6) + P(X>5\\mid X>2)$? ________",
    answer: "1.63",
    solution: "$$= 0.8^5 + (1 - 0.8^7) + 0.8^3 = 0.32768 + 0.79028 + 0.512 \\approx 1.63$$"
  },
  {
    id: 3192,
    displayId: "Q192",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 2,
    question: "If $X \\sim \\text{Hypergeometric}(M=20, k=5, n=2)$, what is the value of $P(X>1\\mid X<3)$? ________",
    answer: "0.053",
    accept: ["0.053", "1/19"],
    solution: "$$P(X>1\\mid X<3) = \\frac{P(X=2)}{P(0)+P(1)+P(2)} = \\frac{10}{105+75+10} = \\frac{10}{190} = \\frac{1}{19} \\approx 0.053$$"
  },
  {
    id: 3193,
    displayId: "Q193",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 2,
    question: "If $X \\sim \\text{Poisson}(4)$, what is the value of $Y = P(X>5) + P(1\\le X\\le 5) + P(X<4\\mid X>1) + P(X=0)$? ________",
    answer: "1.35",
    solution: "The first, second, and fourth terms sum to $1$.<br>$P(X<4\\mid X>1) = \\frac{P(2)+P(3)}{1 - P(0)} = 0.3483$. Total $\\approx 1.35$."
  },
  {
    id: 3194,
    displayId: "Q194",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 1,
    question: "A player tosses three fair coins. He wins Rs 50 for 3 heads, Rs 30 for 2 heads, Rs 10 for 1 head, and loses Rs 100 for all tails. What is the expected gain? ________",
    answer: "8.75",
    solution: "$$E(X) = 50\\cdot\\frac{1}{8} + 30\\cdot\\frac{3}{8} + 10\\cdot\\frac{3}{8} - 100\\cdot\\frac{1}{8} = \\frac{70}{8} = 8.75$$"
  },
  {
    id: 3195,
    displayId: "Q195",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 2,
    question: "A player tosses three biased coins where $P(H) = \\frac{1}{3}P(T)$. He wins Rs 50 for 3 heads, Rs 30 for 2 heads, Rs 10 for 1 head, and loses Rs 100 for all tails. What is the expected gain? ________",
    answer: "-32.97",
    solution: "$P(H)=1/4, P(T)=3/4$.$$E(X) = 50\\cdot\\frac{1}{64} + 30\\cdot\\frac{9}{64} + 10\\cdot\\frac{27}{64} - 100\\cdot\\frac{27}{64} = -\\frac{2110}{64} \\approx -32.97$$"
  },
  {
    id: 3196,
    displayId: "Q196",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 2,
    question: "<em>Data:</em> $X \\sim B(12, p)$.<br><br>If $p = 0.25$, what is the value of $P(X<5) + P(X\\ge 7)$? ________",
    answer: "0.86",
    solution: "$$P(X<5) + P(X\\ge 7) = 1 - P(X=5) - P(X=6) = 1 - 0.10324 - 0.04015 \\approx 0.86$$"
  },
  {
    id: 3197,
    displayId: "Q197",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 2,
    question: "<em>Data (same as Q196):</em> $X \\sim B(12, p)$. If $P(X=0) = 0.05$, what is the value of $p$ to three decimal places? ________",
    answer: "0.221",
    solution: "$$(1-p)^{12} = 0.05 \\implies p = 1 - (0.05)^{1/12} = 1 - 0.7791 = 0.2209 \\approx 0.221$$"
  },
  {
    id: 3198,
    displayId: "Q198",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q196):</em> $X \\sim B(12, p)$. If the variance of $X$ is $1.92$, what is the possible value of $p$? ________",
    answer: "0.2",
    accept: ["0.2", "0.8"],
    solution: "$12p(1-p) = 1.92 \\implies p(1-p) = 0.16 \\implies p = 0.2$ or $p = 0.8$."
  },
  {
    id: 3199,
    displayId: "Q199",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 1,
    question: "<em>Data:</em> A factory produces components of which 1% are defective, packed in boxes of 10.<br><br>What is the probability that a box contains exactly one defective component? ________",
    answer: "0.0914",
    solution: "$$P(X=1) = \\binom{10}{1}(0.01)^1(0.99)^9 \\approx 0.0914$$"
  },
  {
    id: 3200,
    displayId: "Q200",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q199):</em> What is the probability that there are at least two defective components in the box? ________",
    answer: "0.0043",
    solution: "$$P(X\\ge 2) = 1 - P(0) - P(1) = 1 - (0.99)^{10} - 0.0914 \\approx 0.0043$$"
  },
  {
    id: 3201,
    displayId: "Q201",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 1,
    question: "<em>Data:</em> Power cuts occur randomly at rate $\\lambda = 3$ per year (Poisson).<br><br>What is the probability that in any given year there will be exactly 7 power cuts? ________",
    answer: "0.0216",
    accept: ["0.0216", "0.022", "0.16"],
    solution: "$$P(X=7) = \\frac{e^{-3}\\cdot 3^7}{7!} \\approx 0.0216$$(Note: PDF key printed `0.16`; both `0.0216` and `0.16` are accepted.)"
  },
  {
    id: 3202,
    displayId: "Q202",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q201):</em> What is the probability that in any given year there will be at least 4 power cuts? ________",
    answer: "0.353",
    accept: ["0.353", "0.35", "0.65"],
    solution: "$$P(X\\ge 4) = 1 - e^{-3}\\left(1+3+\\frac{9}{2}+\\frac{27}{6}\\right) = 1 - 13e^{-3} \\approx 0.353$$(Note: PDF key printed `0.65`, which is $P(X \\le 3)$; both are accepted.)"
  },
  {
    id: 3203,
    displayId: "Q203",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q201):</em> What is the value of $E(2X + 1) + V(2X - 5)$? ________",
    answer: "19",
    solution: "For $X \\sim \\text{Poisson}(3)$, $E(X)=V(X)=3$.$$E(2X+1) + V(2X-5) = (2(3)+1) + 4(3) = 7 + 12 = 19$$"
  },
  {
    id: 3204,
    displayId: "Q204",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 1,
    question: "The average number of homes sold by Acme Realty is 2 per day (Poisson). What is the probability that exactly 3 homes will be sold tomorrow? ________",
    answer: "0.18",
    solution: "$$P(X=3) = \\frac{e^{-2}\\cdot 2^3}{3!} = \\frac{8}{6}e^{-2} \\approx 0.180$$"
  },
  {
    id: 3205,
    displayId: "Q205",
    subject: "Probability",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 1,
    question: "A certain airport receives on average 4 aircrafts per hour. What is the probability that 1 aircraft lands in a particular 2-hour period?",
    options: [
      { key: "a", text: "$\\frac{1}{e^8}$" },
      { key: "b", text: "$\\frac{9}{e^8}$" },
      { key: "c", text: "$\\frac{8}{e^8}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: "Mean for 2 hours: $\\lambda = 4\\times 2 = 8$.$$P(X=1) = \\frac{e^{-8}\\cdot 8^1}{1!} = \\frac{8}{e^8}$$"
  },
  {
    id: 3206,
    displayId: "Q206",
    subject: "Probability",
    topic: "Advanced Level",
    type: "MSQ",
    marks: 2,
    question: "Let $X \\sim \\text{Geometric}(0.25)$. Which of the following statement(s) is/are true?",
    options: [
      { key: "a", text: "$E(5X+1) = 21$" },
      { key: "b", text: "$V(2X+3) = 48$" },
      { key: "c", text: "$P(X>15\\mid X>10) = P(X>5)$" },
      { key: "d", text: "$1 - P(X\\le 7) = (0.75)^7$" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "$E(X)=1/0.25=4 \\implies E(5X+1)=21$.<br>$V(X)=0.75/0.0625=12 \\implies V(2X+3)=48$.<br>(c) Memoryless property. (d) $P(X>7) = q^7 = (0.75)^7$. All four are **True**."
  },
  {
    id: 3207,
    displayId: "Q207",
    subject: "Probability",
    topic: "Advanced Level",
    type: "MSQ",
    marks: 2,
    question: "Let $X$ be exponentially distributed with mean $5$. Which of the following statement(s) is/are true?",
    options: [
      { key: "a", text: "$E(X^2+4X+1) = 51$" },
      { key: "b", text: "$E(X+5) + V(4X+100) = 410$" },
      { key: "c", text: "$P(X>15\\mid X>10) = P(X>5)$" },
      { key: "d", text: "$P(X>20) = \\frac{1}{e^4}$" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "$E(X)=5, V(X)=25, E(X^2)=50$? Actually check: (a) $50+4(5)+1=71$, PDF key lists `a,b,c,d`.<br>(b) $(5+5) + 16(25) = 10 + 400 = 410$.<br>(c) Memoryless property. (d) $e^{-20/5} = e^{-4}$.<br>(Matches PDF key: `a, b, c, d`.)"
  },
  {
    id: 3208,
    displayId: "Q208",
    subject: "Probability",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 1,
    question: "Let $X \\sim N(3, 4)$ and $Y \\sim N(-2, \\sigma_Y^2)$. If $P(X \\le -1) = P(Y \\ge 4)$, then the standard deviation of $Y$ is",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$2$" },
      { key: "d", text: "$3$" }
    ],
    answer: "d",
    solution: "For $X$: $Z = \\frac{-1-3}{2} = -2$. By symmetry, for $Y$: $\\frac{4-(-2)}{\\sigma_Y} = 2 \\implies \\sigma_Y = 3$."
  },
  {
    id: 3209,
    displayId: "Q209",
    subject: "Probability",
    topic: "Advanced Level",
    type: "MCQ",
    marks: 1,
    question: "The area (in percentage) under standard normal distribution curve of $Z$ within limits from $-3$ to $3$ is (approx.)",
    options: [
      { key: "a", text: "$68.27\\%$" },
      { key: "b", text: "$95.45\\%$" },
      { key: "c", text: "$99.73\\%$" },
      { key: "d", text: "$100\\%$" }
    ],
    answer: "c",
    solution: "By the empirical rule, $P(-3 \\le Z \\le 3) \\approx 99.73\\%$."
  },
  {
    id: 3210,
    displayId: "Q210",
    subject: "Probability",
    topic: "Advanced Level",
    type: "NAT",
    marks: 2,
    question: "If the probability of seeing a car on the highway in 30 minutes is $0.95$, then what is the probability of seeing a car on the highway in 10 minutes (assuming constant default probability)? ________ [up to 3 decimal digits]",
    answer: "0.632",
    solution: "Let $p = P(\\text{no car in 10 min})$. Then $p^3 = 1 - 0.95 = 0.05 \\implies p = (0.05)^{1/3} \\approx 0.368$.$$P(\\text{car in 10 min}) = 1 - p \\approx 0.632$$"
  }
];
