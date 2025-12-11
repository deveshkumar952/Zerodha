import React from "react";

function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore = "#",
}) {
  return (
    <section className="container py-4">
      <div className="row align-items-center gy-4">

        {/* Text column (Left on desktop) */}
        <div className="col-12 col-md-6 p-3">
          <h3 className="fw-bold mb-3">{productName}</h3>

          <p className="text-muted mb-4" style={{ lineHeight: 1.6 }}>
            {productDescription}
          </p>

          {/* CTA buttons (responsive) */}
          <div className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center gap-2 gap-sm-3 mb-3">

            <a
              href={learnMore}
              className="btn btn-link btn-sm text-decoration-none"
              aria-label={`Learn more about ${productName}`}
            >
              Learn more <i className="fa fa-long-arrow-right ms-1" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Image column (Right on desktop) */}
        <div className="col-12 col-md-6 text-center">
          <img
            src={imageURL}
            alt={`${productName} screenshot`}
            className="img-fluid"
            style={{ maxWidth: 420 }}
          />
        </div>

      </div>
    </section>
  );
}

export default RightSection;
