---
icon: robot
description: >-
  What a Feedback Machine is, what it can evaluate, and how you and your
  students reach it — through Canvas or direct login.
---

# Get Started

Feedback Machines is a system that harnesses leading-edge AI models — such as those from Anthropic, Google, and OpenAI — to auto-grade and provide detailed, criteria-aligned feedback on qualitative student work: essays, memos, case studies, presentations, EXAMIND Simulations, and more.

You configure a **Feedback Machine** by giving it your assignment instructions and a grading rubric — or have one generated for you. It then evaluates each student submission against those criteria, returning both a grade and detailed feedback tied to your criteria.

{% hint style="success" %}
**No rubric yet? You don't need one to start.** Feedback Machines can generate a rubric for you to the highest pedagogical standards. Just direct it on the qualities that matter for your learning outcomes, and it turns them into a complete, criteria-based rubric you can review and adjust.
{% endhint %}

## How you and your students reach it

You — and your students — can use Feedback Machines two ways:

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th></tr></thead><tbody><tr><td><strong>Using Canvas</strong></td><td>Reach Feedback Machines from your Canvas course — no separate login for students.</td><td><a href="using-canvas.md">using-canvas.md</a></td></tr><tr><td><strong>Without Canvas</strong></td><td>Sign in directly at feedbackmachines.com — no LMS required. The quickest way to try it yourself.</td><td><a href="without-canvas.md">without-canvas.md</a></td></tr><tr><td><strong>Through EXAMIND assessments</strong></td><td>Auto-grade an Essay, Simulation, or File Upload assessment; students reach the feedback from their self review.</td><td><a href="feedback-on-examind-assessments.md">feedback-on-examind-assessments.md</a></td></tr></tbody></table>

{% hint style="warning" %}
**Feedback Machines is a separate product from the EXAMIND Platform**, with its own setup — configuring one doesn't configure the other. Its only built-in **LMS integration** is **Canvas**; with any other LMS (or none), use **direct login** (see [Without Canvas](without-canvas.md)).
{% endhint %}

## What it can evaluate

Feedback Machines works with any assignment a student can submit as text, `.docx`, `.pdf`, or an audio or video recording, including:

* Essays and reports
* Business memos and emails
* Letters
* Case studies
* Negotiation preparation documents
* Negotiation reflections
* Presentation decks (as `.pdf`)
* Recorded presentations, speeches, interviews, and role-plays

Beyond the text itself, Feedback Machines can evaluate **images and visuals inside PDFs**, **document formatting in `.docx` files** — margins, font types and sizes, footers, footnotes, and the like — and **delivery in recordings**, from pace and pauses to tone of voice, slides, and eye contact. For the full picture of what each format carries, see [What a Feedback Machine Can See in Submissions](what-a-feedback-machine-can-see.md).

## Two ways to use it

{% tabs %}
{% tab title="Iterative feedback" %}
Students submit a draft and receive immediate pedagogically optimal feedback aligned with your learning objectives, then revise and resubmit. You can track how many drafts each student submits and how their work improves across iterations.

This mode is built for [skill development](../our-approach/why-iterative-feedback-works.md) — the more feedback-and-revision cycles a student goes through, the more their work tends to improve.
{% endtab %}

{% tab title="Auto-grading" %}
Feedback Machines grades qualitative assignments at scale, producing scores and feedback aligned to your criteria. When configured properly, Feedback Machines exceed human-level inter-rater reliability (e.g. 0.9+ on Quadratic Weighted Kappa).

See [Bulk Grading Assist](bulk-grading-assist.md) to create submissions for a whole class at once, and [Review, Adjust & Approve Results](review-adjust-and-approve.md) to check and release the grades.
{% endtab %}
{% endtabs %}

{% hint style="info" %}
One machine can do both. A machine shows students an improvement-oriented **Feedback** view while they're drafting and a final **Results** view once you approve — and you decide which of those each student gets, and when. See [What Students See](what-students-see.md).
{% endhint %}

## Feedback Machines and EXAMIND assessments

Feedback Machines can also auto-grade assessments in the EXAMIND Platform. Once a Feedback Machine is linked to an assessment, it evaluates each student's work against your criteria. Three assessment types can be linked:

* [**Essay**](../build/assessments/essay-assessments.md) — the student's written response.
* [**Simulation**](../build/assessments/simulation-assessments.md) — the student's interaction with the AI.
* [**File Upload**](../build/assessments/file-upload-assessments.md) — the PDF or Word files, or the audio or video recording, the student uploads.

Once the integration is switched on for your institution, you link a machine yourself from the assessment builder (**Link Feedback Machine**) — no need to involve us for each assessment. Each assessment links to its own machine. When feedback is ready, a **See Feedback** button on the review opens it in Feedback Machines — for you, and for students during their [self review](../grade/self-review.md) window; what students see there is [controlled in the machine](what-students-see.md).

{% hint style="warning" %}
**Students can only reach See Feedback while a Self Review window is open.** Linking the machine doesn't open the review: add an availability window on the assessment's **Self Review** page, or students see a greyed-out **Review** button and never get to the feedback. The full path — machine, link, window — is in [Feedback on EXAMIND Assessments](feedback-on-examind-assessments.md).
{% endhint %}

{% hint style="info" %}
This is a **separate integration** from the Canvas LTI above. Linking a Feedback Machine to an EXAMIND assessment happens inside the EXAMIND Platform and doesn't require Canvas. If **Link Feedback Machine** is greyed out, the integration hasn't been enabled for your institution yet — [contact us](mailto:support@examind.io) to have it activated.
{% endhint %}

### The class behind a linked course

The first time an assessment in a course links a machine, Feedback Machines asks which of your classes that course should use — an existing class, a copy of one, or a new one. Every machine the course links from then on belongs to that class, which is what lets the instructors in it manage the machines and read the results.

### Unlink a machine

Unlinking happens in Feedback Machines, not in the EXAMIND builder. Open the machine's **⋮** menu and choose **Modify** or **Settings**: a banner across the top of the page names the EXAMIND assessment this machine grades, with **Unlink** beside it. The dialog states the consequences before you confirm — grades and feedback already delivered are kept on both sides, submissions already graded stay in the machine, and the assessment becomes unlinked, so an instructor can link a different machine (or the same one again) from its builder.

Unlinking the **last** machine in the class still linked to that course also releases the course's class, and the dialog says so up front. The next assessment that links starts from the class question again, which is how a course that landed on the wrong class gets another choice. If other assessments in the course are still linked to machines, the course keeps its class, and Feedback Machines tells you so.

## Next step

[Build a Feedback Machine →](build-a-feedback-machine.md)
