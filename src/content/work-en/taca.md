---
category: iOS app
headline: "Neapolitan Pomodoro timer for iOS"
summary: "Timer A Cosc Aperte, the “open-legs timer”: a Pomodoro inspired by Naples’ open-legs lemonade. The glass fills up while you work, and at the end it explodes."
description: "TACA, a Pomodoro timer for iOS inspired by Naples’ open-legs lemonade: the glass fills up while you work, and when time is up it explodes."
role: Idea, design and development
coverAlt: "TACA running: the glass fills with lemonade as the timer counts."
note: "made with Claude Code"
---

In summer, Naples drinks “limonata a cosce aperte”, open-legs lemonade: lemon, water and a teaspoon of baking soda that makes it foam up all at once, so much that you have to spread your legs to drink it. TACA takes that ritual and turns it into a Pomodoro timer.

## The screen is a glass

Choose how many minutes, pour, and the lemonade rises as time goes by. Ice cubes, lemon slices and summer emoji drop into the liquid and float with real physics. When time is up, in goes the baking soda and everything explodes into a mountain of foam. Cheers!

![Choosing the duration, with presets for 5′, 15′, 25′, 45′ and 60′.](../../assets/work/taca/01.webp)
![The glass filling up as the stream pours, with the time at the top.](../../assets/work/taca/02.webp)
![The full glass, with ice and lemon slices floating.](../../assets/work/taca/03.webp)
![End of the session, in Italian: “Cheers! You completed 5 min of focus”.](../../assets/work/taca/04.webp)

## Time measured in ice

About one cube a minute, sometimes with a lemon slice or a summer emoji. The objects bump, spin and float in different ways: some stay on the surface, some stop halfway, some settle on the bottom. And if you tilt the phone, the surface stays level.

## Made with Claude Code

I designed and built TACA together with Claude Code:

- **SwiftUI** for the interface and **SpriteKit** for the physics of ice and lemons.
- A **Live Activity** for the Lock Screen and the Dynamic Island, plus a notification at the end of the session.
- **Liquid Glass** and the Human Interface Guidelines: VoiceOver, Dynamic Type, Dark Mode and Reduce Motion.
