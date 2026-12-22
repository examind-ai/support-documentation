---
title: Functions
description: This article will teach you about the Function blocks in our Dynamic Engine.
---

## What is a Function?

The term _function_ is used to describe a set of reusable and self-contained "block of blocks" that accomplish a specific task.

A _function_ is a reusable, self-contained "block of blocks" designed to accomplish a specific task. They work great for blocks that you want to reuse many times over.

## The Function Blocks

There are two kinds of blocks that you can use:

1. to
2. to return

### Function: To

The **to** function in the Dynamic Engine is a fundamental programming block used to group a set of code instructions or tasks into a reusable and organized function. Unlike the **to return** function, which returns a value after execution, the **to** function performs operations only and does not return a specific result. It is primarily used for its side effects, such as modifying variables or creating outputs within the program. The code encapsulated within a **to** function can be called and executed multiple times throughout the program, enhancing code reusability and efficiency.

You first have to **set** the function, and then you'll **get** the function to call it.

For example, let's say you like to randomize names in most of your questions. Sometimes you want to use a first name, sometimes a last name, and sometimes a full name. Instead of building this for every question, you can simply create a to function. Here is an example:

![](@assets/functions-01.png)

Anything that you can do inside of the Dynamic Engine, you can put inside of a function. To call the function, all you have to do is use the **get** component of the function block:

![](@assets/functions-02.png)

:::note
Put your functions inside of [The Backpack](/v1/examind-platform/build/question-builder/dynamic-questions/dynamic-engine/the-backpack) for easy retrieval across questions.
:::

### Function: To Return

The **To Return** function in the Dynamic Engine allows you to create reusable blocks of code that perform specific tasks and return a value. Utilizing the **to** block, you define the function's logic, specify any necessary inputs, and determine the output value that is returned when the function is called. This enables efficient code management and simplifies complex operations by encapsulating functionality within named functions, making it easier to implement consistent logic across different parts of your project.

Another way to think about the **To Return** function is a custom formula for a specific variable. For example, if we are always calculating straight-line depreciation, it is easier to have a function we can call up and just send the values.

![](@assets/functions-03.png)

:::note
To keep things clean, right click a function and select "collapse block". This will give you more space to work.
:::

To **get** the calculation to work, we simple attached the function to a variable and its values:

![](@assets/functions-04.png)

---

## Example Question

Consider the following Fill-in-the-blank question in EXAMIND:

![](@assets/functions-05.png)

Here is what the Dynamic Engine would look like:

![](@assets/functions-06.png)

The **Random Name** and **Asset Purchase Data** functions would look like this:

![](@assets/functions-07.png)

:::note
Both the **set** and **get** part of a function needs to be in the Dynamic Engine to work properly
:::

Here is what a sample question would look like (values highlighted in blue for convenience):

![](@assets/functions-08.png)
