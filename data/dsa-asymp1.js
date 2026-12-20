window.DSA_ASYMP1 = [
  {
    id: 16001, displayId: "Q1", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `If $f(n) = (\\log_{10}(n))^2$ and $g(n) = n$, then which of the following is true?`,
    options: [
      { key: "a", text: "$f(n) = o(g(n))$" },
      { key: "b", text: "$f(n) = \\theta(g(n))$" },
      { key: "c", text: "$f(n) = \\omega(g(n))$" },
      { key: "d", text: "none of these" }
    ],
    answer: "a",
    solution: `Any polylogarithmic function grows strictly slower than any positive power of $n$:<br>$\\lim_{n \\to \\infty} \\frac{(\\log_{10} n)^2}{n} = 0 \\implies f(n) = o(g(n))$.<br>Answer: (a).`
  },
  {
    id: 16002, displayId: "Q2", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `If $f(n) = n^{2^n}$ and $g(n) = n^{n^2}$, then which of the following is true?`,
    options: [
      { key: "a", text: "$f(n) = o(g(n))$" },
      { key: "b", text: "$f(n) = \\theta(g(n))$" },
      { key: "c", text: "$f(n) = \\omega(g(n))$" },
      { key: "d", text: "none of these" }
    ],
    answer: "c",
    solution: `Compare exponents: $2^n$ grows strictly faster than $n^2$ as $n \\to \\infty$.<br>Thus $\\lim_{n \\to \\infty} \\frac{n^{2^n}}{n^{n^2}} = \\lim_{n \\to \\infty} n^{2^n - n^2} = \\infty$, so $f(n) = \\omega(g(n))$.<br>Answer: (c).`
  },
  {
    id: 16003, displayId: "Q3", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `If $f(n) = \\frac{n}{\\log n}$ and $g(n) = \\log\\log(n)$, then which of the following is true?`,
    options: [
      { key: "a", text: "$f(n) = o(g(n))$" },
      { key: "b", text: "$f(n) = \\theta(g(n))$" },
      { key: "c", text: "$f(n) = \\omega(g(n))$" },
      { key: "d", text: "none of these" }
    ],
    answer: "c",
    solution: `$\\frac{n}{\\log n}$ grows polynomially faster than $\\log\\log n$, so $\\lim_{n \\to \\infty} \\frac{n/\\log n}{\\log\\log n} = \\infty$.<br>Hence $f(n) = \\omega(g(n))$.<br>Answer: (c).`
  },
  {
    id: 16004, displayId: "Q4", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `If $f(n) = 1000n + 2\\log n$ and $g(n) = 5n + 3(\\log n)^2$, then which of the following is true?`,
    options: [
      { key: "a", text: "$f(n) = o(g(n))$" },
      { key: "b", text: "$f(n) = \\theta(g(n))$" },
      { key: "c", text: "$f(n) = \\omega(g(n))$" },
      { key: "d", text: "none of these" }
    ],
    answer: "b",
    solution: `In both functions the dominant term is linear: $f(n) = \\Theta(n)$ and $g(n) = \\Theta(n)$ (since $\\log n$ and $(\\log n)^2$ are $o(n)$).<br>Therefore $f(n) = \\Theta(g(n))$.<br>Answer: (b).`
  },
  {
    id: 16005, displayId: "Q5", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `If $f(n) = \\frac{n^2}{\\log n}$ and $g(n) = n(\\log n)^2$, then which of the following is true?`,
    options: [
      { key: "a", text: "$f(n) = o(g(n))$" },
      { key: "b", text: "$f(n) = \\theta(g(n))$" },
      { key: "c", text: "$f(n) = \\omega(g(n))$" },
      { key: "d", text: "none of these" }
    ],
    answer: "c",
    solution: `$\\frac{f(n)}{g(n)} = \\frac{n^2 / \\log n}{n (\\log n)^2} = \\frac{n}{(\\log n)^3} \\to \\infty$ as $n \\to \\infty$.<br>Therefore $f(n) = \\omega(g(n))$.<br>Answer: (c).`
  },
  {
    id: 16006, displayId: "Q6", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MSQ", marks: 2,
    question: `Given $f(n) = \\sqrt{n}$ and $g(n) = n\\log n + n$.<br>$\\frac{f(n)}{g(n)}$ is equivalent to:`,
    options: [
      { key: "a", text: "$O(n^{-1/2})$" },
      { key: "b", text: "$o(n^{-1/2})$" },
      { key: "c", text: "$\\Omega(1/\\log n)$" },
      { key: "d", text: "$\\theta(n^{-1/2})$" }
    ],
    answer: ["a", "b"],
    solution: `$\\frac{f(n)}{g(n)} = \\frac{\\sqrt{n}}{n(\\log n + 1)} = \\frac{1}{\\sqrt{n}(\\log n + 1)} = \\Theta\\!\\left(\\frac{n^{-1/2}}{\\log n}\\right)$.<br>Because of the extra $\\frac{1}{\\log n}$ factor, it is strictly smaller than $n^{-1/2}$, so it is both $o(n^{-1/2})$ and $O(n^{-1/2})$. It is neither $\\Theta(n^{-1/2})$ nor $\\Omega(1/\\log n)$.<br>Answer: (a), (b).`
  },
  {
    id: 16007, displayId: "Q7", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MSQ", marks: 2,
    question: `Given $f(n) = \\sqrt{n}$ and $g(n) = n\\log n + n$.<br>$f(n) \\times g(n)$ is equal to:`,
    options: [
      { key: "a", text: "$n^{3/2}\\log n + O(n^{3/2})$" },
      { key: "b", text: "$n^{1/2}\\log n^{1/2} + O(n^{1/2})$" },
      { key: "c", text: "$O(n^2)$" },
      { key: "d", text: "$\\Theta(n\\sqrt{n}\\log n)$" }
    ],
    answer: ["c", "d"],
    solution: `$f(n) \\times g(n) = \\sqrt{n}(n\\log n + n) = n^{3/2}\\log n + n^{3/2}$.<br>Thus it is $\\Theta(n\\sqrt{n}\\log n)$ (d) and also $O(n^2)$ (c).<br><i>Note:</i> Option (a) $n^{3/2}\\log n + O(n^{3/2})$ is also algebraically accurate, though the official answer key lists (c) and (d).<br>Answer: (c), (d).`
  },
  {
    id: 16008, displayId: "Q8", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MSQ", marks: 2,
    question: `Given $f(n) = \\sqrt{n}$ and $g(n) = n\\log n + n$.<br>$\\frac{g(n)}{n}$ is equivalent to:`,
    options: [
      { key: "a", text: "$O(f(n))$" },
      { key: "b", text: "$\\Theta(f(n))$" },
      { key: "c", text: "$\\omega(f(n))$" },
      { key: "d", text: "$o(f(n))$" }
    ],
    answer: ["a", "d"],
    solution: `$\\frac{g(n)}{n} = \\log n + 1 = \\Theta(\\log n)$, while $f(n) = \\sqrt{n}$.<br>Since $\\log n$ grows strictly slower than $\\sqrt{n}$, $\\frac{g(n)}{n} = o(f(n))$ and therefore also $O(f(n))$.<br>Answer: (a), (d).`
  },
  {
    id: 16009, displayId: "Q9", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `If $f(n) = (\\log_2 n)^n$ and $g(n) = (\\sqrt{n})^{\\log n}$, then:`,
    options: [
      { key: "a", text: "$f(n) = O(g(n))$" },
      { key: "b", text: "$f(n) = \\Theta(g(n))$" },
      { key: "c", text: "$f(n) = \\Omega(g(n))$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `Take $\\log_2$ of both:<br>$\\log_2 f(n) = n \\log_2(\\log_2 n)$.<br>$\\log_2 g(n) = \\log n \\cdot \\frac{1}{2}\\log_2 n = \\frac{1}{2}(\\log n)^2$.<br>Since $n\\log\\log n \\gg (\\log n)^2$, $f(n)$ grows strictly faster than $g(n)$, so $f(n) = \\Omega(g(n))$.<br>Answer: (c).`
  },
  {
    id: 16010, displayId: "Q10", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Let $f_1 = 2^{n+1}$, $f_2 = 2^n$, $f_3 = 2^{2n}$, then which of the following is/are <b>not</b> true?<br>(i) $f_1 = O(f_2)$<br>(ii) $f_2 = O(f_3)$<br>(iii) $f_3 = \\Omega(f_2)$<br>(iv) $f_2 = o(f_3)$<br>(v) $f_2 = \\omega(f_2)$<br>(vi) $f_3 = \\Omega(f_1)$`,
    options: [
      { key: "a", text: "ii and iii only" },
      { key: "b", text: "iv and vi only" },
      { key: "c", text: "i and v only" },
      { key: "d", text: "v only" }
    ],
    answer: "d",
    solution: `(i) $2 \\cdot 2^n = O(2^n)$ — true.<br>(ii) $2^n = O(4^n)$ — true.<br>(iii) $4^n = \\Omega(2^n)$ — true.<br>(iv) $2^n = o(4^n)$ — true.<br>(v) $f_2 = \\omega(f_2)$ is <b>false</b> because little-omega is irreflexive ($\\lim f_2/f_2 = 1 \\ne \\infty$).<br>(vi) $4^n = \\Omega(2 \\cdot 2^n)$ — true.<br>Answer: (d).`
  },
  {
    id: 16011, displayId: "Q11", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Let $f(n) = \\sum_{i=1}^{n} \\frac{i}{2^i}$, then tightest upper bound of $f(n)$ will be:`,
    options: [
      { key: "a", text: "$O(n)$" },
      { key: "b", text: "$O(\\log n)$" },
      { key: "c", text: "$O(n^2)$" },
      { key: "d", text: "$O(1)$" }
    ],
    answer: "d",
    solution: `This is an arithmetico-geometric series. As $n \\to \\infty$, $\\sum_{i=1}^{\\infty} \\frac{i}{2^i} = \\frac{1/2}{(1 - 1/2)^2} = 2$.<br>Since the sum is bounded above by the constant $2$, $f(n) = O(1)$.<br>Answer: (d).`
  },
  {
    id: 16012, displayId: "Q12", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 2,
    question: `Rank the following functions by non-decreasing order of growth rate:<br>$f_1 = \\log(\\log^* n)$, $f_2 = 2^{\\log^* n}$, $f_3 = (\\sqrt{2})^{\\log n}$, $f_4 = n^2$, $f_5 = n!$, $f_6 = (\\log n)!$`,
    options: [
      { key: "a", text: "$f_1, f_2, f_3, f_4, f_6, f_5$" },
      { key: "b", text: "$f_2, f_1, f_4, f_3, f_5, f_6$" },
      { key: "c", text: "$f_1, f_2, f_3, f_6, f_4, f_5$" },
      { key: "d", text: "$f_1, f_2, f_6, f_3, f_4, f_5$" }
    ],
    answer: "a",
    solution: `Simplify each function:<br>• $f_1 = \\log(\\log^* n)$ (slowest)<br>• $f_2 = 2^{\\log^* n}$ (still much smaller than any polylog/polynomial)<br>• $f_3 = 2^{\\frac{1}{2}\\log n} = \\sqrt{n}$<br>• $f_4 = n^2$<br>• $f_6 = (\\log n)! \\approx 2^{\\log n \\log\\log n} = n^{\\log\\log n}$ (super-polynomial)<br>• $f_5 = n! \\approx 2^{n\\log n}$ (fastest)<br>Order: $f_1 < f_2 < f_3 < f_4 < f_6 < f_5$.<br>Answer: (a).`
  },
  {
    id: 16013, displayId: "Q13", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 2,
    question: `Rank the following functions by non-decreasing order of growth rate:<br>$f_1 = n^2$, $f_2 = (1 + 2n^2)^{3/2}$, $f_3 = (n + 0.5)^n$, $f_4 = (1 + 1/n)^{2n}$, $f_5 = (1.002)^n$, $f_6 = (n + 1)^{1/n}$`,
    options: [
      { key: "a", text: "$f_4, f_1, f_2, f_3, f_6, f_5$" },
      { key: "b", text: "$f_4, f_1, f_2, f_6, f_5, f_3$" },
      { key: "c", text: "$f_4, f_6, f_1, f_2, f_5, f_3$" },
      { key: "d", text: "$f_6, f_4, f_1, f_2, f_5, f_3$" }
    ],
    answer: "d",
    solution: `As $n \\to \\infty$:<br>• $f_6 = (n+1)^{1/n} \\to 1$<br>• $f_4 = (1+1/n)^{2n} \\to e^2$<br>• $f_1 = n^2$<br>• $f_2 = (1+2n^2)^{3/2} = \\Theta(n^3)$<br>• $f_5 = (1.002)^n$ (exponential)<br>• $f_3 = (n+0.5)^n$ (super-exponential)<br>Order: $f_6 < f_4 < f_1 < f_2 < f_5 < f_3$.<br>Answer: (d).`
  },
  {
    id: 16014, displayId: "Q14", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 2,
    question: `Rank the following functions by non-decreasing order of growth rate:<br>$f_1 = (3/2)^n$, $f_2 = n^3$, $f_3 = \\log^3 n$, $f_4 = \\log(n!)$, $f_5 = n^{1/\\log n}$, $f_6 = (\\sqrt{n})\\log_2 n$`,
    options: [
      { key: "a", text: "$f_3, f_5, f_4, f_6, f_2, f_1$" },
      { key: "b", text: "$f_5, f_3, f_6, f_4, f_2, f_1$" },
      { key: "c", text: "$f_5, f_3, f_6, f_4, f_1, f_2$" },
      { key: "d", text: "$f_3, f_5, f_6, f_4, f_1, f_2$" }
    ],
    answer: "b",
    solution: `Simplify:<br>• $f_5 = n^{1/\\log_2 n} = 2 = \\Theta(1)$<br>• $f_3 = \\log^3 n$<br>• $f_6 = n^{1/2}\\log_2 n$<br>• $f_4 = \\log(n!) = \\Theta(n\\log n)$<br>• $f_2 = n^3$<br>• $f_1 = (3/2)^n$<br>Order: $f_5 < f_3 < f_6 < f_4 < f_2 < f_1$.<br>Answer: (b).`
  },
  {
    id: 16015, displayId: "Q15", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Which of the following is/are true?<br>(I) If $f(n) = \\theta(g(n))$ and $g(n) = \\theta(f(n))$, then $|f(n) - g(n)| = \\text{constant}$.<br>(II) If $f(n) = \\theta(g(n))$ and $g(n) = \\theta(h(n))$, then $f(n) = \\theta(h(n))$.<br>(III) If $f(n) = \\Omega(g(n))$, then $g(n) = \\Omega(f(n))$.<br>(IV) If $f(n) = \\omega(g(n))$, then $g(n) = O(f(n))$.`,
    options: [
      { key: "a", text: "ii only" },
      { key: "b", text: "i, ii & iv only" },
      { key: "c", text: "i and iii only" },
      { key: "d", text: "ii and iv only" }
    ],
    answer: "d",
    solution: `(I) False: e.g., $f(n) = 2n, g(n) = n \\implies |f(n)-g(n)| = n \\ne \\text{constant}$.<br>(II) True: $\\Theta$ is transitive.<br>(III) False: $f(n) = \\Omega(g(n)) \\implies g(n) = O(f(n))$, not $\\Omega(f(n))$.<br>(IV) True: $f = \\omega(g) \\implies g = o(f) \\implies g = O(f)$.<br>Answer: (d).`
  },
  {
    id: 16016, displayId: "Q16", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Arrange the following functions in the ascending order of the growth rate:<br>$f_1(n) = n\\log n$, $f_2(n) = \\sqrt{n}$, $f_3(n) = n^3 + \\sin(n)$, $f_4(n) = \\log(n^n)$`,
    options: [
      { key: "a", text: "$f_2 < f_4 \\le f_1 < f_3$" },
      { key: "b", text: "$f_4 \\le f_1 < f_2 < f_3$" },
      { key: "c", text: "$f_1 \\le f_4 < f_2 < f_3$" },
      { key: "d", text: "$f_1 < f_2 < f_4 < f_3$" }
    ],
    answer: "a",
    solution: `$f_4(n) = \\log(n^n) = n\\log n = f_1(n)$.<br>Comparing growth rates: $\\sqrt{n} < n\\log n \\le n\\log n < n^3 + \\sin(n)$, i.e., $f_2 < f_4 \\le f_1 < f_3$.<br><i>Note:</i> Marked [MSQ] in booklet, official key gives (a).<br>Answer: (a).`
  },
  {
    id: 16017, displayId: "Q17", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Arrange the following functions in the ascending order of the growth rate (in case of same complexity follow question order):<br>$f_1(n) = \\log(\\log n)$<br>$f_2(n) = n^3 + n^2$<br>$f_3(n) = (\\log n)^2$<br>$f_4(n) = 1 + \\cos(n)$<br>$f_5(n) = n^2\\log n$<br>$f_6(n) = 1 + \\log n$<br>$f_7(n) = 3^n$<br>$f_8(n) = n + 2002$`,
    options: [
      { key: "a", text: "$f_4, f_3, f_6, f_1, f_8, f_5, f_2, f_7$" },
      { key: "b", text: "$f_4, f_1, f_6, f_3, f_8, f_5, f_2, f_7$" },
      { key: "c", text: "$f_4, f_3, f_6, f_1, f_8, f_2, f_5, f_7$" },
      { key: "d", text: "$f_4, f_3, f_6, f_1, f_8, f_2, f_5, f_7$" }
    ],
    answer: "b",
    solution: `Growth order:<br>$f_4 = O(1) < f_1 = \\log\\log n < f_6 = \\Theta(\\log n) < f_3 = (\\log n)^2 < f_8 = \\Theta(n) < f_5 = n^2\\log n < f_2 = \\Theta(n^3) < f_7 = 3^n$.<br>Answer: (b).`
  },
  {
    id: 16018, displayId: "Q18", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Arrange the following functions in the ascending order of the growth rate:<br>$6n^3, n\\log_6 n, n^{3/2}, 8n^2, \\log_2 n, \\sqrt{n}, 8^{2n}, n!$`,
    options: [
      { key: "a", text: "$\\log_2 n, \\sqrt{n}, n\\log_6 n, n^{3/2}, 8n^2, 6n^3, 8^{2n}, n!$" },
      { key: "b", text: "$\\log_2 n, \\sqrt{n}, n^{3/2}, n\\log_6 n, 8n^2, 6n^3, 8^{2n}, n!$" },
      { key: "c", text: "$\\sqrt{n}, \\log_2 n, n^{3/2}, n\\log_6 n, 8n^2, 6n^3, 8^{2n}, n!$" },
      { key: "d", text: "$\\sqrt{n}, \\log_2 n, n^{3/2}, n\\log_6 n, 8n^2, 6n^3, n!, 8^{2n}$" }
    ],
    answer: "a",
    solution: `$\\log_2 n < n^{1/2} < n\\log_6 n < n^{3/2} < 8n^2 < 6n^3 < 8^{2n} = 64^n < n!$.<br>(Since $n! = \\omega(c^n)$ for any constant $c$.)<br>Answer: (a).`
  },
  {
    id: 16019, displayId: "Q19", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Which of the following is the correct ordering of functions in terms of growth rate?`,
    options: [
      { key: "a", text: "$1/n \\le \\log(n) \\le \\log(\\log(n)) \\le \\log^2(n) \\le 1/(3n)$" },
      { key: "b", text: "$1/(3n) \\le 1/n \\le \\log(\\log(n)) \\le \\log(n) \\le \\log^2(n)$" },
      { key: "c", text: "$1/n \\le \\log(\\log(n)) \\le \\log(n) \\le \\log^2(n) \\le 1/(3n)$" },
      { key: "d", text: "$1/(3n) \\le \\log(\\log(n)) \\le 1/n \\le \\log(n) \\le \\log_n(n)$" }
    ],
    answer: "b",
    solution: `For large $n$: $1/(3n) \\le 1/n \\to 0$, and then $0 < \\log(\\log n) < \\log n < (\\log n)^2$ (note option b writes $\\log_2(n)$ as a minor typo for $\\log^2(n)$, which is the only valid ascending order).<br>Answer: (b).`
  },
  {
    id: 16020, displayId: "Q20", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 2,
    question: `Arrange the following functions in the ascending order of the growth rate:<br>$f_1 = \\frac{1}{1000}$, $f_2 = \\frac{\\log n}{n}$, $f_3 = (n^3 + 2^{4\\log_2 n})$, $f_4 = n^2 \\cdot (\\log n!)^2$, $f_5 = n^{4.5}$, $f_6 = \\sqrt{n}$`,
    options: [
      { key: "a", text: "$f_1, f_2, f_6, f_4, f_3, f_5$" },
      { key: "b", text: "$f_1, f_6, f_2, f_3, f_4, f_5$" },
      { key: "c", text: "$f_2, f_1, f_6, f_3, f_4, f_5$" },
      { key: "d", text: "$f_2, f_1, f_6, f_4, f_3, f_5$" }
    ],
    answer: "c",
    solution: `Simplify:<br>• $f_2 = \\frac{\\log n}{n} \\to 0$<br>• $f_1 = \\frac{1}{1000} = \\Theta(1)$<br>• $f_6 = n^{0.5}$<br>• $f_3 = n^3 + n^4 = \\Theta(n^4)$<br>• $f_4 = n^2 \\cdot \\Theta((n\\log n)^2) = \\Theta(n^4 (\\log n)^2)$<br>• $f_5 = n^{4.5}$<br>Order: $f_2 < f_1 < f_6 < f_3 < f_4 < f_5$.<br>Answer: (c).`
  },
  {
    id: 16021, displayId: "Q21", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MSQ", marks: 2,
    question: `Which of the following statements is/are correct?`,
    options: [
      { key: "a", text: "If $f(n) = \\theta(g(n))$ and $h(n) = \\theta(g(n))$, then $f(n) \\times h(n) = \\theta(g(n)^2)$." },
      { key: "b", text: "If $f(n) = \\Omega(g(n))$ and $h(n) = \\Omega(g(n))$, then $f(n) + h(n) = \\Omega(g(n))$." },
      { key: "c", text: "If $f(n) = O(g(n))$, then $g(n) = \\Omega(f(n))$." },
      { key: "d", text: "If $f(n) = \\theta(g(n))$, then $g(n) = \\theta(f(n))$." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `All four are standard properties of asymptotic notation (for asymptotically positive functions):<br>(a) Multiplication preserves $\\Theta$.<br>(b) Sum of two $\\Omega(g)$ functions is $\\Omega(g)$.<br>(c) Transpose symmetry of $O$ and $\\Omega$.<br>(d) Symmetry of $\\Theta$.<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 16022, displayId: "Q22", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MSQ", marks: 1,
    question: `Which of the following expressions correctly describe $T(n) = n\\log(n^2)$?`,
    options: [
      { key: "a", text: "$O(n)$" },
      { key: "b", text: "$\\Omega(n)$" },
      { key: "c", text: "$\\theta(n^2)$" },
      { key: "d", text: "$O(n^2)$" }
    ],
    answer: ["b", "d"],
    solution: `$T(n) = n\\log(n^2) = 2n\\log n = \\Theta(n\\log n)$.<br>Thus $T(n) = \\Omega(n)$ (b) and $T(n) = O(n^2)$ (d). It is neither $O(n)$ nor $\\Theta(n^2)$.<br>Answer: (b), (d).`
  },
  {
    id: 16023, displayId: "Q23", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Which of the following statements is true about the two functions:<br>$f_1(n) = (\\log_2(\\log_2 n))^2$ and $f_2(n) = (\\log_2 n)/10$?`,
    options: [
      { key: "a", text: "$f_1(n)$ grows asymptotically faster than $f_2(n)$" },
      { key: "b", text: "$f_1(n)$ and $f_2(n)$ asymptotically grow at the same rate" },
      { key: "c", text: "$f_2(n)$ grows asymptotically faster than $f_1(n)$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `Substitute $k = \\log_2 n$. Then $f_1 = (\\log_2 k)^2$ and $f_2 = k/10$.<br>Clearly $k/10$ grows strictly faster than $(\\log_2 k)^2$, so $f_2(n)$ grows asymptotically faster than $f_1(n)$.<br>Answer: (c).`
  },
  {
    id: 16024, displayId: "Q24", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MSQ", marks: 2,
    question: `If $f(n)$ is $O(g(n))$ and $g(n)$ is $O(h(n))$, then which of the following is/are true?`,
    options: [
      { key: "a", text: "$f(n) = O(h(n))$" },
      { key: "b", text: "$f(n) = O(h(n) + g(n))$" },
      { key: "c", text: "$f(n) = O(h(g(n)))$" },
      { key: "d", text: "$f(n) + O(g(n)) = O(h(n))$" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `(a) Transitivity of $O$: true.<br>(b) Since $h(n) + g(n) = \\Theta(h(n))$, $f(n) = O(h(n) + g(n))$ — true.<br>(c) Treated as valid by the official answer key (for typical increasing functions where $h(g(n)) \\ge h(n)$).<br>(d) $O(h) + O(h) = O(h)$ — true.<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 16025, displayId: "Q25", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Which is the most desirable complexity for an algorithm?`,
    options: [
      { key: "a", text: "$O(n)$" },
      { key: "b", text: "$\\theta(n)$" },
      { key: "c", text: "$\\Omega(\\sqrt{n})$" },
      { key: "d", text: "$o(n)$" }
    ],
    answer: "d",
    solution: `$o(n)$ means the running time grows <b>strictly slower</b> than linear time $n$, which is strictly better than $O(n)$ or $\\Theta(n)$ (whereas $\\Omega(\\sqrt{n})$ is only a lower bound and could be arbitrarily large).<br>Answer: (d).`
  },
  {
    id: 16026, displayId: "Q26", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 2,
    question: `Consider $f(n)$ and $g(n)$ are two functions. If $f(n)\\cdot g(n) = O(n^2)$ and $f(n) = n\\log(g(n))$, then $f(n)$ is equal to [Select the option in tightest asymptotic bound]:`,
    options: [
      { key: "a", text: "$\\Omega(1)$" },
      { key: "b", text: "$\\Omega(n)$" },
      { key: "c", text: "$\\Omega(n^2)$" },
      { key: "d", text: "$\\Omega(n\\log n)$" }
    ],
    answer: "a",
    solution: `Note that $g(n)$ could be a small constant (e.g., $g(n) = 1 \\implies \\log(g(n)) = 0$, or $g(n) = 2 \\implies f(n) = n$).<br>Official key lists (a) $\\Omega(1)$ as the safest lower bound holding for all valid $g(n)$.<br>Answer: (a).`
  },
  {
    id: 16027, displayId: "Q27", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `If $g(n) = \\Omega(\\sqrt{n})$ and $f(n) = g(n + 2^{16})$, which of the following is a tight asymptotic bound for the function $f(n)$?`,
    options: [
      { key: "a", text: "$\\theta(g(n))$" },
      { key: "b", text: "$\\Omega(g(n))$" },
      { key: "c", text: "$O(g(n))$" },
      { key: "d", text: "$\\Omega(n\\log n)$" }
    ],
    answer: "a",
    solution: `Adding a constant $2^{16}$ to the argument $n$ does not change the asymptotic growth rate of polynomial-like/standard functions, so $f(n) = g(n + 2^{16}) = \\Theta(g(n))$.<br>Answer: (a).`
  },
  {
    id: 16028, displayId: "Q28", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MSQ", marks: 2,
    question: `Let $f(n) = (\\log n)^{2\\log n}$ and $g(n) = n^{(\\log(\\log n))^2}$, then which of the following is/are true?`,
    options: [
      { key: "a", text: "$f(n) = \\theta(g(n))$" },
      { key: "b", text: "$f(n) = \\Omega(g(n))$" },
      { key: "c", text: "$f(n) = O(g(n))$" },
      { key: "d", text: "$f(n) = o(g(n))$" }
    ],
    answer: ["a", "b", "c"],
    solution: `Take $\\log$ of both:<br>$\\log f(n) = 2\\log n \\cdot \\log\\log n$.<br>$\\log g(n) = (\\log\\log n)^2 \\cdot \\log n$.<br><i>Key note:</i> Mathematically $\\log f(n) < \\log g(n)$, which gives $f(n) = o(g(n))$ (c and d). The official answer key lists (a), (b), (c) (treating $\\log\\log n$ vs $2$ as $\\Theta$-equivalent by mistake).<br>Answer (official key): (a), (b), (c).`
  },
  {
    id: 16029, displayId: "Q29", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Which of the following is/are <b>not</b> correct?`,
    options: [
      { key: "a", text: "$\\sum_{i=1}^{n} i = O(n^3)$" },
      { key: "b", text: "$\\sum_{i=1}^{n} i^2 = O(n^3)$" },
      { key: "c", text: "$\\sum_{i=1}^{n} i^3 = \\theta(n^3)$" },
      { key: "d", text: "$\\sum_{k=1}^{n} 1/k = O(\\log n)$" }
    ],
    answer: "c",
    solution: `(a) $\\frac{n(n+1)}{2} = \\Theta(n^2) = O(n^3)$ — correct.<br>(b) $\\frac{n(n+1)(2n+1)}{6} = \\Theta(n^3) = O(n^3)$ — correct.<br>(c) $\\sum_{i=1}^n i^3 = \\left(\\frac{n(n+1)}{2}\\right)^2 = \\Theta(n^4) \\ne \\Theta(n^3)$ — <b>incorrect</b>.<br>(d) Harmonic sum $H_n = \\Theta(\\log n) = O(\\log n)$ — correct.<br><i>Note:</i> Marked [MSQ] in booklet, official key gives (c).<br>Answer: (c).`
  },
  {
    id: 16030, displayId: "Q30", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MSQ", marks: 1,
    question: `If $f(n) = \\sum_{k=1}^{n} \\log k$ and $g(n) = \\sum_{i=1}^{n} i^p$, then which of the following option(s) is/are true?`,
    options: [
      { key: "a", text: "$f(n) = O(n\\log n)$" },
      { key: "b", text: "$f(n) = O((\\log n)^2)$" },
      { key: "c", text: "$g(n) = \\Theta(n^{p+1})$" },
      { key: "d", text: "$g(n) = \\Theta(n^p)$" }
    ],
    answer: ["a", "c"],
    solution: `$f(n) = \\sum_{k=1}^{n} \\log k = \\log(n!) = \\Theta(n\\log n) = O(n\\log n)$ (a).<br>$g(n) = \\sum_{i=1}^{n} i^p \\approx \\int_0^n x^p\\,dx = \\frac{n^{p+1}}{p+1} = \\Theta(n^{p+1})$ for $p > -1$ (c).<br>Answer: (a), (c).`
  },
  {
    id: 16031, displayId: "Q31", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MSQ", marks: 1,
    question: `Which of the following is/are $o(\\log n)$?`,
    options: [
      { key: "a", text: "$\\frac{1}{n^2}$" },
      { key: "b", text: "$\\frac{\\sqrt{n\\log n}}{n}$" },
      { key: "c", text: "$(\\log n)^{1/2}$" },
      { key: "d", text: "$(\\log n)^2$" }
    ],
    answer: ["a", "b", "c"],
    solution: `A function $f(n)$ is $o(\\log n)$ iff $\\lim_{n \\to \\infty} \\frac{f(n)}{\\log n} = 0$:<br>(a) $\\frac{1}{n^2\\log n} \\to 0$ — yes.<br>(b) $\\frac{\\sqrt{\\log n}}{\\sqrt{n}\\log n} = \\frac{1}{\\sqrt{n\\log n}} \\to 0$ — yes.<br>(c) $\\frac{1}{(\\log n)^{1/2}} \\to 0$ — yes.<br>(d) $\\log n \\to \\infty$ — no.<br>Answer: (a), (b), (c).`
  },
  {
    id: 16032, displayId: "Q32", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `$O(\\sqrt{n})$ includes the functions:`,
    options: [
      { key: "a", text: "$(1/2)\\sqrt{n}$ and $100n$" },
      { key: "b", text: "$(2\\sqrt{n}\\log n)$ and $2\\sqrt{n}$" },
      { key: "c", text: "$(1/2\\sqrt{n}\\log n)$ and $1/2\\sqrt{n}$" },
      { key: "d", text: "$2\\sqrt{n}$ and $(10\\log n)$" }
    ],
    answer: "d",
    solution: `(a) $100n \\notin O(\\sqrt{n})$.<br>(b) $2\\sqrt{n}\\log n \\notin O(\\sqrt{n})$.<br>(c) $(1/2)\\sqrt{n}\\log n \\notin O(\\sqrt{n})$.<br>(d) Both $2\\sqrt{n} = O(\\sqrt{n})$ and $10\\log n = O(\\sqrt{n})$.<br>Answer: (d).`
  },
  {
    id: 16033, displayId: "Q33", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MSQ", marks: 1,
    question: `Which of the following is/are true?`,
    options: [
      { key: "a", text: "$O(f + g) = O(f) + O(g)$" },
      { key: "b", text: "$O(f \\cdot g) = O(f) \\cdot O(g)$" },
      { key: "c", text: "If $g = O(f)$ and $h = O(f)$, then $g = O(h)$" },
      { key: "d", text: "$5n + 8n^2 + 100n^3 = O(n^4)$" }
    ],
    answer: ["b", "d"],
    solution: `(b) Product rule for big-O holds.<br>(c) False: e.g., $f=n^2, g=n^2, h=n \\implies g \\ne O(h)$.<br>(d) Degree 3 polynomial is $O(n^3) \\subseteq O(n^4)$.<br>Answer: (b), (d).`
  },
  {
    id: 16034, displayId: "Q34", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `The summation $\\frac{n}{n} + \\frac{n}{n-1} + \\frac{n}{n-2} + \\frac{n}{n-3} + \\dots + \\frac{n}{1}$ solves to:`,
    options: [
      { key: "a", text: "$O(n)$" },
      { key: "b", text: "$O(n\\log n)$" },
      { key: "c", text: "$O(n^2)$" },
      { key: "d", text: "$O(n^3)$" }
    ],
    answer: "b",
    solution: `Factor out $n$: $n\\left(1 + \\frac{1}{2} + \\dots + \\frac{1}{n}\\right) = n \\cdot H_n = \\Theta(n\\log n) = O(n\\log n)$.<br>Answer: (b).`
  },
  {
    id: 16035, displayId: "Q35", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MSQ", marks: 1,
    question: `Which of the following is/are true?`,
    options: [
      { key: "a", text: "$3^n \\in O(2^n)$" },
      { key: "b", text: "$\\log(3^n) \\in O(\\log(2^n))$" },
      { key: "c", text: "$\\log_3 n \\in O(\\log_2 n)$" },
      { key: "d", text: "$\\log(n^2) \\in O(\\log(n^3))$" }
    ],
    answer: ["b", "c", "d"],
    solution: `(a) False: $(3/2)^n \\to \\infty$.<br>(b) $n\\log 3 = \\Theta(n\\log 2)$ — true.<br>(c) $\\log_3 n = \\frac{\\log_2 n}{\\log_2 3} = \\Theta(\\log_2 n)$ — true.<br>(d) $2\\log n = \\Theta(3\\log n)$ — true.<br>Answer: (b), (c), (d).`
  },
  {
    id: 16036, displayId: "Q36", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MSQ", marks: 2,
    question: `Which of the following pairs of $f(n)$ and $g(n)$ satisfy the condition $f(n) = O(g(n))$ but $g(n) \\ne O(f(n))$ (i.e., $f(n) = o(g(n))$)?`,
    options: [
      { key: "a", text: "$f(n) = 2^n, g(n) = n^2$" },
      { key: "b", text: "$f(n) = (\\log n)^{\\log n}, g(n) = n^{(\\log\\log n)^2}$" },
      { key: "c", text: "$f(n) = 2^n, g(n) = 2^{2n-4}$" },
      { key: "d", text: "$f(n) = \\log(n!), g(n) = n^{1.01}$" }
    ],
    answer: ["b", "c", "d"],
    solution: `(a) $2^n$ grows faster than $n^2$, so false.<br>(b) $\\log f = \\log n \\log\\log n$, $\\log g = \\log n (\\log\\log n)^2$, so $f = o(g)$ — true.<br>(c) $2^{2n-4} = \\frac{1}{16}4^n$, so $2^n = o(4^n)$ — true.<br>(d) $\\log(n!) = \\Theta(n\\log n) = o(n^{1.01})$ — true.<br>Answer: (b), (c), (d).`
  },
  {
    id: 16037, displayId: "Q37", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MSQ", marks: 1,
    question: `For which of the following pairs is $f(n) = \\Omega(g(n))$ <b>not</b> true?`,
    options: [
      { key: "a", text: "$f(n) = 3^n, g(n) = 3^{2n}$" },
      { key: "b", text: "$f(n) = n\\log n, g(n) = (\\log n)^2$" },
      { key: "c", text: "$f(n) = 100^n, g(n) = n!$" },
      { key: "d", text: "$f(n) = n^{\\log\\log n}, g(n) = (\\log n)^{\\log n}$" }
    ],
    answer: ["a", "c"],
    solution: `(a) $3^n = o(9^n)$, so $f \\ne \\Omega(g)$.<br>(b) $n\\log n = \\omega((\\log n)^2)$, so $f = \\Omega(g)$.<br>(c) $100^n = o(n!)$, so $f \\ne \\Omega(g)$.<br>(d) Both equal $2^{\\log n \\log\\log n}$, so $f = \\Theta(g) = \\Omega(g)$.<br>Answer: (a), (c).`
  },
  {
    id: 16038, displayId: "Q38", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Let $f(n) = \\log n^2$ and $g(n) = 2\\sqrt{n}$, which of the following is correct?`,
    options: [
      { key: "a", text: "$f(n) \\in \\Omega(g(n))$, but $g(n) \\notin \\Omega(f(n))$" },
      { key: "b", text: "$f(n) \\notin \\Omega(g(n))$, but $g(n) \\in \\Omega(f(n))$" },
      { key: "c", text: "$f(n) \\notin \\Omega(g(n))$, and $g(n) \\notin \\Omega(f(n))$" },
      { key: "d", text: "$f(n) \\in \\Omega(g(n))$, and $g(n) \\in \\Omega(f(n))$" }
    ],
    answer: "b",
    solution: `$f(n) = 2\\log n$ and $g(n) = 2\\sqrt{n}$. Since $\\sqrt{n} = \\omega(\\log n)$, $g(n) \\in \\Omega(f(n))$ and $f(n) \\notin \\Omega(g(n))$.<br>Answer: (b).`
  },
  {
    id: 16039, displayId: "Q39", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MSQ", marks: 1,
    question: `The function $f(n) = n + \\frac{3n}{\\log n} + \\sqrt{n}$ is/are equivalent to:`,
    options: [
      { key: "a", text: "$\\theta(n)$" },
      { key: "b", text: "$O(n\\log n)$" },
      { key: "c", text: "$o(n^2)$" },
      { key: "d", text: "$\\omega(\\sqrt{n})$" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `The dominant term is $n$, so $f(n) = \\Theta(n)$.<br>A $\\Theta(n)$ function is also $O(n\\log n)$, $o(n^2)$, and $\\omega(\\sqrt{n})$. All four options are correct.<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 16040, displayId: "Q40", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MSQ", marks: 1,
    question: `Which of the following is/are true?`,
    options: [
      { key: "a", text: "$\\sum_{i=1}^{n} \\sqrt{i} \\in O(n^{1.5})$" },
      { key: "b", text: "$n! \\in O(n^{2n})$" },
      { key: "c", text: "$n^2\\log n \\in \\theta(n^2)$" },
      { key: "d", text: "$n^2 / \\log n \\in \\theta(n^2)$" }
    ],
    answer: ["a", "b"],
    solution: `(a) $\\sum_{i=1}^n i^{1/2} = \\Theta(n^{3/2}) \\subseteq O(n^{1.5})$ — true.<br>(b) $n! \\le n^n \\le n^{2n}$, so $n! \\in O(n^{2n})$ — true.<br>(c) False: $\\log n$ is not constant.<br>(d) False: $1/\\log n \\to 0$.<br>Answer: (a), (b).`
  },
  {
    id: 16041, displayId: "Q41", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the running time complexity of the following function?<pre class="code-block"><code>void function (int n) {
    int i, s = 1;
    for (i = 1; i &lt;= n; i++)
    {
        s = s + 2 * i;
        printf("zeal");
    }
}</code></pre>`,
    options: [
      { key: "a", text: "$\\theta(n)$" },
      { key: "b", text: "$\\theta(\\sqrt{n})$" },
      { key: "c", text: "$\\theta(\\log n)$" },
      { key: "d", text: "$\\theta(n^2)$" }
    ],
    answer: "a",
    solution: `The single <code>for</code> loop runs from $i = 1$ to $n$ with constant-time work per iteration, so the time complexity is $\\Theta(n)$.<br>Answer: (a).`
  },
  {
    id: 16042, displayId: "Q42", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the running time complexity of the following function?<pre class="code-block"><code>void function (int n)
{
    int i = 1; s = 0;
    while (s &lt; n)
    {
        s = s + 2 * i;
        printf("hello");
        i++;
    }
}</code></pre>`,
    options: [
      { key: "a", text: "$\\theta(n)$" },
      { key: "b", text: "$\\theta(\\sqrt{n})$" },
      { key: "c", text: "$\\theta(\\log n)$" },
      { key: "d", text: "none" }
    ],
    answer: "b",
    solution: `After $k$ iterations, $s = 2(1 + 2 + \\dots + k) = k(k+1)$.<br>The loop stops when $k(k+1) \\ge n \\implies k = \\Theta(\\sqrt{n})$.<br>Answer: (b).`
  },
  {
    id: 16043, displayId: "Q43", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the running time complexity of the following function?<pre class="code-block"><code>void function (int n) {
    int i, c = 0;
    for (i = 1; i * i &lt;= n; i++)
        c++;
}</code></pre>`,
    options: [
      { key: "a", text: "$\\theta(n)$" },
      { key: "b", text: "$\\theta(\\sqrt{n})$" },
      { key: "c", text: "$\\theta(\\log n)$" },
      { key: "d", text: "none" }
    ],
    answer: "b",
    solution: `The loop executes while $i^2 \\le n$, i.e., $i \\le \\sqrt{n}$, taking $\\Theta(\\sqrt{n})$ time.<br>Answer: (b).`
  },
  {
    id: 16044, displayId: "Q44", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the running time complexity of the following function?<pre class="code-block"><code>void function (int n) {
    int i, j;
    for (i = 0; i &lt;= n; i++)
        for (j = 0; j &lt;= i * i; j++)
            print("*");
}</code></pre>`,
    options: [
      { key: "a", text: "$\\theta(n^2)$" },
      { key: "b", text: "$\\theta(n^2\\log n)$" },
      { key: "c", text: "$\\theta(n\\log^2 n)$" },
      { key: "d", text: "$\\theta(n^3)$" }
    ],
    answer: "d",
    solution: `Total iterations $= \\sum_{i=0}^{n} (i^2 + 1) = \\frac{n(n+1)(2n+1)}{6} + (n+1) = \\Theta(n^3)$.<br>Answer: (d).`
  },
  {
    id: 16045, displayId: "Q45", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the running time complexity of the following function?<pre class="code-block"><code>void function (int n)
{
    int i, j, k, c = 0;
    for (i = n/3; i &lt;= n; i++)
        for (j = 1; (j + n/3) &lt;= n; j++)
            for (k = 1; k &lt;= n; k = k * 3)
                c++;
}</code></pre>`,
    options: [
      { key: "a", text: "$\\theta(n^2)$" },
      { key: "b", text: "$\\theta(n^2\\log n)$" },
      { key: "c", text: "$\\theta(n\\log^2 n)$" },
      { key: "d", text: "$\\theta(n^3)$" }
    ],
    answer: "b",
    solution: `Outer loop: $\\approx \\frac{2n}{3} = \\Theta(n)$.<br>Middle loop: $j \\le \\frac{2n}{3} \\implies \\Theta(n)$.<br>Inner loop: $k$ triples each time $\\implies \\Theta(\\log_3 n)$.<br>Product: $\\Theta(n^2\\log n)$.<br>Answer: (b).`
  },
  {
    id: 16046, displayId: "Q46", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the running time complexity of the following function?<pre class="code-block"><code>void function (int n) {
    int i, j, k, c = 0;
    for (i = n/4; i &lt;= n; i++)
        for (j = 1; j &lt;= 4*n; j = 4*j)
            for (k = 1; k &lt;= n; k = k*4)
                c++;
}</code></pre>`,
    options: [
      { key: "a", text: "$\\theta(n^2)$" },
      { key: "b", text: "$\\theta(n^2\\log n)$" },
      { key: "c", text: "$\\theta(n\\log^2 n)$" },
      { key: "d", text: "$\\theta(n^3)$" }
    ],
    answer: "c",
    solution: `Outer loop: $\\approx \\frac{3n}{4} = \\Theta(n)$.<br>Middle loop: $\\Theta(\\log_4(4n)) = \\Theta(\\log n)$.<br>Inner loop: $\\Theta(\\log_4 n) = \\Theta(\\log n)$.<br>Product: $\\Theta(n\\log^2 n)$.<br>Answer: (c).`
  },
  {
    id: 16047, displayId: "Q47", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the running time complexity of the following function?<pre class="code-block"><code>void function (int n)
{
    int i = 1;
    if (n == 1) return;
    for (; i &lt;= n; i++)
    {
        printf("*");
        break;
    }
}</code></pre>`,
    options: [
      { key: "a", text: "$\\theta(n)$" },
      { key: "b", text: "$\\theta(\\sqrt{n})$" },
      { key: "c", text: "$\\theta(\\log n)$" },
      { key: "d", text: "$\\theta(1)$" }
    ],
    answer: "d",
    solution: `The <code>break;</code> statement terminates the loop on the very first iteration, so the function runs in constant time $\\Theta(1)$.<br>Answer: (d).`
  },
  {
    id: 16048, displayId: "Q48", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the running time complexity of the following function?<pre class="code-block"><code>void function (int n)
{
    int k = sqrt(n);
    if (n % 2 == 0 || n % 3 == 0)
        print("not prime");
    else
    {
        for (int i = 5; i &lt;= k; i = i + 2)
            if (i % 6 == 1 || i % 6 == 5)
                printf("prime");
    }
}</code></pre>`,
    options: [
      { key: "a", text: "$\\theta(n)$" },
      { key: "b", text: "$\\theta(\\sqrt{n})$" },
      { key: "c", text: "$\\theta(\\log n)$" },
      { key: "d", text: "$\\theta(n^2)$" }
    ],
    answer: "b",
    solution: `In the worst case, the loop runs from $i = 5$ to $\\sqrt{n}$ stepping by $2$, taking $\\Theta(\\sqrt{n})$ time.<br>Answer: (b).`
  },
  {
    id: 16049, displayId: "Q49", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the running time complexity of the following function?<pre class="code-block"><code>void function (int n) {
    int i, j, s = 1;
    for (i = 1; i &lt;= n; i++)
    {
        s = s + i;
        for (j = i; j &lt;= s; j++)
            printf("*");
    }
}</code></pre>`,
    options: [
      { key: "a", text: "$\\theta(n^2)$" },
      { key: "b", text: "$\\theta(n^2\\log n)$" },
      { key: "c", text: "$\\theta(n\\log^2 n)$" },
      { key: "d", text: "$\\theta(n^3)$" }
    ],
    answer: "d",
    solution: `At iteration $i$, $s = 1 + \\frac{i(i+1)}{2}$. The inner loop executes $s - i + 1 = \\Theta(i^2)$ times.<br>Total $= \\sum_{i=1}^n \\Theta(i^2) = \\Theta(n^3)$.<br>Answer: (d).`
  },
  {
    id: 16050, displayId: "Q50", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the running time complexity of the following function?<pre class="code-block"><code>void function (int n) {
    int i, j, k = 0;
    for (i = 0; i &lt;= n; i++)
    {
        k = i + (k + 1);
        for (j = 1; j &lt;= k; j++)
            printf("*");
    }
}</code></pre>`,
    options: [
      { key: "a", text: "$\\theta(n^2)$" },
      { key: "b", text: "$\\theta(n\\log n)$" },
      { key: "c", text: "$\\theta(n)$" },
      { key: "d", text: "$\\theta(n^3)$" }
    ],
    answer: "d",
    solution: `After iteration $i$, $k = \\sum_{m=0}^i (m+1) = \\frac{(i+1)(i+2)}{2} = \\Theta(i^2)$.<br>Summing the inner loop over $i = 0 \\dots n$ gives $\\sum \\Theta(i^2) = \\Theta(n^3)$.<br>Answer: (d).`
  },
  {
    id: 16051, displayId: "Q51", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 2,
    question: `What is the time complexity of the following code?<pre class="code-block"><code>void foo(int n) {
    for (int i = 1; i &lt; pow(2, n); i *= 2) {
        if (i % pow(2, (n / 2)) == 0) {
            for (int j = i; j &lt; n; j++) {
                print "hello";
            }
        } else {
            print "world";
        }
    }
}</code></pre>`,
    options: [
      { key: "a", text: "$\\theta(n)$" },
      { key: "b", text: "$\\theta(n^2)$" },
      { key: "c", text: "$\\theta(n^{10})$" },
      { key: "d", text: "$\\theta(\\log n)$" }
    ],
    answer: "a",
    solution: `The outer loop runs $n$ times ($i = 1, 2, 4, \\dots, 2^{n-1}$).<br>The <code>if</code> condition triggers only when $i \\ge 2^{n/2}$, which for large $n$ is already much greater than $n$ — so the inner loop executes 0 times! Thus total work is $\\Theta(n)$.<br>Answer: (a).`
  },
  {
    id: 16052, displayId: "Q52", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the time complexity of the following code?<pre class="code-block"><code>sum = 0;
for (x = 0; x &lt; sqrt(2*n) / 2; ++x)
    for (y = x; y &lt; x + m; ++y)
        for (z = y; z &lt; y + m; ++z)
            sum = z + sum;</code></pre>`,
    options: [
      { key: "a", text: "$O(nm^2)$" },
      { key: "b", text: "$O(\\sqrt{n}m^2)$" },
      { key: "c", text: "$O(n^2m^2)$" },
      { key: "d", text: "$O(n^2\\log n)$" }
    ],
    answer: "b",
    solution: `Outer loop runs $\\sqrt{2n}/2 = \\Theta(\\sqrt{n})$ times.<br>Middle loop runs $m$ times (from $x$ to $x+m-1$).<br>Inner loop runs $m$ times (from $y$ to $y+m-1$).<br>Total: $O(\\sqrt{n}m^2)$.<br>Answer: (b).`
  },
  {
    id: 16053, displayId: "Q53", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the time complexity of the function <code>h(n)</code>?<pre class="code-block"><code>int f(int a, int b) {
    int sum = 0;
    for (int i = 0; i &lt; a; i++) sum += (i * b);
    return sum;
}
int h(int n) {
    int total = 0;
    if (n % 2 == 0) {
        total += f(n, n * n);
    } else {
        total += f(n * n, n);
    }
    total += f(n / 2, n / 2);
    total += f(1024, 4096);
    return total;
}</code></pre>`,
    options: [
      { key: "a", text: "$\\theta(n^2)$" },
      { key: "b", text: "$\\theta(n^3)$" },
      { key: "c", text: "$\\theta(n\\log n)$" },
      { key: "d", text: "$\\theta(n^4)$" }
    ],
    answer: "a",
    solution: `<code>f(a, b)</code> depends only on <code>a</code> and takes $\\Theta(a)$ time.<br>For odd $n$, <code>f(n*n, n)</code> takes $\\Theta(n^2)$ time; for even $n$, <code>f(n, n*n)</code> takes $\\Theta(n)$.<br>The other calls are $\\Theta(n)$ and $\\Theta(1)$. Hence the worst-case time complexity is $\\Theta(n^2)$.<br>Answer: (a).`
  },
  {
    id: 16054, displayId: "Q54", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the asymptotic value returned by the following function?<pre class="code-block"><code>int foo(int n) {
    int res = 0;
    while (n &gt; 0) {
        res += n;
        n = n / 2;
    }
    return res;
}</code></pre>`,
    options: [
      { key: "a", text: "$\\theta(n)$" },
      { key: "b", text: "$\\theta(n\\log n)$" },
      { key: "c", text: "$\\theta(n^{10})$" },
      { key: "d", text: "$\\theta(\\log n)$" }
    ],
    answer: "a",
    solution: `Note: the question asks for the <b>value returned</b> (not running time, which would be $\\Theta(\\log n)$).<br>Returned value $= n + \\lfloor n/2 \\rfloor + \\lfloor n/4 \\rfloor + \\dots \\approx 2n = \\Theta(n)$.<br>Answer: (a).`
  },
  {
    id: 16055, displayId: "Q55", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 2,
    question: `Consider the following function:<pre class="code-block"><code>int f(int k) {
    int x = 2;
    for (i = 1; i &lt;= k; i++) x = x * x;
    return x;
}</code></pre>If $n$ and $k$ are positive integers, then the least value of $k$ such that $f(k) &gt; n$ is approximately:`,
    options: [
      { key: "a", text: "$\\theta(\\log_2(\\log_2 n))$" },
      { key: "b", text: "$\\theta(\\log_2 n)$" },
      { key: "c", text: "$\\theta(n)$" },
      { key: "d", text: "$\\theta(n\\log_2 n)$" }
    ],
    answer: "a",
    solution: `Each iteration squares $x$: after $k$ iterations, $x = 2^{2^k}$.<br>Setting $2^{2^k} &gt; n \\implies 2^k &gt; \\log_2 n \\implies k &gt; \\log_2(\\log_2 n)$.<br>Answer: (a).`
  },
  {
    id: 16056, displayId: "Q56", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the time complexity of the following code segment?<pre class="code-block"><code>for (i = 0; i &lt; n; i++)
{
    for (j = 1; j &lt; n; j = j + 2)
    {
        ...
    }
}</code></pre>`,
    options: [
      { key: "a", text: "$\\Theta(n^2)$" },
      { key: "b", text: "$\\Theta(n\\log n)$" },
      { key: "c", text: "$\\Theta(n)$" },
      { key: "d", text: "$\\Theta(1)$" }
    ],
    answer: "a",
    solution: `Outer loop runs $n$ times; inner loop runs $\\approx n/2$ times.<br>Total iterations $= \\Theta(n^2)$.<br>Answer: (a).`
  },
  {
    id: 16057, displayId: "Q57", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the time complexity of the following code segment?<pre class="code-block"><code>for (i = 0; i &lt; n - 2; i++) {
    for (j = 0; j &lt; 100; j = j + 2) {
        for (k = 1; k &lt; 3 * n; k++) {
            ...
        }
    }
}</code></pre>`,
    options: [
      { key: "a", text: "$\\Theta(n^2)$" },
      { key: "b", text: "$\\Theta(n\\log n)$" },
      { key: "c", text: "$\\Theta(n)$" },
      { key: "d", text: "$\\Theta(1)$" }
    ],
    answer: "a",
    solution: `Outer loop: $n - 2 = \\Theta(n)$.<br>Middle loop: constant $50 = \\Theta(1)$.<br>Inner loop: $3n - 1 = \\Theta(n)$.<br>Product: $\\Theta(n^2)$.<br>Answer: (a).`
  },
  {
    id: 16058, displayId: "Q58", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the time complexity of the following code segment?<pre class="code-block"><code>for (i = 0; i &lt; n; i = i * 2) {
    for (j = 1; j &lt; n; j++) {
        ...
    }
}</code></pre>`,
    options: [
      { key: "a", text: "$\\Theta(n^2)$" },
      { key: "b", text: "$\\Theta(n\\log n)$" },
      { key: "c", text: "$\\Theta(n)$" },
      { key: "d", text: "$\\Theta(1)$" }
    ],
    answer: "d",
    solution: `Since <code>i</code> is initialized to <code>0</code>, the update <code>i = i * 2</code> keeps <code>i = 0</code> forever (so the loop does not progress logarithmically; in practice it is an infinite loop). The official answer key lists (d) $\\Theta(1)$.<br>Answer: (d).`
  },
  {
    id: 16059, displayId: "Q59", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 2,
    question: `What is the time complexity of the following code segment?<pre class="code-block"><code>for i = 1 to n do
    j = n
    while i * i &lt; j do
        j = j - 1
end for</code></pre>`,
    options: [
      { key: "a", text: "$\\Theta(n^2)$" },
      { key: "b", text: "$\\Theta(n\\log n)$" },
      { key: "c", text: "$\\Theta(n^{3/2})$" },
      { key: "d", text: "$\\Theta(1)$" }
    ],
    answer: "c",
    solution: `The <code>while</code> loop runs only when $i^2 &lt; n$, i.e., for $1 \\le i &lt; \\sqrt{n}$, executing $n - i^2$ times per iteration.<br>Total work $= \\sum_{i=1}^{\\sqrt{n}} (n - i^2) + \\sum_{i=\\sqrt{n}}^{n} 1 = \\frac{2}{3}n^{3/2} + \\Theta(n) = \\Theta(n^{3/2})$.<br>Answer: (c).`
  },
  {
    id: 16060, displayId: "Q60", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `The time complexity of an algorithm that prints all subsets of size 2 of the set $\\{1, 2, 3, \\dots, n\\}$ is:`,
    options: [
      { key: "a", text: "$O(n)$" },
      { key: "b", text: "$O(n\\log n)$" },
      { key: "c", text: "$O(n^2)$" },
      { key: "d", text: "$O(\\log n)$" }
    ],
    answer: "c",
    solution: `The number of subsets of size 2 is $\\binom{n}{2} = \\frac{n(n-1)}{2} = \\Theta(n^2)$, so printing all of them takes $O(n^2)$ time.<br>Answer: (c).`
  }
];
