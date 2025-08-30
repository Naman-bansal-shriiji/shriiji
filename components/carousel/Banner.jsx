const Banner = ({ images, speed = 5000 }) => {
  return (
    <div className="innerr">
      <div className="wrapperr">
        <section className="bannersection" style={{ "--speed": `${speed}ms` }}>
          {images.map(({ id, image }) => (
            <div className="image" key={id}>
              <img className="carouselImg" src={image} alt={id} />
            </div>
          ))}
        </section>
        <section className="bannersection " style={{ "--speed": `${speed}ms` }}>
          {images.map(({ id, image }) => (
            <div className="image" key={id}>
              <img className="carouselImg" src={image} alt={id} />
            </div>
          ))}
        </section>
        <section className="bannersection" style={{ "--speed": `${speed}ms` }}>
          {images.map(({ id, image }) => (
            <div className="image" key={id}>
              <img className="carouselImg" src={image} alt={id} />
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export { Banner };
