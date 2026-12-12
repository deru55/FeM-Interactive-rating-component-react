import thankyouIllustration from "../../assets/images/illustration-thank-you.svg";

interface ThankyouCardProps {
  isFormSubmitted: boolean;
  selectedOption: string;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}

const ThankyouCard = ({
  isFormSubmitted,
  selectedOption,
  headingRef,
}: ThankyouCardProps) => {
  return (
    <div className="thankyou-card" inert={!isFormSubmitted || undefined}>
      <img src={thankyouIllustration} alt="" />

      <p className="thankyou-card__badge">
        You selected{" "}
        <span className="thankyou-card__selected-rating" data-selected-rating>
          {selectedOption}
        </span>{" "}
        out of 5
      </p>

      <div>
        <h2
          className="thankyou-card__title"
          data-thankyou-heading
          tabIndex={-1}
          ref={headingRef}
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
