---
description: >-
  An assessment where students upload completed work, as PDF or Word documents
  or an audio or video recording — you grade it yourself, or have a Feedback
  Machine auto-grade it.
---

# File Upload Assessments

A **File Upload** assessment is a drop box for work students complete **outside EXAMIND**. The student attaches their work — one or more documents (**PDF** or **Word `.docx`**), or an **audio or video recording** — and submits. You grade the work yourself, or link a [Feedback Machine](../../feedback-machines/get-started.md) to auto-grade the uploaded files against your criteria.

Use it when the deliverable is a finished document — a report, a problem set, a case write-up, a presentation exported to PDF — or a recorded performance, such as a presentation, a speech, or an interview, rather than something answered inside the EXAMIND question interface.

## How it works for students

The student opens the assessment, reads your instructions, and uploads their files by clicking or dragging them onto the drop zone, which lists the file types, number of files, and size they can submit. They can attach multiple documents if you allow it, and submit when ready. Because the work happens outside EXAMIND:

* **There's no time limit.** File Upload assessments are governed by the [availability window](../../deliver/schedule.md) — students work up to the due date. See [Schedule](../../deliver/schedule.md).
* **There's no waiting room.** When nothing gates entry, the student lands directly on the upload page instead of a start dialog.

{% hint style="info" %}
Submitting with **no file attached scores zero**. EXAMIND warns the student ("**No File Attached** — Submitting now will score zero.") but still lets them submit, so an empty submission is a deliberate choice, not an accident.
{% endhint %}

## Create a File Upload assessment

Choose the **File Upload** type when you create the assessment (it's available when you start from **+ Add Assessment** without preselecting questions). Then configure:

{% stepper %}
{% step %}
### Points

Set the **points** the assessment is worth (default 25).
{% endstep %}

{% step %}
### Submission Type

Choose what students submit: a **Document** or an **Audio or video recording**.
{% endstep %}

{% step %}
### Files Per Submission

For documents, choose whether students can attach **1**, **2**, or **3 files**. A recording is always one file.
{% endstep %}

{% step %}
### Allowed File Types

Under **Allowed File Types**, choose which formats students can upload: **PDF (.pdf)**, **Word (.docx)**, or both for a document; **Audio**, **Video**, or both for a recording. At least one must stay selected. Each document can be up to 100 MB, and a recording up to 2 GB.
{% endstep %}

{% step %}
### Feedback Machine (optional)

Link a **Feedback Machine** to auto-grade the uploaded files against your criteria. See [Grading](#grading) below.

Once the machine's setup is complete, the machine decides what students can submit: the submission settings above give way to a **What students can submit** line, taken from the machine's **Submission type** and **Files Per Submission**. To change them, change the machine's [settings](../../feedback-machines/build-a-feedback-machine.md).

{% hint style="warning" %}
**Students reach the feedback only through their self review.** After linking, add an availability window on the assessment's **Self Review** page — until one is open, the **Review** button is greyed out and students can't get to **See Feedback**. See [Feedback on EXAMIND Assessments](../../feedback-machines/feedback-on-examind-assessments.md).
{% endhint %}
{% endstep %}

{% step %}
### Instructions

Enter the **instructions** shown to the student — what to complete, and which files to attach.
{% endstep %}
{% endstepper %}

## Grading

File Upload assessments are **graded by you**, with optional Feedback Machine auto-grading:

* Assign **points** and write an **overall comment**.
* If a **Feedback Machine** is linked, it auto-grades the student's uploaded documents or recording against your criteria. A manual grade you enter always takes precedence. Once feedback is ready, a **See Feedback** button opens the detailed, criteria-aligned feedback in Feedback Machines — for you, and for students during their [self review](../../grade/self-review.md#how-students-get-there) window, which you open by adding an availability window to the assessment. What students see there is controlled in the machine: see [What Students See](../../feedback-machines/what-students-see.md).
* When you review a submission, each attached file appears as a card under **Submitted Files** — open or **Download** it to review the student's work.

{% hint style="info" %}
When a recording has more than one voice, a linked machine may ask the student which speaker is being evaluated before they submit. See [Recordings](../../feedback-machines/what-a-feedback-machine-can-see.md#recordings) for what a machine takes from a recording, and [Feedback Machines](../../feedback-machines/get-started.md) for what it evaluates and how to build one.
{% endhint %}

{% hint style="info" %}
**When the machine's score lands in EXAMIND** is set in the machine, not here. A new Feedback Machine holds the score until you approve the submission in Feedback Machines, so no machine score appears on this assessment — or in your LMS gradebook — until then. See [Send grades to EXAMIND](../../feedback-machines/what-students-see.md#send-grades-to-examind).
{% endhint %}
