window.PROB_PART4 = [
  {
    id: 3114,
    displayId: "Q114",
    subject: "Probability",
    topic: "Binomial Distribution",
    type: "NAT",
    marks: 1,
    question: "Let a discrete random variable $X \\sim \\text{Bin}(9, 0.5)$. What is the value of mean of $X$? ________",
    answer: "4.5",
    solution: "$$E(X) = np = 9 \\times 0.5 = 4.5$$"
  },
  {
    id: 3115,
    displayId: "Q115",
    subject: "Probability",
    topic: "Binomial Distribution",
    type: "NAT",
    marks: 1,
    question: "Let a discrete random variable $X \\sim \\text{Bin}(15, 0.4)$. What is the value of variance of $X$? ________",
    answer: "3.6",
    solution: "$$V(X) = npq = 15 \\times 0.4 \\times 0.6 = 3.6$$"
  },
  {
    id: 3116,
    displayId: "Q116",
    subject: "Probability",
    topic: "Binomial Distribution",
    type: "NAT",
    marks: 1,
    question: "Let a discrete random variable $X \\sim \\text{Bin}(15000, 0.4)$. What is the value of standard deviation of $X$? ________",
    answer: "60",
    solution: "$$V(X) = 15000 \\times 0.4 \\times 0.6 = 3600 \\implies SD(X) = \\sqrt{3600} = 60$$"
  },
  {
    id: 3117,
    displayId: "Q117",
    subject: "Probability",
    topic: "Binomial Distribution",
    type: "MSQ",
    marks: 1,
    question: "Let a discrete random variable $X \\sim \\text{Bin}(9, 0.5)$. What will be the value(s) of Mode of $X$?",
    options: [
      { key: "a", text: "3" },
      { key: "b", text: "4" },
      { key: "c", text: "5" },
      { key: "d", text: "6" }
    ],
    answer: ["b", "c"],
    solution: "$(n+1)p = 10 \\times 0.5 = 5$ (an integer). So binomial distribution is bimodal with modes $4$ and $5$."
  },
  {
    id: 3118,
    displayId: "Q118",
    subject: "Probability",
    topic: "Binomial Distribution",
    type: "MSQ",
    marks: 1,
    question: "Let a discrete random variable $X \\sim \\text{Bin}(16, 0.25)$. What will be the value(s) of Mode of $X$?",
    options: [
      { key: "a", text: "3" },
      { key: "b", text: "4" },
      { key: "c", text: "5" },
      { key: "d", text: "6" }
    ],
    answer: ["b"],
    solution: "$(n+1)p = 17 \\times 0.25 = 4.25$ (not an integer). Mode $= \\lfloor 4.25 \\rfloor = 4$."
  },
  {
    id: 3119,
    displayId: "Q119",
    subject: "Probability",
    topic: "Binomial Distribution",
    type: "NAT",
    marks: 1,
    question: "A binomial random variable $X$ has mean $4$ and variance $3$. What is the value of $n$? ________",
    answer: "16",
    solution: "$np = 4, npq = 3 \\implies q = 3/4, p = 1/4 \\implies n = 4 / (1/4) = 16$."
  },
  {
    id: 3120,
    displayId: "Q120",
    subject: "Probability",
    topic: "Binomial Distribution",
    type: "NAT",
    marks: 2,
    question: "If the sum of mean and variance of a binomial distribution is $144$ for $400$ trials, what is the product of their mean and variance? ________",
    answer: "5120",
    solution: "$np + npq = 144 \\implies 400p(2-p) = 144 \\implies p(2-p) = 0.36 \\implies p^2 - 2p + 0.36 = 0 \\implies p = 0.2$ (since $p \\le 1$).<br>Mean $= 400(0.2) = 80$, Variance $= 80(0.8) = 64$. Product $= 80 \\times 64 = 5120$."
  },
  {
    id: 3121,
    displayId: "Q121",
    subject: "Probability",
    topic: "Binomial Distribution",
    type: "NAT",
    marks: 1,
    question: "15 unbiased dice are thrown. What is the probability of getting exactly two sixes? ________ [Round off up to four decimal digits]",
    answer: "0.2726",
    solution: "$$P(X=2) = \\binom{15}{2}\\left(\\frac{1}{6}\\right)^2\\left(\\frac{5}{6}\\right)^{13} \\approx 0.2726$$"
  },
  {
    id: 3122,
    displayId: "Q122",
    subject: "Probability",
    topic: "Binomial Distribution",
    type: "NAT",
    marks: 1,
    question: "120 fair dice are thrown. How many are expected to fall 6? ________",
    answer: "20",
    solution: "$$E(X) = np = 120 \\times \\frac{1}{6} = 20$$"
  },
  {
    id: 3123,
    displayId: "Q123",
    subject: "Probability",
    topic: "Binomial Distribution",
    type: "NAT",
    marks: 1,
    question: "108 fair dice are thrown. What is the variance in the number of 6's? ________",
    answer: "15",
    solution: "$$V(X) = npq = 108 \\times \\frac{1}{6} \\times \\frac{5}{6} = 15$$"
  },
  {
    id: 3124,
    displayId: "Q124",
    subject: "Probability",
    topic: "Binomial Distribution",
    type: "NAT",
    marks: 1,
    question: "Hospital records show that of patients suffering from a certain disease, 75% die of it. What is the probability that of 6 randomly selected patients, 4 will recover? ________ [Round off up to three decimal digits]",
    answer: "0.033",
    solution: "$n=6, p=0.25, q=0.75$.$$P(X=4) = \\binom{6}{4}(0.25)^4(0.75)^2 = 0.03296 \\approx 0.033$$"
  },
  {
    id: 3125,
    displayId: "Q125",
    subject: "Probability",
    topic: "Binomial Distribution",
    type: "NAT",
    marks: 1,
    question: "In the old days, there was a probability of $0.8$ of success in any attempt to make a telephone call. What is the probability of having 7 successes in 10 attempts? ________ [Round off up to three decimal digits]",
    answer: "0.201",
    solution: "$$P(X=7) = \\binom{10}{7}(0.8)^7(0.2)^3 = 0.20133 \\approx 0.201$$"
  },
  {
    id: 3126,
    displayId: "Q126",
    subject: "Probability",
    topic: "Binomial Distribution",
    type: "NAT",
    marks: 1,
    question: "A box contains 20 screws, 3 of which are defective. Two screws are drawn at random with replacement. The probability that none of the two screws is defective will be ________ [Round off up to four decimal digits]",
    answer: "0.7225",
    solution: "$$P(X=0) = \\left(\\frac{17}{20}\\right)^2 = (0.85)^2 = 0.7225$$"
  },
  {
    id: 3127,
    displayId: "Q127",
    subject: "Probability",
    topic: "Binomial Distribution",
    type: "NAT",
    marks: 1,
    question: "A lot has 20% defective items. Eight items are chosen randomly from this lot. The probability that exactly two of the chosen items are defective is ________ [Round off up to four decimal digits]",
    answer: "0.2936",
    solution: "$$P(X=2) = \\binom{8}{2}(0.2)^2(0.8)^6 = 0.2936$$"
  },
  {
    id: 3128,
    displayId: "Q128",
    subject: "Probability",
    topic: "Hypergeometric Distribution",
    type: "MCQ",
    marks: 1,
    question: "A box contains 40 defective items and 60 non-defective items. If two items are selected at random without replacement, what will be the probability that both items are defective?",
    options: [
      { key: "a", text: "$\\frac{2}{3}$" },
      { key: "b", text: "$\\frac{26}{165}$" },
      { key: "c", text: "$\\frac{98}{495}$" },
      { key: "d", text: "$\\frac{40}{99}$" }
    ],
    answer: "b",
    solution: "$$P(X=2) = \\frac{\\binom{40}{2}\\binom{60}{0}}{\\binom{100}{2}} = \\frac{40\\times 39}{100\\times 99} = \\frac{26}{165}$$(Note: PDF option b had a minor print typo `26/265`; its solution derives `26/165`.)"
  },
  {
    id: 3129,
    displayId: "Q129",
    subject: "Probability",
    topic: "Hypergeometric Distribution",
    type: "MCQ",
    marks: 1,
    question: "From a pack of regular playing cards, two cards are drawn at random. What is the probability that both cards will be Queens, if the first card is not replaced?",
    options: [
      { key: "a", text: "$\\frac{1}{26}$" },
      { key: "b", text: "$\\frac{1}{52}$" },
      { key: "c", text: "$\\frac{1}{169}$" },
      { key: "d", text: "$\\frac{1}{221}$" }
    ],
    answer: "d",
    solution: "$$P = \\frac{4}{52} \\times \\frac{3}{51} = \\frac{1}{221}$$"
  },
  {
    id: 3130,
    displayId: "Q130",
    subject: "Probability",
    topic: "Hypergeometric Distribution",
    type: "NAT",
    marks: 1,
    question: "A box contains 4 red balls and 6 black balls. Three balls are selected randomly without replacement. The probability that the selected set contains one black ball and two red balls is ________.",
    answer: "0.3",
    solution: "$$P = \\frac{\\binom{6}{1}\\binom{4}{2}}{\\binom{10}{3}} = \\frac{6\\times 6}{120} = 0.3$$"
  },
  {
    id: 3131,
    displayId: "Q131",
    subject: "Probability",
    topic: "Hypergeometric Distribution",
    type: "MCQ",
    marks: 1,
    question: "<em>Data:</em> From a lot of 9 items containing 2 defective items, a sample of 4 items is selected without replacement. Let $X$ denote the number of defective items in the sample.<br><br>What is the value of $P(X < 2)$?",
    options: [
      { key: "a", text: "$\\frac{5}{18}$" },
      { key: "b", text: "$\\frac{15}{18}$" },
      { key: "c", text: "$\\frac{5}{9}$" },
      { key: "d", text: "$1$" }
    ],
    answer: "b",
    solution: "$P(X=0) = \\frac{35}{126} = \\frac{5}{18}$, $P(X=1) = \\frac{70}{126} = \\frac{5}{9} = \\frac{10}{18}$.$$P(X<2) = \\frac{5}{18}+\\frac{10}{18} = \\frac{15}{18}$$"
  },
  {
    id: 3132,
    displayId: "Q132",
    subject: "Probability",
    topic: "Hypergeometric Distribution",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q131):</em> What is the value of $E(9X + 2)$? ________",
    answer: "10",
    solution: "$E(X) = n\\frac{K}{N} = 4\\cdot\\frac{2}{9} = \\frac{8}{9}$.$$E(9X+2) = 9\\left(\\frac{8}{9}\\right)+2 = 10$$"
  },
  {
    id: 3133,
    displayId: "Q133",
    subject: "Probability",
    topic: "Hypergeometric Distribution",
    type: "NAT",
    marks: 2,
    question: "<em>Data (same as Q131):</em> What is the value of $V(9X + 5)$? ________",
    answer: "35",
    solution: "$$V(X) = n\\frac{K}{N}\\left(1-\\frac{K}{N}\\right)\\frac{N-n}{N-1} = 4\\cdot\\frac{2}{9}\\cdot\\frac{7}{9}\\cdot\\frac{5}{8} = \\frac{35}{81}$$$$V(9X+5) = 81V(X) = 35$$"
  },
  {
    id: 3134,
    displayId: "Q134",
    subject: "Probability",
    topic: "Hypergeometric Distribution",
    type: "MCQ",
    marks: 1,
    question: "<em>Data (same as Q131):</em> What is the value of CDF $F(X = 1.725)$?",
    options: [
      { key: "a", text: "$\\frac{5}{18}$" },
      { key: "b", text: "$\\frac{15}{18}$" },
      { key: "c", text: "$\\frac{5}{9}$" },
      { key: "d", text: "$1$" }
    ],
    answer: "b",
    solution: "$$F(1.725) = P(X \\le 1.725) = P(X=0)+P(X=1) = \\frac{15}{18}$$"
  },
  {
    id: 3135,
    displayId: "Q135",
    subject: "Probability",
    topic: "Hypergeometric Distribution",
    type: "MCQ",
    marks: 1,
    question: "<em>Data:</em> An urn consists of 20 red and 30 green balls. We choose 10 balls at random without replacement.<br><br>What is the probability that there will be exactly 4 red balls among the chosen balls?",
    options: [
      { key: "a", text: "$\\frac{\\binom{20}{4}}{\\binom{50}{10}}$" },
      { key: "b", text: "$\\frac{20}{50}$" },
      { key: "c", text: "$\\frac{\\binom{20}{4}\\times\\binom{30}{6}}{\\binom{50}{10}}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: "$$P(X=4) = \\frac{\\binom{20}{4}\\times\\binom{30}{6}}{\\binom{50}{10}}$$"
  },
  {
    id: 3136,
    displayId: "Q136",
    subject: "Probability",
    topic: "Hypergeometric Distribution",
    type: "MCQ",
    marks: 2,
    question: "<em>Data (same as Q135):</em> Given that there are at least 3 red balls among the chosen balls, what is the probability that there are exactly 4 red balls?",
    options: [
      { key: "a", text: "$\\frac{\\binom{20}{4}}{\\binom{50}{10}}$" },
      { key: "b", text: "$\\frac{20}{50}$" },
      { key: "c", text: "$\\frac{\\binom{20}{4}\\times\\binom{30}{6}}{\\binom{50}{10}}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "d",
    solution: "$$P(X=4 \\mid X\\ge 3) = \\frac{P(X=4)}{\\sum_{k=3}^{10} P(X=k)}$$This does not match options (a)–(c), so **None of these**."
  },
  {
    id: 3137,
    displayId: "Q137",
    subject: "Probability",
    topic: "Hypergeometric Distribution",
    type: "MCQ",
    marks: 1,
    question: "A box contains 10 bulbs, of which just three are defective. If a random sample of five bulbs is drawn (without replacement), what is the probability that the sample contains exactly one defective bulb?",
    options: [
      { key: "a", text: "$\\frac{5}{12}$" },
      { key: "b", text: "$\\frac{7}{12}$" },
      { key: "c", text: "$\\frac{3}{14}$" },
      { key: "d", text: "$\\frac{1}{12}$" }
    ],
    answer: "a",
    solution: "$$P(X=1) = \\frac{\\binom{3}{1}\\binom{7}{4}}{\\binom{10}{5}} = \\frac{3\\times 35}{252} = \\frac{5}{12}$$"
  },
  {
    id: 3138,
    displayId: "Q138",
    subject: "Probability",
    topic: "Poisson Distribution",
    type: "MCQ",
    marks: 1,
    question: "Consider a Poisson distribution. If the mean for this distribution is $k^2$, the standard deviation is given by",
    options: [
      { key: "a", text: "$\\sqrt{k}$" },
      { key: "b", text: "$k$" },
      { key: "c", text: "$k^2$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "For Poisson distribution, Variance $= \\text{Mean} = k^2$. Thus $SD = \\sqrt{k^2} = k$."
  },
  {
    id: 3139,
    displayId: "Q139",
    subject: "Probability",
    topic: "Poisson Distribution",
    type: "MCQ",
    marks: 1,
    question: "Let $X$ be a Poisson distributed random variable. If $E(2X^2 - 2) = 58$, then what is the value of $E(X)$?",
    options: [
      { key: "a", text: "$5$" },
      { key: "b", text: "$-6$" },
      { key: "c", text: "Both a & b" },
      { key: "d", text: "$6, -5$" }
    ],
    answer: "a",
    solution: "$2E(X^2) - 2 = 58 \\implies E(X^2) = 30$.<br>Since $E(X^2) = \\lambda^2 + \\lambda = 30 \\implies \\lambda^2 + \\lambda - 30 = 0 \\implies (\\lambda+6)(\\lambda-5)=0$.<br>Since $\\lambda > 0$, $E(X) = \\lambda = 5$."
  },
  {
    id: 3140,
    displayId: "Q140",
    subject: "Probability",
    topic: "Poisson Distribution",
    type: "MCQ",
    marks: 1,
    question: "The number of accidents occurring in a plant in a month follows Poisson distribution with mean $4$. The probability of occurrence of less than 3 accidents during a randomly selected month is",
    options: [
      { key: "a", text: "$\\frac{32}{3e^4}$" },
      { key: "b", text: "$\\frac{21}{e^4}$" },
      { key: "c", text: "$\\frac{13}{e^4}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: "$$P(X < 3) = e^{-4}\\left(\\frac{4^0}{0!} + \\frac{4^1}{1!} + \\frac{4^2}{2!}\\right) = e^{-4}(1+4+8) = \\frac{13}{e^4}$$"
  },
  {
    id: 3141,
    displayId: "Q141",
    subject: "Probability",
    topic: "Poisson Distribution",
    type: "MCQ",
    marks: 1,
    question: "A certain company sells tractors which fail at a rate of $5$ out of $10000$. If $2000$ tractors are purchased, what is the probability of 3 of them failing within the first year?",
    options: [
      { key: "a", text: "$\\frac{1}{48\\sqrt{e}}$" },
      { key: "b", text: "$\\frac{1}{8\\sqrt{e}}$" },
      { key: "c", text: "$\\frac{1}{6\\sqrt{e}}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "d",
    solution: "$\\lambda = np = 2000 \\times \\frac{5}{10000} = 1$.$$P(X=3) = \\frac{e^{-1}\\cdot 1^3}{3!} = \\frac{1}{6e}$$"
  },
  {
    id: 3142,
    displayId: "Q142",
    subject: "Probability",
    topic: "Poisson Distribution",
    type: "MCQ",
    marks: 1,
    question: "Suppose $p$ is the number of cars per minute passing through a road junction between 4 pm and 5 pm, following a Poisson distribution with variance $3$. What is the probability of observing 3 cars during any given minute?",
    options: [
      { key: "a", text: "$\\frac{9}{e^3}$" },
      { key: "b", text: "$\\frac{9}{2e^3}$" },
      { key: "c", text: "$\\frac{27}{e^3}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "$\\lambda = \\text{Variance} = 3$.$$P(X=3) = \\frac{e^{-3}\\cdot 3^3}{3!} = \\frac{27}{6e^3} = \\frac{9}{2e^3}$$"
  },
  {
    id: 3143,
    displayId: "Q143",
    subject: "Probability",
    topic: "Geometric Distribution",
    type: "MCQ",
    marks: 1,
    question: "If your chance of winning any given game of blackjack is $0.24$, what is the mean of the random variable $Y$ representing the number of games needed until your first win?",
    options: [
      { key: "a", text: "$4.17$" },
      { key: "b", text: "$17.36$" },
      { key: "c", text: "$13.19$" },
      { key: "d", text: "$2.37$" }
    ],
    answer: "a",
    solution: "$$E(Y) = \\frac{1}{p} = \\frac{1}{0.24} \\approx 4.17$$"
  },
  {
    id: 3144,
    displayId: "Q144",
    subject: "Probability",
    topic: "Geometric Distribution",
    type: "MCQ",
    marks: 1,
    question: "Chris' home basketball team has a $0.33$ probability of winning any given game. What is the probability that they don't win their first game of the season until after the 7th game?",
    options: [
      { key: "a", text: "$0.03$" },
      { key: "b", text: "$0.06$" },
      { key: "c", text: "$0.12$" },
      { key: "d", text: "$0.23$" }
    ],
    answer: "b",
    solution: "Following the PDF solution: $(1 - 0.33)^7 = 0.67^7 \\approx 0.06$."
  },
  {
    id: 3145,
    displayId: "Q145",
    subject: "Probability",
    topic: "Geometric Distribution",
    type: "MCQ",
    marks: 1,
    question: "Max determines that 3 out of every 75 lightbulbs are defective. What is the probability that Max finds the first faulty lightbulb on the 6th one tested?",
    options: [
      { key: "a", text: "$\\left(\\frac{1}{25}\\right)^6$" },
      { key: "b", text: "$\\left(\\frac{24}{25}\\right)^6$" },
      { key: "c", text: "$\\left(\\frac{1}{25}\\right)^6 \\times (24)^5$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: "$p = \\frac{3}{75} = \\frac{1}{25}$, $q = \\frac{24}{25}$.$$P(X=6) = q^5 p = \\left(\\frac{24}{25}\\right)^5\\left(\\frac{1}{25}\\right) = \\left(\\frac{1}{25}\\right)^6 \\times 24^5$$"
  },
  {
    id: 3146,
    displayId: "Q146",
    subject: "Probability",
    topic: "Geometric Distribution",
    type: "NAT",
    marks: 1,
    question: "When throwing a fair die, what is the expected value of the number of throws needed to get a 5? ________",
    answer: "6",
    solution: "$$E(X) = \\frac{1}{p} = \\frac{1}{1/6} = 6$$"
  },
  {
    id: 3147,
    displayId: "Q147",
    subject: "Probability",
    topic: "Geometric Distribution",
    type: "MCQ",
    marks: 1,
    question: "<em>Data:</em> Toss a biased coin ($P(H)=0.6$) independently until the first head appears. Let $X$ be the number of required trials.<br><br>What is the probability that at least 5 tosses are required to get the first head?",
    options: [
      { key: "a", text: "$0.0256$" },
      { key: "b", text: "$0.01536$" },
      { key: "c", text: "$0.07776$" },
      { key: "d", text: "$0.05184$" }
    ],
    answer: "a",
    solution: "$$P(X \\ge 5) = q^4 = (0.4)^4 = 0.0256$$"
  },
  {
    id: 3148,
    displayId: "Q148",
    subject: "Probability",
    topic: "Geometric Distribution",
    type: "NAT",
    marks: 2,
    question: "<em>Data (same as Q147):</em> What is the value of $E(X^2 + 2X + 3)$? ________",
    answer: "10.22",
    solution: "$p=0.6, q=0.4$. $E(X) = \\frac{1}{0.6} = \\frac{5}{3} \\approx 1.6667$.<br>$V(X) = \\frac{q}{p^2} = \\frac{0.4}{0.36} = \\frac{10}{9} \\approx 1.1111$.<br>$E(X^2) = V(X) + (E(X))^2 = \\frac{10}{9} + \\frac{25}{9} = \\frac{35}{9} \\approx 3.8889$.$$E(X^2+2X+3) = \\frac{35}{9} + \\frac{10}{3} + 3 = \\frac{92}{9} \\approx 10.22$$"
  },
  {
    id: 3149,
    displayId: "Q149",
    subject: "Probability",
    topic: "Geometric Distribution",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q147):</em> What is the value of $V(2X + 3)$? ________",
    answer: "4.44",
    solution: "$$V(2X+3) = 4V(X) = 4\\times\\frac{10}{9} = \\frac{40}{9} \\approx 4.44$$"
  },
  {
    id: 3150,
    displayId: "Q150",
    subject: "Probability",
    topic: "Geometric Distribution",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q147):</em> If we toss four times, what is the probability that a head didn't appear until after the 4th toss? ________ [up to 4 decimal digits]",
    answer: "0.0256",
    solution: "$$P(\\text{4 tails}) = (0.4)^4 = 0.0256$$"
  },
  {
    id: 3151,
    displayId: "Q151",
    subject: "Probability",
    topic: "Negative Binomial Distribution",
    type: "NAT",
    marks: 1,
    question: "<em>Data:</em> Toss a biased coin ($P(H)=0.75$) independently. Let $X$ be the number of trials required to get the 4th head.<br><br>On an average how many tosses are required to get the 3rd head? ________",
    answer: "4",
    solution: "$$E = \\frac{r}{p} = \\frac{3}{0.75} = 4$$"
  },
  {
    id: 3152,
    displayId: "Q152",
    subject: "Probability",
    topic: "Negative Binomial Distribution",
    type: "NAT",
    marks: 2,
    question: "<em>Data (same as Q151):</em> What is the probability that the 4th head will come at the 6th toss? ________ [up to 3 decimal digits]",
    answer: "0.198",
    solution: "$$P(X=6) = \\binom{6-1}{4-1}p^4 q^2 = \\binom{5}{3}(0.75)^4(0.25)^2 = 10\\cdot\\frac{81}{256}\\cdot\\frac{1}{16} \\approx 0.198$$"
  },
  {
    id: 3153,
    displayId: "Q153",
    subject: "Probability",
    topic: "Negative Binomial Distribution",
    type: "MCQ",
    marks: 1,
    question: "<em>Data (same as Q151):</em> What is the value of $V(2X + 3)$?",
    options: [
      { key: "a", text: "$\\frac{16}{9}$" },
      { key: "b", text: "$\\frac{64}{9}$" },
      { key: "c", text: "$\\frac{4}{3}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: "$r=4, p=0.75, q=0.25$.$$V(2X+3) = 4V(X) = 4\\cdot\\frac{rq}{p^2} = 4\\cdot\\frac{4\\times 0.25}{0.75^2} = \\frac{64}{9}$$"
  },
  {
    id: 3154,
    displayId: "Q154",
    subject: "Probability",
    topic: "Discrete Uniform Distribution",
    type: "NAT",
    marks: 1,
    question: "<em>Data:</em> $X \\sim \\text{Discrete Uniform}[1, 10]$ with range $\\{1,2,\\dots,10\\}$.<br><br>What is the value of $P(X < 4)$? ________",
    answer: "0.3",
    solution: "$P(X < 4) = P(1)+P(2)+P(3) = \\frac{3}{10} = 0.3$."
  },
  {
    id: 3155,
    displayId: "Q155",
    subject: "Probability",
    topic: "Discrete Uniform Distribution",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q154):</em> What is the value of $E(12X + 4)$? ________",
    answer: "70",
    solution: "$E(X) = \\frac{1+10}{2} = 5.5$. $E(12X+4) = 12(5.5)+4 = 70$."
  },
  {
    id: 3156,
    displayId: "Q156",
    subject: "Probability",
    topic: "Discrete Uniform Distribution",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q154):</em> What is the value of $V(6X - 4)$? ________",
    answer: "297",
    solution: "$$V(X) = \\frac{n^2-1}{12} = \\frac{100-1}{12} = \\frac{33}{4} \\implies V(6X-4) = 36\\cdot\\frac{33}{4} = 297$$"
  },
  {
    id: 3157,
    displayId: "Q157",
    subject: "Probability",
    topic: "Continuous Uniform Distribution",
    type: "NAT",
    marks: 1,
    question: "<em>Data:</em> $X \\sim \\text{Continuous Uniform}[1, 15]$.<br><br>What is the value of $P(X \\le 8)$? ________",
    answer: "0.5",
    solution: "$$P(X \\le 8) = \\frac{8-1}{15-1} = \\frac{7}{14} = 0.5$$"
  },
  {
    id: 3158,
    displayId: "Q158",
    subject: "Probability",
    topic: "Continuous Uniform Distribution",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q157):</em> What is the value of $E(12X + 4)$? ________",
    answer: "100",
    solution: "$E(X) = \\frac{1+15}{2} = 8$. $E(12X+4) = 12(8)+4 = 100$."
  },
  {
    id: 3159,
    displayId: "Q159",
    subject: "Probability",
    topic: "Continuous Uniform Distribution",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q157):</em> What is the value of $V(6X - 4)$? ________",
    answer: "588",
    solution: "$V(X) = \\frac{(15-1)^2}{12} = \\frac{196}{12} = \\frac{49}{3}$. $V(6X-4) = 36\\cdot\\frac{49}{3} = 588$."
  },
  {
    id: 3160,
    displayId: "Q160",
    subject: "Probability",
    topic: "Continuous Uniform Distribution",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q157):</em> What is the value of $P(5 \\le X \\le 12)$? ________",
    answer: "0.5",
    solution: "$$P(5\\le X\\le 12) = \\frac{12-5}{15-1} = \\frac{7}{14} = 0.5$$"
  },
  {
    id: 3161,
    displayId: "Q161",
    subject: "Probability",
    topic: "Continuous Uniform Distribution",
    type: "NAT",
    marks: 2,
    question: "<em>Data (same as Q157):</em> What is the value of $E(3X^2)$? ________",
    answer: "241",
    solution: "$E(X^2) = V(X) + (E(X))^2 = \\frac{49}{3} + 64 = \\frac{241}{3}$. $E(3X^2) = 241$."
  },
  {
    id: 3162,
    displayId: "Q162",
    subject: "Probability",
    topic: "Continuous Uniform Distribution",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q157):</em> What is the value of CDF $F(X = 8)$? ________",
    answer: "0.5",
    solution: "$$F(8) = \\frac{8-1}{15-1} = 0.5$$"
  },
  {
    id: 3163,
    displayId: "Q163",
    subject: "Probability",
    topic: "Exponential Distribution",
    type: "MCQ",
    marks: 1,
    question: "<em>Data:</em> $X$ is exponentially distributed with mean $0.25$.<br><br>What is the value of $P(X > 5)$?",
    options: [
      { key: "a", text: "$1 - e^{-20}$" },
      { key: "b", text: "$e^{-20}$" },
      { key: "c", text: "$e^{-0.05}$" },
      { key: "d", text: "$1 - e^{-0.05}$" }
    ],
    answer: "b",
    solution: "$\\lambda = 1/0.25 = 4$. $P(X>5) = e^{-4(5)} = e^{-20}$."
  },
  {
    id: 3164,
    displayId: "Q164",
    subject: "Probability",
    topic: "Exponential Distribution",
    type: "MCQ",
    marks: 1,
    question: "<em>Data (same as Q163):</em> What is the value of $P(X \\le 3)$?",
    options: [
      { key: "a", text: "$1 - e^{-12}$" },
      { key: "b", text: "$1 - e^{-4}$" },
      { key: "c", text: "$1 - e^{-3}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: "$\\lambda = 4$. $P(X \\le 3) = 1 - e^{-4(3)} = 1 - e^{-12}$."
  },
  {
    id: 3165,
    displayId: "Q165",
    subject: "Probability",
    topic: "Exponential Distribution",
    type: "NAT",
    marks: 1,
    question: "<em>Data (same as Q163):</em> What is the value of $V(4X - 50)$? ________",
    answer: "1",
    solution: "$V(X) = 1/\\lambda^2 = 1/16$. $V(4X-50) = 16 \\times (1/16) = 1$."
  },
  {
    id: 3166,
    displayId: "Q166",
    subject: "Probability",
    topic: "Exponential Distribution",
    type: "MCQ",
    marks: 1,
    question: "<em>Data:</em> Phone call length is an exponential RV with mean $20$ minutes. If someone arrives ahead of you at a public booth, what is the probability you wait more than 40 minutes?",
    options: [
      { key: "a", text: "$\\frac{1}{e^2}$" },
      { key: "b", text: "$\\frac{1}{e}$" },
      { key: "c", text: "$1 - \\frac{1}{e^2}$" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: "$\\lambda = 1/20$. $P(X>40) = e^{-40/20} = e^{-2} = \\frac{1}{e^2}$."
  },
  {
    id: 3167,
    displayId: "Q167",
    subject: "Probability",
    topic: "Exponential Distribution",
    type: "MCQ",
    marks: 1,
    question: "<em>Data (same as Q166):</em> What is the probability that you will have to wait between 40 and 80 minutes?",
    options: [
      { key: "a", text: "$e^2 - e^4$" },
      { key: "b", text: "$e^4 - e^2$" },
      { key: "c", text: "$e^{-2} - e^{-4}$" },
      { key: "d", text: "$e^{-4} - e^{-2}$" }
    ],
    answer: "c",
    solution: "$$P(40 < X < 80) = e^{-40/20} - e^{-80/20} = e^{-2} - e^{-4}$$"
  },
  {
    id: 3168,
    displayId: "Q168",
    subject: "Probability",
    topic: "Standard Normal Distribution",
    type: "MCQ",
    marks: 1,
    question: "Let $X$ be a normal random variable with mean $4$ and variance $9$. The probability $P(X > 7)$ is (approx.)",
    options: [
      { key: "a", text: "$0.34$" },
      { key: "b", text: "$0.5$" },
      { key: "c", text: "$0.84$" },
      { key: "d", text: "$0.16$" }
    ],
    answer: "d",
    solution: "$\\sigma = \\sqrt{9} = 3$. $Z = \\frac{7-4}{3} = 1$. $P(Z>1) \\approx 0.5 - 0.34 = 0.16$."
  },
  {
    id: 3169,
    displayId: "Q169",
    subject: "Probability",
    topic: "Standard Normal Distribution",
    type: "NAT",
    marks: 1,
    question: "Daily bank account balance follows normal distribution with mean Rs 200 and SD Rs 100. The probability of account holders maintaining a balance more than Rs 200 is ________.",
    answer: "0.5",
    solution: "By symmetry around the mean $\\mu = 200$, $P(X > 200) = 0.5$."
  },
  {
    id: 3170,
    displayId: "Q170",
    subject: "Probability",
    topic: "Standard Normal Distribution",
    type: "MCQ",
    marks: 1,
    question: "GMAT scores are roughly normally distributed with mean $600$ and SD $100$. What is the probability of scoring above $500$?",
    options: [
      { key: "a", text: "$0.34$" },
      { key: "b", text: "$0.5$" },
      { key: "c", text: "$0.84$" },
      { key: "d", text: "$0.16$" }
    ],
    answer: "c",
    solution: "$Z = \\frac{500-600}{100} = -1$. $P(Z > -1) = 0.5 + 0.34 = 0.84$."
  },
  {
    id: 3171,
    displayId: "Q171",
    subject: "Probability",
    topic: "Standard Normal Distribution",
    type: "MCQ",
    marks: 1,
    question: "Acres burned per year follow a normal distribution with mean $4000$ and SD $500$. What is the probability that between $3000$ and $5000$ acres will be burned?",
    options: [
      { key: "a", text: "$0.34$" },
      { key: "b", text: "$0.97$" },
      { key: "c", text: "$0.84$" },
      { key: "d", text: "$0.95$" }
    ],
    answer: "d",
    solution: "$[3000, 5000] = [\\mu - 2\\sigma, \\mu + 2\\sigma]$. By empirical rule, $P(-2 < Z < 2) \\approx 0.95$."
  }
];
