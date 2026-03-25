import React from 'react';
import { type Cslptag } from '@contentstack/studio-react';
import styles from './styles.module.css';

interface TestimonialsSectionProps {
  mainTitle: string;
  $mainTitle: Cslptag;
  subtitle: string;
  $subtitle: Cslptag;
  testimonials: Array<{
    avatarImage: string;
    $avatarImage: Cslptag;
    userName: string;
    $userName: Cslptag;
    userLocation: string;
    $userLocation: Cslptag;
    rating: string;
    $rating: Cslptag;
    testimonialText: string;
    $testimonialText: Cslptag;
  }>;
  viewMoreText: string;
  $viewMoreText: Cslptag;
}

const TestimonialsSection = (props: TestimonialsSectionProps) => {
  return (
    <section className={styles.testimonialsSection}>
      <div className={styles.backgroundWrapper}>
        <div className={styles.backgroundRectangle}></div>
        <div className={styles.decorativeLines}>
          <div className={`${styles.line} ${styles.line1}`}></div>
          <div className={`${styles.line} ${styles.line2}`}></div>
          <div className={`${styles.line} ${styles.line3}`}></div>
          <div className={`${styles.line} ${styles.line4}`}></div>
          <div className={`${styles.line} ${styles.line5}`}></div>
          <div className={`${styles.line} ${styles.line6}`}></div>
          <div className={`${styles.line} ${styles.line7}`}></div>
          <div className={`${styles.line} ${styles.line8}`}></div>
        </div>
      </div>

      <div className={styles.contentWrapper}>
        <div className={styles.headerSection}>
          <h2 className={styles.mainHeading} {...props.$mainTitle}>
            {props.mainTitle}
          </h2>
          <p className={styles.subheading} {...props.$subtitle}>
            {props.subtitle}
          </p>
        </div>

        <div className={styles.testimonialsContainer}>
          {props.testimonials.map((testimonial, index) => (
            <div key={index} className={styles.testimonialCard}>
              <div className={styles.cardBackground}></div>
              <div className={styles.cardContent}>
                <div className={styles.customerHeader}>
                  <div className={styles.customerInfoWrapper}>
                    <div
                      className={styles.customerAvatar}
                      style={{ backgroundImage: `url(${testimonial.avatarImage})` }}
                      {...testimonial.$avatarImage}
                    ></div>
                    <div className={styles.customerDetails}>
                      <p className={styles.customerName} {...testimonial.$userName}>
                        {testimonial.userName}
                      </p>
                      <p className={styles.customerLocation} {...testimonial.$userLocation}>
                        {testimonial.userLocation}
                      </p>
                    </div>
                  </div>
                  <div className={styles.ratingWrapper}>
                    <div className={styles.starIcon}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path
                          d="M8 0L10.3511 5.52786L16 6.12257L11.8377 9.97214L13.0557 15.5L8 12.5279L2.94427 15.5L4.16229 9.97214L0 6.12257L5.64886 5.52786L8 0Z"
                          fill="rgba(255, 195, 22, 1)"
                        />
                      </svg>
                    </div>
                    <span className={styles.ratingText} {...testimonial.$rating}>
                      {testimonial.rating}
                    </span>
                  </div>
                </div>
                <p className={styles.testimonialText} {...testimonial.$testimonialText}>
                  {testimonial.testimonialText}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.carouselDots}>
          <span className={styles.dot}></span>
          <span className={`${styles.dot} ${styles.dotActive}`}></span>
          <span className={styles.dot}></span>
        </div>

        <div className={styles.ctaWrapper}>
          <button className={styles.ctaButton}>
            <span className={styles.ctaText} {...props.$viewMoreText}>
              {props.viewMoreText}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;