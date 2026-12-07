# Evening Bags: task overview

## Client
Hearth & Crumb, a regional chain of 40 neighbourhood bakeries.

## Problem
Every evening each shop throws away unsold bread and pastries. The owner wants to sell "evening bags" during the last 90 minutes before closing. A bag is a surprise selection of leftovers at a low price.

## How it should work
Shops publish a number of bags for the evening. Customers reserve a bag, pay at the shop, and collect it within a pickup window using a code. Shop staff confirm the collection. If a customer cancels, the owner would rather see the bag go to someone who wants it than to the bin.

## Numbers
- About 40 shops.
- 5 to 30 bags per shop per evening.
- About 8,000 customers in the first months.
- Bags are published at 17:30 and most are gone within minutes.
- In production, many customers reserve bags in the same shop at the same moment, often competing for its last few bags.

## Out of scope
Payments, the mobile app, an admin panel, sign-up and login. The service receives the user id and role from the existing identity provider.

## Current state
This repository is a minimal Next.js application that serves both the API and the front-end. It contains:

- A page that lists shops.
- `GET /api/shops`, which returns the list of shops.
- A mocked identity provider. Every request is signed in. Use the user switcher in the page header to act as another seeded user (customers and a staff member).
- A local SQLite database that is created and seeded on first run: users, shops and tonight's offer for each shop (number of bags, price, pickup window).
- A fake Notification Gateway for local work. The contract is in `NOTIFICATION_GATEWAY.md`.

Nothing else exists yet. There are no reservations and no waiting list.

## MVP

### Task
Build this feature:

- A customer can see tonight's offer of each shop and reserve a bag from it.
- When an offer is sold out, a customer can join its waiting list instead of reserving.
- A customer can see whether they hold a bag or are waiting in the queue for one.
- A customer can cancel a reservation. The first customer on the waiting list then takes over the bag and is notified through the Notification Gateway.
- If nobody is waiting, the cancelled bag returns to stock and anyone can reserve it.

Not part of the MVP: publishing offers, collecting bags with a pickup code, and staff confirming the collection.

The brief does not answer every question. Where it is silent, make a decision and write it down.

### Time
We expect you to spend about 60-90 minutes.

### Handover
Use `HANDOVER.md` to hand your work over to the team that will continue it. Include anything you think is relevant, for example:

- What you achieved, what you left out and why.
- Technical and product decisions you made, and your reasoning.
- Ideas for solving the parts you did not build.
- Architecture and infrastructure considerations for running this in production, given the numbers above.
- Open questions you would raise with the client or the team.
- Risks and known limitations.

### AI usage
Use the AI tools in this environment as you would on a real project. We look at how you plan, steer and check them, not at how much code they produce. Please do not paste real personal data into prompts.
