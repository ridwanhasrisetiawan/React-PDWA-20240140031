function CardHotel({ hotel, onBook }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:scale-105 duration-300">
      <img
        src={hotel.image}
        alt={hotel.name}
        className="w-full h-60 object-cover"
      />

      <div className="p-5">
        <h2 className="font-bold text-xl">{hotel.name}</h2>

        <p className="text-gray-500">{hotel.city}</p>

        <p className="mt-3 text-blue-600 font-bold">{hotel.price}/night</p>

        <button
          onClick={() => onBook(hotel)}
          className="mt-4 bg-blue-700 text-white w-full p-2 rounded hover:bg-blue-950 cursor-pointer"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}

export default CardHotel;