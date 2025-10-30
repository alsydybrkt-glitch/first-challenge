import "./App.css";
export default function Modal({ ShowModal, ErrorMessage=null }) {
  if (ShowModal) {
    return (
      <div id="modal">
        <div
          id="modal-content"
          style={{ color: ErrorMessage ? "red" : "green" }}
        >
          {ErrorMessage != null
            ? ErrorMessage
            : "The Form Has Been Submitted Successfully"}
        </div>
      </div>
    );
  } else {
    return null;
  }
}
