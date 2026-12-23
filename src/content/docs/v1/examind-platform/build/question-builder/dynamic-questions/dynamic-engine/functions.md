---
title: Functions
description: Group blocks you use often, such as a random name or a depreciation formula, into a function you can call by name.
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

![Function named Random Name that sets a random First Name and Last Name, then joins them with a space as Name](@assets/functions-01.png)

Anything that you can do inside of the Dynamic Engine, you can put inside of a function. To call the function, all you have to do is use the **get** component of the function block:

![Random Name function called with a single block, placed below a block that sets City to a random city](@assets/functions-02.png)

:::note
Put your functions inside of [The Backpack](/v1/examind-platform/build/question-builder/dynamic-questions/dynamic-engine/the-backpack) for easy retrieval across questions.
:::

### Function: To Return

The **To Return** function in the Dynamic Engine allows you to create reusable blocks of code that perform specific tasks and return a value. Utilizing the **to** block, you define the function's logic, specify any necessary inputs, and determine the output value that is returned when the function is called. This enables efficient code management and simplifies complex operations by encapsulating functionality within named functions, making it easier to implement consistent logic across different parts of your project.

Another way to think about the **To Return** function is a custom formula for a specific variable. For example, if we are always calculating straight-line depreciation, it is easier to have a function we can call up and just send the values.

![Function named Calculate Straight-Line Depreciation that returns Cost minus Salvage Value, divided by Useful Life](@assets/functions-03.png)

:::note
To keep things clean, right click a function and select "collapse block". This will give you more space to work.
:::

To **get** the calculation to work, we simply attached the function to a variable and its values:

![Straight-Line Depreciation variable set to the function's result, with Cost, Salvage Value, and Useful Life passed in](@assets/functions-04.png)

---

## Example Question

Consider the following Fill-in-the-blank question in EXAMIND:

![Fill In The Blank question in the editor asking for annual straight-line amortization, with variables for the name, city, and asset data](@assets/functions-05.png)

Here is what the Dynamic Engine would look like:

![Blocks that call Random Name and Asset Purchase Data, calculate Straight-Line Depreciation, and set a random City](@assets/functions-06.png)

The **Random Name** and **Asset Purchase Data** functions would look like this:

![Random Name function above Asset Purchase Data, which sets a random Cost, a Salvage Value of 20% of Cost, and a Useful Life of 5 to 15](@assets/functions-07.png)

:::note
Both the **set** and **get** part of a function needs to be in the Dynamic Engine to work properly
:::

Here is what a sample question would look like (values highlighted in blue for convenience):

![Generated question with a $330,000 cost, 15-year life, and $66,000 residual value, and the answer 17,600 marked correct](@assets/functions-08.png)
