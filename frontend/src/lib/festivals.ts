export interface Festival {
  name: string;
  month: string;
  states: string[];
  significance: string;
}

export const indianFestivals: Festival[] = [
  {
    name: "Holi",
    month: "March",
    states: ["All India"],
    significance: "Festival of Colors, celebrating the arrival of Spring."
  },
  {
    name: "Diwali",
    month: "October",
    states: ["All India"],
    significance: "Festival of Lights, victory of light over darkness."
  },
  {
    name: "Pongal",
    month: "January",
    states: ["Tamil Nadu"],
    significance: "Harvest festival dedicated to the Sun God."
  },
  {
    name: "Onam",
    month: "August",
    states: ["Kerala"],
    significance: "Harvest festival and homecoming of King Mahabali."
  },
  {
    name: "Ganesh Chaturthi",
    month: "September",
    states: ["Maharashtra", "Karnataka", "Andhra Pradesh"],
    significance: "Celebrating the birth of Lord Ganesha."
  },
  {
    name: "Durga Puja",
    month: "October",
    states: ["West Bengal", "Odisha", "Assam"],
    significance: "Celebrating the victory of Goddess Durga over Mahishasura."
  },
  {
    name: "Pushkar Camel Fair",
    month: "November",
    states: ["Rajasthan"],
    significance: "World's largest cattle fair with cultural festivities."
  },
  {
    name: "Hornbill Festival",
    month: "December",
    states: ["Nagaland"],
    significance: "Festival of Festivals, showcasing Naga heritage."
  },
  {
    name: "Bihu",
    month: "April",
    states: ["Assam"],
    significance: "Assamese New Year and harvest festival."
  },
  {
    name: "Kumbh Mela",
    month: "January",
    states: ["Uttar Pradesh", "Uttarakhand"],
    significance: "World's largest religious gathering for holy dip."
  }
];

export const getFestivalsForMonthAndState = (month: string, state: string) => {
  return indianFestivals.filter(f => 
    f.month.toLowerCase() === month.toLowerCase() && 
    (f.states.includes("All India") || f.states.includes(state))
  );
};
