
// Select Database
use("studentDB");

// 1. Insert 5 Student Records
db.students.insertMany([
    {
        name: "Karan",
        age: 18,
        course: "BCA",
        city: "Agra"
    },
    {
        name: "Vikas",
        age: 24,
        course: "B.Tech CSE",
        city: "Delhi"
    },
    {
        name: "Neha",
        age: 21,
        course: "B.Tech IT",
        city: "Noida"
    },
    {
        name: "Sahil",
        age: 19,
        course: "BCA",
        city: "Meerut"
    },
    {
        name: "Anjali",
        age: 23,
        course: "B.Tech AIML",
        city: "Jaipur"
    }
]);

// 2. Find All Students Older Than 20
db.students.find({
    age: { $gt: 20 }
});

// 3. Update Student Age Using $set
db.students.updateOne(
    { name: "Karan" },
    { $set: { age: 20 } }
);

// 4. Delete One Student
db.students.deleteOne({
    name: "Sahil"
});

// 5. Display All Students
db.students.find();
