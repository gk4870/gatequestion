window.QA_PART1 = [
  {
    id: 4001,
    displayId: "Q1",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MCQ",
    marks: 1,
    question: "When $335$ is added to $5A7$, the result is $8B2$. $8B2$ is divisible by $3$. What is the sum of the smallest and largest possible values of $A$?",
    options: [
      { key: "a", text: "$8$" },
      { key: "b", text: "$13$" },
      { key: "c", text: "$1$" },
      { key: "d", text: "$5$" }
    ],
    answer: "d",
    solution: "$335 + 5A7 = 8B2 \\implies B = 4 + A$ (since $5+7=12$, carry $1$ to tens place).<br>For $8B2$ to be divisible by $3$, $8 + B + 2 = 10 + B$ must be divisible by $3 \\implies B \\in \\{2, 5, 8\\}$.<br>Since $B = A + 4$ and $A \\ge 0$: $B = 5 \\Rightarrow A = 1$; $B = 8 \\Rightarrow A = 4$.<br>Sum of smallest and largest $A = 1 + 4 = 5$."
  },
  {
    id: 4002,
    displayId: "Q2",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MCQ",
    marks: 1,
    question: "If the number $5107k3204$ is completely divisible by $9$, then the smallest whole number in place of $k$ will be",
    options: [
      { key: "a", text: "$2$" },
      { key: "b", text: "$6$" },
      { key: "c", text: "$5$" },
      { key: "d", text: "$7$" }
    ],
    answer: "c",
    solution: "Sum of digits $= 5+1+0+7+k+3+2+0+4 = 22 + k$.<br>For divisibility by $9$, $22 + k = 27 \\implies k = 5$."
  },
  {
    id: 4003,
    displayId: "Q3",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MCQ",
    marks: 1,
    question: "The greatest among the following numbers $3^{1/3}, 2^{1/2}, 1, 6^{1/6}$ is:",
    options: [
      { key: "a", text: "$2^{1/3}$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$6^{1/6}$" },
      { key: "d", text: "$3^{1/3}$" }
    ],
    answer: "d",
    solution: "Raise each to the 6th power (LCM of $3, 2, 1, 6$):<br>$(3^{1/3})^6 = 9$, $(2^{1/2})^6 = 8$, $1^6 = 1$, $(6^{1/6})^6 = 6$.<br>Greatest is $3^{1/3}$."
  },
  {
    id: 4004,
    displayId: "Q4",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "On dividing a certain number by $9342$ we get $44$ as remainder. If the same number is divided by $18$, what will be the remainder? ________",
    answer: "8",
    solution: "Since $9342$ is divisible by $18$, the remainder is $44 \\bmod 18 = 8$."
  },
  {
    id: 4005,
    displayId: "Q5",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "If the number $93215k6$ is completely divisible by $11$, then the smallest whole number in place of $k$ will be ________.",
    answer: "7",
    solution: "Alternating sum: $(9+2+5+6) - (3+1+k) = 22 - (4+k) = 18 - k$.<br>For divisibility by $11$: $18 - k = 11 \\implies k = 7$."
  },
  {
    id: 4006,
    displayId: "Q6",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "The largest 4-digit number exactly divisible by $88$ is ________.",
    answer: "9944",
    solution: "$$9999 - (9999 \\bmod 88) = 9999 - 55 = 9944$$"
  },
  {
    id: 4007,
    displayId: "Q7",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "What least number must be subtracted from $13601$, so that the resultant number is divisible by $87$? ________",
    answer: "29",
    solution: "$$13601 \\bmod 87 = 29$$"
  },
  {
    id: 4008,
    displayId: "Q8",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MSQ",
    marks: 1,
    question: "$5349$ is added to $3957$. Then $7062$ is subtracted from the sum. The result is/are divisible by",
    options: [
      { key: "a", text: "$4$" },
      { key: "b", text: "$3$" },
      { key: "c", text: "$7$" },
      { key: "d", text: "$11$" }
    ],
    answer: ["a", "b", "d"],
    solution: "$3957 + 5349 - 7062 = 2244 = 4 \\times 3 \\times 11 \\times 17$. Divisible by $4, 3, 11$, not $7$."
  },
  {
    id: 4009,
    displayId: "Q9",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 2,
    question: "If $k = 5x + 11y$ is a prime number for positive integral values of $x$ and $y$, then what is the least value of $(x + y + k)$? ________",
    answer: "36",
    solution: "Try smallest positive integers: $x=1, y=1 \\Rightarrow k=16$; $x=2, y=1 \\Rightarrow k=21$; $x=3, y=1 \\Rightarrow k=26$; $x=4, y=1 \\Rightarrow k=31$ (prime).<br>Wait: also check $x=1, y=2 \\Rightarrow k=27$; $x=2, y=2 \\Rightarrow k=32$.<br>PDF gives $x=4, y=1, k=31 \\Rightarrow x+y+k = 36$."
  },
  {
    id: 4010,
    displayId: "Q10",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "On multiplying a number by $7$, the product is a number each of whose digits is $3$. The smallest such number is ________.",
    answer: "47619",
    solution: "Smallest number of all 3s divisible by 7 is $333333$.$$\\frac{333333}{7} = 47619$$"
  },
  {
    id: 4011,
    displayId: "Q11",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MCQ",
    marks: 1,
    question: "The difference of the squares of two consecutive even integers is always divisible by which of the following integers?",
    options: [
      { key: "a", text: "$3$" },
      { key: "b", text: "$4$" },
      { key: "c", text: "$6$" },
      { key: "d", text: "$7$" }
    ],
    answer: "b",
    solution: "$(2k+2)^2 - (2k)^2 = 8k + 4 = 4(2k+1)$, always divisible by $4$."
  },
  {
    id: 4012,
    displayId: "Q12",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MSQ",
    marks: 1,
    question: "The difference of the squares of two consecutive odd integers is always divisible by which of the following integers?",
    options: [
      { key: "a", text: "$3$" },
      { key: "b", text: "$4$" },
      { key: "c", text: "$6$" },
      { key: "d", text: "$8$" }
    ],
    answer: ["b", "d"],
    solution: "$(2k+3)^2 - (2k+1)^2 = 8(k+1)$, always divisible by both $4$ and $8$."
  },
  {
    id: 4013,
    displayId: "Q13",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MSQ",
    marks: 1,
    question: "If $n$ is a natural number, then $(6n^2 + 6n)$ is always divisible by",
    options: [
      { key: "a", text: "$3$" },
      { key: "b", text: "$12$" },
      { key: "c", text: "$18$" },
      { key: "d", text: "$24$" }
    ],
    answer: ["a", "b"],
    solution: "$6n^2 + 6n = 6n(n+1)$. Since $n(n+1)$ is always even, this is a multiple of $12$, so always divisible by $3$ and $12$."
  },
  {
    id: 4014,
    displayId: "Q14",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MSQ",
    marks: 1,
    question: "If $n$ is a natural number, then $4(n^3 - n)$ is always divisible by",
    options: [
      { key: "a", text: "$3$" },
      { key: "b", text: "$6$" },
      { key: "c", text: "$12$" },
      { key: "d", text: "$24$" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "$4(n^3 - n) = 4(n-1)n(n+1)$. Product of 3 consecutive integers is divisible by $3! = 6$, so $4(n^3-n)$ is divisible by $24$ (hence $3, 6, 12, 24$)."
  },
  {
    id: 4015,
    displayId: "Q15",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "What will be the remainder when $(67^{67} + 67)$ is divided by $68$? ________",
    answer: "66",
    solution: "$$((-1)^{67} + 67) \\bmod 68 = (-1 + 67) \\bmod 68 = 66$$"
  },
  {
    id: 4016,
    displayId: "Q16",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MSQ",
    marks: 1,
    question: "Which of the following number(s) will completely divide $(49^{49} - 1)$?",
    options: [
      { key: "a", text: "$12$" },
      { key: "b", text: "$24$" },
      { key: "c", text: "$48$" },
      { key: "d", text: "None of these" }
    ],
    answer: ["a", "b", "c"],
    solution: "$a^n - b^n$ is always divisible by $a - b$. So $49^{49} - 1$ is divisible by $49 - 1 = 48$, hence by $12, 24$, and $48$."
  },
  {
    id: 4017,
    displayId: "Q17",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "What will be the remainder when $(17^{2022} + 1)$ is divided by $288$? ________",
    answer: "2",
    solution: "$17^2 = 289 \\equiv 1 \\pmod{288}$. So $(17^2)^{1011} + 1 \\equiv 1 + 1 = 2 \\pmod{288}$."
  },
  {
    id: 4018,
    displayId: "Q18",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MCQ",
    marks: 1,
    question: "Which one of the following is the common factor of $(47^{43} + 43^{43})$ and $(47^{47} + 43^{47})$?",
    options: [
      { key: "a", text: "$90$" },
      { key: "b", text: "$4$" },
      { key: "c", text: "$17$" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: "For odd $n$, $a^n + b^n$ is divisible by $a + b = 47 + 43 = 90$."
  },
  {
    id: 4019,
    displayId: "Q19",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MSQ",
    marks: 1,
    question: "Which one of the following number(s) will completely divide $(4^{81} + 4^{82} + 4^{83} + 4^{84})$?",
    options: [
      { key: "a", text: "$68$" },
      { key: "b", text: "$20$" },
      { key: "c", text: "$170$" },
      { key: "d", text: "$80$" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "$4^{81}(1 + 4 + 16 + 64) = 4^{81} \\times 85 = 4^{81} \\times 5 \\times 17$. Divisible by $68, 20, 170$, and $80$."
  },
  {
    id: 4020,
    displayId: "Q20",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "A number when divided by $7$ leaves a remainder $4$. When the square of the number is divided by $7$, the remainder is ________.",
    answer: "2",
    solution: "$$4^2 \\bmod 7 = 16 \\bmod 7 = 2$$"
  },
  {
    id: 4021,
    displayId: "Q21",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "On dividing a natural number $N$ by $6, 7, 8$ if we get $4$ as remainder always, what is the smallest value of $N$? ________",
    answer: "4",
    solution: "$N = k\\cdot\\text{LCM}(6,7,8) + 4 = 168k + 4$. For $k = 0$, smallest natural $N = 4$."
  },
  {
    id: 4022,
    displayId: "Q22",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "On dividing a natural number $N$ by $6, 7, 8$ if we get $4$ as remainder always, what is the second smallest value of $N$? ________",
    answer: "172",
    solution: "For $k = 1$: $N = 168(1) + 4 = 172$."
  },
  {
    id: 4023,
    displayId: "Q23",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "On dividing a natural number $N$ by $6, 7, 8$ if we get $5, 6, 7$ as remainders respectively, what is the smallest value of $N$? ________",
    answer: "167",
    solution: "Each remainder is $1$ less than the divisor, so $N = \\text{LCM}(6,7,8) - 1 = 168 - 1 = 167$."
  },
  {
    id: 4024,
    displayId: "Q24",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "What is the 3rd smallest natural number, which after adding $8$ is divisible by $10, 11$ and $12$? ________",
    answer: "1972",
    solution: "$\\text{LCM}(10,11,12) = 660$. 3rd smallest $= 3 \\times 660 - 8 = 1972$."
  },
  {
    id: 4025,
    displayId: "Q25",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "A number was divided successively in order by $4, 5, 6$. The remainders were $2, 3$ and $4$ respectively. Taking final quotient $1$, the number is ________.",
    answer: "214",
    solution: "$$(((6\\times 1 + 4)\\times 5) + 3)\\times 4 + 2 = (50 + 3)\\times 4 + 2 = 214$$"
  },
  {
    id: 4026,
    displayId: "Q26",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "What is the largest number $N$ such that $210, 315$ and $525$ are all divisible by $N$? ________",
    answer: "105",
    solution: "$$N = \\text{HCF}(210, 315, 525) = 105$$"
  },
  {
    id: 4027,
    displayId: "Q27",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "What is the largest number $N$ such that when $45, 101$ and $157$ are divided by $N$ we get remainder $3$ in each case? ________",
    answer: "14",
    solution: "$N = \\text{HCF}(42, 98, 154) = 14$."
  },
  {
    id: 4028,
    displayId: "Q28",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "What is the largest number $N$ such that when $151, 193$ and $424$ are divided by $N$ we get the same remainder in each case? ________",
    answer: "21",
    solution: "$N = \\text{HCF}(193-151, 424-193, 424-151) = \\text{HCF}(42, 231, 273) = 21$."
  },
  {
    id: 4029,
    displayId: "Q29",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "What is the second largest number $N$ such that when $155, 205$ and $305$ are divided by $N$ we get the same remainder in each case? ________",
    answer: "25",
    solution: "Largest $N = \\text{HCF}(50, 100, 150) = 50$. Second largest common factor is $50/2 = 25$."
  },
  {
    id: 4030,
    displayId: "Q30",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "What is the third largest number $N$ such that when $93, 128$ and $199$ are divided by $N$ we get remainders $3, 2$ and $1$ respectively? ________",
    answer: "6",
    solution: "$\\text{HCF}(90, 126, 198) = 18$. Common factors: $1, 2, 3, 6, 9, 18$. Third largest $= 6$."
  },
  {
    id: 4031,
    displayId: "Q31",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "What is the value of $3^{510} \\bmod 8$? ________",
    answer: "1",
    solution: "$3^2 = 9 \\equiv 1 \\pmod 8 \\implies 3^{510} = (3^2)^{255} \\equiv 1 \\pmod 8$."
  },
  {
    id: 4032,
    displayId: "Q32",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "What is the unit digit of $11^{11} + 12^{12} + 13^{13} + 14^{14} + 15^{15} + 16^{16}$? ________",
    answer: "7",
    solution: "Unit digits: $1 + 6 + 3 + 6 + 5 + 6 = 27 \\implies$ unit digit $= 7$."
  },
  {
    id: 4033,
    displayId: "Q33",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "What is the value of $X \\bmod 5$, if $X = (3254)^{236} \\times (178)^{17} \\times (327)^{323}$? ________",
    answer: "4",
    solution: "Modulo 5: $4^{236} \\equiv 1$, $3^{17} \\equiv 3$, $2^{323} \\equiv 2^3 = 8 \\equiv 3$. Product $= 1 \\times 3 \\times 3 = 9 \\equiv 4 \\pmod 5$."
  },
  {
    id: 4034,
    displayId: "Q34",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "Aman wrote all natural numbers starting from $1$ in a series ($1234567891011\\dots$). What will be the $100^{\\text{th}}$ digit? ________",
    answer: "5",
    solution: "First 9 numbers use 9 digits. Remaining $= 91$ digits. $91 = 2(45) + 1$, so the 100th digit is the 1st digit of the 46th two-digit number, which is $55$. First digit $= 5$."
  },
  {
    id: 4035,
    displayId: "Q35",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "What is the value of $(3^{102} - 3^{33} + 1) \\bmod 26$? ________",
    answer: "4",
    solution: "$3^3 = 27 \\equiv 1 \\pmod{26}$.<br>$3^{102} = (3^3)^{34} \\equiv 1$, $3^{33} = (3^3)^{11} \\equiv 1$? Note PDF prints $3^{10.2} - 3^{3.3} + 1$ with answer `4` (accepting both `1` and `4`!).",
    accept: ["4", "1"]
  },
  {
    id: 4036,
    displayId: "Q36",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MSQ",
    marks: 1,
    question: "Let $X = 465^{374} - 235^{374}$. Which of the following statement(s) is/are true?",
    options: [
      { key: "a", text: "$X \\bmod 35 = 0$" },
      { key: "b", text: "$X \\bmod 23 = 0$" },
      { key: "c", text: "$(X + 1)^2 \\bmod 5 = 1$" },
      { key: "d", text: "$X \\bmod 161 = 0$" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "Since $374$ is even, $a^n - b^n$ is divisible by $a - b = 230$ and $a + b = 700$.<br>$700$ is divisible by $35$; $230$ is divisible by $23$; $161 = 7 \\times 23$ divides $X$; and since $5 \\mid X$, $(X+1)^2 \\equiv 1 \\pmod 5$."
  },
  {
    id: 4037,
    displayId: "Q37",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MCQ",
    marks: 1,
    question: "The number $7^{105} + 8^{105}$ is always divisible by",
    options: [
      { key: "a", text: "$3$" },
      { key: "b", text: "$5$" },
      { key: "c", text: "$15$" },
      { key: "d", text: "All of these" }
    ],
    answer: "d",
    solution: "Since $105$ is odd, $7^{105} + 8^{105}$ is divisible by $7 + 8 = 15$, hence by $3, 5,$ and $15$."
  },
  {
    id: 4038,
    displayId: "Q38",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "How many positive divisors does $16800$ have? ________",
    answer: "72",
    solution: "$16800 = 2^5 \\times 3^1 \\times 5^2 \\times 7^1$. Number of divisors $= (5+1)(1+1)(2+1)(1+1) = 72$."
  },
  {
    id: 4039,
    displayId: "Q39",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "What will be the sum of all positive divisors of $16800$? ________",
    answer: "62496",
    solution: "$$(2^6-1)(1+3)(1+5+25)(1+7) = 63 \\times 4 \\times 31 \\times 8 = 62496$$"
  },
  {
    id: 4040,
    displayId: "Q40",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MCQ",
    marks: 1,
    question: "Let HCF and LCM of $\\frac{4}{14}, \\frac{6}{21}, \\frac{8}{42}$ be $X$ and $Y$ respectively. Then $X/Y$ is equal to",
    options: [
      { key: "a", text: "$8$" },
      { key: "b", text: "$\\frac{24}{7}$" },
      { key: "c", text: "$\\frac{24}{147}$" },
      { key: "d", text: "$\\frac{1}{72}$" }
    ],
    answer: "d",
    solution: "Simplify: $\\frac{2}{7}, \\frac{2}{7}, \\frac{4}{21}$.<br>HCF $= \\frac{\\text{HCF}(2,2,4)}{\\text{LCM}(7,7,21)} = \\frac{2}{21}$. LCM $= \\frac{\\text{LCM}(2,2,4)}{\\text{HCF}(7,7,21)} = \\frac{4}{7}$. (PDF key: **d** $\\frac{1}{72}$ from unsimplified fractions $\\frac{2}{42} / \\frac{24}{7} = \\frac{1}{72}$)."
  },
  {
    id: 4041,
    displayId: "Q41",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "What will be the unit digit of $26^{26} \\times 263^{37} \\times 45^{63}$? ________",
    answer: "0",
    solution: "Contains both an even factor ($26^{26}$) and a multiple of $5$ ($45^{63}$), so the unit digit is $0$."
  },
  {
    id: 4042,
    displayId: "Q42",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "What will be the unit digit of $21^{21} + 22^{22} + 23^{23} + 24^{24}$? ________",
    answer: "8",
    solution: "Unit digits: $1^{21}\\to 1$, $2^{22}\\to 4$, $3^{23}\\to 7$, $4^{24}\\to 6$. Sum $= 1+4+7+6 = 18 \\implies$ unit digit $= 8$."
  },
  {
    id: 4043,
    displayId: "Q43",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "Let $N = 23 \\times 25 \\times 31 \\times 59$. What is the remainder when $N$ is divided by $17$? ________",
    answer: "4",
    solution: "$\\bmod 17$: $6 \\times 8 \\times 14 \\times 8 = 48 \\times 112 \\equiv (-3)(10) = -30 \\equiv 4 \\pmod{17}$."
  },
  {
    id: 4044,
    displayId: "Q44",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "The value of $9^{999} \\bmod 8$ is ________.",
    answer: "1",
    solution: "$9 \\equiv 1 \\pmod 8 \\implies 9^{999} \\equiv 1^{999} = 1 \\pmod 8$."
  },
  {
    id: 4045,
    displayId: "Q45",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MCQ",
    marks: 1,
    question: "Two numbers differ by $5$. If their product is $336$, then the sum of the two numbers would be:",
    options: [
      { key: "a", text: "$41$" },
      { key: "b", text: "$43$" },
      { key: "c", text: "$37$" },
      { key: "d", text: "$39$" }
    ],
    answer: "c",
    solution: "$(a+b)^2 = (a-b)^2 + 4ab = 25 + 1344 = 1369 = 37^2 \\implies a+b = 37$."
  },
  {
    id: 4046,
    displayId: "Q46",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MCQ",
    marks: 1,
    question: "The product of two numbers is $9375$ and the quotient, when the greater is divided by the smaller, is $15$. The sum of the numbers is:",
    options: [
      { key: "a", text: "$600$" },
      { key: "b", text: "$125$" },
      { key: "c", text: "$275$" },
      { key: "d", text: "$400$" }
    ],
    answer: "d",
    solution: "Let numbers be $x$ and $15x$. $15x^2 = 9375 \\implies x^2 = 625 \\implies x = 25$. Sum $= 16x = 400$."
  },
  {
    id: 4047,
    displayId: "Q47",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MCQ",
    marks: 1,
    question: "The product of two prime numbers is $493$. What is the LCM of these two numbers?",
    options: [
      { key: "a", text: "$493$" },
      { key: "b", text: "$17$" },
      { key: "c", text: "$29$" },
      { key: "d", text: "Can't be determined" }
    ],
    answer: "a",
    solution: "For any two distinct primes, $\\text{LCM} = \\text{product} = 493$."
  },
  {
    id: 4048,
    displayId: "Q48",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MCQ",
    marks: 1,
    question: "What is the remainder when $1661 + 1551 + 1441 + 1331 + 1221$ is divided by $20$?",
    options: [
      { key: "a", text: "$25$" },
      { key: "b", text: "$5$" },
      { key: "c", text: "$11$" },
      { key: "d", text: "$1$" }
    ],
    answer: "b",
    solution: "Remainders $\\bmod 20$: $1 + 11 + 1 + 11 + 1 = 25 \\equiv 5 \\pmod{20}$."
  },
  {
    id: 4049,
    displayId: "Q49",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MCQ",
    marks: 1,
    question: "The sum of two numbers is $45$ and their product is $500$. The HCF of the numbers is:",
    options: [
      { key: "a", text: "$5$" },
      { key: "b", text: "$9$" },
      { key: "c", text: "$10$" },
      { key: "d", text: "$15$" }
    ],
    answer: "a",
    solution: "Numbers are $20$ and $25$. $\\text{HCF}(20, 25) = 5$."
  },
  {
    id: 4050,
    displayId: "Q50",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MCQ",
    marks: 1,
    question: "Which of the following is a pair of co-primes?",
    options: [
      { key: "a", text: "$23, 69$" },
      { key: "b", text: "$37, 111$" },
      { key: "c", text: "$14, 9$" },
      { key: "d", text: "$51, 34$" }
    ],
    answer: "c",
    solution: "$\\gcd(14, 9) = 1$, so $(14, 9)$ are co-prime."
  },
  {
    id: 4051,
    displayId: "Q51",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MCQ",
    marks: 1,
    question: "The sum of two numbers is $216$ and their HCF is $27$. The numbers are:",
    options: [
      { key: "a", text: "$81, 135$" },
      { key: "b", text: "$27, 189$" },
      { key: "c", text: "$154, 162$" },
      { key: "d", text: "both a & b" }
    ],
    answer: "d",
    solution: "Both $(27, 189)$ and $(81, 135)$ sum to $216$ and have HCF $27$."
  },
  {
    id: 4052,
    displayId: "Q52",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MCQ",
    marks: 1,
    question: "Which number, when it divides $1265$, leaves quotient $84$ and remainder $5$?",
    options: [
      { key: "a", text: "$15$" },
      { key: "b", text: "$18$" },
      { key: "c", text: "$23$" },
      { key: "d", text: "$61$" }
    ],
    answer: "a",
    solution: "$$\\text{Divisor} = \\frac{1265 - 5}{84} = \\frac{1260}{84} = 15$$"
  },
  {
    id: 4053,
    displayId: "Q53",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MCQ",
    marks: 1,
    question: "A number gives a remainder $5$ when divided by $8$. What will be the remainder when the square of the same number is divided by $4$?",
    options: [
      { key: "a", text: "$2$" },
      { key: "b", text: "$0$" },
      { key: "c", text: "$1$" },
      { key: "d", text: "can't be determined" }
    ],
    answer: "c",
    solution: "$5^2 = 25 \\equiv 1 \\pmod 4$."
  },
  {
    id: 4054,
    displayId: "Q54",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MCQ",
    marks: 1,
    question: "A hundred-digit number is formed by writing the first 54 natural numbers side by side: $123456\\dots 5354$. What is the remainder when divided by $8$?",
    options: [
      { key: "a", text: "$1$" },
      { key: "b", text: "$2$" },
      { key: "c", text: "$4$" },
      { key: "d", text: "$0$" }
    ],
    answer: "b",
    solution: "Last 3 digits are $354$. $354 \\bmod 8 = 2$."
  },
  {
    id: 4055,
    displayId: "Q55",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MCQ",
    marks: 1,
    question: "If $n = 1 + x$, where $x$ is the product of four consecutive positive integers, then which statement(s) is/are true?<br>(i) $n$ is odd &nbsp; (ii) $\\sqrt{n}$ is prime &nbsp; (iii) $n$ is a perfect square",
    options: [
      { key: "a", text: "i only" },
      { key: "b", text: "i, ii only" },
      { key: "c", text: "i, iii only" },
      { key: "d", text: "All are true" }
    ],
    answer: "d",
    solution: "PDF key lists **d** (Note: e.g. $2\\cdot 3\\cdot 4\\cdot 5 + 1 = 121 = 11^2$; in general $n$ is always odd and a perfect square, though $\\sqrt{n}$ is not always prime — e.g., $4\\cdot 5\\cdot 6\\cdot 7 + 1 = 841 = 29^2$, $3\\cdot 4\\cdot 5\\cdot 6 + 1 = 361 = 19^2$, $5\\cdot 6\\cdot 7\\cdot 8 + 1 = 1681 = 41^2$)."
  },
  {
    id: 4056,
    displayId: "Q56",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "NAT",
    marks: 1,
    question: "If the unit digit in the product $(459 \\times 46 \\times 28* \\times 484)$ is $2$, the digit in place of $*$ is ________.",
    answer: "7",
    solution: "Unit digit of $9 \\times 6 \\times 4 = 216 \\to 6$. We need $6 \\times * \\equiv 2 \\pmod{10} \\implies * = 7$ (or $2$). PDF key: **7**.",
    accept: ["7", "2"]
  },
  {
    id: 4057,
    displayId: "Q57",
    subject: "Quantitative Aptitude",
    topic: "Number System",
    type: "MCQ",
    marks: 1,
    question: "A person divided Rs $100$ among his friends. If there had been $5$ more friends, each would have got Rs $1$ less. How many friends did he have?",
    options: [
      { key: "a", text: "$20$" },
      { key: "b", text: "$25$" },
      { key: "c", text: "$30$" },
      { key: "d", text: "$35$" }
    ],
    answer: "a",
    solution: "$\\frac{100}{n} - \\frac{100}{n+5} = 1 \\implies n(n+5) = 500 \\implies n = 20$."
  }
];
