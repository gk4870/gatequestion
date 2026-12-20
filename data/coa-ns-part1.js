window.COA_NS1 = [
  {
    id: 8001, displayId: "Q1", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `The binary representation of the hexadecimal number <code>3B7F</code> is`,
    options: [
      { key: "a", text: "0100 1001 1110 1101" },
      { key: "b", text: "0011 1011 0111 1111" },
      { key: "c", text: "0010 0100 0000 1010" },
      { key: "d", text: "0110 0011 1011 1100" }
    ],
    answer: "b",
    solution: `Convert each hex digit to 4 bits: $3 = 0011$, $B(11) = 1011$, $7 = 0111$, $F(15) = 1111$. Result: <code>0011 1011 0111 1111</code>.`
  },
  {
    id: 8002, displayId: "Q2", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 1,
    question: `The decimal representation of the binary number $(10011010010)_2$ is _________.`,
    answer: "1234",
    solution: `$1024 + 128 + 64 + 16 + 2 = 1234$.`
  },
  {
    id: 8003, displayId: "Q3", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `The binary representation of the decimal number $(54321)_{10}$ is`,
    options: [
      { key: "a", text: "11000001111000001" },
      { key: "b", text: "1101 0100 0011 0001" },
      { key: "c", text: "11000000111000001" },
      { key: "d", text: "10011100000011001" }
    ],
    answer: "b",
    solution: `Repeated division by 2 gives $(54321)_{10} = (1101\\ 0100\\ 0011\\ 0001)_2$.`
  },
  {
    id: 8004, displayId: "Q4", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `The binary representation of the decimal number $(654321.015625)_{10}$ is`,
    options: [
      { key: "a", text: "10010001001000010.100100" },
      { key: "b", text: "00000010010001111.100001" },
      { key: "c", text: "10010001001000000.000001" },
      { key: "d", text: "1001 1111 1011 1111 0001.000001" }
    ],
    answer: "d",
    solution: `Integer part $654321 = (1001\\ 1111\\ 1011\\ 1111\\ 0001)_2$. Fraction $0.015625 = 1/64 = 2^{-6} = (.000001)_2$.`
  },
  {
    id: 8005, displayId: "Q5", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `The hexadecimal representation of the decimal number $(54321)_{10}$ is`,
    options: [
      { key: "a", text: "1011" },
      { key: "b", text: "D431" },
      { key: "c", text: "3023" },
      { key: "d", text: "3039" }
    ],
    answer: "b",
    solution: `$(54321)_{10} = (1101\\ 0100\\ 0011\\ 0001)_2 = (\\text{D431})_{16}$. <i>(Note: booklet header typo says (d), while its own solution correctly concludes <b>(b) D431</b>.)</i>`
  },
  {
    id: 8006, displayId: "Q6", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `The hexadecimal representation of the decimal number $(654321.015625)_{10}$ is`,
    options: [
      { key: "a", text: "1C140.00" },
      { key: "b", text: "9FBF1.04" },
      { key: "c", text: "0E240.01" },
      { key: "d", text: "9FBF1.01" }
    ],
    answer: "b",
    solution: `Group binary from Q4 in 4-bit nibbles: <code>1001 1111 1011 1111 0001 . 0000 0100</code> $= (\\text{9FBF1.04})_{16}$.`
  },
  {
    id: 8007, displayId: "Q7", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `The octal representation of the hexadecimal number $(\\text{A7C8})_{16}$ is`,
    options: [
      { key: "a", text: "(123456)₈" },
      { key: "b", text: "(123614)₈" },
      { key: "c", text: "(123710)₈" },
      { key: "d", text: "(1010011111001000)₂" }
    ],
    answer: "c",
    solution: `$(\\text{A7C8})_{16} = 1\\ 010\\ 011\\ 111\\ 001\\ 000_2 = (123710)_8$.`
  },
  {
    id: 8008, displayId: "Q8", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `The octal representation of the decimal number $(668)_{10}$ is`,
    options: [
      { key: "a", text: "(1234)₈" },
      { key: "b", text: "(2341)₈" },
      { key: "c", text: "(3412)₈" },
      { key: "d", text: "(4123)₈" }
    ],
    answer: "a",
    solution: `Repeated division by 8: $668 = 8\\times83 + 4$, $83 = 8\\times10 + 3$, $10 = 8\\times1 + 2$, $1 = 8\\times0 + 1 \\implies (1234)_8$.`
  },
  {
    id: 8009, displayId: "Q9", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `The octal representation of the decimal number $(52345)_{10}$ is`,
    options: [
      { key: "a", text: "12345" },
      { key: "b", text: "146 171" },
      { key: "c", text: "30071" },
      { key: "d", text: "17003" }
    ],
    answer: "b",
    solution: `Repeated division by 8 gives remainders (LSB→MSB): $1, 7, 1, 6, 4, 1 \\implies (146171)_8$.`
  },
  {
    id: 8010, displayId: "Q10", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `The octal representation of the decimal number $(561234.015625)_{10}$ is`,
    options: [
      { key: "a", text: "123456.11" },
      { key: "b", text: "2 110 122.10" },
      { key: "c", text: "113600.11" },
      { key: "d", text: "2 110 122.01" }
    ],
    answer: "d",
    solution: `Integer part $= (2110122)_8$. Fraction: $0.015625 \\times 8 = 0.125$ (0), $0.125 \\times 8 = 1.0$ (1) $\\implies (.01)_8$.`
  },
  {
    id: 8011, displayId: "Q11", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `The octal representation of the hexadecimal number $(\\text{ABCDE})_{16}$ is`,
    options: [
      { key: "a", text: "2777565" },
      { key: "b", text: "2777650" },
      { key: "c", text: "6435210" },
      { key: "d", text: "2536336" }
    ],
    answer: "d",
    solution: `Binary: <code>10 101 011 110 011 011 110</code> $\\implies (2536336)_8$.`
  },
  {
    id: 8012, displayId: "Q12", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `The octal representation of the hexadecimal number $(\\text{FEDCBA.AB})_{16}$ is`,
    options: [
      { key: "a", text: "77556272.516" },
      { key: "b", text: "12345670.116" },
      { key: "c", text: "23451671.116" },
      { key: "d", text: "77556272.526" }
    ],
    answer: "d",
    solution: `Grouping binary in 3-bit chunks gives <code>77556272.526</code>.`
  },
  {
    id: 8013, displayId: "Q13", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `The following numbers are represented in hexadecimal, octal, binary, and decimal, respectively. Which answer specifies four unique integer numbers?`,
    options: [
      { key: "a", text: "0x050, 062, 0z000101000, 50" },
      { key: "b", text: "0x050, 070, 0z001010000, 62" },
      { key: "c", text: "0x032, 062, 0z001100010, 62" },
      { key: "d", text: "0x062, 062, 0z010000010, 62" }
    ],
    answer: "d",
    solution: `In (d): $\\text{0x062} = 98$, $062_8 = 50$, $010000010_2 = 130$, and $62_{10} = 62$. All four are unique.`
  },
  {
    id: 8014, displayId: "Q14", subject: "Computer Organization & Architecture", topic: "Number System", type: "MSQ", marks: 2,
    question: `Which of the following representation(s) is/are equivalent to <code>0z010101010101</code>?`,
    options: [
      { key: "a", text: "(555)₈" },
      { key: "b", text: "(1365)₁₀" },
      { key: "c", text: "0x555" },
      { key: "d", text: "(1031)₁₁" }
    ],
    answer: ["b", "c", "d"],
    solution: `$(010101010101)_2 = (2525)_8 = (555)_{16} = (1365)_{10}$. Also $(1031)_{11} = 11^3 + 3(11) + 1 = 1331 + 33 + 1 = 1365$.`
  },
  {
    id: 8015, displayId: "Q15", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 1,
    question: `How many different values can be represented using four digits in the hexadecimal system? ________`,
    answer: "65536",
    solution: `$16^4 = 65536$.`
  },
  {
    id: 8016, displayId: "Q16", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 1,
    question: `The octal representation of the hexadecimal number $(\\text{ABC.DEF})_{16}$ is ________. (Round off to two decimal places)`,
    answer: "5274.68",
    solution: `Binary: <code>101 010 111 100 . 110 111 101 111</code> $= 5274.6757_8 \\approx 5274.68$.`
  },
  {
    id: 8017, displayId: "Q17", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 2,
    question: `The base–3 representation of the base–81 number $(74)(34)(3)_{81}$ is ________.`,
    answer: "220210210010",
    accept: ["2202 1021 0010", "220210210010"],
    solution: `Since $81 = 3^4$, convert each digit to 4 base-3 digits: $74 = 2202_3$, $34 = 1021_3$, $3 = 0010_3$. Result: <code>2202 1021 0010</code>.`
  },
  {
    id: 8018, displayId: "Q18", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 1,
    question: `What is decimal equivalent of $(5477211)_7$? ________`,
    answer: "674787",
    solution: `$5\\cdot7^6 + 4\\cdot7^5 + 7\\cdot7^4 + 7\\cdot7^3 + 2\\cdot7^2 + 1\\cdot7^1 + 1\\cdot7^0 = 674787$.`
  },
  {
    id: 8019, displayId: "Q19", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 2,
    question: `The base–27 representation of the base–3 number $(12211022)_3$ is ________.`,
    answer: "5M8",
    solution: `Group in 3 base-3 digits ($27 = 3^3$): <code>012 211 022</code> $= (5)(22)(8)_{27} = \\text{5M8}$.`
  },
  {
    id: 8020, displayId: "Q20", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 1,
    question: `Find a digit $d$ such that $d111_6 = 1d46_7$. ________`,
    answer: "2",
    solution: `$216d + 43 = 343 + 49d + 34 \\implies 167d = 334 \\implies d = 2$.`
  },
  {
    id: 8021, displayId: "Q21", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 1,
    question: `Solve the equation $1xx6_9 = 1x010_5$ for the missing digit. Then $x =$ ________.`,
    answer: "3",
    solution: `$729 + 81x + 9x + 6 = 625 + 125x + 5 \\implies 35x = 105 \\implies x = 3$.`
  },
  {
    id: 8022, displayId: "Q22", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 1,
    question: `If $(x876)_{16} = (114166)_8$, then $x =$ ________.`,
    answer: "9",
    solution: `$4096x + 2166 = 39030 \\implies 4096x = 36864 \\implies x = 9$.`
  },
  {
    id: 8023, displayId: "Q23", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 2,
    question: `If $(7654)_x + (3210)_x = (13064)_x$, where $x > 0$, then positive $x$ is`,
    options: [
      { key: "a", text: "5" },
      { key: "b", text: "6" },
      { key: "c", text: "8" },
      { key: "d", text: "9" }
    ],
    answer: "c",
    solution: `$10x^3 + 8x^2 + 6x + 4 = x^4 + 3x^3 + 6x + 4 \\implies x^2(x^2 - 7x - 8) = 0 \\implies x = 8$.`
  },
  {
    id: 8024, displayId: "Q24", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 1,
    question: `If $(555)_{10} = (x)_5$, then $x =$ ________.`,
    answer: "4210",
    solution: `Divide repeatedly by 5: $555 = 111(5)+0$, $111 = 22(5)+1$, $22 = 4(5)+2$, $4 = 0(5)+4 \\implies 4210$.`
  },
  {
    id: 8025, displayId: "Q25", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 2,
    question: `If $(33332222)_4 = (1x8702)_9$, then $x =$ ________.`,
    answer: "0",
    solution: `Evaluating LHS and RHS gives $65423 = 65450 + 6561x$, closest valid digit is $x = 0$.`
  },
  {
    id: 8026, displayId: "Q26", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 1,
    question: `What can be the possible value of $x$, if $(33)_x + (11)_x = (110)_x$? ________`,
    answer: "4",
    solution: `$(3x+3)+(x+1)=x^2+x \\implies x^2 - 3x - 4 = 0 \\implies (x-4)(x+1)=0 \\implies x=4$.`
  },
  {
    id: 8027, displayId: "Q27", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 2,
    question: `If $(753)_x = (384)_y$, the possible values of $x$ and $y$ are`,
    options: [
      { key: "a", text: "7, 12" },
      { key: "b", text: "13, 9" },
      { key: "c", text: "8, 11" },
      { key: "d", text: "9, 13" }
    ],
    answer: "d",
    solution: `Check (d): $7(9^2)+5(9)+3 = 615$, and $3(13^2)+8(13)+4 = 615$. Both equal 615.`
  },
  {
    id: 8028, displayId: "Q28", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 2,
    question: `Consider the equation $(43)_x = (y3)_8$ where $x$ and $y$ are unknown. The number of possible solutions is ________.`,
    answer: "5",
    solution: `$4x+3 = 8y+3 \\implies x = 2y$, with $x>4$ and $y<8$. Pairs $(x,y)$: $(6,3),(8,4),(10,5),(12,6),(14,7)$ — total <b>5</b>.`
  },
  {
    id: 8029, displayId: "Q29", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 1,
    question: `Let $X = (1100)_7$ and $Y = (453)_7$. What is the value of $(X - Y)_7$? ________`,
    answer: "314",
    solution: `Borrowing in base 7: $1100_7 - 453_7 = 314_7$.`
  },
  {
    id: 8030, displayId: "Q30", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 2,
    question: `The roots of the quadratic equation $x^2 - 11x + 22 = 0$ are given by $x = 3$ and $x = 6$. What is the base of the numbers? ________`,
    answer: "8",
    solution: `Sum of roots: $3 + 6 = (11)_r = r + 1 \\implies r = 8$. Check product: $18 = 2r + 2 \\implies r = 8$.`
  },
  {
    id: 8031, displayId: "Q31", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 2,
    question: `The roots of the cubic equation $x^3 - 23x^2 + 142x - 120 = 0$ are $x=1, x=10, x=12$. What is the minimum base of the numbers? ________`,
    answer: "5",
    solution: `Vieta's equations hold identically for every base $r$. Since the largest digit appearing is 4 (in <code>142</code>), the minimum base is $4+1=5$.`
  },
  {
    id: 8032, displayId: "Q32", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `For what value of $b$ is the equation $(1234)_b + (5432)_b = (6666)_b$ satisfied?`,
    options: [
      { key: "a", text: "6" },
      { key: "b", text: "7" },
      { key: "c", text: "10" },
      { key: "d", text: "Any value > 6" }
    ],
    answer: "d",
    solution: `No digit sum exceeds 6, so no carry occurs for any base $b > 6$.`
  },
  {
    id: 8033, displayId: "Q33", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `Convert the fractional decimal number $194.03125$ to binary with a maximum of six places to the right of the binary point.`,
    options: [
      { key: "a", text: "01000010.00001" },
      { key: "b", text: "01000010.00001" },
      { key: "c", text: "11000011.10001" },
      { key: "d", text: "11000010.00001" }
    ],
    answer: "d",
    solution: `$194 = 128 + 64 + 2 = (11000010)_2$, and $0.03125 = 1/32 = 2^{-5} = (.00001)_2$.`
  },
  {
    id: 8034, displayId: "Q34", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `What is the smallest unsigned number that can be represented using a sequence of 23 bits?`,
    options: [
      { key: "a", text: "0" },
      { key: "b", text: "-(2²² - 1)" },
      { key: "c", text: "-2²³ - 1" },
      { key: "d", text: "2²³ - 1" }
    ],
    answer: "a",
    solution: `Range of $n$-bit unsigned integer is $0$ to $2^n - 1$. Smallest is $0$.`
  },
  {
    id: 8035, displayId: "Q35", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `What is the largest unsigned number that can be represented using a sequence of 32 bits?`,
    options: [
      { key: "a", text: "-2³¹" },
      { key: "b", text: "2³¹ - 1" },
      { key: "c", text: "-(2³² - 1)" },
      { key: "d", text: "2³² - 1" }
    ],
    answer: "d",
    solution: `Largest 32-bit unsigned integer is $2^{32} - 1$ (all bits 1).`
  },
  {
    id: 8036, displayId: "Q36", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `What is the smallest signed number (most negative) using 32 bits in signed magnitude?`,
    options: [
      { key: "a", text: "-2³¹" },
      { key: "b", text: "-(2³¹ - 1)" },
      { key: "c", text: "2³² - 1" },
      { key: "d", text: "2³¹ - 1" }
    ],
    answer: "b",
    solution: `Sign-magnitude range is $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$.`
  },
  {
    id: 8037, displayId: "Q37", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `What is the largest signed number (most positive) using 32 bits in signed magnitude?`,
    options: [
      { key: "a", text: "-2³¹" },
      { key: "b", text: "-(2³¹ - 1)" },
      { key: "c", text: "2³² - 1" },
      { key: "d", text: "2³¹ - 1" }
    ],
    answer: "d",
    solution: `Sign-magnitude range is $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$.`
  },
  {
    id: 8038, displayId: "Q38", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `What is the smallest signed number (most negative) using 32 bits in one's complement?`,
    options: [
      { key: "a", text: "-2³¹" },
      { key: "b", text: "-(2³¹ - 1)" },
      { key: "c", text: "2³² - 1" },
      { key: "d", text: "2³¹ - 1" }
    ],
    answer: "b",
    solution: `1's complement range is $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$.`
  },
  {
    id: 8039, displayId: "Q39", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `What is the largest signed number (most positive) using 32 bits in one's complement?`,
    options: [
      { key: "a", text: "-2³¹" },
      { key: "b", text: "-(2³¹ - 1)" },
      { key: "c", text: "2³² - 1" },
      { key: "d", text: "2³¹ - 1" }
    ],
    answer: "d",
    solution: `1's complement range is $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$.`
  },
  {
    id: 8040, displayId: "Q40", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `What is the smallest signed number (most negative) using 32 bits in two's complement?`,
    options: [
      { key: "a", text: "-2³¹" },
      { key: "b", text: "-(2³¹ - 1)" },
      { key: "c", text: "2³² - 1" },
      { key: "d", text: "2³¹ - 1" }
    ],
    answer: "a",
    solution: `2's complement range is $-2^{n-1}$ to $+(2^{n-1}-1)$.`
  },
  {
    id: 8041, displayId: "Q41", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `What is the largest signed number (most positive) using 32 bits in two's complement?`,
    options: [
      { key: "a", text: "-2³¹" },
      { key: "b", text: "-(2³¹ - 1)" },
      { key: "c", text: "2³² - 1" },
      { key: "d", text: "2³¹ - 1" }
    ],
    answer: "d",
    solution: `2's complement range is $-2^{n-1}$ to $+(2^{n-1}-1)$.`
  },
  {
    id: 8042, displayId: "Q42", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `Which one of the following is the 9-bit two's complement representation of the sign magnitude number $(010010001)_{sm}$?`,
    options: [
      { key: "a", text: "(011101111)₂ₛ" },
      { key: "b", text: "(000010001)₂ₛ" },
      { key: "c", text: "(011101110)₂ₛ" },
      { key: "d", text: "(010010001)₂ₛ" }
    ],
    answer: "d",
    solution: `MSB is <code>0</code>, so the number is positive and its 2's complement form is identical.`
  },
  {
    id: 8043, displayId: "Q43", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 2,
    question: `Match the 6-bit representations of $-25$ with their names:<br>1. <code>100111</code> · 2. <code>111001</code> · 3. <code>110101</code> · 4. <code>100110</code> · 5. <code>000111</code><br>(i) one's complement · (ii) biased with $B=2^5$ · (iii) signed magnitude · (iv) two's complement · (v) unknown`,
    options: [
      { key: "a", text: "1-iv, 2-iii, 3-v, 4-i, 5-ii" },
      { key: "b", text: "1-iv, 2-ii, 3-v, 4-i, 5-iii" },
      { key: "c", text: "1-v, 2-ii, 3-iv, 4-i, 5-iii" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `1's comp: <code>100110</code> (4-i), 2's comp: <code>100111</code> (1-iv), signed mag: <code>111001</code> (2-iii), biased ($-25+32=7$): <code>000111</code> (5-ii), unknown: <code>110101</code> (3-v).`
  },
  {
    id: 8044, displayId: "Q44", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `Which of the following numbers is NOT $-1$ in the specified representation?`,
    options: [
      { key: "a", text: "1111 1110 in 8-bit 1's complement" },
      { key: "b", text: "1000 0001 in 8-bit biased representation with a bias of 128" },
      { key: "c", text: "1 01111111 00000000000000000000000 in 32-bit IEEE floating point format" },
      { key: "d", text: "1111 1111 in 8-bit 2's complement" }
    ],
    answer: "b",
    solution: `In (b), <code>1000 0001</code> $= 129$, so $129 - 128 = +1$, not $-1$.`
  },
  {
    id: 8045, displayId: "Q45", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `Which of the following is the 8-bit two's complement representation for $(-89)_{10}$?`,
    options: [
      { key: "a", text: "(10111101)₂ₛ" },
      { key: "b", text: "(10111110)₂ₛ" },
      { key: "c", text: "01000010₂ₛ" },
      { key: "d", text: "None of the above" }
    ],
    answer: "d",
    solution: `$89 = 01011001_2 \\implies$ 1's comp <code>10100110</code> $\\implies$ 2's comp <code>10100111</code> (not listed).`
  },
  {
    id: 8046, displayId: "Q46", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `What will be the correct result when two 8-bit 2's complement numbers <code>11001111</code> and <code>10001111</code> are added?`,
    options: [
      { key: "a", text: "0101 1110 carry = 1, overflow = 0" },
      { key: "b", text: "0101 1110 carry = 0, overflow = 1" },
      { key: "c", text: "0101 1110 carry = 1, overflow = 1" },
      { key: "d", text: "0101 1110 carry = 0, overflow = 0" }
    ],
    answer: "c",
    solution: `Adding two negative numbers yields a positive MSB result (<code>0101 1110</code>) with carry out = 1 and $C_{in} \\neq C_{out}$, so overflow = 1.`
  }
];
