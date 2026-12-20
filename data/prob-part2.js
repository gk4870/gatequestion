window.PROB_PART2 = [
  {
    id: 3046,
    displayId: "Q46",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "MCQ",
    marks: 1,
    question: "Let $X$ and $Y$ be two events. Given that $P(X)=\\frac{1}{5}, P(Y)=\\frac{1}{3}$ and $P(X\\cap Y)=\\frac{1}{15}$, then the value of $P(X/Y) + P(Y/X)$ is",
    options: [
      { key: "a", text: "$\\frac{1}{8}$" },
      { key: "b", text: "$\\frac{1}{5}$" },
      { key: "c", text: "$\\frac{8}{15}$" },
      { key: "d", text: "$\\frac{1}{15}$" }
    ],
    answer: "c",
    solution: "$$P(X/Y) = \\frac{1/15}{1/3} = \\frac{1}{5}, \\quad P(Y/X) = \\frac{1/15}{1/5} = \\frac{1}{3}$$$$P(X/Y)+P(Y/X) = \\frac{1}{5}+\\frac{1}{3} = \\frac{8}{15}$$"
  },
  {
    id: 3047,
    displayId: "Q47",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "MCQ",
    marks: 1,
    question: "Given $P(A) = 0.5$ and $P(B) = 0.2$. If $A$ and $B$ are independent events then the values of $P(A/B)$ and $P(B/A)$ respectively are",
    options: [
      { key: "a", text: "$0.2, 0.5$" },
      { key: "b", text: "$0.5, 0.2$" },
      { key: "c", text: "$0.1, 0.05$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "For independent events: $P(A|B) = P(A) = 0.5$ and $P(B|A) = P(B) = 0.2$."
  },
  {
    id: 3048,
    displayId: "Q48",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "NAT",
    marks: 1,
    question: "The chance of a student passing an exam is 40%. The chance of a student passing the exam and getting above 75% marks in it is 8%. Given that a student passes the examination, the probability that the student gets above 75% is ________.",
    answer: "0.2",
    solution: "$$P(>75\\% \\mid \\text{pass}) = \\frac{0.08}{0.40} = 0.2$$"
  },
  {
    id: 3049,
    displayId: "Q49",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "MCQ",
    marks: 1,
    question: "A box contains 4 white balls and 4 red balls. In succession, two balls are randomly selected and removed from the box. Given that the first removed ball is white, the probability that the second removed ball is red is",
    options: [
      { key: "a", text: "$0.5$" },
      { key: "b", text: "$3/14$" },
      { key: "c", text: "$3/7$" },
      { key: "d", text: "$4/7$" }
    ],
    answer: "d",
    solution: "After removing 1 white ball, 7 balls remain (3 white, 4 red).$$P(R\\mid W) = \\frac{4}{7}$$"
  },
  {
    id: 3050,
    displayId: "Q50",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "MCQ",
    marks: 1,
    question: "A family has two children. Assuming that boys and girls are equally likely, what is the probability that the family has one boy and one girl given the first child is a boy?",
    options: [
      { key: "a", text: "$\\frac{1}{2}$" },
      { key: "b", text: "$\\frac{1}{3}$" },
      { key: "c", text: "$\\frac{2}{3}$" },
      { key: "d", text: "$\\frac{1}{4}$" }
    ],
    answer: "a",
    solution: "Reduced sample space $= \\{BB, BG\\}$. Favourable $= \\{BG\\}$. So $P = \\frac{1}{2}$."
  },
  {
    id: 3051,
    displayId: "Q51",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "MCQ",
    marks: 1,
    question: "A family has two children. Assuming that boys and girls are equally likely, what is the probability that the family has two girls, given that at least one is a girl?",
    options: [
      { key: "a", text: "$\\frac{1}{2}$" },
      { key: "b", text: "$\\frac{1}{3}$" },
      { key: "c", text: "$\\frac{2}{3}$" },
      { key: "d", text: "$\\frac{1}{4}$" }
    ],
    answer: "b",
    solution: "Reduced sample space $= \\{BG, GB, GG\\}$. Favourable $= \\{GG\\}$. So $P = \\frac{1}{3}$."
  },
  {
    id: 3052,
    displayId: "Q52",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "MCQ",
    marks: 1,
    question: "A family has two children. Assuming that boys and girls are equally likely, what is the probability that the family has two girls, given that the older one is a girl?",
    options: [
      { key: "a", text: "$\\frac{1}{2}$" },
      { key: "b", text: "$\\frac{1}{3}$" },
      { key: "c", text: "$\\frac{2}{3}$" },
      { key: "d", text: "$\\frac{1}{4}$" }
    ],
    answer: "a",
    solution: "Reduced sample space $= \\{GB, GG\\}$. Favourable $= \\{GG\\}$. So $P = \\frac{1}{2}$."
  },
  {
    id: 3053,
    displayId: "Q53",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "MCQ",
    marks: 1,
    question: "Two dice are thrown simultaneously and the sum of the numbers obtained is found to be 7. What is the probability that the number 3 has appeared at least once?",
    options: [
      { key: "a", text: "$\\frac{1}{2}$" },
      { key: "b", text: "$\\frac{1}{3}$" },
      { key: "c", text: "$\\frac{2}{3}$" },
      { key: "d", text: "$\\frac{1}{4}$" }
    ],
    answer: "b",
    solution: "Sum = 7: $B = \\{(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)\\}$ (6 pairs). Pairs containing 3: $\\{(3,4),(4,3)\\}$ (2 pairs).$$P(A|B) = \\frac{2}{6} = \\frac{1}{3}$$"
  },
  {
    id: 3054,
    displayId: "Q54",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "MCQ",
    marks: 1,
    question: "In a group of kids, if one is selected at random the probability that he/she likes oranges is $0.6$, the probability that he/she likes oranges and apples is $0.3$. If a kid who likes oranges is selected at random, what is the probability that he/she also likes apples?",
    options: [
      { key: "a", text: "$\\frac{1}{2}$" },
      { key: "b", text: "$\\frac{1}{3}$" },
      { key: "c", text: "$\\frac{2}{3}$" },
      { key: "d", text: "$\\frac{1}{4}$" }
    ],
    answer: "a",
    solution: "$$P(A|O) = \\frac{P(A\\cap O)}{P(O)} = \\frac{0.3}{0.6} = 0.5 = \\frac{1}{2}$$"
  },
  {
    id: 3055,
    displayId: "Q55",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "MCQ",
    marks: 1,
    question: "An urn contains 4 white, 6 black and 8 red balls. If 3 balls are drawn one by one without replacement, find the probability of getting all white balls.",
    options: [
      { key: "a", text: "$\\frac{5}{204}$" },
      { key: "b", text: "$\\frac{1}{204}$" },
      { key: "c", text: "$\\frac{13}{204}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "$$P = \\frac{4}{18}\\times\\frac{3}{17}\\times\\frac{2}{16} = \\frac{1}{204}$$"
  },
  {
    id: 3056,
    displayId: "Q56",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "NAT",
    marks: 1,
    question: "An urn contains 4 white, 3 black and 3 red balls. If 3 balls are drawn one by one with replacement, what is the probability of getting all white balls? ________ [Round off up to three decimal digits]",
    answer: "0.064",
    solution: "$$P = \\left(\\frac{4}{10}\\right)^3 = \\frac{64}{1000} = 0.064$$"
  },
  {
    id: 3057,
    displayId: "Q57",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "MCQ",
    marks: 1,
    question: "An urn contains 4 white, 3 black and 5 red balls. If four balls are drawn one by one without replacement, what is the probability of getting 1st ball white, 2nd ball black, 3rd ball red and 4th ball white?",
    options: [
      { key: "a", text: "$\\frac{1}{66}$" },
      { key: "b", text: "$0.024$" },
      { key: "c", text: "$\\frac{2}{99}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: "$$P = \\frac{4}{12}\\times\\frac{3}{11}\\times\\frac{5}{10}\\times\\frac{3}{9} = \\frac{1}{66}$$"
  },
  {
    id: 3058,
    displayId: "Q58",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "MCQ",
    marks: 1,
    question: "An urn contains 4 white, 3 black and 5 red balls. If four balls are drawn one by one with replacement, what is the probability of getting 1st ball white, 2nd ball black, 3rd ball red and 4th ball white?",
    options: [
      { key: "a", text: "$\\frac{1}{66}$" },
      { key: "b", text: "$0.024$" },
      { key: "c", text: "$\\frac{5}{432}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: "$$P = \\frac{4}{12}\\times\\frac{3}{12}\\times\\frac{5}{12}\\times\\frac{4}{12} = \\frac{5}{432}$$"
  },
  {
    id: 3059,
    displayId: "Q59",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "MSQ",
    marks: 2,
    question: "An urn contains 8 red and 5 white balls. Three balls are drawn at random without replacement. What is the probability that one ball is red and two balls are white?",
    options: [
      { key: "a", text: "$\\frac{\\binom{8}{1}\\times\\binom{5}{2}}{\\binom{13}{3}}$" },
      { key: "b", text: "$\\frac{\\binom{8}{1}\\times\\binom{5}{2}}{\\binom{13}{3}} \\times 2!$" },
      { key: "c", text: "$\\frac{\\binom{8}{1}\\times\\binom{5}{2}}{\\binom{13}{3}} \\times \\frac{3!}{2!}$" },
      { key: "d", text: "$\\left(\\frac{8}{13}\\right)\\times\\left(\\frac{5}{12}\\right)\\times\\left(\\frac{4}{11}\\right)\\times\\frac{3!}{2!}$" }
    ],
    answer: ["a", "d"],
    solution: "Without order: $\\frac{\\binom{8}{1}\\binom{5}{2}}{\\binom{13}{3}}$. With order: $\\frac{3!}{2!} P(RWW) = \\frac{3!}{2!}\\times\\frac{8}{13}\\times\\frac{5}{12}\\times\\frac{4}{11}$. Both **(a)** and **(d)** are equal and correct."
  },
  {
    id: 3060,
    displayId: "Q60",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "MCQ",
    marks: 1,
    question: "A survey of 100 people who bought either a mobile phone or a tablet from brand A or B:<br>• Brand A: 30 mobile, 20 tablet (Total 50)<br>• Brand B: 15 mobile, 35 tablet (Total 50)<br><br>If a person is selected at random, what is the probability that he/she bought a mobile phone given that he/she bought brand B?",
    options: [
      { key: "a", text: "$0.3$" },
      { key: "b", text: "$0.7$" },
      { key: "c", text: "$1/3$" },
      { key: "d", text: "$0.9$" }
    ],
    answer: "a",
    solution: "$$P(\\text{Mobile}\\mid B) = \\frac{15/100}{50/100} = 0.3$$"
  },
  {
    id: 3061,
    displayId: "Q61",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "MCQ",
    marks: 1,
    question: "A single card is drawn from a deck. What is the probability of selecting a King given that it is a red card?",
    options: [
      { key: "a", text: "$1/52$" },
      { key: "b", text: "$4/13$" },
      { key: "c", text: "$1/26$" },
      { key: "d", text: "$1/13$" }
    ],
    answer: "d",
    solution: "$$P(\\text{King}\\mid\\text{Red}) = \\frac{2/52}{26/52} = \\frac{2}{26} = \\frac{1}{13}$$"
  },
  {
    id: 3062,
    displayId: "Q62",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "NAT",
    marks: 1,
    question: "<em>Data:</em> Among 200 students, 120 play football, 50 play basketball and 20 play both.<br><br>If a student is selected at random, what is the probability that he/she plays football, given that he/she plays basketball? ________",
    answer: "0.4",
    solution: "$$P(F\\mid B) = \\frac{20}{50} = 0.4$$"
  },
  {
    id: 3063,
    displayId: "Q63",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q62):</em> Among 200 students, 120 play football, 50 play basketball and 20 play both.<br><br>What is the probability that a student plays basketball given that he/she plays football? ________",
    answer: "0.17",
    accept: ["0.17", "0.167", "1/6"],
    solution: "$$P(B\\mid F) = \\frac{20}{120} = \\frac{1}{6} \\approx 0.17$$"
  },
  {
    id: 3064,
    displayId: "Q64",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "NAT",
    marks: 2,
    question: "<em>Data (same as Q62):</em> Among 200 students, 120 play football, 50 play basketball and 20 play both.<br><br>What is the probability that a student plays football given that he plays one game only? ________",
    answer: "0.77",
    accept: ["0.77", "0.769", "10/13"],
    solution: "Football only $= 120-20 = 100$. Basketball only $= 50-20 = 30$. One game only $= 130$.$$P(F\\mid O) = \\frac{100}{130} = \\frac{10}{13} \\approx 0.77$$"
  },
  {
    id: 3065,
    displayId: "Q65",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "NAT",
    marks: 1,
    question: "The probability that a certain electronic component fails when first used is $0.25$. If it does not fail immediately, the probability that it lasts for one year is $0.96$. What is the probability that a new component will last for one year? ________",
    answer: "0.72",
    solution: "$$P = 0.25 \\times 0 + 0.75 \\times 0.96 = 0.72$$"
  },
  {
    id: 3066,
    displayId: "Q66",
    subject: "Probability",
    topic: "Conditional Probability",
    type: "MCQ",
    marks: 1,
    question: "If $E = E_1E_2E_3E_4E_5$ and $P(E_1)=\\frac{6}{10}$, $P(E_2/E_1)=\\frac{5}{9}$, $P\\left(\\frac{E_3}{E_1E_2}\\right)=\\frac{4}{8}$, $P\\left(\\frac{E_4}{E_1E_2E_3}\\right)=\\frac{3}{7}$, $P\\left(\\frac{E_5}{E_1E_2E_3E_4}\\right)=\\frac{2}{6}$, then what is the value of $P(E)$?",
    options: [
      { key: "a", text: "$\\frac{1}{42}$" },
      { key: "b", text: "$\\frac{1}{21}$" },
      { key: "c", text: "$\\frac{1}{14}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: "By chain rule:$$P(E) = \\frac{6}{10}\\times\\frac{5}{9}\\times\\frac{4}{8}\\times\\frac{3}{7}\\times\\frac{2}{6} = \\frac{1}{42}$$"
  },
  {
    id: 3067,
    displayId: "Q67",
    subject: "Probability",
    topic: "Total Probability & Bayes' Theorem",
    type: "MCQ",
    marks: 1,
    question: "A bag contains 4 red and 3 black balls. A second bag contains 2 red and 4 black balls. One bag is selected at random and one ball is drawn. What is the probability that the ball drawn is red?",
    options: [
      { key: "a", text: "$\\frac{23}{42}$" },
      { key: "b", text: "$\\frac{19}{42}$" },
      { key: "c", text: "$\\frac{7}{32}$" },
      { key: "d", text: "$\\frac{16}{39}$" }
    ],
    answer: "b",
    solution: "$$P(R) = \\frac{1}{2}\\left(\\frac{4}{7} + \\frac{2}{6}\\right) = \\frac{1}{2}\\cdot\\frac{19}{21} = \\frac{19}{42}$$"
  },
  {
    id: 3068,
    displayId: "Q68",
    subject: "Probability",
    topic: "Total Probability & Bayes' Theorem",
    type: "NAT",
    marks: 1,
    question: "A person has undertaken a mining job. The probabilities of completion on time with and without rain are $0.42$ and $0.90$ respectively. If the probability that it will rain is $0.45$, what is the probability that the mining job will be completed on time? ________ [up to 3 decimal digits]",
    answer: "0.684",
    solution: "$$P(A) = (0.45)(0.42) + (0.55)(0.90) = 0.189 + 0.495 = 0.684$$"
  },
  {
    id: 3069,
    displayId: "Q69",
    subject: "Probability",
    topic: "Total Probability & Bayes' Theorem",
    type: "NAT",
    marks: 1,
    question: "<em>Data:</em> Three bags each contain 100 marbles:<br>• Bag 1: 75 red, 25 blue<br>• Bag 2: 60 red, 40 blue<br>• Bag 3: 45 red, 55 blue<br>One bag is chosen at random and one marble is picked. What is the probability that the chosen marble is red? ________",
    answer: "0.6",
    solution: "$$P(R) = \\frac{1}{3}(0.75 + 0.60 + 0.45) = \\frac{1.80}{3} = 0.60$$"
  },
  {
    id: 3070,
    displayId: "Q70",
    subject: "Probability",
    topic: "Total Probability & Bayes' Theorem",
    type: "MCQ",
    marks: 1,
    question: "<em>Data (same as Q69):</em> Bag 1 (75R, 25B), Bag 2 (60R, 40B), Bag 3 (45R, 55B). Given that the selected marble is red, what is the probability that it is from bag 2?",
    options: [
      { key: "a", text: "$3/4$" },
      { key: "b", text: "$3/5$" },
      { key: "c", text: "$4/5$" },
      { key: "d", text: "$1/3$" }
    ],
    answer: "d",
    solution: "$$P(B_2\\mid R) = \\frac{\\frac{1}{3}\\times 0.6}{0.6} = \\frac{1}{3}$$"
  },
  {
    id: 3071,
    displayId: "Q71",
    subject: "Probability",
    topic: "Total Probability & Bayes' Theorem",
    type: "NAT",
    marks: 1,
    question: "Three groups $A, B, C$ are contesting for positions on the Board of Directors with winning probabilities $0.1, 0.4, 0.5$ respectively. Probabilities of introducing a new product if $A, B, C$ win are $0.8, 0.7, 0.6$ respectively. What is the probability that a new product will be introduced? ________",
    answer: "0.66",
    solution: "$$P = (0.1)(0.8) + (0.4)(0.7) + (0.5)(0.6) = 0.08 + 0.28 + 0.30 = 0.66$$"
  },
  {
    id: 3072,
    displayId: "Q72",
    subject: "Probability",
    topic: "Total Probability & Bayes' Theorem",
    type: "NAT",
    marks: 1,
    question: "<em>Data:</em> Four boxes: $B_1$ (2000 items, 10% defective), $B_2$ (1500 items, 15% defective), $B_3$ (1000 items, 20% defective), $B_4$ (500 items, 25% defective). One box is selected at random and one item is removed.<br><br>What is the probability that the selected item is defective? ________ [Round off up to three decimal digits]",
    answer: "0.175",
    solution: "$$P(D) = 0.25(0.10 + 0.15 + 0.20 + 0.25) = 0.25(0.70) = 0.175$$"
  },
  {
    id: 3073,
    displayId: "Q73",
    subject: "Probability",
    topic: "Total Probability & Bayes' Theorem",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q72):</em> If the selected item is defective, what is the probability that it is from box $B_3$? ________ [Round off up to three decimal digits]",
    answer: "0.286",
    solution: "$$P(B_3\\mid D) = \\frac{0.25\\times 0.20}{0.175} = \\frac{2}{7} \\approx 0.286$$"
  },
  {
    id: 3074,
    displayId: "Q74",
    subject: "Probability",
    topic: "Total Probability & Bayes' Theorem",
    type: "NAT",
    marks: 1,
    question: "<em>Data:</em> Three machines $A, B, C$ produce 25%, 30% and 45% items respectively, with defective rates 2%, 3% and 5% respectively.<br><br>What is the probability that a randomly selected item is defective? ________ [Round off up to four decimal digits]",
    answer: "0.0365",
    solution: "$$P(D) = 0.25(0.02) + 0.30(0.03) + 0.45(0.05) = 0.0050 + 0.0090 + 0.0225 = 0.0365$$"
  },
  {
    id: 3075,
    displayId: "Q75",
    subject: "Probability",
    topic: "Total Probability & Bayes' Theorem",
    type: "NAT",
    marks: 2,
    question: "<em>Data (same as Q74):</em> If the selected item is defective, what is the probability that it is produced by machine $A$ or machine $C$? ________ [Round off up to four decimal digits]",
    answer: "0.7534",
    solution: "$$P(A\\cup C\\mid D) = \\frac{0.0050 + 0.0225}{0.0365} = \\frac{0.0275}{0.0365} \\approx 0.7534$$"
  },
  {
    id: 3076,
    displayId: "Q76",
    subject: "Probability",
    topic: "Total Probability & Bayes' Theorem",
    type: "NAT",
    marks: 1,
    question: "<em>Data:</em> Machine A makes 2000 components (faulty prob. $0.05$). Machine B makes 3000 components (faulty prob. $0.04$).<br><br>If a component is chosen randomly, what is the probability that it is faulty? ________ [Round off up to three decimal digits]",
    answer: "0.044",
    solution: "$$P(F) = \\frac{2000}{5000}(0.05) + \\frac{3000}{5000}(0.04) = 0.4(0.05) + 0.6(0.04) = 0.044$$"
  },
  {
    id: 3077,
    displayId: "Q77",
    subject: "Probability",
    topic: "Total Probability & Bayes' Theorem",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q76):</em> If a randomly chosen component is faulty, what is the probability that it was produced by machine A? ________",
    answer: "0.45",
    accept: ["0.45", "0.455", "5/11"],
    solution: "$$P(A\\mid F) = \\frac{0.020}{0.044} = \\frac{5}{11} = 0.4545\\dots \\approx 0.45$$"
  },
  {
    id: 3078,
    displayId: "Q78",
    subject: "Probability",
    topic: "Total Probability & Bayes' Theorem",
    type: "MCQ",
    marks: 1,
    question: "<em>Data:</em> Survey of 1000 drivers:<br>• Red car: 25 ticket, 125 no ticket (Total 150)<br>• Not red car: 175 ticket, 675 no ticket (Total 850)<br><br>What is the probability that a randomly chosen person has a speeding ticket given they have a red car?",
    options: [
      { key: "a", text: "$\\frac{1}{6}$" },
      { key: "b", text: "$\\frac{1}{8}$" },
      { key: "c", text: "$\\frac{1}{10}$" },
      { key: "d", text: "$\\frac{1}{7}$" }
    ],
    answer: "a",
    solution: "$$P(\\text{Ticket}\\mid\\text{Red}) = \\frac{25}{150} = \\frac{1}{6}$$"
  },
  {
    id: 3079,
    displayId: "Q79",
    subject: "Probability",
    topic: "Total Probability & Bayes' Theorem",
    type: "MCQ",
    marks: 1,
    question: "<em>Data (same as Q78):</em> What is the probability that a randomly chosen person has a red car given they have a speeding ticket?",
    options: [
      { key: "a", text: "$\\frac{1}{6}$" },
      { key: "b", text: "$\\frac{1}{8}$" },
      { key: "c", text: "$\\frac{1}{10}$" },
      { key: "d", text: "$\\frac{1}{7}$" }
    ],
    answer: "b",
    solution: "$$P(\\text{Red}\\mid\\text{Ticket}) = \\frac{25}{200} = \\frac{1}{8}$$"
  },
  {
    id: 3080,
    displayId: "Q80",
    subject: "Probability",
    topic: "Total Probability & Bayes' Theorem",
    type: "NAT",
    marks: 1,
    question: "<em>Data:</em> Home pregnancy test results (Total 150):<br>• Pregnant: 80 positive, 10 negative (Total 90)<br>• Not Pregnant: 20 positive, 40 negative (Total 60)<br><br>What is the value of $P(\\text{not pregnant} \\mid \\text{positive test result})$? ________",
    answer: "0.2",
    solution: "$$P(\\text{Not Pregnant}\\mid +) = \\frac{20}{100} = 0.2$$"
  },
  {
    id: 3081,
    displayId: "Q81",
    subject: "Probability",
    topic: "Total Probability & Bayes' Theorem",
    type: "MCQ",
    marks: 1,
    question: "<em>Data (same as Q80):</em> What is the value of $P(\\text{positive test result} \\mid \\text{not pregnant})$?",
    options: [
      { key: "a", text: "$\\frac{8}{9}$" },
      { key: "b", text: "$\\frac{2}{3}$" },
      { key: "c", text: "$\\frac{1}{3}$" },
      { key: "d", text: "$\\frac{1}{5}$" }
    ],
    answer: "c",
    solution: "$$P(+\\mid\\text{Not Pregnant}) = \\frac{20}{60} = \\frac{1}{3}$$"
  }
];
