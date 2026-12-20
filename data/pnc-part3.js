window.PNC_PART3 = [
  {
    id: 2081,
    displayId: "Q81",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "Given six different green dyes, five different blue dyes and three different red dyes, the number of combinations of dyes which can be chosen taking at least one green, one red and one blue dye is _______.",
    answer: "13671",
    solution: "Required number of ways $= (2^6 - 1)(2^5 - 1)(2^3 - 1) = 63 \\times 31 \\times 7 = 13671$."
  },
  {
    id: 2082,
    displayId: "Q82",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "A question paper has two parts P and Q, each containing $10$ questions. If a student needs to choose $8$ from part P and $4$ from part Q, in how many ways can he do that?",
    answer: "9450",
    solution: "Total ways $= {}^{10}C_8 \\times {}^{10}C_4 = {}^{10}C_2 \\times {}^{10}C_4 = 45 \\times 210 = 9450$."
  },
  {
    id: 2083,
    displayId: "Q83",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "A question paper consists of three sections having $4, 5$ and $6$ questions. The note says: \"It is not necessary to attempt all the questions and one question from each section is compulsory.\" In how many ways can a candidate select the questions?",
    answer: "29295",
    solution: "Required ways $= (2^6 - 1)(2^5 - 1)(2^4 - 1) = 63 \\times 31 \\times 15 = 29295$."
  },
  {
    id: 2084,
    displayId: "Q84",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "How many selections of $5$ balls can be made from $15$ identical red balls?",
    answer: "1",
    solution: "Since all balls are identical, selecting any $5$ balls is the same. Required ways $= 1$."
  },
  {
    id: 2085,
    displayId: "Q85",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "How many different combinations of $10$ identical things are possible?",
    answer: "11",
    solution: "We can choose $0, 1, 2, \\dots, 10$ items. Required ways $= 10 + 1 = 11$."
  },
  {
    id: 2086,
    displayId: "Q86",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 2,
    question: "In how many ways can one or more letters be selected from the word \"AAAABBBCCDDDDDEFGH\"?",
    answer: "5759",
    solution: "Counts: $4$ A's, $3$ B's, $2$ C's, $5$ D's, and $4$ distinct letters (E, F, G, H). Required ways $= (4+1)(3+1)(2+1)(5+1)2^4 - 1 = 5 \\times 4 \\times 3 \\times 6 \\times 16 - 1 = 5760 - 1 = 5759$."
  },
  {
    id: 2087,
    displayId: "Q87",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "There will be only $X$ selections containing at least one red ball out of a bag containing $5$ red and $7$ black balls, where balls of the same colour are identical. What is the value of $X$?",
    answer: "40",
    solution: "Choose $1$ to $5$ red balls ($5$ ways) and $0$ to $7$ black balls ($7+1=8$ ways). Total $= 5 \\times 8 = 40$."
  },
  {
    id: 2088,
    displayId: "Q88",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "Find the number of combinations that can be formed with $6$ oranges, $5$ mangoes, and $4$ bananas, when it is essential to take at least one fruit. [Assume fruits of the same type are identical]",
    answer: "209",
    solution: "Required ways $= (6+1)(5+1)(4+1) - 1 = 7 \\times 6 \\times 5 - 1 = 210 - 1 = 209$."
  },
  {
    id: 2089,
    displayId: "Q89",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "Find the number of combinations that can be formed with $6$ oranges, $5$ mangoes, and $4$ bananas, when it is essential to take at least one fruit of each kind. [Assume fruits of the same type are identical]",
    answer: "120",
    solution: "Required ways $= 6 \\times 5 \\times 4 = 120$."
  },
  {
    id: 2090,
    displayId: "Q90",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "If $N = 15120$, then how many different divisors of $N$ are possible?",
    answer: "80",
    solution: "$N = 15120 = 2^4 \\times 3^3 \\times 5^1 \\times 7^1$. Total divisors $= (4+1)(3+1)(1+1)(1+1) = 80$."
  },
  {
    id: 2091,
    displayId: "Q91",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 2,
    question: "If $N = 15120$, then what will be the sum of all divisors of $N$?",
    answer: "59520",
    solution: "$N = 15120 = 2^4 \\times 3^3 \\times 5 \\times 7$. Sum of divisors $= \\frac{2^5 - 1}{2 - 1}\\cdot \\frac{3^4 - 1}{3 - 1}\\cdot (1+5)(1+7) = 31 \\times 40 \\times 6 \\times 8 = 59520$."
  },
  {
    id: 2092,
    displayId: "Q92",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "In how many ways can the number $25200$ be resolved as a product of two factors?",
    answer: "45",
    solution: "$N = 25200 = 2^4 \\times 3^2 \\times 5^2 \\times 7^1$. Number of divisors $= 5\\cdot 3\\cdot 3\\cdot 2 = 90$. Since $N$ is not a perfect square, unordered factor pairs $= \\frac{90}{2} = 45$."
  },
  {
    id: 2093,
    displayId: "Q93",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "In how many ways can the number $25200$ be split into two factors which are relatively prime?",
    answer: "8",
    solution: "$N = 25200 = 2^4 \\times 3^2 \\times 5^2 \\times 7$ has $4$ distinct prime factors. Required ways $= 2^{4-1} = 8$."
  },
  {
    id: 2094,
    displayId: "Q94",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "The number of factors (excluding $1$ and the expression itself) of the product $a^7 b^4 c^3 d e f$, where $a, b, c, d, e, f$ are all distinct prime numbers, is _______.",
    answer: "1278",
    solution: "Total factors $= (7+1)(4+1)(3+1)(1+1)(1+1)(1+1) = 8 \\times 5 \\times 4 \\times 8 = 1280$. Excluding $1$ and the expression itself: $1280 - 2 = 1278$. (Note: the PDF answer key gives $1280$, forgetting to subtract $2$.)"
  },
  {
    id: 2095,
    displayId: "Q95",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MCQ",
    marks: 1,
    question: "The number of ways of dividing $2n$ people into $n$ couples is:",
    options: [
      { key: "a", text: "$\\frac{2n!}{n!^n}$" },
      { key: "b", text: "$\\frac{2n!}{2^n}$" },
      { key: "c", text: "$\\frac{2n!}{n!\\,2^n}$" },
      { key: "d", text: "$\\frac{2n!}{2!\\,n!^n}$" }
    ],
    answer: "c",
    solution: "Dividing $2n$ distinct people into $n$ unmarked groups of size $2$ gives $\\frac{(2n)!}{(2!)^n\\,n!} = \\frac{(2n)!}{n!\\,2^n}$."
  },
  {
    id: 2096,
    displayId: "Q96",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can $15$ different chocolates be divided between two boys, one receiving $7$ and the other $8$ chocolates?",
    options: [
      { key: "a", text: "$\\frac{15!}{7! \\times 8!} \\times 2!$" },
      { key: "b", text: "$\\frac{15!}{7! \\times 8!}$" },
      { key: "c", text: "$\\frac{15!}{2! \\times 7! \\times 8!}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: "Form groups of $7$ and $8$ in $\\frac{15!}{7!8!}$ ways, then assign them to the $2$ distinct boys in $2!$ ways: $\\frac{15!}{7! \\times 8!} \\times 2!$."
  },
  {
    id: 2097,
    displayId: "Q97",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can $15$ different chocolates be divided into groups of $3, 5$ and $7$ chocolates, respectively?",
    options: [
      { key: "a", text: "$\\frac{15!}{7! \\times 5! \\times 3!} \\times 3!$" },
      { key: "b", text: "$\\frac{15!}{7! \\times 5! \\times 3!}$" },
      { key: "c", text: "$\\frac{15!}{7! \\times 5! \\times 3! \\times 3!}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "Since all group sizes are distinct and we only form groups (not distribute to distinct people), total ways $= \\frac{15!}{7! \\times 5! \\times 3!}$."
  },
  {
    id: 2098,
    displayId: "Q98",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "In how many ways can $6$ distinct objects be divided into two groups such that each group contains $3$ objects?",
    answer: "10",
    solution: "Since the two groups are equal in size and unmarked: $\\frac{6!}{3!\\,3!\\,2!} = \\frac{20}{2} = 10$."
  },
  {
    id: 2099,
    displayId: "Q99",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can a pack of $52$ cards be formed into $4$ groups of $13$ cards each?",
    options: [
      { key: "a", text: "$\\frac{52!}{(13!)^4 \\times 4!}$" },
      { key: "b", text: "$\\frac{52!}{(13!)^4 \\times 4!} \\times 4!$" },
      { key: "c", text: "$\\frac{52!}{(13!)^4!} \\times 4!$" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: "Dividing $52$ cards into $4$ unmarked equal groups of $13$: $\\frac{52!}{(13!)^4 \\times 4!}$."
  },
  {
    id: 2100,
    displayId: "Q100",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can $12$ different balls be equally divided among four boys (i.e., each boy receives three balls)?",
    options: [
      { key: "a", text: "$\\frac{12!}{(3!)^4 \\times 4!}$" },
      { key: "b", text: "$\\frac{12!}{(3!)^4}$" },
      { key: "c", text: "$\\frac{12!}{(4!)^3}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "Since the $4$ boys are distinct, we do not divide by $4!$. Total ways $= \\frac{12!}{(3!)^4}$."
  },
  {
    id: 2101,
    displayId: "Q101",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can $6$ different balls be arranged into $3$ different boxes? [Assume a box can be empty and order inside each box matters]",
    options: [
      { key: "a", text: "$6!$" },
      { key: "b", text: "${}^8C_2$" },
      { key: "c", text: "${}^8C_2 \\times 6!$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: "The number of ways to arrange $m$ different balls into $n$ different boxes (empty boxes allowed) is ${}^{m+n-1}C_{n-1} \\times m!$. Here $m=6, n=3$: ${}^8C_2 \\times 6!$."
  },
  {
    id: 2102,
    displayId: "Q102",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "In how many ways can $6$ different balls be arranged into $3$ different boxes so that no box remains empty? [Assume order inside each box matters]",
    answer: "7200",
    solution: "The number of ways to arrange $m$ different balls into $n$ different boxes (no empty box) is ${}^{m-1}C_{n-1} \\times m!$. Here ${}^{5}C_2 \\times 6! = 10 \\times 720 = 7200$."
  },
  {
    id: 2103,
    displayId: "Q103",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 2,
    question: "In how many ways can $6$ different balls be distributed into $4$ different boxes so that no box remains empty?",
    answer: "1560",
    solution: "By inclusion-exclusion (surjections from $6$ elements to $4$ elements):$$4^6 - {}^4C_1\\,3^6 + {}^4C_2\\,2^6 - {}^4C_3\\,1^6 = 4096 - 2916 + 384 - 4 = 1560$$"
  },
  {
    id: 2104,
    displayId: "Q104",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "In how many ways can $6$ different balls be distributed into $4$ different boxes? (Assume a box may be empty)",
    answer: "4096",
    solution: "Each of the $6$ distinct balls has $4$ choices of box. Total ways $= 4^6 = 4096$."
  },
  {
    id: 2105,
    displayId: "Q105",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "In how many ways can $6$ identical balls be distributed into $3$ different boxes? (Assume a box may be empty)",
    answer: "28",
    solution: "By stars and bars: ${}^{m+n-1}C_{n-1} = {}^{6+3-1}C_{3-1} = {}^8C_2 = 28$."
  },
  {
    id: 2106,
    displayId: "Q106",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "In how many ways can $6$ identical balls be distributed into $3$ different boxes so that no box remains empty?",
    answer: "10",
    solution: "By stars and bars for positive parts: ${}^{m-1}C_{n-1} = {}^{6-1}C_{3-1} = {}^5C_2 = 10$."
  },
  {
    id: 2107,
    displayId: "Q107",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "The number of positive integral solutions of $xyz = 385$ is _______.",
    answer: "27",
    solution: "$385 = 5 \\times 7 \\times 11$. Each of the $3$ distinct prime factors can independently be assigned to $x, y$, or $z$ ($3$ choices each). Total solutions $= 3^3 = 27$."
  },
  {
    id: 2108,
    displayId: "Q108",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 2,
    question: "The number of integral solutions of $x_1 + x_2 + x_3 = 0$ with $x_i \\ge -7$ is _______.",
    answer: "253",
    solution: "Substitute $y_i = x_i + 7 \\ge 0$. Then $y_1 + y_2 + y_3 = 21$. Number of non-negative solutions $= {}^{21+3-1}C_{3-1} = {}^{23}C_2 = \\frac{23 \\times 22}{2} = 253$."
  },
  {
    id: 2109,
    displayId: "Q109",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MCQ",
    marks: 1,
    question: "Five girls picked up $40$ mangoes. In how many ways can they divide them if all mangoes are identical?",
    options: [
      { key: "a", text: "${}^{39}C_4$" },
      { key: "b", text: "${}^{44}C_4$" },
      { key: "c", text: "$\\frac{40!}{(8!)^5} \\times \\frac{1}{5!}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "Non-negative integer solutions to $G_1 + G_2 + G_3 + G_4 + G_5 = 40$: ${}^{40+5-1}C_{5-1} = {}^{44}C_4$."
  },
  {
    id: 2110,
    displayId: "Q110",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "How many integral solutions are there to $x + y + z = 100$ where $x > 0, y > 0, z > 0$?",
    answer: "4851",
    solution: "Positive integer solutions $= {}^{100-1}C_{3-1} = {}^{99}C_2 = \\frac{99 \\times 98}{2} = 4851$."
  },
  {
    id: 2111,
    displayId: "Q111",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "In how many ways can three persons, each throwing a single die once, make a sum of $15$?",
    answer: "10",
    solution: "We want $x_1 + x_2 + x_3 = 15$ with $1 \\le x_i \\le 6$. Set $y_i = 6 - x_i \\ge 0$. Then $y_1 + y_2 + y_3 = 18 - 15 = 3$. Solutions $= {}^{3+3-1}C_{3-1} = {}^5C_2 = 10$."
  },
  {
    id: 2112,
    displayId: "Q112",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MCQ",
    marks: 2,
    question: "A bag contains $23$ balls of which $7$ are identical (and the remaining $16$ are distinct). What is the number of ways of selecting $12$ balls from the bag?",
    options: [
      { key: "a", text: "${}^{18}C_8$" },
      { key: "b", text: "${}^{18}C_6$" },
      { key: "c", text: "${}^{18}C_8 + {}^{18}C_6$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: "Depending on how many identical balls ($0$ to $7$) are chosen, we pick $r$ distinct balls ($5 \\le r \\le 12$):$$\\sum_{r=5}^{12} {}^{16}C_r = ({}^{16}C_5+{}^{16}C_6) + ({}^{16}C_7+{}^{16}C_8) + ({}^{16}C_9+{}^{16}C_{10}) + ({}^{16}C_{11}+{}^{16}C_{12})$$Using Pascal's identity and symmetry: ${}^{17}C_6+{}^{17}C_8+{}^{17}C_{10}+{}^{17}C_{12} = ({}^{17}C_{11}+{}^{17}C_{12}) + ({}^{17}C_9+{}^{17}C_{10}) = {}^{18}C_{12} + {}^{18}C_{10} = {}^{18}C_6 + {}^{18}C_8$."
  },
  {
    id: 2113,
    displayId: "Q113",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "Ten straight lines are drawn in a plane such that no two lines are parallel and no three lines are concurrent. Then the number of parts into which these lines divide the plane is equal to _______.",
    answer: "56",
    solution: "Formula for $n$ lines in general position: $1 + \\frac{n(n+1)}{2}$. For $n=10$: $1 + \\sum_{k=1}^{10} k = 1 + 55 = 56$."
  },
  {
    id: 2114,
    displayId: "Q114",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 2,
    question: "What is the number of rectangles excluding squares from a grid of size $9 \\times 6$?",
    answer: "791",
    solution: "Total rectangles $= {}^{10}C_2 \\times {}^7C_2 = \\frac{9\\times 6\\times (6+1)(9+1)}{4} = 945$. Total squares $= 6\\cdot 9 + 5\\cdot 8 + 4\\cdot 7 + 3\\cdot 6 + 2\\cdot 5 + 1\\cdot 4 = 154$. Non-square rectangles $= 945 - 154 = 791$."
  },
  {
    id: 2115,
    displayId: "Q115",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MCQ",
    marks: 1,
    question: "There are $22$ points in a plane of which $5$ points are collinear. The number of straight lines obtained by joining these points in pairs is:",
    options: [
      { key: "a", text: "${}^{22}C_2 - {}^5C_2$" },
      { key: "b", text: "${}^{17}C_2 \\times {}^5C_0$" },
      { key: "c", text: "${}^{22}C_2 - {}^5C_2 + 1$" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: "The $5$ collinear points determine only $1$ line instead of ${}^5C_2$. Total lines $= {}^{22}C_2 - {}^5C_2 + 1$."
  },
  {
    id: 2116,
    displayId: "Q116",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MCQ",
    marks: 1,
    question: "Six points are marked on a straight line and five points are marked on another line which is parallel to the first line. How many straight lines, including the first two, can be formed with these points?",
    options: [
      { key: "a", text: "$30$" },
      { key: "b", text: "$32$" },
      { key: "c", text: "$34$" },
      { key: "d", text: "$36$" }
    ],
    answer: "b",
    solution: "Total lines $= {}^{11}C_2 - {}^6C_2 - {}^5C_2 + 1 + 1 = 55 - 15 - 10 + 2 = 32$."
  },
  {
    id: 2117,
    displayId: "Q117",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "There are $12$ points in a plane of which $5$ points are collinear. The maximum number of triangles formed by joining these points is _______.",
    answer: "210",
    solution: "Total triangles $= {}^{12}C_3 - {}^5C_3 = 220 - 10 = 210$."
  },
  {
    id: 2118,
    displayId: "Q118",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "A polygon has $44$ diagonals. What is the number of its sides?",
    answer: "11",
    solution: "$$\\frac{n(n-3)}{2} = 44 \\implies n^2 - 3n - 88 = 0 \\implies (n - 11)(n + 8) = 0$$Since $n > 0$, $n = 11$."
  },
  {
    id: 2119,
    displayId: "Q119",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "How many parallelograms will be formed if $7$ parallel horizontal lines intersect $6$ parallel vertical lines?",
    answer: "315",
    solution: "Choose $2$ horizontal lines and $2$ vertical lines: ${}^7C_2 \\times {}^6C_2 = 21 \\times 15 = 315$."
  },
  {
    id: 2120,
    displayId: "Q120",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MCQ",
    marks: 1,
    question: "Mohan, a thief, went to a liquor shop where he decided to take away $15$ bottles. In the shop there are bottles of Wine, Whisky, Rum, Vodka and Gin (unlimited supply of each). In how many ways can he select the bottles?",
    options: [
      { key: "a", text: "${}^{19}C_4$" },
      { key: "b", text: "${}^{20}C_4$" },
      { key: "c", text: "${}^{15}C_5$" },
      { key: "d", text: "$2200$" }
    ],
    answer: "a",
    solution: "Using combinations with repetition (${}^{n+r-1}C_{r-1}$ with $n=15, r=5$): ${}^{15+5-1}C_{5-1} = {}^{19}C_4$."
  }
];
