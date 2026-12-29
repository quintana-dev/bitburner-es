import { CorpUnlockName } from "@enums";

export interface CorpUnlock {
  name: CorpUnlockName;
  price: number;
  desc: string;
}

// Corporation Unlock Upgrades
// Upgrades for entire corporation, unlocks features, either you have it or you don't.
export const CorpUnlocks: Record<CorpUnlockName, CorpUnlock> = {
  //Lets you export goods
  [CorpUnlockName.Export]: {
    name: CorpUnlockName.Export,
    price: 20e9,
    desc:
      "Desarrolla infraestructura para exportar tus materiales a tus otras instalaciones. " +
      "Esto te permite mover materiales entre diferentes divisiones y ciudades.",
  },

  //Lets you buy exactly however many required materials you need for production
  [CorpUnlockName.SmartSupply]: {
    name: CorpUnlockName.SmartSupply,
    price: 25e9,
    desc:
      "Usa IA avanzada para anticipar tus necesidades de suministro. " +
      "Esto te permite comprar exactamente la cantidad de materiales que necesitas para la producción.",
  },

  //Displays each material/product's demand
  [CorpUnlockName.MarketResearchDemand]: {
    name: CorpUnlockName.MarketResearchDemand,
    price: 5e9,
    desc:
      "Extrae y analiza datos de mercado para determinar la demanda de todos los recursos. " +
      "El atributo de demanda, que afecta a las ventas, se mostrará para cada material y producto.",
  },

  //Display's each material/product's competition
  [CorpUnlockName.MarketDataCompetition]: {
    name: CorpUnlockName.MarketDataCompetition,
    price: 5e9,
    desc:
      "Extrae y analiza datos de mercado para determinar cuánta competencia existe en el mercado " +
      "para todos los recursos. El atributo de competencia, que afecta a las ventas, se mostrará para " +
      "cada material y producto.",
  },

  [CorpUnlockName.ShadyAccounting]: {
    name: CorpUnlockName.ShadyAccounting,
    price: 500e12,
    desc:
      "Utiliza prácticas contables poco escrupulosas y soborna a funcionarios del gobierno para ahorrar dinero " +
      "en tributos. Esto reduce el modificador de tributos en 0.05.",
  },

  [CorpUnlockName.GovernmentPartnership]: {
    name: CorpUnlockName.GovernmentPartnership,
    price: 2e15,
    desc:
      "Ayuda a los gobiernos nacionales a promover sus agendas a cambio de tributos reducidos. " +
      "Esto reduce el modificador de tributos en 0.1",
  },

  [CorpUnlockName.WarehouseAPI]: {
    name: CorpUnlockName.WarehouseAPI,
    price: 50e9,
    desc: "Habilita la API del almacén.",
  },

  [CorpUnlockName.OfficeAPI]: {
    name: CorpUnlockName.OfficeAPI,
    price: 50e9,
    desc: "Habilita la API de la oficina.",
  },
};
