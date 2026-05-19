import { useState } from "react";
import CardHotel from "./components/CardHotel";

function App() {
  const hotels = [
    {
      id: 1,
      name: "Luxury Resort",
      city: "Bali",
      price: "Rp 850.000",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    },
    {
      id: 2,
      name: "Grand Hotel",
      city: "Jakarta",
      price: "Rp 650.000",
      image: "https://images.unsplash.com/photo-1582719508461-905c673771fd",
    },
    {
      id: 3,
      name: "Ocean View",
      city: "Lombok",
      price: "Rp 920.000",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d",
    },
    {
      id: 4,
      name: "Sunrise Hotel",
      city: "Bandung",
      price: "Rp 500.000",
      image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c",
    },
  ];

  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [booking, setBooking] = useState({
    name: "",
    date: "",
    night: "",
  });
  const [bookingResult, setBookingResult] = useState(null);
  const [message, setMessage] = useState("");

  const filteredHotels = hotels.filter((hotel) => {
    const matchSearch = hotel.name.toLowerCase().includes(search.toLowerCase());
    const matchCity = city === "All" || hotel.city === city;
    return matchSearch && matchCity;
  });

  function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
      behavior: "smooth",
    });
  }

  function handleBook(hotel) {
    setSelectedHotel(hotel);
    setBookingResult(null);
    setTimeout(() => {
      scrollToSection("booking");
    }, 100);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!booking.name || !booking.date || !booking.night) {
      alert("Semua data booking wajib diisi!");
      return;
    }

    setBookingResult({
      hotel: selectedHotel.name,
      city: selectedHotel.city,
      name: booking.name,
      date: booking.date,
      night: booking.night,
      price: selectedHotel.price,
    });

    setBooking({
      name: "",
      date: "",
      night: "",
    });
  }

  function handleContact(e) {
    e.preventDefault();

    if (message.trim() === "") {
      alert("Pesan tidak boleh kosong!");
      return;
    }

    alert("Pesan berhasil dikirim: " + message);
    setMessage("");
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <nav className="bg-blue-950 text-white p-5 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-2xl font-bold cursor-pointer" onClick={() => scrollToSection("home")}>
          HotelKu
        </h1>

        <ul className="flex gap-6">
          <li onClick={() => scrollToSection("home")} className="cursor-pointer hover:text-blue-300">
            Home
          </li>
          <li onClick={() => scrollToSection("rooms")} className="cursor-pointer hover:text-blue-300">
            Rooms
          </li>
          <li onClick={() => scrollToSection("about")} className="cursor-pointer hover:text-blue-300">
            About
          </li>
          <li onClick={() => scrollToSection("contact")} className="cursor-pointer hover:text-blue-300">
            Contact
          </li>
        </ul>
      </nav>

      <section id="home" className="bg-blue-600 text-white py-24 text-center">
        <h1 className="text-5xl font-bold mb-5">Find Your Dream Hotel</h1>
        <p className="mb-5">Best place for your vacation</p>

        <button
          onClick={() => scrollToSection("rooms")}
          className="bg-white text-blue-600 px-7 py-3 rounded-lg font-bold hover:scale-110 duration-300 cursor-pointer"
        >
          Book Now
        </button>
      </section>

      <section id="rooms" className="p-10">
        <h1 className="text-center font-bold text-3xl mb-8">Popular Hotels</h1>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <input
            type="text"
            placeholder="Cari nama hotel..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="p-3 rounded border w-full"
          />

          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="p-3 rounded border w-full md:w-60"
          >
            <option value="All">Semua Kota</option>
            <option value="Bali">Bali</option>
            <option value="Jakarta">Jakarta</option>
            <option value="Lombok">Lombok</option>
            <option value="Bandung">Bandung</option>
          </select>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredHotels.map((hotel) => (
            <CardHotel key={hotel.id} hotel={hotel} onBook={handleBook} />
          ))}
        </div>

        {filteredHotels.length === 0 && (
          <p className="text-center mt-10 text-gray-500">Hotel tidak ditemukan.</p>
        )}
      </section>

      <section id="booking" className="p-10 bg-white">
        <h1 className="text-center font-bold text-3xl mb-8">Booking Form</h1>

        {selectedHotel ? (
          <form onSubmit={handleSubmit} className="max-w-xl mx-auto bg-gray-100 p-6 rounded-xl shadow">
            <h2 className="font-bold text-xl mb-4">
              Hotel pilihan: {selectedHotel.name}
            </h2>

            <input
              type="text"
              placeholder="Nama pemesan"
              value={booking.name}
              onChange={(e) => setBooking({ ...booking, name: e.target.value })}
              className="p-3 rounded border w-full mb-4"
            />

            <input
              type="date"
              value={booking.date}
              onChange={(e) => setBooking({ ...booking, date: e.target.value })}
              className="p-3 rounded border w-full mb-4"
            />

            <input
              type="number"
              placeholder="Jumlah malam"
              value={booking.night}
              onChange={(e) => setBooking({ ...booking, night: e.target.value })}
              className="p-3 rounded border w-full mb-4"
            />

            <button className="bg-blue-700 text-white w-full p-3 rounded hover:bg-blue-950">
              Submit Booking
            </button>
          </form>
        ) : (
          <p className="text-center text-gray-500">Pilih hotel terlebih dahulu.</p>
        )}

        {bookingResult && (
          <div className="max-w-xl mx-auto mt-6 bg-green-100 p-5 rounded-xl">
            <h2 className="font-bold text-xl mb-3">Booking Berhasil!</h2>
            <p>Nama: {bookingResult.name}</p>
            <p>Hotel: {bookingResult.hotel}</p>
            <p>Kota: {bookingResult.city}</p>
            <p>Tanggal: {bookingResult.date}</p>
            <p>Jumlah malam: {bookingResult.night}</p>
            <p>Harga per malam: {bookingResult.price}</p>
          </div>
        )}
      </section>

      <section id="about" className="p-10 bg-gray-100 text-center">
        <h1 className="text-3xl font-bold mb-4">About HotelKu</h1>
        <p className="max-w-3xl mx-auto text-gray-700">
          HotelKu adalah website frontend untuk pemesanan hotel secara sederhana.
          Website ini dibuat menggunakan React, Vite, dan Tailwind CSS.
        </p>
      </section>

      <section id="contact" className="p-10 bg-white">
        <h1 className="text-center text-3xl font-bold mb-6">Contact Us</h1>

        <form onSubmit={handleContact} className="max-w-xl mx-auto">
          <textarea
            placeholder="Tulis pesan..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-3 border rounded mb-4"
            rows="5"
          ></textarea>

          <button className="bg-blue-700 text-white w-full p-3 rounded hover:bg-blue-950">
            Kirim Pesan
          </button>
        </form>
      </section>

      <footer className="bg-blue-950 text-white text-center p-5">
        Copyright © 2026 HotelKu
      </footer>
    </div>
  );
}

export default App;