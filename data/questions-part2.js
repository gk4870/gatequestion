window.QUESTIONS_PART2 = [
  {
    id: 42,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to a} \\frac{e^x - e^a}{x - a}$ is equal to",
    options: [
      { key: "a", text: "$a$" },
      { key: "b", text: "$e$" },
      { key: "c", text: "$e^a$" },
      { key: "d", text: "$1/a$" }
    ],
    answer: "c",
    solution: "$\\frac{0}{0}$ form. Applying L'Hôpital's rule:$$\\lim_{x \\to a} \\frac{e^x}{1} = e^a$$"
  },
  {
    id: 43,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to \\infty} x(e^{1/x} - 1)$ is equal to",
    options: [
      { key: "a", text: "$1$" },
      { key: "b", text: "$e$" },
      { key: "c", text: "$0$" },
      { key: "d", text: "$1/e$" }
    ],
    answer: "a",
    solution: "Rewrite as $\\lim_{x \\to \\infty} \\frac{e^{1/x} - 1}{1/x}$ ($\\frac{0}{0}$ form). Applying L'Hôpital's rule:$$\\lim_{x \\to \\infty} \\frac{e^{1/x}(-1/x^2)}{-1/x^2} = e^0 = 1$$"
  },
  {
    id: 44,
    type: "NAT",
    marks: 2,
    topic: "Limit, Continuity & Differentiability",
    question: "If $\\lim_{x \\to 0} \\frac{ae^x - b}{x} = 2$, then what is the value of $(ab + a + b)$?",
    answer: "8",
    solution: "Since the denominator tends to $0$ and the limit is finite, the numerator must tend to $0$: $ae^0 - b = 0 \\implies a = b$.<br>Applying L'Hôpital's rule:$$\\lim_{x \\to 0} \\frac{ae^x}{1} = a = 2 \\implies a = b = 2$$Therefore, $ab + a + b = 4 + 2 + 2 = 8$."
  },
  {
    id: 45,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} (\\log x^x)$ is equal to",
    options: [
      { key: "a", text: "$-\\infty$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$0$" },
      { key: "d", text: "$-1$" }
    ],
    answer: "c",
    solution: "Rewrite as $\\lim_{x \\to 0} x \\log x = \\lim_{x \\to 0} \\frac{\\log x}{1/x}$ ($\\frac{\\infty}{\\infty}$ form). Applying L'Hôpital's rule:$$\\lim_{x \\to 0} \\frac{1/x}{-1/x^2} = \\lim_{x \\to 0}(-x) = 0$$"
  },
  {
    id: 46,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} (1 + 3x)^{2/x}$ is equal to",
    options: [
      { key: "a", text: "$e^{-6}$" },
      { key: "b", text: "$e$" },
      { key: "c", text: "$e^6$" },
      { key: "d", text: "$1$" }
    ],
    answer: "c",
    solution: "$1^\\infty$ form:$$e^{\\lim_{x \\to 0} \\frac{2}{x}(1 + 3x - 1)} = e^{\\lim_{x \\to 0} \\frac{2}{x}(3x)} = e^6$$"
  },
  {
    id: 47,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} (1 - 3x)^{4/x}$ is equal to",
    options: [
      { key: "a", text: "$e^{12}$" },
      { key: "b", text: "$e$" },
      { key: "c", text: "$e^{-12}$" },
      { key: "d", text: "$1$" }
    ],
    answer: "c",
    solution: "$1^\\infty$ form:$$e^{\\lim_{x \\to 0} \\frac{4}{x}(1 - 3x - 1)} = e^{\\lim_{x \\to 0} \\frac{4}{x}(-3x)} = e^{-12}$$"
  },
  {
    id: 48,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} (1 - px)^{k/x}$ is equal to",
    options: [
      { key: "a", text: "$e^{p+k}$" },
      { key: "b", text: "$e^{pk}$" },
      { key: "c", text: "$e^{-pk}$" },
      { key: "d", text: "$1$" }
    ],
    answer: "c",
    solution: "$1^\\infty$ form:$$e^{\\lim_{x \\to 0} \\frac{k}{x}(1 - px - 1)} = e^{-pk}$$"
  },
  {
    id: 49,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to \\infty} \\left(1 + \\frac{p}{x}\\right)^{kx}$ is equal to",
    options: [
      { key: "a", text: "$e^{p+k}$" },
      { key: "b", text: "$e^{pk}$" },
      { key: "c", text: "$e^{-pk}$" },
      { key: "d", text: "$1$" }
    ],
    answer: "b",
    solution: "$1^\\infty$ form:$$e^{\\lim_{x \\to \\infty} kx\\left(1 + \\frac{p}{x} - 1\\right)} = e^{pk}$$"
  },
  {
    id: 50,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} (1 - \\sin x)^{4/x}$ is equal to",
    options: [
      { key: "a", text: "$e^4$" },
      { key: "b", text: "$e$" },
      { key: "c", text: "$e^{-4}$" },
      { key: "d", text: "$1$" }
    ],
    answer: "c",
    solution: "$1^\\infty$ form:$$e^{\\lim_{x \\to 0} \\frac{4}{x}(-\\sin x)} = e^{-4 \\lim_{x \\to 0} \\frac{\\sin x}{x}} = e^{-4}$$"
  },
  {
    id: 51,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} (1 - x)^{4/\\tan x}$ is equal to",
    options: [
      { key: "a", text: "$e^4$" },
      { key: "b", text: "$e$" },
      { key: "c", text: "$e^{-4}$" },
      { key: "d", text: "$1$" }
    ],
    answer: "c",
    solution: "$1^\\infty$ form:$$e^{\\lim_{x \\to 0} \\frac{4}{\\tan x}(-x)} = e^{-4 \\lim_{x \\to 0} \\frac{x}{\\tan x}} = e^{-4}$$"
  },
  {
    id: 52,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} (1 - \\sin x)^{4/\\tan x}$ is equal to",
    options: [
      { key: "a", text: "$e^4$" },
      { key: "b", text: "$e$" },
      { key: "c", text: "$e^{-4}$" },
      { key: "d", text: "$1$" }
    ],
    answer: "c",
    solution: "$1^\\infty$ form:$$e^{\\lim_{x \\to 0} \\frac{4}{\\tan x}(-\\sin x)} = e^{-4 \\lim_{x \\to 0} \\cos x} = e^{-4}$$"
  },
  {
    id: 53,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} \\left(\\frac{2x^2 - 3x + 2}{x + 2}\\right)^{4/x}$ is equal to",
    options: [
      { key: "a", text: "$e^4$" },
      { key: "b", text: "$e^{-8}$" },
      { key: "c", text: "$e^{-4}$" },
      { key: "d", text: "$e^8$" }
    ],
    answer: "b",
    solution: "$1^\\infty$ form:$$e^{\\lim_{x \\to 0} \\frac{4}{x}\\left(\\frac{2x^2 - 3x + 2}{x+2} - 1\\right)} = e^{\\lim_{x \\to 0} \\frac{4(2x - 4)}{x+2}} = e^{-8}$$"
  },
  {
    id: 54,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to \\frac{\\pi}{2}} (\\sin x)^{\\sec x}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$e$" },
      { key: "d", text: "$-\\infty$" }
    ],
    answer: "b",
    solution: "$1^\\infty$ form:$$e^{\\lim_{x \\to \\pi/2} \\sec x (\\sin x - 1)} = e^{\\lim_{x \\to \\pi/2} \\frac{\\sin x - 1}{\\cos x}}$$By L'Hôpital's rule: $\\lim_{x \\to \\pi/2} \\frac{\\cos x}{-\\sin x} = 0$, so $e^0 = 1$."
  },
  {
    id: 55,
    type: "MCQ",
    marks: 2,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to \\frac{\\pi}{2}} (\\sin x + \\cos x)^{\\sec x}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$e$" },
      { key: "d", text: "$\\frac{1}{e}$" }
    ],
    answer: "c",
    solution: "$1^\\infty$ form:$$e^{\\lim_{x \\to \\pi/2} \\frac{\\sin x + \\cos x - 1}{\\cos x}}$$Applying L'Hôpital's rule:$$\\lim_{x \\to \\pi/2} \\frac{\\cos x - \\sin x}{-\\sin x} = \\frac{0 - 1}{-1} = 1 \\implies e^1 = e$$"
  },
  {
    id: 56,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to \\frac{\\pi}{2}} (1 + \\cos x)^{\\tan x}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$e$" },
      { key: "d", text: "$\\frac{1}{e}$" }
    ],
    answer: "c",
    solution: "$1^\\infty$ form:$$e^{\\lim_{x \\to \\pi/2} \\tan x (1 + \\cos x - 1)} = e^{\\lim_{x \\to \\pi/2} \\frac{\\sin x}{\\cos x} \\cdot \\cos x} = e^{\\sin(\\pi/2)} = e^1 = e$$"
  },
  {
    id: 57,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to \\frac{\\pi}{2}} \\left(\\frac{\\pi}{2} - x\\right)^{\\cos x}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$e$" },
      { key: "d", text: "$\\frac{1}{e}$" }
    ],
    answer: "b",
    solution: "Let $Y = \\lim_{x \\to \\pi/2} \\left(\\frac{\\pi}{2} - x\\right)^{\\cos x}$. Then:$$\\log_e Y = \\lim_{x \\to \\pi/2} \\cos x \\log_e\\left(\\frac{\\pi}{2} - x\\right) = \\lim_{x \\to \\pi/2} \\frac{\\log_e(\\frac{\\pi}{2} - x)}{\\sec x} = 0$$by L'Hôpital's rule. Therefore, $Y = e^0 = 1$."
  },
  {
    id: 58,
    type: "MCQ",
    marks: 2,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} (\\sin x + \\cos x)^{\\operatorname{cosec} x}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$e$" },
      { key: "d", text: "$\\frac{1}{e}$" }
    ],
    answer: "c",
    solution: "$1^\\infty$ form:$$e^{\\lim_{x \\to 0} \\frac{\\sin x + \\cos x - 1}{\\sin x}}$$Applying L'Hôpital's rule:$$\\lim_{x \\to 0} \\frac{\\cos x - \\sin x}{\\cos x} = 1 \\implies e^1 = e$$"
  },
  {
    id: 59,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} (\\sin x)^{2x}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$e$" },
      { key: "d", text: "$\\frac{1}{e}$" }
    ],
    answer: "b",
    solution: "Let $y = \\lim_{x \\to 0} (\\sin x)^{2x}$. Taking $\\log$:$$\\log y = 2 \\lim_{x \\to 0} \\frac{\\log \\sin x}{1/x} = 2 \\lim_{x \\to 0} \\frac{\\cot x}{-1/x^2} = -2 \\lim_{x \\to 0} \\frac{x}{\\sin x} \\cdot x\\cos x = 0$$Hence $y = e^0 = 1$."
  },
  {
    id: 60,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} (x)^{\\tan x}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$e$" },
      { key: "d", text: "$\\frac{1}{e}$" }
    ],
    answer: "b",
    solution: "Let $y = \\lim_{x \\to 0} x^{\\tan x}$. Taking $\\log$:$$\\log y = \\lim_{x \\to 0} \\frac{\\log x}{\\cot x} = \\lim_{x \\to 0} \\frac{1/x}{-\\operatorname{cosec}^2 x} = -\\lim_{x \\to 0} \\frac{\\sin^2 x}{x} = 0$$Hence $y = e^0 = 1$."
  },
  {
    id: 61,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to \\frac{\\pi}{2}} (\\cos x)^{\\frac{\\pi}{2} - x}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$e$" },
      { key: "d", text: "$\\frac{1}{e}$" }
    ],
    answer: "b",
    solution: "Let $y = \\lim_{x \\to \\pi/2} (\\cos x)^{\\frac{\\pi}{2}-x}$. Taking $\\log_e$:$$\\log_e y = \\lim_{x \\to \\pi/2} \\frac{\\log_e(\\cos x)}{\\frac{1}{\\frac{\\pi}{2}-x}}$$Applying L'Hôpital's rule twice gives $\\log_e y = 0 \\implies y = e^0 = 1$."
  },
  {
    id: 62,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 2} (x^2 - 4x + 4)^{x - 2}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$e$" },
      { key: "d", text: "$\\frac{1}{e}$" }
    ],
    answer: "b",
    solution: "Notice $x^2 - 4x + 4 = (x-2)^2$. Taking $\\log$:$$\\log y = 2 \\lim_{x \\to 2} \\frac{\\log(x-2)}{1/(x-2)} = 2 \\lim_{x \\to 2} \\frac{1/(x-2)}{-1/(x-2)^2} = -2 \\lim_{x \\to 2}(x-2) = 0$$Hence $y = e^0 = 1$."
  },
  {
    id: 63,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to \\infty} (1 + x)^{1/x}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$e$" },
      { key: "d", text: "$\\frac{1}{e}$" }
    ],
    answer: "b",
    solution: "Taking $\\log$:$$\\log y = \\lim_{x \\to \\infty} \\frac{\\log(1 + x)}{x} = \\lim_{x \\to \\infty} \\frac{1}{1+x} = 0 \\implies y = e^0 = 1$$"
  },
  {
    id: 64,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} \\left(\\frac{1}{x}\\right)^{2x}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$e$" },
      { key: "d", text: "$\\frac{1}{e}$" }
    ],
    answer: "b",
    solution: "Taking $\\log$:$$\\log y = 2 \\lim_{x \\to 0} \\frac{\\log(1/x)}{1/x} = 2 \\lim_{x \\to 0} \\frac{x(-1/x^2)}{-1/x^2} = 2 \\lim_{x \\to 0} x = 0 \\implies y = e^0 = 1$$"
  },
  {
    id: 65,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to 0} (\\operatorname{cosec} x)^{\\sin x}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$e$" },
      { key: "d", text: "$\\frac{1}{e}$" }
    ],
    answer: "b",
    solution: "Taking $\\log_e$:$$\\log_e y = \\lim_{x \\to 0} \\frac{\\log(\\operatorname{cosec} x)}{\\operatorname{cosec} x} = \\lim_{x \\to 0} \\frac{1}{\\operatorname{cosec} x} = \\lim_{x \\to 0} \\sin x = 0$$Hence $y = e^0 = 1$."
  },
  {
    id: 66,
    type: "MCQ",
    marks: 1,
    topic: "Limit, Continuity & Differentiability",
    question: "$\\lim_{x \\to \\frac{\\pi}{2}} (\\tan x)^{\\cos x}$ is equal to",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$e$" },
      { key: "d", text: "$\\frac{1}{e}$" }
    ],
    answer: "b",
    solution: "Taking $\\log$:$$\\log y = \\lim_{x \\to \\pi/2} \\frac{\\log \\tan x}{\\sec x} = \\lim_{x \\to \\pi/2} \\frac{\\sec^2 x / \\tan x}{\\sec x \\tan x} = \\lim_{x \\to \\pi/2} \\frac{\\cos x}{\\sin^2 x} = 0$$Hence $y = e^0 = 1$."
  },
  {
    id: 67,
    type: "MSQ",
    marks: 2,
    topic: "Limit, Continuity & Differentiability",
    question: "Consider the function $f(x) = \\frac{|x|}{x}$, where $x$ is a real number. Which of the following statement(s) is/are true?",
    options: [
      { key: "a", text: "The limit of $f(x)$ exists at $x = 1$ and the value of limit is $1$ at $x = 1$." },
      { key: "b", text: "The limit of $f(x)$ exists at $x = 0$ and the value of limit is $1$ at $x = 0$." },
      { key: "c", text: "The limit of $f(x)$ exists at $x = 0$ but not continuous at $x = 0$." },
      { key: "d", text: "$\\lim_{x \\to 0} f(x)$ does not exist." }
    ],
    answer: ["a", "d"],
    solution: "At $x = 1$: $\\lim_{x \\to 1} \\frac{|x|}{x} = \\frac{1}{1} = 1$. So **(a) is True**.<br>At $x = 0$: LHL $= \\lim_{x \\to 0^-} \\frac{-x}{x} = -1$, RHL $= \\lim_{x \\to 0^+} \\frac{x}{x} = +1$. Since LHL $\\ne$ RHL, the limit does not exist. So **(d) is True** and (b), (c) are False."
  },
  {
    id: 68,
    type: "MSQ",
    marks: 2,
    topic: "Limit, Continuity & Differentiability",
    question: "Consider the two functions:<br>$$f(x) = \\begin{cases} 7 - 4x; & x < 1 \\\\ x^2 + 2; & x \\ge 1 \\end{cases} \\quad \\text{and} \\quad g(x) = \\begin{cases} x^4; & x^2 < 1 \\\\ x; & x^2 \\ge 1 \\end{cases}$$Which of the following statement(s) is/are true?",
    options: [
      { key: "a", text: "The limit of $f(x)$ exists at $x = 1$." },
      { key: "b", text: "The limit of $g(x)$ exists at $x = 1$." },
      { key: "c", text: "The limit of $f(x)$ doesn't exist at $x = -1$." },
      { key: "d", text: "The limit of $g(x)$ doesn't exist at $x = -1$." }
    ],
    answer: ["a", "b", "d"],
    solution: "(a) At $x = 1$: LHL $= 7 - 4(1) = 3$, RHL $= 1^2 + 2 = 3$. Limit exists. **(True)**<br>(b) Note $x^2 < 1 \\iff -1 < x < 1$. At $x = 1$: LHL $= 1^4 = 1$, RHL $= 1$. Limit exists. **(True)**<br>(c) At $x = -1$: $f(x) = 7 - 4x$ on both sides, so limit is $11$ (exists). **(False)**<br>(d) At $x = -1$: LHL $= -1$, RHL $= (-1)^4 = 1$. Since LHL $\\ne$ RHL, limit doesn't exist. **(True)**"
  },
  {
    id: 69,
    type: "MSQ",
    marks: 2,
    topic: "Limit, Continuity & Differentiability",
    question: "Consider the two functions:<br>$$f(x) = \\begin{cases} x - 1; & x < 0 \\\\ 0.25; & x = 0 \\\\ x^2; & x > 0 \\end{cases} \\quad \\text{and} \\quad g(x) = \\begin{cases} x \\sin\\frac{1}{x}; & x \\ne 0 \\\\ 0; & x = 0 \\end{cases}$$Which of the following statement(s) is/are true?",
    options: [
      { key: "a", text: "The limit of $f(x)$ exists at $x = 0$." },
      { key: "b", text: "The limit of $g(x)$ exists at $x = 0$." },
      { key: "c", text: "$g(x)$ is continuous at $x = 0$." },
      { key: "d", text: "$f(x)$ is continuous at $x = 0$." }
    ],
    answer: ["b", "c"],
    solution: "For $f(x)$: LHL $= -1$, RHL $= 0$, $f(0) = 0.25$. So limit does not exist and $f$ is not continuous at $x = 0$. **(a, d False)**<br>For $g(x)$: LHL $=$ RHL $= 0 = g(0)$. So limit exists and $g$ is continuous at $x = 0$. **(b, c True)**"
  },
  {
    id: 70,
    type: "NAT",
    marks: 2,
    topic: "Limit, Continuity & Differentiability",
    question: "Consider the function:<br>$$f(x) = \\begin{cases} \\frac{1 - \\cos 4x}{x^2}; & x < 0 \\\\ k; & x = 0 \\\\ \\frac{8\\sqrt{x}}{\\sqrt{16 + \\sqrt{x}} - 4}; & x > 0 \\end{cases}$$For what value of $k$ may $f(x)$ be continuous at $x = 0$?",
    answer: "8",
    solution: "For continuity at $x = 0$, LHL $= f(0) = k$:$$k = \\lim_{x \\to 0^-} \\frac{1 - \\cos 4x}{x^2} = \\lim_{x \\to 0^-} \\frac{4\\sin 4x}{2x} = \\lim_{x \\to 0^-} \\frac{16\\cos 4x}{2} = 8$$"
  },
  {
    id: 71,
    type: "NAT",
    marks: 2,
    topic: "Limit, Continuity & Differentiability",
    question: "Consider the function:<br>$$f(x) = \\begin{cases} (1 + ax)^{1/x}; & x < 0 \\\\ b; & x = 0 \\\\ \\frac{(x + c)^{1/3} - 1}{(x + 1)^{1/2} - 1}; & x > 0 \\end{cases}$$If $f(x)$ is continuous at $x = 0$, then what is the value of $(e^a + 2b + c)$?",
    answer: "3",
    solution: "LHL $= \\lim_{x \\to 0^-} (1+ax)^{1/x} = e^a$.<br>For RHL to be finite, the numerator at $x = 0$ must vanish: $c^{1/3} - 1 = 0 \\implies c = 1$.<br>Then by L'Hôpital's rule, RHL $= \\lim_{x \\to 0^+} \\frac{\\frac{1}{3}(x+1)^{-2/3}}{\\frac{1}{2}(x+1)^{-1/2}} = \\frac{2}{3}$.<br>Thus $e^a = b = \\frac{2}{3}$ and $c = 1$.<br>So $e^a + 2b + c = \\frac{2}{3} + \\frac{4}{3} + 1 = 3$."
  },
  {
    id: 72,
    type: "MSQ",
    marks: 2,
    topic: "Limit, Continuity & Differentiability",
    question: "Consider the function:<br>$$f(x) = \\begin{cases} -2x; & x < -1 \\\\ 2; & -1 \\le x \\le 1 \\\\ 2x; & x > 1 \\end{cases}$$Which of the following statement(s) is/are true?",
    options: [
      { key: "a", text: "$f(x)$ is continuous at $x = 1$." },
      { key: "b", text: "$f(x)$ is continuous at $x = -1$." },
      { key: "c", text: "$f(x)$ is differentiable at $x = 1$." },
      { key: "d", text: "$f(x)$ is not differentiable at $x = -1$." }
    ],
    answer: ["a", "b", "d"],
    solution: "At $x = 1$: LHL $=$ RHL $= f(1) = 2$ (continuous), but LD $= 0 \\ne$ RD $= 2$ (not differentiable).<br>At $x = -1$: LHL $=$ RHL $= f(-1) = 2$ (continuous), but LD $= -2 \\ne$ RD $= 0$ (not differentiable).<br>Therefore, **(a), (b), and (d)** are true."
  },
  {
    id: 73,
    type: "MSQ",
    marks: 2,
    topic: "Limit, Continuity & Differentiability",
    question: "Which of the following statement(s) is/are true?",
    options: [
      { key: "a", text: "$f(x) = |x - 2|;\\ -\\infty \\le x \\le \\infty$ is differentiable at $x = 2$." },
      { key: "b", text: "$f(x) = \\begin{cases} 3^x; & -1 \\le x < 1 \\\\ 4 - x; & 1 < x < 4 \\end{cases}$ is differentiable at $x = 1$." },
      { key: "c", text: "$f(x) = \\begin{cases} x^3; & x^2 \\le 1 \\\\ x; & x^2 > 1 \\end{cases}$ is differentiable at $x = 1$." },
      { key: "d", text: "None of the above" }
    ],
    answer: ["d"],
    solution: "(a) At $x = 2$, LD $= -1 \\ne$ RD $= 1$. Not differentiable.<br>(b) At $x = 1$, $f(x)$ is not defined. Not differentiable.<br>(c) At $x = 1$, LD $= 3 \\ne$ RD $= 1$ (sharp edge). Not differentiable.<br>So **(d) None of the above** is correct."
  },
  {
    id: 74,
    type: "MSQ",
    marks: 2,
    topic: "Mean Value Theorem",
    question: "For which value of $c \\in (0, 2)$ is Rolle's theorem applicable for the function $f(x) = x^3 - 3x^2 + 2x$ in the interval $[0, 2]$?",
    options: [
      { key: "a", text: "$\\frac{1}{\\sqrt{3}}$" },
      { key: "b", text: "$\\frac{-1}{\\sqrt{3}}$" },
      { key: "c", text: "$1 + \\frac{1}{\\sqrt{3}}$" },
      { key: "d", text: "$1 - \\frac{1}{\\sqrt{3}}$" }
    ],
    answer: ["c", "d"],
    solution: "By Rolle's theorem, $f'(c) = 0$:$$3c^2 - 6c + 2 = 0 \\implies c = \\frac{6 \\pm \\sqrt{36 - 24}}{6} = 1 \\pm \\frac{1}{\\sqrt{3}}$$Both values lie in $(0, 2)$, so **C and D** are correct."
  },
  {
    id: 75,
    type: "MCQ",
    marks: 1,
    topic: "Mean Value Theorem",
    question: "For which value of $c \\in (-\\pi/2, \\pi/2)$ is Rolle's theorem applicable for the function $f(x) = \\cos x$ in $[-\\pi/2, \\pi/2]$?",
    options: [
      { key: "a", text: "$\\pi$" },
      { key: "b", text: "$-\\pi$" },
      { key: "c", text: "$0$" },
      { key: "d", text: "$\\frac{\\pi}{2}$" }
    ],
    answer: "c",
    solution: "$f'(c) = -\\sin c = 0 \\implies c = 0 \\in (-\\pi/2, \\pi/2)$."
  },
  {
    id: 76,
    type: "MCQ",
    marks: 2,
    topic: "Mean Value Theorem",
    question: "Which of the following statement(s) is/are true?<br>(i) Rolle's theorem is applicable for $f(x) = (x+2)(x-3)$ in $(-2, 3)$.<br>(ii) Rolle's theorem is applicable for $f(x) = x(x+3)e^{-x/2}$ in $(-3, 0)$.",
    options: [
      { key: "a", text: "i only" },
      { key: "b", text: "ii only" },
      { key: "c", text: "Both i & ii" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: "(i) $f'(c) = 2c - 1 = 0 \\implies c = \\frac{1}{2} \\in (-2, 3)$. **(True)**<br>(ii) $f'(x) = e^{-x/2}\\left(-\\frac{1}{2}x^2 + \\frac{1}{2}x + 3\\right) = 0 \\implies x^2 - x - 6 = 0 \\implies x = 3, -2$. Since $-2 \\in (-3, 0)$, **(True)**.<br>Both statements are true."
  },
  {
    id: 77,
    type: "MCQ",
    marks: 2,
    topic: "Mean Value Theorem",
    question: "If $f(x) = x^k \\log_e x$ and $f(0) = 0$, then the value of $k$ for which Rolle's theorem can be applied in $[0, 1]$ is",
    options: [
      { key: "a", text: "$-2$" },
      { key: "b", text: "$-1$" },
      { key: "c", text: "$0$" },
      { key: "d", text: "$1/2$" }
    ],
    answer: "d",
    solution: "For $\\lim_{x \\to 0^+} x^k \\log_e x = 0$, we need $k > 0$. Among the options, only $k = 1/2 > 0$. Checking $f'(c) = c^{k-1}(1 + k\\log_e c) = 0 \\implies c = e^{-1/k} = e^{-2} \\in (0, 1)$."
  },
  {
    id: 78,
    type: "MSQ",
    marks: 2,
    topic: "Mean Value Theorem",
    question: "For which value of $c \\in (1, 5)$ is Lagrange's Mean Value Theorem applicable for $f(x) = \\sqrt{25 - x^2}$ in the interval $[1, 5]$?",
    options: [
      { key: "a", text: "$\\sqrt{\\frac{1}{15}}$" },
      { key: "b", text: "$\\frac{-1}{\\sqrt{15}}$" },
      { key: "c", text: "$\\sqrt{15}$" },
      { key: "d", text: "$-\\sqrt{15}$" }
    ],
    answer: ["c"],
    solution: "By LMVT:$$f'(c) = \\frac{f(5) - f(1)}{5 - 1} = \\frac{0 - \\sqrt{24}}{4} = -\\sqrt{\\frac{3}{2}}$$$$\\frac{-c}{\\sqrt{25-c^2}} = -\\sqrt{\\frac{3}{2}} \\implies \\frac{c^2}{25-c^2} = \\frac{3}{2} \\implies 5c^2 = 75 \\implies c = \\sqrt{15} \\in (1, 5)$$"
  },
  {
    id: 79,
    type: "NAT",
    marks: 2,
    topic: "Mean Value Theorem",
    question: "If for $c \\in (0, 4)$, Lagrange's Mean Value Theorem is applicable for $f(x) = \\sqrt{25 - x^2}$ in $[0, 4]$, then what will be the sum of all possible values of $c$?",
    answer: "2.24",
    accept: ["2.24", "2.236"],
    solution: "$$\\frac{-c}{\\sqrt{25 - c^2}} = \\frac{f(4) - f(0)}{4 - 0} = \\frac{3 - 5}{4} = -\\frac{1}{2}$$$$2c = \\sqrt{25 - c^2} \\implies 5c^2 = 25 \\implies c = \\sqrt{5} \\approx 2.24$$"
  },
  {
    id: 80,
    type: "MCQ",
    marks: 1,
    topic: "Mean Value Theorem",
    question: "For which value of $c \\in \\left(0, \\frac{\\pi}{2}\\right)$ is Cauchy's Mean Value Theorem applicable for $f(x) = 2\\sin x$ and $g(x) = 2\\cos x$ defined in $\\left[0, \\frac{\\pi}{2}\\right]$?",
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$\\frac{\\pi}{4}$" },
      { key: "c", text: "$\\frac{\\pi}{2}$" },
      { key: "d", text: "$\\frac{\\pi}{8}$" }
    ],
    answer: "b",
    solution: "By CMVT:$$\\frac{f'(c)}{g'(c)} = \\frac{f(\\pi/2) - f(0)}{g(\\pi/2) - g(0)} \\implies \\frac{2\\cos c}{-2\\sin c} = \\frac{2 - 0}{0 - 2} = -1 \\implies \\cot c = 1 \\implies c = \\frac{\\pi}{4}$$"
  },
  {
    id: 81,
    type: "MCQ",
    marks: 1,
    topic: "Mean Value Theorem",
    question: "For which value of $c \\in (a, b)$ is Cauchy's Mean Value Theorem applicable for $f(x) = e^{2x}$ and $g(x) = e^{-2x}$ defined in $[a, b]$?",
    options: [
      { key: "a", text: "$c = a + b$" },
      { key: "b", text: "$c = \\frac{2ab}{a + b}$" },
      { key: "c", text: "$c = \\frac{a + b}{2}$" },
      { key: "d", text: "$c = \\sqrt{ab}$" }
    ],
    answer: "c",
    solution: "By CMVT:$$\\frac{2e^{2c}}{-2e^{-2c}} = \\frac{e^{2b} - e^{2a}}{e^{-2b} - e^{-2a}} \\implies -e^{4c} = -e^{2a+2b} \\implies 4c = 2a + 2b \\implies c = \\frac{a+b}{2}$$"
  },
  {
    id: 82,
    type: "MCQ",
    marks: 1,
    topic: "Mean Value Theorem",
    question: "If Cauchy's Mean Value Theorem is applicable for $f(x) = \\frac{2}{x^2}$ and $g(x) = \\frac{2}{x}$ defined in $[a, b]$, then the value of $c \\in (a, b)$ is",
    options: [
      { key: "a", text: "Arithmetic Mean of $(a, b)$" },
      { key: "b", text: "Geometric Mean of $(a, b)$" },
      { key: "c", text: "Harmonic Mean of $(a, b)$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: "By CMVT:$$\\frac{-4c^{-3}}{-2c^{-2}} = \\frac{2/b^2 - 2/a^2}{2/b - 2/a} \\implies \\frac{2}{c} = \\frac{a + b}{ab} \\implies c = \\frac{2ab}{a+b}$$which is the Harmonic Mean of $(a, b)$."
  }
];
