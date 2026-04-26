import { useState } from "react";
import { connect } from "react-redux";
import { setUserInfo } from "../../redux/actions";
import styles from "./styles.module.css";

const UserForm = ({ setUserInfo }) => {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!status.trim()) newErrors.status = "Status is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setUserInfo({ name, status });
    setName("");
    setStatus("");
    setErrors({});
  };

  return (
    <>
      <h2 className={styles.title}>Edit User Information</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.row}>
          <label htmlFor="name">Name:</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        {errors.name && <p className={styles.error}>{errors.name}</p>}

        <div className={styles.row}>
          <label htmlFor="status">Status:</label>
          <input
            id="status"
            type="text"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          />
        </div>

        {errors.status && <p className={styles.error}>{errors.status}</p>}

        <button type="submit">Save</button>
      </form>
    </>
  );
};

export default connect(null, { setUserInfo })(UserForm);
