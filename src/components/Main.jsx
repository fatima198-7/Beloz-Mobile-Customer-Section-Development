import React from "react";

function Main() {
  return (
    <>
      {/* sec one */}
      <section className="bg-[url('../icons/vector-9.png')] h-full bg-no-repeat bg-cover bg-center px-5 py-12 text-[#313030] w-full sm:px-24">
        <div className="sm:flex sm:flex-row justify-between items-center flex flex-col-reverse">
          <div>
            <h2 className="pt-4 text-4xl leading-[50px] w-full font-bold">
              The Bridge to <br />
              <span className="text-[#588CD8]">Intercultural</span> <br />
              Communication Start Here
            </h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui,
              minima. Suscipit quaerat labore impedit quae expedita molestiae
              ullam, dolor eum!
            </p>
            <button className="w-full lg:w-52 py-2 rounded-xl text-[#87d0ec] bg-white pointer-fine hover:bg-[#87d0ec] hover:text-white mt-12">
              Get Started
            </button>
          </div>
          <div className="sm:float-right right-0">
            <img src="images/group-1321317653.png" alt="Group pic" />
          </div>
        </div>
      </section>
      {/* sec two */}
      <section className="px-5 py-12 text-[#313030] w-full sm:px-24 mt-16 xsm:p-5">
        <div className="align-center sm:flex items-center w-full z-10">
          <div className="relative sm:w-[60%] w-full bg-[#fffcfc7e] py-3 px-7 sm:rounded-2xl sm:left-16 sm:border border-gray-300 z-30">
            <h2 className="pt-4 text-4xl pb-3 text-[#588CD8] w-full font-bold">
              Our Mission
            </h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing nostrum Lorem
              ipsum dolor sit amet consectetur adipisicing elit. Aliquid illo
              harum quia?itaque. Beatae, accusantiestiae non architecto! Eaque.
            </p>
          </div>
          <div className="z-0 w-full sm:w-[70%]">
            <img
              className="z-0 w-[100%] sm:w-[100%]"
              src="images/rectangle-37.png"
              alt="Mission pic"
            />
          </div>
        </div>
      </section>

      {/* sec three */}

      <section className="relative">
        <h2 className="text-4xl text-[#588CD8] font-bold px-5 mt-8  h-10 sm:px-24 w-full bg-[url('../images/wave-background.png')] bg-no-repeat bg-cover bg-center">
          Language Services
        </h2>
        <div className="px-5 py-12 sm:px-24 w-full bg-[#EEF4FB]">
          <div className="text-[#313030]width-full grid xsm:grid-cols-2 sm:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-white hover:bg-gradient-to-b from-[#588CD8] to-blue-200 hover:shadow-blue-300">
              <div className="icon">
                <img
                  className="bg-[#87d0ec] p-3 rounded-xl"
                  src="icons/Vector (13).png"
                  alt=""
                />
              </div>
              <h3 className="leading-8 text-2xl py-3 text-gray-700 w-full font-bold">
                Professional <br />
                Translation
              </h3>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Consequatur, repellendus facilis veritatis, maxime quam quis id
                eos omnis et quisquam maiores eligendi.
              </p>
            </div>
            <div className="p-6 rounded-2xl hover:bg-gradient-to-br bg-white from-[#588CD8] to-blue-200 hover:shadow-blue-300">
              <div className="icon special">
                <img
                  className="bg-white p-3 rounded-xl"
                  src="icons/Vector (11).png"
                  alt=""
                />
              </div>
              <h3 className="leading-8 text-2xl py-3 text-gray-700 w-full font-bold">
                Interpretation <br />
                Solution
              </h3>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Consequatur, repellendus facilis veritatis, maxime quam quis id
                eos omnis et quisquam maiores eligendi.
              </p>
            </div>
            <div className="p-6 rounded-2xl hover:bg-gradient-to-b bg-white from-[#588CD8] to-blue-200 hover:shadow-blue-300">
              <div className="icon">
                <img
                  className="bg-[#87d0ec] p-3 rounded-xl"
                  src="icons/Frame (1).png"
                  alt=""
                />
              </div>
              <h3 className="leading-8 text-2xl py-3 text-gray-700 w-full font-bold">
                Localization <br />
                Expertise
              </h3>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Consequatur, repellendus facilis veritatis, maxime quam quis id
                eos omnis et quisquam maiores eligendi.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white hover:bg-gradient-to-b from-[#588CD8] to-blue-200 hover:shadow-blue-300">
              <div className="icon">
                <img
                  className="bg-[#87d0ec] p-3 rounded-xl"
                  src="icons/Vector (17).png"
                  alt=""
                />
              </div>
              <h3 className="leading-8 text-2xl py-3 text-gray-700 w-full font-bold">
                Multilingual <br />
                Content Creation
              </h3>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Consequatur, repellendus facilis veritatis, maxime quam quis id
                eos omnis et quisquam maiores eligendi.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white hover:bg-gradient-to-b from-[#588CD8] to-blue-200 hover:shadow-blue-300">
              <div className="icon">
                <img
                  className="bg-[#87d0ec] p-3 rounded-xl"
                  src="icons/Vector (14).png"
                  alt=""
                />
              </div>
              <h3 className="leading-8 text-2xl py-3 text-gray-700 w-full font-bold">
                Language <br />
                Consultation
              </h3>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Consequatur, repellendus facilis veritatis, maxime quam quis id
                eos omnis et quisquam maiores eligendi.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white hover:bg-gradient-to-b from-[#588CD8] to-blue-200 hover:shadow-blue-300">
              <div className="icon">
                <img
                  className="bg-[#87d0ec] p-3 rounded-xl"
                  src="icons/Vector (15).png"
                  alt=""
                />
              </div>
              <h3 className="leading-8 text-2xl py-3 text-gray-700 w-full font-bold">
                Quality <br />
                Assurance
              </h3>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Consequatur, repellendus facilis veritatis, maxime quam quis id
                eos omnis et quisquam maiores eligendi.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* sec four */}
      <section className="relative mt-7 px-5 py-16 sm:px-24 text-[#313030] w-full">
        <div className="z-10 text-white p-10 rounded-4xl w-full bg-[#588CD8] bg-[url('../images/group-a5.png')] bg-cover bg-center bg-no-repeat relative bg-blend-soft-light">
          <div>
            <h2 className="leading-12 text-3xl pb-6 text-white w-full font-bold">
              Explore Our <br />
              <span>Language Solution</span>
            </h2>

            <p className="w-full lg:w-[50%] leading-8">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nihil
              suscipit ut unde quis doloribus dolores soluta eum itaque voluptas
              necessitatibus!
            </p>

            <button className="w-full lg:w-52 py-2 rounded-xl text-[#87d0ec] bg-white pointer-fine hover:bg-[#87d0ec] hover:text-white mt-12">
              Contact Us
            </button>
            <img
              className="hidden lg:block sm:float-right overflow-hidden h-[100%] right-12 bottom-0 absolute w-[400px]"
              src="../images/smiling-woman.png"
              alt="Smiling Woman"
            />
          </div>
        </div>
      </section>
      {/* sec five */}
      <section className="px-5 py-7 sm:px-24 relative text-[#313030] width-full">
        <div>
          <div className="lg:w-[50%] w-full">
            <h2 className="pt-4 text-4xl pb-4 text-[#588CD8] w-full font-bold leading-[54px]">
              BELOZ IMPACT in <br />
              Our Community
            </h2>
            <p className="text-gray-600">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum sed
              quis quibusdam tempore obcaecati laborbus culpa?
            </p>
          </div>
          <div className="width-full mt-9 grid xsm:grid-cols-2 sm:grid-cols-3 gap-5">
            <div className="box p-6 rounded-2xl border-2 border-gray-200 hover:bg-gradient-to-b from-[#588CD8] to-blue-200 hover:shadow-blue-300">
              <div className="icon">
                <img
                  className="bg-[#87d0ec] p-3 rounded-xl"
                  src="icons/Group 1321318416.png"
                  alt=""
                />
              </div>
              <h3 className="leading-8 text-2xl py-3 text-gray-700 w-full font-bold">
                Bridging Gaps,
                <br />
                Changing Lives
              </h3>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Consequatur, repellendus facilis veritatis, maxime quam quis id
                eos omnis et quisquam maiores eligendi.
              </p>
            </div>
            <div className="box p-6 rounded-3xl border-2 border-gray-200 hover:bg-gradient-to-b from-[#588CD8] to-blue-200 hover:shadow-blue-300">
              <div className="icon">
                <img
                  className="bg-[#87d0ec] p-3 rounded-xl"
                  src="icons/Vector (19).png"
                  alt=""
                />
              </div>
              <h3 className="leading-8 text-2xl py-3 text-gray-700 w-full font-bold">
                Inspiring Wellness <br />
                Through Words
              </h3>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Consequatur, repellendus facilis veritatis, maxime quam quis id
                eos omnis et quisquam maiores eligendi.
              </p>
            </div>
            <div className="box bsp p-6 rounded-3xl border-2 border-gray-200 hover:bg-gradient-to-b from-[#588CD8] to-blue-200 hover:shadow-blue-300">
              <div className="icon">
                <img
                  className="bg-white p-3 rounded-xl"
                  src="icons/Vector (20).png"
                  alt=""
                />
              </div>
              <h3 className="leading-8 text-2xl py-3 text-gray-700 w-full font-bold">
                Empowering <br />
                LEP Students
              </h3>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Consequatur, repellendus facilis veritatis, maxime quam quis id
                eos omnis et quisquam maiores eligendi.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Main;
