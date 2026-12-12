const MovingText = () => {
  return (
    <div className="overflow-hidden bg-black py-4">

      <div className="flex w-max animate-[scroll_15s_linear_infinite]">

        <p className="px-8 text-sm font-black tracking-[0.2em] text-white">
          SPORT ZONE • PLAY HARD • TRAIN HARD • WIN BIG •
        </p>

        <p className="px-8 text-sm font-black tracking-[0.2em] text-orange-500">
          SPORT ZONE • PLAY HARD • TRAIN HARD • WIN BIG •
        </p>

        <p className="px-8 text-sm font-black tracking-[0.2em] text-white">
          SPORT ZONE • PLAY HARD • TRAIN HARD • WIN BIG •
        </p>

      </div>

    </div>
  );
};

export default MovingText;