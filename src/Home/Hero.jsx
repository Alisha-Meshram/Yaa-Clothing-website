import React from "react";
import { Carousel, Button } from "react-bootstrap";
import banner1 from '../assets/images/hero-banner1.jpg'
import banner2 from '../assets/images/hero-banner2.jpg'

const Hero = () => {
  return (
    <Carousel  controls={true} indicators={true} fade>

      {/* Slide 1 */}

      <Carousel.Item>

        <div
          style={{
            height: "90vh",
            backgroundImage:
             ` url(${banner1})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            position: "relative"
          }}
        >

          {/* Dark Overlay */}

          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(0,0,0,0.4)"
            }}
          ></div>


          {/* Text Content */}

          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "80px",
              transform: "translateY(-50%)",
              color: "white",
              maxWidth: "600px"
            }}
          >

            <span
              style={{
                border: "1px solid white",
                padding: "5px 15px",
                borderRadius: "20px",
                fontSize: "14px"
              }}
            >
               Explore Trendy 
            </span>
          
            <h1
              style={{
                fontSize: "60px",
                marginTop: "20px",
                fontWeight: "bold"
              }}
            >
              Comfortable Fashion – For Every Occasion!
            </h1>

            <p
              style={{
                marginTop: "15px",
                fontSize: "18px"
              }}
            >
              Look good. Feel confident. Wear YAA.
            </p>


            <Button
              style={{
                marginTop: "20px",
                backgroundColor: "#28a745",
                border: "none",
                padding: "12px 25px",
                borderRadius: "30px",
                fontSize: "16px"
              }}
            >
              View More
            </Button>

          </div>

        </div>

      </Carousel.Item>



      {/* Slide 2 */}

      <Carousel.Item>

        <div
          style={{
            height: "90vh",
            backgroundImage:
              `url(${banner2})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            position: "relative"
          }}
        >

          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(0,0,0,0.4)"
            }}
          ></div>


          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "80px",
              transform: "translateY(-50%)",
              color: "white",
              maxWidth: "600px"
            }}
          >

            <span
              style={{
                border: "1px solid white",
                padding: "5px 15px",
                borderRadius: "20px"
              }}
            >
              Modern Living
            </span>

           
            <h1
              style={{
                fontSize: "60px",
                marginTop: "20px",
                fontWeight: "bold"
              }}
            >
              Style Your Life with YAA Clothing
            </h1>


            <Button
              style={{
                marginTop: "20px",
                backgroundColor: "#28a745",
                border: "none",
                padding: "12px 25px",
                borderRadius: "30px"
              }}
            >
              Shop Now
            </Button>

          </div>

        </div>

      </Carousel.Item>

    </Carousel>
  );
};

export default Hero;