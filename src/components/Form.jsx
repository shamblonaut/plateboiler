import { useEffect, useState } from "react";
import { pdf } from "@react-pdf/renderer";

import PDF from "./PDF";

function Form() {
  // Practical Records must be marked as "<subject> (Practical)"
  const subjectsList = [
    "English Language",
    "Literature in English",
    "Physics",
    "Chemistry",
    "Mathematics",
    "Biology",
    "Computer Science",
    "Computer Science (Practical)",
    "Artificial Intelligence",
    "Artificial Intelligence (Practical)",
    "Accounts",
    "Commerce",
    "Economics",
    "Political Science",
  ];

  const monthsList = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const getDefaultMonth = (selectedGrade, selectedSubject) =>
    selectedGrade === "XII" && selectedSubject.includes(" (Practical)")
      ? "January"
      : "February";

  const getCurrentAcademicYear = () => {
    const currentDate = new Date();
    if (currentDate.getMonth() <= 2) {
      return currentDate.getFullYear();
    } else {
      return currentDate.getFullYear() + 1;
    }
  };

  const [student, setStudent] = useState("");
  const [grade, setGrade] = useState("XII");
  const [project, setProject] = useState("");
  const [subject, setSubject] = useState(subjectsList[0]);
  const [teacher, setTeacher] = useState("");
  const [month, setMonth] = useState(() =>
    getDefaultMonth("XII", subjectsList[0]),
  );
  const [monthManuallySet, setMonthManuallySet] = useState(false);
  const [year, setYear] = useState(`${getCurrentAcademicYear()}`);

  const [projectNameEnabled, setProjectNameEnabled] = useState(true);

  const [teachersList, setTeachersList] = useState(["Steve Smith"]);
  useEffect(() => {
    if (import.meta.env.VITE_TEACHERS) {
      setTeachersList(import.meta.env.VITE_TEACHERS.split(","));
    } else {
      console.log("No environment variable VITE_TEACHERS found");
    }
  }, []);

  const [formFilled, setFormFilled] = useState(false);
  const checkFormFilled = () => {
    const inputFields = document.querySelectorAll(".input:required");
    let isFormFilled = true;
    inputFields.forEach((inputField) => {
      if (inputField.value === "") {
        isFormFilled = false;
      }
    });
    return isFormFilled;
  };

  return (
    <form>
      <h2>Project Details</h2>
      <div className="fields">
        <div className="field">
          <label>Student</label>
          <input
            className="input"
            id="student"
            type="text"
            value={student}
            placeholder="Your name"
            onChange={(event) => {
              setStudent(event.target.value);
              setFormFilled(checkFormFilled());
            }}
            required
          />
        </div>
        <div className="field">
          <label>Class</label>
          <select
            id="grade"
            value={grade}
            onChange={(event) => {
              const newGrade = event.target.value;
              setGrade(newGrade);
              if (!monthManuallySet) {
                setMonth(getDefaultMonth(newGrade, subject));
              }
            }}
            required
          >
            <option value="XII">XII</option>
            <option value="XI">XI</option>
          </select>
        </div>
        <div className="field">
          <label>Subject</label>
          <select
            id="subject"
            value={subject}
            onChange={(event) => {
              const newSubject = event.target.value;
              setSubject(newSubject);
              setProjectNameEnabled(!newSubject.includes(" (Practical)"));
              if (!monthManuallySet) {
                setMonth(getDefaultMonth(grade, newSubject));
              }
              setFormFilled(checkFormFilled());
            }}
            required
          >
            {subjectsList.map((subjectName) => (
              <option value={subjectName} key={subjectName}>
                {subjectName}
              </option>
            ))}
          </select>
        </div>
        {projectNameEnabled && (
          <div className="field">
            <label>Project</label>
            <input
              className="input"
              id="project"
              type="text"
              value={project}
              placeholder="Your project's name"
              onChange={(event) => {
                setProject(event.target.value);
                setFormFilled(checkFormFilled());
              }}
              required
            />
          </div>
        )}
        <div className="field">
          <label>Teacher</label>
          <input
            className="input"
            id="teacher"
            type="text"
            value={teacher}
            placeholder="Subject teacher's name"
            list="teacher-names"
            onChange={(event) => {
              setTeacher(event.target.value);
              setFormFilled(checkFormFilled());
            }}
            required
          />
          <datalist id="teacher-names">
            {teachersList.map((teacherName) => (
              <option value={teacherName} key={teacherName}>
                {teacherName}
              </option>
            ))}
          </datalist>
        </div>
        <div className="field">
          <label>Month</label>
          <select
            id="month"
            value={month}
            onChange={(event) => {
              setMonth(event.target.value);
              setMonthManuallySet(true);
            }}
            required
          >
            {monthsList.map((monthName) => (
              <option value={monthName} key={monthName}>
                {monthName}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label>Year</label>
          <input
            className="input"
            id="year"
            type="number"
            value={year}
            onChange={(event) => {
              setYear(event.target.value);
              setFormFilled(checkFormFilled());
            }}
            required
          />
        </div>
      </div>
      {formFilled && (
        <>
          <DownloadButton
            projectInfo={{
              student,
              project,
              grade,
              subject,
              teacher,
              month,
              year,
            }}
          />
          <p className="verify">
            ⓘ Please verify the details in the PDF carefully
          </p>
        </>
      )}
    </form>
  );
}

function DownloadButton({ projectInfo }) {
  return (
    <button
      className="download"
      type="button"
      onClick={async () => {
        const blob = await pdf(
          <PDF
            studentName={projectInfo.student.trim()}
            grade={projectInfo.grade}
            projectName={projectInfo.project.trim()}
            subject={projectInfo.subject}
            teacher={projectInfo.teacher.trim()}
            month={projectInfo.month}
            year={projectInfo.year}
          />,
        ).toBlob();

        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `${projectInfo.subject} Project Front Pages`;
        link.style = {
          display: "none",
        };
        document.body.appendChild(link);
        link.dispatchEvent(
          new MouseEvent("click", {
            bubbles: true,
            cancelable: true,
            view: window,
          }),
        );
        document.body.removeChild(link);
      }}
    >
      <img src="/pdf.svg" alt="Download PDF" />
      <p>Download PDF</p>
    </button>
  );
}

export default Form;
