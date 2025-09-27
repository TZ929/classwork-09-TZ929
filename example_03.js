function getId(studentName){
    console.log(`Fetching ${studentName}'s info`)

    for (let i = 0; i < 5e9; i++){
        ;
    }
    const id = "cjohnson2";
    console.log(`Found ${studentName}'s info`);
    return id;
}

function getCourses(studentId){

}

function getGrades(studentId, studentCourses){

}

const id = getId("Cave Johnson");
console.log("Found Cave's id: " + id);
const courses = getCourses(id);
const grades = getGrades(id, courses);