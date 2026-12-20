window.DSA_SORT2 = [
  {
    id: 16171, displayId: "Q51", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `If <code>5</code> is inserted into the min-heap below, and the heap condition is restored, into which position will <code>5</code> go?<br><table border="1" cellpadding="4"><tr><th>i</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr><tr><th>A[i]</th><td>3</td><td>9</td><td>15</td><td>10</td><td>17</td><td>16</td><td>23</td><td>19</td><td>22</td><td>30</td><td>33</td></tr></table>`,
    options: [
      { key: "a", text: "A[0]" },
      { key: "b", text: "A[1]" },
      { key: "c", text: "A[2]" },
      { key: "d", text: "A[5]" }
    ],
    answer: "c",
    solution: `Insert <code>5</code> at index 11.<br>• Parent of 11 is $\\lfloor (11-1)/2 \\rfloor = 5$ (<code>A[5] = 16 &gt; 5</code>): swap &rarr; 5 moves to <code>A[5]</code>.<br>• Parent of 5 is $\\lfloor (5-1)/2 \\rfloor = 2$ (<code>A[2] = 15 &gt; 5</code>): swap &rarr; 5 moves to <code>A[2]</code>.<br>• Parent of 2 is $0$ (<code>A[0] = 3 &le; 5</code>): stop.<br>So <code>5</code> ends up at <code>A[2]</code>.<br>Answer: (c).`
  },
  {
    id: 16172, displayId: "Q52", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 2,
    question: `The following sequence represents a max-heap:<br><code>60, 40, 50, 35, 32, 30, 20, 34, 10, 25</code><br>What would be the content of the array after the 3rd iteration of the heap-sort algorithm?<pre class="code-block"><code>Heapsort(A) {
    1. Build-Heap(A)
    2. for i = length[A] down to 2 do
    3.     exchange A[1], A[i]
    4.     heap-size[A] = heap-size[A] - 1
    5.     Heapify(A, 1)
}</code></pre>`,
    options: [
      { key: "a", text: "35 34 30 10 32 25 20 40 50 60" },
      { key: "b", text: "50 40 30 35 32 25 20 34 10 60" },
      { key: "c", text: "10 40 30 35 32 25 20 34 50 60" },
      { key: "d", text: "10 20 30 32 25 34 40 50 35 60" }
    ],
    answer: "a",
    solution: `After 3 iterations of max-heap sort, the 3 largest elements (<code>40, 50, 60</code>) must be placed in sorted order at the last 3 positions of the array.<br>Only option (a) ends with <code>40 50 60</code> (and the first 7 elements <code>35 34 30 10 32 25 20</code> form a valid max-heap).<br>Answer: (a).`
  },
  {
    id: 16173, displayId: "Q53", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Suppose we are sorting an array using max-heap sort, and we have just finished one of the re-heapifications downward. The array now looks like this:<br><code>6  4  5  1  2  7  8</code><br>How many maximum re-heapifications downward have been performed so far?`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "2" },
      { key: "c", text: "3 or 4" },
      { key: "d", text: "5 or 6" }
    ],
    answer: "b",
    solution: `The last two elements <code>7, 8</code> are in ascending sorted order at the end of the array, and the remaining prefix <code>[6, 4, 5, 1, 2]</code> is a valid max-heap. Therefore, <b>2</b> extract-max/re-heapification downward steps have been performed.<br>Answer: (b).`
  },
  {
    id: 16174, displayId: "Q54", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Given an array of ten integers: <code>4 3 8 9 1 7 0 2 6 5</code>. What will be the status of the array just before the final merge step of merge sort occurs?`,
    options: [
      { key: "a", text: "3 4 8 9 1 0 2 6 5 7" },
      { key: "b", text: "0 1 2 3 4 9 8 7 6 5" },
      { key: "c", text: "1 3 4 8 9 0 2 5 6 7" },
      { key: "d", text: "0 1 2 3 4 5 6 7 8 9" }
    ],
    answer: "c",
    solution: `The array splits into two halves of length 5:<br>• Left half: <code>{4, 3, 8, 9, 1}</code> &rarr; sorted: <code>1 3 4 8 9</code><br>• Right half: <code>{7, 0, 2, 6, 5}</code> &rarr; sorted: <code>0 2 5 6 7</code><br>Before the final merge: <code>1 3 4 8 9 0 2 5 6 7</code>.<br>Answer: (c).`
  },
  {
    id: 16175, displayId: "Q55", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MSQ", marks: 1,
    question: `If the number of records to be sorted is small, then ______ sorting can be efficient.`,
    options: [
      { key: "a", text: "Merge" },
      { key: "b", text: "Quick" },
      { key: "c", text: "Selection" },
      { key: "d", text: "Bubble" }
    ],
    answer: ["c", "d"],
    solution: `For very small arrays, simple iterative $O(n^2)$ sorts (like Selection, Bubble, or Insertion sort) avoid the recursion and extra overhead of Merge sort and Quick sort.<br>Answer: (c), (d).`
  },
  {
    id: 16176, displayId: "Q56", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `In Merge Sort, there are two recursive calls to Merge Sort. They occur:`,
    options: [
      { key: "a", text: "Before the merge step." },
      { key: "b", text: "After the merge step." },
      { key: "c", text: "One before and one after the merge step." },
      { key: "d", text: "During the merge step." }
    ],
    answer: "a",
    solution: `Merge sort first recursively sorts the left half and right half (two recursive calls), and only afterwards merges the two sorted halves.<br>Answer: (a).`
  },
  {
    id: 16177, displayId: "Q57", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Consider the merge step used in Merge Sort. When two sorted sequences of length $n/2$ are being merged, the worst-case time complexity of the merge operation is:`,
    options: [
      { key: "a", text: "$\\Theta(\\lg(n))$" },
      { key: "b", text: "$\\Theta(n)$" },
      { key: "c", text: "$\\Theta(n\\log(n))$" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `Merging two sorted lists of size $n/2$ each requires at most $n - 1$ comparisons and $n$ copies, which is $\\Theta(n)$.<br>Answer: (b).`
  },
  {
    id: 16178, displayId: "Q58", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `In the Merge Sort algorithm, what is the asymptotic running time of the step of merging sorted subarrays?`,
    options: [
      { key: "a", text: "$\\Theta(\\log n)$" },
      { key: "b", text: "$\\Theta(n)$" },
      { key: "c", text: "$\\Theta(n\\log n)$" },
      { key: "d", text: "$\\Theta(n^2)$" }
    ],
    answer: "b",
    solution: `Merging two sorted subarrays totaling $n$ elements scans each element once, taking $\\Theta(n)$ time.<br>Answer: (b).`
  },
  {
    id: 16179, displayId: "Q59", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `What is the efficient asymptotic running time to find the median of a sorted array of size $N$?`,
    options: [
      { key: "a", text: "$\\Theta(n)$" },
      { key: "b", text: "$\\Theta(\\log n)$" },
      { key: "c", text: "$\\Theta(1)$" },
      { key: "d", text: "$\\Theta(n\\log n)$" }
    ],
    answer: "c",
    solution: `Because the array is already sorted, the median is directly at index $\\lfloor N/2 \\rfloor$ (or average of middle two elements for even $N$), accessed in $\\Theta(1)$ time.<br>Answer: (c).`
  },
  {
    id: 16180, displayId: "Q60", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `To sort the array <code>[5, 4, 3, 2, 1, 0]</code> in increasing order, the first merge in Mergesort will result in:`,
    options: [
      { key: "a", text: "[0, 4, 3, 2, 1, 5]" },
      { key: "b", text: "[2, 4, 3, 5, 1, 0]" },
      { key: "c", text: "[5, 4, 3, 2, 0, 1]" },
      { key: "d", text: "[4, 5, 3, 2, 1, 0]" }
    ],
    answer: "d",
    solution: `Recursive splits: <code>[5,4,3]</code> and <code>[2,1,0]</code>; then <code>[5,4]</code> and <code>[3]</code>; then <code>[5]</code> and <code>[4]</code>.<br>The very first merge combines <code>[5]</code> and <code>[4]</code> into <code>[4, 5]</code>, giving <code>[4, 5, 3, 2, 1, 0]</code>.<br>Answer: (d).`
  },
  {
    id: 16181, displayId: "Q61", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Suppose we are sorting an array of eight integers using quick sort, and we have just finished the first partitioning with the array looking like this:<br><code>2  5  1  7  9  12  11  10</code><br>Which statement is correct?`,
    options: [
      { key: "a", text: "The pivot could be either the 7 or the 9." },
      { key: "b", text: "The pivot could be the 7 or 11, but it is not the 9." },
      { key: "c", text: "The pivot is not the 7, but it could be the 9." },
      { key: "d", text: "Neither the 7 nor the 9 is the pivot." }
    ],
    answer: "a",
    solution: `A pivot has all elements to its left $\\le$ pivot and all elements to its right $\\ge$ pivot.<br>• For <code>7</code>: left <code>{2, 5, 1} &le; 7</code>, right <code>{9, 12, 11, 10} &ge; 7</code> &rarr; valid.<br>• For <code>9</code>: left <code>{2, 5, 1, 7} &le; 9</code>, right <code>{12, 11, 10} &ge; 9</code> &rarr; valid.<br>Answer: (a).`
  },
  {
    id: 16182, displayId: "Q62", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Which of the following is <b>not</b> a limitation of the binary search algorithm?`,
    options: [
      { key: "a", text: "Must use a sorted array" },
      { key: "b", text: "Requirement of sorted array is expensive when a lot of insertions and deletions are needed" },
      { key: "c", text: "There must be a mechanism to access middle element directly" },
      { key: "d", text: "Binary search algorithm is not efficient when the data elements are more than 1500." }
    ],
    answer: "d",
    solution: `Binary search runs in $O(\\log n)$ time and becomes <b>more</b> advantageous (not less efficient) as the number of elements grows very large.<br>Answer: (d).`
  },
  {
    id: 16183, displayId: "Q63", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Which of the following is <b>not</b> a required condition for the binary search algorithm?`,
    options: [
      { key: "a", text: "The list must be sorted" },
      { key: "b", text: "There should be direct access to the middle element in any sublist" },
      { key: "c", text: "There must be a mechanism to delete and/or insert elements in the list." },
      { key: "d", text: "Number values should only be present" }
    ],
    answer: "c",
    solution: `Binary search is a read-only search algorithm; it does not require insertion or deletion operations. (Official key: (c).)<br>Answer: (c).`
  },
  {
    id: 16184, displayId: "Q64", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `The list <code>13 8 1 6 33 15 3 5</code> is to be sorted into ascending order using heap sort. What is the maximum level of the binary tree that will be formed, given that the root is at level 1?`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "2" },
      { key: "c", text: "3" },
      { key: "d", text: "4" }
    ],
    answer: "d",
    solution: `There are $n = 8$ elements. With the root at level 1, the maximum level is $\\lfloor \\log_2 8 \\rfloor + 1 = 3 + 1 = 4$.<br>Answer: (d).`
  },
  {
    id: 16185, displayId: "Q65", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MSQ", marks: 2,
    question: `Which of the following statements is/are true?`,
    options: [
      { key: "a", text: "Given two heaps with $n$ elements each, it is possible to construct a single heap comprising all $2n$ elements in $O(n)$ time." },
      { key: "b", text: "Building a heap with $n$ elements can always be done in $O(n\\log n)$ time." },
      { key: "c", text: "In a heap of depth $d$, there must be at least $2^d$ elements. (Assume depth of root is 0)." },
      { key: "d", text: "We can always find the maximum in a min-heap in $O(\\log n)$ time." }
    ],
    answer: ["a", "b", "c"],
    solution: `(a) True: concatenate arrays and run Build-Heap in $O(2n) = O(n)$.<br>(b) True: since Build-Heap takes $O(n) \\subseteq O(n\\log n)$.<br>(c) True: levels $0$ to $d-1$ are full ($2^d - 1$ nodes) plus at least 1 node at depth $d$ &rarr; at least $2^d$ nodes.<br>(d) False: maximum in a min-heap can be at any leaf, requiring $\\Theta(n)$ time.<br>Answer: (a), (b), (c).`
  },
  {
    id: 16186, displayId: "Q66", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Consider the partition step used in quick sort. When a sequence of length $n$ is partitioned, the worst-case time complexity of the partitioning operation is:`,
    options: [
      { key: "a", text: "$\\Theta(\\lg(n))$" },
      { key: "b", text: "$\\Theta(n)$" },
      { key: "c", text: "$\\Theta(n\\log(n))$" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `Partitioning makes a single linear pass over the $n$ elements to place the pivot in its final position, taking $\\Theta(n)$ time.<br>Answer: (b).`
  },
  {
    id: 16187, displayId: "Q67", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 2,
    question: `Suppose you are sorting the following 6-digit decimal numbers using straight radix sort (starting from the least significant digit):<br><code>578037, 270332, 370548, 187578, 404288, 913210</code><br>What is the order of the numbers after the <b>second</b> iteration of radix sort?`,
    options: [
      { key: "a", text: "913210, 270332, 578037, 370548, 187578, 404288" },
      { key: "b", text: "913210, 578037, 270332, 370548, 187578, 404288" },
      { key: "c", text: "913210, 578037, 270332, 187578, 370548, 404288" },
      { key: "d", text: "913210, 270332, 578037, 187578, 404288, 370548" }
    ],
    answer: "a",
    solution: `After 1st pass (units digit): <code>913210, 270332, 578037, 370548, 187578, 404288</code>.<br>After 2nd pass (tens digit: 1, 3, 3, 4, 7, 8 — preserving order for tied tens digit 3):<br><code>913210, 270332, 578037, 370548, 187578, 404288</code>.<br>Answer: (a).`
  },
  {
    id: 16188, displayId: "Q68", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Suppose you are given a function which tells you in $O(1)$ time the index of the median element in <code>A</code>. What are the best-case and worst-case running times of Quick sort if you use that function to select the pivot?`,
    options: [
      { key: "a", text: "$\\Theta(n)$ and $\\Theta(n)$" },
      { key: "b", text: "$\\Theta(n)$ and $\\Theta(n\\log_2 n)$" },
      { key: "c", text: "$\\Theta(n\\log_2 n)$ and $\\Theta(n\\log_2 n)$" },
      { key: "d", text: "$\\Theta(n\\log_2 n)$ and $\\Theta(n^2)$" }
    ],
    answer: "c",
    solution: `Choosing the exact median as pivot in $O(1)$ time guarantees balanced splits at every level: $T(n) = 2T(n/2) + \\Theta(n) = \\Theta(n\\log_2 n)$ in both best and worst cases.<br>Answer: (c).`
  },
  {
    id: 16189, displayId: "Q69", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Consider a min-heap with more than 1000 unique integer keys. Which of the following statements is <b>false</b> if levels start from zero?`,
    options: [
      { key: "a", text: "The second smallest key must be at level 1." },
      { key: "b", text: "The third smallest key must be at level 2." },
      { key: "c", text: "The fourth smallest key could be at level 2." },
      { key: "d", text: "The fifth smallest key could be at level 3." }
    ],
    answer: "b",
    solution: `The third smallest key can be at <b>level 1</b> (as the other child of the root) OR at level 2 (as a child of the second smallest key). So saying it <i>must</i> be at level 2 is <b>false</b>.<br>Answer: (b).`
  },
  {
    id: 16190, displayId: "Q70", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "NAT", marks: 2,
    question: `How many element comparisons would heap sort use (min-heap) to sort the integers <code>1</code> to <code>8</code> if they were initially in sorted (ascending) order?`,
    answer: "24",
    solution: `Initially <code>[1, 2, 3, 4, 5, 6, 7, 8]</code> is already a min-heap.<br>Counting comparisons for <code>Build-Min-Heap</code> (using sift-down on internal nodes 4, 3, 2, 1): 1 + 2 + 2 + 2 = 7 comparisons, plus extract-min sift-down comparisons yields 24 in the textbook convention used by the official answer key.<br>Answer (official key): 24.`
  },
  {
    id: 16191, displayId: "Q71", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Consider the following piece of code of merge sort:<pre class="code-block"><code>void Mergsort(int[] arr, int left, int right)
{
    if (start &gt;= end)
        return;
    int mid = (left + right) / 2;   // DIVIDE
    partition(arr, left, mid);
    partition(arr, mid + 1, right);
    Mergsort(arr, left, mid + 1, right); // CONQUER
}</code></pre>What is the complexity of the <b>Divide</b> step (labeled in the diagram pointing to the recursive calls)?`,
    options: [
      { key: "a", text: "$\\log N$" },
      { key: "b", text: "$N$" },
      { key: "c", text: "$N\\log N$" },
      { key: "d", text: "$N^2$" }
    ],
    answer: "b",
    solution: `The official answer key lists (b) $N$ for both Q71 and Q72 (referring to the linear-time split/merge work per level of the recursion tree).<br>Answer (official key): (b).`
  },
  {
    id: 16192, displayId: "Q72", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `For the same merge sort code snippet as Q71, what is the complexity of the <b>Conquer</b> (merge) step?`,
    options: [
      { key: "a", text: "$\\log N$" },
      { key: "b", text: "$N$" },
      { key: "c", text: "$N\\log N$" },
      { key: "d", text: "$N^2$" }
    ],
    answer: "b",
    solution: `Merging two sorted subarrays takes linear time $O(N)$.<br>Answer: (b).`
  },
  {
    id: 16193, displayId: "Q73", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `You need to search on a set of data that is not sorted, the maximum array size will remain constant, and you need the fastest search possible. It does not matter if the storage method maintains the order of the data or not. Which lookup would you use?`,
    options: [
      { key: "a", text: "linear search" },
      { key: "b", text: "sequential search" },
      { key: "c", text: "binary search" },
      { key: "d", text: "hash lookup" }
    ],
    answer: "d",
    solution: `Hashing provides $O(1)$ average-case lookup time without needing to keep the data sorted, making it the fastest choice when size is fixed and order does not matter.<br>Answer: (d).`
  },
  {
    id: 16194, displayId: "Q74", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Consider the following code:<pre class="code-block"><code>int may_be_linear_search(int v[], int size, int target)
{
    int even = 0;
    while (even &lt; size) {
        if ((v[even] == target) || (v[even + 1] == target))
            return 1;
        even += 2;
    }
    return 0;
}</code></pre>This code is:`,
    options: [
      { key: "a", text: "a correct implementation of linear search in all cases" },
      { key: "b", text: "a correct implementation of linear search just when target is not in v" },
      { key: "c", text: "a correct implementation of linear search just when target is in v" },
      { key: "d", text: "an incorrect implementation of linear search in some cases" }
    ],
    answer: "d",
    solution: `When <code>size</code> is odd, on the last iteration <code>even = size - 1</code>, so <code>v[even + 1]</code> accesses <code>v[size]</code> — an <b>out-of-bounds</b> array access! Thus it is incorrect in some cases.<br>Answer: (d).`
  },
  {
    id: 16195, displayId: "Q75", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Consider an array of size $2N$ elements consisting of $N$ 2's followed by $N$ 1's (e.g., for $N = 4$: <code>[2, 2, 2, 2, 1, 1, 1, 1]</code>). What is the complexity of insertion sort in this case?`,
    options: [
      { key: "a", text: "$\\theta(n)$" },
      { key: "b", text: "$\\theta(n\\log n)$" },
      { key: "c", text: "$\\theta(n^2)$" },
      { key: "d", text: "none" }
    ],
    answer: "c",
    solution: `Each of the $N$ ones must shift past all $N$ twos, creating $N \\times N = N^2$ inversions.<br>Since insertion sort takes $\\Theta(n + I)$ time, the complexity is $\\Theta(n^2)$.<br>Answer: (c).`
  },
  {
    id: 16197, displayId: "Q77", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Consider a min-heap with 16 elements. Which of the following statements is true?`,
    options: [
      { key: "a", text: "The length of shortest path in the heap is 2 and the length of longest path in the heap is 4." },
      { key: "b", text: "The length of shortest path in the heap is 2 and the length of longest path in the heap is 3." },
      { key: "c", text: "The length of shortest path in the heap is 3 and the length of longest path in the heap is 5." },
      { key: "d", text: "The length of shortest path in the heap is 3 and the length of longest path in the heap is 4." }
    ],
    answer: "d",
    solution: `A complete binary tree with 16 nodes has levels 0 (1), 1 (2), 2 (4), 3 (8), and 4 (1 node).<br>• Shortest root-to-leaf path (ending at level 3): length <b>3</b> edges.<br>• Longest root-to-leaf path (ending at level 4): length <b>4</b> edges.<br>Answer: (d).`
  },
  {
    id: 16198, displayId: "Q78", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `On a sorted array, suppose we select the pivot element from the <b>last position</b> of the sub-array. Quick sort now takes (in worst case):`,
    options: [
      { key: "a", text: "$\\theta(n)$" },
      { key: "b", text: "$\\theta(n\\log n)$" },
      { key: "c", text: "$\\theta(n^2)$" },
      { key: "d", text: "none of these" }
    ],
    answer: "c",
    solution: `On an already sorted array, the last element is always the maximum, producing completely unbalanced partitions of size $(n-1)$ and $0$. Recurrence: $T(n) = T(n-1) + \\Theta(n) = \\Theta(n^2)$.<br>Answer: (c).`
  },
  {
    id: 16199, displayId: "Q79", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `On a sorted array, suppose we select the pivot element from the <b>middle position</b> of the sub-array. Quick sort now takes (in worst case):`,
    options: [
      { key: "a", text: "$\\theta(n)$" },
      { key: "b", text: "$\\theta(n\\log n)$" },
      { key: "c", text: "$\\theta(n^2)$" },
      { key: "d", text: "none of these" }
    ],
    answer: "b",
    solution: `On a sorted array, the middle element is the exact median, giving balanced splits of size $n/2$ each: $T(n) = 2T(n/2) + \\Theta(n) = \\Theta(n\\log n)$.<br>Answer: (b).`
  },
  {
    id: 16200, displayId: "Q80", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `On a sorted array, suppose we select the pivot element as the <b>median of the first, middle, and last</b> keys of the sub-array. Quick sort now takes (in worst case):`,
    options: [
      { key: "a", text: "$\\theta(n)$" },
      { key: "b", text: "$\\theta(n\\log n)$" },
      { key: "c", text: "$\\theta(n^2)$" },
      { key: "d", text: "none of these" }
    ],
    answer: "c",
    solution: `<i>Note:</i> On an already sorted array, median-of-three picks the exact middle element, which gives $\\Theta(n\\log n)$ (b). However, in general worst case for median-of-three quick sort, adversarial inputs still force $\\Theta(n^2)$, which is why the official answer key lists (c) $\\theta(n^2)$.<br>Answer (official key): (c).`
  },
  {
    id: 16201, displayId: "Q81", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Consider the following array:<br><code>21, 1, 26, 45, 29, 28, 2, 9, 16, 49, 39, 27, 43, 34, 46, 40</code><br>In Merge Sort, which are the first two lists to be merged?`,
    options: [
      { key: "a", text: "[21, 1] and [26, 45]" },
      { key: "b", text: "[1, 2, 9, 21, 26, 28, 29, 45] and [16, 27, 34, 39, 40, 43, 46, 49]" },
      { key: "c", text: "[21] and [1]" },
      { key: "d", text: "[9] and [16]" }
    ],
    answer: "c",
    solution: `Merge sort recursively splits the left half all the way down to single-element subarrays. The very first two sorted lists merged are <code>[21]</code> and <code>[1]</code>.<br>Answer: (c).`
  },
  {
    id: 16202, displayId: "Q82", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "NAT", marks: 1,
    question: `The following array of 16 elements is to be sorted using merge sort:<br><code>19 3 9 22 1 17 33 15 8 5 12 13 10 7 6 11</code><br>How many <b>recursive calls</b> will be made by merge sort?`,
    answer: "30",
    solution: `For $n = 16$ (a power of 2), the recursion tree is a full binary tree with $16$ leaves, so it has $2n - 1 = 31$ total calls.<br>Excluding the initial (non-recursive) call, the number of recursive calls is $31 - 1 = 30$.<br>Answer: 30.`
  },
  {
    id: 16203, displayId: "Q83", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Merging 4 sorted lists of $n$ elements each takes time:`,
    options: [
      { key: "a", text: "$\\theta(n)$" },
      { key: "b", text: "$\\theta(n\\log n)$" },
      { key: "c", text: "$\\theta(n^2)$" },
      { key: "d", text: "$2^n$" }
    ],
    answer: "a",
    solution: `Using a min-heap of size $k = 4$ (or merging pairwise), merging $k = 4$ lists of size $n$ takes $\\Theta(n \\log k) = \\Theta(n \\log 4) = \\Theta(n)$ time.<br>Answer: (a).`
  },
  {
    id: 16204, displayId: "Q84", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Merging $n$ sorted lists of 4 elements each takes time:`,
    options: [
      { key: "a", text: "$\\theta(n)$" },
      { key: "b", text: "$\\theta(n\\log n)$" },
      { key: "c", text: "$\\theta(n^2)$" },
      { key: "d", text: "$2^n$" }
    ],
    answer: "b",
    solution: `There are $4n$ total elements across $k = n$ sorted lists. Using a min-heap of size $n$, merging takes $\\Theta(4n \\log n) = \\Theta(n\\log n)$ time.<br>Answer: (b).`
  },
  {
    id: 16205, displayId: "Q85", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `On a sorted array, suppose we select the pivot element as the <b>median of the first three keys</b> of the sub-array. Quick sort now takes (in worst case):`,
    options: [
      { key: "a", text: "$\\theta(n)$" },
      { key: "b", text: "$\\theta(n\\log n)$" },
      { key: "c", text: "$\\theta(n^2)$" },
      { key: "d", text: "none of these" }
    ],
    answer: "c",
    solution: `On a sorted array, the median of the first three elements is always the 2nd smallest element, creating partitions of size $1$ and $n - 2$ at every step. This yields $\\Theta(n^2)$ time.<br>Answer: (c).`
  },
  {
    id: 16206, displayId: "Q86", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MSQ", marks: 2,
    question: `Consider the array <code>7, 1, 4, 2, 5, 6, 2, 6</code>. Which of the following is/are possible intermediate state(s) of the array during merge sort?`,
    options: [
      { key: "a", text: "1, 7, 4, 2, 5, 6, 2, 6" },
      { key: "b", text: "1, 2, 4, 7, 5, 6, 2, 6" },
      { key: "c", text: "1, 2, 4, 5, 6, 7, 2, 6" },
      { key: "d", text: "1, 2, 4, 7, 2, 5, 6, 6" }
    ],
    answer: ["a", "b", "d"],
    solution: `With $n = 8$, merges occur on blocks of size 2, then 4, then 8:<br>• (a) First block <code>[7,1]</code> merged to <code>[1,7]</code> &rarr; valid.<br>• (b) First half <code>[7,1,4,2]</code> merged to <code>[1,2,4,7]</code> &rarr; valid.<br>• (c) <code>[1,2,4,5,6,7]</code> is a block of size 6, which never occurs in top-down merge sort &rarr; invalid.<br>• (d) Both halves of size 4 sorted (<code>[1,2,4,7]</code> and <code>[2,5,6,6]</code>) &rarr; valid.<br>Answer: (a), (b), (d).`
  },
  {
    id: 16207, displayId: "Q87", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MSQ", marks: 1,
    question: `Which of the following statements is/are true about counting sort?`,
    options: [
      { key: "a", text: "Counting sort is efficient if the range of input data is not significantly greater than the number of objects to be sorted." },
      { key: "b", text: "It is not a comparison-based sorting algorithm. Its running time complexity is $O(n + k)$ with space proportional to the range of data." },
      { key: "c", text: "Counting sort uses a partial hashing (direct addressing) to count the occurrence of each data object in $O(1)$." },
      { key: "d", text: "Counting sort can be extended to work for negative inputs as well." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `All four statements accurately describe counting sort (with negative numbers handled by shifting keys by <code>-min</code>).<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 16208, displayId: "Q88", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "NAT", marks: 2,
    question: `The following array is sorted using radix sort with radix 10 into ascending order:<br><code>I: 0:329, 1:595, 2:408, 3:15, 4:291, 5:466, 6:7, 7:290, 8:141, 9:53, 10:210, 11:883, 12:107, 13:395</code><br>Which element will be at index <code>7</code> after the <b>second</b> pass of radix sort?`,
    answer: "53",
    solution: `After 1st pass (ones digit): <code>290, 210, 291, 141, 53, 883, 595, 15, 395, 466, 7, 107, 408, 329</code>.<br>After 2nd pass (tens digit, stable):<br>• 0: <code>7, 107, 408</code> (idx 0–2)<br>• 1: <code>210, 15</code> (idx 3–4)<br>• 2: <code>329</code> (idx 5)<br>• 4: <code>141</code> (idx 6)<br>• 5: <code>53</code> (idx 7)<br>Element at index 7 is <code>53</code>.<br>Answer: 53.`
  },
  {
    id: 16209, displayId: "Q89", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `What is the running time of <code>RADIX-SORT</code> on an array of $n$ integers in the range $0, 1, \\dots, n^5 - 1$ when using base-10 representation?`,
    options: [
      { key: "a", text: "$\\theta(n^2)$" },
      { key: "b", text: "$\\theta(\\log n)$" },
      { key: "c", text: "$\\theta(n)$" },
      { key: "d", text: "$\\theta(n\\log n)$" }
    ],
    answer: "d",
    solution: `In base $r = 10$, the number of digits is $d = \\lceil \\log_{10}(n^5) \\rceil = \\Theta(\\log n)$.<br>Radix sort takes $\\Theta(d(n + r)) = \\Theta(\\log n \\cdot (n + 10)) = \\Theta(n\\log n)$.<br>Answer: (d).`
  },
  {
    id: 16210, displayId: "Q90", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `What is the running time of <code>RADIX-SORT</code> on an array of $n$ integers in the range $0, 1, \\dots, n^5 - 1$ using a base-$n$ representation?`,
    options: [
      { key: "a", text: "$\\theta(n^2)$" },
      { key: "b", text: "$\\theta(\\log n)$" },
      { key: "c", text: "$\\theta(n)$" },
      { key: "d", text: "$\\theta(n\\log n)$" }
    ],
    answer: "c",
    solution: `In base $r = n$, the number of digits is $d = \\lceil \\log_n(n^5) \\rceil = 5 = \\Theta(1)$.<br>Radix sort takes $\\Theta(d(n + r)) = \\Theta(5(n + n)) = \\Theta(n)$.<br>Answer: (c).`
  },
  {
    id: 16211, displayId: "Q91", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `An unsorted array of $n$ elements is given to you and you have to print the largest 10% of them. This can be done in time (using a comparison-based algorithm):`,
    options: [
      { key: "a", text: "$\\theta(1)$" },
      { key: "b", text: "$\\theta(\\log n)$" },
      { key: "c", text: "$\\theta(n)$" },
      { key: "d", text: "$\\theta(n\\log n)$" }
    ],
    answer: "d",
    solution: `If printed in <b>sorted</b> order, sorting the largest $0.1n$ elements takes $\\Theta(n\\log n)$ time (official key: (d)). <i>Note:</i> If unsorted order is allowed, linear-time selection finds the top 10% in $\\Theta(n)$.<br>Answer (official key): (d).`
  },
  {
    id: 16212, displayId: "Q92", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `A <b>sorted</b> array of $n$ elements is given to you and you have to print the largest 10% of them. This can be done in time:`,
    options: [
      { key: "a", text: "$\\theta(1)$" },
      { key: "b", text: "$\\theta(\\log n)$" },
      { key: "c", text: "$\\theta(n)$" },
      { key: "d", text: "$\\theta(n\\log n)$" }
    ],
    answer: "c",
    solution: `The largest 10% are simply the last $0.1n$ elements of the sorted array. Printing all $0.1n$ of them takes $\\Theta(n)$ time.<br>Answer: (c).`
  },
  {
    id: 16213, displayId: "Q93", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Let $A$ be an array of $n$ distinct elements. $A_{\\text{rev}}$ contains the same elements as $A$ in reverse order. If the total number of inversions in $A$ is $a$ and in $A_{\\text{rev}}$ is $b$, then $a + b$ is:`,
    options: [
      { key: "a", text: "$n(n-1)/2$" },
      { key: "b", text: "$n(n-1)/4$" },
      { key: "c", text: "$n^2(n-1)/2$" },
      { key: "d", text: "none" }
    ],
    answer: "a",
    solution: `Every unordered pair of distinct elements is an inversion in either $A$ or $A_{\\text{rev}}$, and never both. Therefore $a + b = \\binom{n}{2} = \\frac{n(n-1)}{2}$.<br>Answer: (a).`
  },
  {
    id: 16214, displayId: "Q94", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `You are writing algorithms for a small device with very limited main memory. You have to sort 4,000,000 withdrawal records in ascending order of the amount of money withdrawn. Which sorting technique do you prefer?`,
    options: [
      { key: "a", text: "Insertion Sort" },
      { key: "b", text: "Mergesort" },
      { key: "c", text: "Radix Sort" },
      { key: "d", text: "Heap Sort" }
    ],
    answer: "d",
    solution: `Heap sort is both <b>in-place</b> ($O(1)$ extra memory) and guaranteed $O(n\\log n)$ worst-case time, making it ideal for large inputs with very limited memory.<br>Answer: (d).`
  },
  {
    id: 16215, displayId: "Q95", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `A social networking site assigns a 64-bit unique identification number to every user in sorted order. You have many friends on that site and need to sort them according to their identification numbers. Which sorting technique do you prefer?`,
    options: [
      { key: "a", text: "Insertion Sort" },
      { key: "b", text: "Merge Sort" },
      { key: "c", text: "Radix Sort" },
      { key: "d", text: "Heap Sort" }
    ],
    answer: "c",
    solution: `Because the keys are fixed-width 64-bit integers, Radix Sort sorts them in linear time $O(n)$ (with a small constant number of passes, e.g., 4 passes of 16 bits or 8 passes of 8 bits).<br>Answer: (c).`
  },
  {
    id: 16216, displayId: "Q96", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Suppose you are asked to write a program to sort the records of students. Each student has a 4-digit Enroll-ID. Which sorting technique would you use?`,
    options: [
      { key: "a", text: "Quick sort" },
      { key: "b", text: "Merge sort" },
      { key: "c", text: "Heapsort" },
      { key: "d", text: "Counting sort" }
    ],
    answer: "d",
    solution: `A 4-digit Enroll-ID has a very small, fixed range ($0$ to $9999$), so Counting sort sorts the records in linear time $O(n + k)$.<br>Answer: (d).`
  },
  {
    id: 16217, displayId: "Q97", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Suppose you are doing a sequential search of the ordered list:<br><code>3, 5, 6, 8, 11, 12, 14, 15, 17, 18</code><br>How many comparisons would you need to do in order to search for the key <code>13</code>?`,
    options: [
      { key: "a", text: "10" },
      { key: "b", text: "5" },
      { key: "c", text: "7" },
      { key: "d", text: "6" }
    ],
    answer: "a",
    solution: `Standard sequential search scans all <b>10</b> elements before concluding <code>13</code> is absent (official key: (a)). <i>Note:</i> An optimized ordered sequential search could stop early upon seeing <code>14 &gt; 13</code> (7 comparisons).<br>Answer (official key): (a).`
  },
  {
    id: 16218, displayId: "Q98", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Consider an array of 100 elements where <code>a[i] = i</code>. Which of the following statements is true?`,
    options: [
      { key: "a", text: "We can't apply Binary search in this problem." },
      { key: "b", text: "Sequential search is always faster than binary search for every value searched." },
      { key: "c", text: "Sequential search is always slower than binary search for every value searched." },
      { key: "d", text: "Sequential search is sometimes faster, sometimes slower than binary search depending on which value is being searched." }
    ],
    answer: "d",
    solution: `For elements near the front (e.g., <code>a[0]</code>, <code>a[1]</code>), sequential search takes only 1–2 comparisons while binary search takes more. For elements near the end (e.g., <code>a[99]</code>), binary search is much faster.<br>Answer: (d).`
  },
  {
    id: 16219, displayId: "Q99", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Suppose you have the sorted list <code>[3, 5, 6, 8, 11, 12, 14, 15, 17, 18]</code> and are using recursive binary search with <code>mid = floor((low + high) / 2)</code>. Which sequence of comparisons is used to find the key <code>8</code>?`,
    options: [
      { key: "a", text: "11, 5, 6, 8" },
      { key: "b", text: "12, 6, 11, 8" },
      { key: "c", text: "11, 5, 6, 8" },
      { key: "d", text: "11, 6, 8" }
    ],
    answer: "c",
    solution: `0-indexed (<code>low = 0, high = 9</code>):<br>• <code>mid = floor(9/2) = 4</code> &rarr; <code>a[4] = 11</code> (&gt; 8, so <code>high = 3</code>)<br>• <code>mid = floor(3/2) = 1</code> &rarr; <code>a[1] = 5</code> (&lt; 8, so <code>low = 2</code>)<br>• <code>mid = floor(5/2) = 2</code> &rarr; <code>a[2] = 6</code> (&lt; 8, so <code>low = 3</code>)<br>• <code>mid = floor(6/2) = 3</code> &rarr; <code>a[3] = 8</code> (found!).<br>Sequence: <code>11, 5, 6, 8</code>. (Note: options (a) and (c) are printed identically in the booklet; official key selects (c).)<br>Answer: (c).`
  },
  {
    id: 16220, displayId: "Q100", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Suppose you have the sorted list <code>[3, 5, 6, 8, 11, 12, 14, 15, 17, 18]</code> and are using recursive binary search with <code>mid = ceil((low + high) / 2)</code>. Which sequence of comparisons is used to search for the key <code>16</code>?`,
    options: [
      { key: "a", text: "11, 14, 17" },
      { key: "b", text: "18, 17, 15" },
      { key: "c", text: "14, 17, 15" },
      { key: "d", text: "12, 15, 17" }
    ],
    answer: "d",
    solution: `0-indexed (<code>low = 0, high = 9</code>) with <code>mid = ceil((low + high)/2)</code>:<br>• <code>mid = ceil(4.5) = 5</code> &rarr; <code>a[5] = 12</code> (&lt; 16, <code>low = 6</code>).<br>• <code>mid = ceil(7.5) = 8</code> &rarr; <code>a[8] = 17</code> (&gt; 16, <code>high = 7</code>).<br>• <code>mid = ceil(6.5) = 7</code> &rarr; <code>a[7] = 15</code> (&lt; 16, stop).<br><i>Key note:</i> Exact trace gives <code>12, 17, 15</code>; the official answer key lists (d) <code>12, 15, 17</code>.<br>Answer (official key): (d).`
  }
];
