import React from "react";

import Typography from "@mui/material/Typography";

import { MoneyCost } from "./MoneyCost";
import { Corporation } from "../Corporation";
import { IndustryType } from "@enums";
import { IndustriesData } from "../data/IndustryData";

interface IProps {
  industry: IndustryType;
  corp: Corporation;
}

export const IndustryDescription = ({ industry, corp }: IProps) => {
  const data = IndustriesData[industry];
  return (
    <Typography>
      {data.description}
      <br />
      <br />
      Materiales requeridos: {Object.keys(data.requiredMaterials).toString().replace(/,/gi, ", ")}
      <br />
      Materiales producidos: {data.producedMaterials ? data.producedMaterials.toString().replace(/,/gi, ", ") : "NINGUNO"}
      <br />
      Produce productos: {data.product ? "SÍ" : "NO"}
      <br />
      <br />
      Costo inicial: <MoneyCost money={data.startingCost} corp={corp} />
      <br />
      Industria inicial recomendada: {data.recommendStarting ? "SÍ" : "NO"}
    </Typography>
  );
};
