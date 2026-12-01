# Levels — From side project to sustainable business

## Begin with a decision someone needs help making

Pieter Levels wanted to choose cities where he could work remotely: somewhere with good internet, warm weather and affordable living costs. A list of attractive destinations would not answer that question. He needed comparable information about each place.

His first version of Nomad List was a spreadsheet. One row per city, with information about internet, weather and living costs, could help someone make the decision without accounts, a mobile app or a custom website. When he shared it on Twitter, accidentally leaving editing enabled, other people contributed data. The sheet grew to about 75 cities; he then made it into a website. [P014]

This is what makes the spreadsheet a **prototype**: an initial usable version of the offering, not merely a description of a future product. Someone could already compare cities with it. The website came later; the useful information came first.

The appropriate first version depends on what you are offering. A directory can begin as a spreadsheet. A service can begin with a form that records a customer's request. Levels names Typeform for forms and payments through Stripe, and Carrd for landing pages. These tools reduce the software you must build yourself; you still have to supply the information or fulfill the service. His suggested one-month prototype limit is intended to get you out of private development and into contact with users. [P039–P044]

## Put it in front of people who have that problem

A finished prototype sitting on your computer cannot tell you whether anyone else finds it useful. You need people to encounter it and attempt to use it.

Levels calls this a launch, but the audience matters as much as the announcement. His example is a horse-management app: a horse forum contains people who might actually manage horses, whereas a general startup site contains people who might simply find the project interesting. He recommends both broad launch sites and relevant niche communities. Introduce what you made plainly, ask for feedback, and be available to answer comments and fix bugs. [P046–P051]

Now distinguish **being noticed** from **being useful enough to keep using**. A launch can produce a large traffic spike because a link is prominent for a day. Levels suggests examining activity a week or a month later. The continuing activity after the initial attention declines is what he calls traction. [P060]

You also need a way to continue the relationship. Remote OK offers daily job alerts: subscribers give an email address in exchange for something relevant to their job search. That is a clearer reason to return than an unspecified request to join a mailing list. Levels also uses feedback boxes and makes weekly improvements informed by users' requests. People can report a broken image or a confusing feature while they are encountering it, rather than hoping the maker notices the same problem. [P071–P073]

## Work out what someone would pay for

A useful free product can attract people without producing a business. The missing question is: **who pays, and what do they receive?**

In Levels's account, Nomad List offers city information free and charges for its traveler community. Dribbble offers free design sharing and charges employers to post jobs. The employer is not buying the ability to share a design; the paid offer is a job advert reaching a relevant audience. The user and the payer can therefore be different people. [P082–P086]

This gives you an alternative to putting the entire product behind a paywall. Keep the activity that attracts the audience free, then identify a related offering valuable enough for someone to buy. That is a possible business model—not yet evidence that your particular audience will pay.

## Investigate buying interest before building the expensive part

Consider the social-media scheduling product in Levels's Buffer example. The proposed benefit is that you can prepare posts now and have them published later. Building the scheduling system requires considerably more work than making a page explaining that benefit.

Buffer's early test, as Levels describes it, separates those two tasks:

1. A landing page—a page introducing the proposed product—explains the offering.
2. A **Plans and pricing** button lets visitors take a step toward investigating a purchase.
3. Clicking leads to an email form offering notification when the product launches.
4. Pricing clicks and email submissions are counted separately. [P080]

Why those actions? Reading the page might mean curiosity. Clicking pricing means someone chose to investigate the commercial offer. Submitting an email means they also asked to hear when it becomes available. You can observe those actions without first building the scheduler.

**For illustration, not as Buffer's actual results:** suppose 100 people visit, 20 click pricing, and four submit an email. You have four people to notify about a launch, not four customers. You also have not demonstrated that the other 96 would refuse to buy: nobody was offered a functioning product to purchase in this test.

The experiment investigates interest cheaply. To investigate actual willingness to pay, you must offer something you can deliver and observe whether people purchase it. This explains Levels's separate insistence on earning the first payment early, possibly at launch: interest and a completed purchase answer different questions. [P077, P080]

## Try a small version you can actually fulfill

_The following is a proposed application of the free-community/paid-job-ad model, not a procedure supplied by Levels. Assume you already have a design community._

The employer wants a vacancy seen by designers. You can offer a placement in your community manually before building a self-service employer dashboard:

1. Make an offer with a stated price: one job advert published to your community for **30 days**.
2. Create a submission form asking for **company, job title, description, application URL and contact email**. Store responses in a spreadsheet.
3. Send the employer a hosted payment link. Confirm payment in the payment service and record its reference beside the submission.
4. Publish the advert and application link, record its expiry date, and remove it after 30 days.

The observable result is a paid, published advert with a defined duration. Unlike the Buffer email test, this involves a sale and fulfillment. It still leaves you to learn whether employers get enough value to buy again and whether the income exceeds the costs of running the service.

As repeated work accumulates, it becomes a candidate for automation. Levels's examples include importing job posts and fetching city weather with programs scheduled hourly, daily or weekly. His recommendation includes monitoring, failure alerts and a human on standby: automating the work does not make failures disappear. [P094–P098]

_Source: [Turning side projects into profitable startups](https://levels.io/startups), published 24 January 2018. P-numbers refer to paragraphs of the authoring transcript, which is not bundled with this portable writing example. Historical product/tool examples reflect the talk's date. Slides, recording and extended Q&A were not checked. For a new lesson, inspect its own source rather than treating this example as independently verified evidence._
