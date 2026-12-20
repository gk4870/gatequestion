window.PNC_PART2 = [
  {
    id: 2041,
    displayId: "Q41",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "In how many different ways can the letters of the word 'MATHEMATICIAN' be arranged so that both M's always come at the starting and ending of the word?",
    options: [
      { key: "a", text: "$\\frac{13!}{3!2!2!}$" },
      { key: "b", text: "$\\frac{11!}{3!2!2!}$" },
      { key: "c", text: "$\\frac{11!}{3!2!}$" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: "Fixing both M's at the start and end leaves $11$ letters: A, A, A, I, I, T, T, C, N, H, E ($3$ A's, $2$ I's, $2$ T's). Total ways $= \\frac{11!}{3!2!2!}$."
  },
  {
    id: 2042,
    displayId: "Q42",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "In how many different ways can the letters of the word 'MATHEMATICIAN' be arranged so that both M's always come at the starting and ending of the word and all vowels come together?",
    options: [
      { key: "a", text: "$\\frac{6!6!}{3!2!2!}$" },
      { key: "b", text: "$\\frac{11!}{3!2!2!}$" },
      { key: "c", text: "$\\frac{5!6!}{3!2!2!}$" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: "Fixing both M's at the ends, bundle the $6$ vowels (A, A, A, I, I, E) as one unit $V$, which can be arranged internally in $\\frac{6!}{3!2!}$ ways. Remaining units are C, N, H, T, T, $V$ ($6$ units, $2$ T's), arranged in $\\frac{6!}{2!}$ ways. Total $= \\frac{6!\\cdot 6!}{3!2!2!}$."
  },
  {
    id: 2043,
    displayId: "Q43",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "How many $4$-letter words, with or without meaning, can be formed out of the letters of the word 'LOGARITHMS' if repetition of letters is not allowed?",
    answer: "5040",
    solution: "'LOGARITHMS' has $10$ distinct letters. Number of $4$-letter words $= {}^{10}P_4 = 10 \\times 9 \\times 8 \\times 7 = 5040$."
  },
  {
    id: 2044,
    displayId: "Q44",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "In how many different ways can the letters of the word 'ORANGES' be arranged so that all the vowels never come together?",
    answer: "4320",
    solution: "'ORANGES' has $7$ distinct letters with $3$ vowels (O, A, E). Total permutations $= 7! = 5040$. Permutations with all $3$ vowels together $= 5! \\times 3! = 720$. Required ways $= 5040 - 720 = 4320$."
  },
  {
    id: 2045,
    displayId: "Q45",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MSQ",
    marks: 2,
    question: "All the letters of the word 'RANKERS' are arranged in different possible ways. The number of such arrangements in which no two vowels are adjacent to each other is:",
    options: [
      { key: "a", text: "$2520$" },
      { key: "b", text: "$\\frac{1}{2}(7! - 2!\\cdot 6!)$" },
      { key: "c", text: "$1800$" },
      { key: "d", text: "$900$" }
    ],
    answer: ["b", "c"],
    solution: "'RANKERS' has $7$ letters ($2$ R's) and $2$ vowels (A, E). Total arrangements $= \\frac{7!}{2!} = 2520$. Arrangements with A and E together $= \\frac{6!\\cdot 2!}{2!} = 720$. Required $= \\frac{1}{2}(7! - 2!\\cdot 6!) = 2520 - 720 = 1800$."
  },
  {
    id: 2046,
    displayId: "Q46",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "If all of the letters in the word 'RATIONALS' are used, the number of arrangements with both 'A' coming always together is _______.",
    options: [
      { key: "a", text: "$8!$" },
      { key: "b", text: "$7!$" },
      { key: "c", text: "$8!/2$" },
      { key: "d", text: "$7!/2$" }
    ],
    answer: "a",
    solution: "Treat 'AA' as a single unit. Together with the remaining $7$ distinct letters, there are $8$ distinct units, which can be arranged in $8!$ ways (and the two identical A's contribute $1$ internal ordering)."
  },
  {
    id: 2047,
    displayId: "Q47",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can $4$ girls and $5$ boys be arranged in a row so that all the four girls are together?",
    options: [
      { key: "a", text: "$568$" },
      { key: "b", text: "$16850$" },
      { key: "c", text: "$17280$" },
      { key: "d", text: "$19874$" }
    ],
    answer: "c",
    solution: "Treat the $4$ girls as $1$ block ($4!$ internal ways). Arrange the $5$ boys and $1$ block ($6!$ ways). Total $= 6! \\times 4! = 720 \\times 24 = 17280$."
  },
  {
    id: 2048,
    displayId: "Q48",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "Six boys and six girls form a line. What is the number of ways of making the seating arrangement such that boys and girls sit alternately?",
    options: [
      { key: "a", text: "$7! \\times 6!$" },
      { key: "b", text: "$12! - 7! \\times 6!$" },
      { key: "c", text: "$6! \\times 6!$" },
      { key: "d", text: "$2! \\times 6! \\times 6!$" }
    ],
    answer: "d",
    solution: "The line can start with either a boy or a girl ($2!$ ways). Boys occupy $6$ seats ($6!$ ways) and girls occupy $6$ seats ($6!$ ways). Total $= 2! \\times 6! \\times 6!$."
  },
  {
    id: 2049,
    displayId: "Q49",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "Six boys and six girls form a line. What is the number of ways of making the seating arrangement such that no two boys sit together?",
    options: [
      { key: "a", text: "$7! \\times 6!$" },
      { key: "b", text: "$12! - 7! \\times 6!$" },
      { key: "c", text: "$6! \\times 6!$" },
      { key: "d", text: "$2! \\times 6! \\times 6!$" }
    ],
    answer: "a",
    solution: "Seat the $6$ girls first in $6!$ ways. This creates $7$ gaps around them. Place the $6$ boys in these $7$ gaps in ${}^7P_6 = 7!$ ways. Total $= 7! \\times 6!$."
  },
  {
    id: 2050,
    displayId: "Q50",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "Six boys and six girls form a line. What is the number of ways of making the seating arrangement such that all the boys sit together?",
    options: [
      { key: "a", text: "$7! \\times 6!$" },
      { key: "b", text: "$12! - 7! \\times 6!$" },
      { key: "c", text: "$6! \\times 6!$" },
      { key: "d", text: "$2! \\times 6! \\times 6!$" }
    ],
    answer: "a",
    solution: "Bundle the $6$ boys as one unit ($6!$ internal arrangements). Arrange the $6$ girls and this bundle in $7!$ ways. Total $= 7! \\times 6!$."
  },
  {
    id: 2051,
    displayId: "Q51",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "Six boys and six girls form a line. What is the number of ways of making the seating arrangement such that all the boys never sit together?",
    options: [
      { key: "a", text: "$7! \\times 6!$" },
      { key: "b", text: "$12! - 7! \\times 6!$" },
      { key: "c", text: "$6! \\times 6!$" },
      { key: "d", text: "$2! \\times 6! \\times 6!$" }
    ],
    answer: "b",
    solution: "Total seating arrangements $= 12!$. Arrangements with all $6$ boys together $= 7! \\times 6!$. Required $= 12! - 7! \\times 6!$."
  },
  {
    id: 2052,
    displayId: "Q52",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 2,
    question: "Manoj is writing the $720$ arrangements of the letters in ORANGE in alphabetical order: AEGNOR, AEGNRO, AEGONR, $\\dots$. What is the $650^{\\text{th}}$ word in his arrangement?",
    options: [
      { key: "a", text: "REAGNO" },
      { key: "b", text: "REAGON" },
      { key: "c", text: "REANGO" },
      { key: "d", text: "None" }
    ],
    answer: "d",
    solution: "Sorted letters: A, E, G, N, O, R. Words starting with A, E, G, N, O: $5 \\times 5! = 600$. Starting with RA: $4! = 24$ (total $624$). Starting with RE: $4! = 24$ (total $648$). Then the $649^{\\text{th}}$ word is RGAENO and the $650^{\\text{th}}$ word is RGAEON, which is not in (a)–(c), so (d) None."
  },
  {
    id: 2053,
    displayId: "Q53",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 2,
    question: "Suppose you are given the word \"RESULT\" in which none of the letters are repeated. What is the rank of the word \"RESULT\" if its permutations are arranged in dictionary order?",
    answer: "251",
    solution: "Sorted letters: E, L, R, S, T, U. Words before RESULT: starting with E: $5!=120$; starting with L: $5!=120$; starting with REL: $3!=6$; starting with RESL: $2!=2$; starting with REST: $2!=2$. Rank $= 120 + 120 + 6 + 2 + 2 + 1 = 251$."
  },
  {
    id: 2054,
    displayId: "Q54",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "There are $6$ boys who enter a boat with $8$ seats, $4$ on each side. In how many ways can they sit anywhere on the boat?",
    options: [
      { key: "a", text: "$20160$" },
      { key: "b", text: "$30160$" },
      { key: "c", text: "$40160$" },
      { key: "d", text: "$50160$" }
    ],
    answer: "a",
    solution: "Total ways $= {}^8P_6 = 8 \\times 7 \\times 6 \\times 5 \\times 4 \\times 3 = 20160$."
  },
  {
    id: 2055,
    displayId: "Q55",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "Ten different letters of the alphabet are given. Words with four letters are formed from these given letters. Then the number of words which have at least one letter repeated is _______.",
    answer: "4960",
    solution: "Total $4$-letter words $= 10^4 = 10000$. Words with all distinct letters $= 10 \\times 9 \\times 8 \\times 7 = 5040$. Required $= 10000 - 5040 = 4960$."
  },
  {
    id: 2056,
    displayId: "Q56",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "The number of $6$-digit telephone numbers having at least one of their digits repeated is _______.",
    options: [
      { key: "a", text: "$900000$" },
      { key: "b", text: "$100000$" },
      { key: "c", text: "$10^6$" },
      { key: "d", text: "None" }
    ],
    answer: "d",
    solution: "Required $= 10^6 - 10 \\times 9 \\times 8 \\times 7 \\times 6 \\times 5 = 1000000 - 151200 = 848800$."
  },
  {
    id: 2057,
    displayId: "Q57",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "There are $4$ letters and $4$ addressed envelopes. If each letter is randomly placed in an envelope, then in how many ways can wrong choices be made?",
    answer: "23",
    solution: "Total ways to place the letters $= 4! = 24$. Only $1$ way places every letter in its correct envelope. Wrong ways $= 24 - 1 = 23$."
  },
  {
    id: 2058,
    displayId: "Q58",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "In the previous question ($4$ letters and $4$ addressed envelopes), the number of ways in which only one letter goes in the wrong envelope is:",
    options: [
      { key: "a", text: "$43$" },
      { key: "b", text: "${}^4C_1 + {}^4C_2 + {}^4C_3 + {}^4C_4$" },
      { key: "c", text: "${}^4C_1 + {}^4C_2 + {}^4C_3$" },
      { key: "d", text: "$0$" }
    ],
    answer: "d",
    solution: "It is impossible for only one letter to be in the wrong envelope; placing it wrongly forces at least one other letter into a wrong envelope too. So the answer is $0$."
  },
  {
    id: 2059,
    displayId: "Q59",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "A person writes letters to five friends and addresses the corresponding envelopes. In how many ways can the letters be placed in the envelopes so that at least two of them are in the wrong envelopes?",
    answer: "119",
    solution: "Total ways $= 5! = 120$. Since having exactly $1$ misplaced letter is impossible, every arrangement except the single completely correct one has at least $2$ wrong. Required $= 120 - 1 = 119$."
  },
  {
    id: 2060,
    displayId: "Q60",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "A person writes letters to five friends and addresses the corresponding envelopes. In how many ways can the letters be placed in the envelopes so that all the letters are in the wrong envelopes?",
    answer: "44",
    solution: "Using the derangement formula for $n = 5$:$$D_5 = 5!\\left(\\frac{1}{2!} - \\frac{1}{3!} + \\frac{1}{4!} - \\frac{1}{5!}\\right) = 60 - 20 + 5 - 1 = 44$$"
  },
  {
    id: 2061,
    displayId: "Q61",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "NAT",
    marks: 1,
    question: "In how many ways can $5$ boys and $5$ girls be seated at a round table so that no two girls may be together?",
    answer: "2880",
    solution: "Seat the $5$ boys around the table in $(5-1)! = 4!$ ways. There are $5$ gaps between them where the $5$ girls can sit in $5!$ ways. Total $= 4! \\times 5! = 24 \\times 120 = 2880$."
  },
  {
    id: 2062,
    displayId: "Q62",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "$20$ persons were invited to a party. In how many ways can they be seated at a round table such that two particular persons sit on either side of the host?",
    options: [
      { key: "a", text: "$18! \\times 2!$" },
      { key: "b", text: "$18!$" },
      { key: "c", text: "$19!$" },
      { key: "d", text: "$17! \\times 3!$" }
    ],
    answer: "a",
    solution: "Treat the host and the $2$ particular persons as $1$ unit. Remaining units $= 20 - 2 + 1 = 19$ (Wait: if there are $20$ total including host, circular arrangements $= (19-1)! = 18!$). The $2$ particular persons can swap sides in $2!$ ways. Total $= 18! \\times 2!$."
  },
  {
    id: 2063,
    displayId: "Q63",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can $11$ different beads be arranged to form a necklace?",
    options: [
      { key: "a", text: "$11!$" },
      { key: "b", text: "$10!$" },
      { key: "c", text: "$\\frac{10!}{2}$" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: "For a necklace (clockwise and anticlockwise arrangements are identical), $n$ distinct beads can be arranged in $\\frac{(n-1)!}{2}$ ways. For $n = 11$: $\\frac{10!}{2}$."
  },
  {
    id: 2064,
    displayId: "Q64",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can $15$ persons be seated round a table if there are $7$ seats?",
    options: [
      { key: "a", text: "$\\frac{1}{7} 14!\\,7!$" },
      { key: "b", text: "$\\frac{15!}{7 \\times 8!}$" },
      { key: "c", text: "$\\frac{14!}{7 \\times 8!}$" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: "Select $7$ persons out of $15$ in ${}^{15}C_7$ ways, then seat them around the circular table in $6!$ ways:$$\\frac{15!}{8!\\,7!} \\times 6! = \\frac{15!}{7 \\times 8!}$$"
  },
  {
    id: 2065,
    displayId: "Q65",
    subject: "Permutation & Combination",
    topic: "Permutation",
    type: "MCQ",
    marks: 1,
    question: "How many necklaces of $12$ beads each can be made from $15$ beads of various colours?",
    options: [
      { key: "a", text: "$\\frac{1}{2 \\times 12!}14!$" },
      { key: "b", text: "$\\frac{15!}{3!}$" },
      { key: "c", text: "$\\frac{15!}{12}$" },
      { key: "d", text: "None" }
    ],
    answer: "d",
    solution: "Select $12$ beads in ${}^{15}C_{12}$ ways and arrange them into a necklace in $\\frac{11!}{2}$ ways:$$\\frac{15!}{12!\\,3!} \\times \\frac{11!}{2} = \\frac{15!}{2 \\times 12 \\times 3!} = \\frac{15!}{144}$$"
  },
  {
    id: 2066,
    displayId: "Q66",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MSQ",
    marks: 2,
    question: "Which of the following statement(s) is/are true?",
    options: [
      { key: "a", text: "${}^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$" },
      { key: "b", text: "${}^nC_x = {}^nC_y \\implies x = y \\text{ or } x + y = n$" },
      { key: "c", text: "$n\\cdot {}^{n-1}C_{r-1} = (n - r + 1)\\,{}^{n}C_{r-1}$" },
      { key: "d", text: "${}^nC_r = \\frac{n}{r}\\cdot {}^{n-1}C_{r-1}$" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "(a) Pascal's identity (True). (b) Symmetry property of binomial coefficients (True). (c) Both sides equal $\\frac{n!}{(r-1)!(n-r)!}$ (True). (d) $\\frac{n!}{r!(n-r)!} = \\frac{n}{r}\\cdot \\frac{(n-1)!}{(r-1)!(n-r)!} = \\frac{n}{r}{}^{n-1}C_{r-1}$ (True)."
  },
  {
    id: 2067,
    displayId: "Q67",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MSQ",
    marks: 2,
    question: "Which of the following statement(s) is/are true?",
    options: [
      { key: "a", text: "${}^nC_0 + {}^nC_1 + {}^nC_2 + \\dots + {}^nC_n = 2^n$" },
      { key: "b", text: "${}^nC_0 + {}^nC_2 + {}^nC_4 + \\dots = 2^{n-1}$" },
      { key: "c", text: "${}^nC_1 + {}^nC_3 + {}^nC_5 + \\dots = 2^{n-1}$" },
      { key: "d", text: "If $n$ is even, then the largest value of ${}^nC_r$ is ${}^nC_{n/2}$." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "(a) Put $x=1$ in $(1+x)^n$. (b), (c) Put $x=-1$ in $(1+x)^n$ to see even and odd sums are equal, so each is $2^n/2 = 2^{n-1}$. (d) For even $n$, the central binomial coefficient ${}^nC_{n/2}$ is uniquely maximum."
  },
  {
    id: 2068,
    displayId: "Q68",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 2,
    question: "If $\\binom{n}{r-1} = 36$, $\\binom{n}{r} = 84$, and $\\binom{n}{r+1} = 126$, then what is the value of $r$?",
    answer: "3",
    solution: "Using ratios: $\\frac{\\binom{n}{r}}{\\binom{n}{r-1}} = \\frac{n-r+1}{r} = \\frac{84}{36} = \\frac{7}{3}$ and $\\frac{\\binom{n}{r+1}}{\\binom{n}{r}} = \\frac{n-r}{r+1} = \\frac{126}{84} = \\frac{3}{2}$. Solving gives $n = 9$ and $r = 3$. (Note: PDF has a typo printing $\\binom{n}{4}=84$ instead of $\\binom{n}{r}=84$.)"
  },
  {
    id: 2069,
    displayId: "Q69",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "Salman has $5$ shirts, $6$ shoes and $4$ pants from which he has to choose an outfit. In how many ways can he select one shirt, one pair of shoes and one pant?",
    answer: "120",
    solution: "By the fundamental principle of counting, total outfits $= 5 \\times 6 \\times 4 = 120$. (Note: PDF has a wording typo saying \"one top, one skirt and one cap\".)"
  },
  {
    id: 2070,
    displayId: "Q70",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MCQ",
    marks: 1,
    question: "A committee including $3$ boys and $4$ girls is to be formed from a group of $10$ boys and $12$ girls. How many different committees can be formed from the group?",
    options: [
      { key: "a", text: "${}^{22}C_7$" },
      { key: "b", text: "${}^{10}P_3 \\times {}^{12}P_4$" },
      { key: "c", text: "${}^{10}C_3 \\times {}^{12}C_4$" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: "Select $3$ boys from $10$ in ${}^{10}C_3$ ways and $4$ girls from $12$ in ${}^{12}C_4$ ways. Total $= {}^{10}C_3 \\times {}^{12}C_4$."
  },
  {
    id: 2071,
    displayId: "Q71",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MCQ",
    marks: 1,
    question: "There are $10$ professors and $20$ lecturers out of whom a committee of $2$ professors and $3$ lecturers is to be formed. In how many ways can the committee be formed?",
    options: [
      { key: "a", text: "${}^{10}C_2 \\times {}^{20}C_3$" },
      { key: "b", text: "${}^{10}C_2 \\times {}^{19}C_2$" },
      { key: "c", text: "${}^9C_1 \\times {}^{20}C_3$" },
      { key: "d", text: "${}^{10}C_2 \\times {}^{19}C_3$" }
    ],
    answer: "a",
    solution: "Choose $2$ professors from $10$ (${}^{10}C_2$) and $3$ lecturers from $20$ (${}^{20}C_3$). Total $= {}^{10}C_2 \\times {}^{20}C_3$."
  },
  {
    id: 2072,
    displayId: "Q72",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MCQ",
    marks: 1,
    question: "There are $10$ professors and $20$ lecturers out of whom a committee of $2$ professors and $3$ lecturers is to be formed. In how many ways can it be formed if a particular professor is always included?",
    options: [
      { key: "a", text: "${}^{10}C_2 \\times {}^{20}C_3$" },
      { key: "b", text: "${}^{10}C_2 \\times {}^{19}C_2$" },
      { key: "c", text: "${}^9C_1 \\times {}^{20}C_3$" },
      { key: "d", text: "${}^{10}C_2 \\times {}^{19}C_3$" }
    ],
    answer: "c",
    solution: "With $1$ particular professor already included, choose $1$ more from the remaining $9$ (${}^9C_1$) and $3$ lecturers from $20$ (${}^{20}C_3$). Total $= {}^9C_1 \\times {}^{20}C_3$."
  },
  {
    id: 2073,
    displayId: "Q73",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MCQ",
    marks: 1,
    question: "There are $10$ professors and $20$ lecturers out of whom a committee of $2$ professors and $3$ lecturers is to be formed. In how many ways can it be formed if a particular lecturer is always included?",
    options: [
      { key: "a", text: "${}^{10}C_2 \\times {}^{20}C_3$" },
      { key: "b", text: "${}^{10}C_2 \\times {}^{19}C_2$" },
      { key: "c", text: "${}^9C_1 \\times {}^{20}C_3$" },
      { key: "d", text: "${}^{10}C_2 \\times {}^{19}C_3$" }
    ],
    answer: "b",
    solution: "Choose $2$ professors from $10$ (${}^{10}C_2$). With $1$ particular lecturer already included, choose $2$ more from $19$ (${}^{19}C_2$). Total $= {}^{10}C_2 \\times {}^{19}C_2$."
  },
  {
    id: 2074,
    displayId: "Q74",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MCQ",
    marks: 1,
    question: "There are $10$ professors and $20$ lecturers out of whom a committee of $2$ professors and $3$ lecturers is to be formed. In how many ways can it be formed if a particular lecturer is always excluded?",
    options: [
      { key: "a", text: "${}^{10}C_2 \\times {}^{20}C_3$" },
      { key: "b", text: "${}^{10}C_2 \\times {}^{19}C_2$" },
      { key: "c", text: "${}^9C_1 \\times {}^{20}C_3$" },
      { key: "d", text: "${}^{10}C_2 \\times {}^{19}C_3$" }
    ],
    answer: "d",
    solution: "Choose $2$ professors from $10$ (${}^{10}C_2$) and $3$ lecturers from the remaining $19$ (${}^{19}C_3$). Total $= {}^{10}C_2 \\times {}^{19}C_3$."
  },
  {
    id: 2075,
    displayId: "Q75",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "From $4$ officers and $8$ jawans, in how many ways can $6$ be chosen to include exactly one officer?",
    answer: "224",
    solution: "Required ways $= {}^4C_1 \\times {}^8C_5 = 4 \\times 56 = 224$."
  },
  {
    id: 2076,
    displayId: "Q76",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "From $4$ officers and $8$ jawans, in how many ways can $6$ be chosen to include at least one officer?",
    answer: "896",
    solution: "Total ways minus ways with no officer: ${}^{12}C_6 - {}^8C_6 = 924 - 28 = 896$."
  },
  {
    id: 2077,
    displayId: "Q77",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can a group of $3$ boys and $2$ girls be formed out of a total of $4$ boys and $4$ girls?",
    options: [
      { key: "a", text: "$15$" },
      { key: "b", text: "$16$" },
      { key: "c", text: "$20$" },
      { key: "d", text: "$24$" }
    ],
    answer: "d",
    solution: "Required ways $= {}^4C_3 \\times {}^4C_2 = 4 \\times 6 = 24$."
  },
  {
    id: 2078,
    displayId: "Q78",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MCQ",
    marks: 1,
    question: "Out of $8$ consonants and $4$ vowels, how many words of $4$ consonants and $2$ vowels can be formed?",
    options: [
      { key: "a", text: "$420$" },
      { key: "b", text: "$1050$" },
      { key: "c", text: "$25200$" },
      { key: "d", text: "$302400$" }
    ],
    answer: "d",
    solution: "Choose $4$ consonants (${}^8C_4 = 70$) and $2$ vowels (${}^4C_2 = 6$), then arrange the $6$ letters ($6! = 720$). Total $= 70 \\times 6 \\times 720 = 302400$."
  },
  {
    id: 2079,
    displayId: "Q79",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "MCQ",
    marks: 1,
    question: "A bag contains $2$ white balls, $3$ black balls and $4$ red balls. In how many ways can $3$ balls be drawn from the bag if at least one black ball is to be included in the draw?",
    options: [
      { key: "a", text: "$1$" },
      { key: "b", text: "$18$" },
      { key: "c", text: "$45$" },
      { key: "d", text: "$64$" }
    ],
    answer: "d",
    solution: "Cases (black, non-black): $(3,0), (2,1), (1,2)$. Total $= {}^3C_3 + {}^3C_2\\cdot {}^6C_1 + {}^3C_1\\cdot {}^6C_2 = 1 + 18 + 45 = 64$. (Note: PDF printed ${}^3C_2$ instead of ${}^3C_1$ in the last term, which gives the same value $3$.)"
  },
  {
    id: 2080,
    displayId: "Q80",
    subject: "Permutation & Combination",
    topic: "Combination",
    type: "NAT",
    marks: 1,
    question: "Aman has $10$ friends. In how many ways can he invite one or more of them to dinner?",
    answer: "1023",
    solution: "Required ways $= 2^{10} - 1 = 1024 - 1 = 1023$."
  }
];
