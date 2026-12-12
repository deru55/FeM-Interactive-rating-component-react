import thankyouIllustration from "../../assets/images/illustration-thank-you.svg";

const ThankyouCard = () => {
  return (
    <div className="thankyou-card" aria-live="polite">
      <img src={thankyouIllustration} alt="" />

      <p className="thankyou-card__badge">
        You selected
        <span
          className="thankyou-card__selected-rating"
          data-selected-rating
        ></span>
        out of 5
      </p>

      <div>
        <h2
          className="thankyou-card__title"
          data-thankyou-heading
          tabIndex="-1"
        >
          Thank you!
        </h2>

        <p className="thankyou-card__description">
          We appreciate you taking the time to give a rating. If you ever need
          more support, don't hesitate to get in touch!
        </p>
      </div>
    </div>
  );
};

export default ThankyouCard;
