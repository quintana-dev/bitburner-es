import React from "react";
import { Player } from "@player";
import { AugmentationName, CityName, CompletedProgramName, FactionName } from "@enums";
import { BitNodeMultipliers, replaceCurrentNodeMults } from "./BitNodeMultipliers";

class BitNode {
  // A short description, or tagline, about the BitNode
  tagline: string;

  // Overview of the BitNode
  description: JSX.Element;

  // SF description
  sfDescription: JSX.Element;

  // Full detail of this BitNode. This property is a combination of description and sfDescription.
  info: JSX.Element;

  // Name of BitNode
  name: string;

  // BitNode number
  number: number;

  constructor(n: number, name: string, tagline = "", description: JSX.Element, sfDescription: JSX.Element) {
    this.number = n;
    this.name = name;
    this.tagline = tagline;
    this.description = description;
    this.sfDescription = sfDescription;
    this.info = (
      <>
        {this.description} {this.sfDescription}
      </>
    );
  }
}

export const BitNodes: Record<string, BitNode> = {};
export function initBitNodes() {
  BitNodes.BitNode1 = new BitNode(
    1,
    "Source Genesis",
    "El BitNode original",
    (
      <>
        Este es el primer BitNode creado por los Enders para encarcelar las mentes de los humanos. Se convirtió en el
        prototipo y campo de pruebas de todos los BitNodes que vinieron después.
        <br />
        <br />
        Este es el primer BitNode que juegas. No tiene modificaciones ni mecánicas especiales.
        <br />
        <br />
        Destruir este BitNode te dará el Source-File 1 o, si ya lo tienes, subirá su nivel hasta un máximo de 3.
      </>
    ),
    (
      <>
        Este Source-File permite que el jugador empiece con 32 GB de RAM en su computadora local al entrar en un nuevo
        BitNode y aumenta todos los multiplicadores del jugador en:
        <ul>
          <li>Nivel 1: 16 %</li>
          <li>Nivel 2: 24 %</li>
          <li>Nivel 3: 28 %</li>
        </ul>
      </>
    ),
  );
  BitNodes.BitNode2 = new BitNode(
    2,
    "Rise of the Underworld",
    "Desde las sombras, se alzaron",
    (
      <>
        Los grupos de crimen organizado llenaron rápidamente el vacío de poder que dejó el colapso del gobierno
        occidental en la década de 2050. A medida que la sociedad y la civilización se desmoronaban, la gente sucumbió
        pronto al impulso humano innato de maldad y salvajismo. Las facciones del crimen organizado ascendieron
        rápidamente a la cima del mundo moderno.
        <br />
        <br />
        Ciertas facciones ({FactionName.SlumSnakes}, {FactionName.Tetrads}, {FactionName.TheSyndicate},{" "}
        {FactionName.TheDarkArmy}, {FactionName.SpeakersForTheDead}, {FactionName.NiteSec} y{" "}
        {FactionName.TheBlackHand}) permiten al jugador formar y gestionar su propia pandilla, que puede reportarle
        dinero y reputación con la facción correspondiente. La facción de pandillas ofrece más aumentos que las demás
        y, en el BitNode 2, ofrece The Red Pill.
        <br />
        <br />
        Destruir este BitNode te dará el Source-File 2 o, si ya lo tienes, subirá su nivel hasta un máximo de 3.
      </>
    ),
    (
      <>
        Este Source-File te permite formar pandillas en otros BitNodes cuando tu karma descienda hasta cierto valor.
        También aumenta tu probabilidad de éxito en crímenes, el dinero obtenido en crímenes y los multiplicadores de
        carisma en:
        <ul>
          <li>Nivel 1: 24 %</li>
          <li>Nivel 2: 36 %</li>
          <li>Nivel 3: 42 %</li>
        </ul>
      </>
    ),
  );
  BitNodes.BitNode3 = new BitNode(
    3,
    "Corporatocracy",
    "El precio de la civilización",
    (
      <>
        Nuestra mayor ilusión es creer que una sociedad sana puede girar en torno a la búsqueda obstinada de riqueza.
        <br />
        <br />
        En algún momento de principios del siglo XXI, la globalización económica y política convirtió el mundo en una
        corporatocracia, y nunca miró atrás. Ahora, la élite privilegiada arruinará con gusto a sus propios
        compatriotas, diezmará su propia comunidad y desalojará a sus vecinos de sus casas en su desesperada carrera
        por aumentar su riqueza.
        <br />
        <br />
        En este BitNode puedes crear y gestionar tu propia corporación. Dirigir una corporación exitosa puede generar
        beneficios enormes.
        <br />
        <br />
        Destruir este BitNode te dará el Source-File 3 o, si ya lo tienes, subirá su nivel hasta un máximo de 3.
      </>
    ),
    (
      <>
        Este Source-File te permite crear corporaciones en otros BitNodes (aunque algunos BitNodes desactivan esta
        mecánica) y el nivel 3 desbloquea permanentemente la API completa. Este Source-File también aumenta tus
        multiplicadores de carisma y de salario en empresas en:
        <ul>
          <li>Nivel 1: 8 %</li>
          <li>Nivel 2: 12 %</li>
          <li>Nivel 3: 14 %</li>
        </ul>
      </>
    ),
  );
  BitNodes.BitNode4 = new BitNode(
    4,
    "The Singularity",
    "El hombre y la máquina",
    (
      <>
        La Singularidad ha llegado. La raza humana ha desaparecido, reemplazada por seres artificialmente
        superinteligentes que son más máquina que hombre.
        <br />
        <br />
        En este BitNode obtendrás acceso a un nuevo conjunto de funciones de Netscript conocidas como funciones de
        Singularity. Estas funciones te permiten controlar la mayoría de los aspectos del juego mediante scripts,
        incluido trabajar para facciones y empresas, comprar e instalar aumentos y crear programas.
        <br />
        <br />
        Destruir este BitNode te dará el Source-File 4 o, si ya lo tienes, subirá su nivel hasta un máximo de 3.
      </>
    ),
    (
      <>
        Este Source-File te permite acceder y usar las funciones de Singularity fuera de este BitNode. Cada nivel de
        este Source-File reduce el coste de RAM de las funciones de singularity en otros BitNodes:
        <ul>
          <li>Nivel 1: 16x</li>
          <li>Nivel 2: 4x</li>
          <li>Nivel 3: 1x</li>
        </ul>
      </>
    ),
  );
  BitNodes.BitNode5 = new BitNode(
    5,
    "Artificial Intelligence",
    "Posthumano",
    (
      <>
        Decían que no se podía hacer. Decían que el cerebro humano, junto con su conciencia e inteligencia, no podía
        replicarse. Decían que la complejidad del cerebro era el resultado de interacciones no lineales e impredecibles
        que no podían modelarse con unos y ceros. Se equivocaban.
        <br />
        <br />
        Destruir este BitNode te dará el Source-File 5 o, si ya lo tienes, subirá su nivel hasta un máximo de 3.
      </>
    ),
    (
      <>
        Este Source-File te otorga una nueva estadística llamada Inteligencia. La Inteligencia es única porque es
        permanente y persistente (nunca vuelve a 1). Sin embargo, ganar experiencia de Inteligencia es mucho más lento
        que en otras estadísticas. Los niveles más altos de Inteligencia potencian tu producción en muchas acciones del
        juego.
        <br />
        <br />
        Además, este Source-File desbloqueará:
        <ul>
          <li>
            la función de Netscript <code>getBitNodeMultipliers()</code>
          </li>
          <li>acceso permanente a {CompletedProgramName.formulas}</li>
          <li>
            la información de multiplicadores de BitNode en la página de <b>Estadísticas</b>
          </li>
        </ul>
        También aumentará todos tus multiplicadores relacionados con el hackeo en:
        <ul>
          <li>Nivel 1: 8 %</li>
          <li>Nivel 2: 12 %</li>
          <li>Nivel 3: 14 %</li>
        </ul>
      </>
    ),
  );
  BitNodes.BitNode6 = new BitNode(
    6,
    FactionName.Bladeburners,
    "Como lágrimas en la lluvia",
    (
      <>
        A mediados del siglo XXI, {FactionName.OmniTekIncorporated} comenzó a diseñar y fabricar androides sintéticos
        avanzados, o Synthoids para abreviar. Lograron un gran avance tecnológico en la sexta generación de su diseño
        Synthoid, llamada MK-VI, al desarrollar una IA hiperinteligente. Muchos sostienen que fue la primera IA
        consciente jamás creada. Esto dio lugar a modelos Synthoid más fuertes, rápidos e inteligentes que los humanos
        que los habían creado.
        <br />
        <br />
        En este BitNode podrás acceder a la división Bladeburner de la NSA, que proporciona una nueva mecánica de
        progresión.
        <br />
        <br />
        Destruir este BitNode te dará el Source-File 6 o, si ya lo tienes, subirá su nivel hasta un máximo de 3.
      </>
    ),
    (
      <>
        Este Source-File te permite acceder a la división Bladeburner de la NSA en otros BitNodes. Además, este
        Source-File aumentará tanto el nivel como la tasa de experiencia de todas tus estadísticas de combate en:
        <ul>
          <li>Nivel 1: 8 %</li>
          <li>Nivel 2: 12 %</li>
          <li>Nivel 3: 14 %</li>
        </ul>
      </>
    ),
  );
  BitNodes.BitNode7 = new BitNode(
    7,
    `${FactionName.Bladeburners} 2079`,
    "Más humanos que los humanos",
    (
      <>
        A mediados del siglo XXI trabajabas en la vanguardia de {FactionName.OmniTekIncorporated} como parte del
        equipo de diseño de IA para androides sintéticos avanzados, o Synthoids para abreviar. Ayudaste a lograr un
        gran avance tecnológico en la sexta generación del diseño Synthoid de la compañía, llamada MK-VI, al
        desarrollar una IA hiperinteligente. Muchos sostienen que fue la primera IA consciente jamás creada. Esto dio
        lugar a modelos Synthoid más fuertes, rápidos e inteligentes que los humanos que los habían creado.
        <br />
        <br />
        En este BitNode podrás acceder a la división Bladeburner de la NSA, que proporciona una nueva mecánica de
        progresión.
        <br />
        <br />
        Destruir este BitNode te dará el Source-File 7 o, si ya lo tienes, subirá su nivel hasta un máximo de 3.
      </>
    ),
    (
      <>
        Este Source-File te permite acceder a la división Bladeburner de la NSA en otros BitNodes. Además, este
        Source-File aumentará todos tus multiplicadores de Bladeburner en:
        <ul>
          <li>Nivel 1: 8 %</li>
          <li>Nivel 2: 12 %</li>
          <li>
            Nivel 3: 14 % y recibirás inmediatamente el aumento "{AugmentationName.BladesSimulacrum}" tras unirte a
            la división Bladeburner
          </li>
        </ul>
      </>
    ),
  );
  BitNodes.BitNode8 = new BitNode(
    8,
    "Ghost of Wall Street",
    "El dinero nunca duerme",
    (
      <>
        Estás intentando hacerte un nombre como joven promesa de la gestión de fondos de inversión en Wall Street.
        <br />
        <br />
        En este BitNode:
        <ul>
          <li>Tu dinero inicial es 250e6.</li>
          <li>Empiezas con una membresía de la WSE y acceso a la API TIX.</li>
          <li>Puedes vender acciones en corto y colocar distintos tipos de órdenes (límite/stop).</li>
        </ul>
        Destruir este BitNode te dará el Source-File 8 o, si ya lo tienes, subirá su nivel hasta un máximo de 3.
      </>
    ),
    (
      <>
        Este Source-File otorga los siguientes beneficios:
        <ul>
          <li>Nivel 1: acceso permanente a la WSE y a la API TIX</li>
          <li>Nivel 2: capacidad de vender acciones en corto en otros BitNodes</li>
          <li>Nivel 3: capacidad de usar órdenes límite/stop en otros BitNodes</li>
        </ul>
        Este Source-File también aumenta tus multiplicadores de crecimiento de hackeo en:
        <ul>
          <li>Nivel 1: 12 %</li>
          <li>Nivel 2: 18 %</li>
          <li>Nivel 3: 21 %</li>
        </ul>
      </>
    ),
  );
  BitNodes.BitNode9 = new BitNode(
    9,
    "Hacktocracy",
    "Hacknet desatado",
    (
      <>
        Cuando {FactionName.FulcrumSecretTechnologies} publicó su distribución Linux de código abierto Chapeau, se
        convirtió rápidamente en el sistema operativo preferido de la comunidad de hackers subterránea. Chapeau se
        hizo especialmente famosa por impulsar la Hacknet, una red global y descentralizada utilizada para fines
        ilícitos. {FactionName.FulcrumSecretTechnologies} abandonó pronto el proyecto y se desvinculó de él.
        <br />
        <br />
        Este BitNode desbloquea el Servidor de Hacknet, una versión mejorada del Nodo de Hacknet. Los Servidores de
        Hacknet generan hashes, que pueden gastarse en una variedad de mejoras diferentes.
        <br />
        <br />
        Destruir este BitNode te dará el Source-File 9 o, si ya lo tienes, subirá su nivel hasta un máximo de 3.
      </>
    ),
    (
      <>
        Este Source-File otorga los siguientes beneficios:
        <ul>
          <li>Nivel 1: desbloquea permanentemente el Servidor de Hacknet en otros BitNodes</li>
          <li>Nivel 2: empiezas con 128 GB de RAM en tu computadora local al entrar en un nuevo BitNode</li>
          <li>Nivel 3: otorga un Servidor de Hacknet muy mejorado al entrar en un nuevo BitNode</li>
        </ul>
        (Ten en cuenta que el efecto de nivel 3 de este Source-File solo se aplica al entrar en un nuevo BitNode, NO al
        instalar aumentos)
        <br />
        <br />
        Este Source-File también aumenta la producción de Hacknet y reduce sus costes en:
        <ul>
          <li>Nivel 1: 12 %</li>
          <li>Nivel 2: 18 %</li>
          <li>Nivel 3: 21 %</li>
        </ul>
      </>
    ),
  );
  BitNodes.BitNode10 = new BitNode(
    10,
    "Digital Carbon",
    "Tu cuerpo no es quien eres",
    (
      <>
        En 2084, VitaLife presentó al mundo el Persona Core, una tecnología que permitía a las personas digitalizar su
        conciencia. Después, esa conciencia podía transferirse a Synthoids u otros cuerpos transmitiendo los datos
        digitalizados. Los cuerpos humanos se convirtieron en simples "mangas" para la conciencia humana. La humanidad
        había alcanzado por fin la inmortalidad, al menos para quienes podían permitírsela.
        <br />
        <br />
        Este BitNode desbloquea la tecnología de Mangas e Injertos:
        <ul>
          <li>
            Manga: duplica tu conciencia en Synthoids, lo que te permite realizar distintas tareas de forma
            asincrónica. No puedes comprar ni mejorar Mangas fuera de este BitNode.
          </li>
          <li>
            Injertos: visita VitaLife en New Tokyo para acceder a esta tecnología. Permite injertar aumentos, una
            forma alternativa de instalarlos.
          </li>
        </ul>
        Destruir este BitNode te dará el Source-File 10 o, si ya lo tienes, subirá su nivel hasta un máximo de 3.
      </>
    ),
    (
      <>
        Este Source-File desbloquea la API de Mangas e Injertos en otros BitNodes. Cada nivel de este Source-File también
        te otorga una Manga.
      </>
    ),
  );
  BitNodes.BitNode11 = new BitNode(
    11,
    "The Big Crash",
    "Está bien. Véndelo todo.",
    (
      <>
        La década de 2050 estuvo marcada por la enorme cantidad de disturbios civiles violentos y rebeliones anárquicas
        que surgieron por todo el mundo. Fue este periodo de desorden el que finalmente condujo a la reforma
        gubernamental de muchas superpotencias mundiales, sobre todo Estados Unidos y China. Pero justo cuando el mundo
        comenzaba lentamente a recuperarse de aquellos tiempos oscuros, llegaron las catástrofes financieras.
        <br />
        <br />
        En muchos países, el alto coste de intentar hacer frente al desorden civil llevó a los gobiernos a la
        bancarrota. En medio de todo este caos y confusión, los hackers lograron robar miles de millones de dólares a
        los mayores bancos electrónicos del mundo, provocando una crisis bancaria internacional mientras los gobiernos
        eran incapaces de rescatar a los bancos insolventes. Ahora, el mundo se desmorona lentamente en medio de la
        mayor crisis económica de todos los tiempos.
        <br />
        <br />
        Destruir este BitNode te dará el Source-File 11 o, si ya lo tienes, subirá su nivel hasta un máximo de 3.
      </>
    ),
    (
      <>
        Este Source-File hace que el favor de una empresa aumente TANTO el salario del jugador como la tasa de ganancia
        de reputación en esa empresa en un 1 % por punto de favor (en lugar de solo la ganancia de reputación). Este
        Source-File también aumenta los multiplicadores de salario y de ganancia de reputación en empresas del jugador
        en:
        <ul>
          <li>Nivel 1: 32 %</li>
          <li>Nivel 2: 48 %</li>
          <li>Nivel 3: 56 %</li>
        </ul>
        También reduce el aumento de precio por cada aumento comprado en:
        <ul>
          <li>Nivel 1: 4 %</li>
          <li>Nivel 2: 6 %</li>
          <li>Nivel 3: 7 %</li>
        </ul>
      </>
    ),
  );
  BitNodes.BitNode12 = new BitNode(
    12,
    "The Recursion",
    "Repite.",
    (
      <>
        Iterar es humano; recurrir es divino.
        <br />
        <br />
        Cada vez que se destruye este BitNode, se vuelve un poco más difícil. Destruirlo te dará el Source-File 12 o,
        si ya lo tienes, subirá su nivel. No hay nivel máximo para el Source-File 12.
      </>
    ),
    <>Este Source-File te permite empezar cualquier BitNode con un Neuroflux Governor igual al nivel de este Source-File.</>,
  );
  BitNodes.BitNode13 = new BitNode(
    13,
    "They're lunatics",
    "Un paso atrás, dos adelante",
    (
      <>
        Con la invención de los aumentos en la década de 2040, un grupo religioso conocido como{" "}
        {FactionName.ChurchOfTheMachineGod} reunió mucho más apoyo del que nadie habría esperado.
        <br />
        <br />
        Se dice que su líder, Allison "Mother" Stanek, creó su propio aumento cuyo poder supera a cualquier otro.
        Encuéntrala en {CityName.Chongqing} y gánate su confianza.
        <br />
        <br />
        Destruir este BitNode te dará el Source-File 13 o, si ya lo tienes, subirá su nivel hasta un máximo de 3.
      </>
    ),
    (
      <>
        Este Source-File permite que {FactionName.ChurchOfTheMachineGod} aparezca en otros BitNodes.
        <br />
        <br />
        Cada nivel de este Source-File aumenta el tamaño del Regalo de Stanek.
        <br />
        <br />
        Debido al efecto del Source-File 7.3, si lo tienes, debes aceptar el Regalo de Stanek antes de unirte a la
        división Bladeburner.
      </>
    ),
  );
  BitNodes.BitNode14 = new BitNode(
    14,
    "IPvGO Subnet Takeover",
    "El territorio solo existe en la red",
    (
      <>
        A finales de 2070, la burbuja de .org estalló y la mayor parte de la recién implantada red IPvGO colapsó de la
        noche a la mañana. Desde entonces, varias facciones han luchado por pequeñas subredes para controlar su potencia
        computacional. Estas subredes son muy valiosas en las manos correctas, si consigues arrebatárselas a sus
        actuales dueños. Te enfrentarás a las demás facciones, pero puedes superarlas con decisiones cuidadosas.
        ¡Impide sus intentos de destruir tus redes controlando el espacio abierto en la red!
        <br />
        <br />
        Destruir este BitNode te dará el Source-File 14 o, si ya lo tienes, subirá su nivel hasta un máximo de 3.
      </>
    ),
    (
      <>
        Este Source-File otorga los siguientes beneficios:
        <ul>
          <li>Nivel 1: 100 % de multiplicadores de estadísticas adicionales por el Poder de los Nodos</li>
          <li>Nivel 2: desbloquea permanentemente la API go.cheat</li>
          <li>Nivel 3: 25 % adicional de tasa de éxito para la API go.cheat</li>
        </ul>
        Este Source-File también aumenta el favor máximo que puedes obtener por rachas de victorias para cada facción
        hasta:
        <ul>
          <li>Nivel 1: equivalente a 200k de reputación</li>
          <li>Nivel 2: equivalente a 300k de reputación</li>
          <li>Nivel 3: equivalente a 400k de reputación</li>
        </ul>
        y aumenta la reputación convertida en favor por ganar dos partidas seguidas hasta:
        <ul>
          <li>Nivel 1: 1000 de reputación a favor</li>
          <li>Nivel 2: 1500 de reputación a favor</li>
          <li>Nivel 3: 2000 de reputación a favor</li>
        </ul>
      </>
    ),
  );
  BitNodes.BitNode15 = new BitNode(
    15,
    "The Secrets of the Dark Net",
    "Las reglas han cambiado",
    (
      <>
        <br />
        Adentrarse en las zonas desconocidas y secretas de internet conlleva la promesa de libertad frente a la
        autoridad opresiva y la vigilancia. Dejar atrás la estabilidad y pasarse a la dark web conlleva riesgos... pero
        también recompensas.
        <br />
        <br />
        A diferencia de la red tradicional de servidores, la red "oscura" es un lugar en constante cambio, complejo e
        inestable, donde los servidores pueden moverse o desaparecer en cualquier momento. A menudo la comunicación a
        larga distancia es imposible, lo que obliga a los scripts a ser autosuficientes y duraderos, y a replicarse
        para mantenerse vivos. Si aprovechas las contraseñas débiles y los registros filtrados de los servidores de la
        darknet, podrás acceder a las partes más profundas de la red y a sus secretos.
        <br />
        <br />
        En este BitNode, la facción Daedalus aún no ha encontrado ni monopolizado el legendario aumento The Red Pill.
        Las leyendas dicen que puede encontrarse en algún lugar, ahí fuera, en la oscuridad...
        <br />
        <br />
        Destruir este BitNode te dará el Source-File 15 o, si ya lo tienes, subirá su nivel hasta un máximo de 3.
      </>
    ),
    (
      <>
        Este Source-File otorga los siguientes beneficios:
        <ul>
          <li>
            Nivel 1: empiezas permanentemente con el router TOR y {CompletedProgramName.darkscape}, y desbloqueas toda
            la dark web en todos los BitNodes.
          </li>
          <li>
            Nivel 2: tu nivel de carisma aumenta el salario y la ganancia de reputación de los empleos. También aumenta
            la velocidad de autenticación en un 20 %.
          </li>
          <li>
            Nivel 3: tu nivel de carisma aumenta la ganancia de reputación del trabajo de facción. También aumenta la
            experiencia y el dinero obtenidos de los archivos .cache en un 50 %.
          </li>
        </ul>
      </>
    ),
  );
}

export const defaultMultipliers = new BitNodeMultipliers();
Object.freeze(defaultMultipliers);

export function getBitNodeMultipliers(n: number, lvl: number): BitNodeMultipliers {
  switch (n) {
    case 1: {
      return new BitNodeMultipliers();
    }
    case 2: {
      return new BitNodeMultipliers({
        HackingLevelMultiplier: 0.8,

        ServerGrowthRate: 0.8,
        ServerMaxMoney: 0.08,
        ServerStartingMoney: 0.4,

        CloudServerSoftcap: 1.3,

        CrimeMoney: 3,

        FactionPassiveRepGain: 0,
        FactionWorkRepGain: 0.5,

        CorporationSoftcap: 0.9,
        CorporationDivisions: 0.9,

        InfiltrationMoney: 3,
        StaneksGiftPowerMultiplier: 2,
        StaneksGiftExtraSize: -6,
        WorldDaemonDifficulty: 5,
      });
    }
    case 3: {
      return new BitNodeMultipliers({
        HackingLevelMultiplier: 0.8,

        ServerGrowthRate: 0.2,
        ServerMaxMoney: 0.04,
        ServerStartingMoney: 0.2,

        HomeComputerRamCost: 1.5,

        CloudServerCost: 2,
        CloudServerSoftcap: 1.3,

        CompanyWorkMoney: 0.25,
        CrimeMoney: 0.25,
        HacknetNodeMoney: 0.25,
        ScriptHackMoney: 0.2,

        FavorToDonateToFaction: 0.5,

        AugmentationMoneyCost: 3,
        AugmentationRepCost: 3,

        GangSoftcap: 0.9,
        GangUniqueAugs: 0.5,

        StaneksGiftPowerMultiplier: 0.75,
        StaneksGiftExtraSize: -2,

        DarknetMoneyMultiplier: 0.4,

        WorldDaemonDifficulty: 2,
      });
    }
    case 4: {
      return new BitNodeMultipliers({
        ServerMaxMoney: 0.1125,
        ServerStartingMoney: 0.75,

        CloudServerSoftcap: 1.2,

        CompanyWorkMoney: 0.1,
        CrimeMoney: 0.2,
        HacknetNodeMoney: 0.05,
        ScriptHackMoney: 0.2,

        ClassGymExpGain: 0.5,
        CompanyWorkExpGain: 0.5,
        CrimeExpGain: 0.5,
        FactionWorkExpGain: 0.5,
        HackExpGain: 0.4,

        FactionWorkRepGain: 0.75,

        GangUniqueAugs: 0.5,

        StaneksGiftPowerMultiplier: 1.5,
        StaneksGiftExtraSize: 0,

        DarknetMoneyMultiplier: 0.4,

        WorldDaemonDifficulty: 3,
      });
    }
    case 5: {
      return new BitNodeMultipliers({
        ServerStartingSecurity: 2,
        ServerStartingMoney: 0.5,

        CloudServerSoftcap: 1.2,

        CrimeMoney: 0.5,
        HacknetNodeMoney: 0.2,
        ScriptHackMoney: 0.15,

        HackExpGain: 0.5,

        AugmentationMoneyCost: 2,

        InfiltrationMoney: 1.5,
        InfiltrationRep: 1.5,

        CorporationValuation: 0.75,
        CorporationDivisions: 0.75,

        GangUniqueAugs: 0.5,

        StaneksGiftPowerMultiplier: 1.3,
        StaneksGiftExtraSize: 0,

        DarknetMoneyMultiplier: 0.7,

        WorldDaemonDifficulty: 1.5,
      });
    }
    case 6: {
      return new BitNodeMultipliers({
        HackingLevelMultiplier: 0.35,

        ServerMaxMoney: 0.2,
        ServerStartingMoney: 0.5,
        ServerStartingSecurity: 1.5,

        CloudServerSoftcap: 2,

        CompanyWorkMoney: 0.5,
        CrimeMoney: 0.75,
        HacknetNodeMoney: 0.2,
        ScriptHackMoney: 0.75,

        HackExpGain: 0.25,

        InfiltrationMoney: 0.75,

        CorporationValuation: 0.2,
        CorporationSoftcap: 0.9,
        CorporationDivisions: 0.8,

        GangSoftcap: 0.7,
        GangUniqueAugs: 0.2,

        DaedalusAugsRequirement: 35,

        StaneksGiftPowerMultiplier: 0.5,
        StaneksGiftExtraSize: 2,

        WorldDaemonDifficulty: 2,
      });
    }
    case 7: {
      return new BitNodeMultipliers({
        HackingLevelMultiplier: 0.35,

        ServerMaxMoney: 0.2,
        ServerStartingMoney: 0.5,
        ServerStartingSecurity: 1.5,

        CloudServerSoftcap: 2,

        CompanyWorkMoney: 0.5,
        CrimeMoney: 0.75,
        HacknetNodeMoney: 0.2,
        ScriptHackMoney: 0.5,

        HackExpGain: 0.25,

        AugmentationMoneyCost: 3,

        InfiltrationMoney: 0.75,

        FourSigmaMarketDataCost: 2,
        FourSigmaMarketDataApiCost: 2,

        CorporationValuation: 0.2,
        CorporationSoftcap: 0.9,
        CorporationDivisions: 0.8,

        BladeburnerRank: 0.6,
        BladeburnerSkillCost: 2,

        GangSoftcap: 0.7,
        GangUniqueAugs: 0.2,

        DaedalusAugsRequirement: 35,

        StaneksGiftPowerMultiplier: 0.9,
        StaneksGiftExtraSize: -1,

        WorldDaemonDifficulty: 2,
      });
    }
    case 8: {
      return new BitNodeMultipliers({
        CloudServerSoftcap: 4,

        CompanyWorkMoney: 0,
        CrimeMoney: 0,
        HacknetNodeMoney: 0,
        ManualHackMoney: 0,
        ScriptHackMoney: 0.3,
        ScriptHackMoneyGain: 0,
        CodingContractMoney: 0,

        FavorToDonateToFaction: 0,

        InfiltrationMoney: 0,

        CorporationValuation: 0,
        CorporationSoftcap: 0,
        CorporationDivisions: 0,

        BladeburnerRank: 0,

        DarknetLabyrinthRewardsTheRedPill: 0,
        DarknetMoneyMultiplier: 0,

        GangSoftcap: 0,
        GangUniqueAugs: 0,

        StaneksGiftExtraSize: -99,
      });
    }
    case 9: {
      return new BitNodeMultipliers({
        HackingLevelMultiplier: 0.5,
        StrengthLevelMultiplier: 0.45,
        DefenseLevelMultiplier: 0.45,
        DexterityLevelMultiplier: 0.45,
        AgilityLevelMultiplier: 0.45,
        CharismaLevelMultiplier: 0.45,

        ServerMaxMoney: 0.01,
        ServerStartingMoney: 0.1,
        ServerStartingSecurity: 2.5,

        HomeComputerRamCost: 5,

        CloudServerLimit: 0,

        CrimeMoney: 0.5,
        ScriptHackMoney: 0.1,

        HackExpGain: 0.05,

        FourSigmaMarketDataCost: 5,
        FourSigmaMarketDataApiCost: 4,

        CorporationValuation: 0.5,
        CorporationSoftcap: 0.75,
        CorporationDivisions: 0.8,

        BladeburnerRank: 0.9,
        BladeburnerSkillCost: 1.2,

        GangSoftcap: 0.8,
        GangUniqueAugs: 0.25,

        StaneksGiftPowerMultiplier: 0.5,
        StaneksGiftExtraSize: 2,

        DarknetMoneyMultiplier: 0.05,

        WorldDaemonDifficulty: 2,
      });
    }
    case 10: {
      return new BitNodeMultipliers({
        HackingLevelMultiplier: 0.35,
        StrengthLevelMultiplier: 0.4,
        DefenseLevelMultiplier: 0.4,
        DexterityLevelMultiplier: 0.4,
        AgilityLevelMultiplier: 0.4,
        CharismaLevelMultiplier: 0.4,

        HomeComputerRamCost: 1.5,

        CloudServerCost: 5,
        CloudServerSoftcap: 1.1,
        CloudServerLimit: 0.6,
        CloudServerMaxRam: 0.5,

        CompanyWorkMoney: 0.5,
        CrimeMoney: 0.5,
        HacknetNodeMoney: 0.5,
        ManualHackMoney: 0.5,
        ScriptHackMoney: 0.5,
        CodingContractMoney: 0.5,

        AugmentationMoneyCost: 5,
        AugmentationRepCost: 2,

        InfiltrationMoney: 0.5,

        CorporationValuation: 0.5,
        CorporationSoftcap: 0.9,
        CorporationDivisions: 0.9,

        BladeburnerRank: 0.8,

        GangSoftcap: 0.9,
        GangUniqueAugs: 0.25,

        StaneksGiftPowerMultiplier: 0.75,
        StaneksGiftExtraSize: -3,

        DarknetMoneyMultiplier: 0.4,

        WorldDaemonDifficulty: 2,
      });
    }
    case 11: {
      return new BitNodeMultipliers({
        HackingLevelMultiplier: 0.6,

        ServerGrowthRate: 0.2,
        ServerMaxMoney: 0.01,
        ServerStartingMoney: 0.1,
        ServerWeakenRate: 2,

        CloudServerSoftcap: 2,

        CompanyWorkMoney: 0.5,
        CrimeMoney: 3,
        HacknetNodeMoney: 0.1,
        CodingContractMoney: 0.25,

        HackExpGain: 0.5,

        AugmentationMoneyCost: 2,

        InfiltrationMoney: 2.5,
        InfiltrationRep: 2.5,

        FourSigmaMarketDataCost: 4,
        FourSigmaMarketDataApiCost: 4,

        CorporationValuation: 0.1,
        CorporationSoftcap: 0.9,
        CorporationDivisions: 0.9,

        GangUniqueAugs: 0.75,

        WorldDaemonDifficulty: 1.5,
      });
    }
    case 12: {
      const inc = Math.pow(1.02, lvl);
      const dec = 1 / inc;

      return new BitNodeMultipliers({
        DaedalusAugsRequirement: Math.floor(Math.min(defaultMultipliers.DaedalusAugsRequirement + inc, 40)),

        HackingLevelMultiplier: dec,
        StrengthLevelMultiplier: dec,
        DefenseLevelMultiplier: dec,
        DexterityLevelMultiplier: dec,
        AgilityLevelMultiplier: dec,
        CharismaLevelMultiplier: dec,

        ServerGrowthRate: dec,
        ServerMaxMoney: dec * dec,
        ServerStartingMoney: dec,
        ServerWeakenRate: dec,

        //Does not scale, otherwise security might start at 300+
        ServerStartingSecurity: 1.5,

        HomeComputerRamCost: inc,

        CloudServerCost: inc,
        CloudServerSoftcap: inc,
        CloudServerLimit: dec,
        CloudServerMaxRam: dec,

        CompanyWorkMoney: dec,
        CrimeMoney: dec,
        HacknetNodeMoney: dec,
        ManualHackMoney: dec,
        ScriptHackMoney: dec,
        CodingContractMoney: dec,
        DarknetMoneyMultiplier: dec,

        ClassGymExpGain: dec,
        CompanyWorkExpGain: dec,
        CrimeExpGain: dec,
        FactionWorkExpGain: dec,
        HackExpGain: dec,

        FactionPassiveRepGain: dec,
        FactionWorkRepGain: dec,
        FavorToDonateToFaction: inc,

        AugmentationMoneyCost: inc,
        AugmentationRepCost: inc,

        InfiltrationMoney: dec,
        InfiltrationRep: dec,

        FourSigmaMarketDataCost: inc,
        FourSigmaMarketDataApiCost: inc,

        CorporationValuation: dec,
        CorporationSoftcap: 0.8,
        CorporationDivisions: 0.5,

        BladeburnerRank: dec,
        BladeburnerSkillCost: inc,

        GangSoftcap: 0.8,
        GangUniqueAugs: dec,

        StaneksGiftPowerMultiplier: inc,
        StaneksGiftExtraSize: inc,

        WorldDaemonDifficulty: inc,
      });
    }
    case 13: {
      return new BitNodeMultipliers({
        HackingLevelMultiplier: 0.25,
        StrengthLevelMultiplier: 0.7,
        DefenseLevelMultiplier: 0.7,
        DexterityLevelMultiplier: 0.7,
        AgilityLevelMultiplier: 0.7,

        CloudServerSoftcap: 1.6,

        ServerMaxMoney: 0.3375,
        ServerStartingMoney: 0.75,
        ServerStartingSecurity: 3,

        CompanyWorkMoney: 0.4,
        CrimeMoney: 0.4,
        HacknetNodeMoney: 0.4,
        ScriptHackMoney: 0.2,
        CodingContractMoney: 0.4,

        ClassGymExpGain: 0.5,
        CompanyWorkExpGain: 0.5,
        CrimeExpGain: 0.5,
        FactionWorkExpGain: 0.5,
        HackExpGain: 0.1,

        FactionWorkRepGain: 0.6,

        FourSigmaMarketDataCost: 10,
        FourSigmaMarketDataApiCost: 10,

        CorporationValuation: 0.001,
        CorporationSoftcap: 0.4,
        CorporationDivisions: 0.4,

        BladeburnerRank: 0.45,
        BladeburnerSkillCost: 2,

        GangSoftcap: 0.3,
        GangUniqueAugs: 0.1,

        StaneksGiftPowerMultiplier: 2,
        StaneksGiftExtraSize: 1,
        DarknetMoneyMultiplier: 0.1,

        WorldDaemonDifficulty: 3,
      });
    }
    case 14: {
      return new BitNodeMultipliers({
        GoPower: 4,

        HackingLevelMultiplier: 0.4,
        HackingSpeedMultiplier: 0.3,

        ServerMaxMoney: 0.7,
        ServerStartingMoney: 0.5,
        ServerStartingSecurity: 1.5,

        CrimeMoney: 0.75,
        CrimeSuccessRate: 0.4,
        HacknetNodeMoney: 0.25,
        ScriptHackMoney: 0.3,

        StrengthLevelMultiplier: 0.5,
        DexterityLevelMultiplier: 0.5,
        AgilityLevelMultiplier: 0.5,
        DefenseLevelMultiplier: 0.5,

        AugmentationMoneyCost: 1.5,

        InfiltrationMoney: 0.75,

        FactionWorkRepGain: 0.2,
        CompanyWorkRepGain: 0.2,

        CorporationValuation: 0.4,
        CorporationSoftcap: 0.9,
        CorporationDivisions: 0.8,

        BladeburnerRank: 0.6,
        BladeburnerSkillCost: 2,

        GangSoftcap: 0.7,
        GangUniqueAugs: 0.4,

        StaneksGiftPowerMultiplier: 0.5,
        StaneksGiftExtraSize: -1,

        WorldDaemonDifficulty: 5,
      });
    }

    case 15: {
      return new BitNodeMultipliers({
        HackingLevelMultiplier: 0.6,
        HackingSpeedMultiplier: 0.6,

        StrengthLevelMultiplier: 0.7,
        DefenseLevelMultiplier: 0.7,
        DexterityLevelMultiplier: 0.7,
        AgilityLevelMultiplier: 0.7,
        CharismaLevelMultiplier: 1.1,

        ServerMaxMoney: 0.8,
        ServerStartingMoney: 0.5,
        ServerStartingSecurity: 1.5,

        AugmentationMoneyCost: 3,

        CorporationValuation: 0.2,
        CorporationSoftcap: 0.4,
        CorporationDivisions: 0.4,

        DaedalusAugsRequirement: 20,

        BladeburnerRank: 0.2,
        BladeburnerSkillCost: 3,

        GangUniqueAugs: 0.3,

        StaneksGiftPowerMultiplier: 0.7,
        StaneksGiftExtraSize: -2,

        WorldDaemonDifficulty: 2,
      });
    }
    default: {
      throw new Error("Invalid BitNodeN");
    }
  }
}

export function initBitNodeMultipliers(): void {
  replaceCurrentNodeMults(getBitNodeMultipliers(Player.bitNodeN, Player.activeSourceFileLvl(Player.bitNodeN) + 1));
}
