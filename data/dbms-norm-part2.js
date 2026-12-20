window.DBMS_NORM_PART2 = [
  {
    id: 12171, displayId: "Q39", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `If a relation $R$ is in 2NF, then which of the following condition(s) must be satisfied by $R$?`,
    options: [
      { key: "a", text: "It must be in 1NF." },
      { key: "b", text: "All the non-key (non-prime) attributes should be dependent on key (prime) attributes." },
      { key: "c", text: "All the non-key (non-prime) attributes are independent of one another." },
      { key: "d", text: "All the non-key (non-prime) attributes should not be dependent on proper subsets of key (prime) attributes." }
    ],
    answer: ["a", "d"],
    solution: `A relation is in 2NF iff it is in 1NF and has no partial dependency (no non-prime attribute is functionally dependent on a proper subset of any candidate key). (Note: option (d) in the PDF omits "proper subsets of", explained in its handwritten solution.)<br>Answer: (a), (d).`
  },
  {
    id: 12172, displayId: "Q40", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `If a relation $R$ is in 3NF, then which of the following condition(s) must be satisfied by $R$?`,
    options: [
      { key: "a", text: "It must be in 2NF." },
      { key: "b", text: "All the non-key (non-prime) attributes are independent of one another." },
      { key: "c", text: "All the non-key (non-prime) attributes are dependent on one another." },
      { key: "d", text: "Every determinant of functional dependency should be candidate key." }
    ],
    answer: ["a", "b"],
    solution: `A relation is in 3NF iff it is in 2NF and has no transitive dependency (non-prime attributes do not determine other non-prime attributes). Condition (d) is the requirement for BCNF, not 3NF.<br>Answer: (a), (b).`
  },
  {
    id: 12173, displayId: "Q41", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `If a relation $R$ is in BCNF, then which of the following condition(s) must be satisfied by $R$?`,
    options: [
      { key: "a", text: "It must be in 3NF." },
      { key: "b", text: "All the non-key (non-prime) attributes are independent of one another." },
      { key: "c", text: "All the non-key (non-prime) attributes are dependent on one another." },
      { key: "d", text: "Every determinant of a non-trivial functional dependency should be a superkey (candidate key)." }
    ],
    answer: ["a", "b", "d"],
    solution: `BCNF implies 3NF (hence no non-prime &rarr; non-prime dependency), and additionally requires that for every non-trivial FD $X \\to Y$, $X$ is a superkey.<br>Answer: (a), (b), (d).`
  },
  {
    id: 12174, displayId: "Q42", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `A relation is in ____ if an attribute of a composite key is dependent on an attribute of another composite key.`,
    options: [
      { key: "a", text: "1NF" },
      { key: "b", text: "2NF" },
      { key: "c", text: "3NF" },
      { key: "d", text: "BCNF" }
    ],
    answer: "c",
    solution: `A dependency of the form $\\text{Prime} \\to \\text{Prime}$ (where the LHS is not a superkey) violates BCNF, but is allowed in 3NF.<br>Answer: (c).`
  },
  {
    id: 12175, displayId: "Q43", subject: "DBMS", topic: "Normalization", type: "NAT", marks: 1,
    question: `Suppose $R(A,B,C,D,E)$ satisfies $\\{AB \\to C, C \\to A, C \\to D\\}$. How many attributes of $R$ are prime attributes?`,
    answer: "4",
    solution: `Candidate keys: $ABE$ and $BCE$.<br>Prime attributes = $\\{A, B, C, E\\}$ (only $D$ is non-prime). Total = 4.<br>Answer: 4.`
  },
  {
    id: 12176, displayId: "Q44", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R(A,B,C,D)$ with FDs $\\{A \\to B, B \\to C, BC \\to A\\}$. Which statement is true?`,
    options: [
      { key: "a", text: "R is not in 2NF" },
      { key: "b", text: "R is in 2NF but not in 3NF" },
      { key: "c", text: "R is in 3NF but not in BCNF" },
      { key: "d", text: "R is in BCNF." }
    ],
    answer: "a",
    solution: `Candidate keys are $AD$ and $BD$. Since $B \\to C$ has proper subset $B$ of key $BD$ determining non-prime attribute $C$, it is a partial dependency, violating 2NF.<br>Answer: (a).`
  },
  {
    id: 12177, displayId: "Q45", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R(A,B,C,D,E)$ with FDs $\\{ABC \\to DE, E \\to BCD\\}$. Which statement is true?`,
    options: [
      { key: "a", text: "R is not in 2NF" },
      { key: "b", text: "R is in 2NF but not in 3NF" },
      { key: "c", text: "R is in 3NF but not in BCNF" },
      { key: "d", text: "R is in BCNF." }
    ],
    answer: "b",
    solution: `Candidate keys: $ABC$ and $AE$.<br>Checking $E \\to BCD$: $E$ is not a superkey, and $D$ is non-prime (wait: $E$ is a proper subset of $AE$, so strictly $E \\to D$ is a partial dependency violating 2NF too!).<br><strong>PDF answer: (b)</strong> — The PDF's handwritten solution treats $E \\to BCD$ as only a 3NF violation and selects <em>(b) R is in 2NF but not in 3NF</em>.`
  },
  {
    id: 12178, displayId: "Q46", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R(A,B,C,D,E)$ with FDs $\\{A \\to B, BC \\to E, ED \\to A\\}$. Which statement is true?`,
    options: [
      { key: "a", text: "R is not in 2NF" },
      { key: "b", text: "R is in 2NF but not in 3NF" },
      { key: "c", text: "R is in 3NF but not in BCNF" },
      { key: "d", text: "R is in BCNF." }
    ],
    answer: "c",
    solution: `Candidate keys: $ACD, BCD, CDE$. All 5 attributes $\\{A,B,C,D,E\\}$ are prime, so $R$ is automatically in 3NF. None of the LHS ($A, BC, ED$) is a superkey, so $R$ is not in BCNF.<br>Answer: (c).`
  },
  {
    id: 12179, displayId: "Q47", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R(A,B,C,D,E)$ with FDs $\\{ABC \\to DE, B \\to C\\}$. Which statement is true?`,
    options: [
      { key: "a", text: "R is not in 2NF" },
      { key: "b", text: "R is in 2NF but not in 3NF" },
      { key: "c", text: "R is in 3NF but not in BCNF" },
      { key: "d", text: "R is in BCNF." }
    ],
    answer: "a",
    solution: `Candidate key: $AB$. $B \\to C$ is a partial dependency (proper subset $B$ of key $AB$ determines non-prime $C$). Thus $R$ is not in 2NF.<br>Answer: (a).`
  },
  {
    id: 12180, displayId: "Q48", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R(A,B,C)$ with FDs $\\{AB \\to C, B \\to A, C \\to B\\}$. Which statement is true?`,
    options: [
      { key: "a", text: "R is not in 2NF" },
      { key: "b", text: "R is in 2NF but not in 3NF" },
      { key: "c", text: "R is in 3NF but not in BCNF" },
      { key: "d", text: "R is in BCNF." }
    ],
    answer: "d",
    solution: `Candidate keys: $B$ and $C$. Every determinant ($AB, B, C$) is a superkey, so $R$ is in BCNF.<br>Answer: (d).`
  },
  {
    id: 12181, displayId: "Q49", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R(A,B,C,D)$ with FDs $\\{A \\to BCD, B \\to C, CD \\to A\\}$. Which statement is true?`,
    options: [
      { key: "a", text: "R is not in 2NF" },
      { key: "b", text: "R is in 2NF but not in 3NF" },
      { key: "c", text: "R is in 3NF but not in BCNF" },
      { key: "d", text: "R is in BCNF." }
    ],
    answer: "c",
    solution: `Candidate keys: $A, CD, BD$. All attributes are prime, so $R$ is in 3NF. $B \\to C$ has non-superkey LHS $B$, so $R$ is not in BCNF.<br>Answer: (c).`
  },
  {
    id: 12182, displayId: "Q50", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Let $R(A,B,C,D,E)$ have FDs $\\{ABC \\to D, ABC \\to E, D \\to A, E \\to B\\}$. The highest normal form satisfied by $R$ is:`,
    options: [
      { key: "a", text: "BCNF" },
      { key: "b", text: "3NF" },
      { key: "c", text: "2NF" },
      { key: "d", text: "1NF" }
    ],
    answer: "b",
    solution: `Candidate keys include $ABC, DEC$ (and $DBC, AEC$), so all attributes are prime &rarr; 3NF holds. $D \\to A$ and $E \\to B$ violate BCNF.<br>Answer: (b).`
  },
  {
    id: 12183, displayId: "Q52", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Let $R(A,B,C,D,E)$ have FDs $\\{B \\to C, D \\to A, A \\to B\\}$. The highest normal form satisfied by $R$ is:`,
    options: [
      { key: "a", text: "BCNF" },
      { key: "b", text: "3NF" },
      { key: "c", text: "2NF" },
      { key: "d", text: "1NF" }
    ],
    answer: "d",
    solution: `Candidate key: $DE$. $D \\to A$ is a partial dependency (proper subset $D$ of $DE$ determines non-prime $A$). So $R$ is not in 2NF; highest normal form is 1NF.<br>Answer: (d).`
  },
  {
    id: 12184, displayId: "Q53", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R = (A, B, C, D)$. For which of the following sets of FDs is $R$ in BCNF?`,
    options: [
      { key: "a", text: "{A → D, C → A, D → B, AC → B}" },
      { key: "b", text: "{C → D, CD → A, AB → C, BD → A}" },
      { key: "c", text: "{C → B, D → A, C → D, A → C}" },
      { key: "d", text: "{C → B, BC → A, A → C, BD → A}" }
    ],
    answer: "c",
    solution: `In (c): $A \\to C \\to D \\to A$ and $C \\to B$. Thus $A^+ = C^+ = D^+ = \\{A,B,C,D\\}$. Every determinant ($C, D, A$) is a candidate key, so $R$ is in BCNF.<br>Answer: (c).`
  },
  {
    id: 12185, displayId: "Q54", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R = (A, B, C, D)$. For which of the following sets of FDs is $R$ in BCNF?<br><em>Note: The PDF states "Answer: None. No FD set in BCNF."</em>`,
    options: [
      { key: "a", text: "{AB → C, ABD → C, ABC → D, AC → D}" },
      { key: "b", text: "{C → B, B → A, AC → D, AC → B}" },
      { key: "c", text: "{A → B, B → A, A → D, D → B}" },
      { key: "d", text: "Both (b) and (c)" }
    ],
    answer: "d",
    solution: `<strong>PDF quirk:</strong> The PDF states <em>"Answer: None. No FD set in BCNF."</em><br>&bull; (a) Key is $AB$; $AC \\to D$ violates BCNF.<br>&bull; (b) Key is $C$; $B \\to A$ violates BCNF.<br>&bull; (c) $C$ is not on any RHS, so keys are $AC, BC, DC$; $A \\to B$ violates BCNF.<br>Recorded as <code>"d"</code> only because the quiz schema requires one key, but actually <strong>none</strong> of (a), (b), (c) is in BCNF.`
  },
  {
    id: 12186, displayId: "Q55", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R(A,B,C,D)$ with FDs $\\{AB \\to C, BC \\to D, A \\to B\\}$. Which FD has an extraneous attribute on the left-hand side?`,
    options: [
      { key: "a", text: "AB → C" },
      { key: "b", text: "BC → D" },
      { key: "c", text: "Both (a) and (b)" },
      { key: "d", text: "None of the above" }
    ],
    answer: "a",
    solution: `Since $A \\to B$, $A^+ = \\{A, B, C, D\\} \\ni C$. Thus $B$ is extraneous in $AB \\to C$ (it reduces to $A \\to C$).<br>Answer: (a).`
  },
  {
    id: 12187, displayId: "Q56", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R(A,B,C,D,E,G)$ with FDs $\\{ABC \\to D, B \\to E, C \\to G, EG \\to D\\}$. Which attribute(s) are extraneous in $ABC \\to D$?`,
    options: [
      { key: "a", text: "A" },
      { key: "b", text: "B" },
      { key: "c", text: "C" },
      { key: "d", text: "None of the above" }
    ],
    answer: "d",
    solution: `<strong>PDF answer: (d)</strong> — The handwritten solution checks closures of $A, B, C, AB, BC, AC$ to conclude none is extraneous. (Note: actually $(BC)^+ = \\{B, C, E, G, D\\} \\ni D$, so mathematically $A$ is extraneous! Recorded as <strong>(d)</strong> per PDF solution with this note.)`
  },
  {
    id: 12188, displayId: "Q57", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R(A,B,C,D,E,G,H)$ with FDs $\\{D \\to EG, BC \\to D, CG \\to D, AC \\to B, CE \\to AG\\}$. Which FD is redundant?`,
    options: [
      { key: "a", text: "BC → D" },
      { key: "b", text: "CG → D" },
      { key: "c", text: "AC → B" },
      { key: "d", text: "CE → G" }
    ],
    answer: "d",
    solution: `Without $CE \\to G$ (keeping $CE \\to A$): $CE^+ = \\{C, E, A, B, D, G\\} \\ni G$. Hence $CE \\to G$ is redundant.<br>Answer: (d).`
  },
  {
    id: 12189, displayId: "Q58", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R(A,B,C,D,E)$ with $F = \\{ABCD \\to E, E \\to D, A \\to B, AC \\to D\\}$. Which is the canonical cover $F_c$ of $F$?`,
    options: [
      { key: "a", text: "{AC → E, E → D, A → B}" },
      { key: "b", text: "{ABC → E, E → D, A → B, A → D}" },
      { key: "c", text: "{A → E, E → D, A → B}" },
      { key: "d", text: "{AC → E, E → D, A → B, C → D}" }
    ],
    answer: "a",
    solution: `In $ABCD \\to E$: $A \\to B$ makes $B$ extraneous, and $AC \\to D$ makes $D$ extraneous, reducing it to $AC \\to E$. Then $AC \\to E$ and $E \\to D$ imply $AC \\to D$, so $AC \\to D$ is redundant. Thus $F_c = \\{AC \\to E, E \\to D, A \\to B\\}$.<br>Answer: (a).`
  },
  {
    id: 12190, displayId: "Q59", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R(P,Q,R,S,T,U,V)$ with $F = \\{P \\to S, PQ \\to ST, S \\to RU, RU \\to S, PT \\to V\\}$. Which is the canonical cover $F_c$ of $F$?`,
    options: [
      { key: "a", text: "{P → S; PQ → T; PQ → S; S → R; S → U; PT → V; RU → S}" },
      { key: "b", text: "{P → S; PQ → T; S → R; S → U; PT → V; RU → S}" },
      { key: "c", text: "The given FD set is already a minimum cover." },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `Split $PQ \\to ST$ into $PQ \\to S$ and $PQ \\to T$. Since $P \\to S$ is already present, $PQ \\to S$ is redundant and removed. No other attribute or FD is extraneous.<br>Answer: (b).`
  },
  {
    id: 12191, displayId: "Q61", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `For $R = (L, M, N, O, P)$ with FDs $\\{M \\to O, NO \\to P, P \\to L, L \\to MN\\}$, $R$ is decomposed into $R_1(L, M, N, P)$ and $R_2(M, O)$. The decomposition is:`,
    options: [
      { key: "a", text: "Lossless decomposition and dependency preserving" },
      { key: "b", text: "Lossless decomposition and not dependency preserving" },
      { key: "c", text: "Lossy decomposition and dependency preserving" },
      { key: "d", text: "Lossy decomposition and not dependency preserving" }
    ],
    answer: "b",
    solution: `$R_1 \\cap R_2 = \\{M\\}$, and $M \\to O$ is a superkey of $R_2$, so it is <strong>lossless</strong>.<br>However, $NO \\to P$ is not preserved (checking $Z = NO$: $Z \\cap R_1 = N$ with $N^+ = N$; $Z \\cap R_2 = O$ with $O^+ = O$). Thus it is <strong>not dependency preserving</strong>.<br>Answer: (b).`
  },
  {
    id: 12192, displayId: "Q63", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `Consider $R(A,B,C,D,E,F)$ with FDs $\\{A \\to C, BC \\to D, F \\to E\\}$. Which of the following is/are lossless and dependency-preserving decompositions of $R$?`,
    options: [
      { key: "a", text: "R1 = (A, B, C) and R2 = (C, D, E, F)" },
      { key: "b", text: "R1 = (A, B, C, D), R2 = (A, B, D, F) and R3 = (E, F)" },
      { key: "c", text: "R1 = (A, B, C, D, F) and R2 = (E, F)" },
      { key: "d", text: "None of the above." }
    ],
    answer: ["b", "c"],
    solution: `&bull; (a) Lossy ($R_1 \\cap R_2 = C$, not a key of either).<br>&bull; (b) Lossless ($R_1 \\cap R_2 = ABD$ &rarr; $ABCD$; $R_3$ joins on $F$ via $F \\to E$) and all FDs preserved.<br>&bull; (c) Lossless ($R_1 \\cap R_2 = F$, key of $R_2$) and all FDs preserved.<br>Answer: (b), (c).`
  },
  {
    id: 12193, displayId: "Q64", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R(A,B,C,D,E)$ with FDs $\\{A \\to BC, CD \\to E, B \\to D, E \\to A\\}$. Which decomposition(s) is/are lossless and dependency-preserving?<br>1. $R_1(A,B,C), R_2(A,D,E)$<br>2. $R_1(A,B,C), R_2(C,D,E)$<br>3. $R_1(A,B,C,E), R_2(B,D)$`,
    options: [
      { key: "a", text: "Only 2 and 3" },
      { key: "b", text: "Only 1" },
      { key: "c", text: "Only 1 and 3" },
      { key: "d", text: "None of the above" }
    ],
    answer: "d",
    solution: `&bull; (1) Lossless, but $B \\to D$ and $CD \\to E$ are not preserved.<br>&bull; (2) Lossy ($C$ is not a key of either).<br>&bull; (3) Lossless, but $CD \\to E$ is not preserved.<br>Answer: (d).`
  },
  {
    id: 12194, displayId: "Q65", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R(A,B,C,D,E)$ with FDs $\\{A \\to ABCDE, B \\to C\\}$. Which statement is true?`,
    options: [
      { key: "a", text: "R1 = (A, C, D, E) and R2 = (B, C) are both in BCNF and preserve lossless-join." },
      { key: "b", text: "R1 = (A, B, D, E) and R2 = (B, C) are both in BCNF and preserve lossless-join." },
      { key: "c", text: "Both (a) and (b)" },
      { key: "d", text: "None of the above." }
    ],
    answer: "b",
    solution: `In $R$, $B \\to C$ violates BCNF. Decomposing on $B \\to C$ gives $R_2(B, C)$ and $R_1(A, B, D, E)$ (common attribute $B$ is a key of $R_2$), so it is lossless and both are in BCNF.<br>Answer: (b).`
  },
  {
    id: 12195, displayId: "Q66", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `Consider $R(A,B,C,D,E)$ with FDs $\\{A \\to CD, B \\to CE, E \\to B\\}$. Which statement(s) about $R$ is/are true?`,
    options: [
      { key: "a", text: "The only candidate keys of R are AB and AE." },
      { key: "b", text: "The highest normal form satisfied by R is 2NF." },
      { key: "c", text: "The 3NF decomposition of R is (A, C, D), (B, C, E) and (A, B)." },
      { key: "d", text: "The BCNF decomposition of R is (A, E), (B, E) and (A, C, D)." }
    ],
    answer: ["a", "c", "d"],
    solution: `&bull; (a) $AB^+ = AE^+ = R$; these are the only candidate keys.<br>&bull; (b) False: $A \\to CD$ is a partial dependency, so $R$ is not in 2NF (highest is 1NF).<br>&bull; (c) True: lossless and dependency-preserving 3NF decomposition.<br>&bull; (d) True: lossless BCNF decomposition.<br>Answer: (a), (c), (d).`
  },
  {
    id: 12196, displayId: "Q67", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Relation $R$ is decomposed using $F$, and relation $S$ using $G$. One decomposition is definitely BCNF, the other is definitely 3NF, but it is not known which is which. To make a guaranteed identification, which test should be used?`,
    options: [
      { key: "a", text: "Dependency-preservation" },
      { key: "b", text: "Lossless-join" },
      { key: "c", text: "BCNF definition" },
      { key: "d", text: "3NF definition" }
    ],
    answer: "c",
    solution: `Every BCNF relation is also in 3NF, so both pass the 3NF test. The decomposition whose highest normal form is 3NF will fail the BCNF test, uniquely identifying both.<br>Answer: (c).`
  },
  {
    id: 12197, displayId: "Q68", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Given $R(A,B,C)$ and $F = \\{A \\to B, B \\to C, AC \\to B\\}$, what is the result of the 3NF synthesis algorithm (dependency-preserving and lossless)?`,
    options: [
      { key: "a", text: "R1(A,B), R2(B,C) and R3(A,C,B)" },
      { key: "b", text: "R1(A,B) and R2(A,C)" },
      { key: "c", text: "R1(A,B) and R2(B,C)" },
      { key: "d", text: "None of the above" }
    ],
    answer: "c",
    solution: `Canonical cover: $A$ is extraneous in $AC \\to B$, giving $\\{A \\to B, B \\to C, C \\to B\\}$. Grouping by LHS gives $R_1(A, B)$ and $R_2(B, C)$. Since $R_1$ contains candidate key $A$, no extra table is needed.<br>Answer: (c).`
  },
  {
    id: 12198, displayId: "Q69", subject: "DBMS", topic: "Normalization", type: "MCQ", marks: 1,
    question: `Consider $R(A,B,C,D,E,G)$ with $F = \\{AB \\to C, AC \\to B, AD \\to E, B \\to D, BC \\to A, E \\to G\\}$. Which decomposition satisfies 3NF (lossless &amp; dependency-preserving)?<br>i. $R_1(AB), R_2(BC), R_3(ABDE), R_4(EG)$<br>ii. $R_1(ABC), R_2(ACDE), R_3(ADG)$`,
    options: [
      { key: "a", text: "Only i" },
      { key: "b", text: "Only ii" },
      { key: "c", text: "Both i & ii" },
      { key: "d", text: "Neither i nor ii" }
    ],
    answer: "d",
    solution: `&bull; (i) In $R_3(ABDE)$, $B \\to D$ violates 3NF (PDF notes lossy too).<br>&bull; (ii) $B \\to D$ and $E \\to G$ are not preserved.<br>Hence neither (i) nor (ii) is a valid 3NF decomposition.<br>Answer: (d).`
  },
  {
    id: 12199, displayId: "Q70", subject: "DBMS", topic: "Normalization", type: "NAT", marks: 1,
    question: `Consider $R(A, B, C)$ with MVD $\\{A \\twoheadrightarrow B\\}$. Suppose $R$ currently contains <code>(a, b1, c1)</code>, <code>(a, b2, c2)</code>, and <code>(a, b3, c3)</code>. How many <strong>other</strong> tuples must also be in $R$?`,
    answer: "6",
    solution: `By $A \\twoheadrightarrow B$, for fixed $A = a$, all combinations $(b_i, c_j)$ must exist: $3 \\times 3 = 9$ tuples total. Subtracting the 3 given tuples leaves $9 - 3 = 6$ other tuples.<br>Answer: 6.`
  },
  {
    id: 12200, displayId: "Q71", subject: "DBMS", topic: "Normalization", type: "NAT", marks: 1,
    question: `Consider $R(A, B, C, D)$ with MVD $\\{A \\twoheadrightarrow CD\\}$. Suppose $R$ contains <code>(1, 1, 1, 1)</code> and <code>(1, 2, 2, 2)</code>. How many <strong>other</strong> tuples must also be in $R$?`,
    answer: "2",
    solution: `By complementation, $A \\twoheadrightarrow B$ also holds. Taking the Cartesian product of $B \\in \\{1, 2\\}$ and $CD \\in \\{(1,1), (2,2)\\}$ for $A = 1$ requires 4 tuples total. Subtracting the 2 given tuples leaves $4 - 2 = 2$ other tuples: <code>(1, 1, 2, 2)</code> and <code>(1, 2, 1, 1)</code>.<br>Answer: 2.`
  },
  {
    id: 12201, displayId: "Q72", subject: "DBMS", topic: "Normalization", type: "NAT", marks: 1,
    question: `Consider $R(A, B, C, D)$ with MVD $\\{AC \\twoheadrightarrow D\\}$ and tuples: <code>(1,2,3,1)</code>, <code>(1,2,4,1)</code>, <code>(1,2,3,3)</code>, <code>(5,1,6,2)</code>. How many <strong>other</strong> tuples must also be in $R$?`,
    answer: "0",
    solution: `For each distinct $(A, C)$ pair — <code>(1,3)</code>, <code>(1,4)</code>, <code>(5,6)</code> — the value of $B$ is unique, so all required combinations of $(B, D)$ are already present. Thus 0 additional tuples are needed.<br>Answer: 0.`
  },
  {
    id: 12202, displayId: "Q73", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `Consider $R(A,B,C,D,E)$ with MVDs $\\{A \\twoheadrightarrow B, B \\twoheadrightarrow D\\}$ and tuples <code>(0,1,2,3,4)</code> and <code>(0,5,6,7,8)</code>. Which of the following tuples must also be in $R$?`,
    options: [
      { key: "a", text: "(0, 1, 6, 7, 4)" },
      { key: "b", text: "(0, 5, 6, 3, 8)" },
      { key: "c", text: "(0, 1, 6, 7, 8)" },
      { key: "d", text: "(0, 1, 2, 7, 8)" }
    ],
    answer: ["b", "c"],
    solution: `Applying $A \\twoheadrightarrow B$ on $A=0$ swaps $B$ with $(C,D,E)$, yielding <code>(0, 1, 6, 7, 8)</code> (c) and <code>(0, 5, 2, 3, 4)</code>. Applying $B \\twoheadrightarrow D$ to tuples sharing $B=5$ yields <code>(0, 5, 6, 3, 8)</code> (b) and <code>(0, 5, 2, 7, 4)</code>.<br>Answer: (b), (c).`
  },
  {
    id: 12203, displayId: "Q74", subject: "DBMS", topic: "Normalization", type: "MSQ", marks: 1,
    question: `Consider $R(A, B, C)$ with tuples: <code>(a1,b1,c1)</code>, <code>(a1,b1,c2)</code>, <code>(a2,b1,c1)</code>, <code>(a2,b1,c3)</code>. Which MVD(s) does/do <strong>not</strong> hold in $R$?`,
    options: [
      { key: "a", text: "A →→ B" },
      { key: "b", text: "B →→ A" },
      { key: "c", text: "BC →→ A" },
      { key: "d", text: "B →→ AC" }
    ],
    answer: ["b"],
    solution: `For $B \\twoheadrightarrow A$, since $B = b1$ maps to $A \\in \\{a1, a2\\}$ and $C \\in \\{c1, c2, c3\\}$, we would need all $2 \\times 3 = 6$ tuples, including <code>(a1, b1, c3)</code> and <code>(a2, b1, c2)</code>, which are missing.<br>Answer: (b).`
  }
];
