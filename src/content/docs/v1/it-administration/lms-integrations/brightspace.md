---
title: Brightspace
description: Register EXAMIND as an LTI tool in Brightspace, deploy it to your org units, and add a Deep Linking Quicklink.
---

## Step 1: Send info to EXAMIND

In order for EXAMIND's iframe to load within your Brightspace instance, EXAMIND must white-list your Brightspace domain by adding it to its _content-security-policy_ HTTP header. Please send us your production Brightspace Instance URL (example: https://devcop.brightspace.com).

Information can be emailed to [**support@examind.io**](mailto:support@examind.io).

---

## Step 2: Register LTI Tool

From the **Admin Tools** menu, click **Manage Extensibility**:

![Admin Tools menu opened from the gear icon, with Manage Extensibility highlighted under Organization Related](@assets/lms-setup-brightspace-01.png)

From the **LTI Advantage** tab, click **Register Tool**:

![LTI Advantage tab and its Register Tool button, both highlighted](@assets/lms-setup-brightspace-02.png)

Choose **Dynamic**, and add one of the following **Tool initiation registration endpoints**:

* For US data center users: https://lti.examind.io/register
* For Canadian data center users: https://lti-ca.examind.io/register

![Register a Tool page with Dynamic selected and the US registration endpoint, https://lti.examind.io/register, entered](@assets/lms-setup-brightspace-03.png)

Click **Register** and a new tab will open.

:::note
When registering a tool in Brightspace, a new tab will open and perform several redirects before remaining blank - this is a known issue that doesn't affect proper tool registration. Despite the blank page, your tool will be correctly registered in the system; simply close this tab and return to the `Register a Tool` page to continue.
:::

From the **Admin Tools** menu, click **Manage Extensibility**:

![Admin Tools menu opened over the Register a Tool page, with Manage Extensibility highlighted](@assets/lms-setup-brightspace-04.png)

From the **LTI Advantage** tab, click **All**, filter, find, and click **EXAMIND**:

![LTI Advantage tab filtered to All and searched for examind, with the EXAMIND tool listed as Disabled](@assets/lms-setup-brightspace-05.png)

Enable **EXAMIND**:

![Edit EXAMIND page with the Enabled switch turned on and highlighted](@assets/lms-setup-brightspace-06.png)

Ensure that the following 3 extensions are enabled:

![Tool extensions with Assignment and Grade Services, Deep Linking, and Names and Role Provisioning Services selected](@assets/lms-setup-brightspace-07.png)

The registration fills in EXAMIND's **Substitution Parameters** for you. They look like this:

![Substitution Parameters list of 18 name and value pairs covering course offering, section, resource link, user, and context](@assets/lms-setup-brightspace-08.png)

**Save** your changes without closing, as we will need to configure deployments next.

## Step 3: Add Deployment

From the **EXAMIND** LTI Tool page, click **View Deployments**:

![View Deployments link highlighted above the Save and Close, Save, and Cancel buttons](@assets/lms-setup-brightspace-09.png)

Click **New Deployment**:

![External Learning Tools page with the New Deployment button highlighted on the LTI Advantage tab](@assets/lms-setup-brightspace-10.png)

Select the **EXAMIND** tool and give it a name:

![Deploy Tool page with Enabled on, Auto Migrate Links off, and EXAMIND entered for both Tool and Name](@assets/lms-setup-brightspace-11.png)

Ensure the the following extensions are enabled:

![Deployment extensions with grade, deep linking, and names and role services selected, and Platform Notification Service greyed out](@assets/lms-setup-brightspace-12.png)

Enable the following **Security Settings**:

![Security Settings with every option selected except Anonymous, including org unit, user, link, and classlist information](@assets/lms-setup-brightspace-13.png)

Enable the following **Configuration Settings**:

![Open as External Resource, Grades created by LTI will be included in Final Grade, and Auto Create Grade Items all selected](@assets/lms-setup-brightspace-14.png)

Click Add Org Units and in the popup, select which organizations or courses should have access to EXAMIND:

![Add Org Units button highlighted under Make tool available to](@assets/lms-setup-brightspace-15.png)

Create Deployment.

---

## Step 3: Add Link

From the deployment page, click **View Links**:

![Brightspace Deployment Details dialog with the View Links link highlighted below the Deployment Id](@assets/lms-setup-brightspace-16.png)

Click **New Link**:

![Links page for the EXAMIND deployment, still empty, with the New Link button highlighted](@assets/lms-setup-brightspace-17.png)

Name the new link and set the URL to one of the following

* For US data center users: https://lti.examind.io/
* For Canadian data center users: https://lti-ca.examind.io/

For **Type**, select **Deep Linking Quicklink:**

![Create Link page with Name EXAMIND, URL https://lti.examind.io/, and Type Deep Linking Quicklink highlighted](@assets/lms-setup-brightspace-18.png)

Click **Save and Close**.

---

## Step 4: Assessment Deeplink

Refer to [Assessment Deeplink](/v1/examind-platform/get-started/lms-integrated/assessment-deeplink/brightspace) for instructions on how to link a Brightspace activity to an EXAMIND assessment.
