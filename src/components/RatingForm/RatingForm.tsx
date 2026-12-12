import { Fragment } from "react/jsx-runtime";

interface RatingFormProps {
  hasFormError: boolean;
  selectedOption: string;
  handleFormSubmit: React.SubmitEventHandler<HTMLFormElement>;
  handleRadioChange: React.ChangeEventHandler<HTMLInputElement>;
}

const RatingForm = ({
  hasFormError,
  selectedOption,
  handleFormSubmit,
  handleRadioChange,
}: RatingFormProps) => {
  return (
    <form
      action=""
      className="rating-form"
      onSubmit={handleFormSubmit}
      data-rating-form
      noValidate
    >
      <fieldset
        className={`rating-form__field`}
        data-form-field
        aria-describedby={hasFormError ? "rating-error" : undefined}
      >
        <legend className="sr-only">Please select a rating from 1 to 5</legend>

        <div className="rating-form__options">
          {/* (Consejo rápido con Emmet en VS Code: si escribes (input:radio[name="rate" id="rate-$" value="$"]+label[htmlFor="rate-$"]{$})*5 y pulsas Tab, se genera todo ese bloque automáticamente). */}
          {[1, 2, 3, 4, 5].map((num) => (
            <Fragment key={num}>
              <input
                type="radio"
                name="rate"
                id={`rate-${num}`}
                className="rating-form__input sr-only"
                data-radio-input
                value={num}
                onChange={handleRadioChange}
                checked={selectedOption === `${num}`}
                required
                aria-invalid={hasFormError || undefined}
              />
              <label htmlFor={`rate-${num}`} className="rating-form__label">
                {num}
              </label>
            </Fragment>
          ))}
        </div>

        {hasFormError && (
          <p id="rating-error" className="rating-form__error" role="alert">
            <span aria-hidden="true">⚠ </span>Please select a rating before
            submitting.
          </p>
        )}
      </fieldset>

      <button type="submit" className="rating-form__submit">
        Submit
      </button>
    </form>
  );
};

export default RatingForm;
