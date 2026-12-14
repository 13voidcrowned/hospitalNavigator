import groundFloor from "./assets/roomsGroundFloor.json";

export const hospitals = [
  {
    id: "ssg",
    name: "Sir Sayajirao General Hospital",
    address: "SSG Hospital Road, Karelibaug",
    city: "Vadodara",
    state: "Gujarat",
    zipCode: "390022",
    phoneNumber: "+91-265-2784111",
    specialties: ["General Medicine", "Surgery", "Orthopedics", "Pediatrics"],
  },
  {
    id: "sunshine",
    name: "Sunshine Global Hospitals",
    address: "Plot No. 21, New Sama Road",
    city: "Vadodara",
    state: "Gujarat",
    zipCode: "390008",
    phoneNumber: "+91-265-2790000",
    specialties: ["Cardiology", "Neurology", "Oncology", "Emergency Medicine"],
  },
  {
    id: "baroda-heart",
    name: "Baroda Heart Institute and Research Center",
    address: "A-1/1, Gorwa Road",
    city: "Vadodara",
    state: "Gujarat",
    zipCode: "390016",
    phoneNumber: "+91-265-2285001",
    specialties: ["Cardiology", "Cardiac Surgery", "Interventional Cardiology"],
  },
  {
    id: "sterling",
    name: "Sterling Hospital",
    address: "Race Course Road, Near Sama Sports Complex",
    city: "Vadodara",
    state: "Gujarat",
    zipCode: "390007",
    phoneNumber: "+91-265-3050000",
    specialties: ["Orthopedics", "Gastroenterology", "Urology", "Nephrology"],
  },
  {
    id: "baps",
    name: "BAPS Hospital",
    address: "BAPS Pramukh Swami Hospital, Atladara",
    city: "Vadodara",
    state: "Gujarat",
    zipCode: "390012",
    phoneNumber: "+91-265-2350000",
    specialties: ["General Medicine", "Surgery", "Pediatrics", "Orthopedics", "Cardiology"],
  },
  {
    id: "vadodara-general-demo",
    name: "Vadodara General Hospital",
    address: "123 Health St",
    city: "Vadodara",
    state: "Gujarat",
    specialties: ["Cardiology", "Radiology", "Emergency"],
    coordinates: [22.3072, 73.1812],
    floorPlan: groundFloor,
  },
];

export function searchHospitals(query) {
  const term = query.trim().toLowerCase();
  return hospitals.filter(hospital =>
    [hospital.name, hospital.address, hospital.city, hospital.state, ...hospital.specialties]
      .some(value => value.toLowerCase().includes(term))
  );
}
