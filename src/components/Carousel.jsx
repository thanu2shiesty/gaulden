import React from 'react'

const Carousel = () => {
    return (
        <section className="row mb-2 mt-2">
            <div className="col-md-12">
                <div className="carousel slide" data-bs-ride="carousel" id="mycarousel">
                    {/*<!-- Wrapper -->*/}
                    <div className="carousel-inner">
                        <div class="carousel-item active">
                            <img src="images/ps4 slim.jpg" alt="carousel" className="w-100 d-block" height="500px" />
                        </div>
                        <div className="carousel-item">
                            <img src="images/xbox series x.png" alt="carousel2" className="w-100 d-block" height="500px"/>
                        </div>
                        <div className="carousel-item">
                            <img src="images/ps5.png" alt="carousel" className="w-100 d-block" height="500px"/>
                        </div>
                    </div>
                    { /* <!-- contollers -->*/}
                    <a href="#mycarousel" data-bs-slide="Prev" className="carousel-control-prev">
                        <span className="carousel-control-prev-icon bg-danger"></span>
                    </a>
                    <a href="#mycarousel" data-bs-slide="Next" className="carousel-control-next">
                        <span className="carousel-control-next-icon bg-danger"></span>
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Carousel