window.C_PART2 = [
  {
    id: 7041,
    displayId: "Q41",
    subject: "C Programming",
    topic: "Arrays & Strings",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following C program?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main()
{
    int ary[][2][3] =
    {
        {{1,2,3},{4,5,6}},
        {{7,8,9},{10,11,12}}
    };
    printf("%d %d", ary[0][0][0], ary[1][1][1]);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "1 12" },
      { key: "b", text: "1 10" },
      { key: "c", text: "1 11" },
      { key: "d", text: "4 12" }
    ],
    answer: "c",
    solution: `<code>ary[0][0][0] = 1</code> and <code>ary[1][1][1] = 11</code> (second 2D block, second row <code>{10,11,12}</code>, index 1).`
  },
  {
    id: 7042,
    displayId: "Q42",
    subject: "C Programming",
    topic: "Functions, Scope & Recursion",
    type: "MCQ",
    marks: 1,
    question: `Consider the following code:<pre class="code-block"><code>#include &lt;stdio.h&gt;
void fun()
{
    int i = 10;
    printf("%d", i);
}
int main ()
{
    fun;
    printf("12");
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "10 12" },
      { key: "b", text: "12" },
      { key: "c", text: "Compiler Error" },
      { key: "d", text: "10" }
    ],
    answer: "b",
    solution: `<code>fun;</code> merely evaluates the function address and discards it without calling <code>fun()</code>! So only <code>12</code> is printed.`
  },
  {
    id: 7043,
    displayId: "Q43",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "NAT",
    marks: 1,
    question: `What will be output when you will execute following c code?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int a=3,b=2,c;
    a=a==b==0;
    switch(1)
    {
        case 1: a=a+10;
        break;
        default:
        break;
    }
    c = sizeof(a++);
    printf("%d\\n", a);
    return 0;
}</code></pre>`,
    answer: "11",
    solution: `<code>a = (3 == 2) == 0 = 1</code>. Inside <code>switch(1)</code>, <code>a = 1 + 10 = 11</code>. <code>sizeof(a++)</code> does not execute <code>a++</code>, so <code>11</code> is printed.`
  },
  {
    id: 7044,
    displayId: "Q44",
    subject: "C Programming",
    topic: "Control Flow & Loops",
    type: "MSQ",
    marks: 2,
    question: `Consider the following pseudo code fragment, where <code>y</code> is an integer that has been initialized.<pre class="code-block"><code>int i = 1
int j = 1
while (i &lt; 10)
    j = j * i
    i = i + 1
    if (i == y)
        break
    end if
end while</code></pre>Which of the following statements is/are TRUE at the end of the while loop?`,
    options: [
      { key: "a", text: "(i == 10) or (i == y)" },
      { key: "b", text: "If y > 10, then i == 10" },
      { key: "c", text: "If j = 6, then y == 4" },
      { key: "d", text: "None of these." }
    ],
    answer: ["a", "b", "c"],
    solution: `• (a) True: the loop exits either normally when <code>i == 10</code> or via <code>break</code> when <code>i == y</code>.<br>• (b) True: if <code>y &gt; 10</code>, <code>break</code> never triggers, so it exits when <code>i == 10</code>.<br>• (c) True: <code>j = 3! = 6</code> after multiplying by <code>1, 2, 3</code>, right when <code>i</code> becomes <code>4</code>, so <code>break</code> must have occurred at <code>y == 4</code>.`
  },
  {
    id: 7045,
    displayId: "Q45",
    subject: "C Programming",
    topic: "Control Flow & Loops",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C program. If input to <code>getchar</code> is <code>'c'</code>, then what will be the output of given code?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main()
{
    char ch;
    while(1)
    {
        ch=getchar();
        if(ch=='n')
        {
            break;
        }
        printf("hello");
    }
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "hello" },
      { key: "b", text: "no output" },
      { key: "c", text: "hellohello" },
      { key: "d", text: "infinite loop" }
    ],
    answer: "d",
    solution: `The loop runs forever until <code>'n'</code> is entered; with no <code>'n'</code> input, it keeps waiting/looping indefinitely (booklet key: <b>(d) infinite loop</b>).`
  },
  {
    id: 7046,
    displayId: "Q46",
    subject: "C Programming",
    topic: "Control Flow & Loops",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of given C code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main(){
    int i=1;
    for(i=3;i&lt;=10;i++){
        if(i==5)
        {
            continue;
        }
        printf("%d \\t", i);
    }
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "It will print numbers from 1 to 10" },
      { key: "b", text: "1 2 3 4 5 6 7 8 9 10" },
      { key: "c", text: "3 4 5 6 7 8 9 10" },
      { key: "d", text: "3 4 6 7 8 9 10" }
    ],
    answer: "d",
    solution: `The loop starts at <code>i = 3</code> and skips <code>i == 5</code> due to <code>continue</code>, printing <code>3 4 6 7 8 9 10</code>.`
  },
  {
    id: 7047,
    displayId: "Q47",
    subject: "C Programming",
    topic: "Control Flow & Loops",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following C program?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main()
{
    int i, j, k;
    {
        for(j=0;j&lt;3;j++)
        {
            for(k=0;k&lt;1;k++)
            {
                printf("%d %d\\n", j, k);
                if(j == 2)
                {
                    goto out;
                }
            }
        }
    }
    out:
    printf("came out of the loop");
}</code></pre>`,
    options: [
      { key: "a", text: "0 0 / 1 0 / 2 0 / came out of the loop" },
      { key: "b", text: "0 0 / 0 1 / 1 0 / 1 1 / 2 0 / 2 1 / 2 2 / came out of the loop" },
      { key: "c", text: "0 0 / 1 0 / 2 0" },
      { key: "d", text: "Compilation Error" }
    ],
    answer: "a",
    solution: `Inner loop runs only for <code>k = 0</code>. It prints <code>0 0</code>, <code>1 0</code>, <code>2 0</code>, then <code>goto out;</code> jumps straight to printing <code>came out of the loop</code>.`
  },
  {
    id: 7048,
    displayId: "Q48",
    subject: "C Programming",
    topic: "Control Flow & Loops",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following C program?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int i = 2, j = 3;
    for(--i &amp;&amp; j++ ; i&lt;=10; i+=2)
    {
        printf("loop ");
    }
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "loop loop loop loop" },
      { key: "b", text: "loop loop loop loop loop" },
      { key: "c", text: "Compilation Error" },
      { key: "d", text: "Infinite loop" }
    ],
    answer: "b",
    solution: `Initialization sets <code>--i</code> → <code>i = 1</code>. Then loop runs for <code>i = 1, 3, 5, 7, 9</code> — that is <b>5 times</b>.`
  },
  {
    id: 7049,
    displayId: "Q49",
    subject: "C Programming",
    topic: "Arrays & Strings",
    type: "MCQ",
    marks: 2,
    question: `Consider the following program modifying an $n \\times n$ square matrix $A$:<pre class="code-block"><code>for i = 1 to n:
    for j = 1 to n:
        temp = A[i][j] + 10
        A[i][j] = A[j][i]
        A[j][i] = temp - 10
    end for
end for</code></pre>Which of the following statements about the contents of the matrix $A$ at the end of this program must be TRUE?`,
    options: [
      { key: "a", text: "The new A is the transpose of the old A." },
      { key: "b", text: "All elements above the diagonal have their values increased by 10 and all values below have their values decreased by 10." },
      { key: "c", text: "All elements above the diagonal have their values decreased by 10 and all values below have their values increased by 10." },
      { key: "d", text: "A remains unchanged" }
    ],
    answer: "d",
    solution: `The inner body swaps <code>A[i][j]</code> and <code>A[j][i]</code> (since <code>+10</code> and <code>-10</code> cancel). Because both loops run from <code>1</code> to <code>n</code>, every off-diagonal pair is swapped <b>twice</b>, leaving $A$ completely unchanged.`
  },
  {
    id: 7050,
    displayId: "Q50",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C Code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
#define SQUARE(X) X * X
void main ( )
{
    printf ("\\n Square = %d" , SQUARE(10+2) );
    return 0;
}</code></pre>What is the output of the above C code?`,
    options: [
      { key: "a", text: "Square = 144" },
      { key: "b", text: "Square =32" },
      { key: "c", text: "Square =122" },
      { key: "d", text: "Square =12" }
    ],
    answer: "b",
    solution: `<code>SQUARE(10+2)</code> expands textually to <code>10 + 2 * 10 + 2 = 10 + 20 + 2 = 32</code>.`
  },
  {
    id: 7051,
    displayId: "Q51",
    subject: "C Programming",
    topic: "Functions, Scope & Recursion",
    type: "NAT",
    marks: 1,
    question: `What is sum of the values printed by following program?<pre class="code-block"><code>#include &lt;stdio.h&gt;
void m();
int main()
{ m(); m(); return 0; }
void m()
{
    static int x = 5;
    x++;
    printf("%d\\n", x);
}</code></pre>`,
    answer: "13",
    solution: `<code>static int x = 5</code> persists across calls. First call prints <code>6</code>, second call prints <code>7</code>. Sum $= 6 + 7 = 13$.`
  },
  {
    id: 7052,
    displayId: "Q52",
    subject: "C Programming",
    topic: "Functions, Scope & Recursion",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C code:<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main()
{
    static int a = 5;
    if(a--)
    {
        printf("%d", a);
        main(a);
    }
}</code></pre>What will be the output of above code?`,
    options: [
      { key: "a", text: "43210" },
      { key: "b", text: "00000" },
      { key: "c", text: "-1-1-1-1-1" },
      { key: "d", text: "01234" }
    ],
    answer: "a",
    solution: `<code>a</code> is static and starts at 5. Post-decrement <code>if(a--)</code> tests the old value and decrements before printing: prints <code>4, 3, 2, 1, 0</code> → <code>43210</code>.`
  },
  {
    id: 7053,
    displayId: "Q53",
    subject: "C Programming",
    topic: "Functions, Scope & Recursion",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C Code:<pre class="code-block"><code>#include &lt;stdio.h&gt;
void count(void);
static int countseq = 4;
void main() {
    while(countseq--) {
        count();
    }
    return 0;
}
void count( void ) {
    static int i = 3;
    i++;
    printf("i is %d and count is %d\\n", i, countseq);
}</code></pre>What will be the output of above code:`,
    options: [
      { key: "a", text: "i is 4 and count is 4 ... i is 7 and count is 7" },
      { key: "b", text: "i is 3 and count is 4 ... i is 6 and count is 7" },
      { key: "c", text: "i is 4 and count is 3 / i is 5 and count is 2 / i is 6 and count is 1 / i is 7 and count is 0" },
      { key: "d", text: "i is 4 and count is 3 ... i is 8 and count is -1" }
    ],
    answer: "c",
    solution: `<code>while(countseq--)</code> enters 4 times with <code>countseq = 3, 2, 1, 0</code> while static <code>i</code> increments to <code>4, 5, 6, 7</code>.`
  },
  {
    id: 7054,
    displayId: "Q54",
    subject: "C Programming",
    topic: "Structures, Unions & Enums",
    type: "MCQ",
    marks: 1,
    question: `Consider a structure defined as follows:<pre class="code-block"><code>struct student {
    int rollNo, marks;
    char name[30], course[30];
} s, *sp;</code></pre>Which of the following is the correct way to access the members of the structure?`,
    options: [
      { key: "a", text: "sp.marks" },
      { key: "b", text: "sp -> rollNo" },
      { key: "c", text: "student.course" },
      { key: "d", text: "s -> name" }
    ],
    answer: "b",
    solution: `<code>sp</code> is a pointer to <code>struct student</code>, so its members are accessed with the arrow operator <code>-&gt;</code> (<code>sp-&gt;rollNo</code>). <code>s</code> uses the dot operator (<code>s.name</code>).`
  },
  {
    id: 7055,
    displayId: "Q55",
    subject: "C Programming",
    topic: "Structures, Unions & Enums",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following C program?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    struct exam
    {
        char *subject;
        int marks;
    };
    struct exam l1 = {"C-programming", 100};
    struct exam l2 = l1;
    printf("%s %d", l2.subject, l1.marks);
}</code></pre>`,
    options: [
      { key: "a", text: "C-programming 100" },
      { key: "b", text: "C-programming" },
      { key: "c", text: "100" },
      { key: "d", text: "Compilation Error" }
    ],
    answer: "a",
    solution: `Structure assignment <code>l2 = l1</code> copies all members shallowly. Output: <code>C-programming 100</code>.`
  },
  {
    id: 7056,
    displayId: "Q56",
    subject: "C Programming",
    topic: "Structures, Unions & Enums",
    type: "NAT",
    marks: 2,
    question: `Consider the following C code (for 32 bit machine):<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    struct node
    {
        int a;     // Assume integer is 4 bytes long
        char b;    // Assume character is 1 byte long
        double c;  // Assume double is 8 bytes long
        float d;   // Assume float is 4 bytes long
    } s;
    printf("%d", sizeof(s));
    return 0;
}</code></pre>What is the output of the above code?`,
    answer: "24",
    solution: `With natural alignment (largest member <code>double</code> = 8 bytes):<br>• <code>a</code>: offset 0..3 (4 bytes)<br>• <code>b</code>: offset 4 (1 byte) + 3 bytes padding<br>• <code>c</code>: offset 8..15 (8 bytes)<br>• <code>d</code>: offset 16..19 (4 bytes) + 4 bytes trailing padding<br>Total <code>sizeof(s) = 24</code> bytes.`
  },
  {
    id: 7057,
    displayId: "Q57",
    subject: "C Programming",
    topic: "Structures, Unions & Enums",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C code:<pre class="code-block"><code>#include &lt;stdio.h&gt;
struct zeal
{
    int x;
    int y;
};
void foo(struct zeal*);
int main()
{
    struct zeal p1[] = {1, 2, 3, 4};
    foo(p1);
}
void foo(struct zeal p[])
{
    printf("%d\\n", p[1].x);
}</code></pre>What is the output of the above code?`,
    options: [
      { key: "a", text: "Compile time error" },
      { key: "b", text: "3" },
      { key: "c", text: "2" },
      { key: "d", text: "1" }
    ],
    answer: "b",
    solution: `<code>p1[0] = {1, 2}</code> and <code>p1[1] = {3, 4}</code>. Therefore <code>p[1].x = 3</code>.`
  },
  {
    id: 7058,
    displayId: "Q58",
    subject: "C Programming",
    topic: "Structures, Unions & Enums",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following C program?<pre class="code-block"><code>#include&lt;stdio.h&gt;
struct AIR2022
{
    char *name;
    char street[10];
    int pin;
} obj={"INDIGO","SPICE-JET",452009}, *p=&amp;obj;
int main()
{
    printf("%s %s", p-&gt;name, (*p).street);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "Compilation Error" },
      { key: "b", text: "INDIGO SPICE-JET" },
      { key: "c", text: "Null Null" },
      { key: "d", text: "INDIGO" }
    ],
    answer: "b",
    solution: `Both <code>p-&gt;name</code> and <code>(*p).street</code> are valid pointer-to-structure member accesses. Output: <code>INDIGO SPICE-JET</code>.`
  },
  {
    id: 7059,
    displayId: "Q59",
    subject: "C Programming",
    topic: "Structures, Unions & Enums",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
struct classroom
{
    int students[7];
};
int main()
{
    struct classroom c1 = {1, 3, 5, 7, 9, 11};
    int *ptr;
    ptr = (int *)&amp;c1;
    printf("%d", *(ptr + 4));
    return 0;
}</code></pre>What is the output of the above code?`,
    options: [
      { key: "a", text: "11" },
      { key: "b", text: "7" },
      { key: "c", text: "9" },
      { key: "d", text: "Compilation Error" }
    ],
    answer: "c",
    solution: `<code>*(ptr + 4)</code> accesses index <code>4</code> of <code>students</code>: <code>{1, 3, 5, 7, 9, 11}</code> → <code>9</code>.`
  },
  {
    id: 7060,
    displayId: "Q60",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following C program?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main()
{
    int *ptr;
    int a;
    ptr = &amp;a;
    *ptr = 0;
    printf(" a = %d", a);
    printf(" *ptr = %d", *ptr);
    *ptr += 4;
    printf(" a = %d,", a);
    printf(" *ptr = %d,", *ptr);
    (*ptr)++;
    printf(" a = %d,", a);
    printf(" *ptr = %d,", *ptr);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "a = 0, *ptr = 0, a = 4 ,*ptr = 4 , a = 5 ,*ptr = 5." },
      { key: "b", text: "a = garbage value, *ptr = 0, a = garbage value ,*ptr = 4 , a = 5 ,*ptr = 5." },
      { key: "c", text: "a = 0,*ptr = 0, a = garbage value ,*ptr = 4 , a = 4 ,*ptr = garbage value." },
      { key: "d", text: "a = 0, *ptr = 0, a = 0 ,*ptr = 0 , a = 0 ,*ptr = 0." }
    ],
    answer: "a",
    solution: `<code>ptr</code> points directly to <code>a</code>, so every modification through <code>*ptr</code> updates <code>a</code>: <code>0 → 4 → 5</code>.`
  },
  {
    id: 7061,
    displayId: "Q61",
    subject: "C Programming",
    topic: "Structures, Unions & Enums",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following C program?<pre class="code-block"><code>#include &lt;stdio.h&gt;
#include &lt;string.h&gt;
union demo
{
    char x;
    int i;
    float f;
    long double y;
};
int main( )
{
    union demo d1;
    printf(" %d\\n", sizeof(d1));
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "4" },
      { key: "b", text: "8" },
      { key: "c", text: "16" },
      { key: "d", text: "20" }
    ],
    answer: "c",
    solution: `The size of a <code>union</code> is the size of its largest member. Here <code>long double</code> is <b>16 bytes</b> on 64-bit systems (aligned).`
  },
  {
    id: 7062,
    displayId: "Q62",
    subject: "C Programming",
    topic: "Structures, Unions & Enums",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following C program?<pre class="code-block"><code>#include "stdio.h"
typedef enum{
    Male, Female, Transgender
} Gender;
int main()
{
    Gender var = Transgender;
    printf("%d", var);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "Transgender" },
      { key: "b", text: "3" },
      { key: "c", text: "2" },
      { key: "d", text: "1" }
    ],
    answer: "c",
    solution: `Enum values start at <code>0</code>: <code>Male = 0, Female = 1, Transgender = 2</code>.`
  },
  {
    id: 7063,
    displayId: "Q63",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `Consider the following code (Assume size of pointer be 4 bytes):<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int a[] = {1, 2, 3, 4};
    int *p = &amp;a+1;
    printf("%d", *(p-1));
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "2" },
      { key: "c", text: "3" },
      { key: "d", text: "4" }
    ],
    answer: "d",
    solution: `<code>&amp;a + 1</code> points just past the entire array <code>a</code>. Subtracting 1 from <code>int *p</code> steps back by one <code>int</code> to the last element: <code>4</code>.`
  },
  {
    id: 7064,
    displayId: "Q64",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `Consider the following code:<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main()
{
    int a[] = {1, 2, 3, 4, 5};
    printf("%d", *(a+1));
    return 0;
}</code></pre>What will be the output of the above code?`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "2" },
      { key: "c", text: "Compile-time Error" },
      { key: "d", text: "Run-time Error" }
    ],
    answer: "b",
    solution: `<code>*(a + 1)</code> is equivalent to <code>a[1] = 2</code>.`
  },
  {
    id: 7065,
    displayId: "Q65",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C Code:<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main()
{
    int *p, x = 20;
    p = &amp;x;
    *p += 1;
    printf("%d, %d\\n", *p, x);
}</code></pre>What is the output of this C code?`,
    options: [
      { key: "a", text: "20, 20" },
      { key: "b", text: "20, 21" },
      { key: "c", text: "21, 20" },
      { key: "d", text: "21, 21" }
    ],
    answer: "d",
    solution: `<code>*p += 1</code> increments <code>x</code> to <code>21</code>. Output: <code>21, 21</code>.`
  },
  {
    id: 7066,
    displayId: "Q66",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `Fill the question mark to get <code>"Null pointer"</code> as an output?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main(){
    char *ptr = "Null pointer";
    void *vptr;
    vptr = &amp;ptr;
    printf("%s", ?);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "*(char **)vptr" },
      { key: "b", text: "(char **)vptr" },
      { key: "c", text: "*(char *)vptr" },
      { key: "d", text: "(char *)vptr" }
    ],
    answer: "a",
    solution: `<code>&amp;ptr</code> has type <code>char **</code>. Cast <code>vptr</code> to <code>(char **)</code> and dereference once to get the <code>char *</code> string pointer: <code>*(char **)vptr</code>.`
  },
  {
    id: 7067,
    displayId: "Q67",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C Code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int i = 100;
    int *p1, *p2;
    p1 = &amp;i;
    p2 = ++p1;
    --p1;
    printf("diff : %u\\n", p2-p1);
    return 0;
}</code></pre>What is the output of above C code?`,
    options: [
      { key: "a", text: "diff : 0" },
      { key: "b", text: "diff : 1" },
      { key: "c", text: "diff : 2" },
      { key: "d", text: "Garbage value" }
    ],
    answer: "b",
    solution: `Pointer subtraction gives the difference in <b>number of elements</b>, not bytes. <code>p2</code> is one <code>int</code> ahead of <code>p1</code>, so <code>p2 - p1 = 1</code>.`
  },
  {
    id: 7068,
    displayId: "Q68",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `What will be output of following program?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main() {
    int a = 10;
    void *p = &amp;a;
    sizeof(a++);
    int *ptr = p;
    printf("%u", *ptr);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "10" },
      { key: "b", text: "11" },
      { key: "c", text: "Address of a" },
      { key: "d", text: "Compilation Error" }
    ],
    answer: "a",
    solution: `<code>sizeof(a++)</code> does not evaluate <code>a++</code>, so <code>a</code> stays <code>10</code> and <code>*ptr</code> prints <code>10</code>.`
  },
  {
    id: 7069,
    displayId: "Q69",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "NAT",
    marks: 2,
    question: `Consider the following C Code:<pre class="code-block"><code>#include &lt;stdio.h&gt;
void main()
{
    int i = 2;
    int a[5] = {10,20,30,40,50};
    int *ptr1;
    int *ptr2;
    ptr2 = &amp;i;
    ptr1 = a;
    printf("%u\\n", *(ptr1-- + (*ptr2)--) + ++*ptr2 + 2);
}</code></pre>What is the output of above C code?`,
    answer: "34",
    solution: `• <code>*(ptr1-- + (*ptr2)--)</code> → <code>*(a + 2) = 30</code>; then <code>i</code> becomes <code>1</code>.<br>• <code>++*ptr2</code> increments <code>i</code> back to <code>2</code>.<br>• Total $= 30 + 2 + 2 = 34$.`
  },
  {
    id: 7070,
    displayId: "Q70",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `Consider the following code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    void *a[10];
    printf("Hello");
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "Hello" },
      { key: "b", text: "Compiler Error" },
      { key: "c", text: "Runtime Error" },
      { key: "d", text: "None of the above" }
    ],
    answer: "a",
    solution: `An array of <code>void *</code> pointers is completely valid in C (unlike an array of <code>void</code>). Output: <code>Hello</code>.`
  },
  {
    id: 7071,
    displayId: "Q71",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `Add a statement in the function <code>fun()</code> such that address of <code>a</code> gets stored in <code>X</code>.<pre class="code-block"><code>main()
{
    int *X;
    void fun(int**);
    fun(&amp;X);
}
void fun(int **Y)
{
    int a = 20;
    /* Add Statement */
}</code></pre>`,
    options: [
      { key: "a", text: "X=&a" },
      { key: "b", text: "*Y=&a" },
      { key: "c", text: "*x=&a" },
      { key: "d", text: "Y=&a" }
    ],
    answer: "b",
    solution: `<code>Y</code> holds <code>&amp;X</code>, so <code>*Y</code> aliases <code>X</code>. Writing <code>*Y = &amp;a;</code> stores the address of <code>a</code> in <code>X</code>.`
  },
  {
    id: 7072,
    displayId: "Q72",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 2,
    question: `What will be the output of following C program?<pre class="code-block"><code>#include&lt;stdio.h&gt;
void function(char**);
int main()
{
    char *arr[] = { "ADA", "CN", "DBMS", "DISCRETE", "ALGEBRA" };
    function(arr);
    return 0;
}
void function(char **ptr)
{
    char *ptr1;
    ptr1 = (ptr += sizeof(int))[-2];
    printf("%s\\n", ptr1);
}</code></pre>`,
    options: [
      { key: "a", text: "ADA" },
      { key: "b", text: "DBMS" },
      { key: "c", text: "TOC" },
      { key: "d", text: "ALGEBRA" }
    ],
    answer: "b",
    solution: `Assuming <code>sizeof(int) = 4</code>, <code>ptr += 4</code> moves to <code>arr[4]</code> (<code>"ALGEBRA"</code>). Then <code>ptr[-2]</code> accesses <code>arr[4 - 2] = arr[2] = "DBMS"</code>.`
  },
  {
    id: 7073,
    displayId: "Q73",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following program?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main()
{
    int arr[]={10,11,12,13,14,16,18};
    int *ptr, ZONE;
    // initialize ptr
    ptr = arr;
    // printing the elements
    for(ZONE=2; ZONE&lt;8; ZONE++)
        printf("arr[%d]: %d\\n", ZONE, *(ptr+ZONE));
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "arr[0]: 10 ... arr[6]: 16" },
      { key: "b", text: "arr[2]: 12, arr[3]: 13, arr[4]: 14, arr[5]: 16, arr[6]: 18, arr[7]: 0" },
      { key: "c", text: "arr[0]: 11 ... arr[4]: 15" },
      { key: "d", text: "arr[2]: 10 ... arr[7]: 0" }
    ],
    answer: "b",
    solution: `The loop prints from index <code>2</code> to <code>7</code>: <code>arr[2]=12, arr[3]=13, arr[4]=14, arr[5]=16, arr[6]=18</code>, and out-of-bounds <code>arr[7]</code> is shown as <code>0</code> in the booklet.`
  },
  {
    id: 7074,
    displayId: "Q74",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following program?<pre class="code-block"><code>int main()
{
    char* str = "INDORE M.P";
    printf("%c\\n", *&amp;*str++);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "Compilation Error" },
      { key: "b", text: "G" },
      { key: "c", text: "A" },
      { key: "d", text: "I" }
    ],
    answer: "d",
    solution: `<code>*</code> and <code>&amp;</code> cancel out, leaving <code>*str++</code>, which dereferences the initial pointer and prints <code>'I'</code> before incrementing <code>str</code>.`
  },
  {
    id: 7075,
    displayId: "Q75",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following program?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int x[6]={10,20,30,40,50,60};
    int *ptr = x;
    printf("%u\\n", *ptr + 3);
    printf("%u\\n", *(ptr + 2) + 5);
    printf("%u\\n", *(ptr + 3) - 10);
    printf("%o\\n", 0123);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "Compilation Error" },
      { key: "b", text: "13 / 35 / 30 / 123" },
      { key: "c", text: "10 / 20 / 30 / 40" },
      { key: "d", text: "13 / 25 / 40 / 0123" }
    ],
    answer: "b",
    solution: `• <code>*ptr + 3 = 10 + 3 = 13</code><br>• <code>*(ptr+2) + 5 = 30 + 5 = 35</code><br>• <code>*(ptr+3) - 10 = 40 - 10 = 30</code><br>• <code>printf("%o", 0123)</code> prints octal <code>123</code> (no leading <code>0</code>).`
  },
  {
    id: 7076,
    displayId: "Q76",
    subject: "C Programming",
    topic: "Functions, Scope & Recursion",
    type: "MCQ",
    marks: 1,
    question: `What will the following lines of code print?<pre class="code-block"><code>#include&lt;stdio.h&gt;
extern int z = 20;
int main()
{
    int *x = &amp;z;
    printf("%d", *x);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "Garbage" },
      { key: "b", text: "20" },
      { key: "c", text: "compile time error" },
      { key: "d", text: "run time error" }
    ],
    answer: "b",
    solution: `An initialized <code>extern</code> variable at file scope acts as a definition (with a compiler warning). So <code>*x</code> prints <code>20</code>.`
  },
  {
    id: 7077,
    displayId: "Q77",
    subject: "C Programming",
    topic: "Functions, Scope & Recursion",
    type: "MCQ",
    marks: 1,
    question: `What will the following lines of code print?<pre class="code-block"><code>#include&lt;stdio.h&gt;
extern int z = 20;
void testfun();
int main()
{
    int z;
    z = z + 5;
    testfun();
    printf("%d", z);
    return 0;
}
void testfun()
{
    printf("%d,", z);
}</code></pre>`,
    options: [
      { key: "a", text: "20, garbage" },
      { key: "b", text: "20,25" },
      { key: "c", text: "20, 5" },
      { key: "d", text: "Compile Time Error" }
    ],
    answer: "a",
    solution: `<code>testfun()</code> accesses the global <code>z = 20</code>. Inside <code>main()</code>, the local <code>z</code> is uninitialized, so <code>z = z + 5</code> produces a garbage value.`
  },
  {
    id: 7078,
    displayId: "Q78",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following program?<pre class="code-block"><code>#include&lt;stdio.h&gt;
void fun(int *a, int *b)
{
    ++b; a[2] = a[1] + 6;
}
int main()
{
    char A[5] = {'0','1','7','3','4'};
    fun(A, A[2]);
    printf("%d", A[2]);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "Compilation Error" },
      { key: "b", text: "55" },
      { key: "c", text: "7" },
      { key: "d", text: "1" }
    ],
    answer: "a",
    solution: `<code>A[2]</code> is a <code>char</code>, not an <code>int *</code> pointer (and <code>A</code> is <code>char *</code>). Incompatible parameter type triggers a compilation error (noted in red in the answer key).`
  },
  {
    id: 7079,
    displayId: "Q79",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C Code:<pre class="code-block"><code>#include &lt;stdio.h&gt;
void main()
{
    int i = 5;
    int *j = &amp;i;
    int **k = &amp;j;
    printf("%d, %d, %d\\n", i, ++*j, *k++);
}</code></pre>What is the output of above C code?`,
    options: [
      { key: "a", text: "5, 6, garbage value" },
      { key: "b", text: "6, 6, 5" },
      { key: "c", text: "6, garbage value, garbage value" },
      { key: "d", text: "6, 6, garbage value" }
    ],
    answer: "d",
    solution: `Under right-to-left argument evaluation (common in Turbo C/GATE questions): <code>*k++</code> yields an address (printed as garbage/integer via <code>%d</code>), <code>++*j</code> increments <code>i</code> to <code>6</code>, and <code>i</code> prints <code>6</code> → <code>6, 6, garbage value</code>.`
  },
  {
    id: 7080,
    displayId: "Q80",
    subject: "C Programming",
    topic: "Pointers & Dynamic Memory",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following C program?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main ()
{
    int xyz[] = { 23, 90, 91 };
    int *xyz_ptr = &amp;xyz;
    printf("%i\\n", xyz_ptr[1]);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "91" },
      { key: "b", text: "90" },
      { key: "c", text: "23" },
      { key: "d", text: "Compilation Error" }
    ],
    answer: "b",
    solution: `<code>xyz_ptr[1]</code> accesses the second element of the array, which is <code>90</code> (note: assigning <code>&amp;xyz</code> to <code>int *</code> yields a warning in C, not an error in older compilers).`
  }
];
