function GetInTouch() {
  return (
    <>
      <div className="px-[6%] lg:px-[8%] 2xl:px-[10%] py-10 md:py-20 lg:py-30">
        <div className="GetInTouch">
          <div className="text-white h-full flex flex-col justify-center items-center text-center">
            <h5 className="text-3xl font-light">HAVE A PROJECT IN MIND?</h5>
            <h1 className="text-4xl md:text-6xl lg:text-7xl w-full lg:w-[70%] my-5">
              Let's Work On Something Awesome Together
            </h1>
            <button>
              <div className="btn faq-btn text-white text-xl px-6 py-2 rounded-md mt-5 transition-all duration-300 cursor-pointer">
                <div className="btn-text">
                  Get In Touch <i className="bi bi-arrow-right ps-2"></i>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default GetInTouch;
