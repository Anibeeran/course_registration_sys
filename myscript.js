function showCourse(){
    fetch("http://localhost:8080/course")
    .then((response)=> response.json())
    .then((course)=>{
        const datatable=document.getElementById("coursetable")

        course.forEach(course=>{
            const row=`
            <tr>
            <td>${course.courseid}</td>
            <td>${course.coursename}</td>
            <td>${course.trainer}</td>
            <td>${course.durationinweeks}</td>
            </tr>`

            datatable.innerHTML+=row;
        })
    })
}

function showEnrolledStudents(){
    fetch("http://localhost:8080/registor") //API End point
    .then((response)=> response.json()) // http response into json object
    .then((students)=>{
        const datatable=document.getElementById("enrolledtable")

        students.forEach(student=>{
            const row=`
            <tr>
            <td>${student.name}</td>
            <td>${student.emailid}</td>
            <td>${student.coursename}</td>
            </tr>`

            datatable.innerHTML+=row;
        })
    })
}