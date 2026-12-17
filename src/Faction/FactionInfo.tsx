import React from "react";
import { FactionName, CompanyName, CityName, LiteratureName, MessageFilename, LocationName } from "@enums";
import { currentNodeMults } from "../BitNode/BitNodeMultipliers";
import { Router } from "../ui/GameRoot";
import { Page } from "../ui/Router";
import { Option } from "./ui/Option";
import { Typography } from "@mui/material";
import {
  PlayerCondition,
  CompoundPlayerCondition,
  haveBackdooredServer,
  employedBy,
  haveCompanyRep,
  executiveEmployee,
  notEmployedBy,
  haveAugmentations,
  haveMoney,
  haveSkill,
  haveCombatSkills,
  haveKarma,
  haveKilledPeople,
  locatedInCity,
  locatedInSomeCity,
  totalHacknetRam,
  totalHacknetCores,
  totalHacknetLevels,
  haveBladeburnerRank,
  haveSourceFile,
  haveSomeSourceFile,
  haveFile,
  someCondition,
  everyCondition,
  delayedCondition,
  unsatisfiable,
  notCondition,
  inBitNode,
} from "./FactionJoinCondition";
import { SpecialServers } from "../Server/data/SpecialServers";
import { CONSTANTS } from "../Constants";
import { BladeburnerConstants } from "../Bladeburner/data/Constants";
import type { PlayerObject } from "../PersonObjects/Player/PlayerObject";
import { CovenantCampaign } from "./ui/CovenantCampaign";
import { GangCampaign } from "./ui/GangCampaign";
import { GangConstants } from "../Gang/data/Constants";

interface FactionInfoParams {
  infoText?: JSX.Element;
  rumorText?: JSX.Element;
  inviteReqs?: PlayerCondition[];
  rumorReqs?: PlayerCondition[];
  enemies?: FactionName[];
  offerHackingWork?: boolean;
  offerFieldWork?: boolean;
  offerSecurityWork?: boolean;
  special?: boolean;
  keepOnInstall?: boolean;
  campaign?: () => React.ReactElement;
}

/** Contains the "information" property for all the Factions, which is just a description of each faction */
export class FactionInfo {
  /** The names of all other factions considered to be enemies to this faction. */
  enemies: FactionName[];

  /** The descriptive text to show on the faction's page. */
  infoText: JSX.Element;

  /** The hint to show about how to get invited to this faction. */
  rumorText: JSX.Element;

  /** Conditions for being automatically invited to this faction. */
  inviteReqs: CompoundPlayerCondition;

  /** Conditions for automatically hearing a rumor about this faction. */
  rumorReqs: CompoundPlayerCondition;

  /** A flag indicating if the faction supports field work to earn reputation. */
  offerFieldWork: boolean;

  /** A flag indicating if the faction supports hacking work to earn reputation. */
  offerHackingWork: boolean;

  /** A flag indicating if the faction supports security work to earn reputation. */
  offerSecurityWork: boolean;

  /** Keep faction on install. */
  keep: boolean;

  /** Special faction */
  special: boolean;

  /** The data to display on the faction screen. */
  campaign?: () => React.ReactElement;

  constructor(params: FactionInfoParams) {
    this.infoText = params.infoText ?? <></>;
    this.rumorText = params.rumorText ?? <></>;
    this.inviteReqs = everyCondition(params.inviteReqs ?? [unsatisfiable]);
    this.rumorReqs = everyCondition(params.rumorReqs ?? [unsatisfiable]);
    this.enemies = params.enemies ?? [];
    this.offerHackingWork = params.offerHackingWork ?? false;
    this.offerFieldWork = params.offerFieldWork ?? false;
    this.offerSecurityWork = params.offerSecurityWork ?? false;

    this.keep = params.keepOnInstall ?? false;
    this.special = params.special ?? false;
    this.campaign = params.campaign;
  }

  offersWork(): boolean {
    return this.offerFieldWork || this.offerHackingWork || this.offerSecurityWork;
  }
}

/** A map of all factions and associated info to them. */
export const FactionInfos: Record<FactionName, FactionInfo> = {
  // Endgame
  [FactionName.Illuminati]: new FactionInfo({
    infoText: (
      <>
        La humanidad nunca cambia. Sin importar cuán civilizada se vuelva la sociedad, tarde o temprano volverá a caer
        en el caos. Y desde este caos, somos la mano invisible que los guía hacia el orden.{" "}
      </>
    ),
    rumorText: (
      <>
        “...la antigua sociedad secreta que controla el mundo entero desde las sombras con su mano invisible. Con su
        riqueza y habilidades personales se han infiltrado en cada gobierno, agencia financiera y corporación
        importantes...”
      </>
    ),
    inviteReqs: [haveAugmentations(30), haveMoney(150e9), haveSkill("hacking", 1500), haveCombatSkills(1200)],
    rumorReqs: [haveFile(LiteratureName.TheHiddenWorld)],
    offerHackingWork: true,
    offerFieldWork: true,
  }),

  [FactionName.Daedalus]: new FactionInfo({
    infoText: <>Ayer obedecimos a reyes e inclinamos el cuello ante emperadores. Hoy solo nos arrodillamos ante la verdad.</>,
    rumorText: <>Sigue el hilo. Toma fl1ght.</>,
    inviteReqs: [
      delayedCondition(() => haveAugmentations(currentNodeMults.DaedalusAugsRequirement)),
      haveMoney(100e9),
      someCondition([haveSkill("hacking", 2500), haveCombatSkills(1500)]),
    ],
    rumorReqs: [haveFile(MessageFilename.TruthGazer)],
    offerHackingWork: true,
    offerFieldWork: true,
  }),

  [FactionName.TheCovenant]: new FactionInfo({
    infoText: (
      <>
        Ríndete. Abandona tu individualidad vacía para convertirte en parte de algo grande, algo eterno.
        Conviértete en esclavo. Somete tu mente, tu cuerpo y tu alma. Solo entonces podrás liberarte.
        <br />
        <br />
        Solo entonces podrás descubrir la inmortalidad.
      </>
    ),
    rumorText: (
      <>
        {FactionName.TheCovenant} ofrece un servicio exclusivo a quienes han alcanzado los límites de la aptitud
        individual y desean ir más lejos.
      </>
    ),
    inviteReqs: [haveAugmentations(20), haveMoney(75e9), haveSkill("hacking", 850), haveCombatSkills(850)],
    rumorReqs: [
      someCondition([
        inBitNode(10),
        everyCondition([haveAugmentations(10), haveMoney(35e9), haveSkill("hacking", 425), haveCombatSkills(425)]),
      ]),
    ],
    offerHackingWork: true,
    offerFieldWork: true,
    campaign: () => {
      return <CovenantCampaign />;
    },
  }),

  // Megacorporations, each forms its own faction
  [FactionName.ECorp]: new FactionInfo({
    infoText: (
      <>
        La misión de {FactionName.ECorp} es simple: conectar el mundo de hoy con la tecnología del mañana. Con nuestra
        amplia gama de software relacionado con Internet y hardware comercial, {FactionName.ECorp} hace que la
        información del mundo sea universalmente accesible.
      </>
    ),
    rumorText: <>Los empleados de alto rango de {CompanyName.ECorp} pueden obtener acceso a aumentos de hackeo patentados.</>,
    inviteReqs: [employedBy(CompanyName.ECorp), haveCompanyRep(CompanyName.ECorp, CONSTANTS.CorpFactionRepRequirement)],
    rumorReqs: [employedBy(CompanyName.ECorp)],
    offerHackingWork: true,
    offerFieldWork: true,
    offerSecurityWork: true,
    keepOnInstall: true,
  }),

  [FactionName.MegaCorp]: new FactionInfo({
    infoText: (
      <>
        {FactionName.MegaCorp} hace lo que ninguna otra se atreve a hacer. Imaginamos. Creamos. Inventamos. Creamos lo
        que otros ni siquiera han soñado. Nuestro trabajo satisface las necesidades mundiales de alimentos, agua, energía
        y transporte a una escala sin precedentes, de formas que ninguna otra empresa puede.
        <br />
        <br />
        En nuestros laboratorios y fábricas y en el terreno con los clientes, {FactionName.MegaCorp} inaugura una nueva
        era para el mundo.
      </>
    ),
    rumorText: (
      <>Los empleados de alto rango de {CompanyName.MegaCorp} pueden obtener acceso a aumentos biotecnológicos patentados.</>
    ),
    inviteReqs: [
      employedBy(CompanyName.MegaCorp),
      haveCompanyRep(CompanyName.MegaCorp, CONSTANTS.CorpFactionRepRequirement),
    ],
    rumorReqs: [employedBy(CompanyName.MegaCorp)],
    offerHackingWork: true,
    offerFieldWork: true,
    offerSecurityWork: true,
    keepOnInstall: true,
  }),

  [FactionName.BachmanAndAssociates]: new FactionInfo({
    infoText: (
      <>
        Donde la ley y los negocios se encuentran: ahí estamos.
        <br />
        <br />
        Perspectiva legal - Instinto comercial - Experiencia innovadora.
      </>
    ),
    rumorText: (
      <>
        Los empleados de alto rango de {CompanyName.BachmanAndAssociates} pueden obtener acceso a aumentos de negociación
        patentados.
      </>
    ),
    inviteReqs: [
      employedBy(CompanyName.BachmanAndAssociates),
      haveCompanyRep(CompanyName.BachmanAndAssociates, CONSTANTS.CorpFactionRepRequirement),
    ],
    rumorReqs: [employedBy(CompanyName.BachmanAndAssociates)],
    offerHackingWork: true,
    offerFieldWork: true,
    offerSecurityWork: true,
    keepOnInstall: true,
  }),

  [FactionName.BladeIndustries]: new FactionInfo({
    infoText: <>El aumento es la salvación.</>,
    rumorText: (
      <>Los empleados de alto rango de {CompanyName.BladeIndustries} pueden obtener acceso a aumentos biónicos patentados.</>
    ),
    inviteReqs: [
      employedBy(CompanyName.BladeIndustries),
      haveCompanyRep(CompanyName.BladeIndustries, CONSTANTS.CorpFactionRepRequirement),
    ],
    rumorReqs: [employedBy(CompanyName.BladeIndustries)],
    offerHackingWork: true,
    offerFieldWork: true,
    offerSecurityWork: true,
    keepOnInstall: true,
  }),

  [FactionName.NWO]: new FactionInfo({
    infoText: (
      <>
        Los humanos no desean realmente la libertad. Quieren ser observados, comprendidos y juzgados. Quieren recibir
        un propósito y una dirección en la vida. Por eso crearon a Dios. Y por eso crearon la civilización: no por
        voluntad, sino por la necesidad de ser incorporados a órdenes superiores de estructura y significado.
      </>
    ),
    rumorText: <>Los empleados de alto rango de {CompanyName.NWO} pueden obtener acceso a aumentos nanotecnológicos patentados.</>,
    inviteReqs: [employedBy(CompanyName.NWO), haveCompanyRep(CompanyName.NWO, CONSTANTS.CorpFactionRepRequirement)],
    rumorReqs: [employedBy(CompanyName.NWO)],
    offerHackingWork: true,
    offerFieldWork: true,
    offerSecurityWork: true,
    keepOnInstall: true,
  }),

  [FactionName.ClarkeIncorporated]: new FactionInfo({
    infoText: <>El poder del genoma: desbloqueado.</>,
    rumorText: (
      <>
        Los empleados de alto rango de {CompanyName.ClarkeIncorporated} pueden obtener acceso a aumentos neurotecnológicos
        patentados.
      </>
    ),
    inviteReqs: [
      employedBy(CompanyName.ClarkeIncorporated),
      haveCompanyRep(CompanyName.ClarkeIncorporated, CONSTANTS.CorpFactionRepRequirement),
    ],
    rumorReqs: [employedBy(CompanyName.ClarkeIncorporated)],
    offerHackingWork: true,
    offerFieldWork: true,
    offerSecurityWork: true,
    keepOnInstall: true,
  }),

  [FactionName.OmniTekIncorporated]: new FactionInfo({
    infoText: <>En pocas palabras, nuestra misión es diseñar y construir robots que marquen la diferencia.</>,
    rumorText: (
      <>
        Los empleados de alto rango de {CompanyName.OmniTekIncorporated} pueden obtener acceso a aumentos patentados de
        procesamiento de datos.
      </>
    ),
    inviteReqs: [
      employedBy(CompanyName.OmniTekIncorporated),
      haveCompanyRep(CompanyName.OmniTekIncorporated, CONSTANTS.CorpFactionRepRequirement),
    ],
    rumorReqs: [employedBy(CompanyName.OmniTekIncorporated)],
    offerHackingWork: true,
    offerFieldWork: true,
    offerSecurityWork: true,
    keepOnInstall: true,
  }),

  [FactionName.FourSigma]: new FactionInfo({
    infoText: (
      <>
        El método científico es la mejor forma de abordar la inversión. Grandes estrategias respaldadas por grandes
        datos. Impulsadas por el aprendizaje profundo y las ideas innovadoras. Y mejoradas mediante la iteración. Eso es{" "}
        {FactionName.FourSigma}.
      </>
    ),
    rumorText: (
      <>Los empleados de alto rango de {CompanyName.FourSigma} pueden obtener acceso a una variedad de aumentos versátiles.</>
    ),
    inviteReqs: [
      employedBy(CompanyName.FourSigma),
      haveCompanyRep(CompanyName.FourSigma, CONSTANTS.CorpFactionRepRequirement),
    ],
    rumorReqs: [employedBy(CompanyName.FourSigma)],
    offerHackingWork: true,
    offerFieldWork: true,
    offerSecurityWork: true,
    keepOnInstall: true,
  }),

  [FactionName.KuaiGongInternational]: new FactionInfo({
    infoText: <>Sueña en grande. Trabaja duro. Haz historia.</>,
    rumorText: (
      <>
        Los empleados de alto rango de {CompanyName.KuaiGongInternational} pueden obtener acceso a aumentos
        dermatológicos patentados.
      </>
    ),
    inviteReqs: [
      employedBy(CompanyName.KuaiGongInternational),
      haveCompanyRep(CompanyName.KuaiGongInternational, CONSTANTS.CorpFactionRepRequirement),
    ],
    rumorReqs: [employedBy(CompanyName.KuaiGongInternational)],
    offerHackingWork: true,
    offerFieldWork: true,
    offerSecurityWork: true,
    keepOnInstall: true,
  }),

  // Other Corporations
  [FactionName.FulcrumSecretTechnologies]: new FactionInfo({
    infoText: (
      <>
        El organismo humano tiene un deseo innato de adorar. Por eso crearon a los dioses. Si no existieran los dioses,
        sería necesario crearlos. Y ahora podemos hacerlo.
      </>
    ),
    rumorText: (
      <>
        Los empleados de alto rango de {CompanyName.FulcrumTechnologies} pueden descubrir un sistema de la empresa con
        acceso a aumentos patentados de redes neuronales.
      </>
    ),
    inviteReqs: [
      employedBy(CompanyName.FulcrumTechnologies),
      haveCompanyRep(CompanyName.FulcrumTechnologies, CONSTANTS.CorpFactionRepRequirement),
      haveBackdooredServer(SpecialServers.FulcrumSecretTechnologies),
    ],
    rumorReqs: [employedBy(CompanyName.FulcrumTechnologies)],
    offerHackingWork: true,
    offerSecurityWork: true,
    keepOnInstall: true,
  }),

  // Hacker groups
  [FactionName.BitRunners]: new FactionInfo({
    infoText: (
      <>
        Toda nuestra vida está controlada por bits. Todas nuestras acciones, nuestros pensamientos, nuestra información
        personal. Todo se transforma en bits, se almacena en bits, se comunica mediante bits. Es imposible que cualquier
        persona se mueva, viva o funcione a cualquier nivel sin usar bits. Y cuando una persona se mueve, vive y
        funciona, deja atrás sus bits, meros rastros de fragmentos de información aparentemente sin sentido. Pero estos
        bits pueden reconstruirse. Transformarse. Usarse.
        <br />
        <br />
        Quienes manejan los bits, manejan el mundo.
      </>
    ),
    rumorText: <>Huye a las colinas.</>,
    inviteReqs: [haveBackdooredServer(SpecialServers.BitRunnersServer)],
    rumorReqs: [haveFile(MessageFilename.BitRunnersTest)],
    offerHackingWork: true,
  }),

  [FactionName.TheBlackHand]: new FactionInfo({
    infoText: (
      <>
        El mundo, que tanto temía a un gobierno fuerte, ahora no tiene gobierno. Solo poder: poder digital. Poder
        financiero. Poder tecnológico. Y quienes están arriba gobiernan con una mano invisible. Construyeron una
        sociedad donde los ricos se hacen más ricos y todos los demás sufren.
        <br />
        <br />
        Tanto dolor. Tantas vidas. Su oscuridad debe terminar.
      </>
    ),
    rumorText: <>I.I.I.I</>,
    inviteReqs: [haveBackdooredServer(SpecialServers.TheBlackHandServer)],
    rumorReqs: [haveFile(MessageFilename.Jumper3)],
    offerHackingWork: true,
    offerFieldWork: true,
  }),

  // prettier-ignore
  [FactionName.NiteSec]: new FactionInfo({
    infoText:(<>
    {"                  __..__               "}<br />
    {"                _.nITESECNIt.            "}<br />
    {"             .-'NITESECNITESEc.          "}<br />
    {"           .'    NITESECNITESECn         "}<br />
    {"          /       NITESECNITESEC;        "}<br />
    {"         :        :NITESECNITESEC;       "}<br />
    {"         ;       $ NITESECNITESECN       "}<br />
    {"        :    _,   ,N'ITESECNITESEC       "}<br />
    {"        : .+^^`,  :    `NITESECNIT       "}<br />
    {"         ) /),     `-,-=,NITESECNI       "}<br />
    {"        /  ^         ,-;|NITESECN;       "}<br />
    {"       /     _.'     '-';NITESECN        "}<br />
    {"      (  ,           ,-''`^NITE'         "}<br />
    {"       )`            :`.    .'           "}<br />
    {"       )--           ;  `- /             "}<br />
    {"       '        _.-'     :              "}<br />
    {"       (     _.-'   .                  "}<br />
    {"        ------.                       "}<br />
    {"                .                     "}<br />
    {"                         _.nIt          "}<br />
    {"                    _.nITESECNi         "}<br />
    {"                   nITESECNIT^'         "}<br />
    {"                   NITE^' ___           "}<br />
    {"                  /    .gP''''Tp.       "}<br />
    {"                 :    d'     .  `b      "}<br />
    {"                 ;   d'       o  `b ;    "}<br />
    {"                /   d;            `b|    "}<br />
    {"               /,   $;          @  `:    "}<br />
    {"              /'    $/               ;   "}<br />
    {"            .'      $/b          o   |   "}<br />
    {"          .'       d$/$;             :   "}<br />
    {"         /       .d/$/$;          ,   ;  "}<br />
    {"        d      .dNITESEC          $   |  "}<br />
    {"       :bp.__.gNITESEC/$         :$   ;  "}<br />
    {"       NITESECNITESECNIT         /$b :   "}<br /></>),
    rumorText: <>Un grupo de hackeo conocido como {FactionName.NiteSec} podría reclutarte si los impresionas con tus habilidades de hackeo.</>,
    inviteReqs: [
      haveBackdooredServer(SpecialServers.NiteSecServer)
    ],
    rumorReqs: [haveFile(MessageFilename.NiteSecTest)],
    offerHackingWork: true,
    offerFieldWork: false,
    offerSecurityWork: false,
    special: false,
    keepOnInstall: false,
  }),

  [FactionName.CyberSec]: new FactionInfo({
    infoText: (
      <>
        Internet es lo primero que se construyó que no comprendemos del todo, el mayor experimento de anarquía que hemos
        tenido. Y a medida que el mundo es cada vez más dominado por ella, la sociedad se acerca al borde del caos total.
        Solo servimos para proteger a la sociedad, para proteger a la humanidad, para proteger al mundo de un colapso
        inminente.
      </>
    ),
    rumorText: (
      <>
        Un grupo de hackeo conocido como {FactionName.CyberSec} te invitará a unirte si demuestras tus habilidades de
        hackeo en su servidor.
      </>
    ),
    inviteReqs: [haveBackdooredServer(SpecialServers.CyberSecServer)],
    rumorReqs: [haveFile(MessageFilename.CyberSecTest)],
    offerHackingWork: true,
  }),

  // City factions, essentially governments
  [FactionName.Aevum]: new FactionInfo({
    infoText: <>La Ciudad de Silicio.</>,
    rumorText: <>Los residentes adinerados de {CityName.Aevum} pueden ser invitados a trabajar para la Ciudad de Silicio.</>,
    enemies: [FactionName.Chongqing, FactionName.NewTokyo, FactionName.Ishima, FactionName.Volhaven],
    inviteReqs: [locatedInCity(CityName.Aevum), haveMoney(40e6)],
    rumorReqs: [locatedInCity(CityName.Aevum), haveMoney(20e6)],
    offerHackingWork: true,
    offerFieldWork: true,
    offerSecurityWork: true,
  }),
  [FactionName.Chongqing]: new FactionInfo({
    infoText: <>Sirve al Pueblo.</>,
    rumorText: <>Los residentes adinerados de {CityName.Chongqing} pueden ser invitados a servir al pueblo.</>,
    enemies: [FactionName.Sector12, FactionName.Aevum, FactionName.Volhaven],
    inviteReqs: [locatedInCity(CityName.Chongqing), haveMoney(20e6)],
    rumorReqs: [locatedInCity(CityName.Chongqing), haveMoney(10e6)],
    offerHackingWork: true,
    offerFieldWork: true,
    offerSecurityWork: true,
  }),
  [FactionName.Ishima]: new FactionInfo({
    infoText: <>El Orden de Asia Oriental del Futuro.</>,
    rumorText: (
      <>Los residentes adinerados de {CityName.Ishima} pueden ser invitados a trabajar para el Orden de Asia Oriental del Futuro.</>
    ),
    enemies: [FactionName.Sector12, FactionName.Aevum, FactionName.Volhaven],
    inviteReqs: [locatedInCity(CityName.Ishima), haveMoney(30e6)],
    rumorReqs: [locatedInCity(CityName.Ishima), haveMoney(15e6)],
    offerHackingWork: true,
    offerFieldWork: true,
    offerSecurityWork: true,
  }),
  [FactionName.NewTokyo]: new FactionInfo({
    infoText: <>La Ciudad Mundial de Asia.</>,
    rumorText: <>Los residentes adinerados de {CityName.NewTokyo} pueden ser invitados a trabajar para la Ciudad Mundial de Asia.</>,
    enemies: [FactionName.Sector12, FactionName.Aevum, FactionName.Volhaven],
    inviteReqs: [locatedInCity(CityName.NewTokyo), haveMoney(20e6)],
    rumorReqs: [locatedInCity(CityName.NewTokyo), haveMoney(10e6)],
    offerHackingWork: true,
    offerFieldWork: true,
    offerSecurityWork: true,
  }),
  [FactionName.Sector12]: new FactionInfo({
    infoText: <>La Ciudad del Futuro.</>,
    rumorText: <>Los residentes adinerados de {CityName.Sector12} pueden ser invitados a trabajar para la Ciudad del Futuro.</>,
    enemies: [FactionName.Chongqing, FactionName.NewTokyo, FactionName.Ishima, FactionName.Volhaven],
    inviteReqs: [locatedInCity(CityName.Sector12), haveMoney(15e6)],
    rumorReqs: [locatedInCity(CityName.Sector12), haveMoney(7.5e6)],
    offerHackingWork: true,
    offerFieldWork: true,
    offerSecurityWork: true,
  }),
  [FactionName.Volhaven]: new FactionInfo({
    infoText: <>Beneficio, Honor y Gloria.</>,
    rumorText: (
      <>Los residentes adinerados de {CityName.Volhaven} pueden ser invitados a trabajar para el Beneficio, Honor y Gloria de la ciudad.</>
    ),
    enemies: [FactionName.Chongqing, FactionName.Sector12, FactionName.NewTokyo, FactionName.Aevum, FactionName.Ishima],
    inviteReqs: [locatedInCity(CityName.Volhaven), haveMoney(50e6)],
    rumorReqs: [locatedInCity(CityName.Volhaven), haveMoney(25e6)],
    offerHackingWork: true,
    offerFieldWork: true,
    offerSecurityWork: true,
  }),

  // Criminal Organizations/Gangs
  [FactionName.SpeakersForTheDead]: new FactionInfo({
    infoText: <>Es mejor reinar en el Infierno que servir en el Cielo.</>,
    rumorText: <>“Lo sabemos.”</>,
    inviteReqs: [
      notEmployedBy(CompanyName.CIA),
      notEmployedBy(CompanyName.NSA),
      haveSkill("hacking", 100),
      haveCombatSkills(300),
      haveKilledPeople(30),
      haveKarma(-45),
    ],
    rumorReqs: [haveKarma(-45), haveSkill("hacking", 50), haveCombatSkills(150), haveKilledPeople(5)],
    offerHackingWork: true,
    offerFieldWork: true,
    offerSecurityWork: true,
  }),

  [FactionName.TheDarkArmy]: new FactionInfo({
    infoText: <>Al mundo no le importa el bien o el mal. Solo le importa el poder.</>,
    rumorText: <>Una organización criminal despiadada con base en {CityName.Chongqing}</>,
    inviteReqs: [
      locatedInCity(CityName.Chongqing),
      notEmployedBy(CompanyName.CIA),
      notEmployedBy(CompanyName.NSA),
      haveSkill("hacking", 300),
      haveCombatSkills(300),
      haveKilledPeople(5),
      haveKarma(-45),
    ],
    rumorReqs: [
      locatedInCity(CityName.Chongqing),
      haveSkill("hacking", 150),
      haveCombatSkills(150),
      haveKilledPeople(1),
      haveKarma(-45),
    ],
    offerHackingWork: true,
    offerFieldWork: true,
  }),

  [FactionName.TheSyndicate]: new FactionInfo({
    infoText: <>El honor te detiene.</>,
    rumorText: <>Una organización criminal de élite que opera en el hemisferio occidental</>,
    inviteReqs: [
      locatedInSomeCity(CityName.Aevum, CityName.Sector12),
      notEmployedBy(CompanyName.CIA),
      notEmployedBy(CompanyName.NSA),
      haveMoney(10e6),
      haveSkill("hacking", 200),
      haveCombatSkills(200),
      haveKarma(-90),
    ],
    rumorReqs: [
      locatedInSomeCity(CityName.Aevum, CityName.Sector12),
      haveCombatSkills(100),
      someCondition([haveKarma(-90), haveFile(LiteratureName.Sector12Crime)]),
    ],
    offerHackingWork: true,
    offerFieldWork: true,
    offerSecurityWork: true,
  }),

  [FactionName.Silhouette]: new FactionInfo({
    infoText: (
      <>
        Las corporaciones han llenado el vacío de poder dejado por el colapso del gobierno occidental. El problema es
        que se han vuelto tan grandes que no sabes para quién trabajan. Y si trabajas en una de estas corporaciones, ni
        siquiera sabes para quién trabajas.
        <br />
        <br />
        Eso es terror. Terror, miedo y corrupción. Todo nacido en el sistema, todo propagado por el sistema.
      </>
    ),
    rumorText: (
      <>
        Los ejecutivos corporativos con la flexibilidad moral adecuada pueden ser invitados a descubrir para quién
        trabajan realmente.
      </>
    ),
    inviteReqs: [executiveEmployee(), haveMoney(15e6), haveKarma(-22)],
    rumorReqs: [executiveEmployee()],
    offerHackingWork: true,
    offerFieldWork: true,
  }),

  [FactionName.Tetrads]: new FactionInfo({
    infoText: <>Seguir el mandato del Cielo y llevar a cabo el camino.</>,
    rumorText: <>Una organización criminal de Asia Oriental de mala reputación</>,
    inviteReqs: [
      locatedInSomeCity(CityName.Chongqing, CityName.NewTokyo, CityName.Ishima),
      haveCombatSkills(75),
      haveKarma(-18),
    ],
    rumorReqs: [
      locatedInSomeCity(CityName.Chongqing, CityName.NewTokyo, CityName.Ishima),
      haveCombatSkills(50),
      someCondition([haveKarma(-18), haveFile(LiteratureName.NewTriads)]),
    ],
    offerFieldWork: true,
    offerSecurityWork: true,
  }),

  [FactionName.SlumSnakes]: new FactionInfo({
    infoText: <>¡{FactionName.SlumSnakes} manda!</>,
    rumorText: <>Grafiti visto en los barrios marginales: “¡{FactionName.SlumSnakes} manda!”</>,
    inviteReqs: [haveCombatSkills(30), haveMoney(1e6), haveKarma(-9)],
    rumorReqs: [haveCombatSkills(10), someCondition([haveKarma(-1), haveFile(LiteratureName.Sector12Crime)])],
    offerFieldWork: true,
    offerSecurityWork: true,
  }),

  // Early game factions - factions the player will prestige with early on that don't belong in other categories.
  [FactionName.Netburners]: new FactionInfo({
    infoText: <>{"~~//*>H4CK|\\|3T 8URN3R5**>?>\\\\~~"}</>,
    rumorText: <>{"~~//*>H4CK|\\|3T 8URN3R5**>?>\\\\~~"}</>,
    inviteReqs: [haveSkill("hacking", 80), totalHacknetRam(8), totalHacknetCores(4), totalHacknetLevels(100)],
    rumorReqs: [totalHacknetLevels(50)],
    offerHackingWork: true,
  }),

  [FactionName.TianDiHui]: new FactionInfo({
    infoText: <>Obedecer al Cielo y obrar con rectitud.</>,
    rumorText: <>Una sociedad de honor china cuyo lema es: “Obedecer al Cielo y obrar con rectitud.”</>,
    inviteReqs: [
      locatedInSomeCity(CityName.Chongqing, CityName.NewTokyo, CityName.Ishima),
      haveSkill("hacking", 50),
      haveMoney(1e6),
    ],
    rumorReqs: [
      locatedInSomeCity(CityName.Chongqing, CityName.NewTokyo, CityName.Ishima),
      haveSkill("hacking", 25),
      haveMoney(0.5e6),
    ],
    offerHackingWork: true,
    offerSecurityWork: true,
  }),

  // Special Factions
  [FactionName.Bladeburners]: new FactionInfo({
    infoText: (
      <>
        Es una lástima que no vivan. Pero, de nuevo, ¿quién vive siempre?
        <br />
        <br />
        Ten en cuenta que, para esta facción, la reputación solo puede obtenerse mediante acciones de{" "}
        {FactionName.Bladeburners}. Completar contratos/operaciones de {FactionName.Bladeburners} aumentará tu
        reputación.
      </>
    ),
    rumorText: <>La {CompanyName.NSA} quiere hablar contigo cuando estés listo.</>,
    inviteReqs: [haveSomeSourceFile(6, 7), haveBladeburnerRank(BladeburnerConstants.RankNeededForFaction)],
    rumorReqs: [haveSomeSourceFile(6, 7), notCondition(inBitNode(8))],
    offerHackingWork: false,
    offerFieldWork: false,
    offerSecurityWork: false,
    special: true,
    campaign: (): React.ReactElement => {
      return (
        <Option
          buttonText={"Abrir el cuartel general de Bladeburner"}
          infoText={"Puedes ganar reputación con Bladeburner completando contratos y operaciones."}
          onClick={() => Router.toPage(Page.Bladeburner)}
        />
      );
    },
  }),

  [FactionName.ChurchOfTheMachineGod]: new FactionInfo({
    // prettier-ignore
    infoText:(<>
    {"                 ``          "}<br />
    {"             -odmmNmds:      "}<br />
    {"           `hNmo:..-omNh.    "}<br />
    {"           yMd`      `hNh    "}<br />
    {"           mMd        oNm    "}<br />
    {"           oMNo      .mM/    "}<br />
    {"           `dMN+    -mM+     "}<br />
    {"            -mMNo  -mN+      "}<br />
    {"  .+-        :mMNo/mN/       "}<br />
    {":yNMd.        :NMNNN/        "}<br />
    {"-mMMMh.        /NMMh`        "}<br />
    {" .dMMMd.       /NMMMy`       "}<br />
    {"  `yMMMd.     /NNyNMMh`      "}<br />
    {"   `sMMMd.   +Nm: +NMMh.     "}<br />
    {"     oMMMm- oNm:   /NMMd.    "}<br />
    {"      +NMMmsMm-     :mMMd.   "}<br />
    {"       /NMMMm-       -mMMd.  "}<br />
    {"        /MMMm-        -mMMd. "}<br />
    {"       `sMNMMm-        .mMmo "}<br />
    {"      `sMd:hMMm.        ./.  "}<br />
    {"     `yMy` `yNMd`            "}<br />
    {"    `hMs`    oMMy            "}<br />
    {"   `hMh       sMN-           "}<br />
    {"   /MM-       .NMo           "}<br />
    {"   +MM:       :MM+           "}<br />
    {"    sNNo-.`.-omNy`           "}<br />
    {"     -smNNNNmdo-             "}<br />
    {"        `..`                 "}<br /><br />
    Muchas culturas predicen el fin de la humanidad en un futuro cercano, un Armagedón final que acabará con el mundo;
    pero no estamos de acuerdo.</>),
    rumorText: <>Se están gestando problemas en {CityName.Chongqing}.</>,
    inviteReqs: [
      haveSourceFile(13),
      haveAugmentations(0),
      {
        toString: () => `Investiga la iglesia en ruinas en ${CityName.Chongqing}`,
        toJSON: () => ({ type: "location", location: LocationName.ChongqingChurchOfTheMachineGod }),
        isSatisfied: (p: PlayerObject) => {
          return [...p.factions, ...p.factionInvitations].includes(FactionName.ChurchOfTheMachineGod);
        },
      },
    ],
    rumorReqs: [haveSourceFile(13), haveAugmentations(0)],
    offerHackingWork: false,
    offerFieldWork: false,
    offerSecurityWork: false,
    special: true,
    keepOnInstall: true,
    campaign: (): React.ReactElement => {
      return (
        <Option
          buttonText={"Abrir el Regalo de Stanek"}
          infoText={
            "El Regalo de Stanek es un poderoso aumento que potencia la estadística que elegiste mejorar. " +
            "Solo puedes ganar reputación con la Iglesia de la Máquina cargando el regalo."
          }
          onClick={() => Router.toPage(Page.StaneksGift)}
        />
      );
    },
  }),
  [FactionName.ShadowsOfAnarchy]: new FactionInfo({
    infoText: (
      <>
        El gobierno está regido por las corporaciones que hemos permitido que lo consuman. Para liberar al mundo de sus
        cadenas, los dioses nos otorgan su fuerza.
      </>
    ),
    rumorText: <>Tu actividad de infiltración ha llamado la atención.</>,
    inviteReqs: [
      {
        toString: () => `Completa una infiltración`,
        toJSON: () => ({ type: "numInfiltrations", numInfiltrations: 1 }),
        isSatisfied: (p: PlayerObject) => {
          return [...p.factions, ...p.factionInvitations].includes(FactionName.ShadowsOfAnarchy);
        },
      },
    ],
    offerHackingWork: false,
    offerFieldWork: false,
    offerSecurityWork: false,
    special: true,
    keepOnInstall: true,
    campaign: (): React.ReactElement => {
      return <Typography>{FactionName.ShadowsOfAnarchy} solo puede ganar reputación infiltrándose.</Typography>;
    },
  }),
};

for (const factionName of GangConstants.Names) {
  FactionInfos[factionName].campaign = () => <GangCampaign factionName={factionName} />;
}
