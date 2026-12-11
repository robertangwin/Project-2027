# Manual iPhone / PWA test checklist

Run this on the real device after deploying.

## Install and storage
- [ ] Open the Pages URL in Safari, then Share → Add to Home Screen. The icon shows the orange shield with "27".
- [ ] Launch from the Home Screen. It opens full-screen with no Safari bars, and the status bar is readable.
- [ ] Settings → Data → Import preset file (from Files). The profile, Wed/Thu/Fri kindy days and pets all appear.
- [ ] Settings → Data → Request persistent storage. Note the result.

## Today
- [ ] Shows DAY N for today, the correct template for the weekday, and the clock ticking.
- [ ] On Wed/Thu the timeline has 08:20–09:00 drop-off and 14:20–15:00 pickup. On Fri pickup is 11:20–12:00.
- [ ] Tick a block. You get the XP float and sound (if enabled). Close the app fully, reopen, and it's still ticked.
- [ ] Untick it. XP goes back down.
- [ ] ⋯ → Reschedule to tomorrow. The block shows "Rescheduled" and the % doesn't drop.
- [ ] Turn on Kids up early. Non-essential morning blocks show as Excused.
- [ ] Start a timer on a block, lock the phone for 2 minutes, then unlock. The elapsed time is correct.

## Health
- [ ] Water +400, +500, +250 = 1150. Undo gives 900.
- [ ] Start a fast and close the app. Reopen 10+ minutes later and the countdown is correct. End the fast early: no negative message.
- [ ] Training → Start the routine. Enter kg and reps, tick a set, and the rest timer counts down. Lock and unlock: the timer is still correct.
- [ ] Finish the session. Strength XP is awarded once, and Today's strength block is ticked.

## Work & Life
- [ ] Add a car: purchase $1,000, expense $500, 10 h, sold $2,500. You see $1,000 profit, 66.67% ROI and $100/h.
- [ ] Add a print job: 100 g at $20/kg. The material cost is $2.00.
- [ ] Add a transfer between two accounts. Income and spending stay the same.
- [ ] Inbox capture, then Schedule it for tomorrow. It appears in tomorrow's recurring tasks.

## Data and offline
- [ ] Export a backup and save it to Files. Restore it: the preview appears, then Merge.
- [ ] Turn on Airplane Mode and relaunch the app. It loads and still works.
- [ ] Rotate to landscape or use an iPad. The layout adapts with no sideways scrolling.

## Accessibility and preferences
- [ ] Turn on iOS Reduce Motion. Animations are suppressed.
- [ ] Turn Commander profanity off. No profanity appears anywhere, including the tagline.
- [ ] VoiceOver reads the checkbox labels ("Complete …") and the tab names.
