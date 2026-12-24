---
title: Offline Behavior
description: What students see when they lose their connection, and what happens to their work if they submit or run out of time offline.
---

## Overview

When a student disconnects from the internet during an assessment, the student can continue working seamlessly without interruption. Offline progress is queued and automatically saved to the server upon reconnection. Tactical deterrents also function offline for enhanced academic integrity.

In the assessment, students will see a subtle indication that they are offline. This design optimizes focus so that students are not distracted if they lose internet connection.

![Status beside the question number, reading Saving in red while offline and Saved! in blue once back online](@assets/offline-behavior-01.png)

If a student remains offline when they submit their assessment, one of the following three things will occur:

### Scenario 1

A student comes back online _before_ they submit their assessment or run out of time.

**Result:** Everything is fine and all progress is uploaded to the server.

### Scenario 2

A student comes back online _after_ they submit their assessment or run out of time.

**Result:** Changes made offline are saved, but held for a review. EXAMIND's support team is notified immediately on submission and will examine the assessment logs within the same business day. If no suspicious behavior is present, the assessment is finalized and added to the results page. If there is indication of suspicious behavior, the instructor is informed and presented evidence to make a decision on how to proceed.

### Scenario 3

A student attempts to close their browser while offline.

**Result:** A browser-system warning will appear to notify the student that changes may not be saved if they proceed.

:::note
It is important that students do not close the browser until their progress has been submitted to the server. Progress will be lost if a student ignores this message.
:::

## Offline Submissions

The User Interface (UI) will adapt for students who are offline. If there are any unsaved changes while the student went offline, we will display the following on screen.

![Hang tight message saying the work is still submitting and nothing will be lost if the student stays](@assets/offline-behavior-02.png)

After 10 seconds of attempting to connect, the screen will update.

![Warning that EXAMIND is trying to stabilize the internet, with advice to contact support after a couple of minutes](@assets/offline-behavior-03.png)

At any time during this waiting period, if the student attempts to close their browser, the browser-system warning will appear.

## Time Limit Reached

If the student runs out of time while offline and there are unsaved changes, the "time ran out" message will update accordingly.

![YOUR TIME HAS RUN OUT message asking the offline student to keep the browser open until back online](@assets/offline-behavior-04.png)

At any time during this waiting period, if the student tries to close their browser, they will see the same browser-system warning.

![Browser prompt over the time ran out message, asking Leave site? and warning that changes may not be saved](@assets/offline-behavior-05.png)

## Computer Shutdown

If the student shuts down the computer while offline, there is a chance that the student won't receive the browser warning and therefore risk losing their data. This problem is more prevalent on computers running Windows than computers running macOS.

Regardless of the operating system used, it is advisable to ask students not to attempt a computer shutdown until they receive confirmation that their assessment has been submitted successfully.
