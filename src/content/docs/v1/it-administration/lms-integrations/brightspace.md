---
title: Brightspace
description: This article shows you how to install EXAMIND using LTI in Brightspace.
---

## Step 1: Send info to EXAMIND

In order for EXAMIND's iframe to load within your Brightspace instance, EXAMIND must white-list your Brightspace domain by adding it to its _content-security-policy_ HTTP header. Please send us your production Brightspace Instance URL (example: https://devcop.brightspace.com).

Information can be emailed to [**support@examind.io**](mailto:support@examind.io).

---

## Step 2: Register LTI Tool

From the **Admin Tools** menu, click **Manage Extensibility**:

![](@assets/lms-setup-brightspace-01.png)

From the **LTI Advantage** tab, click **Register Tool**:

![](@assets/lms-setup-brightspace-02.png)

Choose **Dynamic**, and add one of the following **Tool initiation registration endpoints**:

* For US data center users: https://lti.examind.io/register
* For Canadian data center users: https://lti-ca.examind.io/register

![](@assets/lms-setup-brightspace-03.png)

Click **Register** and a new tab will open.

:::note
When registering a tool in Brightspace, a new tab will open and perform several redirects before remaining blank - this is a known issue that doesn't affect proper tool registration. Despite the blank page, your tool will be correctly registered in the system; simply close this tab and return to the `Register a Tool` page to continue.
:::

From the **Admin Tools** menu, click **Manage Extensibility**:

![](@assets/lms-setup-brightspace-04.png)

From the **LTI Advantage** tab, click **All**, filter, find, and click **EXAMIND**:

![](@assets/lms-setup-brightspace-05.png)

Enable **EXAMIND**:

![](@assets/lms-setup-brightspace-06.png)

Ensure that the following 3 extensions are enabled:

![](@assets/lms-setup-brightspace-07.png)

The registration fills in EXAMIND's **Substitution Parameters** for you. They look like this:

![](@assets/lms-setup-brightspace-08.png)

**Save** your changes without closing, as we will need to configure deployments next.

## Step 3: Add Deployment

From the **EXAMIND** LTI Tool page, click **View Deployments**:

![](@assets/lms-setup-brightspace-09.png)

Click **New Deployment**:

![](@assets/lms-setup-brightspace-10.png)

Select the **EXAMIND** tool and give it a name:

![](@assets/lms-setup-brightspace-11.png)

Ensure the the following extensions are enabled:

![](@assets/lms-setup-brightspace-12.png)

Enable the following **Security Settings**:

![](@assets/lms-setup-brightspace-13.png)

Enable the following **Configuration Settings**:

![](@assets/lms-setup-brightspace-14.png)

Click Add Org Units and in the popup, select which organizations or courses should have access to EXAMIND:

![](@assets/lms-setup-brightspace-15.png)

Create Deployment.

---

## Step 3: Add Link

From the deployment page, click **View Links**:

![](@assets/lms-setup-brightspace-16.png)

Click **New Link**:

![](@assets/lms-setup-brightspace-17.png)

Name the new link and set the URL to one of the following

* For US data center users: https://lti.examind.io/
* For Canadian data center users: https://lti-ca.examind.io/

For **Type**, select **Deep Linking Quicklink:**

![](@assets/lms-setup-brightspace-18.png)

Click **Save and Close**.

---

## Step 4: Assessment Deeplink

Refer to [Assessment Deeplink](/v1/examind-platform/get-started/lms-integrated/assessment-deeplink/brightspace) for instructions on how to link a Brightspace activity to an EXAMIND assessment.
