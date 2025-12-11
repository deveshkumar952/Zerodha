import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo = "#",
  learnMore = "#",
  googlePlay = "#",
  appStore = "#",
}) {
  return (
    <section className="container py-4">
      <div className="row align-items-center gy-4">
        {/* Image column: appears first on md+ and second on xs */}
        <div className="col-12 col-md-6 text-center order-2 order-md-1">
          <img
            src={imageURL}
            alt={`${productName} screenshot`}
            className="img-fluid mx-auto d-block"
            style={{ maxWidth: 420, width: "100%", height: "auto" }}
          />
        </div>

        {/* Text column: appears first on xs and second on md+ */}
        <div className="col-12 col-md-6 p-3 order-1 order-md-2">
          <h3 className="fw-bold mb-3">{productName}</h3>

          <p className="text-muted mb-4" style={{ lineHeight: 1.6 }}>
            {productDescription}
          </p>

          {/* CTA buttons: stacked on xs, inline from sm */}
          <div className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center gap-2 gap-sm-3 mb-3">
            <a
              href={tryDemo}
              className="btn btn-outline-primary btn-sm"
              aria-label={`Try demo of ${productName}`}
            >
              Try demo
              <i className="fa fa-long-arrow-right ms-2" aria-hidden="true" />
            </a>

            <a
              href={learnMore}
              className="btn btn-link btn-sm text-decoration-none"
              aria-label={`Learn more about ${productName}`}
            >
              Learn more
              <i className="fa fa-long-arrow-right ms-1" aria-hidden="true" />
            </a>
          </div>

          {/* App badges: wrap on small screens */}
          <div className="d-flex flex-wrap align-items-center gap-3 mt-2">
            <a
              href={googlePlay}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Play"
              className="d-inline-block"
            >
              <img
                src="media/images/googlePlayBadge.svg"
                alt="Get it on Google Play"
                className="img-fluid"
                style={{ maxWidth: 140, width: "100%", height: "auto" }}
              />
            </a>

            <a
              href={appStore}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="App Store"
              className="d-inline-block"
            >
              <img
                src="media/images/appstoreBadge.svg"
                alt="Download on the App Store"
                className="img-fluid"
                style={{ maxWidth: 120, width: "100%", height: "auto" }}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LeftSection;
