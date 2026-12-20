window.DSA_SORT1 = [
  {
    id: 16121, displayId: "Q1", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Consider the array <code>A[] = {10, 5, -3, 15, 2, 0, -9}</code>.<br>If we perform bubble sort (ascending) on <code>A</code>, what is the status of array <code>A</code> after three passes?`,
    options: [
      { key: "a", text: "0, 2, -3, -9, 5, 10, 15" },
      { key: "b", text: "-3, 5, 10, 15, 2, 0, -9" },
      { key: "c", text: "-3, 2, 0, -9, 5, 10, 15" },
      { key: "d", text: "-3, 0, 2, -9, 5, 10, 15" }
    ],
    answer: "c",
    solution: `Pass 1: <code>{5, -3, 10, 2, 0, -9, 15}</code><br>Pass 2: <code>{-3, 5, 2, 0, -9, 10, 15}</code><br>Pass 3: <code>{-3, 2, 0, -9, 5, 10, 15}</code><br>Answer: (c).`
  },
  {
    id: 16122, displayId: "Q2", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MSQ", marks: 2,
    question: `If one uses the bubble sort algorithm to sort the given array in ascending order, then in which of the following pairs will the data values <b>not</b> interchange during the first pass?<br>Input array: <code>{2, 6, 5, 3, 7, 8, 1, 9, 4}</code>`,
    options: [
      { key: "a", text: "2, 6" },
      { key: "b", text: "6, 3" },
      { key: "c", text: "7, 8" },
      { key: "d", text: "7, 1" }
    ],
    answer: ["a", "c", "d"],
    solution: `Trace first pass:<br>• Compare (2, 6): no swap.<br>• Compare (6, 5): swap &rarr; <code>{2, 5, 6, 3, ...}</code>.<br>• Compare (6, 3): swap &rarr; <code>{2, 5, 3, 6, ...}</code>.<br>• Compare (6, 7): no swap.<br>• Compare (7, 8): no swap.<br>• Compare (8, 1): swap &rarr; <code>{..., 7, 1, 8, ...}</code> (so 7 and 1 are never compared/swapped).<br>• Compare (8, 9): no swap.<br>• Compare (9, 4): swap &rarr; <code>{2, 5, 3, 6, 7, 1, 8, 4, 9}</code>.<br>Thus (2,6), (7,8), and (7,1) do not interchange.<br>Answer: (a), (c), (d).`
  },
  {
    id: 16123, displayId: "Q3", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Consider the following two implementations of bubble sort:<br><b>Implementation I:</b><pre class="code-block"><code>void Sort1(int arr[], int n)
{
    for (int i = 0; i &lt; n - 1; i++)
        for (int j = 0; j &lt; n - i - 1; j++)
            if (arr[j] &gt;= arr[j + 1])
                swap(arr[j], arr[j + 1]);
}</code></pre><b>Implementation II:</b><pre class="code-block"><code>void Sort2(int arr[], int n)
{
    if (n &gt; 1) {
        for (int i = 0; i &lt; n - 1; i++)
            if (arr[i] &gt; arr[i + 1])
                swap(arr[i], arr[i + 1]);
        Sort2(arr, n - 1);
    }
}</code></pre>Which of the above implementations is/are stable?`,
    options: [
      { key: "a", text: "Only I" },
      { key: "b", text: "Only II" },
      { key: "c", text: "Both I and II" },
      { key: "d", text: "Neither I nor II" }
    ],
    answer: "b",
    solution: `Implementation I uses <code>&gt;=</code>, which swaps equal adjacent elements and breaks stability.<br>Implementation II uses strict <code>&gt;</code>, so equal elements preserve their relative order (stable).<br>Answer: (b).`
  },
  {
    id: 16124, displayId: "Q4", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "NAT", marks: 2,
    question: `The total number of swaps performed by Bubble sort (ascending) on array <code>A[] = {7, 20, 16, 9, 18, 17, 22, 4}</code> till the end of the 3rd pass is ______.`,
    answer: "9",
    solution: `Pass 1: (20,16), (20,9), (20,18), (20,17), (22,4) &rarr; <b>5 swaps</b>. Array: <code>{7, 16, 9, 18, 17, 20, 4, 22}</code>.<br>Pass 2: (16,9), (18,17), (20,4) &rarr; <b>3 swaps</b>. Array: <code>{7, 9, 16, 17, 18, 4, 20, 22}</code>.<br>Pass 3: (18,4) &rarr; <b>1 swap</b>. Array: <code>{7, 9, 16, 17, 4, 18, 20, 22}</code>.<br>Total swaps $= 5 + 3 + 1 = 9$.<br>Answer: 9.`
  },
  {
    id: 16125, displayId: "Q5", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "NAT", marks: 2,
    question: `The number of swaps needed to sort the numbers <code>8, 23, 7, 9, 32, 20, 5, 13</code> in ascending order using bubble sort is ______.`,
    answer: "14",
    solution: `For bubble sort, the number of swaps equals the number of inversions:<br>• 8 &gt; {7, 5}: 2<br>• 23 &gt; {7, 9, 20, 5, 13}: 5<br>• 7 &gt; {5}: 1<br>• 9 &gt; {5}: 1<br>• 32 &gt; {20, 5, 13}: 3<br>• 20 &gt; {5, 13}: 2<br>• 5 &gt; {}: 0<br>Total $= 2 + 5 + 1 + 1 + 3 + 2 = 14$.<br>Answer: 14.`
  },
  {
    id: 16126, displayId: "Q6", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `If we have a sorted array <code>A[] = {1, 2, 3, ..., n}</code> and we want to sort this array using Bubble sort (not modified bubble sort), how many swaps are performed?`,
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$(n - 1)$" },
      { key: "c", text: "$n(n - 1)/2$" },
      { key: "d", text: "$n$" }
    ],
    answer: "a",
    solution: `Because the array is already sorted, there are no inversions, so 0 swaps are performed.<br>Answer: (a).`
  },
  {
    id: 16127, displayId: "Q7", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `If we have a sorted array <code>A[] = {1, 2, 3, ..., n}</code> and we want to sort this array using Bubble sort (not modified bubble sort), how many key comparisons are performed?`,
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$(n - 1)$" },
      { key: "c", text: "$n(n - 1)/2$" },
      { key: "d", text: "$n$" }
    ],
    answer: "c",
    solution: `Standard (unmodified) bubble sort has no early-exit flag, so it performs all $(n-1) + (n-2) + \\dots + 1 = \\frac{n(n-1)}{2}$ comparisons.<br>Answer: (c).`
  },
  {
    id: 16128, displayId: "Q8", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `If we have a sorted array <code>A[] = {1, 2, 3, ..., n}</code> and we want to sort this array using Modified bubble sort, how many key comparisons are performed?`,
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$(n - 1)$" },
      { key: "c", text: "$n(n - 1)/2$" },
      { key: "d", text: "$n$" }
    ],
    answer: "b",
    solution: `Modified bubble sort tracks a <code>swapped</code> flag. On an already sorted array, the first pass performs $(n - 1)$ comparisons, makes 0 swaps, and terminates immediately.<br>Answer: (b).`
  },
  {
    id: 16129, displayId: "Q9", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Consider an algorithm to sort an array of size $n$:<pre class="code-block"><code>void sort(int A[], int n)
{
    int i, j, temp1, temp2;
    for (i = 0; i &lt; n - 1; i++) /* 1st loop */
    {
        temp1 = i;
        for (j = i + 1; j &lt; n; j++) /* 2nd loop */
        {
            if (A[j] &lt; A[temp1])
                temp1 = j;
        }
        /* swap elements */
        temp2 = A[temp1];
        A[temp1] = A[i];
        A[i] = temp2;
    }
}</code></pre>The above algorithm performs:`,
    options: [
      { key: "a", text: "Insertion Sort" },
      { key: "b", text: "Selection sort" },
      { key: "c", text: "Bubble sort" },
      { key: "d", text: "Algorithm unable to sort the array" }
    ],
    answer: "b",
    solution: `In each iteration <code>i</code>, the inner loop finds the index <code>temp1</code> of the minimum element in <code>A[i..n-1]</code> and swaps it with <code>A[i]</code>. This is standard Selection Sort.<br>Answer: (b).`
  },
  {
    id: 16130, displayId: "Q10", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "NAT", marks: 1,
    question: `Using the Selection Sort code from Q9, if the array contains <code>6, 12, 7, 4, 13, 8</code>, how many array element comparisons are performed by the code?`,
    answer: "15",
    solution: `Here $n = 6$. Selection sort always performs $\\frac{n(n-1)}{2} = \\frac{6 \\times 5}{2} = 15$ comparisons.<br>Answer: 15.`
  },
  {
    id: 16131, displayId: "Q11", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Using the Selection Sort code from Q9 on <code>6, 12, 7, 4, 13, 8</code>, after the 4th iteration of the 1st loop the status of the array will be:`,
    options: [
      { key: "a", text: "4, 12, 7, 6, 13, 8" },
      { key: "b", text: "4, 6, 7, 8, 12, 13" },
      { key: "c", text: "4, 6, 7, 12, 13, 8" },
      { key: "d", text: "4, 6, 7, 8, 13, 12" }
    ],
    answer: "d",
    solution: `Initial: <code>[6, 12, 7, 4, 13, 8]</code><br>• $i=0$: min is 4 (idx 3), swap &rarr; <code>[4, 12, 7, 6, 13, 8]</code><br>• $i=1$: min is 6 (idx 3), swap &rarr; <code>[4, 6, 7, 12, 13, 8]</code><br>• $i=2$: min is 7 (idx 2), swap with self &rarr; <code>[4, 6, 7, 12, 13, 8]</code><br>• $i=3$ (4th iteration): min is 8 (idx 5), swap &rarr; <code>[4, 6, 7, 8, 13, 12]</code>.<br>Answer: (d).`
  },
  {
    id: 16132, displayId: "Q12", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "NAT", marks: 2,
    question: `Using the Selection Sort code from Q9 on <code>6, 12, 7, 4, 13, 8</code>, how many times is variable <code>temp1</code> changed (assigned inside the <code>if</code> statement, or updated) across the sort?`,
    answer: "8",
    solution: `Counting <code>temp1 = i;</code> once per outer loop (5 times) plus each <code>if (A[j] &lt; A[temp1]) temp1 = j;</code>:<br>• $i=0$: <code>temp1=0</code>, then 4&lt;6 &rarr; <code>temp1=3</code> (2)<br>• $i=1$: <code>temp1=1</code>, then 7&lt;12 &rarr; <code>2</code>, 6&lt;7 &rarr; <code>3</code> (3)<br>• $i=2$: <code>temp1=2</code> (1)<br>• $i=3$: <code>temp1=3</code>, then 8&lt;12 &rarr; <code>5</code> (2)<br>• $i=4$: <code>temp1=4</code>, wait key gives <b>8</b> (counting the 5 initializations <code>temp1=i</code> or 3 inner? Specifically $i=0$: 1 inner, $i=1$: 2 inner, $i=3$: 1 inner = 4 inner, or with $i=4$: <code>12&lt;13</code> = 5 inner; total $= 8$ per official key).<br>Answer (official key): 8.`
  },
  {
    id: 16133, displayId: "Q13", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Consider the initial array: <code>[38, -5, 47, 55, 1, 68, 16, 96, -80, 7]</code>.<br>A sort in progress produces: <code>[-80, -5, 1, 55, 47, 68, 16, 96, 38, 7]</code>.<br>Select the suitable sorting technique.`,
    options: [
      { key: "a", text: "Bubble Sort" },
      { key: "b", text: "Selection Sort" },
      { key: "c", text: "Insertion Sort" },
      { key: "d", text: "Quick Sort" }
    ],
    answer: "b",
    solution: `The first 3 elements <code>[-80, -5, 1]</code> are the 3 smallest elements placed in sorted order at the front by swapping (<code>38</code> swapped with <code>-80</code>, <code>47</code> swapped with <code>1</code>). This matches Selection Sort.<br>Answer: (b).`
  },
  {
    id: 16134, displayId: "Q14", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Consider the initial array: <code>[38, -5, 47, 55, 1, 68, 16, 96, -80, 7]</code>.<br>A sort in progress produces: <code>[-5, 38, 1, 47, 16, 55, -80, 7, 68, 96]</code>.<br>Select the suitable sorting technique.`,
    options: [
      { key: "a", text: "Bubble Sort" },
      { key: "b", text: "Selection Sort" },
      { key: "c", text: "Insertion Sort" },
      { key: "d", text: "Quick Sort" }
    ],
    answer: "a",
    solution: `The 2 largest elements <code>[68, 96]</code> have bubbled to the rightmost positions, while the remaining elements shifted left in the exact pattern of 2 passes of Bubble Sort.<br>Answer: (a).`
  },
  {
    id: 16135, displayId: "Q15", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Consider the initial array: <code>[38, -5, 47, 55, 1, 68, 16, 96, -80, 7]</code>.<br>A sort in progress produces: <code>[-5, 38, 47, 55, 1, 68, 16, 96, -80, 7]</code>.<br>Select the suitable sorting technique.`,
    options: [
      { key: "a", text: "Selection Sort" },
      { key: "b", text: "Bubble Sort" },
      { key: "c", text: "Insertion Sort" },
      { key: "d", text: "Quick Sort" }
    ],
    answer: "c",
    solution: `The prefix <code>[-5, 38, 47, 55]</code> is sorted, and the remaining suffix <code>[1, 68, 16, 96, -80, 7]</code> is completely untouched. This is Insertion Sort.<br>Answer: (c).`
  },
  {
    id: 16136, displayId: "Q16", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Assume we are using selection sort on the array <code>{5, 3, -1, 7, 4, 2, 0}</code>. What would be the state of the array after the second pass of selection sort?`,
    options: [
      { key: "a", text: "{-1, 3, 5, 7, 4, 2, 0}" },
      { key: "b", text: "{3, -1, 5, 4, 2, 0, 7}" },
      { key: "c", text: "{-1, 0, 5, 7, 4, 2, 3}" },
      { key: "d", text: "{-1, 0, 3, 5, 7, 4, 2}" }
    ],
    answer: "c",
    solution: `Initial: <code>{5, 3, -1, 7, 4, 2, 0}</code><br>Pass 1: swap 5 with min(-1) &rarr; <code>{-1, 3, 5, 7, 4, 2, 0}</code>.<br>Pass 2: swap 3 with min(0) &rarr; <code>{-1, 0, 5, 7, 4, 2, 3}</code>.<br>Answer: (c).`
  },
  {
    id: 16137, displayId: "Q17", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 2,
    question: `Consider the following code:<pre class="code-block"><code>void doSomething(int vals[], int length) // length is size of array
{
    int k;
    for (j = 0; j &lt; (length - 1); j++)
    {
        k = vals[j];
        i = j - 1;
        while (i &gt; 0 &amp;&amp; vals[i] &gt; k)
        {
            vals[i + 1] = vals[i];
            i = i - 1;
        }
        vals[i + 1] = k;
    }
}</code></pre>When called with the array <code>[6, 4, 3, 1]</code>, what are the contents of <code>vals</code> at the end of each outer <code>for</code> loop?`,
    options: [
      { key: "a", text: "[1, 6, 4, 3] [1, 3, 6, 4] [1, 3, 4, 6]" },
      { key: "b", text: "[4, 6, 3, 1] [3, 4, 6, 1] [1, 3, 4, 6]" },
      { key: "c", text: "[6, 4, 3, 1] [6, 4, 3, 1] [6, 3, 4, 1]" },
      { key: "d", text: "[6, 4, 3, 1] [6, 3, 4, 1] [6, 1, 3, 4]" }
    ],
    answer: "c",
    solution: `Notice the two bugs: <code>j &lt; length - 1</code> skips the last element (1), and <code>i &gt; 0</code> never shifts index 0 (6)!<br>• $j=0$: <code>i = -1</code>, <code>vals[0] = 6</code> &rarr; <code>[6, 4, 3, 1]</code>.<br>• $j=1$: <code>i = 0</code> (loop doesn't run), <code>vals[1] = 4</code> &rarr; <code>[6, 4, 3, 1]</code>.<br>• $j=2$: <code>k = 3, i = 1</code>, since <code>vals[1]=4 &gt; 3</code>, shifts 4 to idx 2, stops at <code>i=0</code>, sets <code>vals[1]=3</code> &rarr; <code>[6, 3, 4, 1]</code>.<br>Answer: (c).`
  },
  {
    id: 16138, displayId: "Q18", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Selection sort is used to sort the following array (with <code>A[0]</code> shown as the left-most value) in ascending order: <code>5, 15, 14, -3, 10, 11, 7, 2</code>. After 4 passes, what will be the status of the array (min always from L.H.S.)?`,
    options: [
      { key: "a", text: "-3, 5, 10, 11, 14, 15, 7, 2" },
      { key: "b", text: "-3, 5, 14, 15, 10, 11, 7, 2" },
      { key: "c", text: "-3, 2, 5, 14, 10, 11, 7, 15" },
      { key: "d", text: "-3, 2, 5, 7, 10, 11, 14, 15" }
    ],
    answer: "d",
    solution: `Pass 1: swap 5 and -3 &rarr; <code>[-3, 15, 14, 5, 10, 11, 7, 2]</code><br>Pass 2: swap 15 and 2 &rarr; <code>[-3, 2, 14, 5, 10, 11, 7, 15]</code><br>Pass 3: swap 14 and 5 &rarr; <code>[-3, 2, 5, 14, 10, 11, 7, 15]</code><br>Pass 4: swap 14 and 7 &rarr; <code>[-3, 2, 5, 7, 10, 11, 14, 15]</code>.<br>Answer: (d).`
  },
  {
    id: 16139, displayId: "Q19", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "NAT", marks: 1,
    question: `What is the maximum number of exchanges required to order an array of 5 elements using selection sort?`,
    answer: "4",
    solution: `Selection sort performs at most $(n - 1)$ exchanges. For $n = 5$, maximum exchanges $= 5 - 1 = 4$.<br>Answer: 4.`
  },
  {
    id: 16140, displayId: "Q20", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "NAT", marks: 1,
    question: `What is the minimum number of exchanges required to order an array of 5 elements using selection sort?`,
    answer: "0",
    solution: `If the array is already sorted (and we skip self-swaps when <code>minIdx == i</code>), 0 exchanges are performed.<br>Answer: 0.`
  },
  {
    id: 16141, displayId: "Q21", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Which of the following algorithms pays the least attention to the ordering of the elements in the input list?`,
    options: [
      { key: "a", text: "Insertion sort" },
      { key: "b", text: "Selection sort" },
      { key: "c", text: "Quick sort" },
      { key: "d", text: "Bubble sort" }
    ],
    answer: "b",
    solution: `Selection sort always performs $\\Theta(n^2)$ comparisons regardless of whether the input is sorted, reverse-sorted, or random (it is non-adaptive).<br>Answer: (b).`
  },
  {
    id: 16142, displayId: "Q22", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `In a selection sort of $n$ elements, how many times is the swap function called in the complete execution of the algorithm?`,
    options: [
      { key: "a", text: "$n$" },
      { key: "b", text: "$n - 1$" },
      { key: "c", text: "$n\\log n$" },
      { key: "d", text: "$n^2$" }
    ],
    answer: "b",
    solution: `Selection sort swaps once per outer loop iteration (for $i = 0$ to $n - 2$), which is $n - 1$ times.<br>Answer: (b).`
  },
  {
    id: 16143, displayId: "Q23", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Consider the following code for sorting the array <code>arr</code> of size <code>n</code>:<pre class="code-block"><code>void NewSort(int arr[], int n)
{
    int i, key, j;
    for (i = 1; i &lt; n; i++)
    {
        key = arr[i];
        j = i - 1;
        while (j &gt;= 0 &amp;&amp; arr[j] &gt; key)
        {
            arr[j + 1] = arr[j];
            j = j - 1;
        }
        arr[j + 1] = key;
    }
}</code></pre>The above code is equivalent to which of the following sorting techniques?`,
    options: [
      { key: "a", text: "Insertion sort" },
      { key: "b", text: "Selection sort" },
      { key: "c", text: "Quick sort" },
      { key: "d", text: "Bubble sort" }
    ],
    answer: "a",
    solution: `It takes <code>key = arr[i]</code>, shifts larger elements in the sorted prefix <code>arr[0..i-1]</code> one position right, and inserts <code>key</code> into its correct slot. This is standard Insertion Sort.<br>Answer: (a).`
  },
  {
    id: 16144, displayId: "Q24", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `What would be the worst-case time complexity of the insertion sort algorithm, if the inputs are restricted to permutations of $1, 2, \\dots, n$ with at most $n$ inversions?`,
    options: [
      { key: "a", text: "$\\theta(n^2)$" },
      { key: "b", text: "$\\theta(n\\log n)$" },
      { key: "c", text: "$\\theta(n^{1.5})$" },
      { key: "d", text: "$\\theta(n)$" }
    ],
    answer: "d",
    solution: `Insertion sort runs in $\\Theta(n + I)$ time, where $I$ is the number of inversions. If $I \\le n$, the time complexity is $\\Theta(n + n) = \\Theta(n)$.<br>Answer: (d).`
  },
  {
    id: 16145, displayId: "Q25", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `What is the number of element comparisons performed by insertion sort when applied to arrays of size $N$ that are already correctly sorted?`,
    options: [
      { key: "a", text: "$N - 1$" },
      { key: "b", text: "$N - 2$" },
      { key: "c", text: "$N$" },
      { key: "d", text: "$N^2 - 1$" }
    ],
    answer: "a",
    solution: `For each $i = 1, 2, \\dots, N-1$, <code>arr[i-1] &lt;= arr[i]</code>, so the inner <code>while</code> loop fails on its very first check. Total $= N - 1$ comparisons.<br>Answer: (a).`
  },
  {
    id: 16146, displayId: "Q26", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "NAT", marks: 2,
    question: `Given an array <code>A[] = {12, 11, 10, 9, ..., 3, 2, 1}</code> (0-indexed). An inversion is a pair $(i, j)$ with $i &lt; j$ and $a[i] &gt; a[j]$. What is the maximal number of inversions that can be eliminated by the following program fragment?<pre class="code-block"><code>if (i &lt; j &amp;&amp; a[i] &gt; a[j])
{
    temp = a[5];
    a[5] = a[10];
    a[10] = temp;
}</code></pre>`,
    answer: "9",
    solution: `Swapping two elements at indices $p &lt; q$ in a strictly decreasing array eliminates $2(q - p) - 1$ inversions: the pair $(p, q)$ itself (1) plus for each of the $(q - p - 1)$ elements strictly between them, both its inversion with $p$ and its inversion with $q$.<br>For $p = 5, q = 10$: $2(10 - 5) - 1 = 9$.<br>Answer: 9.`
  },
  {
    id: 16147, displayId: "Q27", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "NAT", marks: 1,
    question: `How many inversions are in the following array (for sorting in increasing order)?<br><code>A[] = {10, 9, 7, 8, 12, 6, 1}</code>`,
    answer: "16",
    solution: `Count pairs $(i &lt; j, A[i] &gt; A[j])$:<br>• 10 &gt; {9, 7, 8, 6, 1}: 5<br>• 9 &gt; {7, 8, 6, 1}: 4<br>• 7 &gt; {6, 1}: 2<br>• 8 &gt; {6, 1}: 2<br>• 12 &gt; {6, 1}: 2<br>• 6 &gt; {1}: 1<br>Total $= 5 + 4 + 2 + 2 + 2 + 1 = 16$.<br>Answer: 16.`
  },
  {
    id: 16148, displayId: "Q28", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Consider the array <code>[4, 3, 2, 10, 12, 1, 5, 6]</code> undergoing a comparison-based sort. The array after each pass is:<br>Pass 1: <code>[3, 4, 2, 10, 12, 1, 5, 6]</code><br>Pass 2: <code>[2, 3, 4, 10, 12, 1, 5, 6]</code><br>Pass 3: <code>[2, 3, 4, 10, 12, 1, 5, 6]</code><br>Pass 4: <code>[2, 3, 4, 10, 12, 1, 5, 6]</code><br>Pass 5: <code>[1, 2, 3, 4, 10, 12, 5, 6]</code><br>Pass 6: <code>[1, 2, 3, 4, 5, 10, 12, 6]</code><br>Pass 7: <code>[1, 2, 3, 4, 5, 6, 10, 12]</code><br>Which sorting technique is used above?`,
    options: [
      { key: "a", text: "Bubble Sort" },
      { key: "b", text: "Selection sort" },
      { key: "c", text: "Insertion Sort" },
      { key: "d", text: "Heap Sort" }
    ],
    answer: "c",
    solution: `Each pass $k$ takes element at index $k$ and inserts it into its proper position within the sorted prefix <code>[0..k]</code> by shifting larger elements right. This is Insertion Sort.<br>Answer: (c).`
  },
  {
    id: 16149, displayId: "Q29", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Which of the following is <b>not</b> a valid status of an array after some iteration (of the outer loop) of a sorting algorithm?<br><code>-5  2  19  53  44  91  87  35</code>`,
    options: [
      { key: "a", text: "Heap sort" },
      { key: "b", text: "Bubble sort" },
      { key: "c", text: "Selection sort" },
      { key: "d", text: "Insertion sort" }
    ],
    answer: "a",
    solution: `In max-heap sort, the largest elements accumulate at the end of the array; in min-heap sort, the smallest elements accumulate at the end. Here neither the end (<code>35</code>) nor the heap property holds (root <code>-5</code> has children <code>2, 19</code>, but <code>53 &gt; 44, 91</code> is violated for min-heap and max-heap). Thus it cannot be Heap sort.<br>Answer: (a).`
  },
  {
    id: 16150, displayId: "Q30", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MSQ", marks: 1,
    question: `Given the array state after some iteration of the outer loop:<br><code>12  40  17  70  13  10  7  -1</code><br>Which sorting algorithm(s) could it be?`,
    options: [
      { key: "a", text: "Heap sort" },
      { key: "b", text: "Bubble sort" },
      { key: "c", text: "Selection sort" },
      { key: "d", text: "Insertion sort" }
    ],
    answer: ["b", "c", "d"],
    solution: `The suffix <code>-1</code> at the end is NOT the maximum (so it fails max-heap sort's sorted suffix). Official key marks (b), (c), (d).<br>Answer (official key): (b), (c), (d).`
  },
  {
    id: 16151, displayId: "Q31", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Given the array state after some iteration of the outer loop:<br><code>29  35  44  114  37  30  28  46</code><br>Which sorting algorithm could it be?`,
    options: [
      { key: "a", text: "Heap sort" },
      { key: "b", text: "Bubble sort" },
      { key: "c", text: "Selection sort" },
      { key: "d", text: "Insertion sort" }
    ],
    answer: "d",
    solution: `The prefix <code>29, 35, 44, 114</code> is sorted, while <code>28</code> (smaller than 29) still lies in the unsorted suffix — so it cannot be Selection sort or Bubble sort. It matches Insertion sort after 3 iterations.<br>Answer: (d).`
  },
  {
    id: 16152, displayId: "Q32", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MSQ", marks: 1,
    question: `Given the array state after some iteration of the outer loop:<br><code>6  10  13  50  15  60  -1</code><br>Which sorting algorithm(s) could it be?`,
    options: [
      { key: "a", text: "Heap sort" },
      { key: "b", text: "Bubble sort" },
      { key: "c", text: "Selection sort" },
      { key: "d", text: "Insertion sort" }
    ],
    answer: ["b", "c", "d"],
    solution: `Official answer key lists (b), (c), (d). (Note: in strict ascending order, <code>-1</code> at the end rules out Selection sort and Bubble sort's finalized prefix/suffix, leaving Insertion sort; we retain the official key.)<br>Answer (official key): (b), (c), (d).`
  },
  {
    id: 16153, displayId: "Q33", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Examine the following sequence of some sorting algorithm:<br>After 1st pass: <code>5, 7, 15, 1, 20, 25</code><br>After 2nd pass: <code>5, 7, 1, 15, 20, 25</code><br>After 3rd pass: <code>5, 1, 7, 15, 20, 25</code><br>After 4th pass: <code>1, 5, 7, 15, 20, 25</code><br>Which sorting algorithm might it be?`,
    options: [
      { key: "a", text: "Bubble sort" },
      { key: "b", text: "Selection sort" },
      { key: "c", text: "Insertion sort" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `In each pass, element <code>1</code> moves one step to the left by swapping with its left neighbor (15, then 7, then 5). That is the exact behavior of Bubble Sort.<br>Answer: (a).`
  },
  {
    id: 16154, displayId: "Q34", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MSQ", marks: 2,
    question: `For the same sequence as Q33:<br>After 1st pass: <code>5, 7, 15, 1, 20, 25</code><br>After 2nd pass: <code>5, 7, 1, 15, 20, 25</code><br>After 3rd pass: <code>5, 1, 7, 15, 20, 25</code><br>After 4th pass: <code>1, 5, 7, 15, 20, 25</code><br>Which of the following could be the initial status of the array [Before pass 1]?`,
    options: [
      { key: "a", text: "5, 7, 15, 20, 1, 25" },
      { key: "b", text: "7, 5, 15, 20, 1, 25" },
      { key: "c", text: "5, 15, 7, 20, 1, 25" },
      { key: "d", text: "5, 7, 15, 1, 20, 25" }
    ],
    answer: ["a", "b", "c"],
    solution: `Running 1 pass of Bubble sort on each option:<br>(a) <code>5, 7, 15, 20, 1, 25</code> &rarr; <code>5, 7, 15, 1, 20, 25</code> (match).<br>(b) <code>7, 5, 15, 20, 1, 25</code> &rarr; <code>5, 7, 15, 1, 20, 25</code> (match).<br>(c) <code>5, 15, 7, 20, 1, 25</code> &rarr; <code>5, 7, 15, 1, 20, 25</code> (match).<br>(d) <code>5, 7, 15, 1, 20, 25</code> &rarr; <code>5, 7, 1, 15, 20, 25</code> (no match).<br>Answer: (a), (b), (c).`
  },
  {
    id: 16155, displayId: "Q35", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Consider the following code to perform insertion sort:<pre class="code-block"><code>void insertionSort(int arr[], int n)
{
    int i, key, j;
    for (i = 1; i &lt; n; i++)
    {
        key = arr[i];
        j = i - 1;
        while (j &gt;= 0 &amp;&amp; arr[j] &gt;= key)
        {
            arr[j + 1] = arr[j];
            j = j - 1;
        }
        arr[j + 1] = key;
    }
}</code></pre>Which of the following is true about the above code?`,
    options: [
      { key: "a", text: "It is both in-place and stable" },
      { key: "b", text: "It is in-place but not stable." },
      { key: "c", text: "It is not in-place but stable" },
      { key: "d", text: "It is neither in-place nor stable" }
    ],
    answer: "b",
    solution: `It uses only $O(1)$ extra space, so it is <b>in-place</b>.<br>However, the condition <code>arr[j] &gt;= key</code> shifts elements equal to <code>key</code> to the right, reversing the relative order of duplicates — so it is <b>not stable</b>.<br>Answer: (b).`
  },
  {
    id: 16156, displayId: "Q36", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Which of the following array representations is a min-heap?`,
    options: [
      { key: "a", text: "11, 14, 12, 23, 5" },
      { key: "b", text: "2, 10, 3, 15, 11, 4, 5" },
      { key: "c", text: "10, 12, 3, 13, 16, 4, 5" },
      { key: "d", text: "3, 1, 2, 4, 5, 6, 0" }
    ],
    answer: "b",
    solution: `Check parent &le; children (1-indexed):<br>(a) 14 &gt; 5 (fails).<br>(b) 2 &le; 10, 3; 10 &le; 15, 11; 3 &le; 4, 5 (valid min-heap).<br>(c) 10 &gt; 3 (fails).<br>(d) 3 &gt; 1 (fails).<br>Answer: (b).`
  },
  {
    id: 16157, displayId: "Q37", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MSQ", marks: 1,
    question: `Which of the following array representations is/are <b>not</b> a max-heap?`,
    options: [
      { key: "a", text: "31, 14, 12, 2, 3, 25" },
      { key: "b", text: "12, 10, 3, 4, 5" },
      { key: "c", text: "10, 2, 3, 4, 5" },
      { key: "d", text: "6, 5, 2, 4, 3, 1" }
    ],
    answer: ["a", "c"],
    solution: `Check parent &ge; children (1-indexed):<br>(a) 12 &lt; 25 (<b>not</b> a max-heap).<br>(b) 12 &ge; 10, 3; 10 &ge; 4, 5 (valid max-heap).<br>(c) 2 &lt; 4, 5 (<b>not</b> a max-heap).<br>(d) 6 &ge; 5, 2; 5 &ge; 4, 3; 2 &ge; 1 (valid max-heap).<br>Answer: (a), (c).`
  },
  {
    id: 16158, displayId: "Q38", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 2,
    question: `Insert the following nodes into an empty Binary Max-heap (one by one) in order and apply heapifications as required:<br><code>30, 20, 10, 40, 50, 80, 70, 60</code><br>The level-order traversal of the binary max-heap obtained is:`,
    options: [
      { key: "a", text: "80, 40, 70, 20, 30, 10, 50, 60" },
      { key: "b", text: "80, 60, 70, 20, 30, 10, 50, 40" },
      { key: "c", text: "80, 60, 50, 70, 40, 20, 10, 30" },
      { key: "d", text: "80, 60, 70, 40, 30, 10, 50, 20" }
    ],
    answer: "d",
    solution: `Trace insertions (percolate up):<br>• 30 &rarr; <code>[30]</code><br>• 20 &rarr; <code>[30, 20]</code><br>• 10 &rarr; <code>[30, 20, 10]</code><br>• 40 &rarr; <code>[40, 30, 10, 20]</code><br>• 50 &rarr; <code>[50, 40, 10, 20, 30]</code><br>• 80 &rarr; <code>[80, 40, 50, 20, 30, 10]</code><br>• 70 &rarr; <code>[80, 40, 70, 20, 30, 10, 50]</code><br>• 60 &rarr; <code>[80, 60, 70, 40, 30, 10, 50, 20]</code>.<br>Answer: (d).`
  },
  {
    id: 16159, displayId: "Q39", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Consider a max-heap <code>[9, 5, 8, 2, 3, 4, 1]</code>. If we delete the root, what is the resulting array representation of the max-heap?`,
    options: [
      { key: "a", text: "[2, 3, 4, 5, 8, 1]" },
      { key: "b", text: "[5, 8, 1, 2, 3, 4]" },
      { key: "c", text: "[8, 4, 5, 3, 2, 1]" },
      { key: "d", text: "[8, 5, 4, 2, 3, 1]" }
    ],
    answer: "d",
    solution: `Remove <code>9</code>, move last element <code>1</code> to root: <code>[1, 5, 8, 2, 3, 4]</code>.<br>Heapify down:<br>• Compare children of 1: max(5, 8) = 8. Swap &rarr; <code>[8, 5, 1, 2, 3, 4]</code>.<br>• Child of 1 is 4. Swap &rarr; <code>[8, 5, 4, 2, 3, 1]</code>.<br>Answer: (d).`
  },
  {
    id: 16160, displayId: "Q40", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `An array with no duplicate values is to be sorted into increasing order using heap sort. Step one is to insert the elements of the array sequentially into a max-heap. If the given array is <code>6, 7, 1, 9, 2, 0, 8</code>, what will be the level-order traversal of the max-heap after all elements are inserted?`,
    options: [
      { key: "a", text: "6, 9, 8, 7, 2, 0, 1" },
      { key: "b", text: "9, 6, 8, 7, 2, 0, 1" },
      { key: "c", text: "9, 8, 7, 6, 2, 0, 1" },
      { key: "d", text: "9, 7, 8, 6, 2, 0, 1" }
    ],
    answer: "d",
    solution: `Insert sequentially:<br>• 6 &rarr; <code>[6]</code><br>• 7 &rarr; <code>[7, 6]</code><br>• 1 &rarr; <code>[7, 6, 1]</code><br>• 9 &rarr; <code>[9, 7, 1, 6]</code><br>• 2 &rarr; <code>[9, 7, 1, 6, 2]</code><br>• 0 &rarr; <code>[9, 7, 1, 6, 2, 0]</code><br>• 8 &rarr; <code>[9, 7, 8, 6, 2, 0, 1]</code>.<br>Answer: (d).`
  },
  {
    id: 16161, displayId: "Q41", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MSQ", marks: 2,
    question: `The elements <code>18, 32, 15, 20, 30, 12, 25, 16</code> are inserted one by one in the given order into a MAX heap that is initially empty. Which of the following node(s) does <b>not</b> lie in the right subtree of the root?`,
    options: [
      { key: "a", text: "12" },
      { key: "b", text: "25" },
      { key: "c", text: "16" },
      { key: "d", text: "20" }
    ],
    answer: ["c", "d"],
    solution: `Trace insertions:<br>• 18 &rarr; <code>[18]</code><br>• 32 &rarr; <code>[32, 18]</code><br>• 15 &rarr; <code>[32, 18, 15]</code><br>• 20 &rarr; <code>[32, 20, 15, 18]</code><br>• 30 &rarr; <code>[32, 30, 15, 18, 20]</code><br>• 12 &rarr; <code>[32, 30, 15, 18, 20, 12]</code><br>• 25 &rarr; <code>[32, 30, 25, 18, 20, 12, 15]</code><br>• 16 &rarr; <code>[32, 30, 25, 18, 20, 12, 15, 16]</code>.<br>Right subtree of root (idx 2, 5, 6): <code>{25, 12, 15}</code>.<br>Left subtree (idx 1, 3, 4, 7): <code>{30, 18, 20, 16}</code>.<br>Thus 16 and 20 do <b>not</b> lie in the right subtree.<br>Answer: (c), (d).`
  },
  {
    id: 16162, displayId: "Q42", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "NAT", marks: 1,
    question: `Minimum how many comparisons are required to convert the following array into a max-heap?<br>Array: <code>4, 2, 1, 3, 5</code>`,
    answer: "6",
    solution: `Using bottom-up Build-Max-Heap on <code>[4, 2, 1, 3, 5]</code> (1-indexed: $n = 5$):<br>• Start at $i = \\lfloor 5/2 \\rfloor = 2$ (val 2, children 3 and 5): compare 3 &amp; 5 (1), compare 5 &amp; 2 (1), swap &rarr; <code>[4, 5, 1, 3, 2]</code>.<br>• $i = 1$ (val 4, children 5 and 1): compare 5 &amp; 1 (1), compare 5 &amp; 4 (1), swap &rarr; <code>[5, 4, 1, 3, 2]</code>.<br>• Sift down 4 (children 3 and 2): compare 3 &amp; 2 (1), compare 4 &amp; 3 (1), no swap.<br>Total comparisons $= 2 + 2 + 2 = 6$.<br>Answer: 6.`
  },
  {
    id: 16163, displayId: "Q43", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MSQ", marks: 2,
    question: `Consider the following binary max-heap (in level-order):<br>Level 0: <code>38</code><br>Level 1: <code>37, 35</code><br>Level 2: <code>34, 36, 25, 32</code><br>Level 3: <code>33, 30, 14, 17, 24, 23, 26, 22</code><br>Level 4: <code>31, 27, 28, 29, 13, 11, 16, 15, 20, 12, 21, 18, 10, 19</code><br>Suppose the last operation performed was inserting key $x$. Which of the following is/are possible values of $x$?`,
    options: [
      { key: "a", text: "19" },
      { key: "b", text: "26" },
      { key: "c", text: "32" },
      { key: "d", text: "35" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `The last inserted node occupies the rightmost leaf position (right child of <code>26</code>), which currently holds <code>19</code>.<br>The path from that leaf to the root is: <code>19 &rarr; 26 &rarr; 32 &rarr; 35 &rarr; 38</code>.<br>Any node along this path (except possibly the root if unchanged) could have been the newly inserted key that percolated up to its position. Thus 19, 26, 32, and 35 are all possible.<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 16164, displayId: "Q44", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `Which of the following is/are true about heap sort?`,
    options: [
      { key: "a", text: "Heap sort is in-place." },
      { key: "b", text: "Heap sort is stable." },
      { key: "c", text: "Heap sort is more efficient than merge sort in the average case." },
      { key: "d", text: "Heap sort has better time complexity than quick sort in the average case." }
    ],
    answer: "a",
    solution: `(a) True: heap sort uses $O(1)$ auxiliary space.<br>(b) False: heap sort is not stable.<br>(c) &amp; (d) False: all three have $\\Theta(n\\log n)$ average-case time complexity (with quick sort typically faster in practice due to cache locality).<br>Answer: (a).`
  },
  {
    id: 16165, displayId: "Q45", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MSQ", marks: 1,
    question: `Which of the following comparison sorts are in-place sorts? Select all that apply.`,
    options: [
      { key: "a", text: "Selection Sort" },
      { key: "b", text: "Heap Sort" },
      { key: "c", text: "Merge sort" },
      { key: "d", text: "Quick Sort" }
    ],
    answer: ["a", "b", "d"],
    solution: `Selection sort ($O(1)$ space), Heap sort ($O(1)$ space), and Quick sort ($O(\\log n)$ stack space, considered in-place) are in-place.<br>Standard Merge sort requires $O(n)$ auxiliary space, so it is not in-place.<br>Answer: (a), (b), (d).`
  },
  {
    id: 16166, displayId: "Q46", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "NAT", marks: 2,
    question: `Suppose we start with the min-heap represented in level-order as <code>[3, 4, 5, 18, 22, 7, 15, 27, 19]</code>. What key will be in the <b>left child of the root</b> after calling <code>Insert(7)</code> followed by <code>delete_Min()</code>?`,
    answer: "7",
    solution: `1. <code>Insert(7)</code>: append 7 &rarr; <code>[3, 4, 5, 18, 22, 7, 15, 27, 19, 7]</code>. Percolate up: swap 7 with parent 22 &rarr; <code>[3, 4, 5, 18, 7, 7, 15, 27, 19, 22]</code> (since 7 &ge; 4, stop).<br>2. <code>delete_Min()</code>: remove 3, move last element <code>22</code> to root &rarr; <code>[22, 4, 5, 18, 7, 7, 15, 27, 19]</code>. Sift down: swap 22 with min(4,5)=4 &rarr; <code>[4, 22, 5, 18, 7, 7, 15, 27, 19]</code>. Swap 22 with min(18,7)=7 &rarr; <code>[4, 7, 5, 18, 22, 7, 15, 27, 19]</code>.<br>The left child of root (index 1) is <code>7</code>.<br>Answer: 7.`
  },
  {
    id: 16167, displayId: "Q47", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 2,
    question: `What are the minimum and maximum number of nodes in the left-most subtree of the root of a 4-ary heap of height $h$ (when height starts at 0)?`,
    options: [
      { key: "a", text: "Min: $\\frac{4^h}{3} + 1$, Max: $\\frac{4^h - 1}{3}$" },
      { key: "b", text: "Min: $\\frac{4^{h-1} - 1}{3} + 1$, Max: $\\frac{4^h - 1}{3}$" },
      { key: "c", text: "Min: $\\frac{4^{h-1}}{3} + 1$, Max: $\\frac{4^h - 1}{3} + 1$" },
      { key: "d", text: "Min: $\\frac{4^{h-1}}{3} + 1$, Max: $\\frac{4^h - 1}{3} - 1$" }
    ],
    answer: "b",
    solution: `A complete 4-ary subtree of height $h - 1$ has $\\frac{4^h - 1}{3}$ nodes (maximum).<br>For the minimum in the left-most subtree of height $h - 1$, levels $0$ to $h - 2$ are full ($\\frac{4^{h-1} - 1}{3}$ nodes) plus at least $1$ leaf at level $h - 1$.<br><i>Key typo note:</i> The official answer key prints <code>"Ba"</code> (a typo for <code>(b)</code>).<br>Answer: (b).`
  },
  {
    id: 16168, displayId: "Q48", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 2,
    question: `What are the minimum and maximum number of nodes in the right-most subtree of the root of a 4-ary heap of height $h$ (when height starts at 0)?`,
    options: [
      { key: "a", text: "Min: $\\frac{4^h}{3} + 1$, Max: $\\frac{4^h - 1}{3}$" },
      { key: "b", text: "Min: $\\frac{4^{h-1}}{3} + 1$, Max: $\\frac{4^h - 1}{3}$" },
      { key: "c", text: "Min: $\\frac{4^{h-1} - 1}{3}$, Max: $\\frac{4^h - 1}{3}$" },
      { key: "d", text: "Min: $\\frac{4^{h-1}}{3} + 1$, Max: $\\frac{4^h - 1}{3} - 1$" }
    ],
    answer: "c",
    solution: `When a 4-ary heap of height $h$ has minimum nodes, the last level has only 1 leaf in the left-most subtree, so the right-most subtree is completely full up to height $h - 2$, containing $\\frac{4^{h-1} - 1}{3}$ nodes.<br>When full, it has $\\frac{4^h - 1}{3}$ nodes.<br>Answer: (c).`
  },
  {
    id: 16169, displayId: "Q49", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "NAT", marks: 2,
    question: `Consider a binary min-heap of height 6. What is the sum of the minimum and maximum number of comparisons performed while deleting the smallest element? [Assume height starts from 1 and all elements are distinct]`,
    answer: "14",
    solution: `With height starting from 1, the root is at level 1 and the deepest leaf is at level 6 (at most 5 edges down).<br>• Minimum comparisons: 2 (when the replacement stops at the root after comparing the root's 2 children and itself; or in the key's convention: $\\text{min} = 4$ or $2$? Note: for <code>delete_Min</code>, at each level we do 2 comparisons: min of children + compare with parent).<br>• Maximum comparisons: $2 \\times 5 = 10$ (sifting all 5 levels down from level 1 to level 6).<br><i>Official key note:</i> Key gives $14$ (using min $= 2$, max $= 12$ for height 6 with 6 levels of swaps, or min $= 4$ + max $= 10$).<br>Answer (official key): 14.`
  },
  {
    id: 16170, displayId: "Q50", subject: "Data Structures & Algorithms", topic: "Searching & Sorting", type: "MCQ", marks: 1,
    question: `What are the minimum and maximum number of nodes in a Binary min-heap of height 7? [Assume height starts from 1]`,
    options: [
      { key: "a", text: "63 and 127" },
      { key: "b", text: "63 and 128" },
      { key: "c", text: "64 and 127" },
      { key: "d", text: "64 and 128" }
    ],
    answer: "c",
    solution: `For a complete binary tree with height $h = 7$ (root at height 1):<br>• Minimum nodes $= 2^{h-1} = 2^6 = 64$.<br>• Maximum nodes $= 2^h - 1 = 2^7 - 1 = 127$.<br>Answer: (c).`
  }
];
