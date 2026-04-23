export interface Town {
  name: string;
}

export interface District {
  name: string;
  towns: string[];
}

export interface State {
  name: string;
  districts: District[];
}

export const FETCH_HINT = "Loading more towns...";

export const indiaLocations: State[] = [
  {
    name: "Maharashtra",
    districts: [
      { name: "Mumbai City", towns: ["Colaba", "Dadar", "Worli", "Fort"] },
      { name: "Mumbai Suburban", towns: ["Andheri", "Bandra", "Borivali", "Kurla"] },
      { name: "Pune", towns: ["Pune City", "Pimpri-Chinchwad", "Lonavala", "Wai", "Mulshi"] },
      { name: "Satara", towns: ["Satara", "Mahabaleshwar", "Panchgani", "Karad", "Wai"] },
      { name: "Nashik", towns: ["Nashik", "Sinnar", "Trimbak", "Igatpuri"] },
      { name: "Nagpur", towns: ["Nagpur", "Kamptee", "Ramtek"] }
    ]
  },
  {
    name: "Karnataka",
    districts: [
      { name: "Bengaluru Urban", towns: ["Bengaluru", "Electronic City", "Whitefield"] },
      { name: "Mysuru", towns: ["Mysuru", "Hunsur", "Nanjangud"] },
      { name: "Dakshina Kannada", towns: ["Mangaluru", "Ullal", "Puttur", "Bantwal"] },
      { name: "Kodagu", towns: ["Madikeri", "Virajpet", "Somwarpet"] }
    ]
  },
  {
    name: "Tamil Nadu",
    districts: [
      { name: "Chennai", towns: ["Chennai City", "Adyar", "Mylapore", "Tambaram"] },
      { name: "Coimbatore", towns: ["Coimbatore", "Pollachi", "Mettupalayam"] },
      { name: "Madurai", towns: ["Madurai City", "Melur", "Thirumangalam"] },
      { name: "Nilgiris", towns: ["Ooty", "Coonoor", "Kotagiri"] }
    ]
  },
  {
    name: "Delhi",
    districts: [
      { name: "New Delhi", towns: ["Connaught Place", "Chanakyapuri", "Vasant Kunj"] },
      { name: "South Delhi", towns: ["Saket", "Hauz Khas", "Greater Kailash"] },
      { name: "North Delhi", towns: ["Rohini", "Model Town", "Civil Lines"] }
    ]
  },
  {
    name: "Kerala",
    districts: [
      { name: "Ernakulam", towns: ["Kochi", "Aluva", "Muvattupuzha"] },
      { name: "Thiruvananthapuram", towns: ["Trivandrum City", "Neyyattinkara", "Varkala"] },
      { name: "Idukki", towns: ["Munnar", "Thodupuzha", "Adimali"] }
    ]
  },
  {
    name: "Rajasthan",
    districts: [
      { name: "Jaipur", towns: ["Jaipur City", "Amer", "Sanganer"] },
      { name: "Udaipur", towns: ["Udaipur City", "Salumbar", "Vallabhnagar"] },
      { name: "Jodhpur", towns: ["Jodhpur City", "Luni", "Bilara"] }
    ]
  },
  {
    name: "Uttar Pradesh",
    districts: [
      { name: "Lucknow", towns: ["Lucknow City", "Malihabad", "Bakshi Ka Talab"] },
      { name: "Varanasi", towns: ["Varanasi City", "Sarnath", "Pindra"] },
      { name: "Agra", towns: ["Agra City", "Fatehabad", "Etmadpur"] }
    ]
  },
  {
    name: "West Bengal",
    districts: [
      { name: "Kolkata", towns: ["Kolkata City", "Alipore", "Ballygunge"] },
      { name: "Darjeeling", towns: ["Darjeeling", "Kurseong", "Mirik"] },
      { name: "North 24 Parganas", towns: ["Bidhannagar", "Rajarhat", "Barasat"] }
    ]
  },
  {
    name: "Himachal Pradesh",
    districts: [
      { name: "Shimla", towns: ["Shimla City", "Kufri", "Theog"] },
      { name: "Kullu", towns: ["Manali", "Kullu Town", "Bhuntar", "Kasol"] },
      { name: "Kangra", towns: ["Dharamshala", "McLeod Ganj", "Palampur"] }
    ]
  },
  {
    name: "Goa",
    districts: [
      { name: "North Goa", towns: ["Panaji", "Mapusa", "Calangute", "Ponda"] },
      { name: "South Goa", towns: ["Margao", "Vasco da Gama", "Canacona"] }
    ]
  }
];

// In a real app, I would fetch all 700+ districts from an API. 
// For this demo, I've included the most critical travel hubs across major states.
// I will add a 'Search' fallback for any town not listed.
