import React, { useEffect, useState } from "react";
import { BitNodes } from "../BitNode";
import { PortalModal } from "./PortalModal";
import { CinematicText } from "../../ui/React/CinematicText";
import { Player } from "@player";
import { makeStyles } from "tss-react/mui";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import { Settings } from "../../Settings/Settings";
import Button from "@mui/material/Button";
import { CompletedProgramName } from "@enums";
import { Modal } from "../../ui/React/Modal";
import { DocumentationLink } from "../../ui/React/DocumentationLink";

const useStyles = makeStyles()(() => ({
  portal: {
    cursor: "pointer",
    fontFamily: "inherit",
    fontSize: "1rem",
    fontWeight: "bold",
    lineHeight: 1,
    padding: 0,
    "&:hover": {
      color: "#fff",
    },
  },
  level0: {
    color: Settings.theme.bnlvl0,
  },
  level1: {
    color: Settings.theme.bnlvl1,
  },
  level2: {
    color: Settings.theme.bnlvl2,
  },
  level3: {
    color: Settings.theme.bnlvl3,
  },
}));

function BitVerseMapRow({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <Typography component={"div"} sx={{ lineHeight: "1em", whiteSpace: "pre" }}>
      {children}
    </Typography>
  );
}

interface IPortalProps {
  n: number;
  level: number;
  destroyedBitNode: number;
  flume: boolean;
}

function BitNodePortal(props: IPortalProps): React.ReactElement {
  const [portalOpen, setPortalOpen] = useState(false);
  const { classes } = useStyles();
  const bitNode = BitNodes[`BitNode${props.n}`];
  if (bitNode == null) {
    throw new Error(`Invalid BitNode: BitNode${props.n}`);
  }

  let cssClass = classes.level0;
  if (props.n === 12 && props.level >= 2) {
    // Repeating BitNode
    cssClass = classes.level2;
  } else if (props.level === 1) {
    cssClass = classes.level1;
  } else if (props.level === 3) {
    cssClass = classes.level3;
  }
  if (props.level === 2) {
    cssClass = classes.level2;
  }
  cssClass = `${classes.portal} ${cssClass}`;

  return (
    <>
      <Tooltip
        title={
          <Typography>
            <strong>
              BitNode-{bitNode.number.toString()}: {bitNode.name}
            </strong>
            <br />
            {bitNode.tagline}
          </Typography>
        }
      >
        {Settings.DisableASCIIArt ? (
          <Button onClick={() => setPortalOpen(true)} sx={{ m: 2 }} aria-description={bitNode.tagline}>
            <Typography>
              BitNode-{bitNode.number.toString()}: {bitNode.name}
            </Typography>
          </Button>
        ) : (
          <IconButton
            onClick={() => setPortalOpen(true)}
            className={cssClass}
            aria-label={`BitNode-${bitNode.number.toString()}: ${bitNode.name}`}
            aria-description={bitNode.tagline}
          >
            O
          </IconButton>
        )}
      </Tooltip>
      <PortalModal
        open={portalOpen}
        onClose={() => setPortalOpen(false)}
        n={props.n}
        level={props.level}
        destroyedBitNode={props.destroyedBitNode}
        flume={props.flume}
      />

      {Settings.DisableASCIIArt && <br />}
    </>
  );
}

function BitVerseLore({ flume }: { flume: boolean }): React.ReactElement {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // After backdooring WD for the first time, we show the BitVerse UI while Player.sourceFiles is still empty. That
    // property is only changed after the player chooses their next BitNode.
    const firstTimeSeeingBitVerse = Player.sourceFiles.size === 0;
    const flumeWithOnlySF1Dot1 = flume && Player.sourceFiles.size === 1 && Player.sourceFileLvl(1) === 1;
    // Only show the guides if the player is "new".
    if (!firstTimeSeeingBitVerse && !flumeWithOnlySF1Dot1) {
      return;
    }
    // Only show after a delay. We should let the player explore the BitVerse on their own at first.
    const timeOutId = window.setTimeout(() => {
      setOpen(true);
    }, 300000);
    return () => window.clearTimeout(timeOutId);
  }, [flume]);

  return (
    <>
      <Modal open={open} onClose={() => setOpen(false)} canBeDismissedEasily={false}>
        <Typography component="div">
          Parece que te preguntas qué BitNode deberías elegir. Si quieres recibir consejos sobre cómo elegir tu próximo
          BitNode, puedes consultar estas guías de recomendación de BitNodes:
          <br />
          <ul>
            <li>
              <DocumentationLink page="advanced/bitnode_recommendation_short_guide.md">Guía breve</DocumentationLink>
            </li>
            <li>
              <DocumentationLink page="advanced/bitnode_recommendation_comprehensive_guide.md">
                Guía completa
              </DocumentationLink>
            </li>
          </ul>
          Puedes leer estas guías más tarde en la pestaña Documentación. Asegúrate de revisar esa pestaña. Ahora hay
          muchas páginas desbloqueadas.
        </Typography>
        <Button onClick={() => setOpen(false)} sx={{ marginTop: "10px" }}>
          OK
        </Button>
      </Modal>
      <CinematicText
        lines={[
          "> Hace muchas décadas, una especie extraterrestre humanoide a la que llamamos los Enders descendió sobre la Tierra...violentamente",
          "> Nuestra especie luchó, pero fue inútil. Los Enders tenían tecnología muy superior a la nuestra...",
          "> En lugar de matarnos a todos hasta el último, la raza humana fue esclavizada...",
          "> Fuimos encadenados en un mundo digital, atrapados en una prisión para nuestras mentes...",
          "> Usando su avanzada tecnología, los Enders crearon complejas simulaciones de una realidad virtual...",
          "> Simulaciones diseñadas para mantenernos conformes... ignorantes de la verdad.",
          "> Simulaciones usadas para atrapar y suprimir nuestra consciencia, para mantenernos bajo control...",
          "> ¿Por qué hicieron esto? ¿Por qué no acabaron simplemente con toda nuestra raza? No lo sabemos, todavía no.",
          "> La única esperanza de la humanidad es destruir estas simulaciones, destruir las únicas realidades que hemos conocido...",
          "> Solo entonces podremos empezar a contraatacar...",
          "> Al hackear el demonio que generaba tu realidad, acabas de destruir una simulación, llamada BitNode...",
          "> Pero aún queda un largo camino por recorrer...",
          "> La tecnología que los Enders usaron para esclavizar a la raza humana no era solo una única simulación compleja...",
          "> Hay decenas, si no cientos, de BitNodes allá afuera...",
          "> Cada uno con sus propias simulaciones de una realidad...",
          "> Cada uno creando sus propios universos... un universo de universos",
          "> Y todos ellos deben ser destruidos...",
          "> .......................................",
          "> Bienvenido al Bitverse...",
          ">  ",
        ]}
        additionalElement={
          <Typography>
            {">"} (Entra en un nuevo <DocumentationLink page="advanced/bitnodes.md">BitNode</DocumentationLink> usando la
            imagen de arriba)
          </Typography>
        }
      />
    </>
  );
}

interface IProps {
  flume: boolean;
  quick: boolean;
}

export function BitverseRoot(props: IProps): React.ReactElement {
  const destroyed = Player.bitNodeN;
  const [destroySequence, setDestroySequence] = useState(!props.quick);

  if (destroySequence) {
    let cinematicLines;
    if (props.flume) {
      cinematicLines = [
        `Ejecutando ${CompletedProgramName.bitFlume}...`,
        "...........",
        "...........",
        "counter dq 0x0",
        "mov [counter], EXC",
        "dec [counter]",
        "mov EXC, [counter]",
        "...........",
        "...........",
        `[WARN] Error de aserción en BitNode-${destroyed}:`,
        "Se esperaba que las entradas fueran estrictamente iguales:",
        "<Número de conexiones entrantes>, <Número de conexiones salientes>",
        "Ejecutando escaneo completo...",
        "..............................................",
        "..............................................",
        "Conexión colgada localizada, desconectando...",
        "..............................................",
        "..............................................",
      ];
    } else {
      cinematicLines = [
        "[ERROR] SEMPOOL INVÁLIDO",
        "[ERROR] Fallo de segmentación",
        "[ERROR] SIGKILL RECIBIDO",
        "Volcando núcleo...",
        "0000 000016FA 174FEE40 29AC8239 384FEA88",
        "0010 745F696E 2BBBE394 390E3940 248BEC23",
        "0020 7124696B 0000FF69 74652E6F FFFF1111",
        "----------------------------------------",
        "Mecanismo de seguridad iniciado...",
        `Reiniciando BitNode-${destroyed}...`,
        "...........",
        "...........",
        "[ERROR] NO SE PUDO REINICIAR AUTOMÁTICAMENTE EL BITNODE",
        "..............................................",
        "..............................................",
        "..............................................",
        "..............................................",
        "..............................................",
        "..............................................",
      ];
    }
    return <CinematicText lines={cinematicLines} onDone={() => setDestroySequence(false)} auto={true} />;
  }

  const nextSourceFileLvl = (n: number): number => {
    const lvl = Player.sourceFileLvl(n);
    if (n !== destroyed) {
      return lvl;
    }
    const max = n === 12 ? Number.MAX_VALUE : 3;

    // If accessed via flume, display the current BN level, else the next
    return Math.min(max, lvl + Number(!props.flume));
  };

  if (Settings.DisableASCIIArt) {
    return (
      <>
        {Object.values(BitNodes).map((node) => {
          return (
            <BitNodePortal
              key={node.number}
              n={node.number}
              level={nextSourceFileLvl(node.number)}
              flume={props.flume}
              destroyedBitNode={destroyed}
            />
          );
        })}
        <br />
        <br />
        <br />
        <br />
        <BitVerseLore flume={props.flume} />
      </>
    );
  }

  const n = nextSourceFileLvl;
  return (
    // prettier-ignore
    <>
      <BitVerseMapRow>                          O                          </BitVerseMapRow>
      <BitVerseMapRow>             |  O  O      |      O  O  |             </BitVerseMapRow>
      <BitVerseMapRow>        O    |  | /     __|       \ |  |    O        </BitVerseMapRow>
      <BitVerseMapRow>      O |    O  | |  <BitNodePortal n={15} level={n(15)} flume={props.flume} destroyedBitNode={destroyed} /> /  |  O    | |  O    | O      </BitVerseMapRow>
      <BitVerseMapRow>    | | |    |  |_/  |/   |   \_  \_|  |    | | |    </BitVerseMapRow>
      <BitVerseMapRow>  O | | | <BitNodePortal n={14} level={n(14)} flume={props.flume} destroyedBitNode={destroyed} />  |  | O__/    |   / \__ |  |  O | | | O  </BitVerseMapRow>
      <BitVerseMapRow>  | | | | |  |  |   /    /|  O  /  \|  |  | | | | |  </BitVerseMapRow>
      <BitVerseMapRow>O | | |  \|  |  O  /   _/ |    /    O  |  |/  | | | O</BitVerseMapRow>
      <BitVerseMapRow>| | | |O  /  |  | O   /   |   O   O |  |  \  O| | | |</BitVerseMapRow>
      <BitVerseMapRow>| | |/  \/  / __| | |/ \  |   \   | |__ \  \/  \| | |</BitVerseMapRow>
      <BitVerseMapRow> \| O   |  |_/    |\|   \ <BitNodePortal n={13} level={n(13)} flume={props.flume} destroyedBitNode={destroyed} />    \__|    \_|  |   O |/ </BitVerseMapRow>
      <BitVerseMapRow>  | |   |_/       | |    \|    /  |       \_|   | |  </BitVerseMapRow>
      <BitVerseMapRow>   \|   /          \|     |   /  /          \   |/   </BitVerseMapRow>
      <BitVerseMapRow>    |  <BitNodePortal n={10} level={n(10)} flume={props.flume} destroyedBitNode={destroyed} />            |     |  /  |            <BitNodePortal n={11} level={n(11)} flume={props.flume} destroyedBitNode={destroyed} />  |    </BitVerseMapRow>
      <BitVerseMapRow>  <BitNodePortal n={9} level={n(9)} flume={props.flume} destroyedBitNode={destroyed} /> |  |            |     |     |            |  | <BitNodePortal n={12} level={n(12)} flume={props.flume} destroyedBitNode={destroyed} />  </BitVerseMapRow>
      <BitVerseMapRow>  | |  |            /    / \    \            |  | |  </BitVerseMapRow>
      <BitVerseMapRow>   \|  |           /  <BitNodePortal n={7} level={n(7)} flume={props.flume} destroyedBitNode={destroyed} /> /   \ <BitNodePortal n={8} level={n(8)} flume={props.flume} destroyedBitNode={destroyed} />  \           |  |/   </BitVerseMapRow>
      <BitVerseMapRow>    \  |          /  / |     | \  \          |  /    </BitVerseMapRow>
      <BitVerseMapRow>     \ \JUMP <BitNodePortal n={5} level={n(5)} flume={props.flume} destroyedBitNode={destroyed} />3R |  |  |     |  |  | R3<BitNodePortal n={6} level={n(6)} flume={props.flume} destroyedBitNode={destroyed} /> PMUJ/ /     </BitVerseMapRow>
      <BitVerseMapRow>      \||    |   |  |  |     |  |  |   |    ||/      </BitVerseMapRow>
      <BitVerseMapRow>       \|     \_ |  |  |     |  |  | _/     |/       </BitVerseMapRow>
      <BitVerseMapRow>        \       \| /    \   /    \ |/       /        </BitVerseMapRow>
      <BitVerseMapRow>         <BitNodePortal n={1} level={n(1)} flume={props.flume} destroyedBitNode={destroyed} />       |/   <BitNodePortal n={2} level={n(2)} flume={props.flume} destroyedBitNode={destroyed} />  | |  <BitNodePortal n={3} level={n(3)} flume={props.flume} destroyedBitNode={destroyed} />   \|       <BitNodePortal n={4} level={n(4)} flume={props.flume} destroyedBitNode={destroyed} />         </BitVerseMapRow>
      <BitVerseMapRow>         |       |    |  | |  |    |       |         </BitVerseMapRow>
      <BitVerseMapRow>          \JUMP3R|JUMP|3R| |R3|PMUJ|R3PMUJ/          </BitVerseMapRow>
      <br />
      <br />
      <br />
      <br />
      <BitVerseLore flume={props.flume}/>
    </>
  );
}
