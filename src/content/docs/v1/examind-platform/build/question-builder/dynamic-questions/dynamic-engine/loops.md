---
title: Loops
description: Repeat blocks a set number of times, until a condition is met, or once for each item in a list, and exit or skip ahead when needed.
---

## Intro to Loops

A loop is a sequence of blocks which is specified once but which may be executed several times in succession. These structures are called loops since the blocks inside the loop (the _body_ of the loop) is repeated multiple times, reminiscent of a rope containing loops. Each pass through the loop is called an iteration.

:::note
For more information on Loops, read this [Wikipedia page](https://en.wikipedia.org/wiki/Control_flow#Loops).
:::

## The Loops Blocks

There are four kinds of _loops_ blocks you can use in the Dynamic Engine, as well as a special _loop termination_ block that allows you to terminate (aka short circuit) a loop if a certain condition is met. The four _loops_ blocks are:

1. Repeat N Times
2. Repeat While/Until
3. Count With
4. For Each in List

The loop termination block is: Break Out or Continue With Next Iteration

### Loop: Repeat N times

The simplest repeat block runs the code in its body the specified number of times. For example, the following block will log "Hello!" ten times.

![Repeat block set to 4 times, with a block inside that logs Hello](@assets/loops-01.png)

### Loop: Repeat

The options for the **repeat** dropdown do the following:

* **While** - repeats _while_ the condition is _true_
* **Until** - repeats _until_ the condition is _true_

#### Repeat While:

The _Repeat While_ block repeats its body while some condition is _true_. To determine whether a condition is _true_ or _false_, [_Logic Blocks_](/v1/examind-platform/build/question-builder/dynamic-questions/dynamic-engine/logic) need to be used. In the following example, the _Repeat While_ block is used to assign 3 random numbers between 1 and 100 to a variable named _Sorted List_, but continue doing that while those random numbers are not sorted in ascending order.

![Repeat while Sorted List is not sorted ascending, setting it to three random numbers from 1 to 100 each time](@assets/loops-02.png)

In the example above, it's uncertain how many times the body will be executed. It may execute once or hundreds of times, depending on when the while condition becomes _false_.

:::note
For more information on Logic Blocks, see the [Logic Blocks Page](/v1/examind-platform/build/question-builder/dynamic-questions/dynamic-engine/logic).
:::

#### Repeat Until:

The _Repeat Until_ block is very similar to the _Repeat While_ block, except the condition is reversed. _Repeat While_ loops repeat their bodies _while_ some condition is true, while _Repeat Until_ loops repeat their bodies _until_ some condition is true. The following blocks are equivalent to the previous example because the loop continues until the sorted list variable is sorted in ascending order.

![Repeat until Sorted List is sorted ascending, setting it to three new random numbers from 1 to 100 each time](@assets/loops-03.png)

### Loop: Count With

The _Count With_ block advances a variable from the first value to the second value by the increment amount (third value), running the body once for each value. For example, the following _Count With_ block starts by assigning the value _1_ to the variable _i_ , then _2_, then _3_, and so on until it reaches _10_. This block will log values of _i_ from 1 to 10 in ascending order.

![Count with i from 1 to 10 by 1, logging the value of i each time](@assets/loops-04.png)

:::note
Note that _Count With_ is called a [For Loop](https://en.wikipedia.org/wiki/For_loop) in most programming languages
:::

### Loop: For Each in List

The _For Each in List_ block is similar to the _Count With_ block, except instead of giving the loop variable values in a numeric sequence, it uses the values from a list in turn. The following _For Each_ block logs each _color_ in the _colors_ list: "red", "green", "blue".

![Set Colors to a list of Red, Green, and Blue, then log each item in the list](@assets/loops-05.png)

:::note
For more information on For Each, read this [Wikipedia Page](https://en.wikipedia.org/wiki/Foreach)
:::

### Loop: Break Out or Continue With Next Iteration

The _Break Out or Continue With Next Iteration_ blocks differ from other loops blocks, as they are loop termination blocks. They are meant to be used in conjunction with the other loops blocks.

#### Break Out Block:

The _Break Out_ block provides an [early exit from a loop](https://en.wikipedia.org/wiki/Control_flow#Early_exit_from_loops). The following example logs "red" on the first iteration and breaks out of the loop on the second iteration when the loop variable is equal to "green". The third item in the list is never reached.

![For each loop over Red, Green, and Blue that breaks out of the loop if the item equals Green, before the log block](@assets/loops-06.png)

#### Continue With Next Iteration Block:

The _Continue With Next Iteration_ block causes the remaining code in the body to be skipped and for the next iteration of the loop to begin. The following example logs "red" on the first iteration of the loop. On the second iteration, the _Continue With Next Iteration_ block is run, skipping the logging of "green". On the final iteration, "blue" is logged.

![Same color loop with a highlighted continue with next iteration block, which skips the log block when the item is Green](@assets/loops-07.png)

:::note
Note that _Continue With Next Iteration_ is called [continue](https://en.wikipedia.org/wiki/Control_flow#Continuation_with_next_iteration) in most programming languages
:::

---

## Example Question

Consider the following Fill-in-the-blank question in EXAMIND:

![Fill In The Blank question in the editor asking for net income, with variables for Revenue, Variable Cost, and Fixed Cost](@assets/loops-08.png)

The goal of this question is to create a simple question that doesn't have negative net income. Using a loop will ensure that the random numbers will only generate a positive net income.

Here is what the Dynamic Engine would look like:

![Blocks that start Net Income at 0 and regenerate revenue and costs, repeating until Net Income is greater than 0](@assets/loops-09.png)

Loops are very handy when you want to add some control to the randomized scenarios. In this case, no student will ever receive a question where net income is not above $0.

Here is what a sample question would look like (values highlighted in blue for convenience):

![Generated question with $950,000 revenue, $285,000 variable cost, and $500,000 fixed cost, and the answer 165,000 marked correct](@assets/loops-10.png)
