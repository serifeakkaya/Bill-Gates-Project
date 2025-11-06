export const products = [
  {
    id: 1,
    name: "Big Mac",
    price: 2,
    image: "🍔"
  },
  {
    id: 2,
    name: "Flip Flops",
    price: 3,
    image: "🩴"
  },
  {
    id: 3,
    name: "Coca-Cola Pack",
    price: 5,
    image: "🥤"
  },
  {
    id: 4,
    name: "Movie Ticket",
    price: 12,
    image: "🎬"
  },
  {
    id: 5,
    name: "Book",
    price: 15,
    image: "📚"
  },
  {
    id: 6,
    name: "Lobster Dinner",
    price: 45,
    image: "🦞"
  },
  {
    id: 7,
    name: "Video Game",
    price: 60,
    image: "🎮"
  },
  {
    id: 8,
    name: "Amazon Echo",
    price: 99,
    image: "🔊"
  },
  {
    id: 9,
    name: "Year of Netflix",
    price: 100,
    image: "📺"
  },
  {
    id: 10,
    name: "Air Jordans",
    price: 125,
    image: "👟"
  },
  {
    id: 11,
    name: "Airpods",
    price: 199,
    image: "🎧"
  },
  {
    id: 12,
    name: "Gaming Console",
    price: 299,
    image: "🎮"
  },
  {
    id: 13,
    name: "Drone",
    price: 350,
    image: "🚁"
  },
  {
    id: 14,
    name: "Smartphone",
    price: 699,
    image: "📱"
  },
  {
    id: 15,
    name: "Bike",
    price: 800,
    image: "🚲"
  },
  {
    id: 16,
    name: "Kitten",
    price: 1500,
    image: "🐱"
  },
  {
    id: 17,
    name: "Puppy",
    price: 1500,
    image: "🐶"
  },
  {
    id: 18,
    name: "Auto Rickshaw",
    price: 2300,
    image: "🛺"
  },
  {
    id: 19,
    name: "Horse",
    price: 2500,
    image: "🐴"
  },
  {
    id: 20,
    name: "Acre of Farmland",
    price: 3000,
    image: "🌾"
  },
  {
    id: 21,
    name: "Monster Truck",
    price: 150000,
    image: "🚚"
  },
  {
    id: 22,
    name: "Ferrari",
    price: 250000,
    image: "🏎️"
  },
  {
    id: 23,
    name: "Single Family Home",
    price: 300000,
    image: "🏠"
  },
  {
    id: 24,
    name: "Gold Bar",
    price: 700000,
    image: "💰"
  },
  {
    id: 25,
    name: "McDonalds Franchise",
    price: 1500000,
    image: "🍟"
  },
  {
    id: 26,
    name: "Superbowl Ad",
    price: 5250000,
    image: "📺"
  },
  {
    id: 27,
    name: "Yacht",
    price: 7500000,
    image: "🛥️"
  },
  {
    id: 28,
    name: "M1 Abrams Tank",
    price: 8000000,
    image: "🪖"
  },
  {
    id: 29,
    name: "Formula 1 Car",
    price: 15000000,
    image: "🏎️"
  },
  {
    id: 30,
    name: "Apache Helicopter",
    price: 31000000,
    image: "🚁"
  },
  {
    id: 31,
    name: "Mansion",
    price: 45000000,
    image: "🏰"
  },
  {
    id: 32,
    name: "Make a Movie",
    price: 100000000,
    image: "🎥"
  },
  {
    id: 33,
    name: "Boeing 747",
    price: 148000000,
    image: "✈️"
  },
  {
    id: 34,
    name: "Mona Lisa",
    price: 780000000,
    image: "🖼️"
  },
  {
    id: 35,
    name: "Skyscraper",
    price: 850000000,
    image: "🏢"
  },
  {
    id: 36,
    name: "Cruise Ship",
    price: 930000000,
    image: "🚢"
  },
  {
    id: 37,
    name: "NBA Team",
    price: 2120000000,
    image: "🏀"
  }
];

export const INITIAL_BALANCE = 100000000000; // $100 milyar

export const formatMoney = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};