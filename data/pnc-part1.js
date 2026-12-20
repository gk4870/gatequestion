window.PNC_PART1 = [
  {
    id: 2001,
    displayId: "Q1",
    subject: "Permutation & Combination",
    topic: "Factorial",
    type: "NAT",
    marks: 1,
    question: "If $X = 2! + 4! + 6! + 8! + 10! + \\dots + 1000!$, then $X \\bmod 5$ is equal to _______.",
    answer: "1",
    solution: "For every $k \\ge 5$, $k!$ is divisible by $5$, so $k! \\bmod 5 = 0$.$$X \\bmod 5 = (2! + 4!) \\bmod 5 = (2 + 24) \\bmod 5 = 26 \\bmod 5 = 1$$"
  },
  {
    id: 2002,
    displayId: "Q2",
    subject: "Permutation & Combination",
    topic: "Factorial",
    type: "NAT",
    marks: 1,
    question: "How many trailing zeroes (zeroes at the end of the number) does $70!$ have?",
    answer: "16",
    solution: "Count the number of factors of $5$ in $70!$ (since factors of $2$ are more abundant):$$\\left\\lfloor \\frac{70}{5} \\right\\rfloor + \\left\\lfloor \\frac{70}{5^2} \\right\\rfloor + \\left\\lfloor \\frac{70}{5^3} \\right\\rfloor = 14 + 2 + 0 = 16$$"
  },
  {
    id: 2003,
    displayId: "Q3",
    subject: "Permutation & Combination",
    topic: "Factorial",
    type: "MCQ",
    marks: 1,
    question: "What is the highest power of $12$ that divides $48!$?",
    options: [
      { key: "a", text: "$24$" },
      { key: "b", text: "$23$" },
      { key: "c", text: "$22$" },
      { key: "d", text: "$4$" }
    ],
    answer: "c",
    solution: "Since $12 = 4 \\times 3 = 2^2 \\times 3$: exponent of $2$ in $48!$ is $24+12+6+3+1=46$, so exponent of $4$ is $\\lfloor 46/2 \\rfloor = 23$. Exponent of $3$ in $48!$ is $16+5+1=22$. Thus the highest power of $12$ is $\\min(23, 22) = 22$."
  },
  {
    id: 2004,
    displayId: "Q4",
    subject: "Permutation & Combination",
    topic: "Factorial",
    type: "MSQ",
    marks: 2,
    question: "If $n$ is a natural number, then which of the following statement(s) is/are true?",
    options: [
      { key: "a", text: "$\\left(\\frac{(n+k)!}{(n+k-2)!}\\right) \\bmod 2 = 0$" },
      { key: "b", text: "$\\frac{\\prod_{i=1}^{k}(n-i+1)}{k!}$ is an integer." },
      { key: "c", text: "$(n+2)(n+3)(n+4)\\dots(n+10)$ is always divisible by $10!$." },
      { key: "d", text: "If $P = (n+2)! \\times \\frac{n}{(n-1)!}$, then $P$ is always divisible by $n^2$ but not always divisible by $3!$." }
    ],
    answer: ["a", "b"],
    solution: "(a) $\\frac{(n+k)!}{(n+k-2)!} = (n+k)(n+k-1)$ is a product of $2$ consecutive integers, so it is always even (True). (b) The numerator is a product of $k$ consecutive integers, which is always divisible by $k!$ (True). (c) $(n+2)\\dots(n+10)$ is a product of $9$ consecutive integers, so it is always divisible by $9!$, not necessarily $10!$ (False). (d) $P = n^2(n+1)(n+2)$ is always divisible by both $n^2$ and $3!$ (False)."
  },
  {
    id: 2005,
    displayId: "Q5",
    subject: "Permutation & Combination",
    topic: "Factorial",
    type: "NAT",
    marks: 1,
    question: "If $300!$ is divisible by $30^k$, then what is the largest value of $k$, where $k$ is a natural number?",
    answer: "74",
    solution: "Since $30 = 2 \\times 3 \\times 5$, the limiting prime factor is $5$. Exponent of $5$ in $300!$ is:$$\\left\\lfloor \\frac{300}{5} \\right\\rfloor + \\left\\lfloor \\frac{300}{5^2} \\right\\rfloor + \\left\\lfloor \\frac{300}{5^3} \\right\\rfloor = 60 + 12 + 2 = 74$$"
  },
  {
    id: 2006,
    displayId: "Q6",
    subject: "Permutation & Combination",
    topic: "Factorial",
    type: "NAT",
    marks: 1,
    question: "If $P = \\frac{18 \\times 16 \\times 15 \\times 14 \\times 13 \\times 12}{k!}$ is an integer, then what is the largest value of $k$?",
    answer: "9",
    solution: "Prime factorization of numerator: $(3^2\\cdot 2)(2^4)(3\\cdot 5)(2\\cdot 7)(13)(2^2\\cdot 3) = 2^8 \\cdot 3^4 \\cdot 5 \\cdot 7 \\cdot 13 = 9! \\times 26$. Since there is no second factor of $5$ for $10!$, the largest $k$ is $9$."
  },
  {
    id: 2007,
    displayId: "Q7",
    subject: "Permutation & Combination",
    topic: "Factorial",
    type: "MCQ",
    marks: 1,
    question: "If $X = 1\\times 1! + 2\\times 2! + 3\\times 3! + \\dots + 100\\times 100!$, then $X$ is equal to:",
    options: [
      { key: "a", text: "$101!$" },
      { key: "b", text: "$(101! - 1!)$" },
      { key: "c", text: "$101! + 1!$" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: "Using $k\\cdot k! = (k+1)! - k!$, the series telescopes:$$X = (2! - 1!) + (3! - 2!) + \\dots + (101! - 100!) = 101! - 1!$$"
  },
  {
    id: 2008,
    displayId: "Q8",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 2,
    question: "If ${}^{56}P_{r+6} : {}^{54}P_{r+3} = 30800 : 1$, then $\\frac{1}{13}({}^rP_3)$ is equal to _______.",
    answer: "4920",
    solution: "$$\\frac{56!}{(50-r)!} \\times \\frac{(51-r)!}{54!} = 30800 \\implies 56 \\times 55 \\times (51-r) = 30800 \\implies 51-r = 10 \\implies r = 41$$Then $\\frac{1}{13}{}^{41}P_3 = \\frac{41 \\times 40 \\times 39}{13} = 41 \\times 40 \\times 3 = 4920$."
  },
  {
    id: 2009,
    displayId: "Q9",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MSQ",
    marks: 2,
    question: "Which of the following statement(s) is/are true?",
    options: [
      { key: "a", text: "${}^nP_{n-1}(n+1) = (n+1)!$" },
      { key: "b", text: "${}^nP_n(n+1) = (n+1)!$" },
      { key: "c", text: "${}^nP_0(n+1) = (n+1)!$" },
      { key: "d", text: "${}^{n-1}P_r + r\\cdot {}^{n-1}P_{r-1} = {}^nP_r$" }
    ],
    answer: ["a", "b", "d"],
    solution: "(a) $\\frac{n!}{1!}(n+1) = (n+1)!$ (True). (b) $n!(n+1) = (n+1)!$ (True). (c) $1\\cdot(n+1) = n+1 \\ne (n+1)!$ in general (False). (d) $\\frac{(n-1)!}{(n-r-1)!} + r\\frac{(n-1)!}{(n-r)!} = \\frac{(n-1)!}{(n-r-1)!}\\left(1 + \\frac{r}{n-r}\\right) = \\frac{n!}{(n-r)!} = {}^nP_r$ (True)."
  },
  {
    id: 2010,
    displayId: "Q10",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can $6$ people be arranged in a row?",
    options: [
      { key: "a", text: "$66$" },
      { key: "b", text: "$72$" },
      { key: "c", text: "$660$" },
      { key: "d", text: "$720$" }
    ],
    answer: "d",
    solution: "Number of ways $= {}^6P_6 = 6! = 720$."
  },
  {
    id: 2011,
    displayId: "Q11",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "Suppose you can travel from a place A to a place B by $3$ buses, from place B to place C by $4$ buses, from place C to place D by $2$ buses and from place D to place E by $3$ buses. In how many ways can you travel from A to E?",
    options: [
      { key: "a", text: "$68$" },
      { key: "b", text: "$70$" },
      { key: "c", text: "$72$" },
      { key: "d", text: "$1024$" }
    ],
    answer: "c",
    solution: "By the multiplication principle, total ways $= 3 \\times 4 \\times 2 \\times 3 = 72$."
  },
  {
    id: 2012,
    displayId: "Q12",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "There are $30$ teachers in a school in which $20$ are male teachers and $10$ are female teachers. The director selects either a male teacher or a female teacher for Headmaster of the school. In how many ways can the director make this selection?",
    answer: "30",
    solution: "By the addition principle, total ways $= 20 + 10 = 30$."
  },
  {
    id: 2013,
    displayId: "Q13",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can the letters of the word \"ARMOUR\" be arranged?",
    options: [
      { key: "a", text: "$720$" },
      { key: "b", text: "$300$" },
      { key: "c", text: "$640$" },
      { key: "d", text: "$360$" }
    ],
    answer: "d",
    solution: "\"ARMOUR\" has $6$ letters with R repeated twice. Total permutations $= \\frac{6!}{2!} = \\frac{720}{2} = 360$."
  },
  {
    id: 2014,
    displayId: "Q14",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "How many $10$-letter words can be formed using the letters of the word \"GATEATZEAL\" such that all vowels come together?",
    answer: "3600",
    solution: "Vowels are A, E, A, E, A ($3$ A's, $2$ E's). Treat them as one bundle $V$. Consonants are G, T, T, Z, L ($2$ T's). Arranging $6$ units: $\\frac{6!}{2!} = 360$. Arranging vowels inside $V$: $\\frac{5!}{3!2!} = 10$. Total $= 360 \\times 10 = 3600$."
  },
  {
    id: 2015,
    displayId: "Q15",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "The number of four-digit numbers, all digits of which are odd, is _______.",
    answer: "625",
    solution: "Each of the $4$ positions can be filled with any of $\\{1, 3, 5, 7, 9\\}$ ($5$ ways). Total $= 5^4 = 625$."
  },
  {
    id: 2016,
    displayId: "Q16",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can four letters be posted in six letter boxes?",
    options: [
      { key: "a", text: "$4^6$" },
      { key: "b", text: "$6^4$" },
      { key: "c", text: "$24$" },
      { key: "d", text: "$1$" }
    ],
    answer: "b",
    solution: "Each of the $4$ letters can be posted in any of the $6$ boxes. Total ways $= 6 \\times 6 \\times 6 \\times 6 = 6^4$."
  },
  {
    id: 2017,
    displayId: "Q17",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "In a steamer there are stalls for $16$ animals, and there are dogs, horses, cows and calves (not less than $16$ each) ready to be shipped. In how many ways can they be loaded?",
    options: [
      { key: "a", text: "$60$" },
      { key: "b", text: "$16^4$" },
      { key: "c", text: "$4^{16}$" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: "For each of the $16$ stalls, there are $4$ possibilities. Total ways $= 4^{16}$."
  },
  {
    id: 2018,
    displayId: "Q18",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "In an examination there are three multiple choice questions and each question has $4$ choices. A student will pass if all the answers selected are correct, otherwise the student will fail. The number of ways in which a student can fail is _______ [Assume student solves each question].",
    answer: "63",
    solution: "Total ways to attempt $= 4^3 = 64$. Only $1$ way has all answers correct. Ways to fail $= 64 - 1 = 63$."
  },
  {
    id: 2019,
    displayId: "Q19",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "The number of signals that can be sent by $5$ flags of different colors taking one or more at a time is _______.",
    answer: "325",
    solution: "Required ways $= {}^5P_1 + {}^5P_2 + {}^5P_3 + {}^5P_4 + {}^5P_5 = 5 + 20 + 60 + 120 + 120 = 325$."
  },
  {
    id: 2020,
    displayId: "Q20",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "How many $3$-digit numbers are formed using the digits $1, 2, 3, 4$ (if repetitions are allowed)?",
    answer: "64",
    solution: "Each of the $3$ places can be filled in $4$ ways. Total $= 4 \\times 4 \\times 4 = 64$."
  },
  {
    id: 2021,
    displayId: "Q21",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "How many four-digit numbers can be formed using the digits $0, 3, 4, 5, 6, 7$ if repetition of digits is not allowed?",
    answer: "300",
    solution: "Thousands place cannot be $0$: $5$ ways. Remaining $3$ places: $5 \\times 4 \\times 3$ ways. Total $= 5 \\times 5 \\times 4 \\times 3 = 300$."
  },
  {
    id: 2022,
    displayId: "Q22",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "How many four-digit numbers can be formed using the digits $0, 3, 4, 5, 6, 7$ if repetition of digits is allowed?",
    answer: "1080",
    solution: "Thousands place cannot be $0$: $5$ ways. Each of the remaining $3$ places: $6$ ways. Total $= 5 \\times 6 \\times 6 \\times 6 = 1080$."
  },
  {
    id: 2023,
    displayId: "Q23",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "How many different car number plates are possible with $3$ letters followed by $3$ digits?",
    options: [
      { key: "a", text: "$26^3 + 9^3$" },
      { key: "b", text: "$26^3 + 10^3$" },
      { key: "c", text: "$26^3 \\times 9^3$" },
      { key: "d", text: "$26^3 \\times 10^3$" }
    ],
    answer: "d",
    solution: "First $3$ letters can be filled in $26^3$ ways; last $3$ digits in $10^3$ ways. Total $= 26^3 \\times 10^3$."
  },
  {
    id: 2024,
    displayId: "Q24",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "In a certain country, the car number plate is formed by $4$ digits from the digits $1, 2, 3, 4, 5, 6, 7, 8$ and $9$ followed by $3$ letters from the alphabet. How many number plates can be formed if neither the digits nor the letters are repeated?",
    options: [
      { key: "a", text: "${}^9C_4 \\times {}^{26}C_3$" },
      { key: "b", text: "${}^9P_4 \\times {}^{26}P_3$" },
      { key: "c", text: "${}^9C_4 \\times {}^{26}C_3 \\times 7!$" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: "Digits can be chosen and arranged in ${}^9P_4$ ways, and letters in ${}^{26}P_3$ ways. Total $= {}^9P_4 \\times {}^{26}P_3$."
  },
  {
    id: 2025,
    displayId: "Q25",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 2,
    question: "The sum of number of three-digit even numbers and number of four-digit even numbers that can be formed from the numbers $1, 2, 3, 4$, and $6$ (without repetition) is _______.",
    answer: "108",
    solution: "Even digits available: $\\{2, 4, 6\\}$ ($3$ choices for the unit place). Three-digit even numbers $= 4 \\times 3 \\times 3 = 36$. Four-digit even numbers $= 4 \\times 3 \\times 2 \\times 3 = 72$. Total $= 36 + 72 = 108$. (Note: the handwritten PDF solution stops at 3-digit numbers and miscounts as $4 \\times 5 \\times 3 = 60$.)"
  },
  {
    id: 2026,
    displayId: "Q26",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "How many $3$-digit numbers can be formed from the digits $2, 3, 5, 6, 7$ and $9$, which are divisible by $5$ and none of the digits is repeated?",
    options: [
      { key: "a", text: "$5$" },
      { key: "b", text: "$10$" },
      { key: "c", text: "$15$" },
      { key: "d", text: "$20$" }
    ],
    answer: "d",
    solution: "The unit place must be $5$ ($1$ way). The remaining $2$ places can be filled from the remaining $5$ digits in $5 \\times 4 = 20$ ways."
  },
  {
    id: 2027,
    displayId: "Q27",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 2,
    question: "How many $4$-digit even numbers can be formed from the digits $0, 2, 3, 4, 5, 6, 7$ and $9$, and none of the digits is repeated?",
    answer: "750",
    solution: "Total $4$-digit arrangements ending in an even digit $\\{0, 2, 4, 6\\}$: $5 \\times 6 \\times 7 \\times 4 = 840$. Invalid arrangements starting with $0$ (and ending in $\\{2, 4, 6\\}$): $5 \\times 6 \\times 3 = 90$. Valid numbers $= 840 - 90 = 750$."
  },
  {
    id: 2028,
    displayId: "Q28",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "How many numbers between $100$ and $1000$ can be formed with the digits $3, 4, 5, 0, 6, 7$ (repetition of digits is not allowed)?",
    answer: "100",
    solution: "These are $3$-digit numbers. Hundreds place (non-zero): $5$ ways. Tens place: $5$ ways. Units place: $4$ ways. Total $= 5 \\times 5 \\times 4 = 100$."
  },
  {
    id: 2029,
    displayId: "Q29",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 2,
    question: "A five-digit number divisible by $3$ is to be formed using the digits $0, 1, 2, 4, 5$ and $6$ without repetition. The total number of ways this can be done is _______.",
    answer: "216",
    solution: "Sum of all $6$ digits $= 18$. For the $5$-digit sum to be divisible by $3$, we exclude either $0$ or $6$. Using $\\{1, 2, 4, 5, 6\\}$: $5! = 120$. Using $\\{0, 1, 2, 4, 5\\}$ (non-zero first digit): $4 \\times 4! = 96$. Total $= 120 + 96 = 216$."
  },
  {
    id: 2030,
    displayId: "Q30",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 2,
    question: "How many $4$-digit numbers can be formed from the digits $2, 3, 4, 5, 6$ and $7$, which are divisible by $4$ and none of the digits is repeated?",
    answer: "96",
    solution: "The last two digits must be divisible by $4$: $\\{24, 32, 36, 52, 56, 64, 72, 76\\}$ ($8$ possibilities). For each, the first two digits can be filled in $4 \\times 3 = 12$ ways. Total $= 8 \\times 12 = 96$."
  },
  {
    id: 2031,
    displayId: "Q31",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 2,
    question: "How many $5$-digit numbers can be formed using the digits $0, 1, 2, 3, 4, 5$ which are not divisible by $10$? (Note: repetition is not allowed)",
    answer: "480",
    solution: "Last digit cannot be $0$ ($5$ ways). Total arrangements with non-zero unit digit $= 2 \\times 3 \\times 4 \\times 5 \\times 5 = 600$. Subtract those starting with $0$: $5 \\times 4 \\times 3 \\times 2 = 120$. Valid $= 600 - 120 = 480$."
  },
  {
    id: 2032,
    displayId: "Q32",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "What is the sum of digits in the unit place of all numbers formed with the help of $2, 5, 6, 7$ taken all at a time? (Note: repetition is not allowed)",
    answer: "120",
    solution: "Each digit appears in the unit place $3! = 6$ times. Sum $= 3! \\times (2 + 5 + 6 + 7) = 6 \\times 20 = 120$."
  },
  {
    id: 2033,
    displayId: "Q33",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "What is the sum of digits in the unit place of all four-digit numbers formed with the help of $0, 2, 6, 7$ taken all at a time? (Note: repetition is not allowed)",
    answer: "60",
    solution: "Including numbers starting with $0$: $3!(2+6+7) = 90$. Subtract numbers starting with $0$: $2!(2+6+7) = 30$. Valid sum $= 90 - 30 = 60$."
  },
  {
    id: 2034,
    displayId: "Q34",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "What is the sum of digits in the thousands place of all four-digit numbers formed with the help of $0, 2, 6, 7$? (Note: repetition is not allowed)",
    answer: "90",
    solution: "Zero cannot be in the thousands place. Each of $2, 6, 7$ appears in the thousands place $3! = 6$ times. Sum $= 3! \\times (2 + 6 + 7) = 6 \\times 15 = 90$."
  },
  {
    id: 2035,
    displayId: "Q35",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "What is the sum of all five-digit numbers that can be formed using the digits $2, 3, 4, 5$ and $6$ (repetition of digits is not allowed)?",
    options: [
      { key: "a", text: "$360 \\times 11111$" },
      { key: "b", text: "$480 \\times 11111$" },
      { key: "c", text: "$120 \\times 1111$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "Each digit appears $4! = 24$ times at each place. Sum of digits $= 2+3+4+5+6 = 20$. Sum at each place $= 24 \\times 20 = 480$. Total sum $= 480 \\times 11111$."
  },
  {
    id: 2036,
    displayId: "Q36",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MSQ",
    marks: 2,
    question: "What is the sum of all four-digit numbers that can be formed using the digits $0, 3, 5$ and $7$ (repetition of digits is not allowed)?",
    options: [
      { key: "a", text: "$360 \\times 1111$" },
      { key: "b", text: "$90 \\times 1000 + 60 \\times 111$" },
      { key: "c", text: "$(6 \\times 15 \\times 1111) - (2 \\times 15 \\times 111)$" },
      { key: "d", text: "$96,660$" }
    ],
    answer: ["b", "c", "d"],
    solution: "Sum of digits $= 0+3+5+7 = 15$. All permutations give $3!\\times 15 \\times 1111 = 6\\times 15\\times 1111 = 99990$. Subtracting those starting with $0$ gives $2!\\times 15\\times 111 = 3330$. Thus total $= 99990 - 3330 = 96660 = 90\\times 1000 + 60\\times 111$."
  },
  {
    id: 2037,
    displayId: "Q37",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "What is the number of permutations of $10$ different things, taken $5$ at a time, when one particular thing is to be always included in each arrangement?",
    options: [
      { key: "a", text: "$3024$" },
      { key: "b", text: "$15120$" },
      { key: "c", text: "$151200$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "Place the particular thing in any of the $5$ positions ($5$ ways). Fill the remaining $4$ positions from $9$ remaining things in ${}^9P_4 = 9\\times 8\\times 7\\times 6 = 3024$ ways. Total $= 5 \\times 3024 = 15120$."
  },
  {
    id: 2038,
    displayId: "Q38",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "What is the number of permutations of $10$ different things, taken $5$ at a time, when two particular things are to be always included in each arrangement?",
    answer: "6720",
    solution: "Arrange the $2$ particular things in $5$ positions in ${}^5P_2 = 5 \\times 4 = 20$ ways. Fill remaining $3$ positions from $8$ things in ${}^8P_3 = 8 \\times 7 \\times 6 = 336$ ways. Total $= 20 \\times 336 = 6720$."
  },
  {
    id: 2039,
    displayId: "Q39",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "What is the number of permutations of $10$ different things, taken $5$ at a time, when two particular things are to be always included in each arrangement and always come together?",
    answer: "2688",
    solution: "Treat the $2$ particular things as a single block; it can occupy $4$ positions and be ordered internally in $2!$ ways ($4 \\times 2! = 8$ ways). Remaining $3$ positions from $8$ things: $8 \\times 7 \\times 6 = 336$ ways. Total $= 8 \\times 336 = 2688$."
  },
  {
    id: 2040,
    displayId: "Q40",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "In how many different ways can the letters of the word 'ZEALIANS' be arranged in such a way that the vowels occupy only the odd positions?",
    options: [
      { key: "a", text: "$1$" },
      { key: "b", text: "$288$" },
      { key: "c", text: "$676$" },
      { key: "d", text: "$576$" }
    ],
    answer: "b",
    solution: "Vowels: E, A, I, A ($4$ vowels, $2$ A's) go into the $4$ odd positions in $\\frac{4!}{2!} = 12$ ways. Consonants: Z, L, N, S ($4$ distinct) go into the $4$ even positions in $4! = 24$ ways. Total $= 12 \\times 24 = 288$."
  }
];
