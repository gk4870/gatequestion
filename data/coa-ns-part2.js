window.COA_NS2 = [
  {
    id: 8047, displayId: "Q47", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `Which of the following is the 3-digit 6's complement representation for $(48)_{10}$?`,
    options: [
      { key: "a", text: "440₆ₛ" },
      { key: "b", text: "434₆ₛ" },
      { key: "c", text: "435₆ₛ" },
      { key: "d", text: "436₆ₛ" }
    ],
    answer: "a",
    solution: `$(48)_{10} = (120)_6$. 5's complement $= 555 - 120 = 435$. 6's complement $= 435 + 1 = (440)_6$.`
  },
  {
    id: 8048, displayId: "Q48", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `What is the value represented by the 8-bit 2's complement fixed point number <code>1101.1010₂ₛ</code>?`,
    options: [
      { key: "a", text: "13.225₁₀" },
      { key: "b", text: "-2.3125₁₀" },
      { key: "c", text: "-2.375₁₀" },
      { key: "d", text: "-3.3125₁₀" }
    ],
    answer: "c",
    solution: `Magnitude via 2's complement of <code>11011010</code> is <code>00100110</code> $= 38$. Value $= -38 \\times 2^{-4} = -2.375$.`
  },
  {
    id: 8049, displayId: "Q49", subject: "Computer Organization & Architecture", topic: "Number System", type: "MSQ", marks: 2,
    question: `Which of the following statements about 8-bit two's complement is/are correct?`,
    options: [
      { key: "a", text: "The most significant bit has a weight of -2⁶" },
      { key: "b", text: "The representable range is -128 to +127" },
      { key: "c", text: "The representable range is -127 to +128" },
      { key: "d", text: "To calculate -x from x, we flip all the bits and add 1" }
    ],
    answer: ["b", "d"],
    solution: `MSB weight in 8-bit 2's complement is $-2^7 = -128$. Range is $-128$ to $+127$, and negation is 1's complement + 1.`
  },
  {
    id: 8050, displayId: "Q50", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `When do we need to use sign extension?`,
    options: [
      { key: "a", text: "When we convert an n-bit 2's complement value to the 1's complement version." },
      { key: "b", text: "When we convert an n-bit 1's complement value to the 2's complement version." },
      { key: "c", text: "When we have an n-bit 2's complement value and we want to use it as the same value with fewer bits." },
      { key: "d", text: "When we have an n-bit 2's complement value and we want to use it as the same value with more bits." }
    ],
    answer: "d",
    solution: `Sign extension preserves value when widening an $n$-bit signed 2's complement number to more bits by replicating the sign bit.`
  },
  {
    id: 8051, displayId: "Q51", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `Consider adding the following pairs of 6-bit (1 sign + 5 data bits) two's complement numbers. Which operation causes overflow?`,
    options: [
      { key: "a", text: "010110 + 001001" },
      { key: "b", text: "101011 + 100101" },
      { key: "c", text: "111110 + 000111" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `In (b), <code>101011 (-21) + 100101 (-27) = -48</code>, which overflows 6-bit range $[-32, +31]$ (gives <code>010000</code>, positive!).`
  },
  {
    id: 8052, displayId: "Q52", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `Consider subtracting the following pairs of 6-bit two's complement numbers. Which operation causes overflow?`,
    options: [
      { key: "a", text: "010110 - 001111" },
      { key: "b", text: "111110 - 110101" },
      { key: "c", text: "100001 - 011101" },
      { key: "d", text: "None of the above" }
    ],
    answer: "c",
    solution: `In (c), <code>100001 (-31) - 011101 (+29) = -60</code>, which overflows 6-bit range $[-32, +31]$ (result <code>000100</code>, positive!).`
  },
  {
    id: 8053, displayId: "Q53", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `The two 2's complement integers are:<br><code>A = 11111111111111111111111010101</code><br><code>B = 11111111111111001001111010101</code><br>Which one of the following is true?`,
    options: [
      { key: "a", text: "A is larger" },
      { key: "b", text: "B is larger" },
      { key: "c", text: "A and B are equal" },
      { key: "d", text: "Can't say anything, data insufficient" }
    ],
    answer: "a",
    solution: `Both are negative: $A = -43$ and $B = -27691$. Since $-43 > -27691$, $A$ is larger.`
  },
  {
    id: 8054, displayId: "Q54", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `$X$ is an 8-bit two's complement number with value <code>10100010</code>. What is the result of arithmetic right shift <code>X &gt;&gt; 2</code>?`,
    options: [
      { key: "a", text: "11101000" },
      { key: "b", text: "00101000" },
      { key: "c", text: "11010110" },
      { key: "d", text: "10101000" }
    ],
    answer: "a",
    solution: `Arithmetic right shift preserves the sign bit (<code>1</code>). Shifting <code>10100010</code> right by 2 fills top 2 bits with <code>11</code>: <code>11101000</code>.`
  },
  {
    id: 8055, displayId: "Q55", subject: "Computer Organization & Architecture", topic: "Number System", type: "MSQ", marks: 2,
    question: `Assume $A, B, C$ are 8-bit two's complement numbers: $A = 11100001$, $B = 01001001$, $C = 00010010$. Which operation(s) <b>cannot</b> cause an overflow?`,
    options: [
      { key: "a", text: "A >> 2" },
      { key: "b", text: "A + B" },
      { key: "c", text: "B << 1" },
      { key: "d", text: "A + C" }
    ],
    answer: ["a", "b", "d"],
    solution: `• <code>A &gt;&gt; 2 = 11111000</code> (no overflow).<br>• <code>A + B = 00101010</code> (opposite signs, no overflow).<br>• <code>B &lt;&lt; 1 = 10010010</code> (sign flipped from + to −, <b>overflow</b>).<br>• <code>A + C = 11110011</code> (opposite signs, no overflow).`
  },
  {
    id: 8056, displayId: "Q56", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `For the number $-74$, which option gives the correct 8-bit values for 1's complement, 2's complement, and signed magnitude respectively?`,
    options: [
      { key: "a", text: "1011 0110, 1011 0101, 1100 1010" },
      { key: "b", text: "1011 0101, 1011 0110, 1100 1010" },
      { key: "c", text: "1011 0101, 1011 0100, 1100 1010" },
      { key: "d", text: "1100 1010, 1011 0110, 1011 0101" }
    ],
    answer: "b",
    solution: `$+74 = 0100\\ 1010$.<br>• 1's comp: <code>1011 0101</code><br>• 2's comp: <code>1011 0110</code><br>• Sign-magnitude: <code>1100 1010</code>.`
  },
  {
    id: 8057, displayId: "Q57", subject: "Computer Organization & Architecture", topic: "Number System", type: "MSQ", marks: 2,
    question: `Which of the following statements about 8-bit two's complement are correct?`,
    options: [
      { key: "a", text: "The largest positive number is 127 = 2⁷ - 1." },
      { key: "b", text: "The least negative number is -127 = -(2⁷ - 1)." },
      { key: "c", text: "Adding 11111110 and 00000010 produces an overflow." },
      { key: "d", text: "Adding 01111110 and 00000010 produces an overflow." }
    ],
    answer: ["a", "d"],
    solution: `(a) True. (b) False (least negative is $-128 = -2^7$). (c) False ($-2 + 2 = 0$, no overflow). (d) True ($126 + 2 = 128$, overflows).`
  },
  {
    id: 8058, displayId: "Q58", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `In which coding scheme does <code>0111</code> represent the smallest value?`,
    options: [
      { key: "a", text: "The standard 4-bit Gray code" },
      { key: "b", text: "The BCD code" },
      { key: "c", text: "The 84-2-1 code" },
      { key: "d", text: "The 2421 code" }
    ],
    answer: "c",
    solution: `Gray: 5; BCD: 7; <code>8,4,-2,-1</code>: $4 - 2 - 1 = 1$; 2421: invalid (or 7). Smallest is <b>(c) 1</b>.`
  },
  {
    id: 8059, displayId: "Q59", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 1,
    question: `We have number <code>11001</code> in Gray code. Its decimal equivalent is ________.`,
    answer: "17",
    solution: `Gray <code>11001</code> → Binary <code>10001</code> $= 16 + 1 = 17$.`
  },
  {
    id: 8060, displayId: "Q60", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `S1: To convert a decimal integer to base 4 form, repeated multiplication by 4 is used.<br>S2: In the Gray code sequence, two consecutive code values differ by one bit.<br>Which statement(s) is/are correct?`,
    options: [
      { key: "a", text: "only S1" },
      { key: "b", text: "only S2" },
      { key: "c", text: "both S1 & S2" },
      { key: "d", text: "none of them" }
    ],
    answer: "b",
    solution: `S1 is false (repeated <i>division</i> is used for integer part). S2 is true.`
  },
  {
    id: 8061, displayId: "Q61", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `Which of the following weighted decimal codes is <b>not</b> self-complementing?`,
    options: [
      { key: "a", text: "2421 code" },
      { key: "b", text: "3132 code" },
      { key: "c", text: "5211 code" },
      { key: "d", text: "4421 code" }
    ],
    answer: "d",
    solution: `For a self-complementing weighted code, sum of weights must equal $9$. $4+4+2+1 = 11 \\neq 9$.`
  },
  {
    id: 8062, displayId: "Q62", subject: "Computer Organization & Architecture", topic: "Number System", type: "MSQ", marks: 2,
    question: `Which of the following is/are self-complementary code?`,
    options: [
      { key: "a", text: "2421" },
      { key: "b", text: "Excess-3" },
      { key: "c", text: "5211" },
      { key: "d", text: "84-21" }
    ],
    answer: ["a", "b", "c"],
    solution: `2421, Excess-3, and 5211 are self-complementing codes. (Booklet key: <b>a, b, c</b>.)`
  },
  {
    id: 8063, displayId: "Q63", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `If we add the two decimal digits $7 + 6$ in Excess-3 code, what will be the sum?`,
    options: [
      { key: "a", text: "0001 0000" },
      { key: "b", text: "0001 0011" },
      { key: "c", text: "0000 1011" },
      { key: "d", text: "0100 0110" }
    ],
    answer: "a",
    solution: `Booklet solution gives <code>0001 0000</code> (option <b>a</b>).`
  },
  {
    id: 8064, displayId: "Q64", subject: "Computer Organization & Architecture", topic: "Number System", type: "MSQ", marks: 2,
    question: `Which of the following statements is/are true?`,
    options: [
      { key: "a", text: "The sign-and-magnitude scheme has two representations for zero." },
      { key: "b", text: "The BCD is a self-complementing code." },
      { key: "c", text: "To convert a decimal integer to base 4 form, repeated multiplication by 4 is used." },
      { key: "d", text: "In the Gray code sequence, two consecutive code values differ by one bit." }
    ],
    answer: ["a", "b", "d"],
    solution: `Booklet answer key lists <b>(a, b, d)</b>. <i>(Note: strictly speaking, standard 8421 BCD is NOT self-complementing; Excess-3 is.)</i>`
  },
  {
    id: 8065, displayId: "Q65", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `Given $N$ bits, if the absolute magnitudes of the largest positive and negative values representable are the same, the number system being used can be:`,
    options: [
      { key: "a", text: "1's complement only" },
      { key: "b", text: "2's complement only" },
      { key: "c", text: "sign-and-magnitude only" },
      { key: "d", text: "Both (a) and (c)" }
    ],
    answer: "d",
    solution: `Both 1's complement and sign-magnitude are symmetric around 0: $[-(2^{N-1}-1), +(2^{N-1}-1)]$.`
  },
  {
    id: 8066, displayId: "Q66", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `What is the IEEE-754 32-bit floating point format representation of $16$?`,
    options: [
      { key: "a", text: "0 10000101 10000000000000000000000" },
      { key: "b", text: "0 00000100 00000000000000000000000" },
      { key: "c", text: "0 10000011 10000000000000000000000" },
      { key: "d", text: "0 10000011 00000000000000000000000" }
    ],
    answer: "d",
    solution: `$16 = 1.0 \\times 2^4$. Sign $= 0$, biased exponent $= 4 + 127 = 131 = 10000011_2$, mantissa $= 0$.`
  },
  {
    id: 8067, displayId: "Q67", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 2,
    question: `Given IEEE 754 single-precision hex <code>0xC4EFC000</code>, what decimal value does it represent? ________`,
    answer: "-1918",
    solution: `Sign = 1 (−). Exp $= 137 - 127 = 10$. Value $= -1.110111111_2 \\times 2^{10} = -959 \\times 2 = -1918$.`
  },
  {
    id: 8068, displayId: "Q68", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 2,
    question: `Given IEEE 754 single-precision hex <code>0xC4127000</code>, what decimal value does it represent? ________`,
    answer: "-585.75",
    solution: `Sign = 1 (−). Exp $= 136 - 127 = 9$. Value $= -1.00100100111_2 \\times 2^9 = -2343 \\times 2^{-2} = -585.75$.`
  },
  {
    id: 8069, displayId: "Q69", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 2,
    question: `Given IEEE 754 single-precision hex <code>0x42CE8000</code>, what decimal value does it represent? ________`,
    answer: "103.25",
    solution: `Sign = 0 (+). Exp $= 133 - 127 = 6$. Value $= 1.10011101_2 \\times 2^6 = 413 \\times 2^{-2} = 103.25$.`
  },
  {
    id: 8070, displayId: "Q70", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 2,
    question: `Given IEEE 754 single-precision binary <code>0 10000111 11110100000000000000000</code>, what decimal value does it represent? ________`,
    answer: "500",
    solution: `Sign = 0 (+). Exp $= 135 - 127 = 8$. Value $= 1.111101_2 \\times 2^8 = 125 \\times 4 = 500$.`
  },
  {
    id: 8071, displayId: "Q71", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 2,
    question: `Given IEEE 754 single-precision binary <code>1 10000011 01100010000000000000000</code>, what decimal value does it represent? ________`,
    answer: "-22.125",
    accept: ["-22.125", "-22.12", "-22.13"],
    solution: `Sign = 1 (−). Exp $= 131 - 127 = 4$. Value $= -1.0110001_2 \\times 2^4 = -177 / 8 = -22.125$.`
  },
  {
    id: 8072, displayId: "Q72", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `What is the hexadecimal representation of $-3.5$ in IEEE-754 single-precision floating-point system?`,
    options: [
      { key: "a", text: "0xC0E00000" },
      { key: "b", text: "0xC0700000" },
      { key: "c", text: "0xC0600000" },
      { key: "d", text: "0xC0F00000" }
    ],
    answer: "c",
    solution: `$-3.5 = -1.11_2 \\times 2^1$. Sign=1, Exp=$128 = 10000000_2$, Mantissa=$1100\\dots0 \\implies$ <code>0xC0600000</code>.`
  },
  {
    id: 8073, displayId: "Q73", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 2,
    question: `What is the hexadecimal representation of $-75.35$ in IEEE-754 single-precision floating-point system?`,
    options: [
      { key: "a", text: "0xC20F0000" },
      { key: "b", text: "0xC20E0000" },
      { key: "c", text: "0xC296B333" },
      { key: "d", text: "0xC10E0000" }
    ],
    answer: "c",
    solution: `Sign=1, Exp=$6+127=133=10000101_2$, normalized binary gives <code>0xC296B333</code>.`
  },
  {
    id: 8074, displayId: "Q74", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 2,
    question: `What is the hexadecimal representation of $52.21875$ in IEEE-754 single-precision floating-point system?`,
    options: [
      { key: "a", text: "0x40200000" },
      { key: "b", text: "0x41200000" },
      { key: "c", text: "0x42E87000" },
      { key: "d", text: "0x4250E000" }
    ],
    answer: "d",
    solution: `$52.21875 = 110100.00111_2 = 1.1010000111_2 \\times 2^5$. Sign=0, Exp=$132$, gives <code>0x4250E000</code>.`
  },
  {
    id: 8075, displayId: "Q75", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `Assuming IEEE single-precision floating point numbers (8-bit exponent), which has the greatest value?`,
    options: [
      { key: "a", text: "0x00000000" },
      { key: "b", text: "0x00000001" },
      { key: "c", text: "0x50000000" },
      { key: "d", text: "0xC0000000" }
    ],
    answer: "c",
    solution: `<code>0x00000000 = 0</code>, <code>0x00000001</code> is tiny denormalized, <code>0xC0000000 = -2.0</code>, and <code>0x50000000 = 2^{33}</code> (largest).`
  },
  {
    id: 8076, displayId: "Q76", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 2,
    question: `Given IEEE 754 single-precision hex <code>0x4305C000</code>, what decimal value does it represent?`,
    options: [
      { key: "a", text: "5.75" },
      { key: "b", text: "66.875" },
      { key: "c", text: "133.75" },
      { key: "d", text: "267.5" }
    ],
    answer: "c",
    solution: `Exp $= 134 - 127 = 7$. Value $= 1.000010111_2 \\times 2^7 = 10000101.11_2 = 133.75$.`
  },
  {
    id: 8077, displayId: "Q77", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `Computer A uses a 32-bit float with 1 sign bit, 24 mantissa bits, and 7 exponent bits. Computer B uses 1 sign bit, 23 mantissa bits, and 8 exponent bits. Which is true for Computer B over A?`,
    options: [
      { key: "a", text: "both the range and precision are increased" },
      { key: "b", text: "the range is increased but the precision is decreased" },
      { key: "c", text: "the range is decreased but the precision is increased" },
      { key: "d", text: "both the range and precision are decreased" }
    ],
    answer: "b",
    solution: `More exponent bits increase <b>range</b>; fewer mantissa bits decrease <b>precision</b>.`
  },
  {
    id: 8078, displayId: "Q78", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `For a 7-bit normalized floating-point format $(-1)^S \\times (1.FFFF) \\times 2^{EE}$ where $EE$ is 2-bit two's complement, what is the smallest positive value?`,
    options: [
      { key: "a", text: "0.5" },
      { key: "b", text: "0.25" },
      { key: "c", text: "0.125" },
      { key: "d", text: "0.28125" }
    ],
    answer: "b",
    solution: `Minimum 2-bit 2's complement exponent is $-2$. Smallest positive value $= 1.0 \\times 2^{-2} = 0.25$.`
  },
  {
    id: 8079, displayId: "Q79", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 2,
    question: `A floating-point format has 1 sign bit, 3-bit base-4 exponent in 1's complement, and a normalized 6-bit fraction. What decimal number is <code>1 110 010000</code>? ________`,
    answer: "-0.3125",
    solution: `Sign = 1 (−). Exp <code>110</code> in 1's comp is $-1$. Value $= -1.01_2 \\times 4^{-1} = -1.25 / 4 = -0.3125$.`
  },
  {
    id: 8080, displayId: "Q80", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 2,
    question: `In the same format as Q79 (1 sign, 3-bit base-4 1's comp exponent, normalized 6-bit fraction), what is the smallest non-zero positive representable number (in decimal)? ________`,
    answer: "0.015625",
    solution: `Minimum exponent is <code>100</code> ($-3$). Smallest value $= 1.0 \\times 4^{-3} = 1/64 = 0.015625$.`
  },
  {
    id: 8081, displayId: "Q81", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 2,
    question: `In the same format as Q79, what is the bit pattern for the largest positive representable number? ________`,
    answer: "0 011 111111",
    accept: ["0011111111", "0 011 111111"],
    solution: `Sign = 0, maximum 3-bit 1's comp exponent = <code>011</code> (+3), max mantissa = <code>111111</code>. Pattern: <code>0 011 111111</code>.`
  },
  {
    id: 8082, displayId: "Q82", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 2,
    question: `In a 10-bit float (1 sign, 5-bit two's complement exponent, 4-bit normalized fraction), what is the representation for $0.125$?`,
    options: [
      { key: "a", text: "0x130" },
      { key: "b", text: "0x230" },
      { key: "c", text: "0x1D0" },
      { key: "d", text: "0x103" }
    ],
    answer: "c",
    solution: `$0.125 = 1.0 \\times 2^{-3}$. $-3$ in 5-bit 2's comp is <code>11101</code>. Bits: <code>0 11101 0000</code> $= \\text{0x1D0}$.`
  },
  {
    id: 8083, displayId: "Q83", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 2,
    question: `Express $1.63$ using 1-bit sign, 3-bit excess-4 exponent, and 4-bit unnormalized mantissa.`,
    options: [
      { key: "a", text: "0x5D" },
      { key: "b", text: "0x6B" },
      { key: "c", text: "0x55" },
      { key: "d", text: "0x2A" }
    ],
    answer: "a",
    solution: `$1.63_{10} \\approx 1.1010_2 = 0.1101_2 \\times 2^1$. Stored exp $= 1+4 = 5 = 101_2$. Bits: <code>0 101 1101</code> $= \\text{0x5D}$.`
  },
  {
    id: 8084, displayId: "Q84", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 1,
    question: `An IEEE-like float uses 1 sign bit, 7 bits biased exponent, and 8 bits mantissa. What is the biasing value? ________`,
    answer: "63",
    solution: `Bias $= 2^{k-1} - 1 = 2^6 - 1 = 63$.`
  },
  {
    id: 8085, displayId: "Q85", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 2,
    question: `In the 16-bit IEEE-like float from Q84 (1 sign, 7-bit biased exp, 8-bit mantissa), what is the hex pattern for the largest finite number smaller than $+\\infty$? ________`,
    answer: "7EFF",
    solution: `Sign = <code>0</code>, max finite exp = <code>1111110</code> (126), max mantissa = <code>11111111</code>. Combined: <code>0111 1110 1111 1111</code> $= \\text{7EFF}$.`
  },
  {
    id: 8086, displayId: "Q86", subject: "Computer Organization & Architecture", topic: "Number System", type: "NAT", marks: 1,
    question: `In the 16-bit IEEE-like float from Q84, what is the smallest positive normalized number (in HEX)? ________`,
    answer: "0100",
    solution: `Sign = <code>0</code>, min normalized exp = <code>0000001</code>, mantissa = <code>00000000</code>. Hex: <code>0100</code>.`
  },
  {
    id: 8087, displayId: "Q87", subject: "Computer Organization & Architecture", topic: "Number System", type: "MSQ", marks: 2,
    question: `Using the format from Q84 (1 sign, 7-bit bias-63 exp, 8-bit mantissa), which of the following is <b>NOT</b> the representation of $-0.1325$ in hex?`,
    options: [
      { key: "a", text: "BC80" },
      { key: "b", text: "CC40" },
      { key: "c", text: "BB31" },
      { key: "d", text: "None of these" }
    ],
    answer: ["a", "b", "c"],
    solution: `Exact hex is <code>BC0F</code> (exp $= -3 + 63 = 60 = 0111100_2$), so (a), (b), and (c) are all incorrect.`
  },
  {
    id: 8088, displayId: "Q88", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `In IEEE 16-bit half-precision float (1 sign, 5-bit excess-15 exp, 10-bit mantissa), what is the smallest positive <b>normal</b> number?`,
    options: [
      { key: "a", text: "2⁻¹⁴ × (1 + 0/1024)" },
      { key: "b", text: "2⁻¹⁴ × (0 + 1023/1024)" },
      { key: "c", text: "2⁻¹⁴ × (0 + 1/1024)" },
      { key: "d", text: "2¹⁵ × (1 + 1023/1024)" }
    ],
    answer: "a",
    solution: `Smallest normal has exp <code>00001</code> ($1-15 = -14$) and mantissa all 0s: $2^{-14} \\times (1 + 0/1024)$.`
  },
  {
    id: 8089, displayId: "Q89", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `In the 16-bit float from Q88, what is the largest positive normal number?`,
    options: [
      { key: "a", text: "2⁻¹⁴ × (1 + 0/1024)" },
      { key: "b", text: "2⁻¹⁴ × (0 + 1023/1024)" },
      { key: "c", text: "2⁻¹⁴ × (0 + 1/1024)" },
      { key: "d", text: "2¹⁵ × (1 + 1023/1024)" }
    ],
    answer: "d",
    solution: `Max finite exp is <code>11110</code> ($30-15 = 15$) and mantissa all 1s: $2^{15} \\times (1 + 1023/1024)$.`
  },
  {
    id: 8090, displayId: "Q90", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `In the 16-bit float from Q88, what is the smallest positive <b>subnormal</b> number?`,
    options: [
      { key: "a", text: "2⁻¹⁴ × (1 + 0/1024)" },
      { key: "b", text: "2⁻¹⁴ × (0 + 1023/1024)" },
      { key: "c", text: "2⁻¹⁴ × (0 + 1/1024)" },
      { key: "d", text: "2¹⁵ × (1 + 1023/1024)" }
    ],
    answer: "c",
    solution: `Subnormal has exp <code>00000</code> and smallest non-zero mantissa <code>0000000001</code>: $2^{-14} \\times (0 + 1/1024)$.`
  },
  {
    id: 8091, displayId: "Q91", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `In the 16-bit float from Q88, what is the largest positive <b>subnormal</b> number?`,
    options: [
      { key: "a", text: "2⁻¹⁴ × (1 + 0/1024)" },
      { key: "b", text: "2⁻¹⁴ × (0 + 1023/1024)" },
      { key: "c", text: "2⁻¹⁴ × (0 + 1/1024)" },
      { key: "d", text: "2¹⁵ × (1 + 1023/1024)" }
    ],
    answer: "b",
    solution: `Largest subnormal has exp <code>00000</code> and mantissa all 1s: $2^{-14} \\times (0 + 1023/1024)$.`
  },
  {
    id: 8092, displayId: "Q92", subject: "Computer Organization & Architecture", topic: "Number System", type: "MCQ", marks: 1,
    question: `In the 16-bit float from Q88, what is the largest positive normal number less than $1$?`,
    options: [
      { key: "a", text: "0x3BFF" },
      { key: "b", text: "0x3C00" },
      { key: "c", text: "0x3C01" },
      { key: "d", text: "0x3555" }
    ],
    answer: "a",
    solution: `<code>0x3C00 = 1.0</code>. One step below it is <code>0x3BFF</code> $= 2^{-1}(1 + 1023/1024) \\approx 0.99951$.`
  }
];
