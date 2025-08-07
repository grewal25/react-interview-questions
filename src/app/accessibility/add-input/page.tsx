export function AddInput() {
  return (
    <div className="m-4">
      <form>
        <fieldset>
          <legend>Account Details</legend>
          <label htmlFor="email">enter your email</label>
          <input
            id="email"
            type="email"
            placeholder="enter your email"
            className="block outline-1"
            aria-describedby="email-error"
            aria-required="true"
            aria-invalid="true"
          />
          <p id="email-error">dont use emails from other platform</p>
          <label htmlFor="password">enter your password</label>
          <input
            id="password"
            type="password"
            placeholder="enter your password"
            className="block outline-1"
          />
          <button type="submit" className="outline-1 mt-4">
            submit email
          </button>
        </fieldset>
      </form>

      <form>
        <fieldset>
          <legend>enter your gender</legend>
          <label>
            <input type="radio" name="gender" value="male" /> Male
          </label>
          <label>
            <input type="radio" name="gender" value="female" /> female
          </label>
          <button className="block">submit</button>
        </fieldset>
      </form>

      <form>
        <lable>select a fruite</lable>
        <select id="fruit" name="fruit" aria-describedby="fruit-desc">
          <option>select one</option>
          <option>Apple</option>
          <option>Banana</option>
          <option>Kiwi</option>
        </select>
        <p id="fruit-desc" className="mt-1 text-sm text-gray-600">
          Please choose your favorite fruit from the list.
        </p>3
      </form>
    </div>
  );
}
