
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();
const PORT = 3000;

// 1. Define GraphQL Schema
const schema = buildSchema(`
    type Student {
        id: ID
        name: String
        age: Int
        course: String
    }

    type Query {
        hello: String
        getStudent(id: ID!): Student
        getAllStudents: [Student]
    }
`);

// 2. Sample Data
const students = [
    {
        id: "1",
        name: "Priyanshu",
        age: 20,
        course: "B.Tech CSE"
    },
    {
        id: "2",
        name: "Rahul",
        age: 21,
        course: "B.Tech IT"
    }
];

// 3. Define Resolvers
const root = {
    hello: () => {
        return "Hello World from GraphQL!";
    },

    getStudent: ({ id }) => {
        return students.find(student => student.id === id);
    },

    getAllStudents: () => {
        return students;
    }
};

// 4. GraphQL Endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// 5. Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/graphql`);
});
