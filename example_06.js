// Asynchronous programming handled using the Promises pattern

function getId(studentName){
    console.log("Finding ID for Cave");
    const promise = new Promise(
        (resolve, reject) => {
            let id, success;

            setTimeout( () => {
                success = true;

                if (success){
                    console.log(`Retrieved id for ${studentName}`);
                    id = "cjohnson2";
                    resolve(id);
                }

                else {
                    console.error("Couldn't get Cave's ID :(");
                    reject(new Error("No ID for you!"));
                }

            }, 3000);
        }
    );
    return promise;
}

function getCourses(studentId){
    console.log("Looking for courses for " + studentId);
    return new Promise( (resolve, reject) => {
        let courses, success;

        setTimeout( () => {
            courses = ["FSJS", "DS", "MFCS", "IP"];
            success = true;

            if (success){
                console.log("Found our courses for " + studentId + "!");
                resolve({studentId, courses});
            }
            else {
                console.error("No courses!");
                reject(new Error("Couldn't find any courses"));
            }
        }, 3000);
    })
}

function getGrades(studentId, studentCourses) {
    console.log("Fetching grades for " + studentId);

    return new Promise (
        (resolve, reject) => {

            let grades, success;

            setTimeout(
                () => {
                    grades = studentCourses.map( course => {
                    return {
                        course: course,
                        grade: Math.floor( Math.random() * 100 )
                    };
            });
            success = true;

            if(success) {
                console.log("Retrieved grades!");
                resolve(grades);
            }
            else {
                reject(new Error("Couldn't fetch data!"));
            }
                }, 3000
            )
        }
    )
}

const idPromise = getId("Cave Johnson");

idPromise
.then(
    id => {
        console.log("Found Cave's id: " + id);
        studentId = id;
        return getCourses(id);
    }
)
.then ( 
    obj => {
        const {studentId, courses} = obj;
        console.log(courses);
        return getGrades(studentId, courses);
    }
)
.then (
    grades => {
        console.log(grades);
    }
)
.catch(
    (err) => console.error(err)
)