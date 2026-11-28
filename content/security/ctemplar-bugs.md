---
title: CTemplar Bugs
date: 2021-01-05T21:40:47Z
status: unlisted
legacy:
  tokens: ['2vlnIJPg1j']
---

- Notification Panel Opens Wrong Email
- Back Button Closes App, when opened via notification
- Unable to Interact with email message body
- Invalid Email Address
- Swipe right on messages is hard to use
- Multiple, Unrelated Loading Circles
- Search Inbox Only Filters Currently Visible Emails
- Mail is sometimes not Delivered
- Persistent "Saving Mail" Notification gets "stuck"
- Archiving/ Deleting email causes it to return a few seconds later


I've been experimenting by using CTemplar as my secondary email app for the past 8 weeks. I like the mission, but I've come across a number of bugs in the Android app, which I experience on a daily basis. I have outlined a few of them below, as well as the probable cause, which may help you in fixing them. If you need any more details, I'd be happy to help. Some of these issues are very minor, others are more severe.

I am using a Google Pixel 4, running Android 10

## Notification Panel Opens Wrong Email

When I tap on an email from the system notification panel- the wrong message opens. This happens when I have several new or unread messages.

**Probable Cause**: Referencing messages by their index (0 - *n*) rather than the unique message ID. This is done several places in the code (see [`ViewMessagesAdapter.java`](https://github.com/CTemplar/android/blob/master/app/src/main/java/mobileapp/ctemplar/com/ctemplarapp/message/ViewMessagesAdapter.java#L70)), and could also cause more serious errors elsewhere.

## Back Button Closes App, when opened via notification

After taping an email in the notifications menu, and then pressing the *back* arrow icon in the top left of the screen, the entire app closes. If you then reopen the app, from the app draw or Android task view, it remains on the current message, and again pressing the *back* arrow closes the app. This makes it impossible to navigate to the inbox view, without using the Android task manager to Force Kill the CTemplar app. Coupled with the above issue, where the wrong email opens, this becomes really frustrating, as you need to manually destroy the app instance, in order to try to find the correct email, that you intended to open.

**Probable Cause**: The [`onBackPressed()`](https://github.com/CTemplar/android/blob/master/app/src/main/java/mobileapp/ctemplar/com/ctemplarapp/main/MainActivity.java#L186) is just popping the last activity of the stack, and not taking a more contextual approach, or landing on the inbox view if the there is no previous screen.

## Unable to Interact with email message body

When a message is open, if you attempt to select, or copy any line of text, the email immediately collapses, making it impossible to interact with the message body. This can be frustrating, as it's a common task to want to copy a URL or other data from an email.

**Probable Cause**: In [ViewMessagesAdapter.java](https://github.com/CTemplar/android/blob/master/app/src/main/java/mobileapp/ctemplar/com/ctemplarapp/message/ViewMessagesAdapter.java#L88)\#88 there is no check for long press. It could be fixed by using `GestureDetector`'s `SimpleOnGestureListener`, to check if the `MotionEvent` is a longpress, and if it is, then ignore the call to your `switchVisibility()` function.

## Invalid Email Address

When sending a message, or adding a contact where the email contains an `=` in the first part, an error message is displayed saying `"Enter Valid Email Address"`. It is valid to include such a character in an email address, and this is commonly used in mail forwarding services, such as [AnonAddy - to send a message from an alias](https://anonaddy.com/help/sending-email-from-an-alias/). There are also other conditions, that cause this error, which can be frustrating to not be able to proceed in sending an email.

**Probable Cause**: This is caused by by the regex pattern, `EMAIL_LIST` defined in [`EditTextUtils.java`](https://github.com/CTemplar/android/blob/master/app/src/main/java/mobileapp/ctemplar/com/ctemplarapp/utils/EditTextUtils.java#L22)\#22 (and called in `onClickSend()` in [`SendMessageFragment.java`](https://github.com/CTemplar/android/blob/master/app/src/main/java/mobileapp/ctemplar/com/ctemplarapp/message/SendMessageFragment.java#L495)\#495, among other places). It can be fixed, by changing this pattern, from: `(([, ]?)+[a-zA-Z0-9+._%\-+]{1,256}@[a-zA-Z0-9][a-zA-Z0-9\-]{0,64}(\.[a-zA-Z0-9][a-zA-Z0-9\-]{0,25})+)+`, to: `(([, ]?)+[a-zA-Z0-9+._%\-+=]{1,256}@[a-zA-Z0-9][a-zA-Z0-9\-]{0,64}(\.[a-zA-Z0-9][a-zA-Z0-9\-]{0,25})+)+` (note additional `=` at char 27). However, there are still use cases where this fails, using a proven regex (such as [this one](http://emailregex.com/)), may be a better option.

Edit: I've [submitted a PR](https://github.com/CTemplar/android/pull/241) for this now

## Swipe right on messages is 'clunky'

This is quite a minor one, but from the main index view, when attempting to swipe right on a given message (to reveal the 'spam', 'folder' and 'delete' icons), you need to get an exact horizontal movement, in order to not trigger the swipe down ( to refresh) action. It's minor, but gets really annoying when attempting to quickly organize your inbox, of several hundred emails.

**Probable Cause**: `touchListener` and `swipeRefreshLayout` are conflicting in [`InboxFragment.java`](https://github.com/CTemplar/android/blob/master/app/src/main/java/mobileapp/ctemplar/com/ctemplarapp/main/InboxFragment.java)

## Multiple, Unrelated Loading Circles

Another minor one, but there are 2 loading spinners- one black with a white background which appears from the top of the screen, and a second that's red with no background which displays in the center of the screen. I believe that the top one indicates fetching new emails, and the middle one is for loading existing emails- but this is confusing, and makes it unclear what is going on. Especially since the both seem to constantly be displaying at the same time, and they follow different designs. There's also a third loading spinner, which sometimes appears randomly.

**Probable Cause**: This seems to just be caused by code duplication, rather than reuse, causing styles to diverge as iterations happen, or unclear UX design not properly specifying the use case for Loading

## Search Inbox Only Filters Currently Visible Emails

When searching for emails using the search bar, the only results returned are emails which were at the top of the inbox- it doesn't seem to be properly fetching all messages from the server. This can be confusing, when the `"No results found"` label shows up, even though you are certain that an email matching the search term exists, in the inbox

**Probable Cause**: Within [`InboxFragment.java`](https://github.com/CTemplar/android/blob/master/app/src/main/java/mobileapp/ctemplar/com/ctemplarapp/main/InboxFragment.java#L263), the `SearchView` displays results from `adapter.filter(text);`, which instead of searching all mail, it is merely filtering the currently visible results. If the app isn't storing older messages, then the search feature should be delegated to the server-side

## Mail is not Delivered

I wasn't able to debug this too far, but quite often someone has emailed me, or I've sent a message to myself- and it just never arrives in my inbox. It's marked as sent by the other server, but never shows up in the CTemplar mailbox. The first time it happened, I thought it was an unlucky blip, but I've now experienced it on 6 other occasions, and those are just the times I know about. In all these situations, they were coming from email addresses/ servers that I had previously sent or received messages to/ from, so it doesn't sound like they're being blocked for spam. But could it be some kind of rate limiting? Maybe unrelated, but I used to receive an average of 450 messages per month, but since switching to CTemplar, it has dropped to 320.

It makes me nervous to think their may have been important mail sent to me that possibly never got through. But since it's a server-side issue, I've not been able to debug it too far, so I might need a bit more time on this.

## Persistent "Saving Mail" Notification gets "stuck"

In some situations, the "Saving Mail" update status, which displays as a notification, does not seem to disappear. The only way to clear is, for me, was to reboot the device. This gets a bit annoying after a while. You can see a screen recording of what I mean, [here](https://i.ibb.co/LJBrtLS/ctemplar-saving-mail-persistant-notification.gif)

**Probable Cause**: In [SendMailService.java](https://github.com/CTemplar/android/blob/master/app/src/main/java/mobileapp/ctemplar/com/ctemplarapp/services/SendMailService.java#L152) \#147 the `NotificationCompat` has `setOngoing(true)`, yet it never gets cleared