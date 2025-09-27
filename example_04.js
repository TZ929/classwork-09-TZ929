function getId(studentName){
    console.log(`Fetching ${studentName}'s info`)
    let id;
    setTimeout ( () => {
        id = "cjohnso2";
        console.log(`Found ${studentName}'s info`);

        return id; /// guaranted to not be null here!
    }, 3000);
    
}

function getCourses(studentId){
}

function getGrades(studentId, studentCourses){
}

const id = getId("Cave Johnson");
console.log("Found Cave's id: " + id);
const courses = getCourses(id);
const grades = getGrades(id, courses);