window.DBMS_SQL_PART2 = [
  {
    id: 12061, displayId: "Q51", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Given <code>Book(ISBN, Book_Title, Book_Author, Num_of_Pages, Book_Year, C_ID, P_ID)</code> and <code>Category(C_ID, C_Name)</code>, what will this query return?<pre class="code-block"><code>SELECT C_Name, Count(b.C_ID) AS NOB FROM Book b, Category c
WHERE b.C_ID = c.C_ID GROUP BY c.C_Name ORDER BY NOB;</code></pre>`,
    options: [
      { key: "a", text: "It will return name of the category and the count of books in each category in ascending order." },
      { key: "b", text: "It will return name of the category and the count of books in each category in descending order." },
      { key: "c", text: "It will return name of the category and the count of books in each category in random order." },
      { key: "d", text: "None of the above" }
    ],
    answer: "a",
    solution: `In SQL, <code>ORDER BY</code> sorts in <strong>ascending</strong> order by default.<br>Answer: (a).`
  },
  {
    id: 12062, displayId: "Q52", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Given <code>Book(ISBN, Book_Title, ...)</code>, <code>Ratings(R_ID, ISBN, Rating, R_Date)</code>, and <code>Reviewer(R_ID, R_Name)</code>, which of the following queries display the title of all books <strong>not</strong> rated by any reviewer?<br>I. <code>SELECT Book_Title FROM Book, Ratings WHERE Book.ISBN NOT IN (SELECT Ratings.ISBN FROM Reviewer);</code><br>II. <code>SELECT Book_Title FROM Book WHERE ISBN NOT IN (SELECT ISBN FROM Ratings);</code><br>III. <code>SELECT Book_Title FROM Book b WHERE NOT EXISTS (SELECT * FROM Ratings r WHERE r.ISBN = b.ISBN);</code>`,
    options: [
      { key: "a", text: "I and II only" },
      { key: "b", text: "II and III only" },
      { key: "c", text: "I and III only" },
      { key: "d", text: "II only" }
    ],
    answer: "b",
    solution: `I is wrong because it selects <code>Ratings.ISBN</code> from <code>Reviewer</code> and also forms a cross product with <code>Ratings</code>. Both II (<code>NOT IN</code>) and III (<code>NOT EXISTS</code>) correctly return titles of books that have no entry in <code>Ratings</code>.<br>Answer: (b).`
  },
  {
    id: 12063, displayId: "Q53", subject: "DBMS", topic: "Structured Query Language", type: "MSQ", marks: 1,
    question: `On <code>Book</code>, <code>Ratings</code>, and <code>Reviewer</code>, which of the following queries display authors who have reviewed their own book and given 5 stars to it?`,
    options: [
      { key: "a", text: "SELECT Book_Author FROM Book, Ratings, Reviewer WHERE Reviewer.R_ID = Ratings.R_ID AND Reviewer.R_Name = Book.Book_Author AND Ratings.Rating = 5;" },
      { key: "b", text: "SELECT Book_Author, Book.ISBN, Ratings.rating FROM Book, Ratings, Reviewer WHERE Reviewer.R_ID = Ratings.R_ID AND Book.ISBN = Ratings.ISBN AND Reviewer.R_Name = Book.Book_Author AND Ratings.rating = 5;" },
      { key: "c", text: "SELECT Book_Author FROM Reviewer, Book, Ratings WHERE Book_Author IS NOT NULL AND Reviewer.R_Name = Book.Book_Author AND Ratings.rating = 5;" },
      { key: "d", text: "SELECT Book_Author FROM (Reviewer NATURAL JOIN Ratings) NATURAL JOIN Book WHERE Book_Author IS NOT NULL AND Reviewer.R_Name = Book.Book_Author AND Ratings.rating = 5;" }
    ],
    answer: ["b", "d"],
    solution: `(a) is missing the join condition <code>Book.ISBN = Ratings.ISBN</code>. (c) is missing both ID join conditions. (b) joins all three tables properly and filters <code>R_Name = Book_Author</code> and <code>rating = 5</code>. (d) does the same using <code>NATURAL JOIN</code>. (Note: PDF prints "Answer: B and D both".)<br>Answer: (b), (d).`
  },
  {
    id: 12064, displayId: "Q54", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On <code>Publisher(P_ID, P_Name, P_City)</code>, <code>Book</code>, and <code>Ratings</code>, which query displays publishers whose book doesn't get any review?<br><code>S1</code>: <code>SELECT P_Name FROM Publisher WHERE P_ID IN (SELECT P_ID FROM Book WHERE ISBN NOT IN (SELECT ISBN FROM Ratings));</code><br><code>S2</code>: <code>SELECT P_Name FROM Publisher WHERE P_ID IN (SELECT P_ID FROM Book b WHERE NOT EXISTS (SELECT * FROM Ratings r WHERE r.ISBN = b.ISBN));</code>`,
    options: [
      { key: "a", text: "S1 will display but S2 will not display" },
      { key: "b", text: "S2 will display but S1 will not display" },
      { key: "c", text: "Both S1 and S2 will display" },
      { key: "d", text: "Both S1 and S2 will not display" }
    ],
    answer: "c",
    solution: `Since <code>ISBN</code> in <code>Ratings</code> has no NULL values, both <code>NOT IN</code> (S1) and <code>NOT EXISTS</code> (S2) return the same set of unreviewed books and thus the same publisher names.<br>Answer: (c).`
  },
  {
    id: 12065, displayId: "Q55", subject: "DBMS", topic: "Structured Query Language", type: "MSQ", marks: 1,
    question: `On <code>Book</code> and <code>Publisher</code>, which of the following query(s) display a list of all publishers and their respective books in ascending order of publisher name and title?`,
    options: [
      { key: "a", text: "Q1: SELECT P_Name, Book_Title FROM Book B, Publisher P WHERE B.P_ID(+) = P.P_ID ORDER BY P.P_Name, Book_Title;" },
      { key: "b", text: "Q2: SELECT P_Name, Book_Title FROM Book b RIGHT OUTER JOIN Publisher P ON B.P_ID = P.P_ID ORDER BY P.P_Name, Book_Title;" },
      { key: "c", text: "Q3: SELECT P_Name, Book_Title FROM Book B, Publisher P WHERE B.P_ID = P.P_ID(+) ORDER BY P.P_Name, Book_Title;" },
      { key: "d", text: "Q4: SELECT P_Name, Book_Title FROM Book B, Publisher P WHERE P.P_ID = B.P_ID ORDER BY P.P_Name, B.Book_Title;" }
    ],
    answer: ["d"],
    solution: `<strong>PDF note:</strong> The PDF handwritten solution marks only <strong>(d)</strong> (inner join matching publishers with their respective books, excluding publishers with no books). (Note: in standard SQL, Q1 and Q2 are right outer joins that also list publishers without books; Q3 is a left outer join.)<br>Answer: (d) per PDF.`
  },
  {
    id: 12066, displayId: "Q56", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On <code>Book</code>, which query(s) display the name of the book that has the maximum number of pages?<br><code>Q1</code>: <code>SELECT Book_Title FROM Book WHERE Num_Of_Pages IN (SELECT MAX(Num_Of_Pages) FROM Book);</code><br><code>Q2</code>: <code>SELECT Distinct Book_Title FROM Book b1 WHERE NOT EXISTS (SELECT * FROM Book b2 WHERE b2.Num_of_Pages &lt; b1.Num_of_Pages);</code><br><code>Q3</code>: <code>SELECT Distinct Book_Title FROM Book b1 WHERE NOT EXISTS (SELECT * FROM Book b2 WHERE b2.Num_of_Pages &gt; b1.Num_of_Pages);</code>`,
    options: [
      { key: "a", text: "Q1 and Q2 only" },
      { key: "b", text: "Q2 and Q3 only" },
      { key: "c", text: "Q1 and Q3 only" },
      { key: "d", text: "All of the above" }
    ],
    answer: "c",
    solution: `Q1 matches the maximum directly using <code>MAX()</code>. Q2 finds the <em>minimum</em> number of pages (no book has fewer pages). Q3 finds the <em>maximum</em> number of pages (no book has more pages).<br>Answer: (c).`
  },
  {
    id: 12067, displayId: "Q57", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On <code>Book</code>, which query displays the name of authors and count of book titles who have written at least 2 books?`,
    options: [
      { key: "a", text: "SELECT Book_Author, COUNT(Book_Title) AS Book_Count FROM Book GROUP BY Book_Author HAVING Book_Count >= 2;" },
      { key: "b", text: "SELECT Book_Author, COUNT(Book_Title) FROM Book GROUP BY Book_Author HAVING COUNT(Book_Title) >= 2;" },
      { key: "c", text: "SELECT Book_Author, COUNT(Book_Title) FROM Book GROUP BY Book_Author WHERE COUNT(Book_Title) >= 2;" },
      { key: "d", text: "Both a and b" }
    ],
    answer: "b",
    solution: `(a) uses a column alias <code>Book_Count</code> inside <code>HAVING</code>, which is not allowed in standard SQL (since <code>HAVING</code> is evaluated before <code>SELECT</code>). (c) illegally places an aggregate in <code>WHERE</code>. (b) is valid.<br>Answer: (b).`
  },
  {
    id: 12068, displayId: "Q58", subject: "DBMS", topic: "Structured Query Language", type: "MSQ", marks: 1,
    question: `On <code>Book</code>, which of the following queries display the name of books that have more pages than the average number of pages of all books?`,
    options: [
      { key: "a", text: "SELECT Book_Title FROM Book WHERE Num_of_Pages > (SELECT SUM(Num_of_Pages)/COUNT(Num_of_Pages) FROM Book);" },
      { key: "b", text: "SELECT Book_Title FROM Book WHERE Num_of_Pages > AVG(Num_of_Pages);" },
      { key: "c", text: "SELECT Book_Title FROM Book WHERE Num_of_Pages > (SELECT AVG(Num_of_Pages) FROM Book);" },
      { key: "d", text: "None of these" }
    ],
    answer: ["a", "c"],
    solution: `(b) is invalid because <code>AVG()</code> cannot appear directly in <code>WHERE</code>. Both (a) and (c) compute the average in a subquery and compare <code>Num_of_Pages</code> against it.<br>Answer: (a), (c).`
  },
  {
    id: 12069, displayId: "Q59", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On <code>Book</code>, which query displays the name of the author and number of books for the author who has written the highest number of books?<br><code>Q1</code>: <code>SELECT Book_Author, number_books FROM (SELECT Book_Author, COUNT(Book_Title) AS number_books FROM Book GROUP BY Book_Author) A WHERE A.number_books = (SELECT MAX(number_books) FROM A);</code><br><code>Q2</code>: <code>SELECT Book_Author, COUNT(Book_Title) AS number_books FROM Book GROUP BY Book_Author HAVING number_books &gt;= ALL (SELECT COUNT(Book_Title) FROM Book GROUP BY Author);</code>`,
    options: [
      { key: "a", text: "Q1 only" },
      { key: "b", text: "Q2 only" },
      { key: "c", text: "Both Q1 and Q2" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `Q2 is incorrect because it references the <code>SELECT</code> alias <code>number_books</code> inside the <code>HAVING</code> clause (and also says <code>Author</code> instead of <code>Book_Author</code>). Q1 is the PDF's correct answer.<br>Answer: (a).`
  },
  {
    id: 12070, displayId: "Q60", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On <code>Book</code> and <code>Reading</code> (where ISBNs read count: 1→2, 3→2, 4→2, 5→1, 7→1, 9→3, 10→3, 11→2, 17→1), what is the output of:<pre class="code-block"><code>SELECT ISBN, Book_Title FROM Book
WHERE ISBN IN (SELECT b.ISBN FROM Book b, Reading r
               WHERE b.ISBN = r.ISBN GROUP BY b.ISBN HAVING Count(b.ISBN) &gt;= 3);</code></pre>`,
    options: [
      { key: "a", text: "6 rows: ISBNs 9, 10, 11, 1, 3, 4" },
      { key: "b", text: "3 rows: ISBNs 9, 10, 4" },
      { key: "c", text: "3 rows: ISBNs 4, 9, 10" },
      { key: "d", text: "2 rows: (10, Database System Concepts), (9, Computer Network)" }
    ],
    answer: "d",
    solution: `Only ISBNs <code>9</code> (Computer Network) and <code>10</code> (Database System Concepts) appear at least 3 times in <code>Reading</code>.<br>Answer: (d).`
  },
  {
    id: 12071, displayId: "Q61", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Given Bank schema <code>Branch(branchno, branchname, branchcity, assets)</code>, <code>Loan(loanno, branchno, amount)</code>, <code>Customer(custno, custname, custstreet, custcity)</code>, <code>Borrower(custno, loanno)</code>, <code>Account(accno, branchno, balance, custno)</code>, <code>Depositor(custno, accno)</code>, what will this query return?<pre class="code-block"><code>SELECT custname FROM customer c, borrower b, loan l
WHERE b.loanno = l.loanno AND c.custno = b.custno
  AND branchno = (SELECT branchno FROM branch WHERE branchname = 'Perryridge');</code></pre>`,
    options: [
      { key: "a", text: "It will return the name of the customer who has taken loan from Perryridge branch" },
      { key: "b", text: "It will return the name of customer who has deposited the loan amount in the Perryridge branch" },
      { key: "c", text: "It will return the name of customer of the Perryridge branch" },
      { key: "d", text: "None of the above" }
    ],
    answer: "a",
    solution: `It joins <code>customer</code>, <code>borrower</code>, and <code>loan</code> and filters for the <code>branchno</code> of Perryridge branch, returning customers who have taken a loan from Perryridge.<br>Answer: (a).`
  },
  {
    id: 12072, displayId: "Q62", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On the Bank schema, which queries return the name, account number, and balance of all customers who have an account with a balance of 1000 or less?<br><code>S1</code>: <code>SELECT custname, accno, balance FROM Customer NATURAL JOIN account WHERE balance &lt;= 1000;</code><br><code>S2</code>: <code>CREATE VIEW ACCBALANCE AS SELECT custno, accno, balance FROM account WHERE balance &lt;= 1000; SELECT custname, accno, balance FROM Customer NATURAL JOIN ACCBALANCE;</code><br><code>S3</code>: <code>WITH ACCBAL AS (SELECT custno, accno, balance FROM account WHERE balance &lt;= 1000) SELECT custname, accno, balance FROM Customer NATURAL JOIN ACCBAL;</code>`,
    options: [
      { key: "a", text: "S1 and S2 only" },
      { key: "b", text: "S1 and S3 only" },
      { key: "c", text: "S2 and S3 only" },
      { key: "d", text: "All the above" }
    ],
    answer: "d",
    solution: `All three approaches — direct query (S1), view (S2), and CTE/WITH clause (S3) — produce the exact same result.<br>Answer: (d).`
  },
  {
    id: 12073, displayId: "Q63", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On the Bank schema, which queries display all account numbers where balance &lt; 1000 and the customer has a loan &ge; 500?<br><code>S1</code>: <code>SELECT accno FROM Account WHERE balance &lt; 1000 AND branchno IN (SELECT branchno FROM Loan WHERE amount &gt;= 500);</code><br><code>S2</code>: <code>SELECT accno FROM Account NATURAL JOIN loan WHERE balance &lt; 1000 AND amount &gt;= 500;</code><br><code>S3</code>: <code>SELECT accno FROM Account, (SELECT branchno FROM Loan WHERE amount &gt;= 500) Amount WHERE balance &lt; 1000 AND Amount.branchno = Account.branchno;</code>`,
    options: [
      { key: "a", text: "S1 and S2 only" },
      { key: "b", text: "S1 and S3 only" },
      { key: "c", text: "S2 and S3 only" },
      { key: "d", text: "All the above" }
    ],
    answer: "d",
    solution: `<strong>PDF quirk:</strong> The handwritten PDF solution notes that all three queries are technically wrong for finding accounts of <em>customers</em> who have a loan &ge; 500, because they join/filter on <code>branchno</code> instead of joining through <code>Borrower</code> on <code>custno</code> (so they can select account numbers of customers who never took any loan!). Wait: if interpreted strictly as "branch has a loan &ge; 500", all three (S1, S2, S3) give the same result, so option (d) is recorded here.`
  },
  {
    id: 12074, displayId: "Q64", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On the Bank schema, what will this query return?<pre class="code-block"><code>SELECT custname FROM customer c, account a, branch b
WHERE b.branchname = 'Redwood' AND c.custno = a.custno
  AND a.branchno = b.branchno
  AND c.custno IN (SELECT custno FROM account MINUS SELECT custno FROM Borrower);</code></pre>`,
    options: [
      { key: "a", text: "It will display name of all customers who hold an account at Redwood branch but has not borrowed loan from it." },
      { key: "b", text: "It will display name of all customers who hold an account at Redwood branch and has borrowed loan from it." },
      { key: "c", text: "It will display name of all customers who don't hold an account at Redwood branch but has borrowed loan from it." },
      { key: "d", text: "None of the above" }
    ],
    answer: "a",
    solution: `The outer query selects customers with an account at Redwood branch, and the <code>MINUS</code> subquery restricts to customers who do not appear in <code>Borrower</code>.<br>Answer: (a).`
  },
  {
    id: 12075, displayId: "Q65", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `On the Bank schema, which query returns the name of customers who have a joint account (an account number shared by 2 or more customers)?`,
    options: [
      { key: "a", text: "SELECT custname FROM customer c, account GROUP BY Accno HAVING Count(Custno) >= 2;" },
      { key: "b", text: "SELECT custname FROM customer c, account a WHERE a.custno = c.custno AND a.accno IN (SELECT accno FROM Account WHERE COUNT(custno) >= 2 GROUP BY Accno);" },
      { key: "c", text: "SELECT custname FROM customer c, account a WHERE a.custno = c.custno AND a.accno IN (SELECT accno FROM Account GROUP BY custno HAVING Count(Custno) >= 2);" },
      { key: "d", text: "SELECT custname FROM customer c, account a WHERE a.custno = c.custno AND a.accno IN (SELECT accno FROM Account GROUP BY Accno HAVING COUNT(Custno) >= 2);" }
    ],
    answer: "d",
    solution: `(a) lacks the join condition and has invalid grouping. (b) puts <code>COUNT(custno)</code> in <code>WHERE</code>. (c) groups by <code>custno</code> instead of <code>Accno</code>. (d) correctly groups by <code>Accno</code> and checks <code>HAVING COUNT(Custno) &gt;= 2</code>.<br>Answer: (d).`
  },
  {
    id: 12076, displayId: "Q66", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Consider two relations $R_1(A, B) = \\{(1, 5), (3, 7)\\}$ and $R_2(A, C) = \\{(1, 7), (4, 9)\\}$. Assume $R(A, B, C)$ is the full natural outer join of $R_1$ and $R_2$. Which tuple of the form $(A, B, C)$ is <strong>not</strong> contained in $R$?`,
    options: [
      { key: "a", text: "(4, 7, null)" },
      { key: "b", text: "(1, 5, 7)" },
      { key: "c", text: "(3, 7, null)" },
      { key: "d", text: "(4, null, 9)" }
    ],
    answer: "a",
    solution: `Full natural outer join $R_1 \\mathbin{\\text{⟗}} R_2$ produces: <code>(1, 5, 7)</code>, <code>(3, 7, null)</code>, and <code>(4, null, 9)</code>. Thus <code>(4, 7, null)</code> is not in $R$.<br>Answer: (a).`
  },
  {
    id: 12077, displayId: "Q67", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Consider three queries on relations $S(A, B)$ and $R(B, C)$:<br><code>Q1</code>: <code>SELECT S.A FROM S WHERE S.B NOT IN (SELECT R.B FROM R WHERE R.B &gt; 5);</code><br><code>Q2</code>: <code>SELECT S.A FROM S WHERE S.B &lt;&gt; ALL (SELECT R.B FROM R WHERE R.B &gt; 5);</code><br><code>Q3</code>: <code>SELECT S.A FROM S WHERE NOT EXISTS (SELECT R.B FROM R WHERE R.B &gt; 5 AND R.B = S.B);</code><br>(Assume no NULLs in $R.B$ or $S.B$.)`,
    options: [
      { key: "a", text: "The first query is not equivalent to any of the other queries" },
      { key: "b", text: "The first query is equivalent to the second query only" },
      { key: "c", text: "The first query is equivalent to the third query only" },
      { key: "d", text: "All three queries are equivalent" }
    ],
    answer: "d",
    solution: `With no NULL values, <code>NOT IN</code>, <code>&lt;&gt; ALL</code>, and correlated <code>NOT EXISTS</code> with equality are completely equivalent.<br>Answer: (d).`
  },
  {
    id: 12078, displayId: "Q68", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Consider three queries on relations $S(A, B)$ and $R(B, C)$:<br><code>Q1</code>: <code>SELECT S.A FROM S WHERE S.B NOT &gt; ANY (SELECT R.B FROM R WHERE R.B &gt; 5);</code><br><code>Q2</code>: <code>SELECT S.A FROM S WHERE S.B &lt;= ALL (SELECT R.B FROM R WHERE R.B &gt; 5);</code><br><code>Q3</code>: <code>SELECT S.A FROM S WHERE EXISTS (SELECT R.B FROM R WHERE R.B &gt; 5 AND R.B &gt;= S.B);</code>`,
    options: [
      { key: "a", text: "The first query is not equivalent to any of the other queries" },
      { key: "b", text: "The second query is equivalent to the third query only" },
      { key: "c", text: "The first query is equivalent to the third query only" },
      { key: "d", text: "All three queries are equivalent." }
    ],
    answer: "a",
    solution: `<code>NOT &gt; ANY</code> (Q1) and <code>&lt;= ALL</code> (Q2) are both equivalent to <code>S.B &lt;= MIN(R.B where R.B &gt; 5)</code>, whereas Q3 checks <code>S.B &lt;= MAX(R.B where R.B &gt; 5)</code>. Note: the handwritten PDF correctly proves Q1 and Q2 are equal (neither equals Q3); none of the printed options says "Q1 and Q2 only", so <strong>(a)</strong> is listed as a PDF option quirk.`
  },
  {
    id: 12079, displayId: "Q69", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Consider three queries on relations $S(A, B)$ and $R(B, C)$:<br><code>Q1</code>: <code>SELECT S.A FROM S WHERE S.B IN (SELECT R.B FROM R WHERE R.B &gt; 5);</code><br><code>Q2</code>: <code>SELECT S.A FROM S WHERE S.B = ANY (SELECT R.B FROM R WHERE R.B &gt; 5);</code><br><code>Q3</code>: <code>SELECT S.A FROM S WHERE S.B &gt;= ALL (SELECT R.B FROM R WHERE R.B &gt; 5);</code>`,
    options: [
      { key: "a", text: "The first query is not equivalent to any of the other queries" },
      { key: "b", text: "The first query is equivalent to the second query only" },
      { key: "c", text: "The first query is equivalent to the third query only" },
      { key: "d", text: "All three queries are equivalent." }
    ],
    answer: "b",
    solution: `<code>IN</code> and <code>= ANY</code> are identical (Q1 &equiv; Q2). Q3 selects rows where <code>S.B</code> is greater than or equal to the <em>maximum</em> of the inner query, which is different.<br>Answer: (b).`
  },
  {
    id: 12080, displayId: "Q70", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Suppose $R(A, B) = \\{(1,2), (3,4), (5,6)\\}$ and $S(B, C, D) = \\{(2,4,6), (4,6,8), (4,7,9)\\}$.<br>Query: <code>SELECT A, R.B, S.B, C, D FROM R, S WHERE R.A &lt; S.C AND R.B &lt; S.D</code><br>Identify one of the tuples in the result:`,
    options: [
      { key: "a", text: "(3, 4, 5, 7, 9)" },
      { key: "b", text: "(3, 4, 4, 7, 8)" },
      { key: "c", text: "(5, 6, 4, 6, 9)" },
      { key: "d", text: "(1, 2, 4, 7, 9)" }
    ],
    answer: "d",
    solution: `Checking each option: <code>(1,2)</code> from $R$ and <code>(4,7,9)</code> from $S$ satisfy $1 &lt; 7$ and $2 &lt; 9$, giving <code>(1, 2, 4, 7, 9)</code>.<br>Answer: (d).`
  },
  {
    id: 12081, displayId: "Q71", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Suppose $R(A, B) = \\{(1,2), (3,4), (5,6)\\}$ and $S(B, C, D) = \\{(2,4,6), (4,6,8), (4,7,9)\\}$.<br>Query: <code>SELECT A, R.B, C, D FROM R, S WHERE R.B = S.B</code><br>Which tuple is in the result?`,
    options: [
      { key: "a", text: "(1, 2, 6, 8)" },
      { key: "b", text: "(1, 2, 4, 6)" },
      { key: "c", text: "(5, 6, 7, 9)" },
      { key: "d", text: "(1, 2, 4, 8)" }
    ],
    answer: "b",
    solution: `Matching <code>R.B = S.B</code>: <code>(1,2)</code> joins with <code>(2,4,6)</code> to give <code>(1, 2, 4, 6)</code>.<br>Answer: (b).`
  },
  {
    id: 12082, displayId: "Q72", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Consider $R(A, B) = S(A, B) = T(A, B) = \\{(0,0), (0,1), (1,0), (1,1)\\}$.<br>Query: <code>SELECT R.A, R.B, S.B, T.B FROM R, S, T WHERE R.B = S.A AND S.B &lt;&gt; T.B</code><br>Identify the true statement about whether a tuple appears in the output:`,
    options: [
      { key: "a", text: "(0, 1, 1, 1) appears twice." },
      { key: "b", text: "(0, 0, 0, 1) does not appear." },
      { key: "c", text: "(0, 0, 0, 0) appears once." },
      { key: "d", text: "(1, 0, 0, 0) does not appear" }
    ],
    answer: "d",
    solution: `For a tuple $(R.A, R.B, S.B, T.B)$ to appear, we need $R.B = S.A$ (always possible since $S$ has both 0 and 1 for $A$) and $S.B \\ne T.B$. For <code>(1, 0, 0, 0)</code>, $S.B = T.B = 0$, so it does <strong>not</strong> appear.<br>Answer: (d).`
  },
  {
    id: 12083, displayId: "Q73", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Consider multiset relation $R(X, Y)$ with tuples: <code>(1,2)</code>&times;2, <code>(2,3)</code>&times;1, <code>(3,4)</code>&times;2, <code>(4,1)</code>&times;3, <code>(4,2)</code>&times;1.<br>Query: <code>SELECT A1.X, A2.Y, COUNT(*) FROM R A1, R A2 WHERE A1.Y = A2.X GROUP BY A1.X, A2.Y</code><br>Which of the following is a row in the result?`,
    options: [
      { key: "a", text: "(1, 3, 2)" },
      { key: "b", text: "(4, 2, 6)" },
      { key: "c", text: "(4, 3, 1)" },
      { key: "d", text: "All of the above" }
    ],
    answer: "d",
    solution: `&bull; <code>(1, 3)</code>: <code>(1,2)</code>&times;2 joins with <code>(2,3)</code>&times;1 $\\Rightarrow$ count = $2 \\times 1 = 2$.<br>&bull; <code>(4, 2)</code>: <code>(4,1)</code>&times;3 joins with <code>(1,2)</code>&times;2 $\\Rightarrow$ count = $3 \\times 2 = 6$.<br>&bull; <code>(4, 3)</code>: <code>(4,2)</code>&times;1 joins with <code>(2,3)</code>&times;1 $\\Rightarrow$ count = $1 \\times 1 = 1$.<br>All three rows appear in the output.<br>Answer: (d).`
  },
  {
    id: 12084, displayId: "Q74", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `If relation $R(A, B)$ has $m$ tuples and relation $S(B, C)$ has $n$ tuples, what is the <strong>largest</strong> possible size of the natural join $R \\bowtie S$?`,
    options: [
      { key: "a", text: "Min(m, n)" },
      { key: "b", text: "0" },
      { key: "c", text: "m × n" },
      { key: "d", text: "m + n" }
    ],
    answer: "c",
    solution: `When all tuples in $R$ and $S$ share the same value of attribute $B$, every tuple in $R$ joins with every tuple in $S$, producing $m \\times n$ tuples.<br>Answer: (c).`
  },
  {
    id: 12085, displayId: "Q75", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `If relation $R(A, B)$ has $m$ tuples and relation $S(B, C)$ has $n$ tuples, what is the <strong>smallest</strong> possible size of the natural join $R \\bowtie S$?`,
    options: [
      { key: "a", text: "Min(m, n)" },
      { key: "b", text: "0" },
      { key: "c", text: "m × n" },
      { key: "d", text: "m + n" }
    ],
    answer: "b",
    solution: `If $R$ and $S$ have no common value in attribute $B$, the natural join produces 0 tuples.<br>Answer: (b).`
  },
  {
    id: 12086, displayId: "Q76", subject: "DBMS", topic: "Structured Query Language", type: "MCQ", marks: 1,
    question: `Suppose $S(A, \\dots)$ has $m$ rows and $T(F, \\dots)$ has $n$ rows. $A$ is the primary key of $S$ and $F$ is a foreign key referencing $S(A)$. What is the maximum number of rows output by the inner join on <code>S.A = T.F</code>?`,
    options: [
      { key: "a", text: "m" },
      { key: "b", text: "n" },
      { key: "c", text: "m + n" },
      { key: "d", text: "m * n" }
    ],
    answer: "b",
    solution: `Each tuple in $T$ can match at most one tuple in $S$ (since $A$ is a primary key). So the maximum output size is $n$.<br>Answer: (b).`
  },
  {
    id: 12087, displayId: "Q77", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "MSQ", marks: 1,
    question: `Suppose two relations $R(A, B)$ and $S(A, B)$ have the exact same schema. Which of the following equalities in relational algebra is/are true?<br>I. $R \\cap S = R - (R - S)$<br>II. $R \\cap S = S - (S - R)$<br>III. $R \\cap S = R \\bowtie S$ (natural join)<br>IV. $R \\cap S = R \\times S$`,
    options: [
      { key: "a", text: "I" },
      { key: "b", text: "II" },
      { key: "c", text: "III" },
      { key: "d", text: "IV" }
    ],
    answer: ["a", "b", "c"],
    solution: `When $R$ and $S$ have identical schemas, set intersection equals $R - (R - S)$, $S - (S - R)$, and their natural join $R \\bowtie S$. The Cartesian product $R \\times S$ has 4 attributes and $|R|\\cdot|S|$ tuples.<br>Answer: (a), (b), (c).`
  },
  {
    id: 12088, displayId: "Q78", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "MSQ", marks: 1,
    question: `Consider schemas $R(A, B)$, $R_2(A, B)$, and $S(C, D)$. Which of the following equalities is/are true?<br>I. $(R - R_2) - R_2 = R$<br>II. $((R - R_2) - R_2) - R_2 = R - R_2$<br>III. $\\pi_A(R \\bowtie_{B=C} S) = \\pi_A(R)$<br>IV. $(R - R_2) - S = S$`,
    options: [
      { key: "a", text: "I" },
      { key: "b", text: "II" },
      { key: "c", text: "III" },
      { key: "d", text: "IV" }
    ],
    answer: ["b"],
    solution: `Set difference is idempotent on the right: $(R - R_2) - R_2 = R - R_2$. Thus II is always true. I fails whenever $R \\cap R_2 \\ne \\emptyset$; III fails if some $R.B$ doesn't match $S.C$; IV is not even union-compatible.<br>Answer: (b).`
  },
  {
    id: 12089, displayId: "Q79", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "MCQ", marks: 1,
    question: `Consider three tables:<br>$R(A,B) = \\{(1,2),(3,2),(5,6),(7,8),(9,8)\\}$<br>$S(B,C) = \\{(6,2),(2,4),(8,1),(8,3),(2,5)\\}$<br>$T(A,C) = \\{(7,1),(1,2),(9,3),(5,4),(3,5)\\}$<br>What is the resulting table of $R \\bowtie (S \\bowtie T)$?`,
    options: [
      { key: "a", text: "I: 9 rows ((1,2,4),(1,2,5),(3,2,4),(3,2,5),(5,6,2),(7,8,1),(7,8,3),(9,8,1),(9,8,3))" },
      { key: "b", text: "II: 5 rows ((1,2,2),(3,2,5),(5,6,4),(7,8,1),(9,8,3))" },
      { key: "c", text: "III: 5 rows ((1,6,2),(3,2,5),(5,2,4),(7,8,1),(9,8,3))" },
      { key: "d", text: "IV: 3 rows ((3,2,5),(7,8,1),(9,8,3))" }
    ],
    answer: "d",
    solution: `$S \\bowtie T$ joins on $C$, giving $(B,C,A) \\in \\{(6,2,1),(2,4,5),(8,1,7),(8,3,9),(2,5,3)\\}$.<br>Joining with $R(A,B)$ on both $A$ and $B$ yields only <code>(3,2,5)</code>, <code>(7,8,1)</code>, <code>(9,8,3)</code> (Result IV).<br>Answer: (d).`
  },
  {
    id: 12090, displayId: "Q80", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "MCQ", marks: 1,
    question: `On the same tables $R(A,B)$, $S(B,C)$, $T(A,C)$, what is the resulting table of $\\pi_{A,B}(R \\bowtie S) \\bowtie \\pi_{A,C}(S \\bowtie T)$?`,
    options: [
      { key: "a", text: "I (9 rows)" },
      { key: "b", text: "II: (1,2,2), (3,2,5), (5,6,4), (7,8,1), (9,8,3)" },
      { key: "c", text: "III: (1,6,2), (3,2,5), (5,2,4), (7,8,1), (9,8,3)" },
      { key: "d", text: "IV: (3,2,5), (7,8,1), (9,8,3)" }
    ],
    answer: "b",
    solution: `$\\pi_{A,B}(R \\bowtie S) = R$, and $\\pi_{A,C}(S \\bowtie T) = T$. Joining $R(A,B)$ and $T(A,C)$ on $A$ produces Result II: <code>(1,2,2),(3,2,5),(5,6,4),(7,8,1),(9,8,3)</code>.<br>Answer: (b).`
  },
  {
    id: 12091, displayId: "Q81", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "MCQ", marks: 1,
    question: `On the same tables $R(A,B)$, $S(B,C)$, $T(A,C)$, what is the resulting table of $\\pi_{A,B}(R \\bowtie T) \\bowtie \\pi_{B,C}(S \\bowtie T)$?`,
    options: [
      { key: "a", text: "I (9 rows: (1,2,4),(1,2,5),(3,2,4),(3,2,5),(5,6,2),(7,8,1),(7,8,3),(9,8,1),(9,8,3))" },
      { key: "b", text: "II (5 rows)" },
      { key: "c", text: "III (5 rows)" },
      { key: "d", text: "IV (3 rows)" }
    ],
    answer: "a",
    solution: `$\\pi_{A,B}(R \\bowtie T) = R$ and $\\pi_{B,C}(S \\bowtie T) = S$. Joining $R(A,B)$ and $S(B,C)$ on $B$ gives the 9-row Result I.<br>Answer: (a).`
  },
  {
    id: 12092, displayId: "Q82", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "MCQ", marks: 1,
    question: `Consider two relations with the same schema $R(A, B)$ and $S(A, B)$ (no key assumptions). Which relational algebra expression is <strong>not</strong> equivalent to the others?`,
    options: [
      { key: "a", text: "π_{R.A}((R ∪ S) − S)" },
      { key: "b", text: "π_{R.A}(R) − π_{R.A}(R ∩ S)" },
      { key: "c", text: "π_{R.A}(R − S) ∩ π_{R.A}(R)" },
      { key: "d", text: "They are all equivalent." }
    ],
    answer: "d",
    solution: `<strong>PDF answer: (d)</strong> — The PDF handwritten solution argues all three select $A$ values that belong only to $R$. (Note: strictly, if $R = \\{(1,2),(1,3)\\}$ and $S = \\{(1,2)\\}$, then (a) and (c) return $\\{1\\}$ while (b) returns $\\emptyset$, so mathematically (b) differs from (a) and (c)! Kept here with PDF's noted answer <code>(d)</code>.)`
  },
  {
    id: 12093, displayId: "Q83", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "MCQ", marks: 1,
    question: `Consider $R(A, B)$, $S(A, B, C)$, and $T(A, B, C)$ (no key assumptions). Which expressions are equivalent?<br>1. $\\pi_{A,C}(\\sigma_{B&lt;10}(R) \\bowtie (S - T))$<br>2. $\\pi_{A,C}(R \\bowtie (\\sigma_{B&lt;10}(S) - \\sigma_{B&lt;10}(T)))$<br>3. $\\pi_{A,C}(\\pi_A(R) \\bowtie (\\sigma_{B&lt;10}(S) - T))$`,
    options: [
      { key: "a", text: "2 and 3 only" },
      { key: "b", text: "1 and 3 only" },
      { key: "c", text: "1 and 2 only" },
      { key: "d", text: "All the above" }
    ],
    answer: "c",
    solution: `1 and 2 both join on <code>(A, B)</code> with $B &lt; 10$ and $S - T$, so they are equivalent. Expression 3 projects out $B$ from $R$ before the join, so it only joins on $A$.<br>Answer: (c).`
  },
  {
    id: 12094, displayId: "Q84", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "MCQ", marks: 1,
    question: `Consider $R_1(A, B)$ and $R_2(B, C)$. Which expressions are equivalent?<br>1. $\\pi_{A,C}(R_1 \\bowtie \\sigma_{B=1}(R_2))$<br>2. $\\pi_A(\\sigma_{B=1}(R_1)) \\times \\pi_C(\\sigma_{B=1}(R_2))$<br>3. $\\pi_{A,C}(\\pi_A(R_1) \\times \\sigma_{B=1}(R_2))$`,
    options: [
      { key: "a", text: "2 and 3 only" },
      { key: "b", text: "1 and 3 only" },
      { key: "c", text: "1 and 2 only" },
      { key: "d", text: "All the above" }
    ],
    answer: "c",
    solution: `Since $B$ is fixed to $1$ on both sides, expressions 1 and 2 produce the exact same set of $(A, C)$ pairs. Expression 3 drops the $B=1$ filter on $R_1$, producing extra tuples.<br>Answer: (c).`
  },
  {
    id: 12095, displayId: "Q85", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "MCQ", marks: 1,
    question: `Consider pairs of relational algebra queries on $R(A, B, C)$ and $S(A, B, C)$:<br>1. $\\pi_A(\\sigma_{B=1}(R))$ and $\\sigma_{B=1}(\\pi_A(R))$<br>2. $\\pi_A(\\sigma_{A=1}(R))$ and $\\sigma_{A=1}(\\pi_A(R))$<br>3. $\\pi_{A,B}(R \\times S)$ and $\\pi_{A,B}(R) \\times S$<br>4. $\\sigma_{B=1}(R \\times S)$ and $\\sigma_{B=1}(R) \\times S$<br>5. $\\sigma_{B=1}(R \\bowtie S)$ and $\\sigma_{B=1}(R) \\bowtie S$<br>How many of the above pairs are equivalent?`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "2" },
      { key: "c", text: "3" },
      { key: "d", text: "4" }
    ],
    answer: "b",
    solution: `Pair 2 is valid ($A$ is retained in the projection). Pair 5 is valid (selection pushes into natural join on common attribute $B$). Pair 1 fails ($B$ projected out). Pair 3 fails (different schemas). Pair 4 fails (ambiguous/different $B$ in $R \\times S$, though some texts treat $B$ as $R.B$ making it 3). Standard count = <strong>2</strong> (pairs 2 and 5).<br>Answer: (b).`
  },
  {
    id: 12096, displayId: "Q86", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "MCQ", marks: 1,
    question: `Which of the following is a valid equality on relations $R(A, B, C)$ and $S(B, C, D)$?`,
    options: [
      { key: "a", text: "π_{A,B}(R) = π_A(R) × π_B(R)" },
      { key: "b", text: "π_{A,D}(R ⋈ S) = π_A(R) ⋈ π_D(S)" },
      { key: "c", text: "σ_{R.B=S.B AND R.C=S.C}(R × S) = R ⋈ S" },
      { key: "d", text: "None of the above" }
    ],
    answer: "c",
    solution: `Natural join $R \\bowtie S$ is equivalent to taking the Cartesian product $R \\times S$ and selecting tuples where all common attributes ($B$ and $C$) match (and removing duplicate columns).<br>Answer: (c).`
  },
  {
    id: 12097, displayId: "Q87", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "NAT", marks: 1,
    question: `Consider tables:<br><code>Sailors(sid, sname, rating, age)</code>: (22, Dustin, 7, 45), (29, Brutus, 1, 33), (31, Lubber, 8, 55.5), (32, Andy, 8, 25.5), (58, Rusty, 10, 35), (64, Horatio, 7, 35), (71, Zorba, 10, 16), (74, Horatio, 9, 35), (85, Art, 3, 25.5), (95, Bob, 3, 63.5).<br><code>Boats(bid, bname, color)</code>: (101, Interlake, blue), (102, Interlake, red), (103, Clipper, green), (104, Marine, red).<br><code>Reserves(sid, bid, day)</code>: (22,101), (22,102), (22,103), (22,104), (31,102), (31,103), (31,104), (64,101), (64,102), (74,103).<br>How many rows are returned by:<br>$\\pi_{sname}((\\pi_{sid}(\\pi_{bid}(\\sigma_{color='red'} Boats) \\bowtie Reserves)) \\bowtie Sailors)$?`,
    answer: "3",
    solution: `Red boats: <code>bid</code> $\\in \\{102, 104\\}$. Sailors reserving them: <code>sid</code> $\\in \\{22, 31, 64\\}$. Names: <strong>Dustin, Lubber, Horatio</strong>. Total = 3 rows.<br>Answer: 3.`
  },
  {
    id: 12098, displayId: "Q88", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "NAT", marks: 1,
    question: `On the same <code>Sailors</code>, <code>Boats</code>, <code>Reserves</code> instance, how many rows are returned by:<br>$\\rho(\\text{Tempboats}, (\\sigma_{color='red'} Boats) \\cup (\\sigma_{color='green'} Boats))$<br>$\\pi_{sname}(\\text{Tempboats} \\bowtie Reserves \\bowtie Sailors)$?`,
    answer: "3",
    solution: `Red or green boats: <code>bid</code> $\\in \\{102, 103, 104\\}$. Sailors reserving them: <code>sid</code> $\\in \\{22, 31, 64, 74\\}$. Names: Dustin, Lubber, Horatio, Horatio — relational algebra projection removes duplicates, yielding <strong>3</strong> distinct names.<br>Answer: 3.`
  },
  {
    id: 12099, displayId: "Q89", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "NAT", marks: 1,
    question: `On the same <code>Sailors</code>, <code>Boats</code>, <code>Reserves</code> instance, how many rows are returned by the query finding names of sailors who have reserved <strong>at least two</strong> different boats?<br>$\\rho(R, \\pi_{sid, sname, bid}(Sailors \\bowtie Reserves))$<br>$\\rho(P(1\\to sid1, 2\\to sname1, 3\\to bid1, 4\\to sid2, 5\\to sname2, 6\\to bid2), R \\times R)$<br>$\\pi_{sname1}(\\sigma_{(sid1=sid2)\\land(bid1\\ne bid2)} P)$`,
    answer: "3",
    solution: `Sailors who reserved &ge; 2 boats: 22 (Dustin: 4 boats), 31 (Lubber: 3 boats), 64 (Horatio: 2 boats). Total = 3 rows.<br>Answer: 3.`
  },
  {
    id: 12100, displayId: "Q90", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "NAT", marks: 1,
    question: `On the same <code>Sailors</code>, <code>Boats</code>, <code>Reserves</code> instance, how many rows are returned by:<br>$\\pi_{sid}(\\sigma_{age&gt;20} Sailors) - \\pi_{sid}((\\sigma_{color='red'} Boats) \\bowtie Reserves \\bowtie Sailors)$?`,
    answer: "6",
    solution: `Sailors with $age &gt; 20$: $\\{22, 29, 31, 32, 58, 64, 74, 85, 95\\}$ (9 sailors; excludes Zorba age 16).<br>Sailors reserving a red boat: $\\{22, 31, 64\\}$.<br>Difference: $\\{29, 32, 58, 74, 85, 95\\}$ = 6 tuples.<br>Answer: 6.`
  },
  {
    id: 12101, displayId: "Q91", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "NAT", marks: 1,
    question: `On the same <code>Sailors</code>, <code>Boats</code>, <code>Reserves</code> instance, how many rows are returned by:<br>$\\rho(\\text{Tempsids}, (\\pi_{sid,bid} Reserves) / (\\pi_{bid} Boats))$<br>$\\pi_{sname}(\\text{Tempsids} \\bowtie Sailors)$?`,
    answer: "1",
    solution: `The division query finds sailors who have reserved <strong>all</strong> boats (101, 102, 103, 104). Only <code>sid = 22</code> (Dustin) has reserved all four boats. Total = 1 row.<br>Answer: 1.`
  },
  {
    id: 12102, displayId: "Q92", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "NAT", marks: 1,
    question: `On the same <code>Sailors</code> instance, how many rows are returned by the TRC query:<br>$\\{P \\mid \\exists S \\in Sailors\\,(S.rating &gt; 7 \\land P.name = S.sname \\land P.age = S.age)\\}$?`,
    answer: "5",
    solution: `Sailors with rating &gt; 7: Lubber (8), Andy (8), Rusty (10), Zorba (10), Horatio (9). Total = 5 rows.<br>Answer: 5.`
  },
  {
    id: 12103, displayId: "Q93", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "NAT", marks: 1,
    question: `On the same <code>Sailors</code> and <code>Reserves</code> instance, how many rows are returned by the TRC query:<br>$\\{P \\mid \\exists R \\in Reserves\\,\\exists S \\in Sailors\\,(R.sid = S.sid \\land P.bid = R.bid \\land P.day = R.day \\land P.sname = S.sname)\\}$?`,
    answer: "10",
    solution: `This returns <code>(sname, bid, day)</code> for each reservation in <code>Reserves</code>. Since there are 10 distinct reservations, 10 rows are returned.<br>Answer: 10.`
  },
  {
    id: 12104, displayId: "Q94", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "NAT", marks: 1,
    question: `On the same <code>Sailors</code> and <code>Reserves</code> instance, how many rows are returned by the TRC query:<br>$\\{P \\mid \\exists S \\in Sailors\\,\\exists R_1 \\in Reserves\\,\\exists R_2 \\in Reserves\\,(S.sid = R_1.sid \\land R_1.sid = R_2.sid \\land R_1.bid \\ne R_2.bid \\land P.sname = S.sname)\\}$?`,
    answer: "3",
    solution: `This finds names of sailors who have reserved at least two different boats: Dustin, Lubber, Horatio. Total = 3 rows.<br>Answer: 3.`
  },
  {
    id: 12105, displayId: "Q95", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "NAT", marks: 1,
    question: `On the same <code>Sailors</code>, <code>Boats</code>, <code>Reserves</code> instance, how many rows are returned by the TRC query:<br>$\\{P \\mid \\exists S \\in Sailors\\,\\forall B \\in Boats\\,(\\exists R \\in Reserves\\,(S.sid = R.sid \\land R.bid = B.bid \\land P.sname = S.sname))\\}$?`,
    answer: "1",
    solution: `Finds names of sailors who have reserved all boats: only Dustin. Total = 1 row.<br>Answer: 1.`
  },
  {
    id: 12106, displayId: "Q96", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "MCQ", marks: 1,
    question: `Which of the following TRC query(s) finds the sailors who have reserved <strong>all red</strong> boats?<br>1. $\\{P \\mid \\exists S \\in Sailors\\,\\exists R \\in Reserves\\,(R.sid = S.sid \\land P.sname = S.sname \\land \\exists B \\in Boats\\,(B.bid = R.bid \\land B.color = 'red'))\\}$<br>2. $\\{P \\mid \\exists S \\in Sailors\\,\\exists R \\in Reserves\\,\\exists B \\in Boats\\,(R.sid = S.sid \\land B.bid = R.bid \\land B.color = 'red' \\land P.sname = S.sname)\\}$<br>3. $\\{S \\mid S \\in Sailors \\land \\forall B \\in Boats\\,(B.color \\ne 'red' \\lor (\\exists R \\in Reserves\\,(S.sid = R.sid \\land R.bid = B.bid)))\\}$`,
    options: [
      { key: "a", text: "1 and 3 only" },
      { key: "b", text: "2 and 3 only" },
      { key: "c", text: "1 and 2 only" },
      { key: "d", text: "3 only" }
    ],
    answer: "d",
    solution: `Queries 1 and 2 only find sailors who reserved <em>some</em> (at least one) red boat. Query 3 uses universal quantification ($B.\\text{color} = 'red' \\implies \\exists R$ reserving it), correctly finding sailors who reserved <em>all</em> red boats.<br>Answer: (d).`
  },
  {
    id: 12107, displayId: "Q97", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "NAT", marks: 1,
    question: `On the same <code>Sailors</code> instance, how many rows are returned by the DRC query:<br>$\\{\\langle I, N, T, A \\rangle \\mid \\langle I, N, T, A \\rangle \\in Sailors \\land T &gt; 7\\}$?`,
    answer: "5",
    solution: `Selects all sailors with rating $T &gt; 7$: Lubber, Andy, Rusty, Zorba, Horatio (74). Total = 5 rows.<br>Answer: 5.`
  },
  {
    id: 12108, displayId: "Q98", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "NAT", marks: 1,
    question: `On the same <code>Sailors</code>, <code>Boats</code>, <code>Reserves</code> instance, how many rows are returned by the DRC query:<br>$\\{\\langle N \\rangle \\mid \\exists I, T, A\\,(\\langle I, N, T, A \\rangle \\in Sailors \\land \\forall \\langle B, BN, C \\rangle \\in Boats\\,(\\exists \\langle Ir, Br, D \\rangle \\in Reserves\\,(I = Ir \\land Br = B)))\\}$?`,
    answer: "1",
    solution: `Finds names of sailors who have reserved all boats: only Dustin. Total = 1 row.<br>Answer: 1.`
  },
  {
    id: 12109, displayId: "Q99", subject: "DBMS", topic: "Relational Algebra & Calculus", type: "MCQ", marks: 1,
    question: `Which of the following DRC query(s) find the names of sailors who have reserved boat 103?<br>1. $\\{\\langle N \\rangle \\mid \\exists I, T, A\\,(\\langle I, N, T, A \\rangle \\in Sailors \\land \\exists Ir, Br, D\\,(\\langle Ir, Br, D \\rangle \\in Reserves \\land Ir = I \\land Br = 103))\\}$<br>2. $\\{\\langle N \\rangle \\mid \\exists I, T, A\\,(\\langle I, N, T, A \\rangle \\in Sailors \\land \\exists \\langle Ir, Br, D \\rangle \\in Reserves\\,(Ir = I \\land Br = 103))\\}$<br>3. $\\{\\langle N \\rangle \\mid \\exists I, T, A\\,(\\langle I, N, T, A \\rangle \\in Sailors \\land \\exists D\\,(\\langle I, 103, D \\rangle \\in Reserves))\\}$`,
    options: [
      { key: "a", text: "1 and 3 only" },
      { key: "b", text: "2 and 3 only" },
      { key: "c", text: "1 and 2 only" },
      { key: "d", text: "All the above" }
    ],
    answer: "d",
    solution: `All three DRC queries are equivalent (queries 2 and 3 are standard shorthand notations for query 1) and find sailors who have reserved boat 103.<br>Answer: (d).`
  }
];
