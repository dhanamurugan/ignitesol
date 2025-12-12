import React from "react";
import { useNavigate } from "react-router-dom";

import FictionIcon from "../assets/Fiction.svg";
import DramaIcon from "../assets/Drama.svg";
import HumorIcon from "../assets/Humour.svg";
import PoliticsIcon from "../assets/Politics.svg";
import PhilosophyIcon from "../assets/Philosophy.svg";
import HistoryIcon from "../assets/History.svg";
import AdventureIcon from "../assets/Adventure.svg";
import NextIcon from "../assets/Next.svg";

const iconMap = {
  Fiction: FictionIcon,
  Drama: DramaIcon,
  Humor: HumorIcon,
  Politics: PoliticsIcon,
  Philosophy: PhilosophyIcon,
  History: HistoryIcon,
  Adventures: AdventureIcon,
};

export default function CategoryButton({ name }) {
  const navigate = useNavigate();
  return (
    <button
      className="category-btn"
      onClick={() => navigate(`/category/${name}`)}
    >
      <img src={iconMap[name]} className="icon" alt="" />
      <span className="label">{name.toUpperCase()}</span>
      <img src={NextIcon} className="arrow" alt="next" />
    </button>
  );
}
