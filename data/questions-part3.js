window.QUESTIONS_PART3 = [
  {
    id: 83,
    type: "MSQ",
    marks: 2,
    topic: "Maxima & Minima",
    question: "Consider the function $f(x) = 2x^3 - 6x^2 - 18x + 7$. Which of the following statement(s) is/are true?",
    options: [
      { key: "a", text: "$f(x)$ has maximum value $= 17$ at $x = 3$" },
      { key: "b", text: "$f(x)$ has minimum value $= -47$ at $x = -1$" },
      { key: "c", text: "$f(x)$ has maximum value $= 17$ at $x = -1$" },
      { key: "d", text: "$f(x)$ has minimum value $= -47$ at $x = 3$" }
    ],
    answer: ["c", "d"],
    solution: "$f'(x) = 6x^2 - 12x - 18 = 0 \\implies x = -1, 3$.<br>$f''(x) = 12x - 12$.<br>At $x = -1$: $f''(-1) = -24 < 0$ (maxima), $f(-1) = -2 - 6 + 18 + 7 = 17$.<br>At $x = 3$: $f''(3) = 24 > 0$ (minima), $f(3) = 54 - 54 - 54 + 7 = -47$.<br>So **(c) and (d)** are correct."
  },
  {
    id: 84,
    type: "NAT",
    marks: 1,
    topic: "Maxima & Minima",
    question: "The maximum value of $xy$ subject to $x + y = 20$ is ________.",
    answer: "100",
    solution: "Let $f(x) = x(20 - x) = 20x - x^2$.<br>$f'(x) = 20 - 2x = 0 \\implies x = 10$.<br>$f''(x) = -2 < 0$ (maxima).<br>Maximum value $= 10 \\times 10 = 100$."
  },
  {
    id: 85,
    type: "MCQ",
    marks: 1,
    topic: "Maxima & Minima",
    question: "At $x = 2$, the function $f(x) = |x - 2|$ has",
    options: [
      { key: "a", text: "a minimum" },
      { key: "b", text: "a maximum" },
      { key: "c", text: "a point of inflection" },
      { key: "d", text: "neither a maximum nor minimum" }
    ],
    answer: "a",
    solution: "Although $f(x) = |x-2|$ is not differentiable at $x = 2$, it is continuous and $f(2) = 0 \\le f(x)$ for all $x \\in \\mathbb{R}$. Hence it has a **minimum** at $x = 2$."
  },
  {
    id: 86,
    type: "MCQ",
    marks: 1,
    topic: "Maxima & Minima",
    question: "The function $f(x) = 8x - x^2 + 10$ has",
    options: [
      { key: "a", text: "a maxima at $x = 4$ and minima at $x = 10$" },
      { key: "b", text: "a maxima at $x = 4$ and minima at $x = -10$" },
      { key: "c", text: "Only a maxima at $x = 4$" },
      { key: "d", text: "Only a minima at $x = 4$" }
    ],
    answer: "c",
    solution: "$f'(x) = 8 - 2x = 0 \\implies x = 4$.<br>$f''(x) = -2 < 0$, so $f(x)$ has **only a maxima at $x = 4$**."
  },
  {
    id: 87,
    type: "MCQ",
    marks: 1,
    topic: "Maxima & Minima",
    question: "The function $f(x) = 10x^3 - 15x^2 - 180x + 100$ has its maxima at",
    options: [
      { key: "a", text: "$x = -2$ only" },
      { key: "b", text: "$x = 0$ only" },
      { key: "c", text: "$x = 3$ only" },
      { key: "d", text: "Both $x = -2$ and $x = 3$ only" }
    ],
    answer: "a",
    solution: "$f'(x) = 30x^2 - 30x - 180 = 0 \\implies x^2 - x - 6 = 0 \\implies x = 3, -2$.<br>$f''(x) = 60x - 30$.<br>$f''(3) = 150 > 0$ (minima), $f''(-2) = -150 < 0$ (maxima).<br>So maxima is at **$x = -2$ only**."
  },
  {
    id: 88,
    type: "NAT",
    marks: 1,
    topic: "Maxima & Minima",
    question: "The minimum value of the function $f(x) = x^4 + 19$ in the interval $[-2, 3]$ is ________.",
    answer: "19",
    solution: "$f'(x) = 4x^3 = 0 \\implies x = 0$.<br>$f''(0) = 0$, $f'''(0) = 0$, $f^{(4)}(0) = 24 > 0$ (even order, positive $\\implies$ minima).<br>Minimum value $= f(0) = 0^4 + 19 = 19$."
  },
  {
    id: 89,
    type: "MCQ",
    marks: 1,
    topic: "Maxima & Minima",
    question: "At $x = 0$, the function $f(x) = x^5 + 9$ has",
    options: [
      { key: "a", text: "a maximum value" },
      { key: "b", text: "a minimum value" },
      { key: "c", text: "a singularity" },
      { key: "d", text: "a point of inflection" }
    ],
    answer: "d",
    solution: "For $f(x) = x^k + c$, if $k$ is odd, $x = 0$ is always a **point of inflection** (here $k = 5$ is odd)."
  },
  {
    id: 90,
    type: "MSQ",
    marks: 2,
    topic: "Maxima & Minima",
    question: "For the function $f(x) = \\frac{1}{2}x^2 e^{-2x}$, the maximum occurs when $x$ is equal to",
    options: [
      { key: "a", text: "$-1$" },
      { key: "b", text: "$0$" },
      { key: "c", text: "$1$" },
      { key: "d", text: "$2$" }
    ],
    answer: ["c"],
    solution: "$f'(x) = xe^{-2x}(1 - x) = 0 \\implies x = 0, 1$.<br>$f''(x) = (2x^2 - 4x + 1)e^{-2x}$.<br>At $x = 0$: $f''(0) = 1 > 0$ (minima).<br>At $x = 1$: $f''(1) = -e^{-2} < 0$ (maxima).<br>So maximum occurs at **$x = 1$**."
  },
  {
    id: 91,
    type: "MSQ",
    marks: 2,
    topic: "Maxima & Minima",
    question: "Consider the function $f(x) = (x^2 - 1)^2$, where $x$ is a real number. Then the function has",
    options: [
      { key: "a", text: "One minima" },
      { key: "b", text: "One maxima" },
      { key: "c", text: "Two minima" },
      { key: "d", text: "Two maxima" }
    ],
    answer: ["b", "c"],
    solution: "$f'(x) = 4x(x^2 - 1) = 0 \\implies x = 0, \\pm 1$.<br>$f''(x) = 4(3x^2 - 1)$.<br>At $x = 0$: $f''(0) = -4 < 0$ (**one maxima**).<br>At $x = \\pm 1$: $f''(\\pm 1) = 8 > 0$ (**two minima**).<br>So **(b) and (c)** are correct."
  },
  {
    id: 92,
    type: "MCQ",
    marks: 1,
    topic: "Maxima & Minima",
    question: "A point on a curve is said to be an extremum if it is a local minimum or a local maximum. The number of distinct extrema for the curve $0.25x^4 - x^3 + x^2 + 100$ is",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$2$" },
      { key: "d", text: "$3$" }
    ],
    answer: "d",
    solution: "$f'(x) = x^3 - 3x^2 + 2x = x(x-1)(x-2) = 0 \\implies x = 0, 1, 2$.<br>$f''(x) = 3x^2 - 6x + 2$: $f''(0) = 2 > 0$, $f''(1) = -1 < 0$, $f''(2) = 2 > 0$.<br>So there are **3** distinct extrema."
  },
  {
    id: 93,
    type: "MCQ",
    marks: 1,
    topic: "Maxima & Minima",
    question: "The optimum value of the function $f(x) = x^2 - 8x + 12$ is",
    options: [
      { key: "a", text: "$4$ (maximum)" },
      { key: "b", text: "$-4$ (maximum)" },
      { key: "c", text: "$4$ (minimum)" },
      { key: "d", text: "$-4$ (minimum)" }
    ],
    answer: "d",
    solution: "$f'(x) = 2x - 8 = 0 \\implies x = 4$.<br>$f''(x) = 2 > 0$ (minimum).<br>$f(4) = 16 - 32 + 12 = -4$. So **$-4$ (minimum)**."
  },
  {
    id: 94,
    type: "MCQ",
    marks: 1,
    topic: "Maxima & Minima",
    question: "Consider the function:<br>$$f(x) = \\begin{cases} -x + 1; & x < \\frac{1}{2} \\\\ x; & x > \\frac{1}{2} \\\\ 2; & x = \\frac{1}{2} \\end{cases}$$The function has (local)",
    options: [
      { key: "a", text: "minima at $x = \\frac{1}{2}$" },
      { key: "b", text: "maxima at $x = \\frac{1}{2}$" },
      { key: "c", text: "neither maxima nor minima" },
      { key: "d", text: "Since function is discontinuous at $x = 1/2$, we cannot say." }
    ],
    answer: "b",
    solution: "Near $x = \\frac{1}{2}$, both $f(\\frac{1}{2} - h) \\approx \\frac{1}{2} < 2$ and $f(\\frac{1}{2} + h) \\approx \\frac{1}{2} < 2$. Since $f(\\frac{1}{2}) = 2$ is greater than its neighboring values, it has a **local maxima at $x = \\frac{1}{2}$**."
  },
  {
    id: 95,
    type: "MCQ",
    marks: 1,
    topic: "Maxima & Minima",
    question: "Consider the function:<br>$$f(x) = \\begin{cases} -x + 1; & x < \\frac{1}{2} \\\\ x; & x > \\frac{1}{2} \\\\ -1; & x = \\frac{1}{2} \\end{cases}$$The function has (local)",
    options: [
      { key: "a", text: "minima at $x = \\frac{1}{2}$" },
      { key: "b", text: "maxima at $x = \\frac{1}{2}$" },
      { key: "c", text: "neither maxima nor minima" },
      { key: "d", text: "can't say" }
    ],
    answer: "a",
    solution: "Since $f(\\frac{1}{2}) = -1$, while $f(\\frac{1}{2} - h) \\approx \\frac{1}{2} > -1$ and $f(\\frac{1}{2} + h) \\approx \\frac{1}{2} > -1$, it has a **local minima at $x = \\frac{1}{2}$**."
  },
  {
    id: 96,
    type: "MCQ",
    marks: 1,
    topic: "Maxima & Minima",
    question: "Consider the function:<br>$$f(x) = \\begin{cases} -x + 1; & x < \\frac{1}{2} \\\\ x + 1; & x > \\frac{1}{2} \\\\ 2; & x = \\frac{1}{2} \\end{cases}$$The function has (local)",
    options: [
      { key: "a", text: "minima at $x = \\frac{1}{2}$" },
      { key: "b", text: "maxima at $x = \\frac{1}{2}$" },
      { key: "c", text: "neither maxima nor minima" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: "$f(\\frac{1}{2}) = 2$.<br>LHL $= \\lim_{h \\to 0} (-(1/2 - h) + 1) = \\frac{1}{2} < 2$.<br>RHL $= \\lim_{h \\to 0} ((1/2 + h) + 1) = \\frac{3}{2} < 2$.<br>Both neighboring values are less than $f(1/2)$, so it has a **local maxima at $x = \\frac{1}{2}$**."
  },
  {
    id: 97,
    type: "MCQ",
    marks: 1,
    topic: "Maxima & Minima",
    question: "Consider the function:<br>$$f(x) = \\begin{cases} -x + 1; & x < \\frac{1}{2} \\\\ x; & x > \\frac{1}{2} \\\\ \\frac{1}{2}; & x = \\frac{1}{2} \\end{cases}$$The function has (local)",
    options: [
      { key: "a", text: "minima at $x = \\frac{1}{2}$" },
      { key: "b", text: "maxima at $x = \\frac{1}{2}$" },
      { key: "c", text: "neither maxima nor minima" },
      { key: "d", text: "None of the above" }
    ],
    answer: "a",
    solution: "$f(\\frac{1}{2}) = \\frac{1}{2}$. For small $h > 0$, $f(\\frac{1}{2} - h) = \\frac{1}{2} + h > \\frac{1}{2}$ and $f(\\frac{1}{2} + h) = \\frac{1}{2} + h > \\frac{1}{2}$. So it has a **local minima at $x = \\frac{1}{2}$**."
  },
  {
    id: 98,
    type: "MCQ",
    marks: 1,
    topic: "Maxima & Minima",
    question: "Consider the function:<br>$$f(x) = \\begin{cases} -x + 1; & x < 1 \\\\ x - 1; & x > 1 \\\\ 0; & x = 1 \\end{cases}$$The function has (local)",
    options: [
      { key: "a", text: "minima at $x = 1$" },
      { key: "b", text: "maxima at $x = 1$" },
      { key: "c", text: "neither maxima nor minima" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: "$f(1) = 0$. For small $h > 0$, $f(1 - h) = h > 0$ and $f(1 + h) = h > 0$. So it has a **local minima at $x = 1$**."
  },
  {
    id: 99,
    type: "NAT",
    marks: 1,
    topic: "Definite Integral",
    question: "$\\int_{-1}^{1} (x^3 + x)\\,dx$ is equal to ________.",
    answer: "0",
    solution: "Since $x^3 + x$ is an **odd function**, $\\int_{-a}^{a} f(x)\\,dx = 0$."
  },
  {
    id: 100,
    type: "MCQ",
    marks: 2,
    topic: "Definite Integral",
    question: "$\\int_{0}^{-\\infty} e^{ax} \\sin bx\\,dx$ is equal to (assuming $a > 0$)",
    options: [
      { key: "a", text: "$\\frac{a}{a + b}$" },
      { key: "b", text: "$\\frac{b}{a + b}$" },
      { key: "c", text: "$\\frac{b}{a^2 + b^2}$" },
      { key: "d", text: "$\\frac{a}{a^2 + b^2}$" }
    ],
    answer: "c",
    solution: "Integrating by parts twice:$$I = \\left[\\frac{e^{ax}(a\\sin bx - b\\cos bx)}{a^2 + b^2}\\right]_{0}^{-\\infty} = 0 - \\frac{-b}{a^2 + b^2} = \\frac{b}{a^2 + b^2}$$"
  },
  {
    id: 101,
    type: "MCQ",
    marks: 1,
    topic: "Definite Integral",
    question: "$\\int_{0}^{a} \\frac{\\sqrt{x}}{\\sqrt{a - x} + \\sqrt{x}}\\,dx$ equals",
    options: [
      { key: "a", text: "$a - 2$" },
      { key: "b", text: "$\\frac{a}{2} - 1$" },
      { key: "c", text: "$\\frac{a}{2}$" },
      { key: "d", text: "none of these" }
    ],
    answer: "c",
    solution: "Using the King property $\\int_0^a f(x)\\,dx = \\int_0^a f(a-x)\\,dx$ and adding the two integrals:$$2I = \\int_0^a 1\\,dx = a \\implies I = \\frac{a}{2}$$"
  },
  {
    id: 102,
    type: "MCQ",
    marks: 1,
    topic: "Definite Integral",
    question: "$\\int e^x \\{f(x) + f'(x)\\}\\,dx$ is equal to",
    options: [
      { key: "a", text: "$e^x f'(x)$" },
      { key: "b", text: "$e^x f(x)$" },
      { key: "c", text: "$e^x + f(x)$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "Integrating $\\int e^x f(x)\\,dx$ by parts:$$\\int e^x f(x)\\,dx + \\int e^x f'(x)\\,dx = e^x f(x) - \\int e^x f'(x)\\,dx + \\int e^x f'(x)\\,dx = e^x f(x)$$",
    note: "Note: The printed PDF had a typo marking 'C' ($e^x + f(x)$), while the handwritten solution correctly proves $e^x f(x)$, which is option **B**."
  },
  {
    id: 103,
    type: "MCQ",
    marks: 1,
    topic: "Definite Integral",
    question: "$\\int_{\\pi/6}^{\\pi/3} \\frac{\\cos x}{\\sin x + \\cos x}\\,dx$ is equal to",
    options: [
      { key: "a", text: "$\\pi/4$" },
      { key: "b", text: "$\\pi/12$" },
      { key: "c", text: "$\\pi/6$" },
      { key: "d", text: "$\\pi/3$" }
    ],
    answer: "b",
    solution: "Using $\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx$ with $a+b = \\pi/2$:$$I = \\int_{\\pi/6}^{\\pi/3} \\frac{\\sin x}{\\cos x + \\sin x}\\,dx$$Adding both: $2I = \\int_{\\pi/6}^{\\pi/3} 1\\,dx = \\frac{\\pi}{3} - \\frac{\\pi}{6} = \\frac{\\pi}{6} \\implies I = \\frac{\\pi}{12}$."
  },
  {
    id: 104,
    type: "MSQ",
    marks: 2,
    topic: "Definite Integral",
    question: "Given $i = \\sqrt{-1}$, what will be the evaluation of the definite integral $\\int_{0}^{\\pi/4} \\frac{\\cos x + i\\sin x}{\\cos x - i\\sin x}\\,dx$?",
    options: [
      { key: "a", text: "$\\frac{1 + i}{2}$" },
      { key: "b", text: "$\\frac{i - 1}{2i}$" },
      { key: "c", text: "$-i$" },
      { key: "d", text: "$i$" }
    ],
    answer: ["a", "b"],
    solution: "Using Euler's formula $e^{ix} = \\cos x + i\\sin x$:$$\\int_0^{\\pi/4} \\frac{e^{ix}}{e^{-ix}}\\,dx = \\int_0^{\\pi/4} e^{2ix}\\,dx = \\left[\\frac{e^{2ix}}{2i}\\right]_0^{\\pi/4} = \\frac{e^{i\\pi/2} - 1}{2i} = \\frac{i - 1}{2i}$$Multiplying numerator and denominator by $i$: $\\frac{i^2 - i}{2i^2} = \\frac{-1 - i}{-2} = \\frac{1 + i}{2}$.<br>Both **(a) and (b)** are correct."
  },
  {
    id: 105,
    type: "MCQ",
    marks: 2,
    topic: "Definite Integral",
    question: "If $\\int_{0}^{2\\pi} x^3 \\sin x\\,dx = k\\pi$, then $k$ is equal to",
    options: [
      { key: "a", text: "$-8\\pi^3 + 12\\pi$" },
      { key: "b", text: "$8\\pi^2 - 12$" },
      { key: "c", text: "$0$" },
      { key: "d", text: "None" }
    ],
    answer: "d",
    solution: "Integrating by parts:$$I = \\left[-x^3\\cos x + 3x^2\\sin x + 6x\\cos x - 6\\sin x\\right]_0^{2\\pi} = -(2\\pi)^3 + 6(2\\pi) = -8\\pi^3 + 12\\pi$$So $k = -8\\pi^2 + 12$, which is not in (a)–(c). Hence **None**."
  },
  {
    id: 106,
    type: "NAT",
    marks: 2,
    topic: "Definite Integral",
    question: "If $\\int_{0}^{2\\pi} x^5 \\sin x\\,dx$ is equal to $\\sum_{i=0}^{5} a_i \\pi^i$, then what is the value of $\\sum_{i=0}^{5} a_i$?",
    answer: "-112",
    accept: ["-112", "432"],
    solution: "Using tabular integration by parts:$$I = \\left[-x^5\\cos x + 5x^4\\sin x + 20x^3\\cos x - 60x^2\\sin x - 120x\\cos x + 120\\sin x\\right]_0^{2\\pi}$$Evaluating at $2\\pi$ and $0$:$$I = -32\\pi^5 + 160\\pi^3 - 240\\pi$$So $\\sum a_i = -32 + 160 - 240 = -112$.",
    note: "The printed PDF key listed `432` ($32+160+240$), while the handwritten solution in the same PDF correctly computed $-32 + 160 - 240 = -112$."
  },
  {
    id: 107,
    type: "MCQ",
    marks: 2,
    topic: "Definite Integral",
    question: "$\\lim_{n \\to \\infty} \\sum_{r=1}^{n} \\frac{1}{n} \\sqrt{\\frac{n + r}{n - r}}$ is equal to",
    options: [
      { key: "a", text: "$\\frac{\\pi}{2} + 2$" },
      { key: "b", text: "$\\frac{\\pi}{2} + 1$" },
      { key: "c", text: "$\\frac{\\pi}{2} - 1$" },
      { key: "d", text: "$\\frac{\\pi}{2} - 2$" }
    ],
    answer: "b",
    solution: "Converting the Riemann sum to a definite integral ($x = r/n$):$$I = \\int_0^1 \\sqrt{\\frac{1 + x}{1 - x}}\\,dx = \\int_0^1 \\frac{1 + x}{\\sqrt{1 - x^2}}\\,dx = \\left[\\sin^{-1} x - \\sqrt{1 - x^2}\\right]_0^1 = \\frac{\\pi}{2} + 1$$"
  },
  {
    id: 108,
    type: "MCQ",
    marks: 2,
    topic: "Definite Integral",
    question: "$\\int_{0}^{1} (\\sin^{-1} x) \\cdot \\frac{dx}{x}$ is equal to",
    options: [
      { key: "a", text: "$\\frac{\\pi}{2}\\log_e 2$" },
      { key: "b", text: "$\\pi \\log_e 2$" },
      { key: "c", text: "$2\\pi \\log_e 2$" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: "Put $\\sin^{-1} x = \\theta \\implies x = \\sin\\theta,\\ dx = \\cos\\theta\\,d\\theta$:$$I = \\int_0^{\\pi/2} \\theta \\cot\\theta\\,d\\theta = \\left[\\theta \\log|\\sin\\theta|\\right]_0^{\\pi/2} - \\int_0^{\\pi/2} \\log(\\sin\\theta)\\,d\\theta = 0 - \\left(-\\frac{\\pi}{2}\\log_e 2\\right) = \\frac{\\pi}{2}\\log_e 2$$"
  },
  {
    id: 109,
    type: "MCQ",
    marks: 1,
    topic: "Definite Integral",
    question: "If $g(x) = \\int_{0}^{x} \\cos^4 t\\,dt$, then $g(x + \\pi)$ is equal to",
    options: [
      { key: "a", text: "$g(x) + g(\\pi)$" },
      { key: "b", text: "$g(x) - g(\\pi)$" },
      { key: "c", text: "$g(x) \\cdot g(\\pi)$" },
      { key: "d", text: "$g(x) / g(\\pi)$" }
    ],
    answer: "a",
    solution: "Since $\\cos^4 t$ is periodic with period $\\pi$:$$g(x + \\pi) = \\int_0^x \\cos^4 t\\,dt + \\int_x^{x+\\pi} \\cos^4 t\\,dt = g(x) + \\int_0^\\pi \\cos^4 t\\,dt = g(x) + g(\\pi)$$"
  },
  {
    id: 110,
    type: "MCQ",
    marks: 1,
    topic: "Definite Integral",
    question: "$\\int_{0}^{\\pi/2} \\frac{\\sqrt{\\tan x}}{\\sqrt{\\tan x} + \\sqrt{\\cot x}}\\,dx$ is equal to",
    options: [
      { key: "a", text: "$1$" },
      { key: "b", text: "$\\frac{\\pi}{2}$" },
      { key: "c", text: "$\\frac{\\pi}{4}$" },
      { key: "d", text: "$\\frac{\\pi}{8}$" }
    ],
    answer: "c",
    solution: "Using the King property $x \\to \\frac{\\pi}{2} - x$ and adding:$$2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$$"
  },
  {
    id: 111,
    type: "MCQ",
    marks: 1,
    topic: "Definite Integral",
    question: "$\\int_{0}^{\\infty} e^{-x} \\sqrt{x^7}\\,dx$ is equal to",
    options: [
      { key: "a", text: "$\\frac{15}{8}\\sqrt{\\pi}$" },
      { key: "b", text: "$\\frac{105}{16}\\sqrt{\\pi}$" },
      { key: "c", text: "$\\frac{935}{32}\\sqrt{\\pi}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "Using the Gamma function $\\int_0^\\infty e^{-x} x^{n-1}\\,dx = \\Gamma(n)$:$$\\int_0^\\infty e^{-x} x^{7/2}\\,dx = \\Gamma\\left(\\frac{9}{2}\\right) = \\frac{7}{2}\\cdot\\frac{5}{2}\\cdot\\frac{3}{2}\\cdot\\frac{1}{2}\\sqrt{\\pi} = \\frac{105}{16}\\sqrt{\\pi}$$"
  },
  {
    id: 112,
    type: "MCQ",
    marks: 2,
    topic: "Definite Integral",
    question: "If $I = \\int_{0}^{1} x^5 (1 - x)^{10}\\,dx$, then $(182 \\times I)$ is equal to",
    options: [
      { key: "a", text: "$\\frac{1}{13 \\times 12 \\times 11}$" },
      { key: "b", text: "$\\frac{1}{264}$" },
      { key: "c", text: "$\\frac{1}{132}$" },
      { key: "d", text: "$\\frac{1}{13 \\times 12 \\times 11 \\times 2}$" }
    ],
    answer: "b",
    solution: "Using the Beta function:$$I = B(6, 11) = \\frac{\\Gamma(6)\\Gamma(11)}{\\Gamma(17)} = \\frac{5!\\,10!}{16!} = \\frac{120}{16\\cdot 15\\cdot 14\\cdot 13\\cdot 12\\cdot 11}$$Since $14 \\times 13 = 182$:$$182I = \\frac{1}{2 \\times 12 \\times 11} = \\frac{1}{264}$$"
  },
  {
    id: 113,
    type: "MCQ",
    marks: 1,
    topic: "Definite Integral",
    question: "The value of the integral $\\int_{0}^{1} x(1 - x)^n\\,dx$ is",
    options: [
      { key: "a", text: "$\\frac{1}{n(n+1)}$" },
      { key: "b", text: "$\\frac{1}{(n+2)(n+1)}$" },
      { key: "c", text: "$\\frac{1}{n(n-1)}$" },
      { key: "d", text: "$\\frac{1}{(n-2)(n-1)}$" }
    ],
    answer: "b",
    solution: "Using the Beta function:$$I = B(2, n+1) = \\frac{\\Gamma(2)\\Gamma(n+1)}{\\Gamma(n+3)} = \\frac{1!\\,n!}{(n+2)!} = \\frac{1}{(n+2)(n+1)}$$",
    note: "Note: The printed text said 'A', while the handwritten solution correctly proved option **B**."
  },
  {
    id: 114,
    type: "NAT",
    marks: 1,
    topic: "Definite Integral",
    question: "If $f(x) = \\begin{cases} 2x + 10; & x \\le 1 \\\\ x - 1; & x > 1 \\end{cases}$, then $\\int_{-1}^{2} f(x)\\,dx$ is equal to ________.",
    answer: "20.5",
    accept: ["20.5", "41/2"],
    solution: "$$\\int_{-1}^{1} (2x + 10)\\,dx + \\int_{1}^{2} (x - 1)\\,dx = \\left[x^2 + 10x\\right]_{-1}^{1} + \\left[\\frac{x^2}{2} - x\\right]_{1}^{2} = [11 - (-9)] + \\left[0 - \\left(-\\frac{1}{2}\\right)\\right] = 20.5$$"
  },
  {
    id: 115,
    type: "NAT",
    marks: 2,
    topic: "Definite Integral",
    question: "$\\int_{0}^{2\\pi} |x^3 \\sin x|\\,dx =$ ________. (round to 2 decimal places)",
    answer: "234.66",
    solution: "Split at $x = \\pi$ since $\\sin x \\ge 0$ on $[0, \\pi]$ and $\\sin x \\le 0$ on $[\\pi, 2\\pi]$:$$I = \\int_0^\\pi x^3 \\sin x\\,dx - \\int_\\pi^{2\\pi} x^3 \\sin x\\,dx$$$$= [\\pi^3 - 6\\pi] - [(-8\\pi^3 + 12\\pi) - (\\pi^3 - 6\\pi)] = 10\\pi^3 - 24\\pi \\approx 234.66$$"
  },
  {
    id: 116,
    type: "NAT",
    marks: 2,
    topic: "Definite Integral",
    question: "$\\int_{0}^{3\\pi/2} |x^2 \\cos x|\\,dx =$ ________. (round to 2 decimal places)",
    answer: "21.14",
    solution: "Split at $x = \\pi/2$:$$I = \\int_0^{\\pi/2} x^2 \\cos x\\,dx - \\int_{\\pi/2}^{3\\pi/2} x^2 \\cos x\\,dx = \\frac{11\\pi^2}{4} - 6 \\approx 21.14$$"
  },
  {
    id: 117,
    type: "MCQ",
    marks: 2,
    topic: "Definite Integral",
    question: "$\\int_{0}^{2} \\frac{1 - x^3 - 3x + 3x^2}{\\sqrt{1 - x}}\\,dx$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$\\frac{4}{7}$" },
      { key: "c", text: "$\\frac{1 + i}{3.5}$" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: "Notice $1 - 3x + 3x^2 - x^3 = (1 - x)^3$. Thus:$$I = \\int_0^2 (1 - x)^{5/2}\\,dx = \\left[-\\frac{2}{7}(1 - x)^{7/2}\\right]_0^2 = -\\frac{2}{7}[(-1)^{7/2} - 1] = \\frac{2(1 + i)}{7} = \\frac{1 + i}{3.5}$$"
  },
  {
    id: 118,
    type: "NAT",
    marks: 1,
    topic: "Definite Integral",
    question: "$\\int_{-5}^{5} (|x + 4| + |x - 5|)\\,dx =$ ________.",
    answer: "91",
    solution: "Split $|x + 4|$ at $x = -4$ and note $|x - 5| = 5 - x$ on $[-5, 5]$:$$I = -\\int_{-5}^{-4} (x+4)\\,dx + \\int_{-4}^{5} (x+4)\\,dx + \\int_{-5}^{5} (5-x)\\,dx = 0.5 + 40.5 + 50 = 91$$"
  },
  {
    id: 119,
    type: "NAT",
    marks: 2,
    topic: "Definite Integral",
    question: "$\\int_{-\\pi/4}^{\\pi/4} |x^3 \\sin^2 x|\\,dx =$ ________. (round to 2 decimal places)",
    answer: "0.82",
    solution: "Since $|x^3 \\sin^2 x|$ is an even function:$$I = 2\\int_0^{\\pi/4} x^3 \\sin^2 x\\,dx = \\int_0^{\\pi/4} x^3(1 - \\cos 2x)\\,dx = \\frac{\\pi^4}{1024} - \\frac{\\pi^3}{128} + \\frac{6\\pi}{32} + \\frac{6}{16} \\approx 0.82$$"
  },
  {
    id: 120,
    type: "NAT",
    marks: 1,
    topic: "Definite Integral",
    question: "If $\\int_{0}^{\\infty} e^{-x} x^{40}\\,dx = k!$, then $k =$ ________.",
    answer: "40",
    solution: "By definition of the Gamma function, $\\int_0^\\infty e^{-x} x^{41-1}\\,dx = \\Gamma(41) = 40!$. Hence $k = 40$."
  },
  {
    id: 121,
    type: "MCQ",
    marks: 1,
    topic: "Definite Integral",
    question: "$\\int_{0}^{\\pi/2} \\sin^4 x \\cos^7 x\\,dx$ is equal to",
    options: [
      { key: "a", text: "$\\frac{16}{1155}$" },
      { key: "b", text: "$\\frac{16}{385}$" },
      { key: "c", text: "$\\frac{8}{231}$" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: "Using the Beta/Gamma formula:$$I = \\frac{1}{2} B\\left(\\frac{5}{2}, 4\\right) = \\frac{1}{2}\\frac{\\Gamma(5/2)\\Gamma(4)}{\\Gamma(13/2)} = \\frac{16}{1155}$$"
  },
  {
    id: 122,
    type: "NAT",
    marks: 1,
    topic: "Definite Integral",
    question: "$\\int_{0}^{\\pi/2} \\sin^3 x \\cos^7 x\\,dx$ is equal to ________.",
    answer: "0.025",
    accept: ["0.025", "1/40"],
    solution: "$$I = \\frac{1}{2} B(2, 4) = \\frac{1}{2}\\frac{\\Gamma(2)\\Gamma(4)}{\\Gamma(6)} = \\frac{1}{2}\\cdot\\frac{1!\\,3!}{5!} = \\frac{1}{40} = 0.025$$"
  },
  {
    id: 123,
    type: "MCQ",
    marks: 1,
    topic: "Definite Integral",
    question: "$\\int_{0}^{\\pi/2} \\sin^5 x \\cos^6 x\\,dx$ is equal to",
    options: [
      { key: "a", text: "$\\frac{8}{99}$" },
      { key: "b", text: "$\\frac{8}{693}$" },
      { key: "c", text: "$\\frac{4}{99}$" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: "$$I = \\frac{1}{2} B\\left(3, \\frac{7}{2}\\right) = \\frac{1}{2}\\frac{\\Gamma(3)\\Gamma(7/2)}{\\Gamma(13/2)} = \\frac{8}{693}$$"
  },
  {
    id: 124,
    type: "MCQ",
    marks: 1,
    topic: "Definite Integral",
    question: "$\\int_{0}^{\\pi/2} \\sin^4 x \\cos^6 x\\,dx$ is equal to",
    options: [
      { key: "a", text: "$\\frac{3\\pi}{256}$" },
      { key: "b", text: "$\\frac{3\\pi}{3072}$" },
      { key: "c", text: "$\\frac{3\\pi}{512}$" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: "$$I = \\frac{1}{2} B\\left(\\frac{5}{2}, \\frac{7}{2}\\right) = \\frac{1}{2}\\frac{\\Gamma(5/2)\\Gamma(7/2)}{\\Gamma(6)} = \\frac{3\\pi}{512}$$"
  },
  {
    id: 125,
    type: "MCQ",
    marks: 1,
    topic: "Definite Integral",
    question: "If $\\int_{0}^{\\pi/2} \\cos^8 x\\,dx$ is equal to $\\frac{k\\pi}{2}$, the value of $k$ is",
    options: [
      { key: "a", text: "$\\frac{105}{384}$" },
      { key: "b", text: "$\\frac{105\\pi}{768}$" },
      { key: "c", text: "$\\frac{105\\pi}{384}$" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: "By Wallis' formula:$$\\int_0^{\\pi/2} \\cos^8 x\\,dx = \\frac{7\\cdot 5\\cdot 3\\cdot 1}{8\\cdot 6\\cdot 4\\cdot 2}\\cdot\\frac{\\pi}{2} = \\frac{105}{384}\\cdot\\frac{\\pi}{2} = \\frac{105\\pi}{768}$$Comparing with $\\frac{k\\pi}{2}$ gives $k = \\frac{105}{384}$ (**Option A**).",
    note: "Note: The handwritten solution circled B ($105\\pi/768$), which is the full value of the integral rather than $k$."
  },
  {
    id: 126,
    type: "MCQ",
    marks: 1,
    topic: "Definite Integral",
    question: "$\\int_{0}^{\\pi/2} \\cos^7 x\\,dx$ is equal to",
    options: [
      { key: "a", text: "$\\frac{8}{15}$" },
      { key: "b", text: "$\\frac{48}{105}$" },
      { key: "c", text: "$\\frac{24\\pi}{105}$" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: "By Wallis' formula:$$\\int_0^{\\pi/2} \\cos^7 x\\,dx = \\frac{6\\cdot 4\\cdot 2}{7\\cdot 5\\cdot 3\\cdot 1} = \\frac{48}{105} = \\frac{16}{35}$$"
  },
  {
    id: 127,
    type: "MCQ",
    marks: 1,
    topic: "Definite Integral",
    question: "If $\\int_{0}^{\\pi/2} \\sin^8 x\\,dx$ is equal to $\\frac{k\\pi}{2}$, the value of $k$ is",
    options: [
      { key: "a", text: "$\\frac{105}{384}$" },
      { key: "b", text: "$\\frac{105\\pi}{768}$" },
      { key: "c", text: "$\\frac{105\\pi}{384}$" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: "By Wallis' formula:$$\\int_0^{\\pi/2} \\sin^8 x\\,dx = \\frac{105}{384}\\cdot\\frac{\\pi}{2} = \\frac{35\\pi}{256}$$Comparing with $\\frac{k\\pi}{2}$ gives $k = \\frac{105}{384}$ (**Option A**).",
    note: "Note: The handwritten solution circled B ($105\\pi/768$), which is the full integral value rather than $k$."
  },
  {
    id: 128,
    type: "MCQ",
    marks: 1,
    topic: "Definite Integral",
    question: "$\\int_{0}^{\\pi/2} \\sin^7 x\\,dx$ is equal to",
    options: [
      { key: "a", text: "$\\frac{8}{15}$" },
      { key: "b", text: "$\\frac{48}{105}$" },
      { key: "c", text: "$\\frac{24\\pi}{105}$" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: "By Wallis' formula:$$\\int_0^{\\pi/2} \\sin^7 x\\,dx = \\frac{6\\cdot 4\\cdot 2}{7\\cdot 5\\cdot 3\\cdot 1} = \\frac{48}{105} = \\frac{16}{35}$$"
  }
];
