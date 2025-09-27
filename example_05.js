// Asynchronous programming handled using the callback pattern

function getId(studentName, callback){
    console.log(`Fetching ${studentName}'s info`)
    let id;
    setTimeout ( () => {
        id = "cjohnson2";
        console.log(`Found ${studentName}'s info`);

        callback(id);
    }, 3000);
}

function getCourses(studentId, callback){
    console.log(`Fetching courses for ${studentId}`);

    let courses;

    setTimeout(
        () => {
            courses = ["FSJS", "DS", "IP", "MFCS"];
            console.log(`Received courses for ${studentId}`);
            callback(courses);
        }, 5000
    );
}

function getGrades(studentId, studentCourses, callback){
    console.log(`Fetching ${studentId}'s grades`);

    let grades;

    setTimeout(
        () => {
            
            grades = studentCourses.map( course => {
                return {
                    course: course,
                    grade: Math.floor( Math.random() * 100 )
                };
            });
            console.log("Retrieved grades!");
            callback(grades);
        },
        5000
    );
}

getId("Cave Johnson", (id) => {
    console.log("Found Cave's id: " + id);
    getCourses(id, (courses) => {
        console.log("Found Cave's courses: " + courses);
        getGrades(id, courses, (grades) => {
            console.log("Found Cave's grades");
            console.log(grades);
        })
    })
});