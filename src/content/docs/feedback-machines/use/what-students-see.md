---
title: What Students See
description: The two views a student can see — Feedback while they're drafting, Results once the grade is final — and the settings that control each.
---

A Feedback Machine shows a student two different things at two different moments, and you control each one separately:

* The **Feedback** view is for improving the next draft: strengths, areas for development, and specific suggestions in order of impact.
* The **Results** view is the grade of record: the final score, the key takeaways to carry forward, and the rubric parts with their scores.

Keeping these apart is what lets one machine serve both purposes — unlimited practice while the work is in progress, then a single authoritative result at the end.

:::note
You always see everything, on every submission, regardless of these settings. They govern what **students** see. See [Review, Adjust & Approve Results](/feedback-machines/review-adjust-and-approve) for the reviewer's side.
:::

## The settings

You set these on the **Access and Visibility** card in the machine's **Configure & Publish** step, and can change them anytime.

### Machine

| Setting | Options |
| --- | --- |
| **Enable access for students** | On: students can open the machine and submit to it. Off: they can't open it in Feedback Machines, though they can still submit through a linked EXAMIND assessment. |
| **Show machine evaluation criteria** | **Always**, **After first submission**, or **Never** — whether students can see what the machine checks in each submission: its questions, with the levels and points for each. |

### Feedback and results

Two boxes shape what each view contains:

| Setting | What it does |
| --- | --- |
| **Include score estimates** | Off by default: students get feedback without numbers. On: estimated points and percentages appear with the feedback. |
| **Include detailed reasoning behind each score** | Off by default: students see each rubric part with its score and summary. On: they can also expand each part for the criterion-by-criterion evaluation and the reasoning behind each score. |

Then two groups of tick boxes decide when each view appears — **Before you approve, students see** and **After you approve, students see**, each with **Feedback** and **Results**:

| Tick box | What it means |
| --- | --- |
| **Feedback** before you approve | Students get feedback on every submission as soon as it's evaluated. Untick it and students get no feedback at all. |
| **Feedback** after you approve | An approved submission keeps its feedback alongside its results. Unticked, feedback on that submission gives way to the results. Needs feedback before approval. |
| **Results** before you approve | Results appear immediately after every submission, without waiting for you. Needs results after approval. |
| **Results** after you approve | Results appear once you approve. Untick it and students never see results here — you release grades in your LMS instead. |

New machines start with **Feedback** ticked before approval and **Results** ticked after it. A **With these settings** summary at the end of the step spells out what a student sees before and after you approve, for each way they can submit.

:::tip
**Leaving detailed reasoning off doesn't hide the justification.** Students still see every rubric part with its score *and* its written summary — enough to understand and trust the grade. What's hidden is the criterion-level reasoning underneath.
:::

## Approval is the flip

With the default settings, approval is the single moment that changes what a student sees:

1. **While drafting.** The student submits as often as they like and gets the Feedback view each time. No final score.
2. **You review and approve** their final submission (see [Review, Adjust & Approve Results](/feedback-machines/review-adjust-and-approve)).
3. **The student's view flips.** Feedback on that submission gives way to Results: the final score, key takeaways, and the rubric parts — with **Reviewed and approved by** *your name* and the date, so the grade reads as a human decision rather than a machine output.

Un-approving reverts the student's view immediately.

:::caution
Approval reveals only what you've ticked. With **Results** unticked after approval, approving a submission does not reveal results to the student — approval is for your records and your LMS. Approval decides *when* results appear, not *whether* they can.
:::

## While a student is waiting

If a student has no Feedback view and no Results view yet — a final submission that's graded but not yet approved, for instance — they see a short message telling them their work is awaiting review, or that results will be released elsewhere. They never see an empty page or a partial score.

## Submissions that come from EXAMIND

When a machine is linked to an EXAMIND assessment ([Essay](/examind-platform/build/assessments/assessment-types/essay-assessments), [Simulation](/examind-platform/build/assessments/assessment-types/simulation-assessments), or [File Upload](/examind-platform/build/assessments/assessment-types/file-upload-assessments)), the Configure step adds two more cards.

### How to treat submissions from EXAMIND

| Option | What it means |
| --- | --- |
| **Drafts and final work** | Submissions from the linked assessment behave like any other submission (the default). Approving one makes it final. |
| **Practice only** | They get feedback only, and no final results — unless you approve one, which releases its results. |
| **Final work only** | They are final submissions — no feedback; results appear per the tick boxes above. |

This matters because an EXAMIND assessment is usually a graded, one-shot submission, while the same machine may also be open for practice. **Final work only** is how you keep a single machine from handing a student improvement suggestions on work they've already submitted for a grade.

The card shows, for each option, what it does with your other settings: what the student sees before and after you approve, the comment sent with the grade, whether the submission is listed as awaiting your review, and the grading standard. Work treated as **Final work only** is what the machine's **Final submissions** standard covers, if you've set one. See [the evaluation standard](/feedback-machines/build-a-feedback-machine/how-scoring-works#the-evaluation-standard).

:::note
**Approving makes practice work final.** Approving a submission treated as practice is a deliberate act that releases its results. What approval can't override is **Results** unticked after approval.
:::

### Grades sent to EXAMIND

This card decides when the machine's score travels back to the linked assessment — and from there to your LMS gradebook, if the assessment [posts grades](/examind-platform/get-started/lms-integrated/post-grades).

| Option | What it means |
| --- | --- |
| **When I approve** | No score reaches EXAMIND until you approve the submission, so none is recorded against the attempt until then and the first grade a student sees in EXAMIND is the one you approved. The feedback doesn't wait for approval: students can open the submission in Feedback Machines from their review as soon as it arrives there and see the feedback the moment it is evaluated, and what a student finds follows the settings above. |
| **Auto-post when the machine's evaluation finishes** | The score reaches EXAMIND a few minutes after each submission, before you've reviewed it. Approving sends it again, carrying the takeaways and summaries you edited. |

New machines start on **When I approve**. Machines that predate the setting auto-post until you change it.

A machine on **When I approve** holds every evaluated result until it is approved, so switching it to auto-post sends all of them. Save counts what the machine is holding and asks first: **Send N held results to EXAMIND now?** Choose **Keep holding** to put the setting back and save nothing, or **Save and send N results** to go ahead. They go out with their current scores and feedback, and on to your gradebook if the assessment posts grades automatically — and **a result that has reached EXAMIND can't be taken back**. You can still review and approve each one afterwards; approving sends your edits.

Delivery runs in the background, and the machine's page reports the release to anyone who can manage the machine: that the results are being sent, then that they're on their way, which usually finishes within a minute. A delivery that fails is retried automatically. If the release itself stops partway, the page says how many were sent — the rest stay held, and you can send them by approving them, or by setting the machine back to **When I approve** and off it again.

Switching the other way, from auto-post to **When I approve**, asks nothing and sends nothing: results already in EXAMIND stay there, and submissions evaluated from then on are held.

:::note
The two cards answer different questions. **How to treat submissions from EXAMIND** governs what the student sees in Feedback Machines; **Grades sent to EXAMIND** governs when the grade appears in EXAMIND and your gradebook. See [Approval and a linked EXAMIND assessment](/feedback-machines/review-adjust-and-approve#approval-and-a-linked-examind-assessment) for the reviewer's side.
:::

:::note
Both cards appear only on machines linked to an EXAMIND assessment. Students reach this view through **See Feedback** on their EXAMIND [self review](/examind-platform/grade/self-review#how-students-get-there) — the detailed feedback and results live in Feedback Machines, not in EXAMIND. **These settings only apply once a Self Review window is open on the assessment**: without one, students can't open the review at all, whatever you choose here. See [Feedback on EXAMIND Assessments](/feedback-machines/get-started/feedback-on-examind-assessments).
:::

## Backwards compatibility

These settings were introduced in September 2026, replacing the earlier **Points** and **Rubric view** switches.

Machines created before then continue to work exactly as they did. Their old choices map onto the new, more flexible settings automatically: feedback stays always-on, score estimates follow what Points was set to, and the results view follows Rubric view. Nothing changes for your students unless you change it yourself.

Machines created since start with the defaults above — feedback without numbers on every draft, and results once you approve.
