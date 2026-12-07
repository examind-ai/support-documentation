---
icon: calendars
description: This article shows you how to schedule an assessment.
---

# Schedule

Set when an assessment is available to students, along with its time limit, attempts, and extensions.

## Accessing Schedule

1. Click **Assessments** in the left menu
2. Click the desired assessment
3. Click **Schedule** in the left menu

The page has three tabs: **Availability**, **Attempts**, and **Extensions**. Changes save as you make them.

## Availability

Availability is set in three tables. Pick a **Release Date** and **Due Date** on any row to save it.

* **Default:** The availability for every student who doesn't have a section or individual availability. This row also holds the assessment's **Time Limit**; leave it blank for unlimited time.
* **Sections:** One row per section. Tick several sections to give them the same dates at once.
* **Individual Students:** Click **Add Row**, then search for students or paste their email addresses.

{% hint style="info" %}
The most specific availability applies: a student's own availability comes first, then their section's, then the default. For example, if the default is January 1 from 1:00-2:00 pm and one student has their own availability from 3:00-5:00 pm, that student can take the assessment only from 3:00-5:00 pm.
{% endhint %}

To reuse the section and student availabilities from another assessment, click **Copy Availabilities from Another Assessment**. You can copy them with empty dates, or move them to a new date while keeping their times.

{% hint style="info" %}
**[File Upload](../build/assessments/file-upload-assessments.md) assessments have no time limit** — because the work is done outside EXAMIND, they're governed by the availability window instead, and the time limit option doesn't appear for them.

For any **untimed** assessment, students see the **due date** (for example, "Due: Sep 3, 23:59") rather than a countdown, until the last hour before it closes.
{% endhint %}

## Attempts

* **Default:** The number of attempts every student gets, or **Unlimited**.
* **Override Attempts Allowed:** Click **Add Row** to give specific students a different number of attempts.

Which attempt's score is kept is set by **Score to Keep** in the assessment's **Settings**: **Last** keeps the most recent attempt's score, and **Highest** keeps the highest. This is also the score sent to the LMS when posting grades.

## Extensions

**Course Extensions** give students more time on every assessment in the course. Click **Add Row**, choose **Multiply time by** or **Extend time by** (minutes), and pick the students. Because an extension scales with each assessment's time limit, you set it once for the whole course. The same extensions appear on the [Roster](../get-started/standalone-use/roster-management.md) page, where you can also set them per student.

## Try an Assessment Yourself

The schedule and attempt limits apply to students only. Anyone on the course roster as an instructor can take any of its assessments at any time until the course ends, with unlimited attempts, so you can try one out before your students do. The time limit still applies.

* **From your LMS:** Open the linked assessment and click **Preview**.
* **Standalone:** Sign in to the student site ([student.examind.io](https://student.examind.io/), or [student-ca.examind.io](https://student-ca.examind.io/) in Canada) with your instructor email. The course is listed there even before its start date.

Your attempts appear under **By Instructor** on the assessment's [Results](../grade/results.md) page.
