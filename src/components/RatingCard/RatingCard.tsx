import RatingForm from "../RatingForm/RatingForm";

import starIcon from "../../assets/images/icon-star.svg";

interface RatingCardProps {
  isFormSubmitted: boolean;
  hasFormError: boolean;
  selectedOption: string;
  handleFormSubmit: React.SubmitEventHandler<HTMLFormElement>;
  handleRadioChange: React.ChangeEventHandler<HTMLInputElement>;
}

const RatingCard = ({
  isFormSubmitted,
  hasFormError,
  selectedOption,
  handleFormSubmit,
  handleRadioChange,
}: RatingCardProps) => {
  return (
    <div className="rating-card" inert={isFormSubmitted || undefined}>
      <div className="rating-card__icon" aria-hidden="true">
        <img src={starIcon} alt="" />
      </div>

      <div>
        <h1 className="rating-card__title">How did we do?</h1>

        <p className="rating-card__description">
          Please let us know how we did with your support request. All feedback
          is appreciated to help us improve our offering!
        </p>
      </div>

      <RatingForm
        hasFormError={hasFormError}
        selectedOption={selectedOption}
        handleFormSubmit={handleFormSubmit}
        handleRadioChange={handleRadioChange}
      />
    </div>
  );
};

export default RatingCard;
