window.TOC_REGULAR_2 = [
  {
    id: 14051, displayId: "Q46", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Match the regular expression with its description:<br>(1) $(0 \\cup 1)^*01(0 \\cup 1)^*$<br>(2) $1^*0^*$<br>(3) $(10 \\cup 0)^*(1 \\cup 10)^*$<br>(4) $0^*(1 \\cup 000^*)^*0^*$<br><br>i. All strings which don't contain the substring 101.<br>ii. Strings containing the substring 01.<br>iii. Strings of the form <code>111...000...</code> (zero or more 1s followed by zero or more 0s).<br>iv. All strings where each occurrence of 00 precedes all occurrences of 11.`,
    options: [
      { key: "a", text: "1-ii, 2-iii, 3-i, 4-iv" },
      { key: "b", text: "1-ii, 2-iii, 3-iv, 4-i" },
      { key: "c", text: "1-iv, 2-iii, 3-ii, 4-i" },
      { key: "d", text: "1-iii, 2-ii, 3-i, 4-iv" }
    ],
    answer: "b",
    solution: `(1) contains <code>01</code> &rarr; ii.<br>(2) $1^*0^*$ &rarr; iii.<br>(3) $(10 \\cup 0)^*(1 \\cup 10)^*$ allows <code>00</code> only in the first part and <code>11</code> only in the second part &rarr; iv.<br>(4) $0^*(1 \\cup 000^*)^*0^*$ separates any two <code>1</code>s by either nothing or at least two <code>0</code>s, so <code>101</code> never occurs &rarr; i.<br><em>PDF typo:</em> Option (b) prints <code>4-I</code> instead of <code>4-i</code>.<br>Answer: (b).`
  },
  {
    id: 14052, displayId: "Q47", subject: "Theory of Computation", topic: "Regular Expressions", type: "NAT", marks: 1,
    question: `How many of the following are true?<br>(i) $(ab)^*a = a(ba)^*$<br>(ii) $(a \\cup b)^* b (a \\cup b)^* = a^* b (a \\cup b)^*$<br>(iii) $[(a \\cup b)^* b (a \\cup b)^* \\cup (a \\cup b)^* a (a \\cup b)^*] = (a \\cup b)^*$<br>(iv) $[(a \\cup b)^* b (a \\cup b)^* \\cup (a \\cup b)^* a (a \\cup b)^*] = (a \\cup b)^+$<br>(v) $[(a \\cup b)^* ba (a \\cup b)^* \\cup a^*b^*] = (a \\cup b)^*$`,
    answer: "4",
    solution: `&bull; (i) <strong>True:</strong> Shifting identity $(PQ)^*P = P(QP)^*$.<br>&bull; (ii) <strong>True:</strong> Both match all strings containing at least one <code>b</code>.<br>&bull; (iii) <strong>False:</strong> LHS requires at least one <code>a</code> or <code>b</code>, so it excludes $\\lambda$.<br>&bull; (iv) <strong>True:</strong> Matches $(a \\cup b)^+$.<br>&bull; (v) <strong>True:</strong> Any string either contains <code>ba</code> or has all <code>a</code>'s before all <code>b</code>'s ($a^*b^*$).<br>Thus <strong>4</strong> statements are true.<br>Answer: 4.`
  },
  {
    id: 14053, displayId: "Q48", subject: "Theory of Computation", topic: "Regular Expressions", type: "MSQ", marks: 1,
    question: `Which of the following regular expressions are equivalent to $R = (bba + aab + ab + b + a)^+ + \\lambda$?`,
    options: [
      { key: "a", text: "(a*b*)*" },
      { key: "b", text: "(a*b*)+ + λ" },
      { key: "c", text: "(a + b + aa)*" },
      { key: "d", text: "(a + b)*" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `Since $R$ includes $a$, $b$, and $\\lambda$ under Kleene plus, $R = (a+b)^*$. All four expressions evaluate to $(a+b)^*$.<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 14054, displayId: "Q49", subject: "Theory of Computation", topic: "Regular Expressions", type: "MSQ", marks: 1,
    question: `Which of the following regular expressions are equivalent to $\\varepsilon + 1^*(011)^*(1^*(011)^*)^*$?`,
    options: [
      { key: "a", text: "(1 + 011)*" },
      { key: "b", text: "1*(011)*" },
      { key: "c", text: "(1 + (011)*)*" },
      { key: "d", text: "(1011)*" }
    ],
    answer: ["a", "c"],
    solution: `Using $\\varepsilon + RR^* = R^*$ with $R = 1^*(011)^*$, the expression simplifies to $(1^*(011)^*)^* = (1 + 011)^* = (1 + (011)^*)^*$.<br>Answer: (a), (c).`
  },
  {
    id: 14055, displayId: "Q50", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `If $r$ and $s$ are regular expressions, write $r \\le s$ to mean $L(r) \\subseteq L(s)$. Then which of the following are true?<br>(i) $r^* \\mid s^* \\le (r \\mid s)^*$<br>(ii) $(r \\mid s)^* \\le r^* \\mid s^*$<br>(iii) $(r^*s^*)^* \\le (r \\mid s)^*$<br>(iv) $(r \\mid s)^* \\le (r^*s^*)^*$<br>(v) $(rs \\mid r)^*r \\le r(sr \\mid r)^*$`,
    options: [
      { key: "a", text: "i, ii, iii only" },
      { key: "b", text: "i, iii, iv only" },
      { key: "c", text: "ii, iii, iv only" },
      { key: "d", text: "All except ii" }
    ],
    answer: "d",
    solution: `&bull; (i) True.<br>&bull; (ii) False: $rs$ is in $(r \\mid s)^*$ but not in $r^* \\mid s^*$.<br>&bull; (iii) &amp; (iv) True: $(r^*s^*)^* = (r \\mid s)^*$.<br>&bull; (v) True: Both equal $(rs \\mid r)^*r = r(sr \\mid r)^*$ by shifting.<br>Answer: (d).`
  },
  {
    id: 14056, displayId: "Q51", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Which of the following is/are true?<br>(i) $(01)^*0 = 0(10)^*$<br>(ii) $(0+1)^*0(0+1)^*1(0+1) = (0+1)^*01(0+1)^*$<br>(iii) $(0+1)^*01(0+1)^* + 1^*0^* = (0+1)^*$<br>(iv) $(0(0+1)^*1 + 1(0+01)^*0)^* = (01+10)^*$`,
    options: [
      { key: "a", text: "i only" },
      { key: "b", text: "i and iii only" },
      { key: "c", text: "i, ii and iii only" },
      { key: "d", text: "All the above" }
    ],
    answer: "b",
    solution: `&bull; (i) True: shifting identity.<br>&bull; (ii) False: <code>01</code> is in RHS but not LHS (LHS has min length 3).<br>&bull; (iii) True: every binary string either contains <code>01</code> or belongs to $1^*0^*$.<br>&bull; (iv) False: <code>1000</code> is in LHS but not RHS.<br>Answer: (b).`
  },
  {
    id: 14057, displayId: "Q52", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Consider the following four regular expressions over $\\{a, b\\}$:<br>$E_1 = (ab + a^*b^*b^*)^*$<br>$E_2 = ((ab)^*(a^*b^*b^*)^*)^*$<br>$E_3 = (a + b)^*$<br>$E_4 = a(a + b)^*$<br>Which of the following statements is true?`,
    options: [
      { key: "a", text: "L(E2) = L(E3)" },
      { key: "b", text: "L(E3) = L(E4)" },
      { key: "c", text: "L(E1) = L(E4)" },
      { key: "d", text: "L(E2) = L(E4)" }
    ],
    answer: "a",
    solution: `Since $(a^*b^*)^* = (a+b)^*$ and $b^*b^* = b^*$, we have $L(E_1) = L(E_2) = L(E_3) = (a+b)^*$. Meanwhile $E_4$ does not contain $\\lambda$, so $L(E_3) \\ne L(E_4)$.<br>Answer: (a).`
  },
  {
    id: 14058, displayId: "Q53", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `What will be the regular expression for $L = \\{xwx : x, w \\in \\{0, 1\\}^*, |x| \\le 3\\}$?`,
    options: [
      { key: "a", text: "(0+1)^3 (0+1)* (0+1)^3" },
      { key: "b", text: "((0+1)+(0+1)^2+(0+1)^3) (0+1)* ((0+1)+(0+1)^2+(0+1)^3)" },
      { key: "c", text: "(λ+(0+1)+(0+1)^2+(0+1)^3) (0+1)* (λ+(0+1)+(0+1)^2+(0+1)^3)" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `Since $x = \\lambda$ is allowed ($|x| \\le 3$), $L$ actually accepts all strings in $(0+1)^*$. The PDF selects option (c) because it explicitly represents $(\\lambda + (0+1) + (0+1)^2 + (0+1)^3)$ for $x$ on both ends and $(0+1)^*$ for $w$.<br>Answer: (c).`
  },
  {
    id: 14059, displayId: "Q55", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `The regular expression $(a + b)^*a(a + b)^*$ represents the language of strings that:`,
    options: [
      { key: "a", text: "Contain exactly 1 a" },
      { key: "b", text: "Contain at least 1 a" },
      { key: "c", text: "Contain at most 1 a" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: `There is one mandatory <code>a</code> surrounded by arbitrary strings over $\\{a, b\\}$, so every string contains at least one <code>a</code>.<br>Answer: (b).`
  },
  {
    id: 14060, displayId: "Q56", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `The regular expression $(b^*ab^*ab^*)^*$ represents the language:`,
    options: [
      { key: "a", text: "L = {w : w ∈ Σ*, n_a(w) is divisible by 2}" },
      { key: "b", text: "Every b is followed by at least one a" },
      { key: "c", text: "L = {w : w ∈ Σ*, n_a(w) >= 2}" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `Each repetition of $b^*ab^*ab^*$ adds exactly two <code>a</code>'s, so $n_a(w)$ is even (divisible by 2).<br>Answer: (a).`
  },
  {
    id: 14061, displayId: "Q57", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Which of the following regular expressions generate all strings over $\\{0, 1\\}$ with an even number of <code>0</code>s?<br>(i) $1^*(00)^*1^*$ &nbsp;&nbsp; (ii) $1^*(010)^*1^*$<br>(iii) $(1^*01^*01^*)^*$ &nbsp;&nbsp; (iv) $1^*(01^*0)^*1^*$`,
    options: [
      { key: "a", text: "iii and iv only" },
      { key: "b", text: "ii, iii and iv only" },
      { key: "c", text: "iv only" },
      { key: "d", text: "iii only" }
    ],
    answer: "d",
    solution: `&bull; (i) fails on <code>1010</code>.<br>&bull; (ii) fails on <code>0000</code>.<br>&bull; (iii) generates all strings with an even number of <code>0</code>s.<br>&bull; (iv) fails on <code>0011100</code>.<br>Answer: (d).`
  },
  {
    id: 14062, displayId: "Q58", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Which of the following expressions best describes the language $L = \\{\\alpha \\in \\{0, 1\\}^* \\mid \\alpha \\text{ contains 1's only}\\}$?`,
    options: [
      { key: "a", text: "1*" },
      { key: "b", text: "1+" },
      { key: "c", text: "0 + 1*" },
      { key: "d", text: "1.(1)+" }
    ],
    answer: "b",
    solution: `In the PDF's intended sense, "contains 1's only" requires at least one <code>1</code> (excluding $\\lambda$), so it selects $1^+$.<br>Answer: (b).`
  },
  {
    id: 14063, displayId: "Q59", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Which of the following expressions best describes the language $L = \\{\\alpha \\in \\{0, 1\\}^* \\mid \\alpha \\text{ contains only 0's or only 1's}\\}$?`,
    options: [
      { key: "a", text: "0* + 1*" },
      { key: "b", text: "(00+) + (11+)" },
      { key: "c", text: "0+ + 1+" },
      { key: "d", text: "0(0 + 1)*1" }
    ],
    answer: "c",
    solution: `Consistent with Q58, the PDF selects $0^+ + 1^+$ (non-empty strings of only <code>0</code>'s or only <code>1</code>'s).<br>Answer: (c).`
  },
  {
    id: 14064, displayId: "Q60", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Let $\\Sigma = \\{0, 1\\}$, and $L = \\{\\alpha \\in \\Sigma^* \\mid \\alpha \\text{ contains an odd number of 1's}\\}$. Which regular expression best describes $L$?`,
    options: [
      { key: "a", text: "0*(10*10*)*10*" },
      { key: "b", text: "0*1(11)*0*" },
      { key: "c", text: "0*1*0*1*0*1" },
      { key: "d", text: "1(11)*" }
    ],
    answer: "a",
    solution: `$(10^*10^*)^*$ matches an even number of <code>1</code>'s, and appending $10^*$ adds one more <code>1</code>, giving an odd number of <code>1</code>'s with any number of <code>0</code>'s anywhere.<br>Answer: (a).`
  },
  {
    id: 14065, displayId: "Q61", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Let $\\Sigma = \\{0, 1\\}$, and $L = \\{\\alpha \\in \\Sigma^* \\mid \\text{any two 0's in } \\alpha \\text{ are separated by three 1's}\\}$. Which regular expression best describes $L$?`,
    options: [
      { key: "a", text: "(01110)*" },
      { key: "b", text: "(01110)* + 1*" },
      { key: "c", text: "1*(01110)* + 1*" },
      { key: "d", text: "1*(0111)*01* + 1*" }
    ],
    answer: "d",
    solution: `If there are no <code>0</code>s, the string matches $1^*$. If there is at least one <code>0</code>, it starts with $1^*$, has zero or more <code>0111</code> blocks followed by a final <code>0</code>, and ends with $1^*$: $1^*(0111)^*01^* + 1^*$.<br>Answer: (d).`
  },
  {
    id: 14066, displayId: "Q62", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Let $\\Sigma = \\{0, 1\\}$, and $L = \\{\\alpha \\in \\Sigma^* \\mid \\alpha \\text{ is a binary number divisible by 4}\\}$. Which regular expression best describes $L$?`,
    options: [
      { key: "a", text: "(0+1)*00" },
      { key: "b", text: "(0+1)*0" },
      { key: "c", text: "(0+1)*000" },
      { key: "d", text: "(0+1)*100" }
    ],
    answer: "a",
    solution: `A binary number is divisible by $4 = 2^2$ if it ends in <code>00</code>: $(0+1)^*00$.<br>Answer: (a).`
  },
  {
    id: 14067, displayId: "Q63", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Let $\\Sigma = \\{0, 1\\}$, and $L = \\{\\alpha \\in \\Sigma^* \\mid \\alpha \\text{ does not contain 11}\\}$. Which regular expression best describes $L$?`,
    options: [
      { key: "a", text: "0*(10)*" },
      { key: "b", text: "0*(10+)*(1+ε)" },
      { key: "c", text: "(0*10*10*)*" },
      { key: "d", text: "(0+10)*" }
    ],
    answer: "b",
    solution: `Every <code>1</code> (except possibly the last) must be followed by at least one <code>0</code> ($10^+$).<br>&bull; (a) rejects <code>101</code>.<br>&bull; (c) accepts <code>11</code>.<br>&bull; (d) rejects <code>101</code>.<br>&bull; (b) $0^*(10^+)^*(1+\\varepsilon)$ accepts exactly all strings with no <code>11</code>.<br>Answer: (b).`
  },
  {
    id: 14068, displayId: "Q65", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Which of the following regular expressions define the same language?<br>(1) $(ab)^*$ &nbsp;&nbsp; (2) $(aa^*b)^*a^*$<br>(3) $a^*b^*$ &nbsp;&nbsp; (4) $a^*(aba^*)^*$`,
    options: [
      { key: "a", text: "1 and 3 only" },
      { key: "b", text: "2 and 4 only" },
      { key: "c", text: "3 and 4 only" },
      { key: "d", text: "All define different languages" }
    ],
    answer: "b",
    solution: `Both (2) $(aa^*b)^*a^*$ and (4) $a^*(aba^*)^*$ represent all strings over $\\{a, b\\}$ with no <code>bb</code> and not starting with <code>b</code>.<br>Answer: (b).`
  },
  {
    id: 14069, displayId: "Q66", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Consider the language defined by the regular expression $(a \\mid b)^*b^+$. Which of the following regular expressions also define that language?<br>(1) $(a^*b^+) \\mid (b^*b^+)$<br>(2) $(ab \\mid bb)^*b^*$<br>(3) $(a \\mid b \\mid ba)^*b^+$`,
    options: [
      { key: "a", text: "(1) and (2)" },
      { key: "b", text: "(2) and (3)" },
      { key: "c", text: "Only (3)" },
      { key: "d", text: "Only (2)" }
    ],
    answer: "c",
    solution: `&bull; (1) cannot generate <code>abab</code>.<br>&bull; (2) cannot generate <code>bab</code>.<br>&bull; (3) since $(a \\mid b \\mid ba)^* = (a \\mid b)^*$, it matches $(a \\mid b)^*b^+$.<br>Answer: (c).`
  },
  {
    id: 14070, displayId: "Q67", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Which of the following defines a language different from the others?`,
    options: [
      { key: "a", text: "(a | b)* a b c" },
      { key: "b", text: "(a* b*)* a b c" },
      { key: "c", text: "(a | b) (a | b)* c" },
      { key: "d", text: "All are same" }
    ],
    answer: "c",
    solution: `(a) and (b) are equivalent since $(a \\mid b)^* = (a^*b^*)^*$. (c) generates <code>ac</code>, which neither (a) nor (b) generates.<br>Answer: (c).`
  },
  {
    id: 14071, displayId: "Q68", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Which of the following statements is/are correct?<br>I. $(a^*b^*)abc \\equiv (a \\mid b)^*abc$<br>II. $(a^*b^*)^*abc \\equiv (aa + ba + a^*b + (bb)^*a)^*abc$`,
    options: [
      { key: "a", text: "I only" },
      { key: "b", text: "II only" },
      { key: "c", text: "Both I & II" },
      { key: "d", text: "Neither I nor II" }
    ],
    answer: "b",
    solution: `I is false: <code>abaabc</code> is accepted by RHS but not LHS.<br>II is true: $(aa + ba + a^*b + (bb)^*a)^* = (a+b)^* = (a^*b^*)^*$.<br>Answer: (b).`
  },
  {
    id: 14072, displayId: "Q69", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `What is the best description of the language denoted by $R = 0(0+1)^*0$?`,
    options: [
      { key: "a", text: "Strings of zeros and ones with zeros occurring more frequently than ones" },
      { key: "b", text: "Strings from alphabet {0, 1} which begin and end with a zero" },
      { key: "c", text: "Strings from alphabet {0, 1} which begin and end with a zero and have an even number of zeroes" },
      { key: "d", text: "Strings from alphabet {0, 1} which begin with one or more zeros, followed by zero or more ones, followed by a zero" }
    ],
    answer: "b",
    solution: `$R = 0(0+1)^*0$ denotes all strings over $\\{0, 1\\}$ that begin and end with <code>0</code> (of length $\\ge 2$).<br>Answer: (b).`
  },
  {
    id: 14073, displayId: "Q70", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `What is the best description of the language denoted by $R = ((11 + 0)^*)^*$?`,
    options: [
      { key: "a", text: "Strings from {0, 1} in which there are an even number of 1s" },
      { key: "b", text: "Strings from {0, 1} in which ones always appear in pairs" },
      { key: "c", text: "Strings from {0, 1} in which ones occur twice as frequently as zeros" },
      { key: "d", text: "Strings from {0, 1} in which there are an even number of 1s and an odd number of zeroes" }
    ],
    answer: "b",
    solution: `$((11+0)^*)^* = (11+0)^*$. Every <code>1</code> appears in a consecutive pair <code>11</code>. (a) is false because <code>1010</code> has an even number of 1s but is not generated.<br>Answer: (b).`
  },
  {
    id: 14074, displayId: "Q71", subject: "Theory of Computation", topic: "Regular Expressions", type: "MCQ", marks: 1,
    question: `Which of the following languages is denoted by $R = 0^*10^*10^*10^*$?`,
    options: [
      { key: "a", text: "Strings from {0, 1} with an odd number of 1s" },
      { key: "b", text: "Strings from {0, 1} in which ones never appear together" },
      { key: "c", text: "Strings from {0, 1} in which there are exactly three ones" },
      { key: "d", text: "Strings from {0, 1} in which there are exactly three ones or no ones" }
    ],
    answer: "c",
    solution: `There are exactly three literal <code>1</code>'s separated/surrounded by arbitrary <code>0</code>'s.<br>Answer: (c).`
  },
  {
    id: 14075, displayId: "Q72", subject: "Theory of Computation", topic: "Regular Expressions", type: "NAT", marks: 1,
    question: `How many of the following regular expressions match all strings of <code>0</code>'s and <code>1</code>'s that do NOT contain the substring <code>011</code>?<br>(1) $((011)0^*1^*)^*$ &nbsp;&nbsp; (2) $(0^*1)^+0^* + 1^*0^*$<br>(3) $(01 \\mid 010 \\mid 100 \\mid 110)^*$ &nbsp;&nbsp; (4) $(0+1)^*0^* \\mid 1^*0^*$`,
    answer: "0",
    solution: `&bull; (1) generates <code>011</code>.<br>&bull; (2) generates <code>011</code> via $(0^1 1)(0^0 1)$.<br>&bull; (3) generates <code>01100</code>, which contains <code>011</code>.<br>&bull; (4) generates <code>011</code>.<br>So <strong>0</strong> of them are valid.<br>Answer: 0.`
  },
  {
    id: 14076, displayId: "Q73", subject: "Theory of Computation", topic: "Regular Expressions", type: "NAT", marks: 1,
    question: `How many strings of length less than 4 are in the language described by $(a + d)^*b(a + bc)^*$?`,
    answer: "12",
    solution: `&bull; Length 1: <code>b</code> (1 string)<br>&bull; Length 2: <code>ab</code>, <code>db</code>, <code>ba</code> (3 strings)<br>&bull; Length 3: <code>aab</code>, <code>adb</code>, <code>ddb</code>, <code>dab</code>, <code>baa</code>, <code>bbc</code>, <code>aba</code>, <code>dba</code> (8 strings)<br>Total = $1 + 3 + 8 = 12$.<br>Answer: 12.`
  },
  {
    id: 14077, displayId: "Q74", subject: "Theory of Computation", topic: "Regular Expressions", type: "NAT", marks: 1,
    question: `How many strings are there in the language defined by $((\\emptyset^* \\cap a) \\cup (\\emptyset \\cup b^*)) \\cap \\emptyset^*$?`,
    answer: "1",
    solution: `$((\\emptyset^* \\cap a) \\cup (\\emptyset \\cup b^*)) \\cap \\emptyset^* = (\\emptyset \\cup b^*) \\cap \\{\\lambda\\} = \\{\\lambda\\}$. Cardinality = 1.<br>Answer: 1.`
  },
  {
    id: 14078, displayId: "Q75", subject: "Theory of Computation", topic: "Regular Expressions", type: "NAT", marks: 1,
    question: `How many strings are there in the language defined by $(\\emptyset^* \\cup b) \\cap (b^* \\cup \\emptyset)$?`,
    answer: "2",
    solution: `$(\\emptyset^* \\cup b) \\cap (b^* \\cup \\emptyset) = \\{\\lambda, b\\} \\cap b^* = \\{\\lambda, b\\}$. Cardinality = 2.<br>Answer: 2.`
  },
  {
    id: 14079, displayId: "Q76", subject: "Theory of Computation", topic: "Regular Expressions", type: "NAT", marks: 1,
    question: `How many strings of length less than 5 are in the language described by $0^*1(0 + 1)^*01^*$?`,
    answer: "16",
    solution: `&bull; Length 1: 0 strings.<br>&bull; Length 2: <code>10</code> (1 string).<br>&bull; Length 3: <code>010</code>, <code>100</code>, <code>110</code>, <code>101</code> (4 strings).<br>&bull; Length 4: <code>0010</code>, <code>0100</code>, <code>0101</code>, <code>0110</code>, <code>1000</code>, <code>1001</code>, <code>1010</code>, <code>1011</code>, <code>1100</code>, <code>1101</code>, <code>1110</code> (11 strings).<br>Total = $1 + 4 + 11 = 16$.<br>Answer: 16.`
  },
  {
    id: 14080, displayId: "Q77", subject: "Theory of Computation", topic: "Regular Expressions", type: "NAT", marks: 1,
    question: `Let $L$ be the language generated by $(a + b)^*b(a + ab)^*$. How many strings of length less than 4 are there in $L$?`,
    answer: "11",
    solution: `Every non-empty string containing at least one <code>b</code> is counted in the PDF formula:<br>$(2^1 - 1) + (2^2 - 1) + (2^3 - 1) = 1 + 3 + 7 = 11$.<br>Answer: 11.`
  },
  {
    id: 14081, displayId: "Q78", subject: "Theory of Computation", topic: "Regular Grammars & FA", type: "MCQ", marks: 1,
    question: `What is the regular expression for the language generated by the following grammar?<pre class="code-block">S -&gt; Aab
A -&gt; Aab | B
B -&gt; a</pre>`,
    options: [
      { key: "a", text: "aab(ba)*" },
      { key: "b", text: "aab(ab)*" },
      { key: "c", text: "aa(ab)*" },
      { key: "d", text: "ab(ab)*" }
    ],
    answer: "b",
    solution: `$A \\to Aab \\mid a$ generates $a(ab)^*$. Thus $S \\to Aab$ generates $a(ab)^*ab = aab(ab)^*$.<br>Answer: (b).`
  },
  {
    id: 14082, displayId: "Q79", subject: "Theory of Computation", topic: "Regular Grammars & FA", type: "MCQ", marks: 1,
    question: `Consider the following grammar $G$:<pre class="code-block">S -&gt; AabB
A -&gt; b | bA | &lambda;
B -&gt; aB | aa | &lambda;</pre>Which regular expression is equivalent to $L(G)$?`,
    options: [
      { key: "a", text: "b*abaa*" },
      { key: "b", text: "a*abb*" },
      { key: "c", text: "b*aba*" },
      { key: "d", text: "b+aba+" }
    ],
    answer: "c",
    solution: `$A$ generates $b^*$ and $B$ generates $a^*$. Therefore $S \\to AabB$ generates $b^*aba^*$.<br>Answer: (c).`
  },
  {
    id: 14083, displayId: "Q80", subject: "Theory of Computation", topic: "Regular Grammars & FA", type: "MCQ", marks: 1,
    question: `Consider the following grammar $G$:<pre class="code-block">S -&gt; AB | aAb
A -&gt; b | baA | &lambda;
B -&gt; aB | abB | &lambda;</pre>Which regular expression is equivalent to $L(G)$?`,
    options: [
      { key: "a", text: "(ba)*(b + λ)(a + b)*" },
      { key: "b", text: "(ba)*(b + λ)(a + ab)*" },
      { key: "c", text: "(ba)*(b + λ)(a + ab)* + a(b + ab)*b" },
      { key: "d", text: "a((ba)*(b + λ))b + (ba)*(b + λ)(a + ab)*" }
    ],
    answer: "d",
    solution: `$A$ generates $(ba)^*(b + \\lambda)$ and $B$ generates $(a + ab)^*$. Combining $AB + aAb$ gives $a((ba)^*(b + \\lambda))b + (ba)^*(b + \\lambda)(a + ab)^*$.<br>Answer: (d).`
  },
  {
    id: 14084, displayId: "Q81", subject: "Theory of Computation", topic: "Regular Grammars & FA", type: "MCQ", marks: 1,
    question: `Which of the following grammars generates the language $R = a(a+b)^*a + b(a+b)^*b$?`,
    options: [
      { key: "a", text: "S -> aSa | bSb | aS | bS | λ" },
      { key: "b", text: "S -> aAa | bAb,  A -> aA | bA | λ" },
      { key: "c", text: "S -> aAa | bAb,  A -> aA | bA | aAa | bAb | λ" },
      { key: "d", text: "Both b and c" }
    ],
    answer: "d",
    solution: `(a) generates $(a+b)^*$ (includes $\\lambda$). In both (b) and (c), $A$ generates $(a+b)^*$, so $S$ generates $a(a+b)^*a + b(a+b)^*b$.<br>Answer: (d).`
  },
  {
    id: 14085, displayId: "Q82", subject: "Theory of Computation", topic: "Regular Grammars & FA", type: "MCQ", marks: 1,
    question: `Which of the following grammars generates the language $R = aaa^+ + (ba+bb)^*a$?`,
    options: [
      { key: "a", text: "S -> aaX | Ya,  X -> aX | λ,  Y -> baYbbY | λ" },
      { key: "b", text: "S -> aX | Ya,   X -> aX | a,  Y -> baY | bbY | λ" },
      { key: "c", text: "S -> aaX | Ya,  X -> aX | a,  Y -> baY | bbY | λ" },
      { key: "d", text: "None of the above" }
    ],
    answer: "c",
    solution: `For $aaa^+$: $S \\to aaX, X \\to aX \\mid a$. For $(ba+bb)^*a$: $S \\to Ya, Y \\to baY \\mid bbY \\mid \\lambda$. This matches (c).<br>Answer: (c).`
  },
  {
    id: 14086, displayId: "Q83", subject: "Theory of Computation", topic: "Regular Grammars & FA", type: "MCQ", marks: 1,
    question: `Which of the following grammars generates $L(a^*a(a+ba)^*)$?`,
    options: [
      { key: "a", text: "S -> S1 | S2,   S1 -> aA, A -> aA | λ,  S2 -> aS2 | baS2 | λ" },
      { key: "b", text: "S -> S1S2 | S1, S1 -> aA, A -> aA | λ,  S2 -> aS2 | baS2 | λ" },
      { key: "c", text: "S -> S1S2 | a,  S1 -> aA, A -> aA | a,  S2 -> aS2 | baS2 | λ" },
      { key: "d", text: "Both B and C" }
    ],
    answer: "d",
    solution: `$a^*a(a+ba)^* = aa^*(a+ba)^*$.<br>&bull; (a) generates $aa^* + (a+ba)^*$, which accepts <code>ba</code> (invalid).<br>&bull; (b) generates $aa^*(a+ba)^* + aa^* = aa^*(a+ba)^*$.<br>&bull; (c) generates $aa^+(a+ba)^* + a = aa^*(a+ba)^*$ (since $a$ is covered separately and $S_1$ generates $aa^+$).<br>Wait: checking <code>aba</code> in (c): $S \\to S_1S_2 \\to aa(ba)$. Valid! Checking <code>a</code>: $S \\to a$. Valid!<br>Answer: (d).`
  },
  {
    id: 14087, displayId: "Q84", subject: "Theory of Computation", topic: "Regular Grammars & FA", type: "MCQ", marks: 1,
    question: `Which of the following grammars is a right regular grammar with the same language as $(a^* \\cup b^*) \\cap (a^*b^*)$?`,
    options: [
      { key: "a", text: "S -> AB,    A -> aA | ε,  B -> bB | ε" },
      { key: "b", text: "S -> A | B, A -> Aa | ε,  B -> Bb | ε" },
      { key: "c", text: "S -> A | B, A -> aA | a,  B -> Bb | a" },
      { key: "d", text: "S -> A | B, A -> aA | ε,  B -> bB | a" }
    ],
    answer: "d",
    solution: `$(a^* \\cup b^*) \\cap (a^*b^*) = a^* \\cup b^*$.<br><em>PDF quirk:</em> The handwritten solution derives the correct grammar <code>S -&gt; A | B, A -&gt; aA | ε, B -&gt; bB | ε</code> and marks option (d), even though option (d) in the printed question has a typo <code>B -&gt; bB | a</code> instead of <code>B -&gt; bB | ε</code>.<br>Answer: (d).`
  },
  {
    id: 14088, displayId: "Q85", subject: "Theory of Computation", topic: "Finite Automata", type: "MCQ", marks: 1,
    question: `Consider the following NFA (start: <code>q0</code>, final: <code>q1</code>):<pre class="code-block">-&gt; q0 --(0,1)--&gt; (q1)
   (q1) --(0)--&gt; (q1)  [self-loop]
   (q1) --(0)--&gt; q0
   (q1) --(λ)--&gt; q2
   q2 --(1)--&gt; (q1)</pre>Which of the following strings is NOT accepted by this NFA?`,
    options: [
      { key: "a", text: "00000000" },
      { key: "b", text: "01001" },
      { key: "c", text: "111110010" },
      { key: "d", text: "None" }
    ],
    answer: "d",
    solution: `Eliminating $\\lambda$ gives a self-loop on <code>q1</code> for both <code>0</code> and <code>1</code>. Thus the NFA accepts $(0+1)^+$, i.e., every non-empty binary string. All of (a), (b), and (c) are accepted.<br>Answer: (d).`
  },
  {
    id: 14089, displayId: "Q86", subject: "Theory of Computation", topic: "Finite Automata", type: "MCQ", marks: 1,
    question: `Consider the following NFA (start: <code>q1</code>, final: <code>q3</code>):<pre class="code-block">-&gt; q1 --(a)--&gt; q2
   q1 --(b)--&gt; q2
   q1 --(a)--&gt; (q3)
   q2 --(b)--&gt; (q3)
   (q3) --(a)--&gt; q2
   (q3) --(b)--&gt; q1</pre>Which of the following strings is accepted by the given NFA?`,
    options: [
      { key: "a", text: "aaabbbbbb" },
      { key: "b", text: "aababb" },
      { key: "c", text: "abab" },
      { key: "d", text: "babaa" }
    ],
    answer: "c",
    solution: `Tracing <code>abab</code>: $q_1 \\xrightarrow{a} q_3 \\xrightarrow{b} q_1 \\xrightarrow{a} q_3$ — or $q_1 \\xrightarrow{a} q_2 \\xrightarrow{b} q_3 \\xrightarrow{a} q_2 \\xrightarrow{b} q_3$ (final). Thus <code>abab</code> is accepted.<br><em>PDF note:</em> The PDF writes the start state as <code>91, 92, 93</code> in the diagram (OCR/font artifact for <code>q1, q2, q3</code>).<br>Answer: (c).`
  },
  {
    id: 14090, displayId: "Q87", subject: "Theory of Computation", topic: "Finite Automata", type: "MCQ", marks: 1,
    question: `Consider the following DFA (start: <code>A</code>, final: <code>D</code>):<pre class="code-block">State | 0 | 1
-&gt; A  | B | C
   B  | ? | D
   C  | C | ?
  (D) | A | B</pre>If the input is <code>011100101</code>, which edge of the automaton is NOT traversed?`,
    options: [
      { key: "a", text: "CD" },
      { key: "b", text: "AC" },
      { key: "c", text: "BC" },
      { key: "d", text: "BD" }
    ],
    answer: "a",
    solution: `Tracing <code>011100101</code> from <code>A</code>:<br><code>0</code>: AB &rarr; <code>1</code>: BD &rarr; <code>1</code>: DB &rarr; <code>1</code>: BD &rarr; <code>0</code>: DA &rarr; <code>0</code>: AB &rarr; <code>1</code>: BD &rarr; <code>0</code>: DA &rarr; <code>1</code>: AC.<br>Edge <code>CD</code> is not traversed (and <code>BC</code> is not an edge in the automaton).<br>Answer: (a).`
  },
  {
    id: 14091, displayId: "Q88", subject: "Theory of Computation", topic: "Finite Automata", type: "MCQ", marks: 1,
    question: `Consider the following DFA (start: <code>A</code>, final: <code>D</code>):<pre class="code-block">State | 0 | 1
-&gt; A  | A | B
   B  | A | C
   C  | B | D
  (D) | C | D</pre>If string $S$ is accepted by this DFA, which of the following strings cannot be a suffix of $S$?`,
    options: [
      { key: "a", text: "111" },
      { key: "b", text: "111001" },
      { key: "c", text: "11011" },
      { key: "d", text: "0010111" }
    ],
    answer: "b",
    solution: `Wait: if $S$ ends in <code>111001</code>, tracing from any state on <code>111</code> reaches <code>D</code>; then <code>0</code> &rarr; <code>C</code>; <code>0</code> &rarr; <code>B</code>; <code>1</code> &rarr; <code>C</code> (not accepting). So <code>111001</code> cannot be a suffix of any accepted string.<br>Answer: (b).`
  },
  {
    id: 14092, displayId: "Q89", subject: "Theory of Computation", topic: "Finite Automata", type: "NAT", marks: 1,
    question: `How many of the following strings are accepted by the NFA below (start: <code>q0</code>, final: <code>q0</code>)?<pre class="code-block">-&gt; (q0) --(0,1)--&gt; q1
    q1  --(0)--&gt; (q0)
    q1  --(1)--&gt; q1   [self-loop]
    q1  --(0,λ)--&gt; q2
    q2  --(1)--&gt; q1</pre>(i) <code>00</code> &nbsp;&nbsp; (ii) <code>01001</code> &nbsp;&nbsp; (iii) <code>10010</code> &nbsp;&nbsp; (iv) <code>000</code> &nbsp;&nbsp; (v) <code>0000</code>`,
    answer: "2",
    solution: `The PDF's handwritten solution tests each string and concludes that (ii) <code>01001</code> and (iv) <code>000</code> are accepted, while (i), (iii), and (v) are not accepted &rarr; <strong>2</strong> strings.<br>Answer: 2.`
  },
  {
    id: 14093, displayId: "Q90", subject: "Theory of Computation", topic: "Finite Automata", type: "MCQ", marks: 1,
    question: `Consider the following DFA (start: <code>S0</code>, final: <code>S2</code>):<pre class="code-block">State | a  | b  | c
-&gt; S0 | S1 | S1 | S2
   S1 | S3 | S1 | S2
  (S2)| S3 | S3 | S2
   S3 | S3 | S3 | S3</pre>Which of the following strings is accepted by the DFA?`,
    options: [
      { key: "a", text: "aabbbcca" },
      { key: "b", text: "aabbbcccca" },
      { key: "c", text: "abbbcccc" },
      { key: "d", text: "bccccabc" }
    ],
    answer: "c",
    solution: `The DFA accepts strings ending in <code>c</code> such that once <code>c</code> occurs, no <code>a</code> or <code>b</code> may appear afterward. Only (c) <code>abbbcccc</code> satisfies this.<br>Answer: (c).`
  }
];
