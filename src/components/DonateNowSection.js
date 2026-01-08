export function DonateNowSection(props) {
  const {
    title = "Lorem Ipsum",
    $title,
    description = "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
    $description,
    buttonText = "Mon aisan enim",
    $buttonText,
    className,
    innerContainerStyles,
    titleStyles,
    descriptionStyles,
    buttonStyles,
    outerContainerStyles,
  } = props;
  return (
    <section className={outerContainerStyles}>
      <div className={className}>
        <div className={innerContainerStyles}>
          <h2 className={titleStyles} {...$title}>
            {title}
          </h2>
          <p className={descriptionStyles} {...$description}>
            {description}
          </p>
          <button className={buttonStyles} {...$buttonText}>
            {buttonText}
          </button>
        </div>
      </div>
    </section>
  );
}
