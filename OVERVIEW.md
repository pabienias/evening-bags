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

- A customer can find a shop and reserve a bag from its offer.
- A customer can see whether they hold a bag or are waiting in the queue for one.
- A customer can cancel a reservation. The bag then goes to the first customer on the waiting list for that offer, and the new owner is notified through the Notification Gateway.
- If nobody is waiting when a bag is cancelled, it returns to stock and anyone can reserve it.

The brief does not answer every question. Where it is silent, make a decision and write it down.

### Time
We expect you to spend about 60-90 minutes. When you finish, summarise in `HANDOVER.md`:

- What you achieved.
- What you left out and why.
- What technical and product decisions you made, and your reasoning.

### AI usage
Use the AI tools in this environment as you would on a real project. We look at how you plan, steer and check them, not at how much code they produce. Please do not paste real personal data into prompts.
