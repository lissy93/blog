---
title: Vercel Billing, a nightmare which could bankrupt you 😧
date: 2024-03-19T19:58:12Z
status: unlisted
legacy:
  tokens: ['TInVHptbO7']
lineBreaks: true
---

## Update

I Tweeted Vercel support, and they were incredibly receptive. Both support and engineering jumped on a Zoom call with me.

It wouldn't have been incorrect of them to say that my usage was consumed fair and square, and it was my fault for not navigating the dashboard correctly.

But they didn't. Matt and Lee explained exactly where I'd gone wrong, and were super open to feedback on how to improve the process. They've also very kindly said they will refund my excess spend from last period - which is awesome, and so so much appreciated. A huge weight off my shoulders! 😌

Going forwards, I'm going to stick with Vercel and continue to recommend them to other hobbyist developers and corporate clients. Their services are awesome, and (if used correctly) can save both time and money in the long term due to reduced DevOps overhead, and just ease of use.

Sure, they're not perfect, and the dashboard is a bit of a maze. But they were so open to feedback, that I believe this is something that will be improved in the near future. And the billing situation is not them making it deliberately cryptic to squeeze extra cash out of us, but rather just a result of moving quickly.

Oh, and I've very much learned my lesson about proper monitoring and spend management. This is a mistake I will not be making again!! 😄


> <s>If I get a response or resolution back from Vercel, I will share it here.</s>


---

## Original Post:

I've just had the worst day of my year so far. This evening I discovered that I've been hit with an $800 Vercel bill.

If that's the usage I've used, then <u>fair enough</u>, bad management on my part.
<u>BUT</u> I've been constantly monitoring my Vercel dashboard to ensure I wasn't using more than anticipated and I've set spend limits on my account to prevent exactly this.

---

## So how did it happen?

1. **My fault** - One of my apps makes heavy use of Vercel serverless functions, and although usually my usage it fits comfortably within the Pro plan, last month I had a big increase in visitors, causing excess usage.
2. **Vercel's fault** (IMO) - The dashboard made it incredibly unclear that I was racking up a huge bill. My spend limit was totally ignored by Vercel. I didn't get any notifications, and the emails received were sporadic and very cryptic, not explaining the magnitude of this situation.
3. There is no way in your account to modify the maximum execution time for a serverless worker, some of mine were set to a 30 sec timeout, but if I had the power to change this to 15/20 seconds, then this situation wouldn't have happened
4. Cloudflare doesn't play nice with Vercel. I'd previously run this app on a VPS and Cloudflare's rate-limits, user verification and DDoS protection kept everything in check. Not so much after migrating to Vercel. 

---

## The UX Problem

My main complaint, is that the Vercel UI makes it so difficult to prevent these issues.

Follow along with me, I (a Vercel user) wish to check my usage and billing for a given application, so:

I log into my account and am presented with this screen:

![1](https://i.ibb.co/h92qDmh/1-homepage.png)

Not much info there, so I click the project I wish to check usage for:

![2](https://i.ibb.co/rs8v1r4/2-project-page.png)

Still, no info there, so I click the project settings, looking for spend usage:

![3](https://i.ibb.co/mCGPNng/3-project-settings.png)

Again, nothing. So I go to look for it under my account settings.
I click Account (top-left) --> Settings --> Billing
...but it displays nothing at all (similar to [this issue](https://github.com/orgs/vercel/discussions/2662))

![4](https://i.ibb.co/Gdmx39v/4-billing.png)

I carry on clicking around, until the billing interface changes, to what looks correct ($20/month). But there's no sign on this page that I've spent any more than this amount.


![5](https://i.ibb.co/rMvy05q/5-billing-again.png)

...And then I scroll down, to Spend Management. This is the first sign that something is very very wrong. I've used $800 of usage, that's $700 over my $100 spend limit.

![6](https://i.ibb.co/p0fZdnR/6-spend-management.png)

Finally, I go and find a dark corner and cry 😟

---

## Final Thoughts

I may only be a hobbyist developer, paying $20-50 per month to Vercel to host my open source projects. But for my job I've quite literally sent $100,000's worth of business their way, by migrating some pretty big clients over to Vercel's Enterprise plan.

This whole situation makes me want to take a step back, and re-evaluate things. Is this just really poor UX, or are they deliberately making billing unclear to bring in more revenue?

---

## Next Steps

I've reached out to Vercel (case number [#00210882](https://vercel.com/as93/~/support/cases/00210882)), to leave some feedback and ask for advice.

Although, I haven't got high hopes they will read it - I've had to contact Vercel support before (case number #00207257) for a dangling project not associated with my account, and they never responded 😭

I'll also be modifying my app, to make it (hopefully) consume less resources, add manual function timeout, and implement rate-limiting.

In the coming days, I will likely migrate this and my other projects (back) to Netlify, which has much more transparent billing.

In the future, especially at work when dealing with clients who have very large apps, I will certainly think twice before migrating them to Vercel Enterprise.

---

## Further Research

After writing this, I discovered that my issue is NOT a one-off. Vercel has a history of doing this:
- https://www.maxcountryman.com/articles/we-need-to-talk-about-vercel
- https://twitter.com/shoeboxdnb/status/1643639119824801793
- https://twitter.com/michaelaubry/status/1757539928534315322
- https://news.ycombinator.com/item?id=35507814
- https://www.youtube.com/watch?v=mi9IDtgS6hc&t=541s

---

## Update #1

Vercel's infuriating AI support

I'm still waiting for a response from support, but getting in touch with a real human seems like a very convoluted process. I've gone around in many circles with their various AI support's.

Here's a sample, in case anyone's interested (in how frustrating Vercel's AI support is!)

![vercel support](https://i.ibb.co/kc12Rg2/Screenshot-2024-03-19-at-20-24-45-Help-Vercel.png)

---

## What does transparent billing look like?

Almost every platform other than Vercel I've used (GitHub, DockerHub, Digital Ocean, Netlify, Fly.io, GCP, etc) makes it clear how much you're spending, and on what, with easy controls for setting limits.

As an example, let's look at GitHub:

![github spending](https://i.ibb.co/SmJ0Q0N/github-spending.png)

And this is accompanied by a very clear email, with subject "You've used 75% of included services for the Lissy93 account", which makes it clear:

- How much has been used
- Which service (e.g. code spaces or action runners)
- How much this is costing
- For which account this applies to

And it also includes a link which takes you directly to the billing dashboard, where you can drill down further and get more details.

Here's a sample email:

![email from github](https://i.ibb.co/dMrnbk2/Screenshot-from-2024-03-20-16-21-33.png)


<style>
img {
	border: 2px solid #fe1684;
  border-radius: 7px;
  margin: 1rem auto;
  max-width: 900px;
}
</style>