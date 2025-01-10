import podModalImage from "@/assets/podModal.png";
// import Draggable from "react-draggable";

const Modal = () => {
  const modalWidth = "1/3";
  const widthClasses = {
    "1/3": "w-1/3 text-sm",
    "1/2": "w-1/2 text-sm",
    "1/4": "w-1/4 text-sm",
    "1/6": "w-1/6 text-xs",
  };

  return (
    // <Draggable>
      <div className="">
        <div
          className={`flex justify-between items-center ${widthClasses[modalWidth]} mx-auto h-10 `}
        >
          <div className=" h-fit left-9 top-16 text-white bg-green-500 p-1 rounded-md">
            info
          </div>
          <div className=" h-fit left-9 bottom-16 text-white bg-green-500 p-1 rounded-md">
            info
          </div>
        </div>

        <div className={`relative ${widthClasses[modalWidth]} mx-auto`}>
          <div className="text-white h-[90%] w-4 absolute -left-8 top-5 bg-gradient-to-l from-green-400 to-transparent" />
          <img
            src={podModalImage}
            className="w-full rounded-2xl border z-0 hover:cursor-grab active:cursor-grabbing"
            alt="pod modal image"
            draggable="false"
          />
          <div className="text-white h-[90%] w-4 absolute -right-8 top-5 bg-gradient-to-r from-green-400 to-transparent" />

          <div className="flex absolute top-[30%] w-full z-50 text-sm ">
            <div className="text-white bg-green-500/60 p-1 rounded-md left-[5%] absolute">
              info
            </div>
            <div className="text-white bg-green-500/60 p-1 rounded-md left-[30%] absolute">
              info
            </div>
            <div className="text-white bg-green-500/60 p-1 rounded-md right-[30%] absolute">
              info
            </div>
            <div className="text-white bg-green-500/60 p-1 rounded-md right-[5%] absolute">
              info
            </div>
          </div>

          <div className="flex absolute bottom-[40%] w-full z-50 text-sm">
            <div className="text-white bg-green-500/60 p-1 rounded-md left-[5%] absolute">
              info
            </div>
            <div className="text-white bg-green-500/60 p-1 rounded-md left-[30%] absolute">
              info
            </div>
            <div className="text-white bg-green-500/60 p-1 rounded-md right-[30%] absolute">
              info
            </div>
            <div className="text-white bg-green-500/60 p-1 rounded-md right-[5%] absolute">
              info
            </div>
          </div>
        </div>

        <div
          className={`flex items-center justify-between ${widthClasses[modalWidth]} mx-auto h-10 text-sm`}
        >
          <div className=" h-fit left-9 top-16 text-white bg-green-500 p-1 rounded-md">
            info
          </div>
          <div className=" h-fit left-9 bottom-16 text-white bg-green-500 p-1 rounded-md">
            info
          </div>
        </div>
      </div>
    // </Draggable>
  );
};

export default Modal;
