---
title: Text
description: Combine, append, and change the case of text in the Dynamic Engine, or pick random names, companies, and cities.
---

## The Text Blocks

There are twelve kinds of _text_ blocks you can use in the Dynamic Engine. This article focuses on the five most common blocks you will use:

1. Basic
2. Create Text With
3. Append Text
4. Set Letter Case
5. Random Text

### Text: Basic

The **basic** block assigns a text value to a variable of your choosing. For example, this sets the value of the variable named "first name" to the text "John".

![Set first name to the text John](@assets/text-01.png)

Examples of pieces of text are:

* "John"
* "thing #1"
* "March 12, 2010"
* "Who framed Roger Rabbit?"

Text can contain letters (which may be lower-case or upper-case), numbers, punctuation marks, other symbols, and blank spaces between words. The conventional term for all of these different types of text is "characters".

:::note
Note that nothing between two quotation marks represents empty text, and looks like this: `""`.
:::

### Text: Create Text With

The **create text with** block combines different blocks to create a combined string of text. For example, this sets the value of the variable named "full name" to the text "John Doe".

![Set first name to text created from John and Doe, with a space before Doe](@assets/text-02.png)

Notice how the two **basic** text blocks that are being combined are `"John"` and `" Doe"`. You also have the option to add more or fewer blocks by pressing the "+" or the "-".

:::note
Be mindful of spaces in text blocks. There is an intentional space added in the `" Doe"` text to create "John Doe".
:::

![Create text with block holding John and Doe, with an empty third slot for another block](@assets/text-03.png)

### Text: Append Text

The **append text** block adds values to the end of a variable. For example, this sets the value of the variable named "first name" to "John" and then adds the text "Doe" to the end. The end result is that the variable named "first name" will now show "John Doe".

![Append the text Doe, with a leading space, to first name](@assets/text-04.png)

### Text: Letter Case

The **set letter case** block formats your values. For example, this sets the value of the variable named "full name" to "John Doe".

![Set full name to the lowercase text john doe converted to Title Case](@assets/text-05.png)

There are 3 options when you select the dropdown:

1. UPPER CASE
2. lower case
3. Title Case

### Text: Random Text

The **random** block selects from pre-populated datasets. For example, this sets the value of the variable named "first name" to a random female first name, such as "Anna".

![Set first name to a random value from the First Name (Female) dataset](@assets/text-06.png)

Datasets can be selected by clicking the dropdown menu next to the word "random". The current datasets available are the following:

* **City** - 89,500+ fake cities
* **Company** - 18,000+ fake companies
* **Country** - 244 real countries
* **First Name** - 3,000+ ethnically diverse names
* **First Name (Female)** - 450+ ethnically diverse female names
* **First Name (Male)** - 400+ ethnically diverse male names
* **Industry** - 148 real industries
* **Last Name** - 450+ ethnically diverse last names
* **Month** - 12 months
* **Weekday** - 7 days of the week

---

## Example Question

Consider the following multiple-choice question.

![Question editor with variables for the person, company, city, vehicle counts, and the number in each answer choice](@assets/text-07.png)

The goal of this question is to create independent variables that don't affect the answer outcome. These variables enable EXAMIND to identify the source of leaked content (if this question appears online). This works because each student is served a unique permutation of the question.

Here is what the Dynamic Engine would look like:

![Blocks that set random vehicle counts, calculate the three answers, then set a random First Name, Company, and City](@assets/text-08.png)

Here is what a sample question would look like (values highlighted in blue for convenience):

![Generated question about Reid at Erdman Inc in New Weldon with 6 cars, 8 trucks, and 14 bicycles, and 14 vehicles marked correct](@assets/text-09.png)
