window.DBMS_SQL_PART1 = [
  {
    id: 12001, displayId: "Q1", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Suppose we have a relation declared by:<pre class="code-block"><code>CREATE TABLE R (
  Name VARCHAR(50) PRIMARY KEY,
  Salary INT CHECK (salary &lt;= 40000)
);</code></pre>Initially, the relation has three records: <code>('Tom', 10000)</code>, <code>('Joe', 20000)</code>, <code>('Sue', 30000)</code>.<br>We try to execute the following sequence of modifications:<br>(1) <code>INSERT INTO R VALUES ('Fred', 12000);</code><br>(2) <code>UPDATE R SET salary = 50000 WHERE name = 'Sue';</code><br>(3) <code>INSERT INTO R VALUES ('Tom', 13000);</code><br>(4) <code>DELETE FROM R WHERE name = 'Joe';</code><br>At the end of these statements, the sum of the salaries over all the tuples in R is:`,
    options: [
      { key: "a", text: "52,000" },
      { key: "b", text: "62,000" },
      { key: "c", text: "65,000" },
      { key: "d", text: "72,000" }
    ],
    answer: "a",
    solution: `(1) Executes: adds <code>('Fred', 12000)</code>.<br>(2) Fails: violates <code>CHECK (salary &lt;= 40000)</code>.<br>(3) Fails: violates <code>PRIMARY KEY (Name)</code> since <code>'Tom'</code> already exists.<br>(4) Executes: deletes <code>('Joe', 20000)</code>.<br>Remaining tuples: Tom (10000), Sue (30000), Fred (12000).<br>Sum = $10000 + 30000 + 12000 = 52000$.<br>Answer: (a).`
  },
  {
    id: 12002, displayId: "Q2", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Here are three table declarations for P(A), Q(B) and R(C) with referential integrity in SQL:<pre class="code-block"><code>CREATE TABLE P (A primary key);
CREATE TABLE Q (B primary key references P(A) on update cascade);
CREATE TABLE R (C primary key references Q(B) on update cascade);</code></pre>Initial contents:<br>$P(A) = \\{(1), (2), (3), (4), (5), (6)\\}$<br>$Q(B) = \\{(1), (2), (4), (6)\\}$<br>$R(C) = \\{(1), (2), (6)\\}$<br>Suppose we run: <code>UPDATE P SET A = A + 10 WHERE A &lt; 5;</code><br>What will be the output of <code>SELECT SUM(C) FROM R;</code>?`,
    options: [
      { key: "a", text: "39" },
      { key: "b", text: "29" },
      { key: "c", text: "19" },
      { key: "d", text: "9" }
    ],
    answer: "b",
    solution: `Updating $P(A)$ where $A &lt; 5$ changes $1\\to 11, 2\\to 12, 3\\to 13, 4\\to 14$.<br>Because of <code>ON UPDATE CASCADE</code>:<br>&bull; $Q(B)$ becomes $\\{11, 12, 14, 6\\}$.<br>&bull; $R(C)$ becomes $\\{11, 12, 6\\}$.<br>Therefore, $\\text{SUM}(C) = 11 + 12 + 6 = 29$.<br>Answer: (b).`
  },
  {
    id: 12003, displayId: "Q3", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Consider the following <code>CREATE TABLE</code> definition:<pre class="code-block"><code>CREATE TABLE Midterm (
  A INT NOT NULL,
  B INT NOT NULL,
  C INT NOT NULL,
  PRIMARY KEY (A),
  FOREIGN KEY (B) REFERENCES Midterm(A) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (C) REFERENCES Midterm(A) ON DELETE CASCADE ON UPDATE RESTRICT
);</code></pre>Instance of <code>Midterm(A, B, C)</code>: <code>(4, 3, 3)</code>, <code>(3, 4, 3)</code>.<br>What is the result of:<pre class="code-block"><code>UPDATE Midterm SET B = B + 1 WHERE B IN (SELECT A FROM Midterm);</code></pre>`,
    options: [
      { key: "a", text: "Query will run successfully and update the value of B" },
      { key: "b", text: "Error because foreign key constraint is violated" },
      { key: "c", text: "Error because primary key constraint is violated" },
      { key: "d", text: "Syntax error in query" }
    ],
    answer: "b",
    solution: `The inner query returns $\\{3, 4\\}$, so both rows match and $B$ is incremented to $4$ and $5$. Since $B$ is a foreign key referencing $A \\in \\{3, 4\\}$, inserting $5$ into $B$ violates the foreign key constraint.<br>Answer: (b).`
  },
  {
    id: 12004, displayId: "Q4", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Here are declarations of two relations R and S:<pre class="code-block"><code>CREATE TABLE S (C INT PRIMARY KEY, D INT);
CREATE TABLE R (A INT PRIMARY KEY, B INT FOREIGN KEY REFERENCES S(C));</code></pre>R(A, B) contains <code>(0, 4), (1, 5), (2, 4), (3, 5)</code>. S(C, D) contains <code>(2, 10), (3, 11), (4, 12), (5, 13)</code>. Which of the following modifications will <strong>not</strong> violate any constraint?`,
    options: [
      { key: "a", text: "Inserting (3, 3) into S." },
      { key: "b", text: "Deleting (1, 5) from R." },
      { key: "c", text: "Deleting (4, 12) from S." },
      { key: "d", text: "Inserting (5, 12) into S." }
    ],
    answer: "b",
    solution: `&bull; (a) Violates PK constraint on S (<code>C = 3</code> already exists).<br>&bull; (b) Valid: deleting from the referencing (child) table R never violates FK/PK constraints.<br>&bull; (c) Violates FK constraint since R references <code>C = 4</code>.<br>&bull; (d) Violates PK constraint on S (<code>C = 5</code> already exists).<br>Answer: (b).`
  },
  {
    id: 12005, displayId: "Q5", subject: "DBMS", topic: "Structured Query Language", type: "MSQ", marks: 1,
    question: `Consider the declarations of two relations R and S:<pre class="code-block"><code>CREATE TABLE S (C INT PRIMARY KEY, D INT);
CREATE TABLE R (A INT PRIMARY KEY, B INT, CHECK (B IN (SELECT C FROM S)));</code></pre>R(A, B) contains <code>(0, 4), (1, 5), (2, 4), (3, 5)</code>. S(C, D) contains <code>(2, 10), (3, 11), (4, 12), (5, 13)</code>. Which of the following modifications will <strong>not</strong> be rejected because of a constraint violation?`,
    options: [
      { key: "a", text: "Inserting (5, 2) into R." },
      { key: "b", text: "Inserting (4, 6) into R." },
      { key: "c", text: "Updating (0, 4) in R to be (0, 0)." },
      { key: "d", text: "Inserting (1, 4) into R." }
    ],
    answer: ["a"],
    solution: `Note on PDF quirk: The handwritten PDF solution marks both (a) and (d) as valid because $2 \\in S.C$ and $4 \\in S.C$. However, strictly speaking, <code>A = 1</code> already exists in R as <code>(1, 5)</code>, so inserting <code>(1, 4)</code> violates the <code>PRIMARY KEY (A)</code> constraint! Only (a) satisfies both PK and CHECK constraints.<br>&bull; (a) Valid: $A=5$ is new, $B=2 \\in \\{2,3,4,5\\}$.<br>&bull; (b) Rejected: $B=6 \\notin S.C$.<br>&bull; (c) Rejected: $B=0 \\notin S.C$.<br>&bull; (d) Rejected by PK constraint ($A=1$ already exists).<br>Answer: (a). (PDF handwritten note claimed a &amp; d by only checking the CHECK constraint.)`
  },
  {
    id: 12006, displayId: "Q6", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Given the <code>EMP</code> table (14 rows: SMITH/800/20, ALLEN/1600/30, WARD/1250/30, JONES/2975/20, BLAKE/2850/30, CLARK/2450/10, SCOTT/3000/20, KING/5000/10, TURNER/1500/30, ADAMS/1100/20 [EMPNO=7876], JAMES/950/30, MILLER/1300/10, FORD/3000/20, MARTIN/1250/30), what is the output of:<pre class="code-block"><code>SELECT ENAME, SAL FROM EMP WHERE SAL &gt; (SELECT SAL FROM EMP WHERE EMPNO = 7876);</code></pre>`,
    options: [
      { key: "a", text: "2 rows: SMITH (800), JAMES (950)" },
      { key: "b", text: "1 row: ADAMS (1100)" },
      { key: "c", text: "12 rows: all employees with SAL >= 1100 (including ADAMS)" },
      { key: "d", text: "11 rows: all employees with SAL > 1100 (excluding ADAMS, SMITH, JAMES)" }
    ],
    answer: "d",
    solution: `Employee 7876 (ADAMS) has <code>SAL = 1100</code>. The query selects <code>ENAME, SAL</code> for all employees with <code>SAL &gt; 1100</code>, which excludes SMITH (800), JAMES (950), and ADAMS (1100), leaving 11 rows.<br>Answer: (d).`
  },
  {
    id: 12007, displayId: "Q7", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On the <code>EMP</code> table (14 employees, total salary = 29025; salaries &gt; 2073.21 are KING 5000, BLAKE 2850, CLARK 2450, JONES 2975, SCOTT 3000, FORD 3000), what is the output of:<pre class="code-block"><code>SELECT ENAME FROM EMP WHERE SAL &gt; (SELECT AVG(SAL) FROM EMP);</code></pre>`,
    options: [
      { key: "a", text: "KING, BLAKE, CLARK, JONES, SCOTT, FORD" },
      { key: "b", text: "KING, BLAKE, CLARK, JONES, SCOTT" },
      { key: "c", text: "SMITH, ALLEN, WARD, MARTIN, TURNER, ADAMS, JAMES, MILLER" },
      { key: "d", text: "SMITH, ALLEN, WARD, MARTIN, TURNER, ADAMS, JAMES" }
    ],
    answer: "a",
    solution: `Average salary $= \\frac{29025}{14} \\approx 2073.21$.<br>Employees with <code>SAL &gt; 2073.21</code> are KING (5000), BLAKE (2850), CLARK (2450), JONES (2975), SCOTT (3000), and FORD (3000) — 6 employees.<br>Answer: (a).`
  },
  {
    id: 12008, displayId: "Q8", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On the <code>EMP</code> table (DEPTNO 20 salaries: 800, 2975, 3000, 1100, 3000), what is the output of:<pre class="code-block"><code>SELECT ENAME, DEPTNO FROM EMP WHERE SAL &gt; ALL (SELECT SAL FROM EMP WHERE DEPTNO = 20);</code></pre>`,
    options: [
      { key: "a", text: "FORD (20), KING (10)" },
      { key: "b", text: "FORD (20), SCOTT (20), KING (10)" },
      { key: "c", text: "KING (10)" },
      { key: "d", text: "SCOTT (20), KING (10)" }
    ],
    answer: "c",
    solution: `The inner query returns $\\{800, 2975, 3000, 1100, 3000\\}$.<br><code>SAL &gt; ALL (...)</code> means <code>SAL &gt; 3000</code>. Only KING (5000, DEPTNO 10) satisfies this.<br>Answer: (c).`
  },
  {
    id: 12009, displayId: "Q9", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On the <code>EMP</code> table (DEPTNO 20 has JONES, SCOTT, FORD, SMITH, ADAMS), what is the output of:<pre class="code-block"><code>SELECT A.ENAME FROM EMP A, EMP B WHERE A.DEPTNO = B.DEPTNO AND B.ENAME = 'SCOTT';</code></pre>`,
    options: [
      { key: "a", text: "JONES, SCOTT, FORD, ADAMS" },
      { key: "b", text: "JONES, SCOTT, FORD, SMITH, ADAMS" },
      { key: "c", text: "JONES, SCOTT, FORD, SMITH" },
      { key: "d", text: "SCOTT, FORD, SMITH, ADAMS" }
    ],
    answer: "b",
    solution: `SCOTT belongs to <code>DEPTNO = 20</code>. The query returns <code>ENAME</code> of all employees in department 20: JONES, SCOTT, FORD, SMITH, and ADAMS.<br>Answer: (b).`
  },
  {
    id: 12010, displayId: "Q10", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On the <code>EMP</code> table (managers whose EMPNO appears in MGR are 7902, 7698, 7839, 7566, 7788, 7782: FORD, BLAKE, KING, JONES, SCOTT, CLARK), what is the output of:<pre class="code-block"><code>SELECT ENAME, JOB FROM EMP WHERE EMPNO NOT IN (SELECT MGR FROM EMP WHERE MGR IS NOT NULL);</code></pre>`,
    options: [
      { key: "a", text: "JONES, BLAKE, CLARK, SCOTT, KING, FORD" },
      { key: "b", text: "JONES, BLAKE, CLARK, SCOTT, KING" },
      { key: "c", text: "SMITH, ALLEN, WARD, MARTIN, TURNER, ADAMS, JAMES, MILLER" },
      { key: "d", text: "Blank output" }
    ],
    answer: "c",
    solution: `The inner query returns non-null manager IDs: $\\{7902, 7698, 7839, 7566, 7788, 7782\\}$. The outer query returns the remaining 8 employees who are not managers: SMITH, ALLEN, WARD, MARTIN, TURNER, ADAMS, JAMES, MILLER.<br>Answer: (c).`
  },
  {
    id: 12011, displayId: "Q11", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On the <code>EMP</code> table, what is the output of:<pre class="code-block"><code>SELECT ENAME FROM EMP WHERE ENAME LIKE '%R%N%';</code></pre>`,
    options: [
      { key: "a", text: "MARTIN" },
      { key: "b", text: "TURNER" },
      { key: "c", text: "MARTIN, TURNER" },
      { key: "d", text: "Blank output" }
    ],
    answer: "c",
    solution: `<code>'%R%N%'</code> matches names containing <code>R</code> followed later by <code>N</code>. In the <code>EMP</code> table, both <code>MA<strong>R</strong>TI<strong>N</strong></code> and <code>TU<strong>RN</strong>ER</code> match.<br>Answer: (c).`
  },
  {
    id: 12012, displayId: "Q12", subject: "DBMS", topic: "Structured Query Language", type: "NAT", marks: 1,
    question: `How many tuples are returned by the following query on the <code>EMP</code> table (14 rows; DEPTNO 20 salaries: 800, 2975, 3000, 1100, 3000; salaries &ge; 3000 are SCOTT 3000, FORD 3000, KING 5000)?<pre class="code-block"><code>SELECT ENAME, DEPTNO FROM EMP WHERE SAL &lt; ANY (SELECT SAL FROM EMP WHERE DEPTNO = 20);</code></pre>`,
    answer: "11",
    solution: `<code>SAL &lt; ANY (800, 2975, 3000, 1100, 3000)</code> means <code>SAL &lt; 3000</code>. Out of 14 employees, 3 have <code>SAL &gt;= 3000</code> (SCOTT, FORD, KING), so $14 - 3 = 11$ tuples are returned.<br>Answer: 11.`
  },
  {
    id: 12013, displayId: "Q13", subject: "DBMS", topic: "Structured Query Language", type: "NAT", marks: 1,
    question: `How many tuples are returned by the following query on the <code>EMP</code> table (14 rows; there is no employee in DEPTNO 50)?<pre class="code-block"><code>SELECT ENAME, DEPTNO FROM EMP WHERE SAL &gt; ALL (SELECT SAL FROM EMP WHERE DEPTNO = 50);</code></pre>`,
    answer: "14",
    solution: `The inner query returns an empty set. Vacuously, <code>SAL &gt; ALL (&empty;)</code> evaluates to TRUE for every row in <code>EMP</code>. Hence all 14 tuples are returned.<br>Answer: 14.`
  },
  {
    id: 12014, displayId: "Q14", subject: "DBMS", topic: "Structured Query Language", type: "NAT", marks: 1,
    question: `How many tuples are returned from the <code>EMP</code> table (names: SMITH, ALLEN, WARD, JONES, BLAKE, CLARK, SCOTT, KING, TURNER, ADAMS, JAMES, MILLER, FORD, MARTIN)?<pre class="code-block"><code>SELECT ENAME FROM EMP WHERE ENAME LIKE '%A%' AND ENAME NOT LIKE '%A%A%';</code></pre>`,
    answer: "6",
    solution: `This selects names containing <strong>exactly one</strong> <code>'A'</code>: ALLEN, WARD, BLAKE, CLARK, JAMES, MARTIN (ADAMS has two A's). Total = 6.<br>Answer: 6.`
  },
  {
    id: 12015, displayId: "Q15", subject: "DBMS", topic: "Structured Query Language", type: "NAT", marks: 1,
    question: `How many tuples are returned from the <code>EMP</code> table (14 rows: 3 in DEPT 10, 5 in DEPT 20, 6 in DEPT 30; employees with 'T' in name are SMITH [20], SCOTT [20], TURNER [30], MARTIN [30])?<pre class="code-block"><code>SELECT EMPNO, ENAME FROM EMP WHERE DEPTNO IN (SELECT DEPTNO FROM EMP WHERE ENAME LIKE '%T%');</code></pre>`,
    answer: "11",
    solution: `Employees whose names contain <code>'T'</code> are in departments 20 and 30. Total employees in <code>DEPTNO IN (20, 30)</code> is $5 + 6 = 11$.<br>Answer: 11.`
  },
  {
    id: 12016, displayId: "Q16", subject: "DBMS", topic: "Structured Query Language", type: "NAT", marks: 1,
    question: `How many tuples are returned from the <code>EMP</code> table (avg salary = 2073.21; DEPT 20: SMITH 800, JONES 2975, SCOTT 3000, ADAMS 1100, FORD 3000; DEPT 30: ALLEN 1600, WARD 1250, BLAKE 2850, TURNER 1500, JAMES 950, MARTIN 1250)?<pre class="code-block"><code>SELECT EMPNO, ENAME, SAL FROM EMP
WHERE SAL &gt; (SELECT AVG(SAL) FROM EMP)
  AND DEPTNO IN (SELECT DEPTNO FROM EMP WHERE ENAME LIKE '%T%');</code></pre>`,
    answer: "4",
    solution: `Average salary $= 29025/14 = 2073.21$. Departments with an employee containing <code>'T'</code> are <code>(20, 30)</code>. Matching rows: JONES (2975), BLAKE (2850), SCOTT (3000), FORD (3000). Total = 4.<br>Answer: 4.`
  },
  {
    id: 12017, displayId: "Q17", subject: "DBMS", topic: "Structured Query Language", type: "NAT", marks: 1,
    question: `How many tuples are returned from the <code>EMP</code> table?<br>Hiredates: SMITH 1993-06-13, ALLEN 1998-08-15, WARD 1996-03-26, JONES 1995-10-31, BLAKE 1992-06-11, CLARK 1993-05-14, SCOTT 1996-03-05, KING 1990-06-09, TURNER 1995-06-04, ADAMS 1999-06-04, JAMES 2000-06-23, MILLER 2000-01-21, FORD 1997-12-05, MARTIN 1998-12-05.<pre class="code-block"><code>SELECT EMPNO, ENAME, JOB, HIREDATE FROM EMP
WHERE HIREDATE BETWEEN '1995-10-30' AND '1998-10-30'
ORDER BY (EMPNO);</code></pre>`,
    answer: "5",
    solution: `Matching tuples: 7499 ALLEN (1998-08-15), 7521 WARD (1996-03-26), 7566 JONES (1995-10-31), 7788 SCOTT (1996-03-05), 7902 FORD (1997-12-05). Total = 5.<br>Answer: 5.`
  },
  {
    id: 12018, displayId: "Q18", subject: "DBMS", topic: "Structured Query Language", type: "NAT", marks: 1,
    question: `How many tuples are returned from the <code>EMP</code> table (JOB/SAL: CLERK 800/950/1100/1300, SALESMAN 1250/1250/1500/1600, MANAGER 2450/2850/2975, ANALYST 3000/3000, PRESIDENT 5000)?<pre class="code-block"><code>SELECT DISTINCT(JOB) FROM EMP WHERE SAL BETWEEN 1500 AND 4000;</code></pre>`,
    answer: "3",
    solution: `Distinct jobs with $1500 \\le \\text{SAL} \\le 4000$: SALESMAN (1500, 1600), MANAGER (2450, 2850, 2975), ANALYST (3000). Total = 3.<br>Answer: 3.`
  },
  {
    id: 12019, displayId: "Q19", subject: "DBMS", topic: "Structured Query Language", type: "NAT", marks: 1,
    question: `How many tuples are returned from the <code>EMP</code> table (SAL values: 800, 950, 1100, 1250, 1250, 1300, 1500, 1600, 2450, 2850, 2975, 3000, 3000, 5000)?<pre class="code-block"><code>SELECT ENAME, SAL FROM EMP WHERE SAL NOT BETWEEN 1500 AND 2850;</code></pre>`,
    answer: "10",
    solution: `<code>SAL NOT BETWEEN 1500 AND 2850</code> means <code>SAL &lt; 1500 OR SAL &gt; 2850</code>. Excluding the 4 salaries in $[1500, 2850]$ (1500, 1600, 2450, 2850) leaves $14 - 4 = 10$ tuples.<br>Answer: 10.`
  },
  {
    id: 12020, displayId: "Q20", subject: "DBMS", topic: "Structured Query Language", type: "NAT", marks: 1,
    question: `How many tuples are returned from the <code>EMP</code> table (3 in DEPT 10, 5 in DEPT 20, 6 in DEPT 30)?<pre class="code-block"><code>SELECT ENAME, DEPTNO FROM EMP WHERE (DEPTNO = 10 OR DEPTNO = 30) ORDER BY (ENAME);</code></pre>`,
    answer: "9",
    solution: `Employees in DEPT 10 (CLARK, KING, MILLER) and DEPT 30 (ALLEN, BLAKE, JAMES, MARTIN, TURNER, WARD) total $3 + 6 = 9$ tuples.<br>Answer: 9.`
  },
  {
    id: 12021, displayId: "Q21", subject: "DBMS", topic: "Structured Query Language", type: "NAT", marks: 1,
    question: `How many tuples are returned from the <code>EMP</code> table?<pre class="code-block"><code>SELECT ENAME FROM EMP
WHERE (ENAME LIKE '%R%R' OR ENAME LIKE '%A%A')
  AND (DEPTNO = 30 OR MGR = 7788);</code></pre>`,
    answer: "1",
    solution: `In the PDF solution, the only matching tuple is <code>TURNER</code> (DEPTNO 30, has two R's — note: the PDF treats <code>'%R%R'</code> as containing at least 2 R's, matching <code>TURNER</code>). Wait: strictly in SQL <code>'%R%R'</code> requires the name to end in R, so technically 0 rows match; the PDF answer key gives <strong>1</strong> (TURNER).<br>Answer: 1.`
  },
  {
    id: 12022, displayId: "Q22", subject: "DBMS", topic: "Structured Query Language", type: "NAT", marks: 1,
    question: `How many tuples are returned from the <code>EMP</code> table (CLERKs: SMITH 800, ADAMS 1100, JAMES 950, MILLER 1300; ANALYSTs: SCOTT 3000, FORD 3000)?<pre class="code-block"><code>SELECT ENAME, JOB, SAL FROM EMP
WHERE (JOB = 'CLERK' OR JOB = 'ANALYST')
  AND (SAL NOT IN (1000, 3000, 5000));</code></pre>`,
    answer: "4",
    solution: `The two ANALYSTs (3000) are excluded by <code>NOT IN (1000, 3000, 5000)</code>. All four CLERKs remain: SMITH (800), ADAMS (1100), JAMES (950), MILLER (1300). Total = 4.<br>Answer: 4.`
  },
  {
    id: 12023, displayId: "Q23", subject: "DBMS", topic: "Structured Query Language", type: "NAT", marks: 1,
    question: `How many tuples are returned from the <code>EMP</code> table (KING has NULL MGR; COMM values: SMITH 0, ALLEN 300, WARD 500, JONES NULL, BLAKE NULL, CLARK NULL, SCOTT NULL, KING 0, TURNER 0, ADAMS NULL, JAMES NULL, MILLER NULL, FORD NULL, MARTIN 1400)?<pre class="code-block"><code>SELECT * FROM EMP WHERE MGR IS NOT NULL AND COMM IS NULL;</code></pre>`,
    answer: "8",
    solution: `Employees with non-null <code>MGR</code> and null <code>COMM</code>: JONES, BLAKE, CLARK, SCOTT, ADAMS, JAMES, MILLER, FORD. Total = 8.<br>Answer: 8.`
  },
  {
    id: 12024, displayId: "Q24", subject: "DBMS", topic: "Structured Query Language", type: "NAT", marks: 1,
    question: `How many tuples are returned from the <code>EMP</code> table (DEPT 30 has 6 employees including BLAKE)?<pre class="code-block"><code>SELECT ENAME, HIREDATE FROM EMP
WHERE DEPTNO = (SELECT DEPTNO FROM EMP WHERE ENAME = 'BLAKE')
  AND ENAME &lt;&gt; 'BLAKE';</code></pre>`,
    answer: "5",
    solution: `BLAKE is in DEPT 30. The 5 other employees in DEPT 30 are ALLEN, WARD, TURNER, JAMES, and MARTIN. Total = 5.<br>Answer: 5.`
  },
  {
    id: 12025, displayId: "Q25", subject: "DBMS", topic: "Structured Query Language", type: "NAT", marks: 1,
    question: `How many tuples are returned from the <code>EMP</code> table?<pre class="code-block"><code>SELECT * FROM EMP
WHERE COMM IS NULL
  AND JOB NOT IN ('CLERK', 'MANAGER')
  AND HIREDATE LIKE '%30'
  AND SAL &gt; 1500;</code></pre>`,
    answer: "0",
    solution: `No employee has a <code>HIREDATE</code> ending in <code>'30'</code>. Hence 0 tuples are returned.<br>Answer: 0.`
  },
  {
    id: 12026, displayId: "Q26", subject: "DBMS", topic: "Structured Query Language", type: "NAT", marks: 1,
    question: `Consider tables:<br><code>Customer</code>: (1, Jay, 27, Indore, MP), (2, Babu, 23, Bhopal, MP), (3, Sally, 23, Vidisha, MP), (4, Harish, 38, Betul, MP).<br><code>Reserve</code>: (1, Sleeper, 01/01/01), (1, 1 AC, 01/01/01), (2, Sleeper, 01/01/01), (2, 2 AC, 02/01/01), (2, Sleeper, 02/01/01), (2, 3 AC, 02/01/01), (4, Sleeper, 03/01/01), (4, RAC, 03/01/01).<br>The number of rows returned by:<pre class="code-block"><code>SELECT * FROM Customer C JOIN Reserve R USING (Cid);</code></pre>is:`,
    answer: "8",
    solution: `Every row in <code>Reserve</code> matches a row in <code>Customer</code> on <code>CID</code> (foreign key). Customer 3 (Sally) has no reservations, so it is excluded from the inner join. Total = 8 rows.<br>Answer: 8.`
  },
  {
    id: 12027, displayId: "Q27", subject: "DBMS", topic: "Structured Query Language", type: "NAT", marks: 1,
    question: `On the same <code>Customer</code> and <code>Reserve</code> tables (Babu in Bhopal has CID=2, with Reserve titles: Sleeper, 2 AC, Sleeper, 3 AC), the number of rows returned by:<pre class="code-block"><code>SELECT DISTINCT Title FROM Customer C, Reserve R WHERE C.cid = R.cid AND C.city = 'Bhopal';</code></pre>is:`,
    answer: "3",
    solution: `Matching rows for Bhopal (CID=2) have titles <code>Sleeper, 2 AC, Sleeper, 3 AC</code>. Applying <code>DISTINCT</code> yields 3 rows: Sleeper, 2 AC, 3 AC.<br>Answer: 3.`
  },
  {
    id: 12028, displayId: "Q28", subject: "DBMS", topic: "Structured Query Language", type: "NAT", marks: 1,
    question: `On the same <code>Customer</code> (CIDs 1, 2, 3, 4) and <code>Reserve</code> (8 rows for CIDs 1, 2, 4) tables, the number of rows returned by:<pre class="code-block"><code>SELECT * FROM Customer C LEFT OUTER JOIN Reserve R ON C.cid = R.cid;</code></pre>is:`,
    answer: "9",
    solution: `The inner join gives 8 rows, plus 1 unmatched row from <code>Customer</code> (CID=3, Sally) padded with NULLs = 9 rows.<br>Answer: 9.`
  },
  {
    id: 12029, displayId: "Q29", subject: "DBMS", topic: "Structured Query Language", type: "NAT", marks: 1,
    question: `On the same <code>Customer</code> (CIDs 1, 2, 3, 4) and <code>Reserve</code> (8 rows for CIDs 1, 2, 4) tables, the number of rows returned by:<pre class="code-block"><code>SELECT * FROM Customer C FULL OUTER JOIN Reserve R ON C.cid = R.cid;</code></pre>is:`,
    answer: "9",
    solution: `Since every <code>Reserve.CID</code> exists in <code>Customer.CID</code>, there are no unmatched rows on the right side. Thus the full outer join produces the same 9 rows as the left outer join.<br>Answer: 9.`
  },
  {
    id: 12030, displayId: "Q30", subject: "DBMS", topic: "Structured Query Language", type: "NAT", marks: 1,
    question: `On the same <code>Customer</code> and <code>Reserve</code> tables (titles in Reserve: Sleeper, 1 AC, 2 AC, 3 AC, RAC), the number of rows returned by:<pre class="code-block"><code>SELECT Title, COUNT(*) FROM Customer C, Reserve R WHERE C.cid = R.cid GROUP BY title;</code></pre>is:`,
    answer: "5",
    solution: `Grouping by <code>title</code> produces 5 groups: Sleeper (4), 1 AC (1), 2 AC (1), 3 AC (1), RAC (1).<br>Answer: 5.`
  },
  {
    id: 12031, displayId: "Q31", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Given relations <code>Suppliers(sid, sname, city)</code>, <code>Parts(pid, pname, color)</code>, and <code>Catalog(sid, pid, cost)</code>, consider:<pre class="code-block"><code>SELECT MIN(C.cost) FROM Catalog C, Parts P
WHERE C.pid = P.pid AND P.color = 'Red';</code></pre>Which one of the following is the correct interpretation of the above query?`,
    options: [
      { key: "a", text: "Find the price of the most expensive red part." },
      { key: "b", text: "Find the price of the least expensive part." },
      { key: "c", text: "Find the price of the most expensive part." },
      { key: "d", text: "Find the price of the least expensive red part." }
    ],
    answer: "d",
    solution: `<code>MIN(C.cost)</code> with condition <code>P.color = 'Red'</code> returns the minimum price among red parts.<br>Answer: (d).`
  },
  {
    id: 12032, displayId: "Q32", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Given <code>Parts(pid, pname, color)</code> and <code>Catalog(sid, pid, cost)</code>, consider:<pre class="code-block"><code>SELECT DISTINCT P.pname FROM Parts P, Catalog C WHERE P.pid = C.pid;</code></pre>Which one of the following is the correct interpretation?`,
    options: [
      { key: "a", text: "Find the pnames of parts for which there is some supplier." },
      { key: "b", text: "Find the pnames of parts for which there is no supplier." },
      { key: "c", text: "Find the distinct pnames of parts supplied by every supplier." },
      { key: "d", text: "Find the distinct pnames of parts for which there is some supplier." }
    ],
    answer: "d",
    solution: `Because of <code>DISTINCT</code> and the join on <code>pid</code>, it finds the distinct <code>pname</code>s of parts that appear in <code>Catalog</code> (i.e. have some supplier).<br>Answer: (d).`
  },
  {
    id: 12033, displayId: "Q33", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Given <code>Suppliers(sid, sname, city)</code>, <code>Parts(pid, pname, color)</code>, and <code>Catalog(sid, pid, cost)</code>, consider:<pre class="code-block"><code>SELECT S.sname FROM Suppliers S, Parts P, Catalog C
WHERE P.color = 'RED' AND C.pid = P.pid AND C.sid = S.sid;</code></pre>Which one of the following is the correct interpretation?`,
    options: [
      { key: "a", text: "Find the names of suppliers who supply some red parts." },
      { key: "b", text: "Find the names of suppliers who supply only red parts." },
      { key: "c", text: "Find the names of suppliers who supply every red part." },
      { key: "d", text: "Find the names of suppliers who supply all parts." }
    ],
    answer: "a",
    solution: `It joins the three tables filtering for <code>P.color = 'RED'</code>, returning the names of suppliers who supply at least one red part.<br>Answer: (a).`
  },
  {
    id: 12034, displayId: "Q34", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Given <code>Catalog(sid, pid, cost)</code> and <code>Parts(pid, pname, color)</code>, consider:<pre class="code-block"><code>SELECT C.sid FROM Catalog C, Parts P
WHERE (P.color = 'RED' OR P.color = 'GREEN') AND P.pid = C.pid;</code></pre>Which one of the following is the correct interpretation?`,
    options: [
      { key: "a", text: "Find the sids of suppliers who supply some red or green part." },
      { key: "b", text: "Find the sids of suppliers who supply every red or green part." },
      { key: "c", text: "Find the sids of suppliers who supply every red part or supply every green part." },
      { key: "d", text: "Find the sids of suppliers who supply every red part and supply every green part." }
    ],
    answer: "a",
    solution: `It selects <code>C.sid</code> for rows where the joined part is either red or green.<br>Answer: (a).`
  },
  {
    id: 12035, displayId: "Q35", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Given <code>Suppliers</code>, <code>Catalog</code>, and <code>Parts</code>, consider:<pre class="code-block"><code>SELECT S.sid, S.sname FROM Suppliers S, Catalog C, Parts P
WHERE S.sid = C.sid AND P.pid = C.pid AND P.color = 'RED'
GROUP BY S.sid, S.sname
HAVING COUNT(*) = (SELECT COUNT(*) FROM Parts P1 WHERE P1.color = 'RED');</code></pre>Which one of the following is the correct interpretation?`,
    options: [
      { key: "a", text: "Find the names of suppliers who supply some red parts." },
      { key: "b", text: "Find the names of suppliers who supply only red parts." },
      { key: "c", text: "Find the names of suppliers who supply every red part." },
      { key: "d", text: "Find the names of suppliers who supply all parts." }
    ],
    answer: "c",
    solution: `Since <code>(sid, pid)</code> is the key of <code>Catalog</code>, each supplier's count of red parts equals the total number of red parts iff that supplier supplies every red part.<br>Answer: (c).`
  },
  {
    id: 12036, displayId: "Q36", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Given <code>Employee(Emp_ID, Emp_Name, Job, Mang_ID, Salary, Dept_ID)</code> and <code>Department(Dept_No, Dept_Name, Dept_City)</code>, which query displays the names of employees who get more salary than employee with ID 7700?`,
    options: [
      { key: "a", text: "SELECT Emp_Name FROM Employee WHERE salary > (SELECT salary FROM Employee WHERE Emp_ID = 7700);" },
      { key: "b", text: "SELECT Emp_Name FROM Employee e1 WHERE salary > (SELECT salary FROM Employee e2 WHERE Emp_ID = 7700 AND e2.salary > e1.salary);" },
      { key: "c", text: "SELECT Emp_Name FROM Employee e1 WHERE e1.Emp_ID = 7700 AND EXISTS (SELECT * FROM Employee e2 WHERE e2.salary > e1.salary);" },
      { key: "d", text: "Both a and c" }
    ],
    answer: "a",
    solution: `Query (a) compares each employee's salary with the salary of employee 7700. Query (b) has the inverted condition <code>e2.salary &gt; e1.salary</code>. Query (c) only checks/returns employee 7700.<br>Answer: (a).`
  },
  {
    id: 12037, displayId: "Q37", subject: "DBMS", topic: "Structured Query Language", type: "MSQ", marks: 1,
    question: `On <code>Employee(Emp_ID, Emp_Name, Job, Mang_ID, Salary, Dept_ID)</code>, which of the following queries display the name, salary, department id, job for employees who work in the same designation as employee 7566?`,
    options: [
      { key: "a", text: "SELECT Emp_Name, Salary, Dept_id, job FROM Employee WHERE Job = (SELECT job FROM Employee WHERE Emp_ID = 7566);" },
      { key: "b", text: "SELECT Emp_Name, Salary, Dept_id, job FROM Employee e WHERE EXISTS (SELECT * FROM Employee e1 WHERE e1.Emp_ID = 7566 AND e.job = e1.job);" },
      { key: "c", text: "SELECT e.Emp_Name, e.Salary, e.Dept_id, e.job FROM Employee e NATURAL JOIN (SELECT job FROM Employee WHERE Emp_ID = 7566) AS EMP;" },
      { key: "d", text: "None of these." }
    ],
    answer: ["a", "b", "c"],
    solution: `All three queries (a), (b), and (c) find the job of employee 7566 and return all employees sharing that job.<br>Answer: (a), (b), (c).`
  },
  {
    id: 12038, displayId: "Q38", subject: "DBMS", topic: "Structured Query Language", type: "MSQ", marks: 1,
    question: `On <code>Employee(Emp_ID, Emp_Name, Job, Mang_ID, Salary, Dept_ID)</code>, which of the following queries display the name, salary, department id, job for employees who earn salary equal to the smallest salary of any department?`,
    options: [
      { key: "a", text: "SELECT e.Emp_Name, e.Salary, e.Dept_id, e.job FROM Employee e WHERE salary = (SELECT MIN(MIN(salary)) FROM Employee GROUP BY dept_id);" },
      { key: "b", text: "SELECT e.Emp_Name, e.Salary, e.Dept_id, e.job FROM Employee e WHERE salary IN (SELECT MIN(salary) FROM Employee GROUP BY dept_id);" },
      { key: "c", text: "SELECT e.Emp_Name, e.Salary, e.Dept_id, e.job FROM Employee e WHERE salary = ANY (SELECT MIN(salary) FROM Employee GROUP BY dept_id);" },
      { key: "d", text: "None of these." }
    ],
    answer: ["b", "c"],
    solution: `Query (a) is syntactically wrong in standard SQL (nested aggregate <code>MIN(MIN(...))</code>) and also would only match the global minimum. Both <code>IN</code> (b) and <code>= ANY</code> (c) match employees whose salary equals the minimum salary of any department.<br>Answer: (b), (c).`
  },
  {
    id: 12039, displayId: "Q39", subject: "DBMS", topic: "Structured Query Language", type: "MSQ", marks: 1,
    question: `On <code>Employee</code>, which of the following queries display the employee id and employee name for all employees who earn more than the average salary of the organization?`,
    options: [
      { key: "a", text: "SELECT Emp_ID, Emp_Name FROM Employee WHERE salary > AVG(salary);" },
      { key: "b", text: "SELECT Emp_ID, Emp_Name FROM Employee WHERE salary > (SELECT AVG(salary) as AVG FROM employee);" },
      { key: "c", text: "SELECT Emp_ID, Emp_Name FROM Employee, (SELECT AVG(salary) as AVG FROM employee) WHERE salary > AVG;" },
      { key: "d", text: "None of these." }
    ],
    answer: ["b", "c"],
    solution: `Query (a) is invalid because aggregate functions cannot be used directly in a <code>WHERE</code> clause. Both (b) and (c) compute the average via a subquery and filter <code>salary &gt; avg</code>.<br>Answer: (b), (c).`
  },
  {
    id: 12040, displayId: "Q40", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On <code>Employee(Emp_ID, Emp_Name, Job, Mang_ID, Salary, Dept_ID)</code>, which query displays the employee id, employee name, and salary of all employees who report to BLAKE?`,
    options: [
      { key: "a", text: "SELECT Emp_ID, Emp_Name, Salary FROM Employee WHERE Emp_Name = 'BLAKE';" },
      { key: "b", text: "SELECT Emp_ID, Emp_Name, Salary FROM Employee WHERE Emp_ID = (SELECT Mang_ID FROM Employee WHERE Emp_Name = 'BLAKE');" },
      { key: "c", text: "SELECT Emp_ID, Emp_Name, Salary FROM Employee WHERE Mang_ID = (SELECT Emp_ID FROM Employee WHERE Emp_Name = 'BLAKE');" },
      { key: "d", text: "SELECT Emp_ID, Emp_Name, Salary FROM Employee WHERE Emp_ID = (SELECT Emp_ID FROM Employee WHERE Emp_Name = 'BLAKE');" }
    ],
    answer: "c",
    solution: `The inner query finds BLAKE's <code>Emp_ID</code>; the outer query selects all employees whose <code>Mang_ID</code> equals that ID.<br>Answer: (c).`
  },
  {
    id: 12041, displayId: "Q41", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Company schema: <code>EMP(EID, EName, Salary, Start_Date, End_Date)</code>, <code>DEPT(DID, DName, Annual_Budget)</code>, <code>BUILDING(BID, BName, Address)</code>, <code>IN_DEPT(EID, DID, Percent_Time)</code>, <code>IN_BUILDING(EID, BID)</code>, <code>MANAGES_DEPT(EID, DID)</code>.<br>Which of the following queries finds the names and numbers of buildings where more than 50 employees work?<br>1. <code>SELECT BID, Bname FROM BUILDING WHERE BID IN (SELECT BID FROM In_Building GROUP BY BID HAVING Count(*) &gt; 50)</code><br>2. <code>SELECT B.BID, Bname FROM Building B, In_Building I WHERE B.BID = I.BID GROUP BY B.BID HAVING Count(*) &gt; 50</code><br>3. <code>SELECT BID, Bname FROM Building B WHERE 50 &lt; (SELECT Count(*) FROM In_Building I WHERE I.BID = B.BID)</code>`,
    options: [
      { key: "a", text: "3 only" },
      { key: "b", text: "1 and 3 only" },
      { key: "c", text: "2 only" },
      { key: "d", text: "All the above" }
    ],
    answer: "d",
    solution: `In the PDF solution, all three queries (1, 2, 3) are treated as correctly counting employees per building and returning those with count &gt; 50. (Note: in strict ANSI SQL, query 2 should include <code>Bname</code> in <code>GROUP BY</code> since it appears in <code>SELECT</code>.)<br>Answer: (d).`
  },
  {
    id: 12042, displayId: "Q42", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On the same Company schema, which of the following queries finds the names of Departments where no employees work?<br>1. <code>SELECT Dname FROM Dept WHERE DID IN (SELECT I.DID FROM In_Dept I GROUP BY I.DID HAVING COUNT(*) = 0)</code><br>2. <code>SELECT Dname FROM Dept WHERE DID NOT IN (SELECT DISTINCT DID FROM In_Dept I)</code><br>3. <code>SELECT Dname FROM Dept D WHERE NOT EXISTS (SELECT * FROM In_Dept I, EMP WHERE I.EID = EMP.EID AND I.DID = D.DID)</code>`,
    options: [
      { key: "a", text: "1 and 3 only" },
      { key: "b", text: "2 and 3 only" },
      { key: "c", text: "2 only" },
      { key: "d", text: "All the above" }
    ],
    answer: "b",
    solution: `Query 1 is wrong because <code>GROUP BY I.DID</code> only forms groups for <code>DID</code>s that have at least one tuple in <code>In_Dept</code>, so <code>COUNT(*) = 0</code> is never satisfied. Queries 2 and 3 correctly find departments with no employees.<br>Answer: (b).`
  },
  {
    id: 12043, displayId: "Q43", subject: "DBMS", topic: "Structured Query Language", type: "MSQ", marks: 1,
    question: `On the same Company schema, which of the following queries finds the name of the Department(s) where the highest paid employee works?`,
    options: [
      { key: "a", text: "SELECT D.Dname FROM Dept D WHERE D.DID IN (SELECT T.DID, MAX(Salary) FROM Dept T, In_Dept I, Emp E WHERE T.DID = I.DID and E.EID = I.EID)" },
      { key: "b", text: "SELECT DName FROM Dept D, In_Dept I, Emp E WHERE D.DID = I.DID and E.EID = I.EID and E.Salary >= ALL (SELECT Salary FROM EMP)" },
      { key: "c", text: "SELECT DName FROM Dept WHERE DID IN (SELECT I.DID FROM In_Dept I, Emp E WHERE I.EID = E.EID AND Salary = (SELECT MAX(Salary) FROM Emp))" },
      { key: "d", text: "None of the above." }
    ],
    answer: ["b", "c"],
    solution: `(a) is invalid because the subquery inside <code>IN</code> selects two columns (<code>T.DID, MAX(Salary)</code>) instead of one. Both (b) and (c) correctly identify the department(s) of the highest-paid employee.<br>Answer: (b), (c).`
  },
  {
    id: 12044, displayId: "Q44", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On the same Company schema, which query finds the names of employees who work in a building where Josh is working?`,
    options: [
      { key: "a", text: "SELECT Ename FROM EMP WHERE EID IN (SELECT EID FROM IN_BUILDING WHERE BID IN (SELECT BID FROM EMP, IN_BUILDING WHERE Ename = 'Josh'));" },
      { key: "b", text: "SELECT Ename FROM EMP WHERE EID NOT IN (SELECT EID FROM IN_BUILDING WHERE BID IN (SELECT BID FROM EMP, IN_BUILDING WHERE ENAME='Josh' AND EMP.EID=IN_BUILDING.EID));" },
      { key: "c", text: "SELECT Ename FROM EMP WHERE EID IN (SELECT EID FROM IN_BUILDING WHERE BID IN (SELECT BID FROM EMP, IN_BUILDING WHERE Ename = 'Josh' AND P.EID = IN_BUILDING.EID));" },
      { key: "d", text: "SELECT Ename FROM EMP WHERE EID IN (SELECT EID FROM IN_BUILDING WHERE BID IN (SELECT BID FROM EMP, IN_DEPT WHERE Ename = 'Josh' AND EMP.EID=IN_DEPT.EID));" }
    ],
    answer: "c",
    solution: `(a) misses the join condition <code>EMP.EID = IN_BUILDING.EID</code> (cross product). (b) uses <code>NOT IN</code>. (d) uses the wrong table <code>IN_DEPT</code> instead of <code>IN_BUILDING</code>. (c) is the intended answer (note typo in PDF: <code>P.EID</code> instead of <code>EMP.EID</code>).<br>Answer: (c).`
  },
  {
    id: 12045, displayId: "Q45", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On the same Company schema, which query finds the total number of employees working 100% in either Development or Sales department?`,
    options: [
      { key: "a", text: "SELECT SUM(EID) FROM EMP, MANAGES_DEPT, IN_DEPT WHERE EMP.EID = IN_DEPT.EID = MANAGES_DEPT.EID AND Dname IN ('Development', 'Sales') AND Percent_time = 100" },
      { key: "b", text: "SELECT COUNT(*) FROM IN_DEPT WHERE Percent_time = 100 AND DID IN (SELECT DID FROM DEPT WHERE Dname = 'Sales' OR Dname = 'Development')" },
      { key: "c", text: "SELECT COUNT(EID) FROM (SELECT EID FROM EMP, DEPT, MANAGES_DEPT WHERE EMP.EID = MANAGES_DEPT.EID AND MANAGES_DEPT.DID = DEPT.DID AND Percent_time = 100)" },
      { key: "d", text: "SELECT COUNT(*) FROM (SELECT EName FROM EMP, IN_DEPT WHERE EMP.EID = IN_DEPT.EID AND Percent_time = 100 AND IN_DEPT.DID IN (SELECT DID FROM DEPT WHERE EMP.EID = MANAGES_DEPT.EID AND DEPT.DID = MANAGES_DEPT.DID))" }
    ],
    answer: "b",
    solution: `(a) uses <code>SUM(EID)</code> instead of <code>COUNT(*)</code>. (c) and (d) wrongly involve <code>MANAGES_DEPT</code>. Query (b) correctly counts employees in <code>IN_DEPT</code> with <code>Percent_time = 100</code> in either Sales or Development.<br>Answer: (b).`
  },
  {
    id: 12046, displayId: "Q46", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On the same Company schema, which query finds the name of employees with department drawing the highest salary in their department?<br><em>Note: The PDF marks this question as having <strong>no</strong> correct option among (a)–(d); select the best remark or see solution.</em>`,
    options: [
      { key: "a", text: "SELECT EName FROM EMP WHERE Salary NOT IN (SELECT MAX(Salary) FROM (SELECT * FROM EMP E, IN_DEPT I WHERE E.EID = I.EID));" },
      { key: "b", text: "SELECT EName FROM EMP WHERE Salary IN (SELECT MAX(Salary) FROM (SELECT * FROM EMP E, IN_DEPT I WHERE E.EID = I.EID));" },
      { key: "c", text: "SELECT Ename FROM EMP WHERE Salary IN (SELECT MAX(Salary) FROM (SELECT * FROM EMP E, IN_DEPT I WHERE E.EID=I.EID) GROUP BY DID);" },
      { key: "d", text: "SELECT EName FROM EMP WHERE Salary NOT IN (SELECT MIN(Salary) FROM (SELECT * FROM EMP E, IN_DEPT I WHERE E.EID=I.EID) GROUP BY DID);" }
    ],
    answer: "c",
    solution: `<strong>PDF quirk:</strong> The PDF states <em>"Answer: None. No query will give correct result; if we use <code>WHERE (DID, Salary) IN</code>, then option C will give the correct result."</em> Because option (c) only compares <code>Salary</code> rather than the pair <code>(DID, Salary)</code>, an employee who is not highest-paid in their own department could still match if their salary equals another department's maximum. Recorded as <code>"c"</code> (closest option) with this PDF note.`
  },
  {
    id: 12047, displayId: "Q47", subject: "DBMS", topic: "Structured Query Language", type: "MSQ", marks: 1,
    question: `On the same Company schema, which of the following queries find the name of employees who work in more than one department?`,
    options: [
      { key: "a", text: "SELECT E.EName FROM EMP E INNER JOIN IN_DEPT D ON E.EID = D.EID GROUP BY E.EID HAVING COUNT(DID) >= 2" },
      { key: "b", text: "SELECT E.EID, E.EName FROM EMP WHERE E.EID IN (SELECT D.EID FROM IN_DEPT D GROUP BY D.EID HAVING COUNT(DID) >= 2)" },
      { key: "c", text: "SELECT E.EName FROM EMP E, IN_DEPT D WHERE E.EID = D.EID GROUP BY E.EID, E.EName HAVING COUNT(DID) >= 2" },
      { key: "d", text: "None of the above" }
    ],
    answer: ["b", "c"],
    solution: `(a) omits <code>E.EName</code> from the <code>GROUP BY</code> clause. Both (b) and (c) properly find employees working in 2 or more departments.<br>Answer: (b), (c).`
  },
  {
    id: 12048, displayId: "Q48", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On the same Company schema, which query gets the department name and number of employees in the department?`,
    options: [
      { key: "a", text: "SELECT DName, COUNT(*) FROM DEPT D INNER JOIN EMP E ON E.DID = D.DID GROUP BY D.DID, DName;" },
      { key: "b", text: "SELECT DName, COUNT(*) FROM DEPT D INNER JOIN IN_DEPT I ON D.DID = I.DID GROUP BY D.DID, DName;" },
      { key: "c", text: "SELECT DName, COUNT(*) FROM DEPT D, IN_DEPT I WHERE D.DID = I.DID GROUP BY D.DID, DName;" },
      { key: "d", text: "Both (b) and (c)" }
    ],
    answer: "d",
    solution: `(a) is wrong because <code>EMP</code> has no <code>DID</code> column (must join with <code>IN_DEPT</code>). Both (b) (explicit inner join) and (c) (comma join with WHERE) are equivalent and correct.<br>Answer: (d).`
  },
  {
    id: 12049, displayId: "Q49", subject: "DBMS", topic: "Structured Query Language", type: "MSQ", marks: 1,
    question: `On the same Company schema, which of the following queries find the names of departments where more than two employees are working?`,
    options: [
      { key: "a", text: "SELECT DName FROM DEPT D, IN_DEPT I WHERE D.DID = I.DID GROUP BY D.DID, DName HAVING COUNT(*) > 2;" },
      { key: "b", text: "SELECT DName FROM DEPT D, IN_DEPT I WHERE D.DID = I.DID AND COUNT(*) > 2 GROUP BY D.DID, DName;" },
      { key: "c", text: "SELECT DName FROM DEPT WHERE DID NOT IN (SELECT DID FROM IN_DEPT GROUP BY DID HAVING COUNT(*) <= 2);" },
      { key: "d", text: "SELECT DName FROM DEPT D WHERE EXISTS (SELECT * FROM IN_DEPT I WHERE I.DID = D.DID GROUP BY I.DID HAVING COUNT(*) > 2);" }
    ],
    answer: ["a", "d"],
    solution: `(a) Correct. (b) Invalid: aggregate <code>COUNT(*)</code> cannot appear in <code>WHERE</code>. (c) Wrong: departments with 0 employees are not in the subquery result, so <code>NOT IN</code> would erroneously include them. (d) Correct (note PDF typo: <code>EXIST</code> instead of <code>EXISTS</code>).<br>Answer: (a), (d).`
  },
  {
    id: 12050, displayId: "Q50", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On the same Company schema, which query returns the name of the building having the highest number of employees from a department?`,
    options: [
      { key: "a", text: "SELECT BNAME FROM BUILDING, IN_BUILDING, IN_DEPT WHERE IN_BUILDING.BID = BUILDING.BID AND IN_BUILDING.EID = IN_DEPT.EID AND DID = (SELECT DID FROM (SELECT DID, COUNT(*) AS NOE FROM IN_DEPT, EMP GROUP BY DID))" },
      { key: "b", text: "SELECT BNAME FROM BUILDING, IN_BUILDING, EMP WHERE BUILDING.BID IN_BUILDING.BID = BUILDING.BID AND IN_BUILDING.EID = EMP.EID AND MAX(COUNT(EID))" },
      { key: "c", text: "SELECT BNAME FROM BUILDING, IN_BUILDING, EMP WHERE BUILDING.BID IN_BUILDING.BID = BUILDING.BID AND IN_BUILDING.EID = EMP.EID AND MAX(SELECT COUNT(*) FROM EMP, IN_DEPT GROUP BY EID)" },
      { key: "d", text: "None of the above" }
    ],
    answer: "d",
    solution: `All three queries (a), (b), and (c) contain syntax and logical errors (e.g., invalid nested <code>MAX(COUNT(...))</code> in <code>WHERE</code>, missing operator after <code>BUILDING.BID</code>, etc.).<br>Answer: (d).`
  }
];
