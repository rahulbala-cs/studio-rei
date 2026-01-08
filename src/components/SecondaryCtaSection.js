export function SecondaryCtaSection(props) {
  const {
    title = "Lorem ipsum",
    $title,
    description = "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
    $description,
    ctaLink = "#",
    $ctaLink,
    ctaText = "Learn more about us",
    className,
    innerContainerStyles,
    leftColumnStyles,
    rightColumnStyles,
    titleStyles,
    descriptionStyles,
    ctaStyles,
  } = props;
  return (
    <section className={className}>
      <div className={innerContainerStyles}>
        <div className={leftColumnStyles}>
          <h2 className={titleStyles} {...$title}>
            {title}
          </h2>
        </div>
        <div className={rightColumnStyles}>
          <p className={descriptionStyles} {...$description}>
            {description}
          </p>
          <a className={ctaStyles} href={ctaLink} {...$ctaLink}>
            {ctaText}
          </a>
        </div>
      </div>
    </section>
  );
}
