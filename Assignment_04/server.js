const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema, GraphQLError } = require("graphql");

const schema = buildSchema(`
  enum SeatClass {
    SLEEPER
    AC_3
    AC_2
  }

  type Train {
    id: ID!
    trainNumber: String!
    name: String!
    source: String!
    destination: String!
    availableSeats: Int!
  }

  type Passenger {
    id: ID!
    name: String!
    age: Int!
    bookings: [Booking!]!
  }

  type Booking {
    pnr: ID!
    train: Train!
    passenger: Passenger!
    seatClass: SeatClass!
    status: String!
  }

  input BookingInput {
    trainId: ID!
    passengerId: ID!
    seatClass: SeatClass!
  }

  type Query {
    searchTrains(source: String!, destination: String!): [Train!]!
    bookingByPNR(pnr: ID!): Booking
  }

  type Mutation {
    bookTicket(input: BookingInput!): Booking!
    cancelTicket(pnr: ID!): Booking!
  }
`);

const trains = [
  { id: "T1", trainNumber: "12560", name: "Shiv Ganga Express", source: "Varanasi", destination: "New Delhi", availableSeats: 5 },
  { id: "T2", trainNumber: "12333", name: "Vibhuti Express", source: "Varanasi", destination: "Howrah", availableSeats: 3 },
  { id: "T3", trainNumber: "22435", name: "Vande Bharat Express", source: "Varanasi", destination: "New Delhi", availableSeats: 2 }
];

const passengers = [
  { id: "P1", name: "Aarav", age: 20 },
  { id: "P2", name: "Riya", age: 21 }
];

const bookings = [];
let nextPNR = 100001;

const getTrain = (id) => trains.find((train) => train.id === id);
const getPassenger = (id) => passengers.find((passenger) => passenger.id === id);

const root = {
  searchTrains: ({ source, destination }) =>
    trains.filter((train) =>
      train.source.toLowerCase() === source.toLowerCase() &&
      train.destination.toLowerCase() === destination.toLowerCase()
    ),

  bookingByPNR: ({ pnr }) => bookings.find((booking) => booking.pnr === String(pnr)) || null,

  bookTicket: ({ input }) => {
    const train = getTrain(input.trainId);
    const passenger = getPassenger(input.passengerId);

    if (!train) {
      throw new GraphQLError("Train not found.", { extensions: { code: "TRAIN_NOT_FOUND" } });
    }
    if (!passenger) {
      throw new GraphQLError("Passenger not found.", { extensions: { code: "PASSENGER_NOT_FOUND" } });
    }
    if (train.availableSeats <= 0) {
      throw new GraphQLError("No seats available on this train.", { extensions: { code: "NO_SEATS_AVAILABLE" } });
    }

    train.availableSeats -= 1;
    const booking = {
      pnr: String(nextPNR++),
      train,
      passenger,
      seatClass: input.seatClass,
      status: "CONFIRMED"
    };
    bookings.push(booking);
    return booking;
  },

  cancelTicket: ({ pnr }) => {
    const booking = bookings.find((item) => item.pnr === String(pnr));
    if (!booking) {
      throw new GraphQLError("Booking not found.", { extensions: { code: "BOOKING_NOT_FOUND" } });
    }
    if (booking.status === "CANCELLED") {
      throw new GraphQLError("This ticket is already cancelled.", { extensions: { code: "ALREADY_CANCELLED" } });
    }

    booking.status = "CANCELLED";
    booking.train.availableSeats += 1;
    return booking;
  }
};

const app = express();

app.use("/graphql", graphqlHTTP({
  schema,
  rootValue: root,
  graphiql: true
}));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Railway Booking GraphQL API running at http://localhost:${PORT}/graphql`);
});
