---
description: This article shows you how to build a multiple-answer question.
---

# Multiple Answer

## Overview

Multiple-answer questions present students with a single question followed by a set of possible answers, where more than one choice may be correct. Students must identify all correct options to earn full credit.

### Why Use It

This question type can assess more nuanced understanding than single-answer formats. They encourage students to consider a range of correct solutions or contributing factors, rather than focusing on a single “best” answer.

* Ideal for testing comprehensive knowledge of a topic.
* Encourages critical thinking by asking students to distinguish between multiple valid and invalid options.
* Useful for subjects that involve multiple correct approaches, solutions, or underlying principles.

### Use Cases

* **Complex Concepts:** Assess multifaceted topics where multiple conditions or criteria are correct.
* **Skill Application:** Evaluate the ability to recognize multiple techniques or methods applicable in a scenario.
* **Comparative Learning:** Distinguish between correct principles and subtle misconceptions.

## Create and Configure

{% stepper %}
{% step %}
#### Write Your Question Stem

<figure><img src="../../../.gitbook/assets/72aa34f8-bed6-4603-8982-ac7d537b79f6.gif" alt=""><figcaption></figcaption></figure>
{% endstep %}

{% step %}
#### Add Multiple Answer Block

<figure><img src="../../../.gitbook/assets/d78b709d-6b33-4c31-94cd-141313613f25.gif" alt=""><figcaption></figcaption></figure>
{% endstep %}

{% step %}
#### Input the Correct/Incorrect Answers

<figure><img src="../../../.gitbook/assets/1eb0b05c-11ff-4102-8c76-487ecf219d78.png" alt=""><figcaption></figcaption></figure>
{% endstep %}

{% step %}
#### Add Randomization

Click **Add Choice** to add an answer, mark each one correct (✓) or incorrect (✗) with the toggle beside it, and remove one with its trash icon. By default, EXAMIND shows the number of correct and incorrect choices listed. To add randomization proceed to Step 5 and update the number of correct and incorrect choices to present to the student.

<figure><img src="../../../.gitbook/assets/d22bfe89-7ade-4941-9cc8-7ad5a5000bb5.png" alt=""><figcaption></figcaption></figure>
{% endstep %}

{% step %}
#### Configure Settings

Open the block's [settings](../builder-overview.md#block-settings).

<figure><img src="../../../.gitbook/assets/87fb8c96-6309-42ad-b13e-3c1ba80fb896.png" alt=""><figcaption></figcaption></figure>

The settings for multiple-answer questions include:

**Points:** The total point value for this question in an assessment.

**Scoring:**

* **Partial Credit with Penalty:** Each correct selection adds and each incorrect selection subtracts, resulting in partial points awarded for partially correct answers.
* **Exact Match:** Only an exact match of all correct choices and no incorrect choices will award full points.

**Number of Correct Choices:** The number of correct choices to display. Leaving this empty will display all correct choices as options.

**Number of Incorrect Choices:** The number of incorrect choices to display. Leaving this empty will display all incorrect choices as options.

**None of the above:** Add a "none of the above" answer choice to the bottom of each question and EXAMIND will randomly serve this as a correct answer choice.
{% endstep %}
{% endstepper %}

## Instructor Tips

### Ensuring Academic Integrity

* **Randomization:** Shuffle answer choices for each student attempt.
* **Dynamic Questions:** Use a combination of independent and dependent variables.
* **Time Limits:** Set a time limit to reduce the likelihood of external help.
* **Question Pools:** Draw from a bank of related questions to increase randomization.

{% hint style="info" %}
EXAMIND automatically shuffles answer choices by default to support integrity.
{% endhint %}

### Common Issues

* Students may be unclear that multiple answers can be correct. Include a clear instruction like “Select all that apply.”
* If a significant percentage of students select a specific incorrect option, it may indicate confusion or a gap in instruction.

### Best Practices

* Balance the number of correct and incorrect options so the question is neither too obvious nor too confusing.
* Use student performance analytics to refine questions for future courses.
