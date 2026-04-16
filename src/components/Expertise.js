import React from "react";
import aboutData from "../data/about.json";
import TimeLine from "./TimeLine";

function Expertise() {
  return <TimeLine id="expertise" title="Expertise" data={aboutData.skills} />;
}

export default Expertise;
