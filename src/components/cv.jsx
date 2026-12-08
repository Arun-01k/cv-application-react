export default function Cv({ generalInfo, educationInfo }) {
  return (
    <div className="cvContainer">
      <div className="general-info">
        {generalInfo.firstName}
        {"  "}
        {generalInfo.lastName}
        <div>
          {generalInfo.email}
          {"  "}
          {generalInfo.contact}
        </div>
      </div>

      <div>
        <h3>Education</h3>
        <h4>{educationInfo.insitution}</h4>
        <h5>
          {educationInfo.location}
          {"  "}
          {educationInfo.commenceDate}
          {" - "}
          {educationInfo.endDate}
        </h5>
        <h5>
          {educationInfo.degreeTitle}
          {educationInfo.gpa}
        </h5>

        <h5></h5>
      </div>
      <div>Work Experience</div>
    </div>
  );
}
