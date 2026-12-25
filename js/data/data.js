// All sample data. Edit this file to change site content.
const pack = (id, name, type, place, days, price, level, about, plan) =>
  ({ id, name, type, place, days, price, level, about, plan, image: `images/${id}.svg` });
const PACKAGES = [
  pack("abc","Annapurna Base Camp Trek","Trek","Annapurna",10,790,"Moderate","Walk through rhododendron forest into a ring of high peaks.",["Drive Pokhara to the trailhead","Climb through Gurung villages","Reach base camp for sunrise","Descend and return to Pokhara"]),
  pack("ebc","Everest Base Camp Trek","Trek","Solukhumbu",14,1450,"Hard","A classic high-altitude trek through Sherpa country.",["Fly to Lukla","Acclimatise in Namche Bazaar","Reach base camp and Kala Patthar","Trek back and fly to Kathmandu"]),
  pack("pokhara","Pokhara Lakeside Escape","Tour","Pokhara",3,220,"Easy","Lake boating and a Sarangkot sunrise.",["Arrive and boat on Phewa Lake","Sunrise at Sarangkot and city sights","Leisure morning and departure"]),
  pack("chitwan","Chitwan Jungle Safari","Tour","Chitwan",3,260,"Easy","Canoe rides and wildlife drives in the lowlands.",["Arrive and visit a Tharu village","Canoe ride and jeep safari","Bird walk and departure"]),
  pack("kathmandu","Kathmandu Heritage Tour","Tour","Kathmandu Valley",2,120,"Easy","Temples, stupas and old royal squares.",["Swayambhunath and Durbar Square","Boudhanath, Pashupatinath and Bhaktapur"]),
  pack("mustang","Upper Mustang Expedition","Expedition","Mustang",12,2100,"Moderate","High desert, cave dwellings and a walled town.",["Fly to Jomsom","Trek north through Kagbeni","Explore Lo Manthang","Return to Jomsom and fly out"]),
  pack("rafting","Trishuli River Rafting","Adventure","Trishuli",2,95,"Moderate","Splashy rapids and a night by the river.",["Safety briefing and first run","Morning run and drive back"]),
  pack("heli","Everest Heli Tour","Adventure","Solukhumbu",1,1100,"Easy","See Everest by helicopter in one morning.",["Fly from Kathmandu, view Everest and return"]),
  pack("yak","Annapurna Circuit Trek","Trek","Annapurna",15,1180,"Hard","Cross a high pass from green valleys to dry uplands.",["Drive to the trailhead","Follow the Marsyangdi valley","Acclimatise in Manang","Cross Thorong La","Finish in Jomsom"]),
  pack("porter","Ghorepani Poon Hill Trek","Trek","Annapurna",5,390,"Easy","A short trek with a famous sunrise viewpoint.",["Drive from Pokhara","Climb to Ghorepani","Sunrise at Poon Hill","Walk down through Ghandruk"]),
  pack("kagbeni","Muktinath and Kagbeni Tour","Tour","Mustang",4,340,"Easy","Old lanes, a pilgrimage temple and wide valley views.",["Travel to Jomsom","Visit Kagbeni and Muktinath","Return to Pokhara"]),
  pack("river","Marsyangdi Rafting Trip","Adventure","Lamjung",3,210,"Hard","Lively rapids for paddlers who want a challenge.",["Drive to the put-in","Full day on the river","Final run and drive back"])
];
const SERVICES = [
  ["Sunrise and sunset tours","Nagarkot, Sarangkot and Poon Hill viewpoints."],
  ["Sightseeing","Guided city and heritage visits."],
  ["Heli tours","Mountain flights and charter transfers."],
  ["Rafting","Day and multi-day river trips."],
  ["Canyoning","Waterfall descents with trained guides."],
  ["Bus and plane tickets","Domestic and international booking help."],
  ["Trekking and expeditions","Guides, porters and permits."],
  ["Jungle safari","Chitwan and Bardiya wildlife trips."],
  ["Paragliding and bungee","Adventure bookings near Pokhara."],
  ["Hotels and airport pickup","Rooms and transfers arranged for you."]
];
const REVIEWS = [
  ["Maya R.","Annapurna Base Camp","Our guide set a comfortable pace and explained every stop.",5],
  ["Daniel K.","Chitwan Safari","Smooth transfers and a lovely canoe morning.",4],
  ["Aiko T.","Heli Tour","Clear briefing and an unforgettable view.",5],
  ["Liam O.","Everest Base Camp","The extra rest day made a real difference.",5],
  ["Priya S.","Pokhara Escape","Easy to plan and relaxed for our parents.",5],
  ["Carlos M.","Trishuli Rafting","Great fun, though the drive back was long.",4],
  ["Hannah B.","Poon Hill Trek","A perfect first trek with a kind porter team.",5],
  ["Wei L.","Kathmandu Heritage","Our guide answered every question patiently.",5],
  ["Sofia G.","Upper Mustang","Permits were sorted before we arrived.",4],
  ["Noah P.","Annapurna Circuit","Hard days, well organised nights.",5],
  ["Fatima A.","Muktinath Tour","Friendly driver and sensible timings.",4],
  ["Ravi N.","Marsyangdi Rafting","Safety talk was thorough and the rapids were lively.",5]
];
const CONTACT = { phone:"+977-1-5550123", email:"info@example.com", address:"Lakeside, Pokhara, Nepal (sample)", hours:"Sunday to Friday, 9am to 6pm" };
// Trip facts: highest point, best season, start and end, highlights
const FACTS = {
  abc:["4,130 m","Mar to May, Sep to Nov","Pokhara",["Sunrise at base camp","Gurung villages","Rhododendron forest"]],
  ebc:["5,545 m","Mar to May, Sep to Nov","Kathmandu",["View from Kala Patthar","Namche Bazaar","Sherpa monasteries"]],
  pokhara:["1,600 m","All year","Pokhara",["Phewa Lake boating","Sarangkot sunrise"]],
  chitwan:["Lowland","Oct to Mar","Chitwan",["Jeep safari","Canoe ride","Tharu village"]],
  kathmandu:["1,400 m","All year","Kathmandu",["Boudhanath stupa","Old royal squares"]],
  mustang:["About 4,000 m","May to Oct","Pokhara",["Walled town of Lo Manthang","Kagbeni village"]],
  rafting:["River level","Oct to May","Kathmandu",["Guided rapids","Riverside camp"]],
  yak:["5,416 m","Mar to May, Oct to Nov","Kathmandu",["Thorong La pass","Manang village"]],
  porter:["3,210 m","Oct to May","Pokhara",["Poon Hill sunrise","Ghandruk village"]],
  kagbeni:["3,800 m","Mar to Nov","Pokhara",["Muktinath temple","Kagbeni lanes"]],
  river:["River level","Oct to Nov","Kathmandu",["Technical rapids","Valley scenery"]],
  heli:["Flight","Oct to May","Kathmandu",["Everest from the air","Back by midday"]]
};
const FAQS = [
  ["Do I need a permit?","Most treks need permits. We arrange them; bring your passport."],
  ["How fit should I be?","Easy trips suit most people. For hard treks, train for several weeks beforehand."],
  ["What about altitude?","Itineraries include time to adjust. Tell your guide about any symptoms at once and get travel insurance."],
  ["When should I visit?","Spring and autumn usually suit trekking best."],
  ["What should I pack?","Layers, broken-in boots, rain cover, sun protection and personal medicines."],
  ["Can the trip be private?","Yes. Ask for private dates in your enquiry."],
  ["How do I book?","Send an enquiry. We confirm dates and price before you pay anything."]
];
const DESTINATIONS = [["abc","Annapurna"],["ebc","Solukhumbu"],["mustang","Mustang"],["chitwan","Chitwan"]];
const DEPARTURES = ["13 March 2027","10 April 2027","9 October 2027"];
