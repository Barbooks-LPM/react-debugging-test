# TaskFlow — 1 Hour Debugging & Technical Assessment

## Setup

```bash
npm install
npm run dev
```

Open the app at the printed local URL. It's a small task manager: search, add,
complete, delete, and inline-edit (double-click a task title) tasks.

## What to do

The app has **5 real, reproducible bugs**. Find each one, explain *why* it
happens, and fix it. Then complete **1 short feature** at the end.

You have **60 minutes**. Suggested pacing:

- ~40 min: bugs (roughly 6–8 min each — some are quick, one or two are sneaky)
- ~15 min: the feature
- ~5 min: write down what you found

**You're welcome to use AI tools (Claude, ChatGPT, Copilot, etc.).** That's
expected, not penalized. But for each bug, be ready to explain in your own
words:
1. What the actual root cause is (not just what the suggested patch was)
2. Why your fix addresses that root cause, and not just the symptom
3. Any case where an AI-suggested fix looked plausible but was wrong, and how
   you caught it

We care more about your debugging process and understanding than about
whether you use a tool to help write the patch.

## Bugs to find

No spoilers here on purpose — that's the point. As hints, here's *how* to
notice each one, not what causes it:

1. **Search feels broken under normal typing speed.** Type a query, then
   quickly change it. Watch the result list closely.
2. **Checking a box sometimes does nothing — until it doesn't.** Try
   toggling a task, then interacting with something else afterward.
3. **The "completed" count in the stats bar doesn't behave.** Add or
   complete a few tasks and watch the number (or lack of change).
4. **Add two tasks quickly, one after another.** Watch the toast at the
   bottom of the screen.
5. **Double-click to edit a task, then delete a *different* task above it,
   then double-click to edit again.** Watch closely which task's edit state
   appears where.

Some of these will *look* fine at first glance and only misbehave under
specific interaction sequences — that's intentional. Reading the code is a
good start, but you'll need to actually click around to catch a couple of
these.

## The feature (after the bugs)

Add a **"Clear completed"** button near the stats bar that removes all
completed tasks in one click, and correctly updates the task count and
completed count.

This is a small feature, but it's a trap for anyone who patched a bug
above with a band-aid instead of a real fix — if bug #2 or #3 above are
still lurking, this feature will expose it immediately.

## Submitting

Please provide:
- Your changed files (or a diff / PR)
- A short written note (a few sentences per bug is plenty) covering the 3
  points above for each bug you fixed
