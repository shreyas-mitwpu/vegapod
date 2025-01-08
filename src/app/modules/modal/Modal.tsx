import podModalImage from "@/assets/podModal.png";

const Modal = () => {
  return (
    <div className="relative p-4">
      <div className=" flex justify-between items-center w-2/3 mx-auto h-10 ">
        <div className=" h-fit left-9 top-16 text-white bg-green-500 p-1 rounded-md">
          Information
        </div>
        <div className=" h-fit left-9 bottom-16 text-white bg-green-500 p-1 rounded-md">
          Information
        </div>
      </div>

      <div className="relative xl:w-2/3 mx-auto">

        <div className="text-white h-[90%] w-4 absolute -left-8 top-5 bg-gradient-to-l from-green-400 to-transparent" />
        <img src={podModalImage} className="w-full rounded-2xl border z-0" />
        <div className="text-white h-[90%] w-4 absolute -right-8 top-5 bg-gradient-to-r from-green-400 to-transparent" />

        <div className="flex justify-evenly absolute top-28 xl:top-28 gap-24 w-full z-50 ">
          <div className="text-white bg-green-500/60 p-1 rounded-md">
            Information
          </div>
          <div className="text-white bg-green-500/60 p-1 rounded-md">
            Information
          </div>
          <div className="text-white bg-green-500/60 p-1 rounded-md">
            Information
          </div>
          <div className="text-white bg-green-500/60 p-1 rounded-md">
            Information
          </div>
        </div>

        <div className="flex justify-evenly absolute bottom-28 xl:bottom-28 gap-24 w-full z-50">
          <div className="text-white bg-green-500/60 p-1 rounded-md">
            Information
          </div>
          <div className="text-white bg-green-500/60 p-1 rounded-md">
            Information
          </div>
          <div className="text-white bg-green-500/60 p-1 rounded-md">
            Information
          </div>
          <div className="text-white bg-green-500/60 p-1 rounded-md">
            Information
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between w-2/3 mx-auto h-10">
        <div className=" h-fit left-9 top-16 text-white bg-green-500 p-1 rounded-md">
          Information
        </div>
        <div className=" h-fit left-9 bottom-16 text-white bg-green-500 p-1 rounded-md">
          Information
        </div>
      </div>
    </div>
  );
};

export default Modal;
