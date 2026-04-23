import { Plane, MapPin, Navigation2, ArrowRightLeft, Bus, Train, Car, Clock, Bed } from 'lucide-react';
import { format, addDays } from 'date-fns';

export interface ItineraryDay {
  day: number;
  title: string;
  activity: string;
  details: string;
  icon: any;
  color: string;
  expense: number;
  transit?: {
    type: string;
    time: string;
    mode: string;
    halts?: string[];
  };
  hotel?: {
    name: string;
    checkIn: string;
    checkOut: string;
    nights: number;
    roomType: string;
  };
  restaurants?: string[];
  shopping?: string[];
}

const hotelSuggestions: Record<string, { names: string[], rooms: string[] }> = {
  economy: { 
    names: ['Zostel', 'OYO Townhouse', 'Hostelworld Recommendation', 'Local Guest House'],
    rooms: ['Dorm Bed / Standard Non-AC', 'Budget Couple Room']
  },
  moderate: { 
    names: ['Lemon Tree Hotel', 'Fairfield by Marriott', 'Ginger Hotel', 'Ibis Style'],
    rooms: ['Executive AC Room', 'Deluxe Twin Room']
  },
  luxury: { 
    names: ['The Taj Mahal Palace', 'Oberoi Grand', 'ITC Hotel', 'Leela Palace'],
    rooms: ['Club Panorama Suite', 'Royal Heritage Presidential Suite']
  }
};

export function generateDetailedItinerary(params: {
  origin: string;
  destination: string;
  budget: string;
  diet: string;
  style: string;
  travelers: any;
  startDate?: Date;
}): { days: ItineraryDay[]; totalExpenses: any } {
  const { origin, destination, budget, diet, style, travelers, startDate = new Date() } = params;
  const originHub = origin.split(',')[0].trim() || origin;
  const destName = destination.split(',')[0].trim() || destination;
  
  const totalTravs = Object.values(travelers).reduce((a: any, b: any) => a + b, 0) as number;
  const multiplier = budget === 'economy' ? 0.8 : budget === 'luxury' ? 2.5 : 1.2;
  const passengerFactor = 1 + (totalTravs - 1) * 0.6;

  const expenses = {
    travel: Math.round(5000 * multiplier * passengerFactor),
    stay: Math.round(4000 * multiplier * passengerFactor),
    food: Math.round(1500 * multiplier * passengerFactor),
    total: 0
  };

  const hotelData = hotelSuggestions[budget as keyof typeof hotelSuggestions];
  const selectedHotel = hotelData.names[Math.floor(Math.random() * hotelData.names.length)];
  const selectedRoom = hotelData.rooms[Math.floor(Math.random() * hotelData.rooms.length)];
  
  const nights = 3;
  const checkIn = format(startDate, 'PP');
  const checkOut = format(addDays(startDate, nights), 'PP');

  // Logic to determine transport type and time based on budget
  const getTransport = (isReturn: boolean = false) => {
    if (budget === 'luxury') {
      return {
        type: 'Premium Flight (Air India / Vistara)',
        time: isReturn ? '18:45 (BOM) → 21:00 (DEL)' : '06:30 (DEL) → 08:45 (BOM)',
        mode: 'Flight',
        halts: isReturn ? ['Terminal 2 Exit'] : ['Security Hub A', 'Boarding Gate 12']
      };
    } else if (budget === 'moderate') {
      return {
        type: 'Shatabdi Express (Chair Car / Executive)',
        time: isReturn ? '22:15 (NDLS) → 06:30 (KGM) (+1)' : '07:15 (KGM) → 15:30 (NDLS)',
        mode: 'Train',
        halts: ['Ambala Cantt', 'Ludhiana Junction', 'Panipat' ]
      };
    } else {
      return {
        type: 'Volvo AC Multi-Axle Sleeper',
        time: isReturn ? '21:00 (ISBT) → 07:00 (Main) (+1)' : '19:30 (Main) → 05:30 (ISBT) (+1)',
        mode: 'Bus',
        halts: ['Highway Plaza (Dinner)', 'Karnal Toll', 'Zirakpur']
      };
    }
  };

  const day1Transport = getTransport(false);
  const day4Transport = getTransport(true);

  const days: ItineraryDay[] = [
    {
      day: 1,
      title: `${originHub} → ${destName} (Arrival)`,
      activity: `En-route with ${day1Transport.mode}`,
      details: `**Morning**: Departure from ${originHub} hub via ${day1Transport.type}.
**Afternoon**: Arrival at ${destName} station/airport. Meet your driver and transfer to hotel.
**Evening**: Check-in at **${selectedHotel} (City Center)**. Leisure stroll through the local market and first taste of local ${diet} street food gems.`,
      icon: day1Transport.mode === 'Flight' ? Plane : day1Transport.mode === 'Train' ? Train : Bus,
      color: 'text-stage1',
      expense: expenses.travel,
      transit: day1Transport,
      hotel: {
        name: `${selectedHotel}`,
        checkIn,
        checkOut,
        nights,
        roomType: selectedRoom
      },
      restaurants: ['Local Heritage Cafe', 'The Green Plate'],
      shopping: ['Main Market Square']
    },
    {
      day: 2,
      title: 'Heritage & High Views',
      activity: `Exploring the Soul of ${destName}`,
      details: `**Morning**: Visit the Historic Citadel and Museum. Professional guide tour through ancient architecture.
**Afternoon**: Traditional lunch at a heritage ${diet} kitchen. Post-lunch trek or cable car ride to the "Sky Observation Point".
**Evening**: Return to **${selectedHotel}**. Enjoy cultural folk performances arranged at the hotel courtyard.`,
      icon: MapPin,
      color: 'text-stage2',
      expense: expenses.food + (expenses.stay / 4),
      restaurants: ['Royal Dining Hall', 'Sunset Bistro'],
      shopping: ['Artisan Handicraft Emporium']
    },
    {
      day: 3,
      title: `Personalized ${style} Adventure`,
      activity: `Hidden Gems & Local Interaction`,
      details: `**Morning**: Deep dive into the "Artisan Village" – witness local crafts and interact with weavers.
**Afternoon**: Explore hidden waterfalls or local libraries based on your interest. Picnic lunch by the river.
**Evening**: Final souvenir shopping at the "Emporium Market". Traditional ${diet} dinner party with local families. Overnight at **${selectedHotel}**.`,
      icon: Navigation2,
      color: 'text-stage1',
      expense: expenses.food + (expenses.stay / 4),
      restaurants: ['Village Spice Kitchen', 'Riverside Grill'],
      shopping: ['Souvenir Alley', 'Local Spice Market']
    },
    {
      day: 4,
      title: `Farewell ${destName} → ${originHub}`,
      activity: `Safe Return Journey to ${originHub}`,
      details: `**Morning**: Last breakfast at **${selectedHotel}**. Early check-out and final photo-op at the "Panorama View Point".
**Afternoon**: Transfer to the hub for your return via ${day4Transport.type} (Expected departure: ${day4Transport.time.split(' → ')[0]}).
**Evening**: Arrival at your home hub in ${originHub} by ${day4Transport.time.split(' → ')[1] || 'Late Evening'}.`,
      icon: ArrowRightLeft,
      color: 'text-blue-500',
      expense: expenses.travel,
      transit: day4Transport
    }
  ];

  expenses.total = expenses.travel * 2 + (expenses.stay) + (expenses.food * 3);

  return { days, totalExpenses: expenses };
}
