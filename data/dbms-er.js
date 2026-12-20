window.DBMS_ER = [
  {
    id: 12381, displayId: "Q1", subject: "DBMS", topic: "Entity-Relationship Model", type: "MSQ", marks: 1,
    question: `Given the portion of an ER diagram:<pre class="code-block">[A] &lt;=== &lt;R&gt; --- [B]
(double line + arrow pointing into A; single line on B)</pre>Which of the following statements is/are true?`,
    options: [
      { key: "a", text: "R connects each entity in A to at least one entity in B" },
      { key: "b", text: "R connects each entity in A to at most one entity in B" },
      { key: "c", text: "R connects each entity in B to at least one entity in A" },
      { key: "d", text: "R connects each entity in B to at most one entity in A" }
    ],
    answer: ["a", "d"],
    solution: `The arrow points into <code>A</code>, meaning $R$ is <strong>one-to-many</strong> from <code>A</code> to <code>B</code> (so each entity in <code>B</code> maps to at most one entity in <code>A</code> &rarr; <strong>(d)</strong> is true).<br>The double line on <code>A</code> means <strong>total participation</strong> of <code>A</code> (each entity in <code>A</code> participates with at least one entity in <code>B</code> &rarr; <strong>(a)</strong> is true).<br>Answer: (a), (d).`
  },
  {
    id: 12382, displayId: "Q2", subject: "DBMS", topic: "Entity-Relationship Model", type: "NAT", marks: 1,
    question: `Consider the ER diagram for entity <code>customer</code> with attributes:<br>&bull; <code>customer-id</code> (primary key)<br>&bull; <code>name</code> (composite: <code>first-name</code>, <code>middle-initial</code>, <code>last-name</code>)<br>&bull; <code>address</code> (composite: <code>street</code> [<code>street-number</code>, <code>street-name</code>, <code>apartment-number</code>], <code>city</code>, <code>state</code>, <code>zip-code</code>)<br>&bull; <code>phone-number</code> (multivalued, double oval)<br>&bull; <code>date-of-birth</code> (simple)<br>&bull; <code>age</code> (derived, dashed oval)<br>What is the number of attributes in the <code>customer</code> relation if the ER diagram is mapped into a relational model that always satisfies 3NF?`,
    answer: "11",
    solution: `Flattening composite attributes, dropping derived attribute <code>age</code>, and moving multivalued attribute <code>phone-number</code> to a separate table leaves <strong>11</strong> attributes in <code>customer</code>:<br>1. <code>customer-id</code> (PK), 2. <code>first-name</code>, 3. <code>middle-initial</code>, 4. <code>last-name</code>, 5. <code>date-of-birth</code>, 6. <code>street-number</code>, 7. <code>street-name</code>, 8. <code>apartment-number</code>, 9. <code>city</code>, 10. <code>state</code>, 11. <code>zip-code</code>.<br>Answer: 11.`
  },
  {
    id: 12383, displayId: "Q3", subject: "DBMS", topic: "Entity-Relationship Model", type: "MCQ", marks: 1,
    question: `Consider the ER diagram:<br>&bull; Entity <code>employee</code> with attributes <code><u>employee-id</u></code>, <code>employee-name</code>, <code>telephone-number</code>.<br>&bull; Recursive relationship <code>works-for</code> connecting <code>employee</code> (role <code>manager</code>) and <code>employee</code> (role <code>worker</code>) with plain undirected lines (<strong>many-to-many</strong>).<br>Which of the following relations will hold when mapped to a 3NF relational model?<br>1. <code>employee(<u>employee-id</u>, employee-name, telephone-number, manager-id)</code><br>2. <code>employee(<u>employee-id</u>, employee-name, telephone-number)</code><br>3. <code>works-for(<u>employee-id, manager-id</u>)</code>`,
    options: [
      { key: "a", text: "1 only" },
      { key: "b", text: "2 only" },
      { key: "c", text: "2 and 3 only" },
      { key: "d", text: "Either a or c" }
    ],
    answer: "c",
    solution: `Because <code>works-for</code> is <strong>many-to-many</strong>, a separate relationship table is required: <code>employee(<u>employee-id</u>, employee-name, telephone-number)</code> and <code>works-for(<u>employee-id, manager-id</u>)</code>.<br>Answer: (c).`
  },
  {
    id: 12384, displayId: "Q4", subject: "DBMS", topic: "Entity-Relationship Model", type: "MCQ", marks: 1,
    question: `Consider the same recursive <code>employee</code> / <code>works-for</code> ER diagram as Q3, except the <code>manager</code> side has a directed arrow into <code>employee</code> (<strong>one-to-many</strong>: each worker has at most one manager).<br>Which of the following relations will hold when mapped to a 3NF relational model?<br>1. <code>employee(<u>employee-id</u>, employee-name, telephone-number, manager-id)</code><br>2. <code>employee(<u>employee-id</u>, employee-name, telephone-number)</code><br>3. <code>works-for(<u>employee-id, manager-id</u>)</code>`,
    options: [
      { key: "a", text: "1 only" },
      { key: "b", text: "2 only" },
      { key: "c", text: "2 and 3 only" },
      { key: "d", text: "Either a or c" }
    ],
    answer: "a",
    solution: `Since the relationship is <strong>one-to-many</strong> (each worker has at most one manager), no separate relationship table is needed; <code>manager-id</code> is merged into <code>employee</code>.<br>Answer: (a).`
  },
  {
    id: 12385, displayId: "Q5", subject: "DBMS", topic: "Entity-Relationship Model", type: "MCQ", marks: 1,
    question: `Consider the ER diagram:<pre class="code-block">[customer] &lt;--- &lt;borrower&gt; --- [loan]
customer(<u>customer-id</u>, customer-name, customer-street, customer-city)
loan(<u>loan-number</u>, amount)
(one-to-many from customer to loan; partial participation)</pre>Which of the following relations will hold when mapped to 3NF?<br>1. <code>customer(<u>customer-id</u>, customer-name, customer-street, customer-city)</code><br>2. <code>loan(<u>loan-number</u>, customer-id, amount)</code><br>3. <code>customer(<u>customer-id, loan-number</u>, customer-name, customer-street, customer-city)</code><br>4. <code>loan(<u>loan-number</u>, amount)</code><br>5. <code>borrower(<u>customer-id, loan-number</u>)</code>`,
    options: [
      { key: "a", text: "1 and 2 only" },
      { key: "b", text: "1 and 4 only" },
      { key: "c", text: "1, 4 and 5 only" },
      { key: "d", text: "3 and 4 only" }
    ],
    answer: "a",
    solution: `In a <strong>1:N</strong> relationship from <code>customer</code> to <code>loan</code>, no separate relationship table is needed; the primary key of the "one" side (<code>customer-id</code>) is added as a foreign key to the "many" side (<code>loan</code>).<br>Answer: (a).`
  },
  {
    id: 12386, displayId: "Q6", subject: "DBMS", topic: "Entity-Relationship Model", type: "MCQ", marks: 1,
    question: `Consider the same <code>customer</code> and <code>loan</code> entities as Q5, with cardinality:<pre class="code-block">[customer] --- &lt;borrower&gt; ---&gt; [loan]
(many-to-one from customer to loan; partial participation)</pre>Which relations hold when mapped to 3NF?<br>1. <code>customer(<u>customer-id</u>, customer-name, customer-street, customer-city)</code><br>2. <code>loan(<u>loan-number</u>, customer-id, amount)</code><br>3. <code>customer(<u>customer-id, loan-number</u>, customer-name, customer-street, customer-city)</code><br>4. <code>loan(<u>loan-number</u>, amount)</code><br>5. <code>borrower(<u>customer-id, loan-number</u>)</code>`,
    options: [
      { key: "a", text: "1 and 2 only" },
      { key: "b", text: "3 and 4 only" },
      { key: "c", text: "1, 4 and 5 only" },
      { key: "d", text: "1 and 4 only" }
    ],
    answer: "b",
    solution: `Since the relationship is <strong>M:1</strong> (many customers to one loan), the primary key of <code>loan</code> (<code>loan-number</code>) shifts into the "many" side <code>customer</code>.<br>Answer: (b).`
  },
  {
    id: 12387, displayId: "Q7", subject: "DBMS", topic: "Entity-Relationship Model", type: "MCQ", marks: 1,
    question: `Consider the same <code>customer</code> and <code>loan</code> entities with:<pre class="code-block">[customer] &lt;--- &lt;borrower&gt; === [loan]
(one-to-many from customer to loan; total participation of loan)</pre>Which relations hold when mapped to 3NF?<br>1. <code>customer(<u>customer-id</u>, customer-name, customer-street, customer-city)</code><br>2. <code>loan(customer-id, <u>loan-number</u>, amount)</code><br>3. <code>customer(<u>customer-id, loan-number</u>, customer-name, customer-street, customer-city)</code><br>4. <code>loan(<u>loan-number</u>, amount)</code><br>5. <code>borrower(<u>customer-id, loan-number</u>)</code>`,
    options: [
      { key: "a", text: "1 and 2 only" },
      { key: "b", text: "3 and 4 only" },
      { key: "c", text: "1, 4 and 5 only" },
      { key: "d", text: "either a or b" }
    ],
    answer: "a",
    solution: `One-to-many with total participation on the "many" side (<code>loan</code>) merges <code>customer-id</code> into <code>loan</code> (no nulls, no separate relationship table).<br>Answer: (a).`
  },
  {
    id: 12388, displayId: "Q8", subject: "DBMS", topic: "Entity-Relationship Model", type: "MCQ", marks: 1,
    question: `Consider the same <code>customer</code> and <code>loan</code> entities with:<pre class="code-block">[customer] &lt;--- &lt;borrower&gt; ---&gt; [loan]
(one-to-one; partial participation of both entities)</pre>Which relations hold when mapped to 3NF?<br>1. <code>customer(<u>customer-id</u>, customer-name, customer-street, customer-city)</code><br>2. <code>loan(<u>loan-number</u>, customer-id, amount)</code><br>3. <code>customer(<u>customer-id, loan-number</u>, customer-name, customer-street, customer-city)</code><br>4. <code>loan(<u>loan-number</u>, amount)</code><br>5. <code>customer-loan(<u>customer-id</u>, customer-name, customer-street, customer-city, loan-number, amount)</code>`,
    options: [
      { key: "a", text: "1 and 2 only" },
      { key: "b", text: "3 and 4 only" },
      { key: "c", text: "5 only" },
      { key: "d", text: "either a or b" }
    ],
    answer: "d",
    solution: `In a <strong>1:1</strong> relationship with partial participation on both sides, we can place the foreign key on either <code>loan</code> (giving 1 &amp; 2) or <code>customer</code> (giving 3 &amp; 4).<br>Answer: (d).`
  },
  {
    id: 12389, displayId: "Q9", subject: "DBMS", topic: "Entity-Relationship Model", type: "MCQ", marks: 1,
    question: `Consider the same <code>customer</code> and <code>loan</code> entities with:<pre class="code-block">[customer] &lt;--- &lt;borrower&gt; ==&gt; [loan]
(one-to-one; total participation of loan only)</pre>Which relations hold when mapped to 3NF?<br>1. <code>customer(<u>customer-id</u>, customer-name, customer-street, customer-city)</code><br>2. <code>loan(<u>loan-number</u>, customer-id, amount)</code><br>3. <code>customer(<u>customer-id, loan-number</u>, customer-name, customer-street, customer-city)</code><br>4. <code>loan(<u>loan-number</u>, amount)</code><br>5. <code>customer-loan(<u>customer-id</u>, customer-name, customer-street, customer-city, loan-number, amount)</code>`,
    options: [
      { key: "a", text: "1 and 2 only" },
      { key: "b", text: "3 and 4 only" },
      { key: "c", text: "5 only" },
      { key: "d", text: "either a or b" }
    ],
    answer: "a",
    solution: `In a <strong>1:1</strong> relationship with total participation on only one side (<code>loan</code>), add the foreign key (<code>customer-id</code>) to the totally participating side (<code>loan</code>) to avoid NULLs.<br>Answer: (a).`
  },
  {
    id: 12390, displayId: "Q10", subject: "DBMS", topic: "Entity-Relationship Model", type: "MCQ", marks: 1,
    question: `Consider the same <code>customer</code> and <code>loan</code> entities with:<pre class="code-block">[customer] &lt;== &lt;borrower&gt; ==&gt; [loan]
(one-to-one; total participation of both entities)</pre>Which relations hold when mapped to 3NF?<br>1. <code>customer(<u>customer-id</u>, customer-name, customer-street, customer-city)</code><br>2. <code>loan(<u>loan-number</u>, customer-id, amount)</code><br>3. <code>customer(<u>customer-id, loan-number</u>, customer-name, customer-street, customer-city)</code><br>4. <code>loan(<u>loan-number</u>, amount)</code><br>5. <code>customer-loan(<u>customer-id</u>, customer-name, customer-street, customer-city, loan-number, amount)</code>`,
    options: [
      { key: "a", text: "1 and 2 only" },
      { key: "b", text: "3 and 4 only" },
      { key: "c", text: "5 only" },
      { key: "d", text: "either a or b" }
    ],
    answer: "c",
    solution: `When a <strong>1:1</strong> relationship has total participation on <strong>both</strong> sides, both entities are merged into a single combined relation <code>customer-loan</code>.<br>Answer: (c).`
  },
  {
    id: 12391, displayId: "Q11", subject: "DBMS", topic: "Entity-Relationship Model", type: "MCQ", marks: 1,
    question: `Consider the ER diagram:<pre class="code-block">[customer] --- &lt;depositor&gt; --- [account]
customer(<u>customer-id</u>, customer-name, customer-street, customer-city)
account(<u>account-number</u>, balance)
depositor has descriptive attribute: access-date
(many-to-many relationship)</pre>Which relations hold when mapped to 3NF?<br>1. <code>customer(<u>customer-id</u>, customer-name, customer-street, customer-city)</code><br>2. <code>account(<u>account-number</u>, customer-id, balance)</code><br>3. <code>customer(<u>customer-id, account-number</u>, customer-name, customer-street, customer-city)</code><br>4. <code>account(<u>account-number</u>, balance)</code><br>5. <code>depositor(<u>customer-id, account-number</u>, access-date)</code>`,
    options: [
      { key: "a", text: "1 and 2 only" },
      { key: "b", text: "3 and 4 only" },
      { key: "c", text: "1, 4 and 5 only" },
      { key: "d", text: "either a or b" }
    ],
    answer: "c",
    solution: `A <strong>many-to-many</strong> relationship always requires its own relation containing the primary keys of both entities plus any descriptive attributes (<code>access-date</code>).<br>Answer: (c).`
  },
  {
    id: 12392, displayId: "Q12", subject: "DBMS", topic: "Entity-Relationship Model", type: "MCQ", marks: 1,
    question: `Consider the ER diagram:<pre class="code-block">[loan] &lt;-- &lt;&lt;loan-payment&gt;&gt; === [[payment]]
loan(<u>loan-number</u>, amount)
payment (weak entity): discriminator payment-number (dashed underline), payment-date, payment-amount</pre>Which relations hold when mapped to 3NF?<br>1. <code>loan(<u>loan-number</u>, amount)</code><br>2. <code>payment(<u>loan-number, payment-number</u>, payment-date, payment-amount)</code><br>3. <code>loan(<u>loan-number, payment-number</u>, amount)</code><br>4. <code>payment(<u>payment-number</u>, payment-date, payment-amount)</code><br>5. <code>loan-payment(<u>loan-number, payment-number</u>)</code>`,
    options: [
      { key: "a", text: "1 and 2 only" },
      { key: "b", text: "3 and 4 only" },
      { key: "c", text: "1, 4 and 5 only" },
      { key: "d", text: "either a or b" }
    ],
    answer: "a",
    solution: `A weak entity (<code>payment</code>) does not need a separate identifying relationship table; its table includes the owner's primary key (<code>loan-number</code>) plus its discriminator (<code>payment-number</code>) as a composite primary key.<br>Answer: (a).`
  },
  {
    id: 12393, displayId: "Q13", subject: "DBMS", topic: "Entity-Relationship Model", type: "MCQ", marks: 1,
    question: `Consider the ER diagram (for Q13–Q15):<pre class="code-block">[customer] --(0..*)-- &lt;borrower&gt; --(1..1)-- [loan]
customer(<u>customer-id</u>, customer-name, customer-street, customer-city)
loan(<u>loan-number</u>, amount)</pre>Which entity set in the relationship set represents <strong>total participation</strong>?`,
    options: [
      { key: "a", text: "customer" },
      { key: "b", text: "borrower" },
      { key: "c", text: "loan" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: `The cardinality constraint <code>1..1</code> on <code>loan</code> has a minimum participation of 1, meaning every loan must participate in <code>borrower</code> (total participation).<br>Answer: (c).`
  },
  {
    id: 12394, displayId: "Q14", subject: "DBMS", topic: "Entity-Relationship Model", type: "MCQ", marks: 1,
    question: `For the same ER diagram as Q13 (<code>[customer] --(0..*)-- &lt;borrower&gt; --(1..1)-- [loan]</code>), which type of mapping exists between customer and loan?`,
    options: [
      { key: "a", text: "one-to-many" },
      { key: "b", text: "many-to-one" },
      { key: "c", text: "many-to-many" },
      { key: "d", text: "one-to-one" }
    ],
    answer: "a",
    solution: `One customer can have 0 or more (<code>*</code>) loans, while each loan belongs to exactly 1 (<code>1..1</code>) customer &rArr; <strong>one-to-many</strong> from customer to loan.<br>Answer: (a).`
  },
  {
    id: 12395, displayId: "Q15", subject: "DBMS", topic: "Entity-Relationship Model", type: "MSQ", marks: 1,
    question: `For the same ER diagram as Q13 (<code>[customer] --(0..*)-- &lt;borrower&gt; --(1..1)-- [loan]</code>), which of the following statements is/are TRUE?`,
    options: [
      { key: "a", text: "1. Each customer can take more than one loan." },
      { key: "b", text: "2. Each loan can have more than one customer." },
      { key: "c", text: "3. Each customer can take only one loan." },
      { key: "d", text: "4. Each loan must have exactly one customer." },
      { key: "e", text: "5. Each customer must have at least one loan." }
    ],
    answer: ["a", "d"],
    solution: `From <code>0..*</code> on customer and <code>1..1</code> on loan: each customer can take multiple (or zero) loans <strong>(1)</strong>, and each loan must belong to exactly one customer <strong>(4)</strong>.<br>Answer: (1) &amp; (4).`
  },
  {
    id: 12396, displayId: "Q16", subject: "DBMS", topic: "Entity-Relationship Model", type: "MCQ", marks: 1,
    question: `A relationship $R$ has mapping cardinality <strong>many-to-many</strong> between entities $E_1$ (2 entities) and $E_2$ (3 entities). Both $E_1$ and $E_2$ have <strong>partial</strong> participation. What are the minimum and maximum number of instances of $R$?`,
    options: [
      { key: "a", text: "A min of 2 and a max of 3" },
      { key: "b", text: "A min of 0 and a max of 6" },
      { key: "c", text: "A min of 0 and a max of 3" },
      { key: "d", text: "A min of 2 and a max of 6" }
    ],
    answer: "b",
    solution: `Partial participation on both sides &rArr; $\\min = 0$.<br>Many-to-many allows all pairs &rArr; $\\max = 2 \\times 3 = 6$.<br>Answer: (b).`
  },
  {
    id: 12397, displayId: "Q17", subject: "DBMS", topic: "Entity-Relationship Model", type: "MCQ", marks: 1,
    question: `A relationship $R$ has mapping cardinality <strong>many-to-many</strong> between entities $E_1$ (2 entities) and $E_2$ (3 entities). $E_1$ has <strong>total</strong> participation and $E_2$ has <strong>partial</strong> participation. What are the minimum and maximum number of instances of $R$?`,
    options: [
      { key: "a", text: "A min of 2 and a max of 3" },
      { key: "b", text: "A min of 0 and a max of 6" },
      { key: "c", text: "A min of 0 and a max of 3" },
      { key: "d", text: "A min of 2 and a max of 6" }
    ],
    answer: "d",
    solution: `Total participation on $E_1$ requires each of its 2 entities to participate at least once &rArr; $\\min = 2$.<br>Many-to-many &rArr; $\\max = 2 \\times 3 = 6$.<br>Answer: (d).`
  },
  {
    id: 12398, displayId: "Q18", subject: "DBMS", topic: "Entity-Relationship Model", type: "MCQ", marks: 1,
    question: `A relationship $R$ has mapping cardinality <strong>one-to-many</strong> (from $E_1$ to $E_2$) between entities $E_1$ (2 entities) and $E_2$ (3 entities). Both $E_1$ and $E_2$ have <strong>partial</strong> participation. What are the minimum and maximum number of instances of $R$?`,
    options: [
      { key: "a", text: "A min of 2 and a max of 3" },
      { key: "b", text: "A min of 0 and a max of 6" },
      { key: "c", text: "A min of 0 and a max of 3" },
      { key: "d", text: "A min of 2 and a max of 6" }
    ],
    answer: "c",
    solution: `Partial participation on both sides &rArr; $\\min = 0$.<br>One-to-many ($E_1 \\to E_2$) means each entity in $E_2$ links to at most one entity in $E_1$ &rArr; $\\max = |E_2| = 3$.<br>Answer: (c).`
  },
  {
    id: 12399, displayId: "Q19", subject: "DBMS", topic: "Entity-Relationship Model", type: "MCQ", marks: 1,
    question: `A relationship $R$ has mapping cardinality <strong>one-to-many</strong> (from $E_1$ to $E_2$) between entities $E_1$ (2 entities) and $E_2$ (3 entities). $E_1$ has <strong>total</strong> participation and $E_2$ has <strong>partial</strong> participation. What are the minimum and maximum number of instances of $R$?`,
    options: [
      { key: "a", text: "A min of 2 and a max of 3" },
      { key: "b", text: "A min of 0 and a max of 6" },
      { key: "c", text: "A min of 0 and a max of 3" },
      { key: "d", text: "A min of 2 and a max of 6" }
    ],
    answer: "a",
    solution: `Total participation on $E_1$ requires at least $|E_1| = 2$ instances &rArr; $\\min = 2$.<br>One-to-many ($E_1 \\to E_2$) limits instances to $|E_2| = 3$ &rArr; $\\max = 3$.<br>Answer: (a).`
  },
  {
    id: 12400, displayId: "Q20", subject: "DBMS", topic: "Entity-Relationship Model", type: "NAT", marks: 2,
    question: `Consider the standard Company ER model:<br>&bull; Strong entities: <code>EMPLOYEE</code> (<code><u>Ssn</u></code>, <code>Name</code>[Fname, Minit, Lname], <code>Bdate</code>, <code>Address</code>, <code>Salary</code>, <code>Sex</code>), <code>DEPARTMENT</code> (<code><u>Name</u></code>, <code><u>Number</u></code>, multivalued <code>Locations</code>, derived <code>Number_of_employees</code>), <code>PROJECT</code> (<code><u>Name</u></code>, <code><u>Number</u></code>, <code>Location</code>).<br>&bull; Weak entity: <code>DEPENDENT</code> (partial key <code><u>Name</u></code>, <code>Sex</code>, <code>Birth_date</code>, <code>Relationship</code>) identified by <code>DEPENDENTS_OF</code> (1:N from <code>EMPLOYEE</code>).<br>&bull; Relationships: <code>WORKS_FOR</code> (N:1 EMPLOYEE–DEPARTMENT), <code>MANAGES</code> (1:1 EMPLOYEE–DEPARTMENT with <code>Start_date</code>, total on DEPARTMENT), <code>CONTROLS</code> (1:N DEPARTMENT–PROJECT), <code>WORKS_ON</code> (M:N EMPLOYEE–PROJECT with <code>Hours</code>), <code>SUPERVISION</code> (1:N recursive on EMPLOYEE).<br>The minimum number of relations generated if all relations are in 3NF is ____.`,
    answer: "6",
    solution: `The 6 relations are:<br>1. <code>Employee</code> (absorbs <code>WORKS_FOR</code> and <code>SUPERVISION</code> FKs)<br>2. <code>Department</code> (absorbs <code>MANAGES</code> FK and <code>Start_date</code>)<br>3. <code>Project</code> (absorbs <code>CONTROLS</code> FK)<br>4. <code>Works_On</code> (M:N relationship table)<br>5. <code>Dependent</code> (weak entity absorbs <code>DEPENDENTS_OF</code>)<br>6. <code>Dept_Locations</code> (for multivalued attribute <code>Locations</code>)<br>Total = <strong>6</strong>.<br>Answer: 6.`
  },
  {
    id: 12401, displayId: "Q21", subject: "DBMS", topic: "Entity-Relationship Model", type: "MCQ", marks: 1,
    question: `Consider the ER diagram:<pre class="code-block">[Customer] --M-- &lt;Orders&gt; --N-- [Book]
Customer(<u>CID</u>, Name)   Book(<u>ISBN</u>, Title)</pre>Assume an instance of the "Orders" relationship is called an Order. Which statement is <strong>NOT</strong> consistent with the ER diagram?`,
    options: [
      { key: "a", text: "A customer may place two orders for different books." },
      { key: "b", text: "There are books that have not been ordered by any customer." },
      { key: "c", text: "A customer may place two orders for the same book." },
      { key: "d", text: "There is a book that has 1000 orders from customers." }
    ],
    answer: "c",
    solution: `A relationship set in the ER model is a mathematical set of entity pairs <code>(CID, ISBN)</code> with no duplicates. Therefore, the same customer cannot have two distinct <code>Orders</code> instances for the same book.<br>Answer: (c).`
  },
  {
    id: 12402, displayId: "Q22", subject: "DBMS", topic: "Entity-Relationship Model", type: "NAT", marks: 2,
    question: `Consider the university ER model:<br>&bull; <code>student</code> (<code><u>sid</u></code>, <code>name</code>, <code>program</code>)<br>&bull; <code>course offerings</code> (<code>year</code>, <code>semester</code>, <code>time</code>, <code>secno</code>, <code>room</code>)<br>&bull; <code>instructor</code> (<code><u>iid</u></code>, <code>name</code>, <code>dept</code>, <code>title</code>)<br>&bull; <code>course</code> (<code><u>courseno</u></code>, <code>title</code>, <code>credits</code>, <code>syllabus</code>)<br>&bull; Relationships: <code>enrols</code> (M:N between <code>student</code> and <code>course offerings</code>, with attribute <code>grade</code>), <code>teaches</code> (M:N between <code>course offerings</code> and <code>instructor</code>), <code>is offered</code> (1:N from <code>course</code> to <code>course offerings</code>), <code>requires</code> (M:N recursive on <code>course</code> with roles <code>maincourse</code>/<code>prerequisite</code>).<br>The minimum number of relations generated if all relations are in 3NF is ____.`,
    answer: "7",
    solution: `The 7 relations are:<br>1. <code>Student</code><br>2. <code>Enrols</code> (M:N)<br>3. <code>Course_Offerings</code> (absorbs <code>is offered</code>)<br>4. <code>Teaches</code> (M:N)<br>5. <code>Instructor</code><br>6. <code>Course</code><br>7. <code>Requires</code> (M:N recursive)<br>Total = <strong>7</strong>.<br>Answer: 7.`
  },
  {
    id: 12403, displayId: "Q23", subject: "DBMS", topic: "Entity-Relationship Model", type: "NAT", marks: 2,
    question: `Consider the ER model:<br>&bull; Entities: <code>STUDENT</code> (<code><u>STUDENT_ID</u></code>, <code>STUDENT_NAME</code>, composite <code>ADDRESS</code>[DOOR#, STREET, CITY, STATE, PIN], derived <code>AGE</code>, multivalued <code>HOBBY</code>, <code>DOB</code>, <code>COURSE_ID</code>), <code>COURSE</code> (<code><u>COURSE_ID</u></code>, <code>COURSE_NAME</code>), <code>LECTURER</code> (<code><u>LECTURER_ID</u></code>, <code>LECTURER_NAME</code>, <code>COURSE_ID</code>), <code>SUBJECTS</code> (<code><u>SUBJECT_ID</u></code>, <code>SUBJECT_NAME</code>, <code>LECTURER_ID</code>).<br>&bull; Relationships: <code>Attends</code> (M:N STUDENT–COURSE), <code>Teaches</code> (1:M STUDENT–LECTURER), <code>Takes</code> (M:N LECTURER–COURSE), <code>Teaches</code> (1:1 LECTURER–SUBJECTS), <code>HAS</code> (1:M COURSE–SUBJECTS).<br>The minimum number of relations generated if all relations are in 3NF is ____.`,
    answer: "7",
    solution: `Following the PDF's solution, the 7 relations are:<br>1. <code>Student</code><br>2. <code>Attends</code> (M:N)<br>3. <code>Course</code><br>4. <code>Takes</code> (M:N)<br>5. <code>Subjects</code><br>6. <code>Lecturer</code><br>7. <code>Hobby</code> (multivalued attribute)<br>Total = <strong>7</strong>.<br>Answer: 7.`
  },
  {
    id: 12404, displayId: "Q24", subject: "DBMS", topic: "Entity-Relationship Model", type: "NAT", marks: 2,
    question: `Consider the Bank ER model:<br>&bull; Strong entities: <code>BANK</code> (<code><u>Code</u></code>, <code>Name</code>, <code>Addr</code>), <code>ACCOUNT</code> (<code><u>AcctNo</u></code>, <code>Balance</code>, <code>Type</code>), <code>LOAN</code> (<code><u>LoanNo</u></code>, <code>Amount</code>, <code>Type</code>), <code>CUSTOMER</code> (<code><u>SSN</u></code>, <code>Name</code>, <code>Phone</code>, <code>Addr</code>).<br>&bull; Weak entity: <code>BANK-BRANCH</code> (partial key <code>BranchNo</code>, <code>Addr</code>) via identifying relationship <code>BRANCHES</code> (1:N from <code>BANK</code>).<br>&bull; Relationships: <code>ACCTS</code> (1:N BANK-BRANCH–ACCOUNT), <code>LOANS</code> (1:N BANK-BRANCH–LOAN), <code>A-C</code> (M:N ACCOUNT–CUSTOMER), <code>L-C</code> (M:N LOAN–CUSTOMER).<br>The minimum number of relations generated if all relations are in 3NF is ____.`,
    answer: "7",
    solution: `The 7 relations are:<br>1. <code>Bank</code><br>2. <code>Bank-Branch</code> (weak entity absorbs <code>BRANCHES</code>)<br>3. <code>Loan</code> (absorbs <code>LOANS</code>)<br>4. <code>L-C</code> (M:N)<br>5. <code>Account</code> (absorbs <code>ACCTS</code>)<br>6. <code>A-C</code> (M:N)<br>7. <code>Customer</code><br>Total = <strong>7</strong>.<br>Answer: 7.`
  }
];
