import RatingForm from "../RatingForm/RatingForm";

import starIcon from "../../assets/images/icon-star.svg";

const RantingCard = () => {
  return (
    <div className="rating-card">
      <div className="rating-card__icon">
        <img src={starIcon} alt="" />
      </div>

      <div>
        <h1 className="rating-card__title">How did we do?</h1>

        <p className="rating-card__description">
          Please let us know how we did with your support request. All feedback
          is appreciated to help us improve our offering!
        </p>
      </div>

      <RatingForm />
    </div>
  );
};

export default RantingCard;
