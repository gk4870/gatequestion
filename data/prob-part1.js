window.PROB_PART1 = [
  {
    id: 3001,
    displayId: "Q1",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "From 50 tickets numbered $1, 2, 3, \\dots, 50$, one ticket is drawn at random. What is the probability that the ticket drawn has a number divisible by 3?",
    options: [
      { key: "a", text: "$0.5$" },
      { key: "b", text: "$0.33$" },
      { key: "c", text: "$0.32$" },
      { key: "d", text: "$0.31$" }
    ],
    answer: "c",
    solution: "Total tickets $n(S) = 50$. Numbers divisible by 3 from 1 to 50: $n(F) = \\lfloor 50/3 \\rfloor = 16$.$$P(F) = \\frac{n(F)}{n(S)} = \\frac{16}{50} = \\frac{32}{100} = 0.32$$"
  },
  {
    id: 3002,
    displayId: "Q2",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "A bag contains 2 yellow, 3 green and 2 blue balls. Two balls are drawn at random. What is the probability that none of the balls drawn is blue?",
    options: [
      { key: "a", text: "$\\frac{10}{21}$" },
      { key: "b", text: "$\\frac{9}{11}$" },
      { key: "c", text: "$\\frac{1}{2}$" },
      { key: "d", text: "$\\frac{7}{11}$" }
    ],
    answer: "a",
    solution: "Total balls $= 2+3+2 = 7$, non-blue balls $= 5$.$$P(E) = \\frac{{}^5C_2}{{}^7C_2} = \\frac{5\\times 4/2}{7\\times 6/2} = \\frac{10}{21}$$"
  },
  {
    id: 3003,
    displayId: "Q3",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "A die is rolled twice. What is the probability of getting a sum equal to 9?",
    options: [
      { key: "a", text: "$\\frac{2}{3}$" },
      { key: "b", text: "$\\frac{2}{9}$" },
      { key: "c", text: "$\\frac{1}{9}$" },
      { key: "d", text: "$\\frac{1}{3}$" }
    ],
    answer: "c",
    solution: "$n(S) = 6\\times 6 = 36$. Favourable outcomes: $E = \\{(3,6),(4,5),(5,4),(6,3)\\}$, so $n(E) = 4$.$$P(E) = \\frac{4}{36} = \\frac{1}{9}$$"
  },
  {
    id: 3004,
    displayId: "Q4",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "Three coins are tossed. What is the probability of getting at most two tails?",
    options: [
      { key: "a", text: "$\\frac{1}{2}$" },
      { key: "b", text: "$\\frac{7}{8}$" },
      { key: "c", text: "$\\frac{1}{8}$" },
      { key: "d", text: "$\\frac{1}{7}$" }
    ],
    answer: "b",
    solution: "$$P(\\text{at most 2 tails}) = 1 - P(\\text{3 tails}) = 1 - \\frac{1}{2}\\times\\frac{1}{2}\\times\\frac{1}{2} = \\frac{7}{8}$$"
  },
  {
    id: 3005,
    displayId: "Q5",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "What is the probability of getting a number less than 4 when a die is rolled?",
    options: [
      { key: "a", text: "$\\frac{1}{2}$" },
      { key: "b", text: "$\\frac{1}{6}$" },
      { key: "c", text: "$\\frac{1}{3}$" },
      { key: "d", text: "$\\frac{1}{4}$" }
    ],
    answer: "a",
    solution: "$S = \\{1,2,3,4,5,6\\}$, $E = \\{1,2,3\\}$.$$P(E) = \\frac{3}{6} = \\frac{1}{2}$$"
  },
  {
    id: 3006,
    displayId: "Q6",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "One card is randomly drawn from a pack of 52 cards. What is the probability that the card drawn is a face card (Jack, Queen or King)?",
    options: [
      { key: "a", text: "$\\frac{1}{13}$" },
      { key: "b", text: "$\\frac{3}{13}$" },
      { key: "c", text: "$\\frac{4}{13}$" },
      { key: "d", text: "$\\frac{2}{13}$" }
    ],
    answer: "b",
    solution: "Total face cards $n(E) = 12$ out of $n(S) = 52$.$$P(E) = \\frac{12}{52} = \\frac{3}{13}$$"
  },
  {
    id: 3007,
    displayId: "Q7",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "Two dice are thrown. What is the probability that the sum of number shown in the dice is divisible by 3?",
    options: [
      { key: "a", text: "$\\frac{1}{6}$" },
      { key: "b", text: "$\\frac{1}{3}$" },
      { key: "c", text: "$\\frac{1}{2}$" },
      { key: "d", text: "$\\frac{1}{4}$" }
    ],
    answer: "b",
    solution: "Sums divisible by 3 are 3, 6, 9, 12 with number of ways $2 + 5 + 4 + 1 = 12$.$$P(E) = \\frac{12}{36} = \\frac{1}{3}$$"
  },
  {
    id: 3008,
    displayId: "Q8",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "John draws a card from a pack of cards. What is the probability that the card drawn is a card of black suit?",
    options: [
      { key: "a", text: "$\\frac{1}{13}$" },
      { key: "b", text: "$\\frac{1}{2}$" },
      { key: "c", text: "$\\frac{1}{3}$" },
      { key: "d", text: "$\\frac{1}{4}$" }
    ],
    answer: "b",
    solution: "Total black cards $= 26$, total cards $= 52$.$$P(E) = \\frac{26}{52} = \\frac{1}{2}$$"
  },
  {
    id: 3009,
    displayId: "Q9",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "There are 15 boys and 10 girls in a class. If three students are selected at random, what is the probability that 1 girl and 2 boys are selected?",
    options: [
      { key: "a", text: "$\\frac{21}{46}$" },
      { key: "b", text: "$\\frac{1}{2}$" },
      { key: "c", text: "$\\frac{1}{40}$" },
      { key: "d", text: "$\\frac{7}{42}$" }
    ],
    answer: "a",
    solution: "$$P(E) = \\frac{{}^{15}C_2 \\times {}^{10}C_1}{{}^{25}C_3} = \\frac{105 \\times 10}{2300} = \\frac{21}{46}$$"
  },
  {
    id: 3010,
    displayId: "Q10",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "3 balls are drawn randomly from a bag containing 3 black, 5 red and 4 blue balls. What is the probability that the balls drawn contain balls of different colors?",
    options: [
      { key: "a", text: "$\\frac{3}{11}$" },
      { key: "b", text: "$\\frac{1}{3}$" },
      { key: "c", text: "$\\frac{1}{2}$" },
      { key: "d", text: "$\\frac{2}{11}$" }
    ],
    answer: "a",
    solution: "$$P(E) = \\frac{{}^3C_1 \\times {}^5C_1 \\times {}^4C_1}{{}^{12}C_3} = \\frac{60}{220} = \\frac{3}{11}$$"
  },
  {
    id: 3011,
    displayId: "Q11",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "Two dice are tossed. The probability that the total score is a prime number is:",
    options: [
      { key: "a", text: "$\\frac{5}{12}$" },
      { key: "b", text: "$\\frac{1}{6}$" },
      { key: "c", text: "$\\frac{1}{2}$" },
      { key: "d", text: "$\\frac{7}{9}$" }
    ],
    answer: "a",
    solution: "Prime sums are $2, 3, 5, 7, 11$. Total favourable pairs $n(E) = 1+2+4+6+2 = 15$.$$P(E) = \\frac{15}{36} = \\frac{5}{12}$$"
  },
  {
    id: 3012,
    displayId: "Q12",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "Three unbiased coins are tossed. What is the probability of getting at least 2 heads?",
    options: [
      { key: "a", text: "$\\frac{1}{4}$" },
      { key: "b", text: "$\\frac{1}{2}$" },
      { key: "c", text: "$\\frac{3}{4}$" },
      { key: "d", text: "$\\frac{1}{3}$" }
    ],
    answer: "b",
    solution: "$E = \\{THH, HTH, HHT, HHH\\}$, $n(S) = 8$.$$P(E) = \\frac{4}{8} = \\frac{1}{2}$$"
  },
  {
    id: 3013,
    displayId: "Q13",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "Two cards are drawn together from a pack of 52 cards. The probability that one is a spade and one is a heart is:",
    options: [
      { key: "a", text: "$\\frac{13}{12}$" },
      { key: "b", text: "$\\frac{29}{34}$" },
      { key: "c", text: "$\\frac{47}{100}$" },
      { key: "d", text: "$\\frac{13}{102}$" }
    ],
    answer: "d",
    solution: "$$P(E) = \\frac{{}^{13}C_1 \\times {}^{13}C_1}{{}^{52}C_2} = \\frac{169}{1326} = \\frac{13}{102}$$"
  },
  {
    id: 3014,
    displayId: "Q14",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "Two dice are rolled together. What is the probability of getting two numbers whose product is even?",
    options: [
      { key: "a", text: "$\\frac{1}{3}$" },
      { key: "b", text: "$\\frac{3}{4}$" },
      { key: "c", text: "$\\frac{17}{36}$" },
      { key: "d", text: "$\\frac{11}{25}$" }
    ],
    answer: "b",
    solution: "$$P(\\text{product even}) = 1 - P(\\text{both odd}) = 1 - \\frac{3}{6}\\times\\frac{3}{6} = 1 - \\frac{1}{4} = \\frac{3}{4}$$"
  },
  {
    id: 3015,
    displayId: "Q15",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "A card is randomly drawn from a deck of 52 cards. What is the probability of getting an Ace or King or Queen?",
    options: [
      { key: "a", text: "$\\frac{1}{2}$" },
      { key: "b", text: "$\\frac{2}{13}$" },
      { key: "c", text: "$\\frac{3}{13}$" },
      { key: "d", text: "$\\frac{1}{13}$" }
    ],
    answer: "c",
    solution: "Events are mutually exclusive:$$P(\\text{Ace or King or Queen}) = \\frac{4}{52} + \\frac{4}{52} + \\frac{4}{52} = \\frac{3}{13}$$"
  },
  {
    id: 3016,
    displayId: "Q16",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "A card is randomly drawn from a deck of 52 cards. What is the probability of getting a King or a Diamond?",
    options: [
      { key: "a", text: "$\\frac{1}{3}$" },
      { key: "b", text: "$\\frac{4}{13}$" },
      { key: "c", text: "$\\frac{2}{13}$" },
      { key: "d", text: "$\\frac{1}{2}$" }
    ],
    answer: "b",
    solution: "$$P(K \\cup D) = P(K) + P(D) - P(K \\cap D) = \\frac{4}{52} + \\frac{13}{52} - \\frac{1}{52} = \\frac{16}{52} = \\frac{4}{13}$$"
  },
  {
    id: 3017,
    displayId: "Q17",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "A man and his wife appear in an interview for two vacancies in the same post. The probability of husband's selection is $1/7$ and the probability of wife's selection is $1/5$. What is the probability that only one of them is selected?",
    options: [
      { key: "a", text: "$\\frac{2}{7}$" },
      { key: "b", text: "$\\frac{1}{7}$" },
      { key: "c", text: "$\\frac{3}{4}$" },
      { key: "d", text: "$\\frac{4}{5}$" }
    ],
    answer: "a",
    solution: "$$P = P(A)P(\\bar{B}) + P(B)P(\\bar{A}) = \\left(\\frac{1}{7}\\times\\frac{4}{5}\\right) + \\left(\\frac{1}{5}\\times\\frac{6}{7}\\right) = \\frac{10}{35} = \\frac{2}{7}$$"
  },
  {
    id: 3018,
    displayId: "Q18",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "John and Dani go for an interview for two vacancies. The probability for the selection of John is $\\frac{1}{3}$ and that of Dani is $\\frac{1}{5}$. What is the probability that none of them is selected?",
    options: [
      { key: "a", text: "$\\frac{3}{5}$" },
      { key: "b", text: "$\\frac{7}{12}$" },
      { key: "c", text: "$\\frac{8}{15}$" },
      { key: "d", text: "$\\frac{1}{5}$" }
    ],
    answer: "c",
    solution: "$$P(\\bar{A} \\cap \\bar{B}) = \\left(1 - \\frac{1}{3}\\right)\\left(1 - \\frac{1}{5}\\right) = \\frac{2}{3}\\times\\frac{4}{5} = \\frac{8}{15}$$"
  },
  {
    id: 3019,
    displayId: "Q19",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "John and Dani go for an interview for two vacancies. The probability for the selection of John is $\\frac{1}{3}$ and that of Dani is $\\frac{1}{5}$. What is the probability that only one of them is selected?",
    options: [
      { key: "a", text: "$\\frac{3}{5}$" },
      { key: "b", text: "$\\frac{2}{5}$" },
      { key: "c", text: "$\\frac{1}{5}$" },
      { key: "d", text: "none of these" }
    ],
    answer: "b",
    solution: "$$P = \\frac{1}{3}\\left(1-\\frac{1}{5}\\right) + \\frac{1}{5}\\left(1-\\frac{1}{3}\\right) = \\frac{4}{15} + \\frac{2}{15} = \\frac{6}{15} = \\frac{2}{5}$$(Note: PDF key prints D by mistake, while its own solution derives $\\frac{2}{5}$, which is option **b**.)"
  },
  {
    id: 3020,
    displayId: "Q20",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "Six dice are tossed together. What is the probability of getting the same face in all the dice?",
    options: [
      { key: "a", text: "$\\frac{1}{6^6}$" },
      { key: "b", text: "$\\frac{17}{6^5}$" },
      { key: "c", text: "$\\frac{7}{6^4}$" },
      { key: "d", text: "$\\frac{1}{6^5}$" }
    ],
    answer: "d",
    solution: "$n(S) = 6^6$, $n(E) = {}^6C_1 = 6$.$$P(E) = \\frac{6}{6^6} = \\frac{1}{6^5}$$"
  },
  {
    id: 3021,
    displayId: "Q21",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "Six dice are tossed together. What is the probability of getting different faces in all of the dice?",
    options: [
      { key: "a", text: "$\\frac{1}{6^6}$" },
      { key: "b", text: "$\\frac{6!}{6^6}$" },
      { key: "c", text: "$\\frac{1}{6^5}$" },
      { key: "d", text: "$\\frac{6!}{6^5}$" }
    ],
    answer: "b",
    solution: "$n(S) = 6^6$, $n(E) = 6!$.$$P(E) = \\frac{6!}{6^6}$$"
  },
  {
    id: 3022,
    displayId: "Q22",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "Six persons enter a lift on the ground floor of a nine floor apartment. Assuming that each of them independently and with equal probability can leave the lift at any floor beginning with the first, what is the probability that all the six persons leave the lift at different floors?",
    options: [
      { key: "a", text: "$\\frac{8!}{8^6}$" },
      { key: "b", text: "$\\frac{8!}{8^7}$" },
      { key: "c", text: "$\\frac{{}^8C_6}{8^6}$" },
      { key: "d", text: "$\\frac{{}^8P_6}{8^6}$" }
    ],
    answer: "d",
    solution: "There are 8 floors above ground floor. $n(S) = 8^6$, $n(E) = 8\\times 7\\times 6\\times 5\\times 4\\times 3 = {}^8P_6$.$$P(E) = \\frac{{}^8P_6}{8^6}$$"
  },
  {
    id: 3023,
    displayId: "Q23",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "Three boys $P, Q$ and $R$ are to speak at a function along with 5 others. If all of them speak in random order, what is the probability that $P$ speaks before $Q$, and $Q$ speaks before $R$?",
    options: [
      { key: "a", text: "$\\frac{1}{3}$" },
      { key: "b", text: "$\\frac{1}{9}$" },
      { key: "c", text: "$\\frac{1}{6}$" },
      { key: "d", text: "$\\frac{2}{9}$" }
    ],
    answer: "c",
    solution: "Total orders $= 8!$. The other 5 boys can be placed in $8\\times 7\\times 6\\times 5\\times 4$ ways, leaving only 1 order for $P$-$Q$-$R$.$$P(E) = \\frac{8\\times 7\\times 6\\times 5\\times 4}{8!} = \\frac{1}{3!} = \\frac{1}{6}$$"
  },
  {
    id: 3024,
    displayId: "Q24",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "In a class, 30% of the students offered English, 20% offered Hindi and 10% offered both. If a student is selected at random, what is the probability that he has offered English or Hindi?",
    options: [
      { key: "a", text: "$\\frac{1}{2}$" },
      { key: "b", text: "$\\frac{3}{4}$" },
      { key: "c", text: "$\\frac{4}{5}$" },
      { key: "d", text: "$\\frac{2}{5}$" }
    ],
    answer: "d",
    solution: "$$P(E \\cup H) = \\frac{3}{10} + \\frac{1}{5} - \\frac{1}{10} = \\frac{4}{10} = \\frac{2}{5}$$"
  },
  {
    id: 3025,
    displayId: "Q25",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "What is the probability of getting 53 Mondays in a leap year?",
    options: [
      { key: "a", text: "$\\frac{1}{7}$" },
      { key: "b", text: "$\\frac{3}{7}$" },
      { key: "c", text: "$\\frac{2}{7}$" },
      { key: "d", text: "$1$" }
    ],
    answer: "c",
    solution: "A leap year has 366 days $= 52$ weeks $+ 2$ extra days. Out of 7 possible consecutive pairs, 2 contain Monday: (Sun, Mon) and (Mon, Tue). So $P = \\frac{2}{7}$."
  },
  {
    id: 3026,
    displayId: "Q26",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "I forgot the last digit of a 7-digit telephone number. If I randomly dial the final 3 digits after correctly dialing the first four, then what is the chance of dialing the correct number?",
    options: [
      { key: "a", text: "$\\frac{1}{999}$" },
      { key: "b", text: "$\\frac{1}{1001}$" },
      { key: "c", text: "$\\frac{1}{1000}$" },
      { key: "d", text: "$\\frac{4}{1000}$" }
    ],
    answer: "c",
    solution: "Each of the last 3 digits can be chosen in 10 ways, so $$P = \\left(\\frac{1}{10}\\right)^3 = \\frac{1}{1000}$$"
  },
  {
    id: 3027,
    displayId: "Q27",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "Two brothers $X$ and $Y$ appeared for an exam. The probability of selection of $X$ is $1/7$ and that of $Y$ is $2/9$. Find the probability that both of them are selected.",
    options: [
      { key: "a", text: "$\\frac{1}{63}$" },
      { key: "b", text: "$\\frac{1}{14}$" },
      { key: "c", text: "$\\frac{2}{63}$" },
      { key: "d", text: "$\\frac{1}{9}$" }
    ],
    answer: "c",
    solution: "Since events are independent:$$P(A \\cap B) = \\frac{1}{7} \\times \\frac{2}{9} = \\frac{2}{63}$$"
  },
  {
    id: 3028,
    displayId: "Q28",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "A speaks truth in 75% of cases and B in 80% of cases. In what percentage of cases are they likely to contradict each other, narrating the same incident?",
    options: [
      { key: "a", text: "30 %" },
      { key: "b", text: "35 %" },
      { key: "c", text: "45 %" },
      { key: "d", text: "50 %" }
    ],
    answer: "b",
    solution: "$P(A) = \\frac{3}{4}$, $P(\\bar{A}) = \\frac{1}{4}$, $P(B) = \\frac{4}{5}$, $P(\\bar{B}) = \\frac{1}{5}$.$$P(\\text{contradict}) = \\left(\\frac{3}{4}\\times\\frac{1}{5}\\right) + \\left(\\frac{1}{4}\\times\\frac{4}{5}\\right) = \\frac{7}{20} = 35\\%$$"
  },
  {
    id: 3029,
    displayId: "Q29",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 2,
    question: "A bag contains 50 tickets numbered $1, 2, 3, \\dots, 50$ of which five are drawn at random and arranged in ascending order of magnitude. What is the probability that the third drawn ticket is equal to 30?",
    options: [
      { key: "a", text: "$\\frac{551}{15134}$" },
      { key: "b", text: "$\\frac{1}{2}$" },
      { key: "c", text: "$\\frac{552}{15379}$" },
      { key: "d", text: "$\\frac{1}{9}$" }
    ],
    answer: "a",
    solution: "Total ways $= {}^{50}C_5$. If the 3rd ticket is 30, 2 tickets come from $1..29$ and 2 from $31..50$:$$P = \\frac{{}^{29}C_2 \\times {}^{20}C_2}{{}^{50}C_5} = \\frac{551}{15134}$$"
  },
  {
    id: 3030,
    displayId: "Q30",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 2,
    question: "In a race, the odds in favour of cars $P, Q, R, S$ are $1:3, 1:4, 1:5$ and $1:6$ respectively. What is the probability that one of them wins the race? [Assume events are independent]",
    options: [
      { key: "a", text: "$\\frac{319}{420}$" },
      { key: "b", text: "$\\frac{27}{111}$" },
      { key: "c", text: "$\\frac{114}{121}$" },
      { key: "d", text: "$\\frac{231}{420}$" }
    ],
    answer: "a",
    solution: "$P(P)=\\frac{1}{4}, P(Q)=\\frac{1}{5}, P(R)=\\frac{1}{6}, P(S)=\\frac{1}{7}$.<br>Probability that <em>exactly</em> one wins (as in handwritten PDF solution): $$\\frac{1}{4}\\cdot\\frac{4}{5}\\cdot\\frac{5}{6}\\cdot\\frac{6}{7} + \\frac{3}{4}\\cdot\\frac{1}{5}\\cdot\\frac{5}{6}\\cdot\\frac{6}{7} + \\frac{3}{4}\\cdot\\frac{4}{5}\\cdot\\frac{1}{6}\\cdot\\frac{6}{7} + \\frac{3}{4}\\cdot\\frac{4}{5}\\cdot\\frac{5}{6}\\cdot\\frac{1}{7} = \\frac{342}{840} = \\frac{171}{420}$$Probability that <em>at least</em> one wins: $1 - \\frac{3}{4}\\cdot\\frac{4}{5}\\cdot\\frac{5}{6}\\cdot\\frac{6}{7} = \\frac{4}{7} = \\frac{240}{420}$. (PDF lists option **a** $\\frac{319}{420}$ as the intended key.)"
  },
  {
    id: 3031,
    displayId: "Q31",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "NAT",
    marks: 1,
    question: "For a post three persons $A, B$ and $C$ appear in the interview. The probability of $A$ being selected is twice that of $B$ and the probability of $B$ being selected is thrice that of $C$. What is the product of the individual probabilities of $A, B, C$ being selected (assume it is compulsory to select a person for that post)? ________ [Round off up to three decimal digits]",
    answer: "0.018",
    solution: "Let $P(C) = x$, then $P(B) = 3x$ and $P(A) = 6x$. Since $x + 3x + 6x = 1 \\implies x = 0.1$.$$P(A)\\cdot P(B)\\cdot P(C) = \\frac{6}{10}\\times\\frac{3}{10}\\times\\frac{1}{10} = \\frac{18}{1000} = 0.018$$"
  },
  {
    id: 3032,
    displayId: "Q32",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "NAT",
    marks: 1,
    question: "There are two containers ($C_1$ and $C_2$); where container $C_1$ contains 4 red and 6 green balls and container $C_2$ contains 5 blue and 5 green balls. One ball is drawn at random from each container. The probability that one of the balls is red and the other is blue will be ________.",
    answer: "0.2",
    solution: "$$P = \\frac{4}{10} \\times \\frac{5}{10} = 0.2$$"
  },
  {
    id: 3033,
    displayId: "Q33",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "NAT",
    marks: 1,
    question: "Three vendors were asked to supply a very high precision component. The respective probabilities of their meeting the strict design specifications are $0.7, 0.6$ and $0.4$. Each vendor supplies one component. The probability that out of total three components supplied by the vendors, at least one will meet the design specification is ________ [Round off up to three decimal digits]",
    answer: "0.928",
    solution: "$$P(\\text{at least one}) = 1 - (0.3 \\times 0.4 \\times 0.6) = 1 - 0.072 = 0.928$$"
  },
  {
    id: 3034,
    displayId: "Q34",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 1,
    question: "A box contains 3 washers, 4 nuts and 5 bolts. Items are drawn from the box at random one at a time without replacement. The probability of drawing 3 washers first followed by 4 nuts and subsequently the 5 bolts is",
    options: [
      { key: "a", text: "$\\frac{1}{27720}$" },
      { key: "b", text: "$\\frac{1}{440}$" },
      { key: "c", text: "$\\frac{1}{27270}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: "$$P = \\left(\\frac{3}{12}\\cdot\\frac{2}{11}\\cdot\\frac{1}{10}\\right)\\left(\\frac{4}{9}\\cdot\\frac{3}{8}\\cdot\\frac{2}{7}\\cdot\\frac{1}{6}\\right)\\left(\\frac{5}{5}\\cdot\\frac{4}{4}\\cdot\\frac{3}{3}\\cdot\\frac{2}{2}\\cdot\\frac{1}{1}\\right) = \\frac{1}{27720}$$"
  },
  {
    id: 3035,
    displayId: "Q35",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 2,
    question: "Three critics review a book. Odds in favour of the book are $4:2$, $2:4$ and $1:5$ respectively for the three critics. What is the probability that majority are in the favour of the book?",
    options: [
      { key: "a", text: "$\\frac{17}{54}$" },
      { key: "b", text: "$\\frac{13}{27}$" },
      { key: "c", text: "$\\frac{8}{216}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: "Individual probabilities: $p_1 = \\frac{4}{6}, p_2 = \\frac{2}{6}, p_3 = \\frac{1}{6}$.$$P = \\left(\\frac{2}{6}\\cdot\\frac{2}{6}\\cdot\\frac{1}{6}\\right) + \\left(\\frac{4}{6}\\cdot\\frac{4}{6}\\cdot\\frac{1}{6}\\right) + \\left(\\frac{4}{6}\\cdot\\frac{2}{6}\\cdot\\frac{5}{6}\\right) + \\left(\\frac{4}{6}\\cdot\\frac{2}{6}\\cdot\\frac{1}{6}\\right) = \\frac{68}{216} = \\frac{17}{54}$$"
  },
  {
    id: 3036,
    displayId: "Q36",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MSQ",
    marks: 1,
    question: "If $A$ and $B$ are independent events, then which of the following statement(s) is/are true?",
    options: [
      { key: "a", text: "$\\bar{A}$ and $\\bar{B}$ are independent events." },
      { key: "b", text: "$\\bar{A}$ and $B$ are independent events." },
      { key: "c", text: "$A$ and $\\bar{B}$ are independent events." },
      { key: "d", text: "None of these" }
    ],
    answer: ["a", "b", "c"],
    solution: "If $A$ and $B$ are independent, then all pairs $(\\bar{A}, \\bar{B})$, $(\\bar{A}, B)$, and $(A, \\bar{B})$ are also independent."
  },
  {
    id: 3037,
    displayId: "Q37",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MSQ",
    marks: 1,
    question: "Which of the following statement(s) is/are true?",
    options: [
      { key: "a", text: "If $A_1, A_2, \\dots, A_n$ are independent events then $P(A_1 \\cap A_2 \\cap \\dots \\cap A_n) = P(A_1)P(A_2)\\dots P(A_n)$." },
      { key: "b", text: "If $A_1, A_2, \\dots, A_n$ are mutually exclusive events, then $P(A_1 \\cup A_2 \\cup \\dots \\cup A_n) = P(A_1) + P(A_2) + \\dots + P(A_n)$." },
      { key: "c", text: "If $A_1, A_2, \\dots, A_n$ are exhaustive events, then $P(A_1 \\cup A_2 \\cup \\dots \\cup A_n) = 1$." },
      { key: "d", text: "If $A_1, A_2, \\dots, A_n$ are mutually exclusive and exhaustive events, then $P(A_1 \\cup A_2 \\cup \\dots \\cup A_n) = P(A_1) + P(A_2) + \\dots + P(A_n) = 1$." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: "All four statements are standard fundamental properties of independent, mutually exclusive, and exhaustive events."
  },
  {
    id: 3038,
    displayId: "Q38",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "MCQ",
    marks: 2,
    question: "If $A_1, A_2, \\dots, A_n$ are $n$ events then which of the following statement(s) is/are true?<br>(i) $P(A_1 \\cup A_2 \\cup \\dots \\cup A_n) \\le P(A_1) + P(A_2) + \\dots + P(A_n)$<br>(ii) $P(A_1 \\cap A_2 \\cap \\dots \\cap A_n) \\ge 1 - P(\\overline{A_1}) - P(\\overline{A_2}) - \\dots - P(\\overline{A_n})$",
    options: [
      { key: "a", text: "i only" },
      { key: "b", text: "ii only" },
      { key: "c", text: "Both i & ii" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: "(i) Boole's inequality holds for all events.<br>(ii) By De Morgan's law and Boole's inequality: $P(\\bigcap A_i) = 1 - P(\\bigcup \\overline{A_i}) \\ge 1 - \\sum P(\\overline{A_i})$.<br>Hence both **(i)** and **(ii)** are true."
  },
  {
    id: 3039,
    displayId: "Q39",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "NAT",
    marks: 1,
    question: "<em>Data:</em> Let $A, B$ and $C$ be three events in sample space $S$. Given $P(A)=20\\%$, $P(B)=25\\%$, $P(C)=30\\%$, $P(A\\cap B)=10\\%$, $P(B\\cap C)=5\\%$, $P(A\\cap C)=2k\\%$, $P(A\\cap B\\cap C)=k\\%$ and $P(\\bar{A}\\cap\\bar{B}\\cap\\bar{C})=45\\%$.<br><br>What is the value of $P(\\text{at least one of } A, B, C \\text{ occur})$? ________",
    answer: "0.55",
    solution: "$$P(A\\cup B\\cup C) = 1 - P(\\bar{A}\\cap\\bar{B}\\cap\\bar{C}) = 1 - 0.45 = 0.55$$"
  },
  {
    id: 3040,
    displayId: "Q40",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q39):</em> $P(A)=0.2, P(B)=0.25, P(C)=0.3, P(A\\cap B)=0.1, P(B\\cap C)=0.05, P(A\\cap C)=2k\\%, P(A\\cap B\\cap C)=k\\%, P(A\\cup B\\cup C)=0.55$.<br><br>What is the value of $P(\\text{at least two of } A, B, C \\text{ occur})$? ________",
    answer: "0.15",
    solution: "From inclusion-exclusion: $20+25+30-10-5-2k+k = 55 \\implies k=5$. So $P(A\\cap C)=0.1, P(A\\cap B\\cap C)=0.05$.$$P(\\text{at least two}) = P(A\\cap B)+P(B\\cap C)+P(A\\cap C)-2P(A\\cap B\\cap C) = 0.1+0.05+0.1-2(0.05) = 0.15$$"
  },
  {
    id: 3041,
    displayId: "Q41",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q39):</em> $P(A)=0.2, P(B)=0.25, P(C)=0.3, P(A\\cap B)=0.1, P(B\\cap C)=0.05, P(A\\cap C)=0.1, P(A\\cap B\\cap C)=0.05$.<br><br>What is the value of $P(\\text{exactly two of } A, B, C \\text{ occur})$? ________",
    answer: "0.1",
    solution: "$$P(\\text{exactly two}) = P(A\\cap B)+P(B\\cap C)+P(A\\cap C)-3P(A\\cap B\\cap C) = 0.1+0.05+0.1-3(0.05) = 0.1$$"
  },
  {
    id: 3042,
    displayId: "Q42",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q39):</em> $P(A)=0.2, P(B)=0.25, P(C)=0.3, P(A\\cap B)=0.1, P(B\\cap C)=0.05, P(A\\cap C)=0.1, P(A\\cap B\\cap C)=0.05$.<br><br>What is the value of $P(\\text{exactly one of } A, B, C \\text{ occur})$? ________",
    answer: "0.4",
    solution: "$$P(\\text{exactly one}) = P(A)+P(B)+P(C)-2[P(A\\cap B)+P(B\\cap C)+P(A\\cap C)]+3P(A\\cap B\\cap C)$$$$= 0.75 - 2(0.25) + 3(0.05) = 0.4$$"
  },
  {
    id: 3043,
    displayId: "Q43",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "NAT",
    marks: 1,
    question: "If $P(A\\cap B) = 0.20, P(B\\cap C) = 0.15, P(A\\cap C) = 0.25$, and $P(A\\cap B\\cap C) = 0.1$, then the value of $P(\\text{at least two of } A, B, C \\text{ occur})$ is ________.",
    answer: "0.4",
    solution: "$$P(\\text{at least two}) = 0.20 + 0.15 + 0.25 - 2(0.1) = 0.4$$"
  },
  {
    id: 3044,
    displayId: "Q44",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "NAT",
    marks: 1,
    question: "If $P(A\\cap B) = 0.20, P(B\\cap C) = 0.15, P(A\\cap C) = 0.25$, and $P(A\\cap B\\cap C) = 0.1$, then the value of $P(\\text{exactly two of } A, B, C \\text{ occur})$ is ________.",
    answer: "0.3",
    solution: "$$P(\\text{exactly two}) = 0.20 + 0.15 + 0.25 - 3(0.1) = 0.3$$"
  },
  {
    id: 3045,
    displayId: "Q45",
    subject: "Probability",
    topic: "Basic Concept of Probability",
    type: "NAT",
    marks: 1,
    question: "If $P(A) = 0.25, P(B) = 0.25, P(C) = 0.3, P(A\\cap B) = 0.20, P(B\\cap C) = 0.15, P(A\\cap C) = 0.05$, and $P(A\\cap B\\cap C) = 0.1$, then the value of $P(\\text{exactly one of } A, B, C \\text{ occur})$ is ________.",
    answer: "0.3",
    solution: "$$P(\\text{exactly one}) = (0.25+0.25+0.3) - 2(0.20+0.15+0.05) + 3(0.1) = 0.80 - 0.80 + 0.3 = 0.3$$"
  }
];
