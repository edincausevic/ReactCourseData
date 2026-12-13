
import { Button } from "./Button";

export default function UserForm({
  onSubmit,
  initialName = "",
  initialEmail = "",
}) {

  return (
    <form className="form">
      <h3 className="form__title">Add a friend</h3>

      <div className="form__group">
        <label className="form__label" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          className="form__input"
          type="text"
          placeholder="Jane Doe"
        />
      </div>

      <div className="form__group">
        <label className="form__label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          className="form__input"
          type="email"
          placeholder="jane@example.com"
        />
      </div>

      <Button type="submit" variant="primary">
        Submit
      </Button>
    </form>
  );
}