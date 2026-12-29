import { CorpUpgradeName } from "@enums";

export interface CorpUpgrade {
  name: CorpUpgradeName;
  basePrice: number;
  priceMult: number;
  benefit: number;
  desc: string;
}

/** Levelable upgrades that affect the entire corporation */
export const CorpUpgrades: Record<CorpUpgradeName, CorpUpgrade> = {
  //Smart factories, increases production
  [CorpUpgradeName.SmartFactories]: {
    name: CorpUpgradeName.SmartFactories,
    basePrice: 2e9,
    priceMult: 1.06,
    benefit: 0.03,
    desc:
      "La IA avanzada optimiza automáticamente el funcionamiento y la productividad " +
      "de las fábricas. Cada nivel de esta mejora aumenta tu producción global en un 3% (acumulativo).",
  },

  //Smart warehouses, increases storage size
  [CorpUpgradeName.SmartStorage]: {
    name: CorpUpgradeName.SmartStorage,
    basePrice: 2e9,
    priceMult: 1.06,
    benefit: 0.1,
    desc:
      "La IA avanzada optimiza automáticamente los métodos de almacenamiento de tu almacén. " +
      "Cada nivel de esta mejora aumenta el tamaño de almacenamiento global de tu almacén en un 10% (acumulativo).",
  },

  //Makes advertising more effective
  [CorpUpgradeName.WilsonAnalytics]: {
    name: CorpUpgradeName.WilsonAnalytics,
    basePrice: 4e9,
    priceMult: 2,
    benefit: 0.005,
    desc:
      "Compra datos y análisis a Wilson, una empresa de investigación de marketing. " +
      "Cada nivel de esta mejora aumenta la eficacia de tu " +
      "publicidad en un 0.5% (acumulativo).",
  },

  //Augmentation for employees, increases cre
  [CorpUpgradeName.NuoptimalNootropicInjectorImplants]: {
    name: CorpUpgradeName.NuoptimalNootropicInjectorImplants,
    basePrice: 1e9,
    priceMult: 1.06,
    benefit: 0.1,
    desc:
      "Compra el aumento Nuoptimal Nootropic " +
      "Injector para tus empleados. Cada nivel de esta mejora " +
      "aumenta globalmente la creatividad de tus empleados en un 10% (acumulativo).",
  },

  //Augmentation for employees, increases cha
  [CorpUpgradeName.SpeechProcessorImplants]: {
    name: CorpUpgradeName.SpeechProcessorImplants,
    basePrice: 1e9,
    priceMult: 1.06,
    benefit: 0.1,
    desc:
      "Compra el aumento Speech Processor para tus empleados. " +
      "Cada nivel de esta mejora aumenta globalmente el carisma de tus empleados en un 10% (acumulativo).",
  },

  //Augmentation for employees, increases int
  [CorpUpgradeName.NeuralAccelerators]: {
    name: CorpUpgradeName.NeuralAccelerators,
    basePrice: 1e9,
    priceMult: 1.06,
    benefit: 0.1,
    desc:
      "Compra el aumento Neural Accelerator para tus empleados. " +
      "Cada nivel de esta mejora aumenta globalmente la inteligencia de tus empleados " +
      "en un 10% (acumulativo).",
  },

  //Augmentation for employees, increases eff
  [CorpUpgradeName.FocusWires]: {
    name: CorpUpgradeName.FocusWires,
    basePrice: 1e9,
    priceMult: 1.06,
    benefit: 0.1,
    desc:
      "Compra el aumento FocusWire para tus empleados. Cada nivel " +
      "de esta mejora aumenta globalmente la eficiencia de tus empleados en un 10% (acumulativo).",
  },

  //Improves sales of materials/products
  [CorpUpgradeName.ABCSalesBots]: {
    name: CorpUpgradeName.ABCSalesBots,
    basePrice: 1e9,
    priceMult: 1.07,
    benefit: 0.01,
    desc:
      "Always Be Closing. Compra estos vendedores robóticos para aumentar la cantidad de " +
      "materiales y productos que vendes. Cada nivel de esta mejora aumenta globalmente tus ventas " +
      "en un 1% (acumulativo).",
  },

  //Improves scientific research rate
  [CorpUpgradeName.ProjectInsight]: {
    name: CorpUpgradeName.ProjectInsight,
    basePrice: 5e9,
    priceMult: 1.07,
    benefit: 0.05,
    desc:
      "Compra 'Project Insight', un servicio de I+D proporcionado por la reservada " +
      "Fulcrum Technologies. Cada nivel de esta mejora aumenta globalmente la cantidad de " +
      "Investigación científica que produces en un 5% (acumulativo).",
  },
};
