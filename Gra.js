class Student {

    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {

        if (!name.trim()) {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.name = name.trim();

        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    // Setters

    set grade1(value) {
        this.#grade1 = this.validate(value, "المادة الأولى");
    }

    set grade2(value) {
        this.#grade2 = this.validate(value, "المادة الثانية");
    }

    set grade3(value) {
        this.#grade3 = this.validate(value, "المادة الثالثة");
    }

    set attendance(value) {
        this.#attendance = this.validate(value, "نسبة الحضور");
    }

    // Getters

    get grade1() {
        return this.#grade1;
    }

    get grade2() {
        return this.#grade2;
    }

    get grade3() {
        return this.#grade3;
    }

    get attendance() {
        return this.#attendance;
    }

    // Validation Function

    validate(value, fieldName) {

        if (
            value === "" ||
            value === null ||
            value === undefined
        ) {
            throw new Error("حقل " + fieldName + " مطلوب");
        }

        const number = Number(value);

        if (!Number.isFinite(number) || number < 0 || number > 100) {
            throw new Error(
                fieldName + " يجب أن تكون من 0 إلى 100"
            );
        }

        return number;
    }

    // Calculate Average

    getAverage() {
        return (
            this.#grade1 +
            this.#grade2 +
            this.#grade3
        ) / 3;
    }

    // Calculate Letter Grade

    getGrade() {

        const average = this.getAverage();

        if (average >= 90) return "A+";
        else if (average >= 85) return "A";
        else if (average >= 80) return "B+";
        else if (average >= 75) return "B";
        else if (average >= 65) return "C";
        else if (average >= 50) return "D";
        else if (average >= 40) return "D+";
        else return "F";
    }
}



//  Students Array


let studentsList = [];



//  DOM Elements


const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const successBox = document.getElementById("successBox");

const studentsTable = document.getElementById("studentsTable");
const studentCount = document.getElementById("studentCount");
const reportBox = document.getElementById("reportBox");



//  Add Student Function


addBtn.onclick = function () {

    errorBox.classList.add("d-none");
    successBox.classList.add("d-none");

    try {

        // Create New Object

        const student = new Student(
            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        // Push Student Into Array

        studentsList.push(student);

        // Display Students

        displayStudents();

        // Success Message

        successBox.textContent =
            "تمت إضافة الطالب بنجاح";

        successBox.classList.remove("d-none");

        // Clear Inputs

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

        reportBox.innerHTML = "";

    }

    catch (error) {

        errorBox.textContent = error.message;
        errorBox.classList.remove("d-none");

    }

};



//  Display Students Function


function displayStudents() {

    studentsTable.innerHTML = "";

    studentsList.forEach((student, index) => {

        const row = document.createElement("tr");

        const values = [
            index + 1,
            student.name,
            student.grade1,
            student.grade2,
            student.grade3,
            student.attendance + "%",
            student.getAverage().toFixed(2),
            student.getGrade()
        ];

        values.forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        studentsTable.appendChild(row);

    });

    studentCount.textContent = studentsList.length;

}



// 6. Mercy Committee
// Filter + Map + Redu

mercyBtn.onclick = function () {

    // Filter students between 40 and 49

    const strugglingStudents = studentsList.filter(student => {

        const average = student.getAverage();

        return average >= 40 && average <= 49;

    });


    // Map: Add 5 Mercy Marks

    const mercyResults = strugglingStudents.map(student => {

        return {
            name: student.name,
            oldAverage: student.getAverage(),
            newAverage: student.getAverage() + 5
        };

    });


    // Reduce: Calculate Total Averages

    const totalAverage = mercyResults.reduce(
        (total, student) => {

            return total + student.newAverage;

        },
        0
    );


    // Prevent Division By Zero

    const finalAverage = mercyResults.length > 0
        ? totalAverage / mercyResults.length
        : 0;


    
    // 7. Display Final Report
    // Template Literals
    

    if (mercyResults.length === 0) {

        reportBox.innerHTML = `
            <div class="alert alert-warning">
                <h5>تقرير لجنة الرأفة</h5>
                <p>لا يوجد طلاب متعثرون يستحقون الرأفة.</p>
                <p>عدد الطلاب المتعثرين: 0</p>
            </div>
        `;

        return;

    }

    const studentsHTML = mercyResults.map((student, index) => {

        return `
            <tr>
                <td>${index + 1}</td>
                <td>${escapeHTML(student.name)}</td>
                <td>${student.oldAverage.toFixed(2)}</td>
                <td>${student.newAverage.toFixed(2)}</td>
            </tr>
        `;

    }).join("");


    reportBox.innerHTML = `
        <div class="report">

            <h4 class="text-success mb-3">
                التقرير النهائي للجنة الرأفة
            </h4>

            <h5>
                عدد الطلاب المتعثرين:
                ${mercyResults.length}
            </h5>

            <div class="table-responsive mt-3">

                <table class="table table-bordered text-center">

                    <thead>
                        <tr>
                            <th>الرقم</th>
                            <th>اسم الطالب</th>
                            <th>المتوسط قبل الرأفة</th>
                            <th>المتوسط بعد الرأفة</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${studentsHTML}
                    </tbody>

                </table>

            </div>

            <h5 class="text-success mt-3">
                المتوسط العام بعد الرأفة:
                ${finalAverage.toFixed(2)}
            </h5>

        </div>
    `;

};



// 8. HTML Escape For Safety


function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}