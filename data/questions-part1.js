window.QUESTIONS_PART1 = [
  {
    id: 1,
    type: "NAT",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "The value of $\\lim_{x \\to 1}(12x^2 - 3x + 8)$ is equal to ________.",
    answer: "17",
    solution: "$$\\lim_{x \\to 1}(12x^2 - 3x + 8) = 12(1)^2 - 3(1) + 8 = 17$$"
  },
  {
    id: 2,
    type: "NAT",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 1} \\frac{x^2 - 2x + 1}{x^2 + 1} =$ ________.",
    answer: "0",
    solution: "Substituting $x = 1$ directly:$$\\lim_{x \\to 1} \\frac{x^2 - 2x + 1}{x^2 + 1} = \\frac{(1)^2 - 2(1) + 1}{(1)^2 + 1} = \\frac{0}{2} = 0$$"
  },
  {
    id: 3,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "What is the value of $L = \\lim_{x \\to 0} \\frac{x^2 - 2x + 2}{x^2}$?",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$\\infty$" },
      { key: "d", text: "doesn't exist" }
    ],
    answer: "c",
    solution: "Substituting $x = 0$:$$L = \\frac{0^2 - 0 + 2}{0} = \\frac{2}{0} \\to \\infty$$"
  },
  {
    id: 4,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "What is the value of $L = \\lim_{x \\to 1} \\frac{x^2 - 3x + 2}{2x^2 - 7x + 5}$?",
    options: [
      { key: "a", text: "$-\\frac{1}{3}$" },
      { key: "b", text: "$\\frac{1}{3}$" },
      { key: "c", text: "$\\frac{1}{2}$" },
      { key: "d", text: "doesn't exist" }
    ],
    answer: "b",
    solution: "Clearly $L$ is in $\\frac{0}{0}$ form. Applying L'Hôpital's rule:$$L = \\lim_{x \\to 1} \\frac{2x - 3}{4x - 7} = \\frac{2(1) - 3}{4(1) - 7} = \\frac{-1}{-3} = \\frac{1}{3}$$"
  },
  {
    id: 5,
    type: "NAT",
    marks: 2,
    topic: "Limit, Continuity & Differentiability",
    question: "What is the value of $L = \\lim_{x \\to 1} \\frac{x^3 - x^2 \\log x + \\log x - 1}{x^2 - 1}$?",
    answer: "1.5",
    accept: ["1.5", "3/2"],
    solution: "Clearly $L$ is in $\\frac{0}{0}$ form. Applying L'Hôpital's rule:$$L = \\lim_{x \\to 1} \\frac{3x^2 - 2x \\log x - x + \\frac{1}{x}}{2x} = \\frac{3(1)^2 - 0 - 1 + 1}{2(1)} = \\frac{3}{2} = 1.5$$"
  },
  {
    id: 6,
    type: "MSQ",
    marks: 2,
    topic: "Limit, Continuity & Differentiability",
    question: "Which of the following statement(s) is/are true?",
    options: [
      { key: "a", text: "$\\lim_{x \\to 5} \\frac{\\sin(x - 5)}{2x - 10} = 0.5$" },
      { key: "b", text: "$\\lim_{x \\to 2} \\frac{\\tan(x - 2)}{x^2 - x - 2} = \\frac{1}{3}$" },
      { key: "c", text: "$\\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x = e$" },
      { key: "d", text: "$\\lim_{x \\to 0} \\frac{\\log_e(1 + x)}{x} = 1$" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "(a) $\\frac{0}{0}$ form → L'Hôpital: $\\lim_{x \\to 5} \\frac{\\cos(x-5)}{2} = \\frac{1}{2} = 0.5$. **(True)**<br>(b) $\\frac{0}{0}$ form → L'Hôpital: $\\lim_{x \\to 2} \\frac{\\sec^2(x-2)}{2x-1} = \\frac{1}{3}$. **(True)**<br>(c) $1^\\infty$ form → $e^{\\lim_{x \\to \\infty} x(1 + \\frac{1}{x} - 1)} = e^1 = e$. **(True)**<br>(d) $\\frac{0}{0}$ form → L'Hôpital: $\\lim_{x \\to 0} \\frac{1/(1+x)}{1} = 1$. **(True)**"
  },
  {
    id: 7,
    type: "MSQ",
    marks: 2,
    topic: "Limit, Continuity & Differentiability",
    question: "Which of the following option(s) is/are true?",
    options: [
      { key: "a", text: "$\\lim_{x \\to 0} \\frac{\\log_a(1 + x)}{x} = \\log_a e$" },
      { key: "b", text: "$\\lim_{x \\to 0} \\frac{a^x - 1}{x} = 1$" },
      { key: "c", text: "$\\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1$" },
      { key: "d", text: "$\\lim_{x \\to 0} \\frac{\\sin^{-1} x}{x} = 1$" }
    ],
    answer: ["a", "c", "d"],
    solution: "(a) $\\lim_{x \\to 0} \\frac{\\log_e(1+x)}{x \\log_e a} = \\frac{1}{\\log_e a} = \\log_a e$. **(True)**<br>(b) $\\frac{0}{0}$ form → L'Hôpital: $\\lim_{x \\to 0} a^x \\log_e a = \\log_e a \\ne 1$. **(False)**<br>(c) $\\frac{0}{0}$ form → L'Hôpital: $\\lim_{x \\to 0} e^x = 1$. **(True)**<br>(d) $\\frac{0}{0}$ form → L'Hôpital: $\\lim_{x \\to 0} \\frac{1}{\\sqrt{1-x^2}} = 1$. **(True)**"
  },
  {
    id: 8,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{h \\to 0} \\frac{\\sqrt{x + h} - \\sqrt{x}}{h}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$\\frac{1}{\\sqrt{x}}$" },
      { key: "c", text: "$\\frac{-1}{2\\sqrt{x}}$" },
      { key: "d", text: "$\\frac{1}{2\\sqrt{x}}$" }
    ],
    answer: "d",
    solution: "$\\frac{0}{0}$ form. Applying L'Hôpital's rule with respect to $h$:$$\\lim_{h \\to 0} \\frac{\\frac{1}{2\\sqrt{x+h}} - 0}{1} = \\frac{1}{2\\sqrt{x}}$$"
  },
  {
    id: 9,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} \\frac{\\sqrt{x + 5} - \\sqrt{5 - x}}{\\sqrt{x + 7} - \\sqrt{7 - x}}$ is equal to",
    options: [
      { key: "a", text: "$\\sqrt{35}$" },
      { key: "b", text: "$\\frac{1}{\\sqrt{35}}$" },
      { key: "c", text: "$\\sqrt{\\frac{7}{5}}$" },
      { key: "d", text: "$\\sqrt{\\frac{5}{7}}$" }
    ],
    answer: "c",
    solution: "$\\frac{0}{0}$ form. Applying L'Hôpital's rule:$$\\lim_{x \\to 0} \\frac{\\frac{1}{2\\sqrt{x+5}} - \\frac{-1}{2\\sqrt{5-x}}}{\\frac{1}{2\\sqrt{x+7}} - \\frac{-1}{2\\sqrt{7-x}}} = \\frac{1/\\sqrt{5}}{1/\\sqrt{7}} = \\sqrt{\\frac{7}{5}}$$"
  },
  {
    id: 10,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 64} \\frac{\\sqrt[3]{128 - x} - 4}{x - 64}$ is equal to",
    options: [
      { key: "a", text: "$\\frac{1}{16}$" },
      { key: "b", text: "$\\frac{-1}{16}$" },
      { key: "c", text: "$\\frac{1}{48}$" },
      { key: "d", text: "none of these" }
    ],
    answer: "d",
    solution: "$\\frac{0}{0}$ form. Applying L'Hôpital's rule:$$\\lim_{x \\to 64} \\frac{-\\frac{1}{3}(128 - x)^{-2/3}}{1} = \\frac{-1}{3 \\cdot 64^{2/3}} = \\frac{-1}{3 \\cdot 16} = \\frac{-1}{48}$$Since $-\\frac{1}{48}$ is not in options (a)–(c), the answer is **none of these**."
  },
  {
    id: 11,
    type: "NAT",
    marks: 2,
    topic: "Limit, Continuity & Differentiability",
    question: "If $\\lim_{x \\to 4} \\frac{x^{3/2} - k^{3/2}}{2x - 8} = 1.5$, what is the value of $k$?",
    answer: "4",
    solution: "As the denominator tends to $0$ and the limit is finite, the numerator must also tend to $0$:$$4^{3/2} - k^{3/2} = 0 \\implies k = 4$$(Checking with L'Hôpital's rule: $\\lim_{x \\to 4} \\frac{\\frac{3}{2}x^{1/2}}{2} = \\frac{3}{4} \\cdot 2 = 1.5$.)"
  },
  {
    id: 12,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 1} \\frac{\\sqrt[3]{x} + \\sqrt{x} + x\\sqrt{x} - 3}{x^3 - 1}$ is equal to",
    options: [
      { key: "a", text: "$\\frac{7}{9}$" },
      { key: "b", text: "$-\\frac{7}{9}$" },
      { key: "c", text: "$\\frac{9}{7}$" },
      { key: "d", text: "none of these" }
    ],
    answer: "a",
    solution: "Rewrite as $\\lim_{x \\to 1} \\frac{x^{1/3} + x^{1/2} + x^{3/2} - 3}{x^3 - 1}$ ($\\frac{0}{0}$ form). Applying L'Hôpital's rule:$$\\lim_{x \\to 1} \\frac{\\frac{1}{3}x^{-2/3} + \\frac{1}{2}x^{-1/2} + \\frac{3}{2}x^{1/2}}{3x^2} = \\frac{\\frac{1}{3} + \\frac{1}{2} + \\frac{3}{2}}{3} = \\frac{7/3}{3} = \\frac{7}{9}$$"
  },
  {
    id: 13,
    type: "MCQ",
    marks: 2,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 1} \\frac{x^{p+1} - (p+1)x + p}{(x - 1)^2}$ is equal to",
    options: [
      { key: "a", text: "$p^2$" },
      { key: "b", text: "$p^2 + p$" },
      { key: "c", text: "$p^2 + \\frac{p}{2}$" },
      { key: "d", text: "$\\frac{p(p+1)}{2}$" }
    ],
    answer: "d",
    solution: "$\\frac{0}{0}$ form. Applying L'Hôpital's rule twice:$$\\lim_{x \\to 1} \\frac{(p+1)x^p - (p+1)}{2(x-1)} = \\lim_{x \\to 1} \\frac{(p+1)p x^{p-1}}{2} = \\frac{p(p+1)}{2}$$"
  },
  {
    id: 14,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 2} \\frac{(1 + x)^n - 3^n}{x - 2}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$3^n - 1$" },
      { key: "c", text: "$n \\cdot 3^n - 1$" },
      { key: "d", text: "$n \\cdot 3^{n-1}$" }
    ],
    answer: "d",
    solution: "$\\frac{0}{0}$ form. Applying L'Hôpital's rule:$$\\lim_{x \\to 2} \\frac{n(1+x)^{n-1}}{1} = n(1+2)^{n-1} = n \\cdot 3^{n-1}$$"
  },
  {
    id: 15,
    type: "NAT",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to \\infty} 2^{-x} \\sin(2^x)$ is equal to ________.",
    answer: "0",
    solution: "$$\\lim_{x \\to \\infty} \\frac{\\sin(2^x)}{2^x}$$Since $\\sin(2^x)$ is bounded in $[-1, 1]$ and $2^x \\to \\infty$, the limit is $0$."
  },
  {
    id: 16,
    type: "MSQ",
    marks: 2,
    topic: "Limit, Continuity & Differentiability",
    question: "Which of the following option(s) is/are true?",
    options: [
      { key: "a", text: "$\\lim_{x \\to 0} \\frac{1/x}{\\operatorname{cosec} x} = 1$" },
      { key: "b", text: "$\\lim_{x \\to \\infty} \\frac{\\sin x}{x} = 0$" },
      { key: "c", text: "$\\lim_{x \\to \\infty} x \\sin\\left(\\frac{1}{x}\\right) = 1$" },
      { key: "d", text: "$\\lim_{x \\to 0} x \\sin\\left(\\frac{1}{x}\\right) = 0$" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "(a) $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$. **(True)**<br>(b) $\\sin x$ is bounded in $[-1,1]$, divided by $\\infty \\to 0$. **(True)**<br>(c) Let $t = 1/x \\to 0$: $\\lim_{t \\to 0} \\frac{\\sin t}{t} = 1$. **(True)**<br>(d) $x \\to 0$ multiplied by bounded $\\sin(1/x) \\in [-1,1] \\to 0$. **(True)**"
  },
  {
    id: 17,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to \\infty} e^x \\sin\\left(\\frac{d}{e^x}\\right)$ is equal to",
    options: [
      { key: "a", text: "$1$" },
      { key: "b", text: "$d$" },
      { key: "c", text: "$de$" },
      { key: "d", text: "$d/e$" }
    ],
    answer: "b",
    solution: "Let $y = \\frac{d}{e^x}$. As $x \\to \\infty$, $y \\to 0$ and $e^x = \\frac{d}{y}$:$$\\lim_{y \\to 0} \\frac{d}{y} \\sin(y) = d \\lim_{y \\to 0} \\frac{\\sin y}{y} = d$$"
  },
  {
    id: 18,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to \\infty} \\sqrt{\\frac{x - \\sin x}{x + \\cos^2 x}}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$\\infty$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "Divide numerator and denominator inside the square root by $x$:$$\\lim_{x \\to \\infty} \\sqrt{\\frac{1 - \\frac{\\sin x}{x}}{1 + \\frac{\\cos^2 x}{x}}} = \\sqrt{\\frac{1 - 0}{1 + 0}} = 1$$"
  },
  {
    id: 19,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} \\frac{\\sin \\alpha x}{\\sin \\beta x}$ is equal to",
    options: [
      { key: "a", text: "$\\alpha\\beta$" },
      { key: "b", text: "$\\frac{\\alpha}{\\beta}$" },
      { key: "c", text: "$\\frac{\\beta}{\\alpha}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "$$\\lim_{x \\to 0} \\frac{\\frac{\\sin \\alpha x}{\\alpha x} \\cdot \\alpha x}{\\frac{\\sin \\beta x}{\\beta x} \\cdot \\beta x} = \\frac{1 \\cdot \\alpha}{1 \\cdot \\beta} = \\frac{\\alpha}{\\beta}$$"
  },
  {
    id: 20,
    type: "NAT",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2}$ is equal to ________.",
    answer: "0.5",
    accept: ["0.5", "1/2"],
    solution: "$\\frac{0}{0}$ form. Applying L'Hôpital's rule:$$\\lim_{x \\to 0} \\frac{\\sin x}{2x} = \\frac{1}{2} = 0.5$$"
  },
  {
    id: 21,
    type: "NAT",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} \\frac{2x - \\tan^{-1} x}{4x + \\sin^{-1} x}$ is equal to ________.",
    answer: "0.2",
    accept: ["0.2", "1/5"],
    solution: "$\\frac{0}{0}$ form. Applying L'Hôpital's rule:$$\\lim_{x \\to 0} \\frac{2 - \\frac{1}{1 + x^2}}{4 + \\frac{1}{\\sqrt{1 - x^2}}} = \\frac{2 - 1}{4 + 1} = \\frac{1}{5} = 0.2$$"
  },
  {
    id: 22,
    type: "MSQ",
    marks: 2,
    topic: "Limit, Continuity & Differentiability",
    question: "Which of the following option(s) is/are true?",
    options: [
      { key: "a", text: "$\\lim_{x \\to 0} \\frac{\\sin^{-1} x}{x} = 0$" },
      { key: "b", text: "$\\lim_{x \\to \\infty} \\frac{\\frac{\\pi}{2} - \\tan^{-1} x}{1/x} = 1$" },
      { key: "c", text: "$\\lim_{x \\to 0} \\frac{\\tan^{-1} x}{x} = 1$" },
      { key: "d", text: "$\\lim_{x \\to 0} \\frac{\\cos^{-1} x}{x} = -1$" }
    ],
    answer: ["b", "c"],
    solution: "(a) $\\lim_{x \\to 0} \\frac{\\sin^{-1} x}{x} = 1 \\ne 0$. **(False)**<br>(b) $\\frac{0}{0}$ form → L'Hôpital: $\\lim_{x \\to \\infty} \\frac{-1/(1+x^2)}{-1/x^2} = \\lim_{x \\to \\infty} \\frac{x^2}{1+x^2} = 1$. **(True)**<br>(c) $\\frac{0}{0}$ form → L'Hôpital: $\\lim_{x \\to 0} \\frac{1/(1+x^2)}{1} = 1$. **(True)**<br>(d) At $x \\to 0$, $\\frac{\\cos^{-1} 0}{0} = \\frac{\\pi/2}{0} \\to \\infty$. **(False)**"
  },
  {
    id: 23,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to y} \\frac{\\sin^2 x - \\sin^2 y}{x^2 - y^2}$ is equal to",
    options: [
      { key: "a", text: "$\\frac{\\sin y}{y}$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$\\frac{\\sin 2y}{2y}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: "$\\frac{0}{0}$ form. Applying L'Hôpital's rule with respect to $x$:$$\\lim_{x \\to y} \\frac{2\\sin x \\cos x}{2x} = \\lim_{x \\to y} \\frac{\\sin 2x}{2x} = \\frac{\\sin 2y}{2y}$$"
  },
  {
    id: 24,
    type: "NAT",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} \\frac{2x^4 - x + 25}{3x^3 - 5x^2 + 100}$ is equal to ________.",
    answer: "0.25",
    accept: ["0.25", "1/4"],
    solution: "Substitute $x = 0$:$$\\frac{0 - 0 + 25}{0 - 0 + 100} = \\frac{25}{100} = 0.25$$"
  },
  {
    id: 25,
    type: "NAT",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} \\frac{20x^4 - 5x}{3x^5 - 15x^2 + 10}$ is equal to ________.",
    answer: "0",
    solution: "Substitute $x = 0$:$$\\frac{0 - 0}{0 - 0 + 10} = \\frac{0}{10} = 0$$"
  },
  {
    id: 26,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} \\frac{2x^4 - 15x + 5}{3x^5 - 15x^2}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$2/3$" },
      { key: "c", text: "$\\infty$" },
      { key: "d", text: "$5$" }
    ],
    answer: "c",
    solution: "Substitute $x = 0$:$$\\frac{0 - 0 + 5}{0 - 0} = \\frac{5}{0} \\to \\infty$$"
  },
  {
    id: 27,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} \\frac{2x^4 + 15x}{3x^4 - 5x^2}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$2/3$" },
      { key: "c", text: "$\\infty$" },
      { key: "d", text: "$3$" }
    ],
    answer: "c",
    solution: "Factor out $x$ and simplify:$$\\lim_{x \\to 0} \\frac{2x^3 + 15}{3x^3 - 5x} = \\frac{15}{0} \\to \\infty$$"
  },
  {
    id: 28,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to \\infty} \\frac{2x^4 - x + 25}{3x^{10} - 5x^2 + 100}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$2/3$" },
      { key: "c", text: "$\\infty$" },
      { key: "d", text: "$0.25$" }
    ],
    answer: "a",
    solution: "Divide numerator and denominator by $x^{10}$:$$\\lim_{x \\to \\infty} \\frac{\\frac{2}{x^6} - \\frac{1}{x^9} + \\frac{25}{x^{10}}}{3 - \\frac{5}{x^8} + \\frac{100}{x^{10}}} = \\frac{0}{3} = 0$$"
  },
  {
    id: 29,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to \\infty} \\frac{2x^4 + 15x}{3x^4 - 5x^2}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$2/3$" },
      { key: "c", text: "$\\infty$" },
      { key: "d", text: "$0.25$" }
    ],
    answer: "b",
    solution: "Divide numerator and denominator by $x^4$:$$\\lim_{x \\to \\infty} \\frac{2 + \\frac{15}{x^3}}{3 - \\frac{5}{x^2}} = \\frac{2}{3}$$"
  },
  {
    id: 30,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to \\infty} \\frac{2x^4 + 15x + 10}{3x^3 - 5x^2 - 5}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$2/3$" },
      { key: "c", text: "$\\infty$" },
      { key: "d", text: "$2$" }
    ],
    answer: "c",
    solution: "Divide numerator and denominator by $x^4$:$$\\lim_{x \\to \\infty} \\frac{2 + \\frac{15}{x^3} + \\frac{10}{x^4}}{\\frac{3}{x} - \\frac{5}{x^2} - \\frac{5}{x^4}} = \\frac{2}{0} \\to \\infty$$"
  },
  {
    id: 31,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{n \\to \\infty} \\frac{(n+2)! + (n+1)!}{(n+2)! - (n+1)!}$ is equal to",
    options: [
      { key: "a", text: "$\\frac{1}{2}$" },
      { key: "b", text: "$-1$" },
      { key: "c", text: "$-\\frac{1}{2}$" },
      { key: "d", text: "$1$" }
    ],
    answer: "d",
    solution: "Factor out $(n+1)!$:$$\\lim_{n \\to \\infty} \\frac{(n+1)![(n+2)+1]}{(n+1)![(n+2)-1]} = \\lim_{n \\to \\infty} \\frac{n+3}{n+1} = \\lim_{n \\to \\infty} \\frac{1 + 3/n}{1 + 1/n} = 1$$"
  },
  {
    id: 32,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{n \\to \\infty} \\left(\\frac{1^2}{n^3} + \\frac{2^2}{n^3} + \\frac{3^2}{n^3} + \\cdots + \\frac{n^2}{n^3}\\right)$ is equal to",
    options: [
      { key: "a", text: "$\\frac{1}{3}$" },
      { key: "b", text: "$-1$" },
      { key: "c", text: "$-\\frac{1}{3}$" },
      { key: "d", text: "$1$" }
    ],
    answer: "a",
    solution: "$$\\lim_{n \\to \\infty} \\frac{1}{n^3} \\sum_{k=1}^n k^2 = \\lim_{n \\to \\infty} \\frac{n(n+1)(2n+1)}{6n^3} = \\frac{2}{6} = \\frac{1}{3}$$"
  },
  {
    id: 33,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{n \\to \\infty} \\left(n - \\sqrt{n^2 + n}\\right)$ is equal to",
    options: [
      { key: "a", text: "$\\frac{1}{2}$" },
      { key: "b", text: "$-1$" },
      { key: "c", text: "$-\\frac{1}{2}$" },
      { key: "d", text: "$1$" }
    ],
    answer: "c",
    solution: "Rationalize or write as $\\frac{0}{0}$ form:$$\\lim_{n \\to \\infty} \\frac{n^2 - (n^2 + n)}{n + \\sqrt{n^2 + n}} = \\lim_{n \\to \\infty} \\frac{-n}{n\\left(1 + \\sqrt{1 + 1/n}\\right)} = -\\frac{1}{2}$$"
  },
  {
    id: 34,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{n \\to \\infty} n\\left(\\sqrt{n^2 + k} - n\\right)$ is equal to [Assume $k$ is a natural number]",
    options: [
      { key: "a", text: "$\\frac{k}{2}$" },
      { key: "b", text: "$-k$" },
      { key: "c", text: "$-\\frac{k}{2}$" },
      { key: "d", text: "$0$" }
    ],
    answer: "a",
    solution: "Multiply and divide by $\\left(\\sqrt{n^2 + k} + n\\right)$:$$\\lim_{n \\to \\infty} \\frac{n[(n^2+k) - n^2]}{n\\left(\\sqrt{1 + k/n^2} + 1\\right)} = \\frac{k}{1 + 1} = \\frac{k}{2}$$"
  },
  {
    id: 35,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to a} \\frac{\\log(1 + x - a)}{x - a}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$\\infty$" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: "$\\frac{0}{0}$ form. Applying L'Hôpital's rule:$$\\lim_{x \\to a} \\frac{1/(1 + x - a)}{1} = \\frac{1}{1} = 1$$"
  },
  {
    id: 36,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to \\infty} x \\log\\left(1 + \\frac{1}{x}\\right)$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$\\infty$" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: "Rewrite as $\\lim_{x \\to \\infty} \\frac{\\log(1 + 1/x)}{1/x}$ ($\\frac{0}{0}$ form). Applying L'Hôpital's rule:$$\\lim_{x \\to \\infty} \\frac{\\frac{1}{1+1/x}(-1/x^2)}{-1/x^2} = \\frac{1}{1 + 0} = 1$$"
  },
  {
    id: 37,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} \\frac{\\log(1 + kx)}{x}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$k$" },
      { key: "c", text: "$\\infty$" },
      { key: "d", text: "$1/k$" }
    ],
    answer: "b",
    solution: "$\\frac{0}{0}$ form. Applying L'Hôpital's rule:$$\\lim_{x \\to 0} \\frac{k/(1 + kx)}{1} = k$$"
  },
  {
    id: 38,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to \\infty} x\\{\\log_e(x + k) - \\log_e x\\}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$k$" },
      { key: "c", text: "$\\infty$" },
      { key: "d", text: "$1/k$" }
    ],
    answer: "b",
    solution: "Rewrite as $\\lim_{x \\to \\infty} \\frac{\\log_e(1 + k/x)}{1/x}$ ($\\frac{0}{0}$ form). Applying L'Hôpital's rule:$$\\lim_{x \\to \\infty} \\frac{\\frac{1}{1+k/x}(-k/x^2)}{-1/x^2} = \\frac{k}{1 + 0} = k$$"
  },
  {
    id: 39,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} \\frac{e^{kx} - 1}{x}$ is equal to",
    options: [
      { key: "a", text: "$1$" },
      { key: "b", text: "$ke$" },
      { key: "c", text: "$k$" },
      { key: "d", text: "$k/e$" }
    ],
    answer: "c",
    solution: "$\\frac{0}{0}$ form. Applying L'Hôpital's rule:$$\\lim_{x \\to 0} \\frac{ke^{kx}}{1} = k \\cdot e^0 = k$$"
  },
  {
    id: 40,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} \\frac{a^{kx} - 1}{x}$ is equal to",
    options: [
      { key: "a", text: "$\\log_e a$" },
      { key: "b", text: "$k \\cdot \\log_e a$" },
      { key: "c", text: "$k$" },
      { key: "d", text: "$k/e$" }
    ],
    answer: "b",
    solution: "$\\frac{0}{0}$ form. Applying L'Hôpital's rule:$$\\lim_{x \\to 0} \\frac{a^{kx} \\log_e a \\cdot k}{1} = k \\log_e a$$"
  },
  {
    id: 41,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} \\frac{a^x - b^x}{x}$ is equal to",
    options: [
      { key: "a", text: "$1$" },
      { key: "b", text: "$\\log_e \\frac{a}{b}$" },
      { key: "c", text: "$\\log_e ab$" },
      { key: "d", text: "$a/b$" }
    ],
    answer: "b",
    solution: "$\\frac{0}{0}$ form. Applying L'Hôpital's rule:$$\\lim_{x \\to 0} \\frac{a^x \\log_e a - b^x \\log_e b}{1} = \\log_e a - \\log_e b = \\log_e\\left(\\frac{a}{b}\\right)$$"
  }
];
