window.C_PART3 = [
  {
    id: 7081,
    displayId: "Q81",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 2,
    question: `Consider the following C Code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    char *s[]={"sunday","monday","tuesday","wednesday","thursday","friday","saturday"};
    char **ptr[] = {s+3, s+2, s+1, s, s+6, s+5, s+4};
    char ***p;
    p = ptr;
    p+1;
    printf("%c", *(*(*++p+1))+3);
    printf("%c", *(*(s+2)+2));
    printf("%c", *(*(*ptr+3)+1));
    printf("%c", *(*(s+1))-1);
    return 0;
}</code></pre>What is the output of above C code?`,
    options: [
      { key: "a", text: "zeal" },
      { key: "b", text: "weal" },
      { key: "c", text: "zeel" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `• <code>p+1;</code> has no effect.<br>• <code>++p</code> points to <code>ptr[1] = s+2</code>; <code>*++p + 1 = s+3</code> → <code>"wednesday"</code>; <code>'w' + 3 = 'z'</code>.<br>• <code>*(*(s+2)+2)</code> = 3rd char of <code>"tuesday"</code> = <code>'e'</code>.<br>• <code>*(*(*ptr+3)+1)</code> = <code>*(*(s+6)+1)</code> = 2nd char of <code>"saturday"</code> = <code>'a'</code>.<br>• <code>*(*(s+1))-1 = 'm' - 1 = 'l'</code>.<br>Output: <b>zeal</b>.`
  },
  {
    id: 7082,
    displayId: "Q82",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C Code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    short a[3][2]={3,6,9,12,15,18};
    printf("%d %d", *(a+1)[1], **(a+2));
    return 0;
}</code></pre>What is the output of above C code?`,
    options: [
      { key: "a", text: "15, 9" },
      { key: "b", text: "15, 15" },
      { key: "c", text: "9, 15" },
      { key: "d", text: "6, 18" }
    ],
    answer: "b",
    solution: `<code>*(a+1)[1]</code> parses as <code>*((a+1)[1]) = *(a[2]) = 15</code>. And <code>**(a+2) = a[2][0] = 15</code>.`
  },
  {
    id: 7083,
    displayId: "Q83",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `What is the output of the following C code?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main()
{
    int a[5] = {1,2,3,4,5};
    int *ptr = (int*)(&amp;a+1);
    printf("%d %d", *(a+1), *(ptr-1));
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "2 5" },
      { key: "b", text: "Garbage Value" },
      { key: "c", text: "Compiler Error" },
      { key: "d", text: "Segmentation Fault" }
    ],
    answer: "a",
    solution: `<code>*(a + 1) = a[1] = 2</code>. <code>&amp;a + 1</code> points just past <code>a[4]</code>, so <code>*(ptr - 1) = a[4] = 5</code>.`
  },
  {
    id: 7084,
    displayId: "Q84",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 2,
    question: `What is the output of the following c code:<pre class="code-block"><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
int main(void)
{
    int i;
    int *ptr = (int *) malloc(5 * sizeof(int));
    for (i=0; i&lt;5; i++)
        *(ptr + i) = i;

    printf("%d ", *ptr++);
    printf("%d ", (*ptr)++);
    printf("%d ", *ptr);
    printf("%d ", *++ptr);
    printf("%d ", ++*ptr);
}</code></pre>`,
    options: [
      { key: "a", text: "Compiler Error" },
      { key: "b", text: "0 1 2 2 3" },
      { key: "c", text: "0 1 2 3 4" },
      { key: "d", text: "1 2 3 4 5" }
    ],
    answer: "b",
    solution: `Array initialized to <code>{0, 1, 2, 3, 4}</code>.<br>• <code>*ptr++</code> prints <code>0</code>, moves to index 1.<br>• <code>(*ptr)++</code> prints <code>1</code>, increments <code>a[1]</code> to <code>2</code>.<br>• <code>*ptr</code> prints <code>2</code>.<br>• <code>*++ptr</code> moves to index 2, prints <code>2</code>.<br>• <code>++*ptr</code> increments <code>a[2]</code> to <code>3</code>, prints <code>3</code>.<br>Output: <code>0 1 2 2 3</code>.`
  },
  {
    id: 7085,
    displayId: "Q85",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 2,
    question: `In the context of the below program snippet, pick the best answer.<pre class="code-block"><code>#include&lt;stdio.h&gt;
int arr[10][10][10];
int main()
{
    arr[5][5][5] = 123;
    printf("%d", arr[5][5][5]);           // 1
    printf("%d", *(*(*(arr+5)+5)+5));     // 2
    printf("%d", (*(*(arr+5)+5))[5]);     // 3
    printf("%d", *((*(arr+5))[5]+5));     // 4
    return 0;
}</code></pre>Which of the given printf statement(s) would be able to print <code>arr[5][5][5]</code>?`,
    options: [
      { key: "a", text: "Both (1) and (2) would compile and both would print 123." },
      { key: "b", text: "Only (1), (2) and (3) would compile and all three would print 123." },
      { key: "c", text: "All (1), (2), (3) and (4) would compile but only (1) and (2) would print 123." },
      { key: "d", text: "All (1), (2), (3) and (4) would compile and all would print 123." }
    ],
    answer: "d",
    solution: `In C, <code>x[i]</code> is defined as <code>*(x + i)</code>. Therefore all four expressions are identically equivalent to <code>arr[5][5][5]</code> and print <code>123</code>.`
  },
  {
    id: 7086,
    displayId: "Q86",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `Which of the following defines a variable <code>a</code> as an array of pointers to integers?`,
    options: [
      { key: "a", text: "int *b[10], a[10];" },
      { key: "b", text: "int *b, a[10];" },
      { key: "c", text: "int b, *a[10];" },
      { key: "d", text: "int b, (*a)[10];" }
    ],
    answer: "d",
    solution: `Standard C syntax for an array of 10 pointers to <code>int</code> is <code>int *a[10]</code> (option <b>c</b>). <i>Note: the printed answer key lists <b>(d)</b>, which actually declares a pointer to an array of 10 ints.</i>`
  },
  {
    id: 7087,
    displayId: "Q87",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 2,
    question: `What will be output of following program?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    static char *s[] = {"black", "white", "pink", "violet"};
    char **ptr[] = {s+3, s+2, s+1, s}, ***p;
    p = ptr;
    p++;
    printf("%s", *(*p+1));
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "ink" },
      { key: "b", text: "violet" },
      { key: "c", text: "black" },
      { key: "d", text: "compilation error" }
    ],
    answer: "b",
    solution: `<code>p</code> starts at <code>ptr[0]</code>. After <code>p++</code>, <code>p</code> points to <code>ptr[1] = s+2</code>. Then <code>*p + 1 = s + 3</code>, and dereferencing yields <code>s[3] = "violet"</code>.`
  },
  {
    id: 7088,
    displayId: "Q88",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "NAT",
    marks: 1,
    question: `What would be the last value printed by this program?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int x = 10;
int main()
{
    int *ptr;
    ptr = &amp;x;
    printf(" x = %d\\n", x);
    *ptr *= 5;
    printf(" x = %d\\n", x);
    (*ptr)++;
    printf(" x = %d\\n", x);
    return 0;
}</code></pre>`,
    answer: "51",
    solution: `<code>x = 10</code> → <code>*ptr *= 5</code> makes <code>x = 50</code> → <code>(*ptr)++</code> makes <code>x = 51</code>.`
  },
  {
    id: 7089,
    displayId: "Q89",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `What is the output of the following program?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main()
{
    int arr[] = {1, 2, 3, 8, 9};
    int *p = arr+4;
    --*p;
    p -= 2;
    printf("%d", *p+1);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "8" },
      { key: "b", text: "9" },
      { key: "c", text: "4" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `<code>p</code> points to <code>arr[4]</code> (9). <code>--*p</code> sets <code>arr[4] = 8</code>. <code>p -= 2</code> moves <code>p</code> to <code>arr[2]</code> (3). <code>*p + 1 = 3 + 1 = 4</code>.`
  },
  {
    id: 7090,
    displayId: "Q90",
    subject: "C Programming",
    topic: "Arrays & Strings",
    type: "MCQ",
    marks: 1,
    question: `Consider the following code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int a[][3] = {1, 2, 3, 4, 5, 6, 7, 8, 9};
    printf("%d", *(a[1]+0));
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "4" },
      { key: "c", text: "2" },
      { key: "d", text: "5" }
    ],
    answer: "b",
    solution: `Row 1 of <code>a</code> is <code>{4, 5, 6}</code>. So <code>*(a[1] + 0) = a[1][0] = 4</code>.`
  },
  {
    id: 7091,
    displayId: "Q91",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C Code:<pre class="code-block"><code>#include &lt;stdio.h&gt;
void main()
{
    int a[5] = {10,20,30,40,50};
    int *ptr;
    ptr = a;
    printf("%u ", *++ptr + 3);
    printf("%u ", *(ptr--+ 2) + 5);
    printf("%u ", *(ptr+3)-10);
}</code></pre>What is the output of above C code?`,
    options: [
      { key: "a", text: "23, 35, 30" },
      { key: "b", text: "14, 45, 30" },
      { key: "c", text: "23, 45, 30" },
      { key: "d", text: "14, 35, 30" }
    ],
    answer: "c",
    solution: `• <code>*++ptr + 3</code>: <code>ptr</code> moves to index 1 (<code>20</code>) → <code>20 + 3 = 23</code>.<br>• <code>*(ptr-- + 2) + 5</code>: reads index <code>1+2=3</code> (<code>40</code>) → <code>40 + 5 = 45</code>; then <code>ptr</code> moves back to index 0.<br>• <code>*(ptr + 3) - 10</code>: reads index 3 (<code>40</code>) → <code>40 - 10 = 30</code>.<br>Output: <code>23, 45, 30</code>.`
  },
  {
    id: 7092,
    displayId: "Q92",
    subject: "C Programming",
    topic: "Arrays & Strings",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C Code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int a[5][2] = {{1, 2},{3, 4},{5, 6},{7, 8},{9, 10}};
    int i, j;
    for(j=0; j&lt;=4; j++)
        printf("%d ", *(*(a)+j));
}</code></pre>What is the output of above C code?`,
    options: [
      { key: "a", text: "1, 3, 5, 7, 9" },
      { key: "b", text: "2, 4, 6, 8, 10" },
      { key: "c", text: "1, 2, 3, 4, 5" },
      { key: "d", text: "1, 2, 3, 4, 5, 6, 7, 8, 9, 10" }
    ],
    answer: "c",
    solution: `<code>*(a)</code> decays to a pointer to the first element <code>&amp;a[0][0]</code>. Because 2D arrays are stored contiguously in row-major order, <code>*(*(a) + j)</code> prints the first 5 integers: <code>1, 2, 3, 4, 5</code>.`
  },
  {
    id: 7093,
    displayId: "Q93",
    subject: "C Programming",
    topic: "Arrays & Strings",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following program?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main(void)
{
    int x[2][3]={1,2,3,4,5,6};
    printf("%d", *(*(1+x)+1));
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "5" },
      { key: "b", text: "6" },
      { key: "c", text: "7" },
      { key: "d", text: "8" }
    ],
    answer: "a",
    solution: `<code>*(*(1 + x) + 1)</code> is <code>x[1][1] = 5</code>.`
  },
  {
    id: 7094,
    displayId: "Q94",
    subject: "C Programming",
    topic: "Arrays & Strings",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C Code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
#include&lt;string.h&gt;
void main()
{
    char p[20];
    char *s = "GATEATZEAL";
    int l = strlen(s);
    int i;
    for (i = 0; i&lt;=l; i++)
        p[i] = *(s + --l - i);
    printf("%s", p);
}</code></pre>What is the output of above C code?`,
    options: [
      { key: "a", text: "LEAZTAETAG" },
      { key: "b", text: "LETEA" },
      { key: "c", text: "AZATG" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `Because <code>l</code> is decremented inside the loop while <code>i</code> is incremented, the index <code>--l - i</code> steps down by 2 each time: <code>9, 7, 5, 3, 1</code>! Characters at those indices of <code>"GATEATZEAL"</code> are <code>L, E, T, E, A</code> → <b>LETEA</b>.`
  },
  {
    id: 7095,
    displayId: "Q95",
    subject: "C Programming",
    topic: "Arrays & Strings",
    type: "MCQ",
    marks: 1,
    question: `What is the output of above C code?<pre class="code-block"><code>#include&lt;stdio.h&gt;
#include&lt;string.h&gt;
int main()
{
    char *str = "abc";
    int i;
    for(i = 0; i &lt; strlen(str); i++)
        printf("%s", str++);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "abcbc" },
      { key: "b", text: "bcabc" },
      { key: "c", text: "abc" },
      { key: "d", text: "cba" }
    ],
    answer: "a",
    solution: `• <code>i = 0</code>: <code>strlen("abc") = 3 &gt; 0</code> → prints <code>"abc"</code>, <code>str</code> becomes <code>"bc"</code>.<br>• <code>i = 1</code>: <code>strlen("bc") = 2 &gt; 1</code> → prints <code>"bc"</code>, <code>str</code> becomes <code>"c"</code>.<br>• <code>i = 2</code>: <code>strlen("c") = 1</code> (not <code>&gt; 2</code>) → stop.<br>Output: <code>abcbc</code>.`
  },
  {
    id: 7096,
    displayId: "Q96",
    subject: "C Programming",
    topic: "Control Flow & Loops",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C Code:<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main()
{
    int x;
    x = 0;
    do {
        printf("Hello world!\\n");
    } while ( x != 0 );
}</code></pre>What is the output of above C code?`,
    options: [
      { key: "a", text: "Hello world" },
      { key: "b", text: "No output" },
      { key: "c", text: "Compilation Error" },
      { key: "d", text: "Run time Error." }
    ],
    answer: "a",
    solution: `A <code>do-while</code> loop always executes its body at least once before checking the condition.`
  },
  {
    id: 7097,
    displayId: "Q97",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C Code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    /* assume array begins at location 1002
       and the size of integer is 2 bytes */
    int a[][4] = {1,2,3,4,5,6,7,8,9,10,11,12};
    printf("%u, %u, %u", a[0]+1, *(a[0]+1), *(*(a+0)+1));
    return 0;
}</code></pre>What is the output of above C code?`,
    options: [
      { key: "a", text: "2, 2, 2" },
      { key: "b", text: "Garbage value, 2, 2" },
      { key: "c", text: "1004, 2, 2" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `<code>a[0] + 1</code> is the address of <code>a[0][1]</code> = <code>1002 + 2 = 1004</code>. Both <code>*(a[0]+1)</code> and <code>*(*(a+0)+1)</code> give <code>a[0][1] = 2</code>.`
  },
  {
    id: 7098,
    displayId: "Q98",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `What is the output of the following program?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int a = 200;
int main()
{
    float a=345, b=0, c=24;
    float *p=&amp;a;
    float **q=&amp;p;
    a=200;
    printf("%.2f", **(q));
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "200" },
      { key: "b", text: "200.00" },
      { key: "c", text: "Compiler error" },
      { key: "d", text: "runs time error" }
    ],
    answer: "b",
    solution: `<code>**q</code> equals local float <code>a = 200.0</code>, formatted with <code>%.2f</code> as <code>200.00</code>.`
  },
  {
    id: 7099,
    displayId: "Q99",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "NAT",
    marks: 2,
    question: `Consider the following C Code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    /* assume array begins at location 1002
       and the size of integer is 2 bytes */
    int a[3][2][4]={{1,2,3,4,5,6,7,8},{9,1,1,2,2,1,4,7},{6,7,8,9,0,0,0,0}};
    printf("%d", *(*(*a+2)+1)+3);
    return 0;
}</code></pre>What is the output of above C code?`,
    answer: "4",
    solution: `Note the placement of <code>+3</code> is outside the outer dereference! <code>*(*(*a+2)+1)</code> = <code>a[0][2][1]</code> = <code>a[1][0][1] = 1</code> (contiguous layout). Adding <code>3</code> gives <code>1 + 3 = 4</code>.`
  },
  {
    id: 7100,
    displayId: "Q100",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 2,
    question: `Consider the following C Code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    char *s[] = {"Red", "Blue", "Green", "Violet"};
    char *ptr[] = {s+3, s+2, s+1, s};
    char ***p = ptr;
    printf("%s", **++p);
    printf("%s", *p[-1]+2);
    printf("%s", p[-1][-2]+1);
    return 0;
}</code></pre>What is the output of above C code?`,
    options: [
      { key: "a", text: "Greenletlue" },
      { key: "b", text: "Violetletlue" },
      { key: "c", text: "Greenoletlue" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `• <code>**++p</code>: <code>p</code> moves to <code>ptr[1] = s+2</code> → prints <code>"Green"</code>.<br>• <code>*p[-1] + 2</code>: <code>p[-1] = ptr[0] = s+3</code> (<code>"Violet"</code>) + 2 → <code>"olet"</code>.<br>• <code>p[-1][-2] + 1</code>: <code>s[3-2] = s[1]</code> (<code>"Blue"</code>) + 1 → <code>"lue"</code>.<br>Output: <code>Greenoletlue</code>.`
  },
  {
    id: 7101,
    displayId: "Q101",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following program?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main()
{
    char a[4] = { 'B', 'C', 'D', 'E' };
    char* ppp = &amp;a[0];
    *ppp++;
    printf("%d ", *++ppp + *ppp);
}</code></pre>`,
    options: [
      { key: "a", text: "133" },
      { key: "b", text: "131" },
      { key: "c", text: "130" },
      { key: "d", text: "136" }
    ],
    answer: "d",
    solution: `<code>*ppp++</code> moves <code>ppp</code> to <code>'C'</code>. Then <code>*++ppp</code> moves it to <code>'D'</code> (ASCII 68). Key evaluates <code>'D' + 'D' = 68 + 68 = 136</code>.`
  },
  {
    id: 7102,
    displayId: "Q102",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C Code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int a[3][2][2] = {1,2,3,4,5,6,7,8,9,10,11,12};
    int *ptr1, *ptr2;
    ptr1 = &amp;a[2][0][1];
    ptr2 = (int*)a;
    printf("%d, %d ", *ptr1, *ptr2);
    return 0;
}</code></pre>What is the output of the above C code?`,
    options: [
      { key: "a", text: "1, 10" },
      { key: "b", text: "10, 1" },
      { key: "c", text: "8, 10" },
      { key: "d", text: "both a and b possible" }
    ],
    answer: "b",
    solution: `Block 2 is <code>{{9,10},{11,12}}</code>, so <code>a[2][0][1] = 10</code>. <code>*ptr2 = a[0][0][0] = 1</code>. Output: <code>10, 1</code>.`
  },
  {
    id: 7103,
    displayId: "Q103",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 2,
    question: `Consider the following C Code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int a[][2] = {1, 2, 3, 4};
    int i, j;
    int *p[] = {a, a+1, a+2};
    for(i=0; i&lt;2; i++)
        for(j=0; j&lt;2; j++)
            printf("%d, %d, %d, %d\\n", *(*(p+i)+j), *(*(j+p)+i), *(*(i+p)+j), *(*(p+j)+i));
    return 0;
}</code></pre>What is the output of above C code?`,
    options: [
      { key: "a", text: "1, 1, 1, 1 / 2, 3, 2, 3 / 3, 2, 3, 2 / 4, 4, 4, 4" },
      { key: "b", text: "1, 2, 1, 2 / 2, 3, 2, 3 / 3, 4, 3, 4 / 4, 2, 4, 2" },
      { key: "c", text: "1, 1, 1, 1 / 2, 2, 2, 2 / 2, 2, 2, 2 / 3, 3, 3, 3" },
      { key: "d", text: "1, 2, 3, 4 / 2, 3, 4, 1 / 3, 4, 1, 2 / 4, 1, 2, 3" }
    ],
    answer: "a",
    solution: `Notice <code>p[i][j] = a[i][j]</code> and <code>p[j][i] = a[j][i]</code>. So each row prints <code>a[i][j], a[j][i], a[i][j], a[j][i]</code>, matching option <b>(a)</b>.`
  },
  {
    id: 7104,
    displayId: "Q104",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "NAT",
    marks: 1,
    question: `Consider the following C Code:<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main()
{
    int array[3] = {4,9,3};
    int *ptr1,*ptr2,*ptrs[3];
    ptr1 = &amp;array[2];
    ptr2 = &amp;array[0];
    ptrs[0]=ptr1;
    ptrs[1]=ptr2;
    ptrs[2]=&amp;array[1];
    printf("%d%d%d", *ptrs[0], *ptrs[1], *ptrs[2]);
    return 0;
}</code></pre>What is the output of the above C code?`,
    answer: "349",
    solution: `<code>*ptrs[0] = array[2] = 3</code>, <code>*ptrs[1] = array[0] = 4</code>, <code>*ptrs[2] = array[1] = 9</code>. Output: <code>349</code>.`
  },
  {
    id: 7105,
    displayId: "Q105",
    subject: "C Programming",
    topic: "Structures, Unions & Enums",
    type: "MCQ",
    marks: 1,
    question: `What is the output of the C code?<pre class="code-block"><code>#include&lt;stdio.h&gt;
struct p
{
    int x;
    char y;
};
int main()
{
    struct p p1[] = {1, 92, 3, 94, 5, 96};
    struct p *ptr1 = p1;
    int x = (sizeof(p1) / 3);
    printf("%d\\t", x);
    if (x == sizeof(int) + sizeof(char))
        printf("%d\\n", ptr1-&gt;x);
    else
        printf("false");
}</code></pre>`,
    options: [
      { key: "a", text: "Compile time error" },
      { key: "b", text: "8" },
      { key: "c", text: "Undefined behaviour" },
      { key: "d", text: "8 false" }
    ],
    answer: "d",
    solution: `Due to struct padding, <code>sizeof(struct p) = 8</code> (4 + 1 + 3 padding). So <code>x = 24 / 3 = 8</code>, which is not equal to <code>4 + 1 = 5</code>. Output: <code>8 false</code>.`
  },
  {
    id: 7106,
    displayId: "Q106",
    subject: "C Programming",
    topic: "Structures, Unions & Enums",
    type: "MCQ",
    marks: 2,
    question: `Consider the following C code:<pre class="code-block"><code>int main()
{
    struct value
    {
        int Gate1:1;
        int Gate2:4;
        int Gate3:4;
    } Zeal={1, 2, 13};
    printf("%d, %d, %d\\n", Zeal.Gate1, Zeal.Gate2, Zeal.Gate3);
    return 0;
}</code></pre>What is the output of the C code?`,
    options: [
      { key: "a", text: "1, 2, 13" },
      { key: "b", text: "1, 4, 4" },
      { key: "c", text: "-1, 2, -3" },
      { key: "d", text: "-1, -2, -13" }
    ],
    answer: "c",
    solution: `Signed bit-fields use two's complement:<br>• <code>Gate1</code> (1 bit): <code>1₂ = -1</code>.<br>• <code>Gate2</code> (4 bits): <code>0010₂ = 2</code>.<br>• <code>Gate3</code> (4 bits): <code>13 = 1101₂ = -3</code>.<br>Output: <code>-1, 2, -3</code>.`
  },
  {
    id: 7107,
    displayId: "Q107",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "NAT",
    marks: 1,
    question: `Consider the following C Code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    static int GATE[]={100,200,300,400,500};
    static int *p[] = {GATE+2, GATE, GATE+3, GATE+4, GATE+1};
    int **ptr = p;
    ptr++;
    printf("%d", **ptr);
    return 0;
}</code></pre>What is the output of the above C code? <em>(Booklet key value)</em>`,
    answer: "500",
    solution: `Booklet answer key lists <b>500</b> (note: in the printed snippet <code>p</code> is missing <code>[]</code> and <code>printf</code> prints <code>*ptr</code>; with <code>**ptr</code> after <code>ptr++</code> it would access <code>GATE[0] = 100</code>).`
  },
  {
    id: 7108,
    displayId: "Q108",
    subject: "C Programming",
    topic: "Structures, Unions & Enums",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C code:<pre class="code-block"><code>#include &lt;stdio.h&gt;
struct p
{
    int x;
    int y;
};
int main()
{
    struct p p1[] = {1, 2, 3, 4, 5, 6};
    struct p *ptr1 = p1;
    printf("%d %d\\n", ptr1-&gt;x, (ptr1 + 2)-&gt;x);
}</code></pre>What is the output of the C code?`,
    options: [
      { key: "a", text: "1 5" },
      { key: "b", text: "1 3" },
      { key: "c", text: "Compile time error" },
      { key: "d", text: "1 4" }
    ],
    answer: "a",
    solution: `<code>p1[0] = {1, 2}</code>, <code>p1[1] = {3, 4}</code>, <code>p1[2] = {5, 6}</code>. So <code>ptr1-&gt;x = 1</code> and <code>(ptr1 + 2)-&gt;x = 5</code>.`
  },
  {
    id: 7109,
    displayId: "Q109",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 2,
    question: `What will be the output of following C program?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main(){
    int (*a)[5];
    int arr[3][5]={ {10,65,30,40,50},{10,20,30,40,50} };
    a = arr;
    ++a;
    char *ptr = (char*)*a;
    ++a;
    printf("%d %d %d", **a, *arr[1], *ptr);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "0 10 10" },
      { key: "b", text: "0 30 30" },
      { key: "c", text: "0 40 50" },
      { key: "d", text: "0 10 20" }
    ],
    answer: "a",
    solution: `<code>a</code> is incremented twice to row 2 (uninitialized → zero-filled, so <code>**a = 0</code>). <code>*arr[1] = 10</code>. On little-endian systems, the first byte of <code>10</code> is <code>10</code>, so <code>*ptr = 10</code>. Output: <code>0 10 10</code>.`
  },
  {
    id: 7110,
    displayId: "Q110",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C Code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
void main()
{
    char s[20] = "GATECSIT2019";
    char *p = s;
    printf("%s", p + *(p+6) - *(p+1));
}</code></pre>What is the output of above C code?`,
    options: [
      { key: "a", text: "GATECSIT2019" },
      { key: "b", text: "TECSIT2019" },
      { key: "c", text: "CSIT2019" },
      { key: "d", text: "2019" }
    ],
    answer: "d",
    solution: `<code>*(p+6) = 'I'</code> (ASCII 73), <code>*(p+1) = 'A'</code> (ASCII 65). Difference $= 73 - 65 = 8$. <code>p + 8</code> points to <code>"2019"</code>.`
  },
  {
    id: 7111,
    displayId: "Q111",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C Code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int ary[2][2][3] =
    {
        {{1,2,3},{4,5,6}},
        {{7,8,9},{10,11,12}}
    };
    int *p;
    p = &amp;ary;
    printf("%d %d", *p, *p+11);
    return 0;
}</code></pre>What is the output of above C code?`,
    options: [
      { key: "a", text: "2 4" },
      { key: "b", text: "1 11" },
      { key: "c", text: "1 12" },
      { key: "d", text: "2 11" }
    ],
    answer: "c",
    solution: `<code>*p = 1</code>, and <code>*p + 11 = 1 + 11 = 12</code>.`
  },
  {
    id: 7112,
    displayId: "Q112",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C Code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    void *p;
    char i=74, *j="ZEAL";
    int k=65;
    p=&amp;i;
    printf("%c", *(char*)p);
    p=&amp;k;
    printf("%c", *(int*)p);
    p=j;
    printf("%s", (char*)p+2);
    return 0;
}</code></pre>What is the output of the above C code?`,
    options: [
      { key: "a", text: "ZEAL" },
      { key: "b", text: "Z65L" },
      { key: "c", text: "ZAAL" },
      { key: "d", text: "JAAL" }
    ],
    answer: "d",
    solution: `• ASCII <code>74</code> is <code>'J'</code>.<br>• ASCII <code>65</code> is <code>'A'</code>.<br>• <code>(char*)j + 2</code> points to <code>"AL"</code>.<br>Output: <b>JAAL</b>.`
  }
];
