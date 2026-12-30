# Assignment 4: Railway Ticket Booking GraphQL API

A multi-relational GraphQL API built with **Express**, **express-graphql**, and **GraphQL**.

## Features

- Search trains by source and destination.
- Fetch a booking by PNR, including nested train and passenger details.
- Book a ticket with seat-availability validation and automatic PNR generation.
- Cancel a ticket and restore the train's available-seat count.
- Seat class enum: `SLEEPER`, `AC_3`, `AC_2`.
- Custom GraphQL errors for missing records, unavailable seats, and repeated cancellations.

## Requirements

- Node.js 18 or later
- npm

## Run locally

```bash
cd Assignment_04
npm install
npm start
```

Open **http://localhost:4000/graphql** to use GraphiQL.

## Sample operations

### Search trains

```graphql
query {
  searchTrains(source: "Varanasi", destination: "New Delhi") {
    id
    trainNumber
    name
    availableSeats
  }
}
```

### Book a ticket

```graphql
mutation {
  bookTicket(input: {
    trainId: "T1"
    passengerId: "P1"
    seatClass: AC_3
  }) {
    pnr
    status
    seatClass
    train { name availableSeats }
    passenger { name age }
  }
}
```

### Find booking by PNR

```graphql
query {
  bookingByPNR(pnr: "100001") {
    pnr
    status
    train { trainNumber name source destination }
    passenger { name age }
  }
}
```

### Cancel a ticket

```graphql
mutation {
  cancelTicket(pnr: "100001") {
    pnr
    status
    train { availableSeats }
  }
}
```

## Note

This assignment uses in-memory sample data. Records reset whenever the server restarts; no database is configured.
