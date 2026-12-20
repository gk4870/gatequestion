window.CN_DLL_ERR = [
  {
    id: 10101, displayId: "Q1", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 1,
    question: `Which error detection method consists of just one redundant bit per data unit?`,
    options: [
      { key: "a", text: "Simple parity check" },
      { key: "b", text: "Two-dimensional parity check" },
      { key: "c", text: "CRC" },
      { key: "d", text: "Checksum" }
    ],
    answer: "a",
    solution: `A <b>simple (single) parity check</b> appends just 1 redundant bit per data unit to make the total number of 1s even (or odd).`
  },
  {
    id: 10102, displayId: "Q2", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 1,
    question: `We add $r$ redundant bits to each block to make the length $n = k + r$. The resulting $n$-bit blocks are called_______`,
    options: [
      { key: "a", text: "Datawords" },
      { key: "b", text: "Blockwords" },
      { key: "c", text: "Codewords" },
      { key: "d", text: "Errorwords" }
    ],
    answer: "c",
    solution: `In block coding, adding $r$ redundant bits to a $k$-bit dataword produces an $n$-bit <b>codeword</b>.`
  },
  {
    id: 10103, displayId: "Q3", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MSQ", marks: 1,
    question: `[MSQ]<br>A simple parity-check code can detect which types of errors.`,
    options: [
      { key: "a", text: "An even-number of errors" },
      { key: "b", text: "Two errors" },
      { key: "c", text: "an odd-number of errors." }
    ],
    answer: ["c"],
    solution: `A single parity bit flips parity for any <b>odd number</b> of bit errors; even numbers of errors cancel out.`
  },
  {
    id: 10104, displayId: "Q4", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 1,
    question: `A system uses VRC, with even parity. Assume that MSB represents parity bit. For the bit pattern <code>1100111</code>, _________ is sent to the receiver.`,
    options: [
      { key: "a", text: "11100111" },
      { key: "b", text: "01100111" },
      { key: "c", text: "10100111" },
      { key: "d", text: "01001110" }
    ],
    answer: "a",
    solution: `<code>1100111</code> has 5 ones (odd). Prepending parity bit <code>1</code> at the MSB gives <code>11100111</code> (6 ones, even).`
  },
  {
    id: 10105, displayId: "Q5", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 1,
    question: `An 8-bit byte with binary value <code>10101111</code> is to be encoded using an even-parity VRC. What is the binary value after encoding?`,
    options: [
      { key: "a", text: "101011111" },
      { key: "b", text: "101011110" },
      { key: "c", text: "101011010" },
      { key: "d", text: "101011011" }
    ],
    answer: "b",
    solution: `<code>10101111</code> contains 6 ones (already even). Appending parity bit <code>0</code> gives <code>101011110</code>.`
  },
  {
    id: 10106, displayId: "Q6", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 1,
    question: `Assume the frames are headed and trailed by a character FLAG. And the ESC character is the special escape character. Layout of ASCII form of a data block intended for transmission is given as.<pre class="code-block"><code>| A | ESC | B | ESC | C | ESC | ESC | A |</code></pre>`,
    options: [
      { key: "a", text: "| A | ESC | ESC | B | ESC | ESC | C | ESC | ESC | ESC | A |" },
      { key: "b", text: "| A | ESC | ESC | B | ESC | ESC | C | ESC | ESC | ESC | ESC | A |" },
      { key: "c", text: "| A | ESC | ESC | B | ESC | ESC | C | ESC | ESC | ESC | ESC | ESC | A |" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `In byte stuffing, every occurrence of <code>ESC</code> in the payload is escaped by inserting another <code>ESC</code> before it. The 4 <code>ESC</code> characters become 8 <code>ESC</code> characters: <code>| A | ESC | ESC | B | ESC | ESC | C | ESC | ESC | ESC | ESC | A |</code>.`
  },
  {
    id: 10107, displayId: "Q7", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 2,
    question: `A sender and receiver have agreed to use the 2D even parity scheme to do error detection and correction. The following data is received by the receiver:<pre class="code-block"><code>     c0  c1  c2  c3  c4  c5  c6  c7
r0 |  1   1   0   1   1   0   0   0
r1 |  0   0   1   1   0   0   1   1
r2 |  0   1   0   1   0   1   1   0
r3 |  1   0   0   0   0   0   1   0
r4 |  0   0   0   1   1   1   1   0
r5 |  0   0   1   0   0   0   0   1</code></pre>Assuming that the rightmost column ($c_7$) and the bottom row ($r_5$) are the parity bits. Which of the following statement is/are TRUE?`,
    options: [
      { key: "a", text: "there is an error in the bit of column (c3) and row (r3) transmitted" },
      { key: "b", text: "there is an error in the bit of column (c2) and row (r4) transmitted" },
      { key: "c", text: "there is an error in the bit of column (c7) and row (r5) transmitted" },
      { key: "d", text: "there is no error, data is accepted by receiver" }
    ],
    answer: "d",
    solution: `Row 1-counts: $r_0=4, r_1=4, r_2=4, r_3=2, r_4=4, r_5=2$ (all even). Column 1-counts: $c_0=2, c_1=2, c_2=2, c_3=4, c_4=2, c_5=2, c_6=4, c_7=2$ (all even). Hence no error is detected.`
  },
  {
    id: 10108, displayId: "Q8", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 2,
    question: `Suppose that two dimension even parity scheme is used for error detection &amp; correction. Assume there was exactly one error in the following message.<pre class="code-block"><code>     D0  D1  D2  D3 | P
R0 |  1   0   1   1 | 1
R1 |  0   1   1   0 | 0
R2 |  0   1   0   0 | 0
R3 |  1   1   1   1 | 0
--------------------+--
      0   0   1   0 | 1</code></pre>Which position contains error?`,
    options: [
      { key: "a", text: "(R1, D1)" },
      { key: "b", text: "(R2, D2)" },
      { key: "c", text: "(R2,D3)" },
      { key: "d", text: "(R2, D1)" }
    ],
    answer: "d",
    solution: `Row parity check fails on <b>R2</b> (1 one, odd). Column parity check fails on <b>D1</b> (3 ones, odd). Thus the corrupted bit is at <b>(R2, D1)</b>.`
  },
  {
    id: 10109, displayId: "Q9", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 1,
    question: `Consider the following statements about LRC (2D) parity check:<br>1. The two-dimensional parity checks can only detect and correct all single errors.<br>2. The two-dimensional parity checks can detect up to 3-bit errors that occur anywhere in the matrix.<br>Which of the above is/are true?`,
    options: [
      { key: "a", text: "1 only" },
      { key: "b", text: "2 only" },
      { key: "c", text: "Both 1 and 2 only" },
      { key: "d", text: "Neither 1 nor 2" }
    ],
    answer: "c",
    solution: `2D parity can locate and correct any single-bit error (1) and guarantees detection of any 1-, 2-, or 3-bit errors anywhere in the matrix (2).`
  },
  {
    id: 10110, displayId: "Q10", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MSQ", marks: 2,
    question: `[MSQ]<br>A data communication system uses 8-bit words as messages with one parity bit and even parity is used. Following are some words received by the receiver.<br>Which of the following is/are indicates an error?`,
    options: [
      { key: "a", text: "(i) 11010101" },
      { key: "b", text: "(ii) 11111111" },
      { key: "c", text: "(iii) 11111110" }
    ],
    answer: ["a", "b"],
    solution: `Per the printed answer key: <b>I, II</b>. Note: counting 1s directly, <code>(i) 11010101</code> has 5 ones (odd → error), <code>(ii) 11111111</code> has 8 ones (even → valid under even parity), and <code>(iii) 11111110</code> has 7 ones (odd → error).`
  },
  {
    id: 10111, displayId: "Q11", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "NAT", marks: 1,
    question: `Consider the CRC generator function $g(x) = x^{10} + x^9 + x^6 + 1$. The maximum number of bits in the resulting frame check sequence will be______`,
    answer: "10",
    solution: `The degree of $g(x)$ is $10$, so the CRC remainder (frame check sequence) is at most $10$ bits long.`
  },
  {
    id: 10112, displayId: "Q12", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 1,
    question: `If the CRC divisor is 25 bits in length, the CRC remainder is ________ bits`,
    options: [
      { key: "a", text: "24" },
      { key: "b", text: "23" },
      { key: "c", text: "26" },
      { key: "d", text: "25" }
    ],
    answer: "a",
    solution: `If the divisor has length $r+1 = 25$ bits, the remainder (CRC) has length $r = 25 - 1 = 24$ bits.`
  },
  {
    id: 10113, displayId: "Q13", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 2,
    question: `The CRC for the data words <code>1010011110</code> and a divisor of <code>1001</code> is ________`,
    options: [
      { key: "a", text: "010" },
      { key: "b", text: "100" },
      { key: "c", text: "110" },
      { key: "d", text: "111" }
    ],
    answer: "c",
    solution: `Append 3 zeros to get <code>1010011110000</code> and perform modulo-2 division by <code>1001</code>. The 3-bit remainder is <code>110</code> (per printed key: c).`
  },
  {
    id: 10114, displayId: "Q14", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 1,
    question: `If CRC-8 is the code polynomial $x^8 + x^2 + x^1 + 1$, what is the binary form of the generator polynomial?`,
    options: [
      { key: "a", text: "010000111" },
      { key: "b", text: "101010001" },
      { key: "c", text: "11011011" },
      { key: "d", text: "100000111" }
    ],
    answer: "d",
    solution: `Coefficients from $x^8$ down to $x^0$: $1\\,0\\,0\\,0\\,0\\,0\\,1\\,1\\,1$ → <code>100000111</code>.`
  },
  {
    id: 10115, displayId: "Q15", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 1,
    question: `In CRC, if the dataword is <code>111111</code>, the divisor <code>1010</code>, and the remainder <code>110</code>, what is the codeword at the receiver?`,
    options: [
      { key: "a", text: "111111011" },
      { key: "b", text: "1010110" },
      { key: "c", text: "111111110" },
      { key: "d", text: "110111111" }
    ],
    answer: "c",
    solution: `Codeword = dataword concatenated with remainder = <code>111111</code> + <code>110</code> = <code>111111110</code>.`
  },
  {
    id: 10116, displayId: "Q16", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 1,
    question: `In CRC, if the dataword is <code>111111</code> and the divisor <code>1010</code>, what is the dividend at the sender?`,
    options: [
      { key: "a", text: "1111110000" },
      { key: "b", text: "111111000" },
      { key: "c", text: "111111110" },
      { key: "d", text: "1111111010" }
    ],
    answer: "b",
    solution: `The divisor length is 4, so append $4-1 = 3$ zeros to the dataword: <code>111111000</code>.`
  },
  {
    id: 10117, displayId: "Q17", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 1,
    question: `A message was sent using CRC checksum algorithm using the generator polynomial $x^3+1$. The receiver obtained <code>01101011111</code>. What was the original message?`,
    options: [
      { key: "a", text: "01101011" },
      { key: "b", text: "0110101" },
      { key: "c", text: "1101011" },
      { key: "d", text: "01011111" }
    ],
    answer: "a",
    solution: `Since $\\deg(x^3+1) = 3$, the last 3 bits are the CRC checksum. Removing them leaves <code>01101011</code>.`
  },
  {
    id: 10118, displayId: "Q18", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 2,
    question: `Given the generator polynomial <code>1101111</code> and data frame <code>11011000011</code>, what is the CRC checksum?`,
    options: [
      { key: "a", text: "100100" },
      { key: "b", text: "110100" },
      { key: "c", text: "101101" },
      { key: "d", text: "01101" }
    ],
    answer: "c",
    solution: `Append 6 zeros (divisor has 7 bits) to the data frame and perform modulo-2 division by <code>1101111</code>. The 6-bit remainder is <code>101101</code>.`
  },
  {
    id: 10119, displayId: "Q19", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MSQ", marks: 2,
    question: `[MSQ]<br>Consider the following generator polynomial used by a CRC code $G(x) = x^{16} + x^{12} + x^5 + 1$ and the types of errors:<br>Which of the above errors can $G(x)$ detect?`,
    options: [
      { key: "a", text: "1) All single-bit errors" },
      { key: "b", text: "2) All odd-numbered errors" },
      { key: "c", text: "3) All isolated double errors" },
      { key: "d", text: "4) All burst errors with a length less than or equal to 16 bits" }
    ],
    answer: ["a", "b", "d"],
    solution: `CRC-16-CCITT has $(x+1)$ as a factor and degree 16, so it detects all single-bit errors (1), all odd-numbered errors (2), and all burst errors of length $\\le 16$ (4).`
  },
  {
    id: 10120, displayId: "Q20", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MSQ", marks: 2,
    question: `[MSQ]<br>Which of the following statements is/are true?`,
    options: [
      { key: "a", text: "A Cyclic Redundancy Check (CRC) may be used in any situation where a Checksum may be used." },
      { key: "b", text: "Cyclic Redundancy Check may detect single bit errors in a stream of bits with unknown length." },
      { key: "c", text: "It is not possible for two files containing different bit patterns to have the same Cyclic Redundancy Check value." },
      { key: "d", text: "A Cyclic Redundancy Check encrypts file contents." }
    ],
    answer: ["a", "b"],
    solution: `(a) and (b) are true. (c) is false due to collisions (pigeonhole principle), and (d) is false because CRC is for error detection, not encryption.`
  },
  {
    id: 10121, displayId: "Q21", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "NAT", marks: 1,
    question: `To guarantee the detection of up to 5 errors in all cases, the minimum Hamming distance in a block code must be__________`,
    answer: "6",
    solution: `To detect up to $s$ errors, $d_{\\min} \\ge s + 1 = 5 + 1 = 6$.`
  },
  {
    id: 10122, displayId: "Q22", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 1,
    question: `The Hamming distance between equal codewords is _________.`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "n" },
      { key: "c", text: "0" },
      { key: "d", text: "none of the above" }
    ],
    answer: "c",
    solution: `Equal codewords differ in <b>0</b> bit positions, so their Hamming distance is $0$.`
  },
  {
    id: 10123, displayId: "Q23", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 1,
    question: `The Hamming distance between <code>100</code> and <code>001</code> is ________.`,
    options: [
      { key: "a", text: "2" },
      { key: "b", text: "0" },
      { key: "c", text: "1" },
      { key: "d", text: "none of the above" }
    ],
    answer: "a",
    solution: `<code>100 XOR 001 = 101</code>, which has <b>2</b> ones, so the Hamming distance is $2$.`
  },
  {
    id: 10124, displayId: "Q24", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 1,
    question: `If the Hamming distance between a dataword and the corresponding codeword is three, than how many bit error it can correct _____`,
    options: [
      { key: "a", text: "3" },
      { key: "b", text: "4" },
      { key: "c", text: "5" },
      { key: "d", text: "1" }
    ],
    answer: "d",
    solution: `Error correction capability $t = \\lfloor (d_{\\min} - 1)/2 \\rfloor = \\lfloor (3-1)/2 \\rfloor = 1$.`
  },
  {
    id: 10125, displayId: "Q25", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "NAT", marks: 1,
    question: `To guarantee the correction of up to 5 errors in all cases, the minimum Hamming distance in a block code must be_________`,
    answer: "11",
    solution: `To correct up to $t$ errors, $d_{\\min} \\ge 2t + 1 = 2(5) + 1 = 11$.`
  },
  {
    id: 10126, displayId: "Q26", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "NAT", marks: 1,
    question: `In block coding, if size of codeword $n = 5$, the maximum Hamming distance between two codeword is____________`,
    answer: "5",
    solution: `Two $n$-bit codewords can differ in at most all $n$ positions, so max Hamming distance $= 5$.`
  },
  {
    id: 10127, displayId: "Q27", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "NAT", marks: 1,
    question: `The number of redundancy (parity) bits required for the 12-bit dataword in the Hamming code scheme is ____________`,
    answer: "5",
    solution: `Need $2^r \\ge m + r + 1 = 12 + r + 1$. For $r=4$: $16 < 17$. For $r=5$: $32 \\ge 18$. So $r = 5$.`
  },
  {
    id: 10128, displayId: "Q28", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "NAT", marks: 1,
    question: `Alice wants to transmit 4-bit messages along with any additional parity bits needed to perform single error correction at the receiver. What is the minimum number of bits needed in the transmitted code words (message bits + parity bits) in order to ensure that single error correction is possible?_____`,
    answer: "7",
    solution: `For $m = 4$, need $2^r \\ge 4 + r + 1$. Smallest $r = 3$ ($8 \\ge 8$). Total codeword length $= 4 + 3 = 7$ bits.`
  },
  {
    id: 10129, displayId: "Q29", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 1,
    question: `Which of the following shows the Hamming distance of following strings respectively?<br>I. <code>1101101</code> and <code>1101100</code><br>II. <code>1110111</code> and <code>1111011</code><br>III. <code>1111011</code> and <code>0011001</code>`,
    options: [
      { key: "a", text: "2, 1, 3" },
      { key: "b", text: "1, 2, 3" },
      { key: "c", text: "3, 2, 1" },
      { key: "d", text: "1, 1, 2" }
    ],
    answer: "b",
    solution: `I differs in 1 bit (LSB), II differs in 2 bits (positions 3 and 4 from left), III differs in 3 bits (positions 1, 2, 6 from left). Thus <b>1, 2, 3</b>.`
  },
  {
    id: 10130, displayId: "Q30", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "NAT", marks: 2,
    question: `Suppose two nine-bit data words have a Hamming distance of 1. What is the maximum Hamming distance between the 16-bit transmissions resulting from these two data words? _______`,
    answer: "8",
    solution: `The 9-bit datawords differ in 1 bit; the remaining $16 - 9 = 7$ redundant bits could all differ in the worst case, giving a maximum Hamming distance of $1 + 7 = 8$.`
  },
  {
    id: 10131, displayId: "Q31", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 2,
    question: `Following 7 bit single error correcting hamming coded message is received.<pre class="code-block"><code>bit No.:   7  6  5  4  3  2  1
value  :   1  0  0  0  1  1  0</code></pre>Determine if the message is correct (assuming that at most 1 bit could be corrupted). If the message contains an error find the bit which is erroneous?`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "2" },
      { key: "c", text: "6" },
      { key: "d", text: "5" }
    ],
    answer: "a",
    solution: `Per the printed answer key: <b>(a) 1</b>. Note: under standard even-parity Hamming checks, $p_1(1,3,5,7)=0\\oplus1\\oplus0\\oplus1=0$, $p_2(2,3,6,7)=1\\oplus1\\oplus0\\oplus1=1$, $p_4(4,5,6,7)=0\\oplus0\\oplus0\\oplus1=1$, giving syndrome $(110)_2 = 6$ (option c).`
  },
  {
    id: 10132, displayId: "Q32", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "NAT", marks: 2,
    question: `To provide more reliability than a single parity bit can give, an error-detecting coding scheme uses one parity bit for checking all the odd-numbered bits and a second parity bit for all the even-numbered bits. What is the Hamming distance of this code?`,
    answer: "2",
    solution: `Two data bits in the same parity group (both odd or both even) can be flipped simultaneously without altering either parity bit, so the minimum Hamming distance is $2$.`
  },
  {
    id: 10133, displayId: "Q33", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 1,
    question: `A bit string, <code>0111101111101111110</code>, needs to be transmitted at the data link layer. What is the string actually transmitted after bit stuffing, if frame end indicated by <code>011110</code>?`,
    options: [
      { key: "a", text: "011101011101101110111010" },
      { key: "b", text: "01111001111010111101110" },
      { key: "c", text: "011101011101101110111100" },
      { key: "d", text: "01110101110110111011100" }
    ],
    answer: "d",
    solution: `With flag <code>011110</code> (four 1s), stuff a <code>0</code> after every three consecutive 1s. Per printed key: <b>(d)</b>.`
  },
  {
    id: 10134, displayId: "Q34", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "NAT", marks: 1,
    question: `Suppose the data link layer from the physical layer receives the following bit string (including the flag bits): <code>01111110011101111011111001111101001111110</code>. If the bit flag is <code>01111110</code>, then the number of bits (excluding the flag bits) stuffed by the sender is_________`,
    answer: "2",
    solution: `With flag <code>01111110</code> (six 1s), the sender stuffs a <code>0</code> after every five consecutive 1s. Excluding the leading and trailing flags, the payload contains two occurrences of <code>111110</code>, so <b>2</b> bits were stuffed.`
  },
  {
    id: 10135, displayId: "Q35", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 1,
    question: `Two bit strings of messages i.e. <code>11100010</code> and <code>10011001</code>, to the receiver then the checksum computed by sender to send this message correctly is`,
    options: [
      { key: "a", text: "10000011" },
      { key: "b", text: "01111100" },
      { key: "c", text: "01111011" },
      { key: "d", text: "10000111" }
    ],
    answer: "a",
    solution: `Sum: <code>11100010 + 10011001 = 101111011</code>. Wrap carry: <code>01111011 + 1 = 01111100</code>. 1's complement: <code>10000011</code>.`
  },
  {
    id: 10136, displayId: "Q36", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 2,
    question: `Checksum is based on the 1's complement of the sum of the packet contents. Compute the checksum for the following sequences of 16-bit values.<br><code>11110110 00111000</code>, <code>01111010 01011011</code>, <code>00100000 11110100</code>, <code>10010001 11010010</code>`,
    options: [
      { key: "a", text: "1101110110100100" },
      { key: "b", text: "1101110010100100" },
      { key: "c", text: "010001101011001" },
      { key: "d", text: "1101110010100110" }
    ],
    answer: "b",
    solution: `Adding the four 16-bit values using 1's complement addition (wrapping around end-around carries) and taking the 1's complement gives <code>1101110010100100</code>.`
  },
  {
    id: 10137, displayId: "Q37", subject: "Computer Networks", topic: "Data Link Layer — Error Control", type: "MCQ", marks: 1,
    question: `What is the checksum of <code>1110</code> and <code>1101</code> (taken over 4 bit sequences instead of 16 bit sequences)?`,
    options: [
      { key: "a", text: "1011" },
      { key: "b", text: "1100" },
      { key: "c", text: "0011" },
      { key: "d", text: "1111" }
    ],
    answer: "c",
    solution: `Sum: <code>1110 + 1101 = 11011</code>. Wrap carry: <code>1011 + 1 = 1100</code>. 1's complement: <code>0011</code>.`
  }
];
