---
description: How a Canvas administrator updates the custom fields of an existing EXAMIND installation.
---

# Canvas: Update Custom Fields

EXAMIND reads course, section, user and assignment details from **custom fields** on its Canvas developer key. When EXAMIND adds a custom field, new installations get it automatically, but an existing installation keeps the fields it was installed with until an administrator updates them.

How you update them depends on how EXAMIND was installed:

* **Installed with a JSON URL or manual entry:** edit the EXAMIND key in Canvas and change its **Custom Fields** ([Option A](#option-a-edit-the-custom-fields-in-canvas)).
* **Installed with Dynamic Registration:** Canvas doesn't offer a way to edit the custom fields of an app installed by Dynamic Registration, so use the Canvas API ([Option B](#option-b-update-the-custom-fields-with-the-canvas-api)).

Option B also works for any installation, if you prefer the API.

## The current custom fields

```
canvas_login_id=$Canvas.user.loginId
canvas_user_id=$Canvas.user.id
canvas_user_sisid=$Canvas.user.sisSourceId
canvas_section_names=$com.instructure.User.sectionNames
canvas_section_ids=$Canvas.course.sectionIds
canvas_sections=$Canvas.course.sections
canvas_course_id=$Canvas.course.id
canvas_course_start_at=$Canvas.course.startAt
canvas_course_end_at=$Canvas.course.endAt
canvas_term_name=$Canvas.term.name
canvas_term_start_at=$Canvas.term.startAt
canvas_assignment_id=$Canvas.assignment.id
canvas_assignment_points_possible=$Canvas.assignment.pointsPossible
canvas_assignment_unlock_at_iso8601=$Canvas.assignment.unlockAt.iso8601
canvas_assignment_lock_at_iso8601=$Canvas.assignment.lockAt.iso8601
canvas_assignment_due_at_iso8601=$Canvas.assignment.dueAt.iso8601
canvas_assignment_all_due_ats_iso8601=$Canvas.assignment.allDueAts.iso8601
canvas_assignment_allowed_attempts=$Canvas.assignment.allowedAttempts
canvas_assignment_student_attempts=$Canvas.assignment.submission.studentAttempts
```

This list is the same for the US and Canadian data centers.

***

## Option A: Edit the custom fields in Canvas

1. From the **Admin** / **Apps** page, select the **Manage** tab, open **EXAMIND** and edit its configuration.
2. In **Custom Fields**, add any line from [the current custom fields](#the-current-custom-fields) that is missing. Leave the existing lines as they are.
3. Save.

If you don't see a **Custom Fields** box, use [Option B](#option-b-update-the-custom-fields-with-the-canvas-api).

***

## Option B: Update the custom fields with the Canvas API

These steps change only the custom fields of EXAMIND's registration. They don't affect other apps or EXAMIND's other settings.

{% hint style="info" %}
You need a Canvas access token for an administrator of the root account with the **LTI Registrations - Manage** permission. Create one under **Account** / **Settings** / **+ New Access Token**, and delete it when you're done.
{% endhint %}

The commands below are for a macOS or Linux terminal. Set these three values first:

```bash
CANVAS="https://canvas.example.edu"       # your Canvas URL
TOKEN="paste-your-access-token-here"
CLIENT_ID="paste-the-EXAMIND-client-id"   # from the Developer Keys page
```

### Step 1: Find EXAMIND's registration ID

```bash
curl -s -H "Authorization: Bearer $TOKEN" \
  "$CANVAS/api/v1/accounts/self/lti_registration_by_client_id/$CLIENT_ID"
```

The response starts with `{"id":"...` — that `id` is the registration ID. Set it:

```bash
REGISTRATION_ID="paste-the-id"
```

### Step 2: Save a backup of the current configuration

```bash
curl -s -H "Authorization: Bearer $TOKEN" \
  "$CANVAS/api/v1/accounts/self/lti_registrations/$REGISTRATION_ID?include[]=overlay&include[]=overlaid_configuration" \
  -o examind-registration-backup.json
```

### Step 3: Send the complete list of custom fields

{% hint style="danger" %}
**Send the complete list, not only the new field.** The custom fields you send replace all of EXAMIND's custom fields. Sending only the new field removes the others, and EXAMIND launches stop working until they are restored.
{% endhint %}

Save the complete list to a file:

```bash
cat > examind-custom-fields.json <<'EOF'
{
  "overlay": {
    "custom_fields": {
      "canvas_login_id": "$Canvas.user.loginId",
      "canvas_user_id": "$Canvas.user.id",
      "canvas_user_sisid": "$Canvas.user.sisSourceId",
      "canvas_section_names": "$com.instructure.User.sectionNames",
      "canvas_section_ids": "$Canvas.course.sectionIds",
      "canvas_sections": "$Canvas.course.sections",
      "canvas_course_id": "$Canvas.course.id",
      "canvas_course_start_at": "$Canvas.course.startAt",
      "canvas_course_end_at": "$Canvas.course.endAt",
      "canvas_term_name": "$Canvas.term.name",
      "canvas_term_start_at": "$Canvas.term.startAt",
      "canvas_assignment_id": "$Canvas.assignment.id",
      "canvas_assignment_points_possible": "$Canvas.assignment.pointsPossible",
      "canvas_assignment_unlock_at_iso8601": "$Canvas.assignment.unlockAt.iso8601",
      "canvas_assignment_lock_at_iso8601": "$Canvas.assignment.lockAt.iso8601",
      "canvas_assignment_due_at_iso8601": "$Canvas.assignment.dueAt.iso8601",
      "canvas_assignment_all_due_ats_iso8601": "$Canvas.assignment.allDueAts.iso8601",
      "canvas_assignment_allowed_attempts": "$Canvas.assignment.allowedAttempts",
      "canvas_assignment_student_attempts": "$Canvas.assignment.submission.studentAttempts"
    }
  }
}
EOF
```

Then send it. The command prints `200` when Canvas accepts it:

```bash
curl -s -o /dev/null -w "%{http_code}\n" -X PUT \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  --data @examind-custom-fields.json \
  "$CANVAS/api/v1/accounts/self/lti_registrations/$REGISTRATION_ID"
```

### Step 4: Check the result

This prints the custom fields Canvas now sends to EXAMIND:

```bash
curl -s -H "Authorization: Bearer $TOKEN" \
  "$CANVAS/api/v1/accounts/self/lti_registrations/$REGISTRATION_ID?include[]=overlaid_configuration" \
  | python3 -c "import json, sys; f = json.load(sys.stdin)['overlaid_configuration']['custom_fields']; print(len(f), 'custom fields'); print('\n'.join(f'{k}={v}' for k, v in sorted(f.items())))"
```

You should see `19 custom fields`, matching [the current custom fields](#the-current-custom-fields). If any are missing, run Step 3 again with the complete list, or [contact EXAMIND support](mailto:support@examind.io) with your backup file.

***

Once the fields are updated, let us know at [**support@examind.io**](mailto:support@examind.io). There's nothing to change in EXAMIND.
