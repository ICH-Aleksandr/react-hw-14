import { connect } from "react-redux";
import styles from "./styles.module.css";

const User = ({ name, status }) => (
  <>
    <h2 className={styles.title}>User Information</h2>
    <p className={styles.info}>Name: {name}</p>
    <p className={styles.info}>Status: {status}</p>
  </>
);

const mapStateToProps = (state) => ({
  name: state.name,
  status: state.status,
});

export default connect(mapStateToProps)(User);
