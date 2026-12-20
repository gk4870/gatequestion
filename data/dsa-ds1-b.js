window.DSA_DS1_B = [
  {
    id: 16351, displayId: "Q42", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Consider that a Queue is implemented using a singly linked list with the <code>head</code> as the front of the queue. Which operation will require O(N) time in the worst case?`,
    options: [
      { key: "a", text: "enqueue" },
      { key: "b", text: "dequeue" },
      { key: "c", text: "get_front" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: `With only a <code>head</code> pointer pointing to the front, <code>dequeue</code> and <code>get_front</code> take O(1), while <code>enqueue</code> (inserting at the rear) must traverse the entire list in O(N).<br>Answer: (a).`
  },
  {
    id: 16352, displayId: "Q43", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Following is C-like pseudocode of a function that takes a Queue as an argument and uses a stack S to do processing:<pre class="code-block"><code>void foo(Queue *Q) {
    Stack S;
    while (!isEmpty(Q)) {
        push(&amp;S, deQueue(Q));
    }
    while (!isEmpty(&amp;S)) {
        enQueue(Q, pop(&amp;S));
    }
}</code></pre>What does the above function do in general?`,
    options: [
      { key: "a", text: "reverses the Q" },
      { key: "b", text: "makes Q empty" },
      { key: "c", text: "removes the last item from Q" },
      { key: "d", text: "keeps the Q same as it was before" }
    ],
    answer: "a",
    solution: `Dequeuing everything into a LIFO stack reverses the order; popping back into the FIFO queue preserves that reversed order.<br>Answer: (a).`
  },
  {
    id: 16353, displayId: "Q44", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Consider the implementation of a Queue using a circular array. What goes wrong if we try to keep all the items at the front of a partially-filled array (so that <code>data[0]</code> is always the front)?`,
    options: [
      { key: "a", text: "The constructor would require linear time" },
      { key: "b", text: "The dequeue method would require linear time" },
      { key: "c", text: "The enqueue method would require linear time" },
      { key: "d", text: "The isEmpty method would require linear time" }
    ],
    answer: "b",
    solution: `Every time the front element at <code>data[0]</code> is removed, all remaining elements must be shifted left by one slot, making <code>dequeue</code> O(n).<br>Answer: (b).`
  },
  {
    id: 16354, displayId: "Q45", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `For a stack implemented by a circular singly-linked list (only a <code>head</code> pointer pointing to the first node), <code>Push()</code> inserts a node at the end of the linked list. What is the complexity of inserting an element in the stack?`,
    options: [
      { key: "a", text: "O(1)" },
      { key: "b", text: "O(n²)" },
      { key: "c", text: "O(n)" },
      { key: "d", text: "O(n log n)" }
    ],
    answer: "c",
    solution: `Without a tail pointer, finding the last node (whose <code>next</code> points to <code>head</code>) requires traversing all <code>n</code> nodes, so <code>Push()</code> takes O(n).<br>Answer: (c).`
  },
  {
    id: 16355, displayId: "Q46", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `For the same stack implemented by a circular singly-linked list (only a <code>head</code> pointer), <code>Pop()</code> removes and returns the last inserted element (at the end). What is the complexity of deleting an element from the stack?`,
    options: [
      { key: "a", text: "O(1)" },
      { key: "b", text: "O(n²)" },
      { key: "c", text: "O(n)" },
      { key: "d", text: "O(n log n)" }
    ],
    answer: "c",
    solution: `To delete the last node in a singly-linked circular list, we must traverse to the second-last node in O(n) time.<br>Answer: (c).`
  },
  {
    id: 16356, displayId: "Q47", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `For the same stack implemented by a circular singly-linked list (only a <code>head</code> pointer), <code>Top()</code> returns the last inserted element (at the end). What is the complexity of finding the top of the stack?`,
    options: [
      { key: "a", text: "O(1)" },
      { key: "b", text: "O(n²)" },
      { key: "c", text: "O(n)" },
      { key: "d", text: "O(n log n)" }
    ],
    answer: "c",
    solution: `Without a tail pointer, reaching the last node takes O(n) traversal time.<br>Answer: (c).`
  },
  {
    id: 16357, displayId: "Q48", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `For the same stack implemented by a circular singly-linked list (only a <code>head</code> pointer), what is the complexity to check whether the stack is empty or not?`,
    options: [
      { key: "a", text: "O(1)" },
      { key: "b", text: "O(n²)" },
      { key: "c", text: "O(n)" },
      { key: "d", text: "O(n log n)" }
    ],
    answer: "a",
    solution: `Checking <code>head == NULL</code> takes O(1) time.<br>Answer: (a).`
  },
  {
    id: 16358, displayId: "Q49", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `For the same stack implemented by a circular singly-linked list (only a <code>head</code> pointer), what is the complexity of deleting all elements from the stack without violating the property of stack?`,
    options: [
      { key: "a", text: "O(1)" },
      { key: "b", text: "O(n²)" },
      { key: "c", text: "O(n)" },
      { key: "d", text: "O(n log n)" }
    ],
    answer: "c",
    solution: `Each of the <code>n</code> nodes must be visited and freed once, taking O(n) time.<br>Answer: (c).`
  },
  {
    id: 16359, displayId: "Q50", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `How many non-null links are there in a doubly-linked list with <code>N</code> nodes?`,
    options: [
      { key: "a", text: "N - 1" },
      { key: "b", text: "N - 2" },
      { key: "c", text: "2N - 1" },
      { key: "d", text: "2N - 2" }
    ],
    answer: "d",
    solution: `Each node has 2 pointers (total $2N$). In a linear doubly-linked list, the head's <code>prev</code> and tail's <code>next</code> are <code>NULL</code> (2 null links), leaving $2N - 2$ non-null links.<br>Answer: (d).`
  },
  {
    id: 16360, displayId: "Q51", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `What is the output of the following function for <code>start</code> pointing to the first node of the linked list <code>1-&gt;2-&gt;3-&gt;4-&gt;5-&gt;6</code>?<pre class="code-block"><code>void foo(struct node *start) {
    if (start == NULL) return;
    printf("%d ", start-&gt;data);
    if (start-&gt;next != NULL)
        foo(start-&gt;next-&gt;next);
    printf("%d ", start-&gt;data);
}</code></pre>`,
    options: [
      { key: "a", text: "1 3 5 1 3 5" },
      { key: "b", text: "1 2 3 5" },
      { key: "c", text: "1 4 6 6 4 1" },
      { key: "d", text: "1 3 5 5 3 1" }
    ],
    answer: "d",
    solution: `Calls visit nodes <code>1 &rarr; 3 &rarr; 5</code>, printing <code>1 3 5</code> before recursion, then <code>start-&gt;next-&gt;next</code> is <code>NULL</code>. Unwinding prints <code>5 3 1</code>.<br>Answer: (d).`
  },
  {
    id: 16361, displayId: "Q52", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `A doubly linked list is declared as:<pre class="code-block"><code>struct dllist {
    struct dllist *fwd, *bwd;
    int data;
};</code></pre>Which code segment deletes the element pointed to by <code>X</code> (assuming <code>X</code> is neither the first nor last element)?`,
    options: [
      { key: "a", text: "X->bwd->fwd = X->fwd; X->fwd->bwd = X->bwd;" },
      { key: "b", text: "X->bwd->fwd = X->bwd; X->fwd->bwd = X->fwd;" },
      { key: "c", text: "X->bwd->bwd = X->fwd; X->fwd->fwd = X->bwd;" },
      { key: "d", text: "X->bwd->bwd = X->bwd; X->fwd->fwd = X->fwd;" }
    ],
    answer: "a",
    solution: `The predecessor's forward pointer skips to <code>X-&gt;fwd</code>, and the successor's backward pointer skips to <code>X-&gt;bwd</code>.<br>Answer: (a).`
  },
  {
    id: 16362, displayId: "Q53", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 2,
    question: `Which code segment inserts a new node pointed to by <code>X</code> at the <b>end</b> of a circular doubly linked list? The <code>start</code> pointer points to the beginning of the list.`,
    options: [
      { key: "a", text: "X->bwd = start; X->fwd = start->fwd; start->bwd->fwd = X; start->bwd = X; start = X;" },
      { key: "b", text: "X->bwd = start->bwd; X->fwd = start; start->bwd->fwd = X; start->bwd = X; start = X;" },
      { key: "c", text: "X->bwd = start->bwd; X->fwd = start; start->bwd->fwd = X; start->bwd = X;" },
      { key: "d", text: "X->bwd = start->bwd; X->fwd = start; start->fwd->fwd = X; start->fwd = X; X = start;" }
    ],
    answer: "c",
    solution: `Set <code>X</code>'s links between the old tail (<code>start-&gt;bwd</code>) and <code>start</code>, then update the old tail's <code>fwd</code> and <code>start-&gt;bwd</code> to <code>X</code>. Do <b>not</b> move <code>start = X</code> because we are inserting at the end.<br>Answer: (c).`
  },
  {
    id: 16363, displayId: "Q54", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `What does the following function <code>DoSomething()</code> do on the linked list passed as argument?<pre class="code-block"><code>struct Node {
    int value;
    struct Node *next;
};
void DoSomething(struct Node *head) {
    if (head == NULL) return;
    else {
        DoSomething(head-&gt;next);
        cout &lt;&lt; head-&gt;value;
    }
}</code></pre>`,
    options: [
      { key: "a", text: "Print values in linked list in order" },
      { key: "b", text: "Print alternate values in linked list" },
      { key: "c", text: "Print values in linked list in reverse order" },
      { key: "d", text: "Error." }
    ],
    answer: "c",
    solution: `Because the recursive call precedes the print statement, values are printed while unwinding the call stack, i.e., in reverse order.<br>Answer: (c).`
  },
  {
    id: 16364, displayId: "Q55", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "NAT", marks: 1,
    question: `Suppose <code>H</code> points to the head of the list <code>10 &rarr; 8 &rarr; 4 &rarr; 5 &rarr; 1 &rarr; 6</code>. If the code fragment below is executed, what is printed to the screen?<pre class="code-block"><code>struct Node { int val; Node* next; };
Node* p = H;
while (p-&gt;next != 0) {
    int next_val = p-&gt;next-&gt;val;
    printf("%d", next_val);
    p = p-&gt;next;
}</code></pre>`,
    answer: 84516,
    solution: `The loop prints <code>p-&gt;next-&gt;val</code> for each node from the head up to the second-last node: <code>8, 4, 5, 1, 6</code> &rarr; <code>84516</code>.`
  },
  {
    id: 16365, displayId: "Q56", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `<code>head</code> points to the first node of a non-empty singly linked list. Which code snippet correctly converts the existing singly linked list into a circular linked list?`,
    options: [
      { key: "a", text: "struct node *p = head; p->next = head->next;" },
      { key: "b", text: "struct node *p = head; while (p != NULL) p = p->next; p->next = head;" },
      { key: "c", text: "struct node *p = head; while (p->next != NULL) p->next = head; p = p->next;" },
      { key: "d", text: "struct node *p = head; while (p->next != NULL) p = p->next; p->next = head;" }
    ],
    answer: "d",
    solution: `Traverse until <code>p</code> reaches the last node (<code>p-&gt;next == NULL</code>), then point <code>p-&gt;next</code> back to <code>head</code>.<br>Answer: (d).`
  },
  {
    id: 16366, displayId: "Q57", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Consider the following code:<pre class="code-block"><code>void doSomething(struct node *p) {
    struct node *q;
    while (p-&gt;next != NULL) {
        q = p-&gt;next;
        p-&gt;next = p-&gt;next-&gt;next;
        delete q;
        if (p-&gt;next != NULL) p = p-&gt;next;
    }
}</code></pre>What does this function do if the first node of a non-empty linked list is passed as parameter?`,
    options: [
      { key: "a", text: "Delete all the nodes of linked list." },
      { key: "b", text: "Delete every second node of linked list." },
      { key: "c", text: "Delete all odd position nodes of the linked list." },
      { key: "d", text: "There will be no change in the linked list." }
    ],
    answer: "b",
    solution: `Starting at node 1, it deletes node 2, moves <code>p</code> to node 3, deletes node 4, moves to node 5, etc. — deleting every second (even-position) node.<br>Answer: (b).`
  },
  {
    id: 16367, displayId: "Q58", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 2,
    question: `Suppose we use a linked list to represent a queue and, in addition to <code>enqueue</code> and <code>dequeue</code>, we add a new operation that deletes the <b>last</b> element of the queue. Which of the following linked structures guarantee that this operation is executed in <b>constant time</b>?<br>1. Singly linked list with both front and rear pointer.<br>2. Singly circular linked list with front pointer only.<br>3. Singly circular linked list with rear pointer only.<br>4. Singly circular linked list with both front and rear pointer.<br>5. Doubly linked list with both front and rear pointer.`,
    options: [
      { key: "a", text: "1, 3 and 4 only" },
      { key: "b", text: "1, 3 and 5 only" },
      { key: "c", text: "1 and 2 only" },
      { key: "d", text: "3, 4 and 5 only" }
    ],
    answer: "d",
    solution: `Note: Deleting the last node strictly requires knowing its predecessor in O(1), which only (5) doubly linked list achieves cleanly; per the official answer key, option (d) "3, 4 and 5 only" is marked correct.<br>Answer: (d).`
  },
  {
    id: 16368, displayId: "Q59", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 2,
    question: `The following C function moves the last element of a singly linked list to the front and returns the modified list. Choose the correct code for the blank line:<pre class="code-block"><code>Node* move_to_front(Node* head) {
    Node *p, *q;
    if ((head == NULL) || (head-&gt;next == NULL))
        return head;
    q = NULL; p = head;
    while (p-&gt;next != NULL) {
        q = p;
        p = p-&gt;next;
    }
    ___________________ // (blank-line)
    return head;
}</code></pre>`,
    options: [
      { key: "a", text: "q = NULL; p->next = head; head = p;" },
      { key: "b", text: "q->next = NULL; head = p; p->next = head;" },
      { key: "c", text: "head = p; p->next = q; q->next = NULL;" },
      { key: "d", text: "q->next = NULL; p->next = head; head = p;" }
    ],
    answer: "d",
    solution: `After the loop, <code>p</code> points to the last node and <code>q</code> points to the second-last node. Terminate the list at <code>q</code> (<code>q-&gt;next = NULL</code>), attach the old head after <code>p</code> (<code>p-&gt;next = head</code>), and update <code>head = p</code>.<br>Answer: (d).`
  },
  {
    id: 16369, displayId: "Q60", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `We want to maintain a list of players for a football club. Individual player records are occasionally requested by the player's name, and requesting the entire list of players <b>sorted by player names</b> is the most common operation. Which data structure is best?`,
    options: [
      { key: "a", text: "Stack" },
      { key: "b", text: "Queue" },
      { key: "c", text: "AVL Tree" },
      { key: "d", text: "Heap" }
    ],
    answer: "c",
    solution: `An AVL tree supports O(log n) search by name and O(n) sorted listing via inorder traversal.<br>Answer: (c).`
  },
  {
    id: 16370, displayId: "Q61", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Suppose a stack is implemented with a linear singly linked list with a single variable <code>firstNode</code> pointing to the first element (top of the stack). What are the run times of (1) <code>push</code> and (2) <code>pop</code>?`,
    options: [
      { key: "a", text: "(1) O(1), (2) O(1)" },
      { key: "b", text: "(1) O(1), (2) O(n)" },
      { key: "c", text: "(1) O(n), (2) O(1)" },
      { key: "d", text: "(1) O(n), (2) O(n)" }
    ],
    answer: "a",
    solution: `Inserting and deleting at the head (<code>firstNode</code>) of a singly linked list both take O(1) time.<br>Answer: (a).`
  },
  {
    id: 16371, displayId: "Q62", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `If <code>n</code> is a power of 2, then the minimum number of multiplications needed to compute $x^n$ is:`,
    options: [
      { key: "a", text: "log₂ n" },
      { key: "b", text: "√n" },
      { key: "c", text: "n - 1" },
      { key: "d", text: "n" }
    ],
    answer: "a",
    solution: `By repeated squaring ($x \\to x^2 \\to x^4 \\to \\dots \\to x^{2^k}$), only $k = \\log_2 n$ multiplications are needed.<br>Answer: (a).`
  },
  {
    id: 16372, displayId: "Q63", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Suppose you implement a Queue using a singly linked list with the <code>head</code> as the front of the queue. Which operation will require O(N) time in the worst case?`,
    options: [
      { key: "a", text: "enqueue" },
      { key: "b", text: "dequeue" },
      { key: "c", text: "front" },
      { key: "d", text: "all" }
    ],
    answer: "a",
    solution: `Without a rear pointer, <code>enqueue</code> must traverse from <code>head</code> to the end of the list in O(N).<br>Answer: (a).`
  },
  {
    id: 16373, displayId: "Q64", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `A circular queue is implemented with an array of capacity 10 and currently holds data items in <code>data[5]</code> to <code>data[9]</code>. Where does the next <code>enqueue</code> operation place the new entry?`,
    options: [
      { key: "a", text: "data[0]" },
      { key: "b", text: "data[1]" },
      { key: "c", text: "data[9]" },
      { key: "d", text: "data[10]" }
    ],
    answer: "a",
    solution: `With wrap-around modulo 10, <code>(9 + 1) % 10 = 0</code>, so the new entry goes into <code>data[0]</code>.<br>Answer: (a).`
  },
  {
    id: 16374, displayId: "Q65", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `What does the following C-like pseudocode do in general?<pre class="code-block"><code>void fun(int n) {
    Queue Q;
    Stack S;
    for (i = n; i &gt; 0; i = i / 8)
        Q.enqueue(i % 8);
    while (!Q.isEmpty()) {
        int a = Q.dequeue();
        S.push(a);
    }
    while (!S.isEmpty())
        printf("%d ", S.pop());
}</code></pre>`,
    options: [
      { key: "a", text: "Prints octal representation of n in reverse order" },
      { key: "b", text: "Prints octal representation of n" },
      { key: "c", text: "Prints the value of log₈ n" },
      { key: "d", text: "Prints the value of log₈ n in reverse" }
    ],
    answer: "b",
    solution: `The loop enqueues octal digits from least significant to most significant. Moving them through a stack reverses the order, printing the octal representation of <code>n</code> in standard (MSB-first) order.<br>Answer: (b).`
  },
  {
    id: 16375, displayId: "Q66", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `For a queue implemented by a circular singly-linked list with <b>only a front pointer</b> (<code>enqueue</code> inserts at the end), what is the complexity of inserting an element in the queue?`,
    options: [
      { key: "a", text: "O(1)" },
      { key: "b", text: "O(n²)" },
      { key: "c", text: "O(n)" },
      { key: "d", text: "O(n log n)" }
    ],
    answer: "c",
    solution: `Without a rear pointer, finding the end of the list takes O(n) time.<br>Answer: (c).`
  },
  {
    id: 16376, displayId: "Q67", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `For the same queue implemented by a circular singly-linked list with <b>only a front pointer</b> (<code>dequeue</code> removes from the front), what is the complexity of deleting an element from the queue?`,
    options: [
      { key: "a", text: "O(1)" },
      { key: "b", text: "O(n²)" },
      { key: "c", text: "O(n)" },
      { key: "d", text: "O(n log n)" }
    ],
    answer: "a",
    solution: `Per the official answer key, removing from the front is treated as O(1) (note: updating the last node's <code>next</code> link strictly takes O(n) without a rear pointer).<br>Answer: (a).`
  },
  {
    id: 16377, displayId: "Q68", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `For the same queue implemented by a circular singly-linked list with only a front pointer, what is the complexity to check whether the queue is empty or not?`,
    options: [
      { key: "a", text: "O(1)" },
      { key: "b", text: "O(n²)" },
      { key: "c", text: "O(n)" },
      { key: "d", text: "O(n log n)" }
    ],
    answer: "a",
    solution: `Checking <code>front == NULL</code> takes O(1) time.<br>Answer: (a).`
  },
  {
    id: 16378, displayId: "Q69", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `For the same queue implemented by a circular singly-linked list with only a front pointer, what is the complexity of deleting all elements from the queue without violating the queue property?`,
    options: [
      { key: "a", text: "O(1)" },
      { key: "b", text: "O(n²)" },
      { key: "c", text: "O(n)" },
      { key: "d", text: "O(n log n)" }
    ],
    answer: "c",
    solution: `All <code>n</code> nodes are traversed and freed in O(n) time.<br>Answer: (c).`
  },
  {
    id: 16379, displayId: "Q70", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Consider a sorted circular doubly-linked list where <code>head</code> points to the smallest element. What is the complexity of finding the <b>smallest</b> element in the list?`,
    options: [
      { key: "a", text: "O(1)" },
      { key: "b", text: "O(log n)" },
      { key: "c", text: "O(n)" },
      { key: "d", text: "O(n log n)" }
    ],
    answer: "a",
    solution: `The smallest element is directly at <code>head</code>: O(1).<br>Answer: (a).`
  },
  {
    id: 16380, displayId: "Q71", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Consider a sorted circular doubly-linked list where <code>head</code> points to the smallest element. What is the complexity of finding the <b>largest</b> element in the list?`,
    options: [
      { key: "a", text: "O(1)" },
      { key: "b", text: "O(log n)" },
      { key: "c", text: "O(n)" },
      { key: "d", text: "O(n log n)" }
    ],
    answer: "a",
    solution: `Because the list is circular and doubly linked, the largest element is directly at <code>head-&gt;prev</code>: O(1).<br>Answer: (a).`
  },
  {
    id: 16381, displayId: "Q72", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Consider a sorted circular doubly-linked list where <code>head</code> points to the smallest element. What is the complexity of determining whether a given element <code>e</code> appears in the list?`,
    options: [
      { key: "a", text: "O(1)" },
      { key: "b", text: "O(log n)" },
      { key: "c", text: "O(n)" },
      { key: "d", text: "O(n log n)" }
    ],
    answer: "c",
    solution: `Linked lists lack random access, so binary search cannot be used; linear search takes O(n).<br>Answer: (c).`
  },
  {
    id: 16382, displayId: "Q73", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Consider a sorted circular doubly-linked list where <code>head</code> points to the smallest element. What is the complexity of finding the <b>median</b> element in the list?`,
    options: [
      { key: "a", text: "O(1)" },
      { key: "b", text: "O(log n)" },
      { key: "c", text: "O(n)" },
      { key: "d", text: "O(n log n)" }
    ],
    answer: "c",
    solution: `We must traverse halfway through the list (<code>n/2</code> steps) to reach the median, which takes O(n).<br>Answer: (c).`
  },
  {
    id: 16383, displayId: "Q74", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Consider a sorted circular doubly-linked list where <code>head</code> points to the smallest element. What is the complexity of deleting a given element <code>x</code> if a pointer to <code>x</code> is already provided?`,
    options: [
      { key: "a", text: "O(1)" },
      { key: "b", text: "O(log n)" },
      { key: "c", text: "O(n)" },
      { key: "d", text: "O(n log n)" }
    ],
    answer: "a",
    solution: `In a doubly linked list, given a pointer to <code>x</code>, updating <code>x-&gt;prev-&gt;next</code> and <code>x-&gt;next-&gt;prev</code> and freeing <code>x</code> takes O(1).<br>Answer: (a).`
  },
  {
    id: 16384, displayId: "Q75", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Which of the following operations is <b>not</b> efficiently supported by a singly-linked list?`,
    options: [
      { key: "a", text: "accessing the element in the current position" },
      { key: "b", text: "insertion after the current position" },
      { key: "c", text: "insertion before the current position" },
      { key: "d", text: "moving to the position immediately following the current position" }
    ],
    answer: "c",
    solution: `Without a backward pointer, inserting before the current node requires traversing from the head to find its predecessor in O(n).<br>Answer: (c).`
  },
  {
    id: 16385, displayId: "Q76", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 2,
    question: `Consider the linked list <code>li &rarr; a &rarr; b &rarr; c &rarr; NULL</code>. We run:<pre class="code-block"><code>struct node *tmp = (struct node*)malloc(sizeof(struct node));
tmp-&gt;data = 'd';
li-&gt;next-&gt;next-&gt;next = tmp;
tmp-&gt;next = li-&gt;next;</code></pre>What is the structure of the resulting list?`,
    options: [
      { key: "a", text: "li → a → b → d → c → NULL" },
      { key: "b", text: "li → a → b → c → d → NULL" },
      { key: "c", text: "li → a → b → c → d, with d→next pointing back to a" },
      { key: "d", text: "li → a → b → c → d, with d→next pointing back to b" }
    ],
    answer: "d",
    solution: `<code>li</code> points to <code>a</code>, <code>li-&gt;next</code> is <code>b</code>, <code>li-&gt;next-&gt;next</code> is <code>c</code>. Setting <code>c-&gt;next = d</code> and <code>d-&gt;next = li-&gt;next</code> (which is <code>b</code>) forms a cycle <code>b &rarr; c &rarr; d &rarr; b</code>.<br>Answer: (d).`
  },
  {
    id: 16386, displayId: "Q77", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Consider the following code applied to the linked list <code>1 &rarr; 2 &rarr; 3 &rarr; 5 &rarr; 6</code>:<pre class="code-block"><code>void DoSomething(struct node **l) {
    struct node *new, *old, *tmp;
    new = NULL;
    old = *l;
    while (old != NULL) {
        tmp = old;
        old = old-&gt;next;
        tmp-&gt;next = new;
        new = tmp;
    }
    *l = new;
}</code></pre>What will the resulting linked list be?`,
    options: [
      { key: "a", text: "2→1→3→6→5" },
      { key: "b", text: "6→5→3→2→1" },
      { key: "c", text: "6→5→3→1→2" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `This is the standard iterative in-place linked list reversal algorithm, producing <code>6 &rarr; 5 &rarr; 3 &rarr; 2 &rarr; 1</code>.<br>Answer: (b).`
  },
  {
    id: 16387, displayId: "Q78", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Consider the following code run on a linked list <code>8&rarr;3&rarr;2&rarr;7&rarr;6&rarr;5&rarr;1&rarr;4</code>:<pre class="code-block"><code>void mystery(struct node *head) {
    int swapped;
    struct node *ptr1, *lptr = NULL;
    if (head == NULL) return;
    do {
        swapped = 0;
        ptr1 = head;
        while (ptr1-&gt;next != lptr) {
            if (ptr1-&gt;data - ptr1-&gt;next-&gt;data &gt; 0) {
                int temp = ptr1-&gt;data;
                ptr1-&gt;data = ptr1-&gt;next-&gt;data;
                ptr1-&gt;next-&gt;data = temp;
                swapped = 1;
            }
            ptr1 = ptr1-&gt;next;
        }
        lptr = ptr1;
    } while (swapped);
}</code></pre>Which sorting algorithm does this code perform?`,
    options: [
      { key: "a", text: "Bubble sort" },
      { key: "b", text: "Insertion sort" },
      { key: "c", text: "Selection sort" },
      { key: "d", text: "Shell sort" }
    ],
    answer: "a",
    solution: `Adjacent nodes are repeatedly compared and swapped, bubbling the largest element to <code>lptr</code> on each pass and stopping early if no swaps occur — that is Bubble Sort.<br>Answer: (a).`
  },
  {
    id: 16388, displayId: "Q79", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `What does the following function do?<pre class="code-block"><code>void function(struct node *head) {
    struct node *temp = head;
    struct node *prev;
    if (temp == NULL) {
        printf("Linked List is empty.\\n");
    } else {
        prev = temp;
        while (temp != NULL) {
            temp = temp-&gt;next;
            free(prev);
            prev = temp;
        }
    }
}</code></pre>`,
    options: [
      { key: "a", text: "Deletes all the nodes in the linked list one by one starting from the first node." },
      { key: "b", text: "Deletes all the nodes in the linked list one by one starting from the last node." },
      { key: "c", text: "Deletes all the nodes one by one starting from the first node except the first node." },
      { key: "d", text: "Deletes all the nodes one by one starting from the first node except the last node." }
    ],
    answer: "a",
    solution: `Before freeing <code>prev</code>, <code>temp</code> advances to <code>temp-&gt;next</code>, so every node from the head to the tail is freed safely in order.<br>Answer: (a).`
  },
  {
    id: 16389, displayId: "Q80", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `In a singly linked list with global pointer <code>head</code>, <code>p2</code> is a newly created node to be inserted. Where does the following code insert <code>p2</code>?<pre class="code-block"><code>void add(struct node *p1, struct node *p2) {
    if (head == NULL)
        head = p2;
    else {
        if (p1-&gt;next != NULL)
            add(p1-&gt;next, p2);
        else
            p1-&gt;next = p2;
    }
}</code></pre>`,
    options: [
      { key: "a", text: "At the beginning of the linked list" },
      { key: "b", text: "At the end of the linked list" },
      { key: "c", text: "At the middle of the linked list" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `The function recurses until <code>p1-&gt;next == NULL</code> (the last node), then links <code>p1-&gt;next = p2</code>, inserting at the end.<br>Answer: (b).`
  },
  {
    id: 16390, displayId: "Q81", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 2,
    question: `Consider a doubly linked list of 3 nodes where <code>node</code> points to the 1st node (with <code>prev = NULL</code>), <code>p</code> points to the 2nd (middle) node, and <code>q</code> points to the 3rd (last) node (with <code>next = NULL</code>). Which code fragments convert it into a doubly linked circular list?<br>I. <code>q-&gt;next = node; q = q-&gt;next; node-&gt;prev = q;</code><br>II. <code>node-&gt;prev = p-&gt;next; p-&gt;next-&gt;next = node;</code><br>III. <code>p-&gt;prev-&gt;prev = q; q-&gt;next = p-&gt;prev;</code>`,
    options: [
      { key: "a", text: "Only (I)" },
      { key: "b", text: "Only (I) and (II)" },
      { key: "c", text: "Only (II) and (III)" },
      { key: "d", text: "All (I), (II) and (III)" }
    ],
    answer: "c",
    solution: `• (I) updates <code>q = q-&gt;next</code> (now <code>node</code>), so <code>node-&gt;prev = q</code> sets <code>node-&gt;prev = node</code> (wrong!).<br>• (II) sets <code>node-&gt;prev = q</code> and <code>q-&gt;next = node</code> (correct).<br>• (III) sets <code>node-&gt;prev = q</code> and <code>q-&gt;next = node</code> (correct).<br>Answer: (c).`
  }
];
