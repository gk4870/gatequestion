window.QUESTIONS_PART4 = [
  {
    id: 129,
    type: "NAT",
    marks: 2,
    topic: "Advanced Level",
    question: "$\\lim_{x \\to 0} \\frac{1 - \\cos(1 - \\cos x)}{x^4}$ is equal to ________.",
    answer: "0.125",
    accept: ["0.125", "1/8"],
    solution: "Using Taylor expansions (or L'Hôpital's rule 4 times): $1 - \\cos x \\approx \\frac{x^2}{2}$ and $1 - \\cos u \\approx \\frac{u^2}{2}$:$$\\lim_{x \\to 0} \\frac{\\frac{1}{2}(x^2/2)^2}{x^4} = \\frac{1}{8} = 0.125$$"
  },
  {
    id: 130,
    type: "MCQ",
    marks: 1,
    topic: "Advanced Level",
    question: "$\\lim_{x \\to a} \\frac{x\\sin a - a\\sin x}{x - a}$ is equal to",
    options: [
      { key: "a", text: "$a\\sin a + \\cos a$" },
      { key: "b", text: "$a\\sin a - \\cos a$" },
      { key: "c", text: "$\\sin a - \\cos a$" },
      { key: "d", text: "$\\sin a - a\\cos a$" }
    ],
    answer: "d",
    solution: "$\\frac{0}{0}$ form. Applying L'Hôpital's rule:$$\\lim_{x \\to a} \\frac{\\sin a - a\\cos x}{1} = \\sin a - a\\cos a$$"
  },
  {
    id: 131,
    type: "NAT",
    marks: 2,
    topic: "Advanced Level",
    question: "$\\lim_{x \\to 0} \\frac{1 - \\cos x \\sqrt{\\cos 2x}}{x^2}$ is equal to ________.",
    answer: "1.5",
    accept: ["1.5", "3/2"],
    solution: "Using small-angle approximations $\\cos x \\approx 1 - \\frac{x^2}{2}$ and $\\sqrt{\\cos 2x} \\approx \\sqrt{1 - 2x^2} \\approx 1 - x^2$:$$\\cos x \\sqrt{\\cos 2x} \\approx 1 - \\frac{3}{2}x^2 \\implies \\lim_{x \\to 0} \\frac{1 - (1 - \\frac{3}{2}x^2)}{x^2} = \\frac{3}{2} = 1.5$$"
  },
  {
    id: 132,
    type: "MCQ",
    marks: 2,
    topic: "Advanced Level",
    question: "$\\lim_{h \\to 0^+} \\frac{2e^{1/h} - 3}{1 - 3e^{1/h}}$ is equal to",
    options: [
      { key: "a", text: "$\\frac{1}{3}$" },
      { key: "b", text: "$\\frac{2}{3}$" },
      { key: "c", text: "$-\\frac{2}{3}$" },
      { key: "d", text: "$-\\frac{3}{2}$" }
    ],
    answer: "c",
    solution: "Divide numerator and denominator by $e^{1/h}$:$$\\lim_{h \\to 0^+} \\frac{2 - 3e^{-1/h}}{e^{-1/h} - 3} = \\frac{2 - 0}{0 - 3} = -\\frac{2}{3}$$"
  },
  {
    id: 133,
    type: "MCQ",
    marks: 2,
    topic: "Advanced Level",
    question: "$\\lim_{x \\to 0} \\left((ab)^x - a^x - b^x + 1\\right)\\frac{1}{x^2}$ is equal to",
    options: [
      { key: "a", text: "$\\log_e ab$" },
      { key: "b", text: "$\\log_e \\frac{a}{b}$" },
      { key: "c", text: "$\\log_e a \\times \\log_e b$" },
      { key: "d", text: "none" }
    ],
    answer: "c",
    solution: "Factor the numerator as $(a^x - 1)(b^x - 1)$:$$\\lim_{x \\to 0} \\left(\\frac{a^x - 1}{x}\\right)\\left(\\frac{b^x - 1}{x}\\right) = \\log_e a \\times \\log_e b$$"
  },
  {
    id: 134,
    type: "MCQ",
    marks: 2,
    topic: "Advanced Level",
    question: "$\\lim_{x \\to 0} \\frac{a^{\\tan x} - a^x}{\\tan x - x}$ is equal to",
    options: [
      { key: "a", text: "$\\log_e a$" },
      { key: "b", text: "$e$" },
      { key: "c", text: "$1$" },
      { key: "d", text: "$1/e$" }
    ],
    answer: "a",
    solution: "Factor out $a^x$:$$\\lim_{x \\to 0} a^x \\cdot \\frac{a^{\\tan x - x} - 1}{\\tan x - x} = 1 \\cdot \\log_e a = \\log_e a$$"
  },
  {
    id: 135,
    type: "MCQ",
    marks: 1,
    topic: "Advanced Level",
    question: "$\\lim_{x \\to 0} \\frac{e^{\\tan x} - e^x}{\\tan x - x}$ is equal to",
    options: [
      { key: "a", text: "$1$" },
      { key: "b", text: "$e$" },
      { key: "c", text: "$\\infty$" },
      { key: "d", text: "$0$" }
    ],
    answer: "a",
    solution: "Using the result from Q134 with $a = e$: $\\log_e e = 1$."
  },
  {
    id: 136,
    type: "MCQ",
    marks: 2,
    topic: "Advanced Level",
    question: "$\\lim_{x \\to 0} \\left[\\frac{1}{x - \\tan x} - \\frac{1}{\\sin x}\\right]$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$-1$" },
      { key: "d", text: "$\\infty$" }
    ],
    answer: "d",
    solution: "Combine terms and apply L'Hôpital's rule:$$\\lim_{x \\to 0} \\frac{\\sin x - x + \\tan x}{\\sin x(x - \\tan x)} = \\lim_{x \\to 0} \\frac{\\cos x - 1 + \\sec^2 x}{\\cos x(x - \\tan x) + \\sin x(1 - \\sec^2 x)} = \\frac{1}{0} \\to \\infty$$"
  },
  {
    id: 137,
    type: "MCQ",
    marks: 2,
    topic: "Advanced Level",
    question: "$\\lim_{x \\to 0} \\left[\\frac{1}{2x} - \\frac{1}{e^{2x} - 1}\\right]$ is equal to",
    options: [
      { key: "a", text: "$1$" },
      { key: "b", text: "$0$" },
      { key: "c", text: "$0.5$" },
      { key: "d", text: "$\\infty$" }
    ],
    answer: "c",
    solution: "Combine terms and apply L'Hôpital's rule twice:$$\\lim_{x \\to 0} \\frac{e^{2x} - 1 - 2x}{2x(e^{2x} - 1)} = \\lim_{x \\to 0} \\frac{2e^{2x} - 2}{2(e^{2x} - 1 + 2xe^{2x})} = \\lim_{x \\to 0} \\frac{4e^{2x}}{4e^{2x} + 8xe^{2x} + 4e^{2x}} = \\frac{4}{8} = 0.5$$"
  },
  {
    id: 138,
    type: "MCQ",
    marks: 1,
    topic: "Advanced Level",
    question: "$\\lim_{x \\to \\infty} \\left(\\frac{2x^2 - 3x + 2}{2x^2 + 2}\\right)^{4x}$ is equal to",
    options: [
      { key: "a", text: "$e^4$" },
      { key: "b", text: "$e^{-6}$" },
      { key: "c", text: "$e^{-4}$" },
      { key: "d", text: "$e^6$" }
    ],
    answer: "b",
    solution: "$1^\\infty$ form:$$e^{\\lim_{x \\to \\infty} 4x\\left(\\frac{2x^2 - 3x + 2}{2x^2 + 2} - 1\\right)} = e^{\\lim_{x \\to \\infty} \\frac{-12x^2}{2x^2 + 2}} = e^{-6}$$"
  },
  {
    id: 139,
    type: "MCQ",
    marks: 1,
    topic: "Advanced Level",
    question: "$\\lim_{x \\to 0} (px)^{kx}$ is equal to",
    options: [
      { key: "a", text: "$e^{p+k}$" },
      { key: "b", text: "$e^{pk}$" },
      { key: "c", text: "$e^{-pk}$" },
      { key: "d", text: "$1$" }
    ],
    answer: "d",
    solution: "Taking $\\log$: $\\log y = \\lim_{x \\to 0} kx \\log(px) = 0 \\implies y = e^0 = 1$."
  },
  {
    id: 140,
    type: "MCQ",
    marks: 1,
    topic: "Advanced Level",
    question: "$\\lim_{x \\to \\infty} (kx)^{p/x^2}$ is equal to",
    options: [
      { key: "a", text: "$e^{p+k}$" },
      { key: "b", text: "$e^{pk}$" },
      { key: "c", text: "$e^{-pk}$" },
      { key: "d", text: "$1$" }
    ],
    answer: "d",
    solution: "Taking $\\log$: $\\log y = \\lim_{x \\to \\infty} \\frac{p\\log(kx)}{x^2} = 0 \\implies y = e^0 = 1$."
  },
  {
    id: 141,
    type: "MCQ",
    marks: 1,
    topic: "Advanced Level",
    question: "The series $\\sum_{k=2}^{\\infty} \\frac{1}{k(k - 1)}$ converges to",
    options: [
      { key: "a", text: "$-1$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$0$" },
      { key: "d", text: "does not converge" }
    ],
    answer: "b",
    solution: "Using partial fractions (telescoping series):$$S_n = \\sum_{k=2}^n \\left(\\frac{1}{k-1} - \\frac{1}{k}\\right) = 1 - \\frac{1}{n} \\implies \\lim_{n \\to \\infty} S_n = 1$$"
  },
  {
    id: 142,
    type: "MCQ",
    marks: 1,
    topic: "Advanced Level",
    question: "The limit $\\lim_{x \\to \\infty} \\left(\\frac{3x - 1}{3x + 1}\\right)^{4x}$ equals",
    options: [
      { key: "a", text: "$1$" },
      { key: "b", text: "$0$" },
      { key: "c", text: "$e^{-8/3}$" },
      { key: "d", text: "$e^{4/9}$" }
    ],
    answer: "c",
    solution: "$$\\left[\\frac{\\lim_{x \\to \\infty}\\left(1 - \\frac{1}{3x}\\right)^x}{\\lim_{x \\to \\infty}\\left(1 + \\frac{1}{3x}\\right)^x}\\right]^4 = \\left(\\frac{e^{-1/3}}{e^{1/3}}\\right)^4 = e^{-8/3}$$"
  },
  {
    id: 143,
    type: "MCQ",
    marks: 2,
    topic: "Advanced Level",
    question: "$\\lim_{n \\to \\infty} \\frac{1}{n}\\left(\\frac{n}{n+1} + \\frac{n}{n+2} + \\cdots + \\frac{n}{2n}\\right)$ is equal to",
    options: [
      { key: "a", text: "$\\infty$" },
      { key: "b", text: "$0$" },
      { key: "c", text: "$\\log_e 2$" },
      { key: "d", text: "$1$" }
    ],
    answer: "c",
    solution: "Converting to a definite integral:$$\\lim_{n \\to \\infty} \\frac{1}{n}\\sum_{r=1}^n \\frac{1}{1 + r/n} = \\int_0^1 \\frac{dx}{1 + x} = [\\log_e(1+x)]_0^1 = \\log_e 2$$"
  },
  {
    id: 144,
    type: "MCQ",
    marks: 2,
    topic: "Advanced Level",
    question: "Let $k$ be an integer greater than $1$. Then $\\lim_{n \\to \\infty} \\left(\\frac{1}{n+1} + \\frac{1}{n+2} + \\cdots + \\frac{1}{kn}\\right)$ is",
    options: [
      { key: "a", text: "$\\log_e k$" },
      { key: "b", text: "$(k-1)\\log_e k$" },
      { key: "c", text: "$0$" },
      { key: "d", text: "$\\infty$" }
    ],
    answer: "a",
    solution: "$$\\lim_{n \\to \\infty} \\sum_{r=1}^{(k-1)n} \\frac{1}{n + r} = \\int_0^{k-1} \\frac{dx}{1 + x} = [\\log_e(1+x)]_0^{k-1} = \\log_e k$$"
  },
  {
    id: 145,
    type: "MCQ",
    marks: 1,
    topic: "Advanced Level",
    question: "The limit $\\lim_{x \\to \\infty} \\left(\\frac{4x}{5 + 4x}\\right)^{2x}$ is",
    options: [
      { key: "a", text: "$e^{-5/2}$" },
      { key: "b", text: "$e^{-2/5}$" },
      { key: "c", text: "$e^{-5}$" },
      { key: "d", text: "none" }
    ],
    answer: "a",
    solution: "$$\\lim_{x \\to \\infty} \\frac{1}{\\left(1 + \\frac{5}{4x}\\right)^{2x}} = \\frac{1}{e^{(5/4)\\cdot 2}} = e^{-5/2}$$"
  },
  {
    id: 146,
    type: "MSQ",
    marks: 2,
    topic: "Advanced Level",
    question: "Which of the following function(s) is/are continuous at $x = 0$?<br>[Note: $[\\cdot]$ denotes the greatest integer function]",
    options: [
      { key: "a", text: "$f(x) = \\begin{cases} \\frac{4e^{1/x} + 3}{5 - 2e^{1/x}}; & x \\ne 0 \\\\ -2; & x = 0 \\end{cases}$" },
      { key: "b", text: "$f(x) = \\left[\\frac{\\sin x}{x}\\right];\\ \\forall x \\in \\mathbb{R}$" },
      { key: "c", text: "$f(x) = \\left[\\frac{\\sin^{-1} x}{x}\\right];\\ \\forall x \\in \\mathbb{R}$" },
      { key: "d", text: "$f(x) = \\left[\\frac{\\tan x}{x}\\right];\\ \\forall x \\in \\mathbb{R}$" }
    ],
    answer: ["d"],
    solution: "(a) As $x \\to 0^-$, $f(x) \\to \\frac{3}{5} \\ne -2$. Discontinuous.<br>(b) Near $x = 0$, $\\frac{\\sin x}{x} < 1$, so $\\left[\\frac{\\sin x}{x}\\right] = 0$, while at $0$ it is undefined / $1$.<br>(c) Near $x = 0$, $\\frac{\\sin^{-1} x}{x} > 1$, so $\\left[\\frac{\\sin^{-1} x}{x}\\right] = 1$.<br>(d) Near $x = 0$, $\\frac{\\tan x}{x} > 1$, so $\\left[\\frac{\\tan x}{x}\\right] = 1$.",
    note: "Note: The PDF booklet did not include a printed answer key/solution for Q146; typically both (c) and (d) evaluate to $1$ in a punctured neighborhood of $0$."
  },
  {
    id: 147,
    type: "MCQ",
    marks: 2,
    topic: "Advanced Level",
    question: "For which value of $c \\in (a, b)$ is Rolle's theorem applicable for $f(x) = (x - a)^m (x - b)^n$ in the interval $[a, b]$?",
    options: [
      { key: "a", text: "$\\frac{ma + nb}{m + n}$" },
      { key: "b", text: "$\\frac{mb + na}{m + n}$" },
      { key: "c", text: "$\\frac{mb - na}{m - n}$" },
      { key: "d", text: "$\\frac{ma + nb}{m - n}$" }
    ],
    answer: "b",
    solution: "$f'(c) = (c-a)^{m-1}(c-b)^{n-1}[m(c-b) + n(c-a)] = 0 \\implies c(m+n) = mb + na \\implies c = \\frac{mb + na}{m + n}$."
  },
  {
    id: 148,
    type: "MCQ",
    marks: 2,
    topic: "Advanced Level",
    question: "For which value of $c \\in (a, b)$ is Rolle's theorem applicable for $f(x) = \\log\\left[\\frac{x^2 + ab}{x(a + b)}\\right]$ in $[a, b]$?",
    options: [
      { key: "a", text: "$\\frac{a + b}{2}$" },
      { key: "b", text: "$ab$" },
      { key: "c", text: "$\\sqrt{ab}$" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: "$f'(c) = \\frac{2c}{c^2 + ab} - \\frac{1}{c} = 0 \\implies 2c^2 = c^2 + ab \\implies c^2 = ab \\implies c = \\sqrt{ab} \\in (a, b)$."
  },
  {
    id: 149,
    type: "MCQ",
    marks: 2,
    topic: "Advanced Level",
    question: "In the interval $[0, 1]$, Lagrange's Mean Value Theorem is NOT applicable to",
    options: [
      { key: "a", text: "$f(x) = \\begin{cases} \\frac{1}{2} - x; & x < \\frac{1}{2} \\\\ \\left(\\frac{1}{2} - x\\right)^2; & x \\ge \\frac{1}{2} \\end{cases}$" },
      { key: "b", text: "$f(x) = \\begin{cases} \\frac{\\sin x}{x}, & x \\ne 0 \\\\ 1, & x = 0 \\end{cases}$" },
      { key: "c", text: "$f(x) = x \\cdot |x|$" },
      { key: "d", text: "$f(x) = |x|$" }
    ],
    answer: "a",
    solution: "Option **(a)** is not differentiable at $x = \\frac{1}{2} \\in (0, 1)$ (LD $= -1 \\ne$ RD $= 0$). All other functions are continuous on $[0, 1]$ and differentiable on $(0, 1)$."
  },
  {
    id: 150,
    type: "MSQ",
    marks: 2,
    topic: "Advanced Level",
    question: "Consider the function $f(x) = \\frac{1}{8}\\log x - bx + x^2,\\ x > 0$, where $b \\ge 0$ is a constant. Then $f(x)$ has",
    options: [
      { key: "a", text: "Maximum value at $x = \\frac{b - \\sqrt{b^2 - 1}}{2}$" },
      { key: "b", text: "Minimum value at $x = \\frac{b + \\sqrt{b^2 - 1}}{2}$" },
      { key: "c", text: "Neither maximum nor minimum when $b = 1$." },
      { key: "d", text: "None of the above" }
    ],
    answer: ["c"],
    solution: "$f'(x) = \\frac{1}{8x} - b + 2x = 0 \\implies 16x^2 - 8bx + 1 = 0 \\implies (4x - b)^2 = b^2 - 1$.<br>When $b = 1$: $f'(x) = \\frac{2}{x}\\left(x - \\frac{1}{4}\\right)^2 \\ge 0$ for all $x > 0$, with no sign change at $x = \\frac{1}{4}$. Thus $f(x)$ has **neither maximum nor minimum when $b = 1$**."
  },
  {
    id: 151,
    type: "NAT",
    marks: 2,
    topic: "Advanced Level",
    question: "If $\\sin(\\sin x + \\cos x) = \\cos(\\cos x - \\sin x)$ and the largest possible value of $\\sin x$ is $\\frac{\\pi}{k}$, then what is the value of $k$?",
    answer: "4",
    solution: "Rewrite RHS as $\\cos\\left(\\frac{\\pi}{2} - (\\sin x + \\cos x)\\right)$, so $\\cos x - \\sin x = 2n\\pi \\pm \\left(\\frac{\\pi}{2} - \\sin x - \\cos x\\right)$.<br>Taking the negative sign yields $\\sin x = \\frac{\\pi}{4}$ (the largest possible value). Hence $k = 4$."
  },
  {
    id: 152,
    type: "MCQ",
    marks: 2,
    topic: "Advanced Level",
    question: "If $f(x) = x^2 + 2bx + 2c^2$ and $g(x) = -x^2 - 2cx + b^2$ are such that the minimum value of $f(x)$ is greater than the maximum value of $g(x)$, then the relation between $b$ and $c$ is",
    options: [
      { key: "a", text: "$|c| > \\sqrt{2}|b|$" },
      { key: "b", text: "$0 < c < \\frac{b}{2}$" },
      { key: "c", text: "$|c| < \\sqrt{2}|b|$" },
      { key: "d", text: "none" }
    ],
    answer: "a",
    solution: "$\\min f(x) = 2c^2 - b^2$ and $\\max g(x) = b^2 + c^2$.<br>Given $2c^2 - b^2 > b^2 + c^2 \\implies c^2 > 2b^2 \\implies |c| > \\sqrt{2}|b|$."
  },
  {
    id: 153,
    type: "MCQ",
    marks: 2,
    topic: "Advanced Level",
    question: "Let $f(x) = \\cos x\\left(\\sin x + \\sqrt{\\sin^2 x + \\sin^2 \\theta}\\right)$, where $\\theta$ is a given constant. Then the maximum value of $f(x)$ is",
    options: [
      { key: "a", text: "$\\sqrt{1 + \\cos^2 \\theta}$" },
      { key: "b", text: "$\\sqrt{1 + \\sin^2 \\theta}$" },
      { key: "c", text: "$|\\cos \\theta|$" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: "Squaring $(f(x)\\sec x - \\sin x)^2 = \\sin^2 x + \\sin^2\\theta$ gives a quadratic in $\\tan x$:$$f^2\\tan^2 x - 2f\\tan x + (f^2 - \\sin^2\\theta) = 0$$For real $\\tan x$, discriminant $\\ge 0$: $4f^2 \\ge 4f^2(f^2 - \\sin^2\\theta) \\implies f^2 \\le 1 + \\sin^2\\theta \\implies |f(x)| \\le \\sqrt{1 + \\sin^2\\theta}$."
  },
  {
    id: 154,
    type: "MCQ",
    marks: 2,
    topic: "Advanced Level",
    question: "Let $f(x) = \\begin{cases} x|x|; & x \\le -1 \\\\ [x + 1] + [1 - x]; & -1 < x < 1 \\\\ -x|x|; & x \\ge 1 \\end{cases}$. Then the value of $\\int_{-2}^{2} f(x)\\,dx$ is",
    options: [
      { key: "a", text: "$-\\frac{8}{3}$" },
      { key: "b", text: "$-\\frac{7}{3}$" },
      { key: "c", text: "$\\frac{7}{3}$" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: "Since $f(x)$ is an even function:$$I = 2\\left[\\int_0^1 1\\,dx + \\int_1^2 (-x^2)\\,dx\\right] = 2\\left(1 - \\frac{7}{3}\\right) = -\\frac{8}{3}$$"
  },
  {
    id: 155,
    type: "MCQ",
    marks: 2,
    topic: "Advanced Level",
    question: "If $f(x) = x + \\sin x$, then what is the value of $\\frac{2}{\\pi^2}\\int_{\\pi}^{2\\pi} (f^{-1}(x) + \\sin x)\\,dx$?",
    options: [
      { key: "a", text: "$2$" },
      { key: "b", text: "$3$" },
      { key: "c", text: "$6$" },
      { key: "d", text: "$9$" }
    ],
    answer: "b",
    solution: "Let $x = f(t)$:$$\\int_\\pi^{2\\pi} f^{-1}(x)\\,dx = [tf(t)]_\\pi^{2\\pi} - \\int_\\pi^{2\\pi} f(t)\\,dt = 3\\pi^2 - \\int_\\pi^{2\\pi} (t + \\sin t)\\,dt$$Adding $\\int_\\pi^{2\\pi} \\sin x\\,dx$:$$I = 3\\pi^2 - \\int_\\pi^{2\\pi} x\\,dx = 3\\pi^2 - \\frac{3\\pi^2}{2} = \\frac{3\\pi^2}{2} \\implies \\frac{2}{\\pi^2}I = 3$$"
  },
  {
    id: 156,
    type: "NAT",
    marks: 2,
    topic: "Advanced Level",
    question: "Let $\\phi: (-1, 1) \\to \\mathbb{R}$ be defined by $\\phi(x) = \\int_{x^7}^{x^4} \\frac{1}{1 + t^3}\\,dt$. If $k = \\lim_{x \\to 0} \\frac{\\phi(x)}{e^{2x^4} - 1}$, then $42k$ is equal to ________.",
    answer: "21",
    solution: "Using Leibniz's rule and L'Hôpital's rule as $x \\to 0$:$$\\phi'(x) = \\frac{4x^3}{1 + x^{12}} - \\frac{7x^6}{1 + x^{21}}, \\quad \\frac{d}{dx}(e^{2x^4}-1) = 8x^3 e^{2x^4}$$Thus $k = \\lim_{x \\to 0} \\frac{4x^3}{8x^3} = \\frac{1}{2}$, so $42k = 42 \\times \\frac{1}{2} = 21$.",
    note: "Note: The printed PDF had a typo writing $n \\to \\infty$ instead of $x \\to 0$ and omitted the solution page."
  },
  {
    id: 157,
    type: "MCQ",
    marks: 2,
    topic: "Advanced Level",
    question: "Let $I = \\int_{0}^{1} \\sqrt{\\frac{1 - \\sqrt{x}}{1 + \\sqrt{x}}}\\,dx$. Then $I$ is equal to",
    options: [
      { key: "a", text: "$2$" },
      { key: "b", text: "$2 + \\frac{\\pi}{2}$" },
      { key: "c", text: "$2 - \\frac{\\pi}{2}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: "Put $x = \\cos^2\\theta,\\ dx = -2\\sin\\theta\\cos\\theta\\,d\\theta$:$$I = \\left[-2\\sqrt{1 - x} + \\cos^{-1}\\sqrt{x} + \\sqrt{x(1 - x)}\\right]_0^1 = 0 - \\left(-2 + \\frac{\\pi}{2} + 0\\right) = 2 - \\frac{\\pi}{2}$$"
  },
  {
    id: 158,
    type: "MCQ",
    marks: 2,
    topic: "Advanced Level",
    question: "$\\lim_{n \\to \\infty} \\left[\\left(1 + \\frac{1^2}{n^2}\\right)\\left(1 + \\frac{2^2}{n^2}\\right)\\cdots\\left(1 + \\frac{n^2}{n^2}\\right)\\right]^{1/n}$ is equal to",
    options: [
      { key: "a", text: "$\\sqrt{2}$" },
      { key: "b", text: "$\\log\\sqrt{2}$" },
      { key: "c", text: "$2 \\cdot e^{(\\pi - 4)/2}$" },
      { key: "d", text: "none of these" }
    ],
    answer: "c",
    solution: "Taking $\\log$:$$\\log I = \\lim_{n \\to \\infty} \\frac{1}{n}\\sum_{r=1}^n \\log\\left(1 + \\frac{r^2}{n^2}\\right) = \\int_0^1 \\log(1 + x^2)\\,dx$$Integrating by parts:$$\\log I = \\log 2 - 2 + \\frac{\\pi}{2} \\implies I = 2 \\cdot e^{(\\pi - 4)/2}$$"
  },
  {
    id: 159,
    type: "MCQ",
    marks: 2,
    topic: "Advanced Level",
    question: "$\\int_{0}^{1} \\tan^{-1}\\left(\\frac{1}{1 - x + x^2}\\right)\\,dx$ is equal to",
    options: [
      { key: "a", text: "$\\pi - \\log_e 2$" },
      { key: "b", text: "$\\frac{\\pi}{2} - \\log_e 2$" },
      { key: "c", text: "$\\frac{\\pi}{2} - \\frac{1}{2}\\log_e 2$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "Rewrite $\\frac{1}{1 - x + x^2} = \\frac{x + (1 - x)}{1 - x(1 - x)}$, so:$$I = \\int_0^1 \\tan^{-1} x\\,dx + \\int_0^1 \\tan^{-1}(1 - x)\\,dx = 2\\int_0^1 \\tan^{-1} x\\,dx$$Integrating by parts:$$I = 2\\left[x\\tan^{-1} x - \\frac{1}{2}\\log_e(1 + x^2)\\right]_0^1 = 2\\left(\\frac{\\pi}{4} - \\frac{1}{2}\\log_e 2\\right) = \\frac{\\pi}{2} - \\log_e 2$$"
  },
  {
    id: 160,
    type: "MCQ",
    marks: 2,
    topic: "Advanced Level",
    question: "Let $I = \\int_{0}^{\\infty} \\frac{dx}{(x + \\sqrt{1 + x^2})^n}$, where $n \\in \\mathbb{N},\\ n > 1$. Then $\\left(\\frac{I}{n} + 1\\right)$ is equal to",
    options: [
      { key: "a", text: "$\\frac{n}{n^2 - 1}$" },
      { key: "b", text: "$\\frac{1}{n^2 - 1}$" },
      { key: "c", text: "$\\frac{n^2}{n^2 - 1}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: "Let $x + \\sqrt{1 + x^2} = t \\implies x = \\frac{1}{2}\\left(t - \\frac{1}{t}\\right),\\ dx = \\frac{1}{2}\\left(1 + \\frac{1}{t^2}\\right)dt$:$$I = \\frac{1}{2}\\int_1^\\infty (t^{-n} + t^{-n-2})\\,dt = \\frac{1}{2}\\left(\\frac{1}{n-1} + \\frac{1}{n+1}\\right) = \\frac{n}{n^2 - 1}$$Therefore, $\\frac{I}{n} + 1 = \\frac{1}{n^2 - 1} + 1 = \\frac{n^2}{n^2 - 1}$."
  },
  {
    id: 161,
    type: "MCQ",
    marks: 1,
    topic: "Advanced Level",
    question: "Let $f: \\mathbb{R} \\to \\mathbb{R}$ and $g: \\mathbb{R} \\to \\mathbb{R}$ be continuous functions. Then $\\int_{-\\pi/2}^{\\pi/2} (f(x) + f(-x))(g(x) - g(-x))\\,dx$ is [Assume both $f$ and $g$ are either odd or even functions]",
    options: [
      { key: "a", text: "$\\pi$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$-1$" },
      { key: "d", text: "$0$" }
    ],
    answer: "d",
    solution: "If both are odd, $f(x) + f(-x) = 0$. If both are even, $g(x) - g(-x) = 0$. In either case, the integrand is identically $0$."
  },
  {
    id: 162,
    type: "NAT",
    marks: 2,
    topic: "Advanced Level",
    question: "If $\\int_{0}^{1} \\frac{\\tan^{-1} x}{x}\\,dx = k\\int_{0}^{\\pi/2} \\frac{t}{\\sin t}\\,dt$, then the value of $k$ is ________.",
    answer: "0.5",
    accept: ["0.5", "1/2"],
    solution: "Let $x = \\tan t,\\ dx = \\sec^2 t\\,dt$:$$\\int_0^{\\pi/4} \\frac{t\\sec^2 t}{\\tan t}\\,dt = \\int_0^{\\pi/4} \\frac{t}{\\sin t\\cos t}\\,dt = 2\\int_0^{\\pi/4} \\frac{t}{\\sin 2t}\\,dt$$Now put $2t = p,\\ dt = dp/2$:$$\\frac{1}{2}\\int_0^{\\pi/2} \\frac{p}{\\sin p}\\,dp \\implies k = \\frac{1}{2} = 0.5$$"
  }
];
