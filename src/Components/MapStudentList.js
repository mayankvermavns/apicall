function StudentList() {
    const students = [
        { name: 'Aman', marks: 80 },
        { name: 'Nina', marks: 92 },
        { name: 'Rahul', marks: 75 }
    ];

    return (
        <div>
            {students.map((student, index) => (
                <p key={index}>
                    {student.name} scored {student.marks} marks.
                </p>
            ))}
        </div>
    );
}

export default StudentList;