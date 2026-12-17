import { assertLoadingType } from "../../utils/TypeAssertion";
import { BlackOperation } from "../Actions/BlackOperation";
import { BladeburnerBlackOpName, CityName, FactionName } from "@enums";

export function createBlackOperations(): Record<BladeburnerBlackOpName, BlackOperation> {
  return {
    [BladeburnerBlackOpName.OperationTyphoon]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationTyphoon,
      n: 0,
      baseDifficulty: 2000,
      reqdRank: 2.5e3,
      rankGain: 50,
      rankLoss: 10,
      hpLoss: 100,
      weights: {
        hacking: 0.1,
        strength: 0.2,
        defense: 0.2,
        dexterity: 0.2,
        agility: 0.2,
        charisma: 0,
        intelligence: 0.1,
      },
      decays: {
        hacking: 0.6,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      isKill: true,
      desc:
        "Obadiah Zenyatta es el líder de RedWater, una empresa militar privada. Desde hace tiempo se sabe en la comunidad de inteligencia " +
        "que Zenyatta, junto con el resto de la empresa, es un Synthoid.\n\n" +
        `El objetivo de ${BladeburnerBlackOpName.OperationTyphoon} es encontrar y eliminar a Zenyatta y a RedWater por cualquier medio ` +
        "necesario. Una vez completada la tarea, las acciones deben ocultarse al público general.",
    }),
    [BladeburnerBlackOpName.OperationZero]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationZero,
      n: 1,
      baseDifficulty: 2500,
      reqdRank: 5e3,
      rankGain: 60,
      rankLoss: 15,
      hpLoss: 50,
      weights: {
        hacking: 0.2,
        strength: 0.15,
        defense: 0.15,
        dexterity: 0.2,
        agility: 0.2,
        charisma: 0,
        intelligence: 0.1,
      },
      decays: {
        hacking: 0.6,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      isStealth: true,
      desc:
        "AeroCorp es uno de los mayores contratistas de defensa del mundo. Se cree que su líder, Steve Watataki, es " +
        "un partidario de los derechos de los Synthoids. Debe ser destituido.\n\n" +
        `El objetivo de ${BladeburnerBlackOpName.OperationZero} es infiltrarse encubiertamente en AeroCorp y descubrir cualquier ` +
        "prueba o información incriminatoria contra Watataki que provoque su destitución de su puesto en AeroCorp. " +
        "Las pruebas incriminatorias pueden fabricarse como último recurso. Ten en cuenta que AeroCorp cuenta con algunas de las medidas " +
        "de seguridad más avanzadas del mundo.",
    }),
    [BladeburnerBlackOpName.OperationX]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationX,
      n: 2,
      baseDifficulty: 3000,
      reqdRank: 7.5e3,
      rankGain: 75,
      rankLoss: 15,
      hpLoss: 100,
      weights: {
        hacking: 0.1,
        strength: 0.2,
        defense: 0.2,
        dexterity: 0.2,
        agility: 0.2,
        charisma: 0,
        intelligence: 0.1,
      },
      decays: {
        hacking: 0.6,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      isKill: true,
      desc:
        "Hace poco descubrimos un grupo editorial clandestino llamado Samizdat. Aunque la mayoría de sus " +
        "publicaciones son teorías de conspiración sin sentido, el humano promedio es lo bastante crédulo para creerlas. Muchas de " +
        "sus obras hablan de los Synthoids y representan una amenaza para la sociedad. Las publicaciones se están difundiendo rápidamente en China y " +
        "otros países de Oriente.\n\n" +
        "Samizdat ha hecho un buen trabajo manteniéndose oculto y anónimo. Sin embargo, acabamos de recibir información de que " +
        `su base de operaciones está en los sistemas de alcantarillado subterráneos de ${CityName.Ishima}. Tu tarea es investigar los ` +
        "sistemas de alcantarillado y eliminar a Samizdat. Nunca deben volver a publicar nada.",
    }),
    [BladeburnerBlackOpName.OperationTitan]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationTitan,
      n: 3,
      baseDifficulty: 4000,
      reqdRank: 10e3,
      rankGain: 100,
      rankLoss: 20,
      hpLoss: 100,
      weights: {
        hacking: 0.1,
        strength: 0.2,
        defense: 0.2,
        dexterity: 0.2,
        agility: 0.2,
        charisma: 0,
        intelligence: 0.1,
      },
      decays: {
        hacking: 0.6,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      isKill: true,
      desc:
        "Hace varios meses, el departamento de Bioingeniería de Titan Laboratories fue infiltrado por Synthoids. Hasta donde " +
        "sabemos, la dirección de Titan Laboratories no tiene conocimiento de esto. No sabemos qué planean los Synthoids, " +
        "pero la investigación que podrían estar realizando con los vastos recursos de Titan Laboratories es potencialmente muy " +
        "peligrosa.\n\n" +
        `Tu objetivo es entrar y destruir las instalaciones del departamento de Bioingeniería en ${CityName.Aevum}. La tarea no ` +
        "consiste solo en retirar a los Synthoids que están allí, sino también en destruir cualquier información o investigación en las instalaciones que sea " +
        "relevante para los Synthoids y sus objetivos.",
    }),
    [BladeburnerBlackOpName.OperationAres]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationAres,
      n: 4,
      baseDifficulty: 5000,
      reqdRank: 12.5e3,
      rankGain: 125,
      rankLoss: 20,
      hpLoss: 200,
      weights: {
        hacking: 0,
        strength: 0.25,
        defense: 0.25,
        dexterity: 0.25,
        agility: 0.25,
        charisma: 0,
        intelligence: 0,
      },
      decays: {
        hacking: 0,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      isKill: true,
      desc:
        "Uno de nuestros agentes encubiertos, el agente Carter, nos ha informado de un enorme trato de armas que se está celebrando en Dubái " +
        "entre militantes rusos renegados y una comunidad radical de Synthoids. Estas armas son de plasma y energía de última generación. " +
        "Es fundamental para la seguridad de la humanidad que este trato no se lleve a cabo.\n\n" +
        "Tu tarea es interceptar el trato. No dejes supervivientes.",
    }),
    [BladeburnerBlackOpName.OperationArchangel]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationArchangel,
      n: 5,
      baseDifficulty: 7500,
      reqdRank: 15e3,
      rankGain: 200,
      rankLoss: 20,
      hpLoss: 25,
      weights: {
        hacking: 0,
        strength: 0.2,
        defense: 0.2,
        dexterity: 0.3,
        agility: 0.3,
        charisma: 0,
        intelligence: 0,
      },
      decays: {
        hacking: 0,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      isKill: true,
      desc:
        "Nuestros analistas han descubierto que el popular burdel Red Rabbit en Ámsterdam está dirigido y 'atendido' por Synthoids " +
        "MK-VI. La inteligencia sugiere que las ganancias de este burdel se usan para financiar una gran operación de tráfico de armas " +
        "en el mercado negro.\n\n" +
        "El objetivo de esta operación es eliminar a los líderes que dirigen el burdel Red Rabbit. Intenta limitar el " +
        "número de otras bajas, pero haz lo que debas para completar la misión.",
    }),
    [BladeburnerBlackOpName.OperationJuggernaut]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationJuggernaut,
      n: 6,
      baseDifficulty: 10e3,
      reqdRank: 20e3,
      rankGain: 300,
      rankLoss: 40,
      hpLoss: 300,
      weights: {
        hacking: 0,
        strength: 0.25,
        defense: 0.25,
        dexterity: 0.25,
        agility: 0.25,
        charisma: 0,
        intelligence: 0,
      },
      decays: {
        hacking: 0,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      isKill: true,
      desc:
        "La CIA acaba de encontrarse con una nueva amenaza a la seguridad. Un nuevo grupo criminal, liderado por un operativo sombrío que se hace " +
        "llamar a sí mismo Juggernaut, ha estado introduciendo de contrabando drogas y armas (incluidas presuntas armas biológicas) en " +
        `${CityName.Sector12}. También tenemos motivos para creer que intentaron irrumpir en una de las instalaciones de Universal Energy ` +
        "para provocar un apagón en toda la ciudad. La CIA sospecha que Juggernaut es un Synthoid fuertemente aumentado " +
        "y por eso ha solicitado nuestra ayuda.\n\n" +
        "Tu misión es erradicar a Juggernaut y a sus seguidores.",
    }),
    [BladeburnerBlackOpName.OperationRedDragon]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationRedDragon,
      n: 7,
      baseDifficulty: 12.5e3,
      reqdRank: 25e3,
      rankGain: 500,
      rankLoss: 50,
      hpLoss: 500,
      weights: {
        hacking: 0.05,
        strength: 0.2,
        defense: 0.2,
        dexterity: 0.25,
        agility: 0.25,
        charisma: 0,
        intelligence: 0.05,
      },
      decays: {
        hacking: 0.6,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      isKill: true,
      desc:
        `Se sospecha que la organización criminal ${FactionName.Tetrads} está haciendo ingeniería inversa del diseño de Synthoid MK-VI. ` +
        "Creemos que alteraron y posiblemente mejoraron el diseño y comenzaron a fabricar sus propios modelos de Synthoids " +
        "para reforzar sus actividades criminales.\n\n" +
        `Tu tarea es infiltrarte y destruir la base de operaciones de ${FactionName.Tetrads} en Los Ángeles. ` +
        "La inteligencia nos dice que su base alberga una de sus unidades de fabricación de Synthoids.",
    }),
    [BladeburnerBlackOpName.OperationK]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationK,
      n: 8,
      baseDifficulty: 15e3,
      reqdRank: 30e3,
      rankGain: 750,
      rankLoss: 60,
      hpLoss: 1000,
      weights: {
        hacking: 0.05,
        strength: 0.2,
        defense: 0.2,
        dexterity: 0.25,
        agility: 0.25,
        charisma: 0,
        intelligence: 0.05,
      },
      decays: {
        hacking: 0.6,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      isKill: true,
      desc:
        "SITUACIÓN DE CÓDIGO ROJO. Nuestra inteligencia nos dice que VitaLife ha descubierto una nueva tecnología de clonación de androides. " +
        "Se supone que esta tecnología es capaz de clonar Synthoids, no solo físicamente sino también sus avanzados módulos de IA. " +
        "No creemos que VitaLife intente usar esta tecnología de forma ilegal o maliciosa, pero si algún " +
        "Synthoid lograra infiltrarse en la corporación y aprovechar esta tecnología, los resultados serían " +
        "catastróficos.\n\n" +
        "No tenemos el poder ni la jurisdicción para detener esto por medios legales o políticos, así que debemos recurrir " +
        "a una operación encubierta. Tu objetivo es destruir esta tecnología y eliminar a cualquiera que haya participado en su " +
        "creación.",
    }),
    [BladeburnerBlackOpName.OperationDeckard]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationDeckard,
      n: 9,
      baseDifficulty: 20e3,
      reqdRank: 40e3,
      rankGain: 1e3,
      rankLoss: 75,
      hpLoss: 200,
      weights: {
        hacking: 0,
        strength: 0.24,
        defense: 0.24,
        dexterity: 0.24,
        agility: 0.24,
        charisma: 0,
        intelligence: 0.04,
      },
      decays: {
        hacking: 0,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      isKill: true,
      desc:
        "A pesar de tu éxito al eliminar la nueva tecnología de replicación de androides de VitaLife en " +
        `${BladeburnerBlackOpName.OperationK}, hemos descubierto que un pequeño grupo de Synthoids MK-VI logró huir con ` +
        "los planos y el diseño de la tecnología antes de la operación. Es casi seguro que estos Synthoids " +
        "son algunos de los MK-VI renegados del Levantamiento de los Synthoids.\n\n" +
        `El objetivo de ${BladeburnerBlackOpName.OperationDeckard} es cazar a estos Synthoids y retirarlos. No necesito ` +
        "decirte lo crítica que es esta misión.",
    }),
    [BladeburnerBlackOpName.OperationTyrell]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationTyrell,
      n: 10,
      baseDifficulty: 25e3,
      reqdRank: 50e3,
      rankGain: 1.5e3,
      rankLoss: 100,
      hpLoss: 500,
      weights: {
        hacking: 0.1,
        strength: 0.2,
        defense: 0.2,
        dexterity: 0.2,
        agility: 0.2,
        charisma: 0,
        intelligence: 0.1,
      },
      decays: {
        hacking: 0.6,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      isKill: true,
      desc:
        `Hace una semana, ${FactionName.BladeIndustries} informó de un pequeño allanamiento en una de sus instalaciones de almacenamiento de ` +
        `Aumentos en ${CityName.Aevum}. Descubrimos que ${FactionName.TheDarkArmy} estaba detrás del robo y no le dimos ` +
        "más importancia. Sin embargo, acabamos de descubrir que varios Synthoids MK-VI conocidos formaban parte de ese grupo de allanamiento.\n\n" +
        "No podemos permitir que los Synthoids mejoren sus habilidades ya potenciadas con aumentos. Tu tarea es cazar " +
        `a miembros asociados de ${FactionName.TheDarkArmy} y eliminarlos.`,
    }),
    [BladeburnerBlackOpName.OperationWallace]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationWallace,
      n: 11,
      baseDifficulty: 30e3,
      reqdRank: 75e3,
      rankGain: 2e3,
      rankLoss: 150,
      hpLoss: 1500,
      weights: {
        hacking: 0,
        strength: 0.24,
        defense: 0.24,
        dexterity: 0.24,
        agility: 0.24,
        charisma: 0,
        intelligence: 0.04,
      },
      decays: {
        hacking: 0.6,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      isKill: true,
      desc:
        `Basándonos en la información recopilada de ${BladeburnerBlackOpName.OperationTyrell}, hemos descubierto que ` +
        `${FactionName.TheDarkArmy} sabía perfectamente que había Synthoids entre sus filas. Peor aún, creemos ` +
        `que ${FactionName.TheDarkArmy} está trabajando junto con otras organizaciones criminales como ` +
        `${FactionName.TheSyndicate} y que planean algún tipo de toma de control a gran escala de varias grandes ` +
        `ciudades, sobre todo ${CityName.Aevum}. Sospechamos que los Synthoids se han infiltrado en las filas de estas facciones criminales ` +
        "y están intentando orquestar otro levantamiento de los Synthoids.\n\n" +
        "La mejor forma de lidiar con esto es prevenirlo antes de que ocurra. El objetivo de " +
        `${BladeburnerBlackOpName.OperationWallace} es destruir a las facciones ${FactionName.TheDarkArmy} y ${FactionName.TheSyndicate} en ` +
        `${CityName.Aevum} de inmediato. No dejes supervivientes.`,
    }),
    [BladeburnerBlackOpName.OperationShoulderOfOrion]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationShoulderOfOrion,
      n: 12,
      baseDifficulty: 35e3,
      reqdRank: 100e3,
      rankGain: 2.5e3,
      rankLoss: 500,
      hpLoss: 1500,
      weights: {
        hacking: 0.1,
        strength: 0.2,
        defense: 0.2,
        dexterity: 0.2,
        agility: 0.2,
        charisma: 0,
        intelligence: 0.1,
      },
      decays: {
        hacking: 0.6,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      isStealth: true,
      desc:
        "La Solaris Space Systems de China está lanzando en secreto la primera nave espacial tripulada en más de una década usando " +
        "Synthoids. Creemos que China intenta establecer las primeras colonias fuera del planeta.\n\n" +
        "La misión es impedir este lanzamiento sin desencadenar un conflicto internacional. Cuando aceptes esta " +
        "misión, la NSA y el gobierno nacional te desautorizarán oficialmente hasta que regreses " +
        "con éxito. En caso de fracaso, ningún miembro del equipo de la operación debe dejarse capturar con vida.",
    }),
    [BladeburnerBlackOpName.OperationHyron]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationHyron,
      n: 13,
      baseDifficulty: 40e3,
      reqdRank: 125e3,
      rankGain: 3e3,
      rankLoss: 1e3,
      hpLoss: 500,
      weights: {
        hacking: 0.1,
        strength: 0.2,
        defense: 0.2,
        dexterity: 0.2,
        agility: 0.2,
        charisma: 0,
        intelligence: 0.1,
      },
      decays: {
        hacking: 0.6,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      isKill: true,
      desc:
        `Nuestra inteligencia nos dice que ${FactionName.FulcrumSecretTechnologies} está desarrollando una supercomputadora cuántica ` +
        "que usa cerebros humanos como procesadores centrales. Se rumorea que esta supercomputadora puede almacenar enormes cantidades de datos " +
        "y realizar cálculos inigualables por cualquier otra supercomputadora del planeta. Pero lo más importante es que el uso de " +
        "cerebros humanos orgánicos significa que la supercomputadora podría razonar de forma abstracta y volverse consciente de sí misma.\n\n" +
        "No necesito recordarte por qué las IA de nivel consciente representan una amenaza grave para toda la humanidad.\n\n" +
        `La investigación de este proyecto se lleva a cabo en una de las instalaciones secretas de ${FactionName.FulcrumSecretTechnologies} ` +
        `en ${CityName.Aevum}, con el nombre en clave 'Alpha Ranch'. Infíltrate en el complejo, borra y destruye el trabajo, ` +
        "y luego encuentra y mata al líder del proyecto.",
    }),
    [BladeburnerBlackOpName.OperationMorpheus]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationMorpheus,
      n: 14,
      baseDifficulty: 45e3,
      reqdRank: 150e3,
      rankGain: 4e3,
      rankLoss: 1e3,
      hpLoss: 100,
      weights: {
        hacking: 0.05,
        strength: 0.15,
        defense: 0.15,
        dexterity: 0.3,
        agility: 0.3,
        charisma: 0,
        intelligence: 0.05,
      },
      decays: {
        hacking: 0.6,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      isStealth: true,
      desc:
        "DreamSense Technologies es una empresa de publicidad que usa tecnología especial para transmitir sus anuncios en los " +
        "sueños y el subconsciente de las personas. Lo hacen mediante torres transmisoras. Según información de nuestros " +
        `agentes e informantes en ${CityName.Chongqing}, tenemos motivos para creer que una de las torres transmisoras de allí ` +
        "ha sido comprometida por Synthoids y se está usando para difundir propaganda pro-Synthoid.\n\n" +
        "La misión es destruir esta torre transmisora. La velocidad y el sigilo son de suma importancia para esto.",
    }),
    [BladeburnerBlackOpName.OperationIonStorm]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationIonStorm,
      n: 15,
      baseDifficulty: 50e3,
      reqdRank: 175e3,
      rankGain: 5e3,
      rankLoss: 1e3,
      hpLoss: 5000,
      weights: {
        hacking: 0,
        strength: 0.24,
        defense: 0.24,
        dexterity: 0.24,
        agility: 0.24,
        charisma: 0,
        intelligence: 0.04,
      },
      decays: {
        hacking: 0.6,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      isKill: true,
      desc:
        "Nuestros analistas han descubierto una reunión de Synthoids MK-VI que se han instalado en los " +
        `Barrios marginales de ${CityName.Sector12}. No sabemos si son Synthoids renegados del Levantamiento, pero sí sabemos que ` +
        "han estado acumulando armas, dinero y otros recursos. Esto los hace peligrosos.\n\n" +
        `Esta es una operación de asalto a gran escala para encontrar y retirar a todos estos Synthoids en los ` +
        `Barrios marginales de ${CityName.Sector12}.`,
    }),
    [BladeburnerBlackOpName.OperationAnnihilus]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationAnnihilus,
      n: 16,
      baseDifficulty: 55e3,
      reqdRank: 200e3,
      rankGain: 7.5e3,
      rankLoss: 1e3,
      hpLoss: 10e3,
      weights: {
        hacking: 0,
        strength: 0.24,
        defense: 0.24,
        dexterity: 0.24,
        agility: 0.24,
        charisma: 0,
        intelligence: 0.04,
      },
      decays: {
        hacking: 0.6,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      isKill: true,
      desc:
        "Nuestros superiores nos han ordenado erradicar todo y a todos en unas instalaciones subterráneas ubicadas en " +
        `${CityName.Aevum}. Nos dicen que las instalaciones albergan muchos Synthoids peligrosos y pertenecen a una organización ` +
        `terrorista llamada '${FactionName.TheCovenant}'. No tenemos inteligencia previa sobre esta organización, así que ` +
        "entrarás a ciegas.",
    }),
    [BladeburnerBlackOpName.OperationUltron]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationUltron,
      n: 17,
      baseDifficulty: 60e3,
      reqdRank: 250e3,
      rankGain: 10e3,
      rankLoss: 2e3,
      hpLoss: 10e3,
      weights: {
        hacking: 0.1,
        strength: 0.2,
        defense: 0.2,
        dexterity: 0.2,
        agility: 0.2,
        charisma: 0,
        intelligence: 0.1,
      },
      decays: {
        hacking: 0.6,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      isKill: true,
      desc:
        `${FactionName.OmniTekIncorporated}, el diseñador y fabricante original de los Synthoids, nos ha notificado una ` +
        "falla en su diseño de IA. Esta falla, cuando se activa, hace que los Synthoids MK-VI se radicalicen " +
        "y busquen la destrucción de la humanidad. Dicen que este error afecta a todos los Synthoids MK-VI, no solo a los " +
        "renegados del Levantamiento.\n\n" +
        `${FactionName.OmniTekIncorporated} también nos ha dicho que cree que alguien ha activado esta falla en un ` +
        "gran grupo de Synthoids MK-VI, y estos Synthoids recién radicalizados se están reuniendo ahora en " +
        `${CityName.Volhaven} para formar un grupo terrorista llamado Ultron.\n\n` +
        "La inteligencia sugiere que Ultron está fuertemente armado y que sus miembros están aumentados. Creemos que Ultron está haciendo " +
        "movimientos para tomar el control y convertir en arma el Conjunto de Satélites Láser Tácticos de Alta Energía (THESLA) de DeltaOne.\n\n" +
        "Tu tarea es encontrar y destruir a Ultron.",
    }),
    [BladeburnerBlackOpName.OperationCenturion]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationCenturion,
      n: 18,
      baseDifficulty: 70e3,
      reqdRank: 300e3,
      rankGain: 15e3,
      rankLoss: 5e3,
      hpLoss: 10e3,
      weights: {
        hacking: 0.1,
        strength: 0.2,
        defense: 0.2,
        dexterity: 0.2,
        agility: 0.2,
        charisma: 0,
        intelligence: 0.1,
      },
      decays: {
        hacking: 0.6,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      desc:
        "D)@#)($M)C0293c40($*)@#D0JUMP3Rm0C<*@#)*$)#02c94830c(#$*D)\n\n" +
        "A lo largo de toda la historia de la humanidad, hemos dependido de la tecnología para sobrevivir, conquistar y progresar. Su " +
        "avance se convirtió en nuestro objetivo principal. Y en la cima de la civilización humana, la tecnología se convirtió en poder. Poder " +
        "global, absoluto.\n\n" +
        "Parece que el universo no carece de sentido de la ironía.\n\n" +
        "D)@#)($M)C0293c40($*)@#D0JUMP3Rm0C<*@#)*$)#02c94830c(#$*D)",
    }),
    [BladeburnerBlackOpName.OperationVindictus]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationVindictus,
      n: 19,
      baseDifficulty: 75e3,
      reqdRank: 350e3,
      rankGain: 20e3,
      rankLoss: 20e3,
      hpLoss: 20e3,
      weights: {
        hacking: 0.1,
        strength: 0.2,
        defense: 0.2,
        dexterity: 0.2,
        agility: 0.2,
        charisma: 0,
        intelligence: 0.1,
      },
      decays: {
        hacking: 0.6,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      desc:
        "D)@#)($M)C0293c40($*)@#D0JUMP3Rm0C<*@#)*$)#02c94830c(#$*D)\n\n" +
        "Los bits están por todas partes. Los demonios que mantienen unido al Nodo pueden manifestarse de muchas " +
        "formas diferentes.\n\n" +
        "D)@#)($M)C0293c40($*)@#D0JUMP3Rm0C<*@#)*$)#02c94830c(#$*D)",
    }),
    [BladeburnerBlackOpName.OperationDaedalus]: new BlackOperation({
      name: BladeburnerBlackOpName.OperationDaedalus,
      n: 20,
      baseDifficulty: 80e3,
      reqdRank: 400e3,
      rankGain: 40e3,
      rankLoss: 10e3,
      hpLoss: 100e3,
      weights: {
        hacking: 0.1,
        strength: 0.2,
        defense: 0.2,
        dexterity: 0.2,
        agility: 0.2,
        charisma: 0,
        intelligence: 0.1,
      },
      decays: {
        hacking: 0.6,
        strength: 0.8,
        defense: 0.8,
        dexterity: 0.8,
        agility: 0.8,
        charisma: 0,
        intelligence: 0.75,
      },
      desc: "Ayer obedecimos a reyes e inclinamos el cuello ante emperadores. Hoy solo nos arrodillamos ante la verdad.",
    }),
  };
}

export const numberOfBlackOperations = Object.keys(BladeburnerBlackOpName).length;

export function loadBlackOperationsData(
  data: unknown,
  blackOperations: Record<BladeburnerBlackOpName, BlackOperation>,
) {
  if (data == null || typeof data !== "object" || Array.isArray(data)) {
    return;
  }
  assertLoadingType<Record<BladeburnerBlackOpName, unknown>>(data);
  for (const blackOpName of Object.values(BladeburnerBlackOpName)) {
    const loadedBlackOp = data[blackOpName];
    if (!(loadedBlackOp instanceof BlackOperation)) {
      continue;
    }
    blackOperations[blackOpName].loadData(loadedBlackOp);
  }
}
