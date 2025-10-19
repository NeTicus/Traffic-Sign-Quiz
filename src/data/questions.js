import sign1 from "../trafficsigns/40limit.png";
import sign2 from "../trafficsigns/bumpahead.png";
import sign3 from "../trafficsigns/leftandright.png";
import sign4 from "../trafficsigns/nouturn.png";
import sign5 from "../trafficsigns/noahead.png";
import sign6 from "../trafficsigns/noparking.png";
import sign7 from "../trafficsigns/roaddivide.png";
import sign8 from "../trafficsigns/roadnarrows.png";
import sign9 from "../trafficsigns/roundabout.png";
import sign10 from "../trafficsigns/stopsign.png";

const questions = [
  { id: 1, image: sign1, options: ["Speed Limit 40", "Speed Limit 80", "No Parking", "School Zone"], answer: "Speed Limit 40" },
  { id: 2, image: sign2, options: ["Bump Ahead", "Stop", "Slippery Road", "Railroad Crossing"], answer: "Bump Ahead" },
  { id: 3, image: sign3, options: ["Left and Right Turns", "No Entry", "Right Turn Only", "Pedestrian Crossing"], answer: "Left and Right Turns" },
  { id: 4, image: sign4, options: ["No U-Turn", "No Parking", "Stop", "Roundabout Ahead"], answer: "No U-Turn" },
  { id: 5, image: sign5, options: ["No Ahead", "No Entry", "Turn Left Only", "Give Way"], answer: "No Ahead" },
  { id: 6, image: sign6, options: ["No Parking", "Parking Zone", "Speed Limit 50", "One Way Only"], answer: "No Parking" },
  { id: 7, image: sign7, options: ["Road Divided", "Road Narrows", "Two Way Traffic", "Falling Rocks"], answer: "Road Divided" },
  { id: 8, image: sign8, options: ["Road Narrows", "Bump Ahead", "Slippery Road", "Men at Work"], answer: "Road Narrows" },
  { id: 9, image: sign9, options: ["Roundabout Ahead", "Stop", "No Entry", "Traffic Lights Ahead"], answer: "Roundabout Ahead" },
  { id: 10, image: sign10, options: ["Stop Sign", "Give Way", "No Entry", "Parking Zone"], answer: "Stop Sign" },
];

export default questions;