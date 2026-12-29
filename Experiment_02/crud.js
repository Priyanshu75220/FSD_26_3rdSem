
const fs = require('fs');

// CREATE FILE
fs.writeFile('student.txt', 'Name: Priyanshu\nAge: 20', (err) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log('File created successfully!');

    // READ FILE
    fs.readFile('student.txt', 'utf8', (err, data) => {
        if (err) {
            console.log(err);
            return;
        }
        console.log('File Content:');
        console.log(data);
        // UPDATE FILE
        fs.appendFile('student.txt', '\nCourse: B.Tech CSE', (err) => {
            if (err) {
                console.log(err);
                return;
            }
            console.log('File updated successfully!');

            // READ UPDATED FILE
            fs.readFile('student.txt', 'utf8', (err, updatedData) => {
                if (err) {
                    console.log(err);
                    return;
                }
                console.log('Updated Content:');
                console.log(updatedData);

                // DELETE FILE
                fs.unlink('student.txt', (err) => {
                    if (err) {
                        console.log(err);
                        return;
                    }
                    console.log('File deleted successfully!');
                });
            });
        });
    });
});
