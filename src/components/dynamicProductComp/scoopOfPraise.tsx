import React from "react";
import { ScoopOfPraise } from "../HomePage/scoopOfPraise";
import { WaveComponent } from "../waveComponent";

export const ProductReviewSection = ({ color }: { color: string }) => {
  return (
    <div>
      <ScoopOfPraise color="#fff7d1" bgColor={color} />
      
    </div>
  );
};
