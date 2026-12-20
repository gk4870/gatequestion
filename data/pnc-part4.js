window.PNC_PART4 = [
  {
    id: 2121,
    displayId: "Q121",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 2,
    question: "Let $K$ be the largest number with exactly $3$ factors that divides $25!$. How many factors does $(K - 1)$ have?",
    options: [
      { key: "a", text: "$16$" },
      { key: "b", text: "$12$" },
      { key: "c", text: "$9$" },
      { key: "d", text: "$14$" }
    ],
    answer: "a",
    solution: "A number with exactly $3$ factors must be the square of a prime. Among primes $\\le 25$, $11^2 = 121$ divides $25!$ (since $11$ and $22$ both appear in $25!$), while $13^2$ does not. So $K = 121$, $K - 1 = 120 = 2^3 \\times 3^1 \\times 5^1$, which has $(3+1)(1+1)(1+1) = 16$ factors."
  },
  {
    id: 2122,
    displayId: "Q122",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 2,
    question: "Find the least number $n$ such that no factorial has $n$, $n + 1$, or $n + 2$ trailing zeroes.",
    options: [
      { key: "a", text: "$153$" },
      { key: "b", text: "$24$" },
      { key: "c", text: "$624$" },
      { key: "d", text: "$49$" }
    ],
    answer: "a",
    solution: "To skip $3$ consecutive trailing-zero counts, we need a multiple of $5^4 = 625$. Check $624!$: $\\lfloor 624/5\\rfloor + \\lfloor 624/25\\rfloor + \\lfloor 624/125\\rfloor = 124 + 24 + 4 = 152$ zeroes. Check $625!$: $125 + 25 + 5 + 1 = 156$ zeroes. Thus no factorial ends in $153, 154,$ or $155$ zeroes, so $n = 153$."
  },
  {
    id: 2123,
    displayId: "Q123",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 2,
    question: "A train is going from Mumbai to Pune and makes $5$ stops on the way. Three persons enter the train after it has started from Mumbai with $3$ different tickets. How many different sets of tickets may they have had?",
    options: [
      { key: "a", text: "$\\binom{15}{3} \\times 3!$" },
      { key: "b", text: "$\\binom{15}{3}$" },
      { key: "c", text: "$\\frac{1}{3}\\binom{15}{3}$" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: "From the $5$ intermediate stops, the number of possible destination tickets is $5 + 4 + 3 + 2 + 1 = 15$. Selecting a set of $3$ different tickets can be done in ${}^{15}C_3 = \\binom{15}{3}$ ways."
  },
  {
    id: 2124,
    displayId: "Q124",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "NAT",
    marks: 2,
    question: "The sum of all the possible $4$-digit numbers formed by the digits $3, 5, 5$, and $6$ using each digit once is _______.",
    answer: "63327",
    solution: "Total distinct $4$-digit numbers $= \\frac{4!}{2!} = 12$. At each place value, digit $3$ appears $3$ times, digit $5$ appears $6$ times, and digit $6$ appears $3$ times. Sum at each place $= 3\\cdot 3 + 5\\cdot 6 + 6\\cdot 3 = 57$. Total sum $= 57 \\times 1111 = 63327$."
  },
  {
    id: 2125,
    displayId: "Q125",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 2,
    question: "India and Australia play a one-day international cricket series until one team wins $4$ matches. No match ends in a draw. In how many ways can the series be won?",
    options: [
      { key: "a", text: "$140$" },
      { key: "b", text: "$35$" },
      { key: "c", text: "$70$" },
      { key: "d", text: "$105$" }
    ],
    answer: "c",
    solution: "India wins in $4, 5, 6,$ or $7$ matches (winning the last match): ${}^3C_3 + {}^4C_3 + {}^5C_3 + {}^6C_3 = 1 + 4 + 10 + 20 = 35$ ways. By symmetry, Australia can also win in $35$ ways. Total $= 35 + 35 = 70$."
  },
  {
    id: 2126,
    displayId: "Q126",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 2,
    question: "A spider has one sock and one shoe for each of its $8$ legs. In how many different ways can the spider put on its socks and shoes (assuming that on each leg the sock has to be put on before the shoe)?",
    options: [
      { key: "a", text: "$\\frac{(8!)^2}{2}$" },
      { key: "b", text: "$\\frac{16!}{2^8}$" },
      { key: "c", text: "$\\frac{(16!)^2}{2^8}$" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: "All $16$ items can be ordered in $16!$ ways. For each of the $8$ legs, in exactly half of the orderings the sock precedes the shoe. Required ways $= \\frac{16!}{2^8}$."
  },
  {
    id: 2127,
    displayId: "Q127",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "NAT",
    marks: 2,
    question: "Five-digit numbers divisible by $9$ are to be formed by using the digits $0, 1, 2, 3, 4, 7, 8$ (without repetition). The total number of such numbers that can be formed is _______.",
    answer: "216",
    solution: "Sum of all $7$ digits $= 25$. To get a $5$-digit sum of $18$ (divisible by $9$), we exclude two digits summing to $7$: either $\\{0, 7\\}$ or $\\{3, 4\\}$. For $\\{1, 2, 3, 4, 8\\}$: $5! = 120$. For $\\{0, 1, 2, 7, 8\\}$: $5! - 4! = 96$. Total $= 120 + 96 = 216$."
  },
  {
    id: 2128,
    displayId: "Q128",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 2,
    question: "What is the number of whole numbers formed on the screen of a calculator which can be recognized as numbers with (unique) correct digits when read inverted? [Note: The greatest number that can be formed on the screen is $999999$]",
    options: [
      { key: "a", text: "$100843$" },
      { key: "b", text: "$10843$" },
      { key: "c", text: "$1000843$" },
      { key: "d", text: "$108543$" }
    ],
    answer: "a",
    solution: "Invertible digits are $0, 1, 2, 5, 6, 8, 9$ ($7$ digits; $6$ non-zero). For $1$ digit: $7$. For $k \\ge 2$ digits, first and last digits must be non-zero: $6^2 \\cdot 7^{k-2}$. Total $= 7 + 6^2(1 + 7 + 7^2 + 7^3 + 7^4) = 7 + 6(7^5 - 1) = 7 + 100836 = 100843$. (Note: PDF printed $7^3 - 1$ instead of $7^5 - 1$ in the intermediate fraction.)"
  },
  {
    id: 2129,
    displayId: "Q129",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 2,
    question: "In how many ways can $2$ different numbers be chosen from the integers between $0$ and $180$ (both inclusive) so that $60$ is their average?",
    options: [
      { key: "a", text: "$50$" },
      { key: "b", text: "$60$" },
      { key: "c", text: "$80$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "We need distinct integers $x < y$ with $\\frac{x+y}{2} = 60 \\implies x + y = 120$. Choosing $x$ from $\\{0, 1, \\dots, 59\\}$ uniquely determines $y \\in \\{61, \\dots, 120\\}$. Thus there are $60$ pairs."
  },
  {
    id: 2130,
    displayId: "Q130",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 2,
    question: "What is the number of ways in which $4$ squares can be chosen at random on an $8 \\times 8$ chessboard such that they lie on the same diagonal line?",
    options: [
      { key: "a", text: "$140$" },
      { key: "b", text: "$182$" },
      { key: "c", text: "$364$" },
      { key: "d", text: "$256$" }
    ],
    answer: "c",
    solution: "In one diagonal direction, there are $2$ diagonals each of lengths $4, 5, 6, 7$ and $1$ main diagonal of length $8$. Ways in one direction $= 2({}^4C_4 + {}^5C_4 + {}^6C_4 + {}^7C_4) + {}^8C_4 = 2(1 + 5 + 15 + 35) + 70 = 182$. Including the other direction: $2 \\times 182 = 364$."
  },
  {
    id: 2131,
    displayId: "Q131",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 2,
    question: "In how many ways can the letters of the English alphabet be arranged so that there are seven letters between the letters A and B?",
    options: [
      { key: "a", text: "$3! \\times 2!$" },
      { key: "b", text: "${}^{24}C_7 \\times 18! \\times 2$" },
      { key: "c", text: "$36 \\times 24!$" },
      { key: "d", text: "${}^{26}P_7 \\times 20! \\times 2$" }
    ],
    answer: "c",
    solution: "The pair of positions for A and B can be $(1,9), (2,10), \\dots, (18,26)$, which is $18$ ways. A and B can swap in $2!$ ways, and the remaining $24$ letters can be arranged in $24!$ ways. Total $= 2 \\times 18 \\times 24! = 36 \\times 24!$. (Note: PDF text has a typo saying \"15 ways\" before multiplying by $18$.)"
  },
  {
    id: 2132,
    displayId: "Q132",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "Suppose a city has $m$ parallel roads running East-West and $n$ parallel roads running North-South. How many rectangles are formed with their sides along these roads?",
    options: [
      { key: "a", text: "$\\frac{mn}{4}$" },
      { key: "b", text: "$\\frac{(m-1)(n-1)mn}{4}$" },
      { key: "c", text: "$\\frac{(m-1)(n-1)}{4}$" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: "Choose $2$ East-West roads and $2$ North-South roads: $\\binom{m}{2}\\binom{n}{2} = \\frac{m(m-1)}{2} \\times \\frac{n(n-1)}{2} = \\frac{(m-1)(n-1)mn}{4}$."
  },
  {
    id: 2133,
    displayId: "Q133",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "NAT",
    marks: 2,
    question: "How many $4$-digit numbers can be formed using the digits $0, 1, 3, 5, 4$ which are divisible by $6$? (Note: repetition is not allowed)",
    answer: "16",
    solution: "Sum of all digits $= 13$. To be divisible by $3$, drop either $1$ or $4$. Case I ($\\{0,3,5,4\\}$): ending in $0$ gives $3! = 6$; ending in $4$ gives $2 \\times 2 \\times 1 = 4$ (subtotal $10$). Case II ($\\{0,1,3,5\\}$): must end in $0$, giving $3! = 6$. Total $= 10 + 6 = 16$."
  },
  {
    id: 2134,
    displayId: "Q134",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "NAT",
    marks: 1,
    question: "What is the sum of all three-digit numbers that can be formed with the help of $2, 5, 6$, and $7$? (Note: repetition is not allowed)",
    answer: "13320",
    solution: "Total numbers $= \\frac{4!}{1!} = 24$. Each digit appears $24/4 = 6$ times at each place. Sum $= (2 + 5 + 6 + 7) \\times \\frac{4!}{1!} \\times \\frac{1}{4} \\times 111 = 20 \\times 6 \\times 111 = 13320$."
  },
  {
    id: 2135,
    displayId: "Q135",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "NAT",
    marks: 2,
    question: "What is the sum of all three-digit numbers that can be formed with the help of $0, 2, 5, 6$, and $7$? (Note: repetition is not allowed)",
    answer: "25980",
    solution: "All $3$-digit permutations (including leading $0$): $5 \\times 4 \\times 3 = 60$, so each digit appears $12$ times per place, giving sum $= 12(0+2+5+6+7)(111) = 26640$. Subtract those starting with $0$ ($2$-digit numbers from $\\{2,5,6,7\\}$): each digit appears $3$ times per place, giving $3(20)(11) = 660$. Valid sum $= 26640 - 660 = 25980$."
  },
  {
    id: 2136,
    displayId: "Q136",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "NAT",
    marks: 1,
    question: "There are five bus routes between A and B, and four bus routes between B and C. A man makes a round trip from A to C via B and back to A via B. If he does not want to use any bus route more than once, in how many ways can he make the round trip?",
    answer: "240",
    solution: "Going: $5$ routes (A to B) $\\times$ $4$ routes (B to C). Returning: $3$ remaining routes (C to B) $\\times$ $4$ remaining routes (B to A). Total $= 5 \\times 4 \\times 3 \\times 4 = 240$."
  },
  {
    id: 2137,
    displayId: "Q137",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 2,
    question: "In how many possible ordered ways can you write $1800$ as a product of $3$ positive integers $a, b, c$?",
    options: [
      { key: "a", text: "$350$" },
      { key: "b", text: "$360$" },
      { key: "c", text: "$380$" },
      { key: "d", text: "$480$" }
    ],
    answer: "b",
    solution: "$1800 = 2^3 \\times 3^2 \\times 5^2$. Distribute the exponents independently among $a, b, c$ using stars and bars: ${}^{3+3-1}C_{2} \\times {}^{2+3-1}C_{2} \\times {}^{2+3-1}C_{2} = {}^5C_2 \\times {}^4C_2 \\times {}^4C_2 = 10 \\times 6 \\times 6 = 360$."
  },
  {
    id: 2138,
    displayId: "Q138",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "NAT",
    marks: 2,
    question: "A committee of $6$ is to be chosen from $10$ men and $7$ women so as to contain at least $3$ men and $2$ women. In how many different ways can this be done if two particular women refuse to serve on the same committee?",
    answer: "7800",
    solution: "Without restriction: $({}^{10}C_3\\cdot {}^7C_3 + {}^{10}C_4\\cdot {}^7C_2) = 4200 + 4410 = 8610$. Subtract cases containing both particular women: $({}^{10}C_3\\cdot {}^2C_2\\cdot {}^5C_1 + {}^{10}C_4\\cdot {}^2C_2\\cdot {}^5C_0) = 600 + 210 = 810$. Required $= 8610 - 810 = 7800$."
  },
  {
    id: 2139,
    displayId: "Q139",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can $5$ identical blue balls, $4$ identical white balls and $6$ balls of different colours be arranged in a row?",
    options: [
      { key: "a", text: "$\\frac{15!}{5! \\times 4!}$" },
      { key: "b", text: "${}^{15}P_6$" },
      { key: "c", text: "${}^{15}P_7$" },
      { key: "d", text: "$15!$" }
    ],
    answer: "a",
    solution: "Total balls $= 5 + 4 + 6 = 15$, with $5$ alike and $4$ alike. Total permutations $= \\frac{15!}{5! \\times 4!}$."
  },
  {
    id: 2140,
    displayId: "Q140",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "How many factors of $2^5 \\times 3^6 \\times 5^2$ are perfect squares?",
    options: [
      { key: "a", text: "$12$" },
      { key: "b", text: "$22$" },
      { key: "c", text: "$24$" },
      { key: "d", text: "$16$" }
    ],
    answer: "c",
    solution: "A perfect square factor $2^a \\cdot 3^b \\cdot 5^c$ needs even exponents: $a \\in \\{0, 2, 4\\}$ ($3$ ways), $b \\in \\{0, 2, 4, 6\\}$ ($4$ ways), $c \\in \\{0, 2\\}$ ($2$ ways). Total $= 3 \\times 4 \\times 2 = 24$."
  },
  {
    id: 2141,
    displayId: "Q141",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can twelve distinct objects be divided into five groups such that three groups contain two objects each and the remaining two groups contain three objects each?",
    options: [
      { key: "a", text: "$\\frac{12!}{(2!)^3(3!)^2\\,3!}$" },
      { key: "b", text: "$\\frac{12!}{(2!)^3(3!)^2\\,3!\\,2!}$" },
      { key: "c", text: "$\\frac{12!}{(2!)^3(3!)^2\\,2!}$" },
      { key: "d", text: "$\\frac{12!}{(2!)^3(3!)^2}$" }
    ],
    answer: "b",
    solution: "Divide by $3!$ for the $3$ unmarked groups of size $2$, and by $2!$ for the $2$ unmarked groups of size $3$: $\\frac{12!}{(2!)^3(3!)^2\\,3!\\,2!}$."
  },
  {
    id: 2142,
    displayId: "Q142",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "A box contains $20$ distinct balls. In how many ways can $8$ balls be selected if each ball can be repeated any number of times?",
    options: [
      { key: "a", text: "${}^{20}C_8$" },
      { key: "b", text: "${}^{27}C_8$" },
      { key: "c", text: "${}^{20}C_7$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "Combinations with repetition: ${}^{n+r-1}C_r = {}^{20+8-1}C_8 = {}^{27}C_8$."
  },
  {
    id: 2143,
    displayId: "Q143",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "A box contains $12$ different black balls, $7$ different red balls and $6$ different blue balls. In how many ways can one or more balls be selected?",
    options: [
      { key: "a", text: "$727$" },
      { key: "b", text: "$2^{25}$" },
      { key: "c", text: "$2^{25} - 1$" },
      { key: "d", text: "$728$" }
    ],
    answer: "c",
    solution: "There are $12 + 7 + 6 = 25$ distinct balls. Number of non-empty subsets $= 2^{25} - 1$."
  },
  {
    id: 2144,
    displayId: "Q144",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "There are $12$ copies of Mathematics, $7$ copies of Engineering, $3$ different books on Medicine and $2$ different books on Economics. Find the number of ways in which one or more books can be selected.",
    options: [
      { key: "a", text: "$3327$" },
      { key: "b", text: "$3201$" },
      { key: "c", text: "$3421$" },
      { key: "d", text: "$3111$" }
    ],
    answer: "a",
    solution: "Identical copies give $(12+1)$ and $(7+1)$ choices; the $3+2=5$ distinct books give $2^5$ choices. Excluding empty selection: $(12+1)(7+1)2^5 - 1 = 13 \\times 8 \\times 32 - 1 = 3328 - 1 = 3327$."
  },
  {
    id: 2145,
    displayId: "Q145",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "A box contains $4$ different black balls, $3$ different red balls and $5$ different blue balls. In how many ways can the balls be selected if every selection must have at least $1$ black ball and $1$ red ball?",
    options: [
      { key: "a", text: "$2^{12}$" },
      { key: "b", text: "$(2^4 - 1)(2^3 - 1)2^5$" },
      { key: "c", text: "$2^{12} - 1$" },
      { key: "d", text: "$(2^4 - 1)(2^3 - 1)(2^5 - 1)$" }
    ],
    answer: "b",
    solution: "At least $1$ black: $(2^4 - 1)$ ways. At least $1$ red: $(2^3 - 1)$ ways. Any number of blue (including $0$): $2^5$ ways. Total $= (2^4 - 1)(2^3 - 1)2^5$."
  },
  {
    id: 2146,
    displayId: "Q146",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "NAT",
    marks: 1,
    question: "In how many ways can $4$ different balls be distributed among $5$ different boxes when any box can have any number of balls?",
    answer: "625",
    solution: "Each of the $4$ distinct balls can go into any of the $5$ boxes. Total $= 5^4 = 625$."
  },
  {
    id: 2147,
    displayId: "Q147",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can $5$ distinguishable balls be put into $8$ distinguishable boxes if no box can contain more than one ball?",
    options: [
      { key: "a", text: "${}^8P_5$" },
      { key: "b", text: "$5^8$" },
      { key: "c", text: "$8^5$" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: "Total ways $= 8 \\times 7 \\times 6 \\times 5 \\times 4 = {}^8P_5$."
  },
  {
    id: 2148,
    displayId: "Q148",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can $8$ distinguishable balls be put into $5$ distinguishable boxes if no box can contain more than one ball?",
    options: [
      { key: "a", text: "${}^8P_5$" },
      { key: "b", text: "$5^8$" },
      { key: "c", text: "$8^5$" },
      { key: "d", text: "$0$" }
    ],
    answer: "d",
    solution: "By the pigeonhole principle, since $8 > 5$, it is impossible to put $8$ balls into $5$ boxes with at most $1$ ball per box. Thus ${}^5P_8 = 0$."
  },
  {
    id: 2149,
    displayId: "Q149",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 2,
    question: "In how many ways can $7$ different balls be distributed in $5$ different boxes if any box can contain any number of balls and no box is left empty?",
    options: [
      { key: "a", text: "$19700$" },
      { key: "b", text: "$12400$" },
      { key: "c", text: "$22000$" },
      { key: "d", text: "$16800$" }
    ],
    answer: "d",
    solution: "Using inclusion-exclusion with $n = 5, k = 7$:$$\\sum_{i=0}^{4}(-1)^i\\,{}^5C_i(5-i)^7 = 5^7 - 5(4^7) + 10(3^7) - 10(2^7) + 5(1^7)$$$$= 78125 - 81920 + 21870 - 1280 + 5 = 16800$$"
  },
  {
    id: 2150,
    displayId: "Q150",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can $7$ identical balls be distributed in $5$ different boxes if any box can contain any number of balls?",
    options: [
      { key: "a", text: "$390$" },
      { key: "b", text: "$330$" },
      { key: "c", text: "$410$" },
      { key: "d", text: "$200$" }
    ],
    answer: "b",
    solution: "By stars and bars ($n=5, k=7$): ${}^{k+n-1}C_{n-1} = {}^{11}C_4 = 330$."
  },
  {
    id: 2151,
    displayId: "Q151",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 2,
    question: "In how many ways can $7$ different balls be distributed in $5$ different boxes if box $3$ and box $5$ must contain exactly one and two balls respectively, and the rest of the boxes can contain any number of balls?",
    options: [
      { key: "a", text: "$10100$" },
      { key: "b", text: "$6200$" },
      { key: "c", text: "$8505$" },
      { key: "d", text: "$12800$" }
    ],
    answer: "c",
    solution: "Pick $1$ ball for box $3$ in ${}^7C_1 = 7$ ways, and $2$ balls for box $5$ in ${}^6C_2 = 15$ ways. The remaining $4$ balls go into the remaining $3$ boxes in $3^4 = 81$ ways. Total $= 7 \\times 15 \\times 81 = 8505$."
  },
  {
    id: 2152,
    displayId: "Q152",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can $7$ different balls be distributed in $5$ different boxes if any box can contain any number of balls, except that ball $3$ can only be put into box $3$ or box $4$?",
    options: [
      { key: "a", text: "$2 \\times 6^5$" },
      { key: "b", text: "$5^6$" },
      { key: "c", text: "$6^5$" },
      { key: "d", text: "$2 \\times 5^6$" }
    ],
    answer: "d",
    solution: "Ball $3$ has $2$ choices (box $3$ or box $4$). Each of the other $6$ balls has $5$ choices. Total $= 2 \\times 5^6$."
  },
  {
    id: 2153,
    displayId: "Q153",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 2,
    question: "In how many ways can $7$ different balls be distributed in $5$ different boxes if any box can contain any number of balls, no box can be empty, and ball $3$ and ball $5$ cannot be put in the same box?",
    options: [
      { key: "a", text: "$16400$" },
      { key: "b", text: "$15000$" },
      { key: "c", text: "$16800$" },
      { key: "d", text: "$17200$" }
    ],
    answer: "b",
    solution: "Total onto distributions of $7$ balls into $5$ boxes $= 16800$. Tying ball $3$ and ball $5$ together gives $6$ balls onto $5$ boxes: $5^6 - 5(4^6) + 10(3^6) - 10(2^6) + 5(1^6) = 15625 - 20480 + 7290 - 640 + 5 = 1800$. Required $= 16800 - 1800 = 15000$."
  },
  {
    id: 2154,
    displayId: "Q154",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "Five different balls need to be placed in three different boxes. Each box can hold all five balls. In how many ways can the balls be placed if no box can be empty?",
    options: [
      { key: "a", text: "$190$" },
      { key: "b", text: "$150$" },
      { key: "c", text: "$220$" },
      { key: "d", text: "$120$" }
    ],
    answer: "b",
    solution: "By inclusion-exclusion ($n=3, k=5$): $3^5 - {}^3C_1(2^5) + {}^3C_2(1^5) = 243 - 96 + 3 = 150$."
  },
  {
    id: 2155,
    displayId: "Q155",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "Five identical balls need to be placed in three different boxes. Each box can hold all five balls. In how many ways can the balls be placed if no box can be empty?",
    options: [
      { key: "a", text: "$4$" },
      { key: "b", text: "$2$" },
      { key: "c", text: "$6$" },
      { key: "d", text: "$8$" }
    ],
    answer: "c",
    solution: "By stars and bars for positive parts: ${}^{k-1}C_{n-1} = {}^{5-1}C_{3-1} = {}^4C_2 = 6$."
  },
  {
    id: 2156,
    displayId: "Q156",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 2,
    question: "Five different balls need to be placed in three identical boxes. Each box can hold all five balls. In how many ways can the balls be placed so that no box is empty?",
    options: [
      { key: "a", text: "$25$" },
      { key: "b", text: "$6$" },
      { key: "c", text: "$150$" },
      { key: "d", text: "$23$" }
    ],
    answer: "a",
    solution: "This is the Stirling number of the second kind $S(5, 3) = \\frac{1}{3!}(3^5 - 3\\cdot 2^5 + 3\\cdot 1^5) = \\frac{150}{6} = 25$."
  },
  {
    id: 2157,
    displayId: "Q157",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "Five identical balls need to be placed in three identical boxes. Each box can hold all five balls. In how many ways can the balls be placed so that no box remains empty?",
    options: [
      { key: "a", text: "$2$" },
      { key: "b", text: "$6$" },
      { key: "c", text: "$1$" },
      { key: "d", text: "$4$" }
    ],
    answer: "a",
    solution: "This is the number of integer partitions of $5$ into $3$ positive parts: $P(5, 3)$. The partitions are $1+1+3$ and $1+2+2$, so there are $2$ ways."
  },
  {
    id: 2158,
    displayId: "Q158",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "The number of ways in which $13$ identical gold coins can be distributed among three persons such that each one gets at least two gold coins is:",
    options: [
      { key: "a", text: "$48$" },
      { key: "b", text: "$36$" },
      { key: "c", text: "$24$" },
      { key: "d", text: "$0$" }
    ],
    answer: "b",
    solution: "Give $2$ coins to each person first; $13 - 6 = 7$ coins remain to distribute freely among $3$ persons: ${}^{7+3-1}C_{3-1} = {}^9C_2 = 36$."
  },
  {
    id: 2159,
    displayId: "Q159",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can $30$ identical apples be divided among $10$ boys?",
    options: [
      { key: "a", text: "$\\frac{30!}{10!}$" },
      { key: "b", text: "${}^{40}C_{10}$" },
      { key: "c", text: "${}^{39}C_9$" },
      { key: "d", text: "${}^{30}C_{10}$" }
    ],
    answer: "c",
    solution: "By stars and bars ($k=30, n=10$): ${}^{30+10-1}C_{10-1} = {}^{39}C_9$."
  },
  {
    id: 2160,
    displayId: "Q160",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can $30$ distinct toys be equally divided among $10$ boys?",
    options: [
      { key: "a", text: "$10^{30}$" },
      { key: "b", text: "${}^{30}C_{10}$" },
      { key: "c", text: "$30^{10}$" },
      { key: "d", text: "$\\frac{30!}{(3!)^{10}}$" }
    ],
    answer: "d",
    solution: "Each of the $10$ distinct boys receives $3$ toys. Number of ways $= \\frac{30!}{(3!)^{10}}$."
  },
  {
    id: 2161,
    displayId: "Q161",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can $30$ distinct toys be equally divided into $10$ unmarked packets?",
    options: [
      { key: "a", text: "$\\frac{30!}{(3!)^{10}}$" },
      { key: "b", text: "$10^{30}$" },
      { key: "c", text: "$30^{10}$" },
      { key: "d", text: "$\\frac{30!}{10! \\times (3!)^{10}}$" }
    ],
    answer: "d",
    solution: "Since the $10$ packets are identical/unmarked, divide by $10!$: $\\frac{30!}{10! \\times (3!)^{10}}$."
  },
  {
    id: 2162,
    displayId: "Q162",
    subject: "Permutation & Combination",
    topic: "Advance Level",
    type: "MCQ",
    marks: 1,
    question: "In how many ways can $30$ identical toys be divided among $10$ boys if each boy must get at least one toy?",
    options: [
      { key: "a", text: "$10^{30}$" },
      { key: "b", text: "${}^{30}C_{10}$" },
      { key: "c", text: "$30^{10}$" },
      { key: "d", text: "${}^{29}C_9$" }
    ],
    answer: "d",
    solution: "By stars and bars for positive parts: ${}^{30-1}C_{10-1} = {}^{29}C_9$."
  }
];
