window.PROB_PART3 = [
  {
    id: 3082,
    displayId: "Q82",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 1,
    question: "Consider a random experiment: “Tossing a fair coin four times”. Let $X$ be a random variable denoting the number of heads. What is the cardinality of the range space of $X$ ($R_X$)? ________",
    answer: "5",
    solution: "$R_X = \\{0, 1, 2, 3, 4\\}$, so $|R_X| = 5$."
  },
  {
    id: 3083,
    displayId: "Q83",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 1,
    question: "<em>Data:</em> Discrete RV $X$ with PMF: $x \\in \\{0,1,2,3,5,6\\}$ with $P(X=x) = \\{1/2, 1/4, 1/8, 1/16, 1/32, 1/32\\}$.<br><br>What is the value of $P(X = 2.5)$? ________",
    answer: "0",
    solution: "Since $X$ is discrete and $2.5$ is not in its range space, $P(X = 2.5) = 0$."
  },
  {
    id: 3084,
    displayId: "Q84",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q83):</em> What is the value of $P(X \\le 2)$? ________",
    answer: "0.875",
    accept: ["0.875", "7/8"],
    solution: "$$P(X \\le 2) = P(0)+P(1)+P(2) = \\frac{1}{2}+\\frac{1}{4}+\\frac{1}{8} = \\frac{7}{8} = 0.875$$"
  },
  {
    id: 3085,
    displayId: "Q85",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "MCQ",
    marks: 1,
    question: "<em>Data (same as Q83):</em> What is the value of $E(X)$?",
    options: [
      { key: "a", text: "$\\frac{34}{32}$" },
      { key: "b", text: "$\\frac{33}{32}$" },
      { key: "c", text: "$1$" },
      { key: "d", text: "none" }
    ],
    answer: "b",
    solution: "$$E(X) = 0\\cdot\\frac{1}{2}+1\\cdot\\frac{1}{4}+2\\cdot\\frac{1}{8}+3\\cdot\\frac{1}{16}+5\\cdot\\frac{1}{32}+6\\cdot\\frac{1}{32} = \\frac{8+8+6+5+6}{32} = \\frac{33}{32}$$"
  },
  {
    id: 3086,
    displayId: "Q86",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "MCQ",
    marks: 2,
    question: "<em>Data (same as Q83):</em> What is the value of $V(X)$?",
    options: [
      { key: "a", text: "$\\frac{35}{16}$" },
      { key: "b", text: "$\\frac{33}{32}$" },
      { key: "c", text: "$\\frac{103}{32}$" },
      { key: "d", text: "none" }
    ],
    answer: "d",
    solution: "$$E(X^2) = 0+\\frac{1}{4}+\\frac{4}{8}+\\frac{9}{16}+\\frac{25}{32}+\\frac{36}{32} = \\frac{103}{32}$$$$V(X) = \\frac{103}{32} - \\left(\\frac{33}{32}\\right)^2 = \\frac{3296-1089}{1024} = \\frac{2207}{1024} \\approx 2.155$$Hence **none**."
  },
  {
    id: 3087,
    displayId: "Q87",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q83):</em> What is the value of $E(32X + 3)$? ________",
    answer: "35",
    solution: "$$E(32X+3) = 32E(X)+3 = 32\\left(\\frac{33}{32}\\right)+3 = 35$$"
  },
  {
    id: 3088,
    displayId: "Q88",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 2,
    question: "<em>Data (same as Q83):</em> What is the value of $V(8X - 4)$? ________",
    answer: "137.94",
    accept: ["137.94", "137.9375", "137.938", "2207/16"],
    solution: "$$V(8X-4) = 64V(X) = 64\\cdot\\frac{2207}{1024} = \\frac{2207}{16} = 137.9375 \\approx 137.94$$"
  },
  {
    id: 3089,
    displayId: "Q89",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 2,
    question: "<em>Data (same as Q83):</em> If $F(X)$ represents the cumulative distribution function (CDF), what is the value of $F(1) + F(2) + F(3) - F(4) + F(7) - F(8)$? ________ [Up to three decimal digits]",
    answer: "1.625",
    accept: ["1.625", "13/8"],
    solution: "Since $F(3)=F(4)$ and $F(7)=F(8)$, the expression simplifies to $F(1)+F(2) = \\frac{3}{4} + \\frac{7}{8} = \\frac{13}{8} = 1.625$."
  },
  {
    id: 3090,
    displayId: "Q90",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q83):</em> What is the value of $SD(X)$? ________ [Up to three decimal digits]",
    answer: "1.468",
    solution: "$$SD(X) = \\sqrt{V(X)} = \\sqrt{2.15527} \\approx 1.468$$"
  },
  {
    id: 3091,
    displayId: "Q91",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q83):</em> What is the value of $E(5)$? ________",
    answer: "5",
    solution: "For any constant $c$, $E(c) = c$. Therefore $E(5) = 5$."
  },
  {
    id: 3092,
    displayId: "Q92",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "MSQ",
    marks: 1,
    question: "If $X$ and $Y$ are independent random variables then which of the following statement(s) is/are true?",
    options: [
      { key: "a", text: "$E(2X + 3Y) = 2E(X) + 3E(Y)$" },
      { key: "b", text: "$V(2X + 3Y) = 4V(X) + 9V(Y)$" },
      { key: "c", text: "$\\text{Covariance}(X, Y) = 0$" },
      { key: "d", text: "$E(X/Y) = E(X)$" }
    ],
    answer: ["a", "b", "c"],
    solution: "(a) Linearity of expectation. **(True)**<br>(b) For independent $X, Y$, $V(aX+bY) = a^2V(X)+b^2V(Y)$. **(True)**<br>(c) Independent RVs have zero covariance. **(True)**<br>(d) $E(X/Y) = E(X)E(1/Y) \\neq E(X)$ in general. **(False)**"
  },
  {
    id: 3093,
    displayId: "Q93",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "MSQ",
    marks: 1,
    question: "Let $X$ be a discrete random variable with support $x = \\{-1, 1, 0, 2, 3\\}$. Which of the following PMF table(s) is/are <strong>not</strong> valid?",
    options: [
      { key: "a", text: "$P_X: 0.2, 0.03, 0.05, 0.02, 0.7$" },
      { key: "b", text: "$P_X: 0.2, 0.08, -0.05, 0.07, 0.7$" },
      { key: "c", text: "$P_X: 0.2, 0.03, 0.15, 0.02, 0.7$" },
      { key: "d", text: "$P_X: 0, 0, 0, 0.03, 0.07$" }
    ],
    answer: ["b", "c", "d"],
    solution: "(a) $\\sum p_i = 1$, all $\\ge 0$. Valid.<br>(b) Contains negative probability $-0.05$. **Invalid.**<br>(c) $\\sum p_i = 1.1 > 1$. **Invalid.**<br>(d) $\\sum p_i = 0.1 \\neq 1$. **Invalid.**"
  },
  {
    id: 3094,
    displayId: "Q94",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 1,
    question: "<em>Data:</em> PMF of $X$: $x = \\{-3, -1, 1, 3, 5, 7\\}$ with $P(X=x) = \\{k, 2k, k/2, 3k/2, 3k, 2k\\}$.<br><br>What is the value of $k$? ________",
    answer: "0.1",
    solution: "$$\\sum p_i = k + 2k + \\frac{k}{2} + \\frac{3k}{2} + 3k + 2k = 10k = 1 \\implies k = 0.1$$"
  },
  {
    id: 3095,
    displayId: "Q95",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q94):</em> What is the value of $P(X < 4) + P(X \\ge 5) + P(3 < X \\le 6)$? ________",
    answer: "1.3",
    solution: "$P(X<4) + P(X\\ge 5) = 1$, and $P(3 < X \\le 6) = P(X=5) = 3k = 0.3$. Total $= 1.3$."
  },
  {
    id: 3096,
    displayId: "Q96",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q94):</em> What is the smallest value of $x$ for which $P(X \\le x) \\ge 0.5$? ________",
    answer: "3",
    solution: "$P(X\\le 1) = 3.5k = 0.35 < 0.5$. $P(X\\le 3) = 5k = 0.5 \\ge 0.5$. So smallest $x = 3$."
  },
  {
    id: 3097,
    displayId: "Q97",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 2,
    question: "<em>Data (same as Q94):</em> What is the value of variance of $X$? ________",
    answer: "11.39",
    solution: "$$E(X) = (-3-2+0.5+4.5+15+14)k = 29k = 2.9$$$$E(X^2) = (9+2+0.5+13.5+75+98)k = 198k = 19.8$$$$V(X) = 19.8 - (2.9)^2 = 19.8 - 8.41 = 11.39$$"
  },
  {
    id: 3098,
    displayId: "Q98",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q94):</em> What is the value of CDF $F(X = 4)$? ________",
    answer: "0.5",
    solution: "$$F(4) = P(-3)+P(-1)+P(1)+P(3) = 5k = 0.5$$"
  },
  {
    id: 3099,
    displayId: "Q99",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 1,
    question: "A random variable $X$ has $E(X) = 5$ and $E(X^2) = 9$. What is the value of $V(2X - 1) + SD(X)$? ________",
    answer: "68",
    solution: "Using the PDF's note $|E(X^2) - (E(X))^2| = |9 - 25| = 16$, $SD(X) = 4$. Then $V(2X-1)+SD(X) = 4(16)+4 = 68$. (Note: Mathematically $E(X^2) \\ge (E(X))^2$ is required for a real RV.)"
  },
  {
    id: 3100,
    displayId: "Q100",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 1,
    question: "If the variance for random variable $X$ is $289$, then $X$ has a standard deviation equal to ________.",
    answer: "17",
    solution: "$$SD(X) = \\sqrt{289} = 17$$"
  },
  {
    id: 3101,
    displayId: "Q101",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 1,
    question: "A random variable $X$ has possible values $\\{-2, 0, 2\\}$, all equally likely ($p = 1/3$). What is the value of $E(2X^3)$? ________",
    answer: "0",
    solution: "$$E(2X^3) = 2\\left[(-2)^3\\cdot\\frac{1}{3} + 0^3\\cdot\\frac{1}{3} + 2^3\\cdot\\frac{1}{3}\\right] = 0$$"
  },
  {
    id: 3102,
    displayId: "Q102",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 1,
    question: "What is the expected value of the number on a fair die when it is rolled one time? ________",
    answer: "3.5",
    solution: "$$E(X) = \\frac{1+2+3+4+5+6}{6} = \\frac{21}{6} = 3.5$$"
  },
  {
    id: 3103,
    displayId: "Q103",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 2,
    question: "Let $X$ be a continuous random variable with PDF $f_X(x) = \\begin{cases} k(x+2), & -2 \\le x \\le 2 \\\\ 0, & \\text{otherwise} \\end{cases}$. What is the value of $P(0 < X < 1)$? ________ [Round off up to four decimal digits]",
    answer: "0.3125",
    solution: "$\\int_{-2}^2 k(x+2)\\,dx = k\\left[\\frac{x^2}{2}+2x\\right]_{-2}^2 = 8k = 1 \\implies k = \\frac{1}{8}$.$$P(0 < X < 1) = \\frac{1}{8}\\int_0^1 (x+2)\\,dx = \\frac{1}{8}\\left(\\frac{1}{2}+2\\right) = \\frac{5}{16} = 0.3125$$"
  },
  {
    id: 3104,
    displayId: "Q104",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 1,
    question: "<em>Data:</em> $f_X(x) = \\begin{cases} kx^2, & -2 \\le x \\le 2 \\\\ 0, & \\text{otherwise} \\end{cases}$.<br><br>What is the value of $k$? ________ [Up to four decimal digits]",
    answer: "0.1875",
    accept: ["0.1875", "3/16"],
    solution: "$$\\int_{-2}^2 kx^2\\,dx = \\frac{k}{3}[x^3]_{-2}^2 = \\frac{16k}{3} = 1 \\implies k = \\frac{3}{16} = 0.1875$$"
  },
  {
    id: 3105,
    displayId: "Q105",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q104):</em> What is the value of $E(2X + 1)$? ________ [Up to three decimal digits]",
    answer: "1",
    solution: "By symmetry, $E(X) = \\int_{-2}^2 kx^3\\,dx = 0$. Therefore $E(2X+1) = 2(0)+1 = 1$."
  },
  {
    id: 3106,
    displayId: "Q106",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 2,
    question: "<em>Data (same as Q104):</em> What is the value of $V(2X + 10)$? ________ [Up to three decimal digits]",
    answer: "9.6",
    solution: "$$E(X^2) = k\\int_{-2}^2 x^4\\,dx = \\frac{3}{16}\\cdot\\frac{64}{5} = 2.4$$$$V(X) = 2.4 - 0 = 2.4 \\implies V(2X+10) = 4V(X) = 9.6$$"
  },
  {
    id: 3107,
    displayId: "Q107",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q104):</em> What is the value of $P(X > 1)$? ________ [Up to four decimal digits]",
    answer: "0.4375",
    accept: ["0.4375", "7/16"],
    solution: "$$P(X > 1) = \\frac{3}{16}\\int_1^2 x^2\\,dx = \\frac{3}{16}\\cdot\\frac{7}{3} = \\frac{7}{16} = 0.4375$$"
  },
  {
    id: 3108,
    displayId: "Q108",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 1,
    question: "<em>Data:</em> $f(x) = \\begin{cases} kx(1-x)^2, & 0 < x \\le 1 \\\\ 0, & \\text{otherwise} \\end{cases}$.<br><br>What is the value of $k$? ________",
    answer: "12",
    solution: "$$k\\int_0^1 (x - 2x^2 + x^3)\\,dx = k\\left(\\frac{1}{2} - \\frac{2}{3} + \\frac{1}{4}\\right) = \\frac{k}{12} = 1 \\implies k = 12$$"
  },
  {
    id: 3109,
    displayId: "Q109",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 2,
    question: "<em>Data (same as Q108):</em> If $F(X=x)$ is the CDF, what is the value of $F(1.5) + F(0.5)$? ________",
    answer: "1.6875",
    accept: ["1.6875", "27/16"],
    solution: "$F(1.5) = 1$, and $F(0.5) = 12\\left[\\frac{x^2}{2}+\\frac{x^4}{4}-\\frac{2x^3}{3}\\right]_0^{0.5} = 12\\left(\\frac{1}{8}+\\frac{1}{64}-\\frac{1}{12}\\right) = \\frac{11}{16}$.$$F(1.5) + F(0.5) = 1 + \\frac{11}{16} = \\frac{27}{16} = 1.6875$$"
  },
  {
    id: 3110,
    displayId: "Q110",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "MSQ",
    marks: 1,
    question: "<em>Data:</em> For some constant $c$, $f(x) = \\begin{cases} cx^n, & 0 < x < 1 \\\\ 0, & \\text{otherwise} \\end{cases}$.<br><br>What is the value of $E(X)$?",
    options: [
      { key: "a", text: "$\\frac{n+1}{n+2}$" },
      { key: "b", text: "$1 - \\frac{1}{n+2}$" },
      { key: "c", text: "$1 + \\frac{1}{n+2}$" },
      { key: "d", text: "$1 - \\frac{1}{n+1}$" }
    ],
    answer: ["a", "b"],
    solution: "$\\int_0^1 cx^n\\,dx = 1 \\implies c = n+1$.$$E(X) = (n+1)\\int_0^1 x^{n+1}\\,dx = \\frac{n+1}{n+2} = 1 - \\frac{1}{n+2}$$"
  },
  {
    id: 3111,
    displayId: "Q111",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "MCQ",
    marks: 1,
    question: "<em>Data (same as Q110):</em> What is the value of $c^2 + 2c$?",
    options: [
      { key: "a", text: "$n+1$" },
      { key: "b", text: "$n(n+2)$" },
      { key: "c", text: "$(n+1)(n+3)$" },
      { key: "d", text: "$(n-1)(n+1)$" }
    ],
    answer: "c",
    solution: "$$c^2 + 2c = c(c+2) = (n+1)(n+3)$$"
  },
  {
    id: 3112,
    displayId: "Q112",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "MCQ",
    marks: 1,
    question: "<em>Data (same as Q110):</em> The probability $P(X > x)$ for $0 < x < 1$ is equal to",
    options: [
      { key: "a", text: "$x^{n+1}$" },
      { key: "b", text: "$1 - x^{n+1}$" },
      { key: "c", text: "$x^{n+1} - 1$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "$$P(X > x) = (n+1)\\int_x^1 t^n\\,dt = 1 - x^{n+1}$$"
  },
  {
    id: 3113,
    displayId: "Q113",
    subject: "Probability",
    topic: "Random Variables, Expectation & Variance",
    type: "NAT",
    marks: 2,
    question: "Let $f(x) = \\begin{cases} x, & 0 < x \\le 1 \\\\ 2-x, & 1 \\le x \\le 2 \\\\ 0, & \\text{otherwise} \\end{cases}$. What is the value of $F(0.4) + F(1.2)$? ________",
    answer: "0.76",
    solution: "$F(0.4) = \\int_0^{0.4} x\\,dx = 0.08$.<br>$F(1.2) = \\frac{1}{2} + \\int_1^{1.2}(2-x)\\,dx = 0.5 + 0.18 = 0.68$.<br>Sum $= 0.08 + 0.68 = 0.76$."
  }
];
