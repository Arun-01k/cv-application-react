function Education({ educationInfo, handleChange }) {
  return (
    <div className="education">
      <label>
        Insitution:
        <input
          name="insitution"
          value={educationInfo.insitution}
          onChange={handleChange}
        />
      </label>

      <label>
        Degree Title:{" "}
        <input
          name="degreeTitle"
          value={educationInfo.degreeTitle}
          onChange={handleChange}
        />{" "}
      </label>
      <label>
        Commence Date:{" "}
        <input
          name="commenceDate"
          value={educationInfo.commenceDate}
          onChange={handleChange}
        />{" "}
      </label>
      <label>
        Completed on:{" "}
        <input
          name="endDate"
          value={educationInfo.endDate}
          onChange={handleChange}
        />{" "}
      </label>
      <label>
        GPA:{" "}
        <input
          name="gpa"
          value={educationInfo.gpa}
          onChange={handleChange}
        />{" "}
      </label>
      <label>
        Location:{" "}
        <input
          name="location"
          value={educationInfo.location}
          onChange={handleChange}
        />{" "}
      </label>
    </div>
  );
}

export default Education;
