import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <>
      <div>
        <section className="relative">
          <div className="mt-24 grid grid-cols-1 lg:grid lg:grid-cols-5 p-24 bg-[#588CD8] text-gray-300 justify-between sm:grid sm:grid-cols-3 xsm:grid xsm:grid-cols-2 bg-[url('../images/group-13.png')] bg-cover bg-center bg-no-repeat bg-blend-soft-light">
            <div className="w-[90%]">
              <div className="icon">
                <Link to="#">
                  <img
                    className="cursor-pointer"
                    src="icons/Group (18).png"
                    alt="logo"
                  />
                </Link>
              </div>
              <p className="p-6 text-[14px]">
                Fing the right translator or interpreter to begin working on
                your project within minutes.
              </p>
              <h3 className="py-4 text-white text-[18px]">follow us</h3>
              <div className="flex justify-between gap-5 p-5 w-full relative -left-7">
                <Link to="#">
                  <i
                    className="fa-brands fa-facebook text-white p-2 rounded-xl transform-3d hover:scale-110 cursor-pointer transition-normal"
                    style={{ backgroundColor: "rgb(15, 118, 214)" }}
                  ></i>
                </Link>
                <Link to="#">
                  <i
                    className="fa-brands fa-twitter text-white p-2 rounded-xl transform-3d hover:scale-110 cursor-pointer transition-normal"
                    style={{ backgroundColor: "rgb(97, 198, 238)" }}
                  ></i>
                </Link>
                <Link to="#">
                  <i
                    className="fa-brands fa-linkedin text-white p-2 rounded-xl transform-3d hover:scale-110 cursor-pointer transition-normal"
                    style={{ backgroundColor: "rgba(33, 68, 83, 0.61)" }}
                  ></i>
                </Link>
                <Link to="#">
                  <i
                    className="fa-brands fa-youtube text-white p-2 rounded-xl transform-3d hover:scale-110 cursor-pointer transition-normal"
                    style={{ backgroundColor: "red" }}
                  ></i>
                </Link>
                <Link to="#">
                  <i
                    className="fa-brands fa-instagram text-white p-2 rounded-xl transform-3d hover:scale-110 cursor-pointer transition-normal"
                    style={{ backgroundColor: "#d42e4a" }}
                  ></i>
                </Link>
              </div>
            </div>

            <div className="w-[60%]">
              <h3 className="text-white text-[19px] pb-3">About</h3>
              <ul className="[&>*]:py-1">
                <li>
                  <Link to="#">About</Link>
                </li>
                <li>
                  <Link to="#">How it works</Link>
                </li>
                <li>
                  <Link to="#">Invite a Friend</Link>
                </li>
                <li>
                  <Link to="#">Blog</Link>
                </li>
                <li>
                  <Link to="#">Contact</Link>
                </li>
              </ul>
            </div>

            <div className="w-[60%]">
              <h3 className="text-white text-[19px] pb-3">Services</h3>
              <ul className="[&>*]:py-1">
                <li>
                  <Link to="#">Video Remote Interpreting</Link>
                </li>
                <li>
                  <Link to="#">Over the Phone Interpreting</Link>
                </li>
                <li>
                  <Link to="#">In Person Interpreting</Link>
                </li>
              </ul>
            </div>

            <div className="w-[60%]">
              <h3 className="text-white text-[19px] pb-3">Support</h3>
              <ul className="[&>*]:py-1">
                <li>
                  <Link to="#">Support</Link>
                </li>
                <li>
                  <Link to="#">Help</Link>
                </li>
                <li>
                  <Link to="#">Trust & Safety</Link>
                </li>
              </ul>
            </div>

            <div className="w-[50%]">
              <h3 className="text-white text-[19px] pb-3">Downloaded</h3>
              <img
                className="pb-2 cursor-pointer"
                src="images/mobile-app-2.png"
                alt="google"
              />
              <img
                className="cursor-pointer"
                src="images/mobile-app-3.png"
                alt="google"
              />
            </div>
          </div>
        </section>

        <section className="px-5 block border-b-gray-600 sm:px-24 py-10 w-full sm:flex justify-between">
          <p>Copyright © 2025 BELOZ LLC. ALL Rights Reserved</p>
          <p>Privacy Policy - Terms of Service</p>
        </section>
      </div>
    </>
  );
}

export default Footer;
