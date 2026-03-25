import React from 'react';
import { type Cslptag } from '@contentstack/studio-react';
import styles from './styles.module.css';

interface TestimonialItem {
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
}

interface CustomerTestimonialsSectionProps {
  mainTitle: string;
  $mainTitle: Cslptag;
  subtitle: string;
  $subtitle: Cslptag;
  testimonials: TestimonialItem[];
  viewMoreText: string;
  $viewMoreText: Cslptag;
}

const CustomerTestimonialsSection = (props: CustomerTestimonialsSectionProps) => {
  return (
    <section className={styles.testimonialsSection} data-figma-id="64:173">
      <div className={styles.backgroundRect} data-figma-id="64:174"></div>
      
      <div className={styles.decorativeLines} data-figma-id="64:175">
        <div className={styles.line} data-figma-id="64:176"></div>
        <div className={styles.line} data-figma-id="64:177"></div>
        <div className={styles.line} data-figma-id="64:178"></div>
        <div className={styles.line} data-figma-id="64:179"></div>
        <div className={styles.line} data-figma-id="64:180"></div>
        <div className={styles.line} data-figma-id="64:181"></div>
        <div className={styles.line} data-figma-id="64:182"></div>
        <div className={styles.line} data-figma-id="64:183"></div>
      </div>

      <div className={styles.contentWrapper} data-figma-id="64:184">
        <div className={styles.headerSection} data-figma-id="64:192">
          <div className={styles.headerText} data-figma-id="64:193">
            <h1 className={styles.mainTitle} data-figma-id="64:194" {...props.$mainTitle}>
              {props.mainTitle}
            </h1>
            <p className={styles.subtitle} data-figma-id="64:195" {...props.$subtitle}>
              {props.subtitle}
            </p>
          </div>

          <div className={styles.testimonialsGrid} data-figma-id="64:196">
            {props.testimonials.map((testimonial, index) => (
              <div key={index} className={styles.testimonialCard} data-figma-id="64:197">
                <div className={styles.cardBackground} data-figma-id="64:198"></div>
                
                <div className={styles.cardContent} data-figma-id="64:199">
                  <div className={styles.customerInfo} data-figma-id="64:201">
                    <div className={styles.customerDetails} data-figma-id="64:202">
                      <div 
                        className={styles.avatar} 
                        data-figma-id="64:203"
                        style={{ backgroundImage: `url(${testimonial.avatarImage})` }}
                        {...testimonial.$avatarImage}
                      ></div>
                      
                      <div className={styles.nameLocation} data-figma-id="64:204">
                        <h3 className={styles.customerName} data-figma-id="64:205" {...testimonial.$userName}>
                          {testimonial.userName}
                        </h3>
                        <p className={styles.customerLocation} data-figma-id="64:206" {...testimonial.$userLocation}>
                          {testimonial.userLocation}
                        </p>
                      </div>
                    </div>

                    <div className={styles.rating} data-figma-id="64:207">
                      <div className={styles.starIcon} data-figma-id="64:209">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" data-figma-id="64:210">
                          <path d="M8 0L10.4 5.2L16 6L12 9.8L13 15.6L8 13L3 15.6L4 9.8L0 6L5.6 5.2L8 0Z" fill="rgba(255, 195, 22, 1)" />
                        </svg>
                      </div>
                      <span className={styles.ratingValue} data-figma-id="64:208" {...testimonial.$rating}>
                        {testimonial.rating}
                      </span>
                    </div>
                  </div>

                  <p className={styles.testimonialText} data-figma-id="64:200" {...testimonial.$testimonialText}>
                    {testimonial.testimonialText}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.carouselDots} data-figma-id="64:185">
          <div className={styles.dot} data-figma-id="64:186"></div>
          <div className={`${styles.dot} ${styles.active}`} data-figma-id="64:188"></div>
          <div className={styles.dot} data-figma-id="64:187"></div>
        </div>

        <div className={styles.ctaButtonWrapper} data-figma-id="64:189">
          <button className={styles.ctaButton} data-figma-id="64:190">
            <span data-figma-id="64:191" {...props.$viewMoreText}>
              {props.viewMoreText}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default CustomerTestimonialsSection;