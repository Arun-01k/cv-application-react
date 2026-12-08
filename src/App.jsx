import "./App.css";
import { useState } from "react";
import Education from "./components/Education";
import GeneralInfo from "./components/GeneralInfo";
import Experience from "./components/Experience";
import Cv from "./components/cv";

function App() {
  const [generalInfo, setGeneralInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contact: "",
  });

  const [educationInfo, setEducationInfo] = useState({
    insitution: "",
    degreeTitle: "",
    commenceDate: "",
    endDate: "",
    gpa: "",
    location: "",
  });

  const [workExInfo, setWorkExInfo] = useState({
    jobTitle: "",
    organisation: "",
    jobDescription: "",
  });

  function handleChange(e, setter) {
    const { name, value } = e.target;

    setter((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  return (
    <main>
      {/* panel for inputs */}
      <div className="input-section-wrapper">
        {/* generalInfo */}
        <GeneralInfo
          generalInfo={generalInfo}
          handleChange={(e) => handleChange(e, setGeneralInfo)}
        ></GeneralInfo>
        {/* education section */}
        <Education
          educationInfo={educationInfo}
          handleChange={(e) => handleChange(e, setEducationInfo)}
        ></Education>
        {/* Experience section */}
        <Experience
          workExInfo={workExInfo}
          handleChange={(e) => handleChange(e, setWorkExInfo)}
        ></Experience>
      </div>

      {/* panel for preview of cv being created */}
      <div className="preview-section">
        <Cv generalInfo={generalInfo} educationInfo={educationInfo}></Cv>
      </div>
    </main>
  );
}

export default App;
