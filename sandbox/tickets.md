# Sandbox tickets

Four real defects of `agent_bookshelf`, written as bug tickets. Create them in your personal Jira project (key `BKS`) as type Bug. The causes are deliberately not described: finding them is the `bug-analyst`'s job.

Use **BKS-4 by hand** to measure the manual baseline, then run the kit on BKS-1 to BKS-3.

## BKS-1 — Creating a book without optional fields fails

**Steps**
1. `POST /api/books` with body `{"title": "Dune", "author": "Frank Herbert"}`.

**Actual:** `500 {"error":"Something went wrong!"}`, and the book is not created.
**Expected:** `201` with the created book; ISBN, cover, description and year are optional and stored empty.

## BKS-2 — Editing a review with an out-of-range rating returns a server error

**Steps**
1. `PATCH /api/reviews/1` with body `{"rating": 9}`.

**Actual:** `500 {"error":"Something went wrong!"}`.
**Expected:** `400` with a message that the rating must be between 1 and 5, the same as when creating a review. The existing review stays unchanged.

## BKS-3 — Reviewing with an unknown user or book reports success but returns nothing

**Steps**
1. `POST /api/reviews` with body `{"userId": 999, "bookId": 1, "rating": 3}`.

**Actual:** `201` with an empty response body.
**Expected:** `404` with an error saying the user (or the book) was not found. No review is created. The same must hold for an unknown `bookId`.

## BKS-4 — Registering a username that already exists returns a server error (manual baseline)

**Steps**
1. `POST /api/users` with `{"username": "reader1", "displayName": "Reader"}` twice.

**Actual:** the second call returns `500 {"error":"Something went wrong!"}`.
**Expected:** `409` with an error saying the username is taken.
