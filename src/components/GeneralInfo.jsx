export default function GeneralInfo({ generalInfo, handleChange }) {
  return (
    <div className="GeneralInfo">
      <label>
        First Name:{" "}
        <input
          name="firstName"
          value={generalInfo.firstName}
          onChange={handleChange}
        />
      </label>
      <label>
        Last Name:{" "}
        <input
          name="lastName"
          value={generalInfo.lastName}
          onChange={handleChange}
        />
      </label>
      <label>
        {" "}
        Email:{" "}
        <input name="email" value={generalInfo.email} onChange={handleChange} />
      </label>
      <label>
        {" "}
        Contact:{" "}
        <input
          name="contact"
          value={generalInfo.contact}
          onChange={handleChange}
        />{" "}
      </label>
    </div>
  );
}
