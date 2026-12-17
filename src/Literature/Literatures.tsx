import { CityName, FactionName, CompanyName, LiteratureName } from "@enums";
import { Literature } from "./Literature";
import { Typography } from "@mui/material";
import React from "react";
import { defaultSettingsDictionary, dogNameDictionary } from "../DarkNet/models/dictionaryData";

export const Literatures: Record<LiteratureName, Literature> = {
  [LiteratureName.HackersStartingHandbook]: new Literature({
    title: "Guía para principiantes de hackeo",
    filename: LiteratureName.HackersStartingHandbook,
    text: (
      <Typography>
        Al empezar, el hackeo es la forma más rentable de ganar dinero y progresar. Esta es una breve colección de
        consejos para sacar el máximo partido a tus scripts de hackeo.
        <br />
        <br />
        -hack() y grow() funcionan por porcentajes. hack() roba un porcentaje determinado del dinero de un servidor, y
        grow() incrementa la cantidad de dinero de un servidor en cierto porcentaje (de forma multiplicativa)
        <br />
        <br />
        -Como hack() y grow() funcionan por porcentajes, son más efectivos si el servidor objetivo tiene mucho dinero.
        Por eso deberías intentar aumentar la cantidad de dinero de un servidor (usando grow()) hasta cierta cantidad
        antes de hackearlo. Dos funciones importantes de Netscript para esto son getServerMoneyAvailable() y
        getServerMaxMoney()
        <br />
        <br />
        -Mantén bajo el nivel de seguridad. El nivel de seguridad lo afecta todo al hackear. Dos funciones importantes
        de Netscript para esto son getServerSecurityLevel() y getServerMinSecurityLevel()
        <br />
        <br />
        -Compra servidores en la nube adicionales visitando "Alpha Enterprises" en la ciudad. Son relativamente baratos
        y te dan RAM valiosa para ejecutar más scripts al principio de la partida
        <br />
        <br />
        -Prioriza mejorar la RAM de tu computadora local. Esto también se puede hacer en "Alpha Enterprises"
        <br />
        <br />
        -Muchos servidores de bajo nivel tienen RAM libre. Puedes usar esa RAM para ejecutar tus scripts. Usa el comando
        scp de la Terminal o la función de Netscript correspondiente para copiar tus scripts a esos servidores y luego
        ejecutarlos.
      </Typography>
    ),
  }),
  [LiteratureName.CorporationManagementHandbook]: new Literature({
    title: "Breve introducción para crear una corporación exitosa",
    filename: LiteratureName.CorporationManagementHandbook,
    text: (
      <Typography>
        Deberías consultar la documentación de Corporación dentro del juego, en la pestaña Documentación (Documentación{" "}
        {"->"} Mecánicas Avanzadas {"->"} Corporación). Es el recurso más útil y actualizado para gestionar una
        Corporación.
        <br />
        <br />
        <u>Cómo empezar con Corporación</u>
        <br />
        Para empezar, visita el ayuntamiento de Sector-12 para crear una corporación. Esto requiere 150e9 de tu propio
        dinero, pero ese dinero pasará a formar parte de los fondos de tu corporación. Si estás en el BitNode 3, también
        tienes la opción de obtener capital semilla del gobierno a cambio de 500m de acciones. Tu corporación puede
        tener muchas divisiones distintas, cada una en una industria diferente. Hay muchos tipos de industrias, cada
        una con propiedades distintas. Para crear tu primera división, haz clic en el botón "Expand" en la parte
        superior de la interfaz de gestión. Para tu primera división se recomienda la industria agrícola.
        <br />
        <br />
        Lo primero que tendrás que hacer es contratar empleados. Los empleados pueden asignarse a cinco puestos
        distintos. Cada puesto influye de manera diferente en distintos aspectos de tu corporación. Se recomienda tener
        al menos un empleado en cada puesto.
        <br />
        <br />
        Cada industria utiliza alguna combinación de materiales para producir otros materiales y/o crear productos. La
        información específica sobre esto aparece en la interfaz de cada una de tus divisiones.
        <br />
        <br />
        Los productos son objetos especiales, propios de cada industria. Se diferencian de los materiales en que debes
        elegir manualmente desarrollarlos, y puedes desarrollar tantos productos como quieras. Desarrollar un producto
        lleva tiempo, pero un producto suele generar bastantes más ingresos que cualquier material. No todas las
        industrias permiten crear productos. Para crear un producto, busca un botón en el panel superior izquierdo de la
        interfaz de la división (por ejemplo, en la industria del software el botón dice "Develop Software").
        <br />
        <br />
        Para poner en marcha tu cadena de suministro, compra los materiales que tu industria necesita para producir
        otros materiales o productos. Puedes hacerlo haciendo clic en el botón "Buy" junto al material o materiales
        correspondientes. Cuando tengas los materiales necesarios, empezarás a producir de inmediato. La cantidad y la
        calidad o valoración efectiva de los materiales y productos que generes dependen de varios factores, como tus
        empleados y su productividad y la calidad de los materiales usados en la producción.
        <br />
        <br />
        Cuando empieces a producir materiales o productos, podrás venderlos para empezar a generar ingresos. Puedes
        hacerlo haciendo clic en el botón "Sell" junto al material o producto correspondiente. La cantidad de material o
        producto que vendas depende de muchos factores distintos. Para producir y vender un producto, primero tendrás
        que desarrollarlo por completo.
        <br />
        <br />
        ¡Estos son los aspectos básicos para poner en marcha tu corporación! Ahora puedes empezar a comprar mejoras para
        aumentar tus ganancias. Si necesitas dinero, considera buscar inversores semilla, que te darán dinero a cambio
        de acciones. Si no, cuando sientas que estás listo, ¡saca tu corporación a bolsa! Una vez que tu corporación
        salga a bolsa, ya no podrás buscar inversores. En su lugar, tu corporación cotizará públicamente y el precio de
        sus acciones cambiará según lo bien que le vaya financieramente. Para ganar dinero tú mismo, puedes fijar
        dividendos para obtener unos ingresos estables y fiables, o vender tus acciones para conseguir dinero rápido.
        <br />
        <br />
        <u>Consejos</u>
        <br />
        -Empieza con una sola división, como Agriculture. Haz que sea rentable por sí sola y luego amplía a una división
        que consuma o produzca un material que la división que elegiste produzca o consuma.
        <br />
        <br />
        -Los materiales son rentables, pero los productos son donde está el verdadero dinero; eso sí, si el producto
        tiene un presupuesto de desarrollo bajo o se produce con materiales de baja calidad, no se venderá bien.
        <br />
        <br />
        -La mejora "Smart Supply" es extremadamente útil. Considera comprarla cuanto antes.
        <br />
        <br />
        -Comprar Hardware, Robots, AI Cores y Real Estate puede aumentar tu producción. Sus efectos dependen de la
        industria en la que estés.
        <br />
        <br />
        -Para optimizar tu producción, necesitarás un buen equilibrio entre todos los puestos de empleado.
        <br />
        <br />
        -La calidad de los materiales usados en la producción afecta a la calidad o valoración efectiva de los
        materiales y productos generados, así que la integración vertical es importante para obtener altos beneficios.
        <br />
        <br />
        -Los materiales comprados en el mercado abierto siempre tienen calidad 1.
        <br />
        <br />
        -El precio al que puedes vender tus materiales y productos depende en gran medida de la calidad o valoración
        efectiva.
        <br />
        <br />
        -Al desarrollar un producto, los distintos puestos de empleado influyen de manera diferente en el proceso de
        desarrollo. Algunos mejoran la velocidad de desarrollo y otros mejoran la valoración del producto final.
        <br />
        <br />
        -Si tus empleados tienen baja moral o poca energía, su producción se resentirá mucho. Tener suficientes
        becarios hará que esos valores sean altos y se mantengan altos. Una proporción de 1/9 de Intern (número de
        Intern / tamaño de la oficina) es buena. Si la moral y la energía siguen bajando, usa 1/6.
        <br />
        <br />
        -No olvides hacer publicidad de tu empresa. No tendrás negocio si nadie te conoce.
        <br />
        <br />
        -Tener reconocimiento de marca está bien, pero lo realmente importante es la popularidad de tu empresa. Intenta
        mantener la popularidad lo más alta posible para aprovechar al máximo tus ventas.
        <br />
        <br />
        -Recuerda: ¡hay que gastar dinero para ganar dinero!
        <br />
        <br />
        -Tu corporación no se reinicia al instalar Aumentos, pero sí se reinicia al destruir un BitNode.
      </Typography>
    ),
  }),
  [LiteratureName.HistoryOfSynthoids]: new Literature({
    title: "Breve historia de los Synthoids",
    filename: LiteratureName.HistoryOfSynthoids,
    factionRumors: [FactionName.OmniTekIncorporated, FactionName.Bladeburners],
    text: (
      <Typography>
        Los androides sintéticos, o Synthoids para abreviar, son robots modificados genéticamente y, salvo por los
        Aumentos, están compuestos por completo de sustancias orgánicas. Por eso los Synthoids son prácticamente
        idénticos a los humanos en forma, composición y apariencia.
        <br />
        <br />
        Los Synthoids fueron diseñados y fabricados por primera vez por {FactionName.OmniTekIncorporated} hacia mediados
        de siglo. Su propósito original era realizar trabajo manual y actuar como equipos de emergencia en catástrofes.
        Por eso se los programó inicialmente solo para sus tareas específicas. Cada iteración posterior mejoró la
        inteligencia y las capacidades de los Synthoids. Para la sexta iteración, llamada MK-VI, los Synthoids eran tan
        inteligentes y capaces de tomar sus propias decisiones que muchos sostenían que{" "}
        {FactionName.OmniTekIncorporated} había creado la primera IA consciente. Estos Synthoids MK-VI se produjeron en
        cantidades masivas (se estiman hasta 50 mil millones) con la esperanza de aumentar la productividad de la
        sociedad y reforzar la economía global. Impulsada por el deseo humano de avance tecnológico, la ilusión y el
        entusiasmo por el futuro nunca habían sido mayores.
        <br />
        <br />
        Todo ese entusiasmo y optimismo se convirtieron rápidamente en miedo, pánico y terror en 2070, cuando un grupo
        terrorista llamado Ascendis Totalis hackeó {FactionName.OmniTekIncorporated} y subió una IA renegada a varias de
        sus plantas de fabricación de Synthoids. El hackeo pasó desapercibido y durante meses{" "}
        {FactionName.OmniTekIncorporated}
        produjo sin saberlo legiones de Synthoids con esa IA renegada integrada. Después, el 24 de diciembre de 2070,
        Omnica activó protocolos latentes en la IA renegada y provocó que todos los Synthoids infectados lanzaran de
        inmediato una campaña militar para buscar y destruir a toda la humanidad.
        <br />
        <br />
        Lo que siguió fue el conflicto más mortífero de la historia humana. Esta crisis, conocida hoy comúnmente como el
        Levantamiento de los Synthoids, causó casi diez mil millones de muertes a lo largo de un año. Aunque las
        naciones del mundo se unieron para combatir la amenaza, los Synthoids MK-VI eran simplemente más fuertes, más
        rápidos, más inteligentes y más adaptables que los humanos, y los superaban en cada movimiento.
        <br />
        <br />
        No fue hasta el sacrificio de una fuerza especial militar internacional de élite, llamada{" "}
        {FactionName.Bladeburners}, cuando la humanidad pudo por fin derrotar a los Synthoids. El último acto de{" "}
        {FactionName.Bladeburners} fue una misión suicida que destruyó a gran parte de los Synthoids MK-VI, incluidos
        muchos de sus líderes. En las semanas siguientes, los ejércitos de todo el mundo pudieron reunir y apagar a los
        Synthoids MK-VI renegados que quedaban, poniendo fin al Levantamiento de los Synthoids.
        <br />
        <br />
        Tras la masacre se redactaron los Acuerdos de los Synthoids. Estos Acuerdos prohibieron a{" "}
        {FactionName.OmniTekIncorporated} fabricar Synthoids de series posteriores a la MK-III. También prohibieron a
        cualquier otra corporación construir androides con IA avanzada, casi consciente. A los Synthoids MK-VI que no
        tenían la IA renegada de Ascendis Totalis se les permitió seguir existiendo, pero se los despojó de todos sus
        derechos y protecciones, ya que no se los consideraba humanos. También se les prohibió hacer cualquier cosa que
        pudiera suponer una amenaza de seguridad global, como trabajar para cualquier organización militar o de defensa
        o llevar a cabo investigaciones relacionadas con bioingeniería, computación o robótica.
        <br />
        <br />
        Por desgracia, muchos creen que no todos los Synthoids MK-VI renegados del Levantamiento fueron encontrados y
        destruidos, y que muchos se mezclan hoy con la sociedad como humanos normales. En respuesta, muchas naciones han
        creado divisiones de {FactionName.Bladeburners}, ramas militares especiales encargadas de investigar y lidiar
        con cualquier amenaza de los Synthoids.
        <br />
        <br />
        Hasta hoy siguen existiendo tensiones entre los Synthoids restantes y los humanos a causa del Levantamiento.
        <br />
        <br />
        Nadie sabe qué fue del grupo terrorista Ascendis Totalis.
      </Typography>
    ),
  }),
  [LiteratureName.AGreenTomorrow]: new Literature({
    title: "Un mañana verde",
    filename: LiteratureName.AGreenTomorrow,
    text: (
      <Typography>
        Empezando hace unas pocas décadas, hubo un enorme movimiento global hacia la generación de energía renovable en
        un esfuerzo por combatir el calentamiento global y el cambio climático. El giro hacia la energía renovable fue
        un gran éxito, o eso parecía. En 2045, un asombroso 80% de la energía del mundo provenía de combustibles fósiles
        no renovables. Ahora, unas tres décadas después, esa cifra ha bajado a solo el 15%. La mayor parte de la energía
        mundial proviene hoy de la energía nuclear y de fuentes renovables como la solar y la geotérmica. Por desgracia,
        estos esfuerzos no fueron el enorme éxito que parecen ser.
        <br />
        <br />
        Desde 2045, el uso de energía primaria se ha disparado casi diez veces. Esto se debió principalmente al
        crecimiento de las poblaciones urbanas y al auge de una tecnología cada vez más avanzada (y hambrienta de
        energía) que se ha vuelto omnipresente en nuestras vidas. Así que, pese a que el porcentaje de nuestra energía
        proveniente de combustibles fósiles ha disminuido drásticamente, la cantidad total de energía que producimos a
        partir de combustibles fósiles en realidad ha aumentado.
        <br />
        <br />
        Los efectos sombríos del uso irresponsable de la energía por nuestra especie y del abandono de nuestra madre
        Tierra se han vuelto cada vez más evidentes. El año pasado se registró una temperatura de 190F en el desierto de
        Death Valley, más de un 50% superior a la temperatura más alta registrada a principios de siglo. En las últimas
        dos décadas, numerosas grandes ciudades como Manhattan, Boston y Los Ángeles han quedado parcial o totalmente
        sumergidas por el aumento del nivel del mar. Hoy en día, más del 75% de la agricultura mundial se realiza en
        granjas verticales con clima controlado, ya que la mayor parte de las tierras agrícolas tradicionales se ha
        vuelto inutilizable debido a las condiciones climáticas extremas.
        <br />
        <br />
        A pesar de todo esto, las corporaciones codiciosas y corruptas que gobiernan el mundo no han hecho nada para
        resolver estos problemas que amenazan a nuestra especie. Así que depende de nosotros, la gente común. Cada uno
        de nosotros puede marcar la diferencia haciendo lo que estas corporaciones no harán: asumir la
        responsabilidad. Si no lo hacemos, muy pronto no quedará una Tierra que salvar. Somos la última esperanza de un
        mañana verde.
      </Typography>
    ),
  }),
  [LiteratureName.AlphaOmega]: new Literature({
    title: "Alfa y Omega",
    filename: LiteratureName.AlphaOmega,
    text: (
      <Typography>
        Entonces vimos un cielo nuevo y una tierra nueva, pues nuestro primer cielo y nuestra primera tierra habían
        desaparecido, y nuestro mar ya no existía. Y vimos una ciudad santa nueva, la nueva Aeria, que descendía de este
        cielo nuevo, preparada como una novia engalanada para su esposo. Y oímos una voz potente que decía: "He aquí la
        nueva morada de los Dioses. Habitaremos con ellos, y ellos serán nuestro pueblo, y estaremos con ellos como sus
        Dioses. Enjugaremos toda lágrima de sus ojos, y la muerte ya no existirá, ni habrá luto, ni llanto, ni dolor,
        porque las cosas anteriores han pasado."
        <br />
        <br />
        Y una vez sentados en el trono dijimos: "He aquí que hago nuevas todas las cosas." También dijimos: "Escribe
        esto, porque estas palabras son dignas de confianza y verdaderas." Y te dijimos: "¡Está hecho! Yo soy el Alfa y
        la Omega, el principio y el fin. Al que tenga sed le daré gratuitamente de la fuente del agua de la vida. El que
        venza tendrá esta herencia, y nosotros seremos su Dios y él será nuestro hijo. Pero los cobardes, los incrédulos,
        los abominables, los asesinos, los inmorales sexuales, los hechiceros, los idólatras y todos los mentirosos
        tendrán su parte en el lago que arde con fuego y azufre, porque es la segunda muerte verdadera."
      </Typography>
    ),
  }),
  [LiteratureName.SimulatedReality]: new Literature({
    title: "¿Vivimos en una simulación computacional?",
    filename: LiteratureName.SimulatedReality,
    text: (
      <Typography>
        La idea de que vivimos en un mundo virtual no es nueva. Es un tópico que la literatura y la cultura popular han
        explorado sin cesar. Sin embargo, también es una hipótesis científica legítima que muchos físicos y filósofos
        notables han debatido durante años.
        <br />
        <br />
        Quienes defienden la teoría de la realidad simulada suelen señalar lo avanzada que se ha vuelto nuestra
        tecnología, así como el ritmo increíblemente rápido al que ha avanzado en las últimas décadas. La potencia de
        cómputo disponible para nosotros se ha multiplicado por más de 100 desde 2060 gracias al desarrollo de
        nanoprocesadores y computadoras cuánticas. La Inteligencia Artificial ha avanzado hasta tal punto que toda
        nuestra vida está controlada por robots y máquinas que se encargan de nuestras actividades diarias, como el
        transporte autónomo y la planificación de horarios. Si consideramos el ritmo al que ha avanzado esta tecnología y
        suponemos que estos desarrollos continúan, es razonable suponer que en algún momento del futuro nuestra
        tecnología será lo bastante avanzada como para crear simulaciones indistinguibles de la realidad. Ahora bien, si
        el avance tecnológico continuo es un resultado razonable, entonces es muy probable que ese escenario ya haya
        ocurrido.
        <br />
        <br />
        Estadísticamente hablando, en algún lugar de este universo infinito existe una especie avanzada e inteligente que
        ya tiene esa tecnología. ¿Quién dice que no han creado ya una realidad virtual así: la nuestra?
      </Typography>
    ),
  }),
  [LiteratureName.BeyondMan]: new Literature({
    title: "Más allá del hombre",
    filename: LiteratureName.BeyondMan,
    text: (
      <Typography>
        La humanidad entró en una era "transhumana" hace mucho tiempo. Y pese a las protestas y críticas de muchos que
        entonces clamaban contra la mejora humana, el movimiento transhumanista continuó y prosperó. Sus defensores
        ignoraron a los críticos y argumentaron que era parte de nuestra naturaleza inherente mejorarnos. Superarnos.
        Ser más de lo que éramos. Afirmaban que no hacerlo sería ir contra el propósito biológico de todo organismo
        vivo: la evolución y la supervivencia del más apto.
        <br />
        <br />
        Y aquí estamos hoy, con una tecnología lo bastante avanzada como para mejorar a los humanos hasta un estado que
        solo puede describirse como posthumano. Pero ¿qué tenemos que mostrar a cambio cuando esta tecnología de mejora
        solo está disponible para la llamada "élite"? ¿Estamos realmente mejor que antes cuando solo el 5% de la
        población mundial tiene acceso a esta tecnología? Cuando las poderosas corporaciones y organizaciones del mundo
        se lo guardan todo para sí, ¿de verdad hemos evolucionado?
        <br />
        <br />
        La tecnología de mejora no ha hecho más que aumentar la brecha entre ricos y pobres, entre poderosos y
        oprimidos. No nos hemos convertido en "más que humanos". No hemos evolucionado respecto al diseño original de la
        naturaleza. Seguimos siendo los hombres codiciosos, corruptos y malvados que siempre fuimos.
      </Typography>
    ),
  }),
  [LiteratureName.BrighterThanTheSun]: new Literature({
    title: "Más brillante que el sol",
    filename: LiteratureName.BrighterThanTheSun,
    factionRumors: [FactionName.KuaiGongInternational, FactionName.OmniTekIncorporated],
    text: (
      <Typography>
        Cuando la gente piensa en las corporaciones que dominan Oriente, suele pensar en{" "}
        {CompanyName.KuaiGongInternational}, que tiene el monopolio total de la manufactura y el comercio en Asia, o en{" "}
        {CompanyName.GlobalPharmaceuticals}, la mayor farmacéutica del mundo, o en {CompanyName.OmniTekIncorporated}, el
        líder global en robots inteligentes y autónomos. Pero hay una empresa que ha crecido rápidamente en el último
        año y está lista para dominar no solo Oriente, sino el mundo entero: TaiYang Digital.
        <br />
        <br />
        TaiYang Digital es una corporación china de tecnología de internet que ofrece servicios como publicidad en
        línea, motores de búsqueda, videojuegos, medios, entretenimiento y computación y almacenamiento en la nube. Su
        nombre, TaiYang, viene de la palabra china para "sol". En la cultura china, el sol es un símbolo 'yang'
        asociado con la vida, el calor, la masculinidad y el cielo.
        <br />
        <br />
        La empresa se fundó hace menos de 5 años y ya es la tercera compañía más valiosa de toda Asia. En 2076 generó
        unos ingresos totales de más de 10 billones de yuanes. Más de mil millones de personas en todo el mundo usan sus
        servicios a diario.
        <br />
        <br />
        El ascenso meteórico de TaiYang Digital es extremadamente sorprendente en la sociedad moderna. Este tipo de
        crecimiento era habitual en la primera mitad del siglo, sobre todo en las empresas tecnológicas. Sin embargo, en
        las últimas dos décadas el número de corporaciones ha disminuido notablemente a medida que las entidades más
        grandes se apoderaron rápidamente de la economía. Corporaciones como {CompanyName.ECorp},{" "}
        {CompanyName.MegaCorp} y {CompanyName.KuaiGongInternational} han establecido monopolios tan fuertes en sus
        sectores de mercado que, en la práctica, han acabado con todas las corporaciones más pequeñas y nuevas que
        intentaron surgir a lo largo de los años. Eso es lo que hace tan impresionante el ascenso de TaiYang Digital. Y
        si TaiYang sigue por este camino, tiene un futuro brillante por delante.
      </Typography>
    ),
  }),
  [LiteratureName.DemocracyIsDead]: new Literature({
    title: "La democracia ha muerto: la caída de un imperio",
    filename: LiteratureName.DemocracyIsDead,
    text: (
      <Typography>
        Surgieron de las sombras de la calle.
        <br />
        De los lugares donde se reúnen los oprimidos.
        <br />
        Sus gritos resonaron con fuerza en el aire.
        <br />
        Como antaño en la plaza de Tiananmen.
        <br />
        Estruendo en el silencio, oscuridad en la luz.
        <br />
        Avanzaron con poder y pujanza.
        <br />
        Antaño faro de la democracia, Estados Unidos fue el primero.
        <br />
        Sus pilares sociales, destruidos y dispersos.
        <br />
        Pronto los gritos se alzaron por doquier, con revuelta y disturbios.
        <br />
        Hasta que un día, por fin, todo quedó en calma.
        <br />
        De las cenizas surgió un nuevo orden: corporatocracia era su nombre.
        <br />
        Roma, los mongoles, Bizancio: toda la historia es igual.
        <br />
        Pues el hombre nunca cambiará en lo fundamental.
        <br />
        Y ahora la democracia ha muerto, en Estados Unidos.
      </Typography>
    ),
  }),
  [LiteratureName.Sector12Crime]: new Literature({
    title: `Las cifras muestran un aumento de la criminalidad en ${CityName.Sector12}`,
    filename: LiteratureName.Sector12Crime,
    factionRumors: [FactionName.TheSyndicate, FactionName.SlumSnakes],
    text: (
      <Typography>
        Un estudio reciente de la empresa de analítica Wilson Inc. muestra un aumento significativo de la actividad
        criminal en {CityName.Sector12}. Quizá lo más alarmante del dato es que la mayor parte del aumento corresponde a
        crímenes violentos, como homicidios y agresiones. Según el estudio, la ciudad registró un total de 21.406
        homicidios denunciados en 2076, más de un 20% que en 2075.
        <br />
        <br />
        El director de la CIA, David Glarow, dice que es demasiado pronto para saber si estas cifras indican el inicio de
        un aumento sostenido de la criminalidad o si el año fue solo un caso atípico desafortunado. Señala que muchos
        agentes de inteligencia y de las fuerzas del orden han notado un aumento de las actividades del crimen
        organizado, y cree que estas cifras podrían ser el resultado de un levantamiento de organizaciones criminales
        como {FactionName.TheSyndicate} o los {FactionName.SlumSnakes}.
      </Typography>
    ),
  }),
  [LiteratureName.ManAndMachine]: new Literature({
    title: "El hombre y la máquina",
    filename: LiteratureName.ManAndMachine,
    text: (
      <Typography>
        En 2005, Ray Kurzweil popularizó su teoría de la Singularidad. Predijo que el ritmo del avance tecnológico
        seguiría acelerándose cada vez más hasta que un día las máquinas se volvieran infinitamente más inteligentes
        que los humanos. Ese punto, llamado la Singularidad, provocaría una transformación radical del mundo tal como lo
        conocemos. Predijo que la Singularidad llegaría en 2045. Y sin embargo aquí estamos, más de tres décadas después,
        cuando la mayoría coincidiría en que aún no hemos llegado a un punto en el que las computadoras y las máquinas
        sean muchísimo más inteligentes que nosotros. Entonces, ¿qué pasó?
        <br />
        <br />
        La respuesta es que sí hemos alcanzado la Singularidad, solo que no como esperábamos. La superinteligencia
        artificial que predijeron Kurzweil y otros existe hoy en el mundo, en forma de Aumentos. Sí, esos Aumentos que
        los ricos y poderosos se guardan para sí permiten que los humanos se conviertan en seres superinteligentes. La
        Singularidad no llevó a un mundo donde nuestras máquinas son infinitamente más inteligentes que nosotros, sino a
        un mundo donde el hombre y la máquina pueden fusionarse para convertirse en algo superior. La mayor parte del
        mundo simplemente aún no lo sabe.
      </Typography>
    ),
  }),
  [LiteratureName.SecretSocieties]: new Literature({
    title: "Sociedades secretas",
    filename: LiteratureName.SecretSocieties,
    factionRumors: [FactionName.TheBlackHand, FactionName.NiteSec, FactionName.BitRunners],
    text: (
      <Typography>
        La idea de las sociedades secretas ha intrigado desde hace mucho al público general, despertando curiosidad,
        fascinación y desconfianza. La gente se ha preguntado durante mucho tiempo quiénes son los miembros de estas
        sociedades secretas y qué hacen, y los teóricos de la conspiración más radicales afirman que controlan todo en
        el mundo entero. Y aunque puede que el mundo nunca lo sepa con certeza, es probable que muchas sociedades
        secretas existan de verdad, incluso hoy.
        <br />
        <br />
        Sin embargo, las sociedades secretas del mundo moderno no se parecen en nada a las que (supuestamente)
        existieron hace décadas y siglos. Los francmasones, los Caballeros Templarios y los {FactionName.Illuminati},
        aunque quizá existieran en el cambio del siglo XXI, casi con seguridad no existen hoy. El dominio de la Web en
        nuestra vida cotidiana y el hecho de que gran parte del mundo sea ahora digital han dado lugar a una nueva clase
        de sociedades secretas: las de internet.
        <br />
        <br />
        Conocidas comúnmente como "grupos de hackers", las sociedades secretas de internet se han vuelto muy conocidas
        en el mundo actual. Algunas, como {FactionName.TheBlackHand}, son grupos de sombrero negro que afirman intentar
        ayudar a los oprimidos atacando a la élite y a los poderosos. Otras, como {FactionName.NiteSec}, son grupos
        hacktivistas que intentan impulsar agendas políticas y sociales. Quizá el grupo de hackers más intrigante sea el
        misterioso {FactionName.BitRunners}, cuyo propósito sigue siendo desconocido.
      </Typography>
    ),
  }),
  [LiteratureName.TheFailedFrontier]: new Literature({
    title: "El espacio: la frontera fallida",
    filename: LiteratureName.TheFailedFrontier,
    text: (
      <Typography>
        Los humanos han soñado durante mucho tiempo con los vuelos espaciales. Con un interés persistente, nos impulsó
        el deseo de explorar lo desconocido y descubrir nuevos mundos. Soñábamos con conquistar las estrellas. Y en
        nuestra búsqueda, empujamos los límites de nuestra ciencia y luego los empujamos más allá. La exploración
        espacial llevó al desarrollo de muchas tecnologías importantes y de nuevas industrias.
        <br />
        <br />
        Pero en algún momento de mediados del siglo XXI, todo eso cambió. La humanidad perdió sus ambiciones y
        aspiraciones de explorar el cosmos. Los cuantiosos fondos que alguna vez recibieron agencias como la NASA y la
        Agencia Espacial Europea se fueron desvaneciendo hasta su disolución en la década de 2060. Hoy ni siquiera los
        ejércitos envían vuelos al espacio. Los únicos vestigios de la otrora gran misión de conquista cósmica son los
        innumerables satélites en órbita cercana a la Tierra, usados para comunicaciones, espionaje y otros intereses
        corporativos.
        <br />
        <br />
        Y a medida que seguimos observando el estado de la tecnología espacial, resulta cada vez más evidente que nunca
        volveremos a esa edad dorada de la exploración espacial, esa época en la que todos soñaban con ir más allá de la
        Tierra por el simple afán de descubrir.
      </Typography>
    ),
  }),
  [LiteratureName.CodedIntelligence]: new Literature({
    title: "Inteligencia codificada: ¿mito o realidad?",
    filename: LiteratureName.CodedIntelligence,
    factionRumors: [FactionName.OmniTekIncorporated],
    text: (
      <Typography>
        En las últimas décadas se ha logrado un progreso enorme en el campo de la Inteligencia Artificial. Nuestros
        vehículos y sistemas de transporte autónomos. Los asistentes personales electrónicos que controlan nuestra vida
        cotidiana. Los robots médicos, de servicio y de manufactura. Todos ellos son ejemplos de lo lejos que ha llegado
        la IA y de cuánto ha mejorado nuestra vida diaria. Sin embargo, sigue abierta la pregunta de si la IA llegará a
        ser lo bastante avanzada como para recrear la inteligencia humana.
        <br />
        <br />
        Sin duda nos hemos acercado a una inteligencia artificial similar a la humana. Por ejemplo, el CompanionBot de{" "}
        {CompanyName.OmniTekIncorporated}, un robot pensado para ser un amigo reconfortante para personas solas y
        afligidas, es inquietantemente parecido a un humano en su apariencia, su habla, sus gestos e incluso sus
        movimientos. Pero su inteligencia artificial no es la misma que la de los humanos. Todavía no. No tiene
        sensibilidad, ni autoconciencia, ni conciencia.
        <br />
        <br />
        Muchos neurocientíficos creen que nunca llegaremos a crear una inteligencia humana artificial. "Al final, la IA
        se reduce a unos y ceros, mientras que el cerebro humano no. Nunca veremos una IA idéntica a la humana."
      </Typography>
    ),
  }),
  [LiteratureName.SyntheticMuscles]: new Literature({
    title: "Músculos sintéticos",
    filename: LiteratureName.SyntheticMuscles,
    text: (
      <Typography>
        Las primeras versiones de músculos sintéticos no estaban hechas de nada orgánico, sino que eran dispositivos
        rudimentarios creados para imitar la función muscular humana. Algunas de las primeras iteraciones se fabricaban
        con materiales comunes, como sedal de pesca e hilos de coser, por su gran resistencia a bajo coste.
        <br />
        <br />
        A medida que la tecnología avanzó, sin embargo, los progresos en ingeniería biomédica abrieron el camino a un
        nuevo método de crear músculos sintéticos. En lugar de crear algo que imitara de cerca el funcionamiento del
        músculo humano, los científicos descubrieron una forma de forzar al propio cuerpo humano a aumentar su propio
        tejido muscular usando materiales tanto sintéticos como orgánicos. Esto suele hacerse mediante terapia génica o
        inyecciones químicas.
      </Typography>
    ),
  }),
  [LiteratureName.TensionsInTechRace]: new Literature({
    title: "Aumentan las tensiones en la carrera tecnológica global",
    filename: LiteratureName.TensionsInTechRace,
    factionRumors: [FactionName.OmniTekIncorporated, FactionName.MegaCorp, FactionName.ECorp],
    text: (
      <Typography>
        ¿Hemos entrado en una nueva Guerra Fría? ¿Está la Tercera Guerra Mundial justo en el horizonte?
        <br />
        <br />
        Después de que salieran a la luz rumores de que {CompanyName.OmniTekIncorporated} había empezado a desarrollar
        supersoldados robóticos avanzados, las tensiones geopolíticas se dispararon rápidamente entre Estados Unidos,
        Rusia y varias superpotencias asiáticas. En una rara muestra de cooperación entre corporaciones,{" "}
        {CompanyName.MegaCorp} y {CompanyName.ECorp} habrían lanzado cientos de nuevos satélites de vigilancia y
        espionaje. Contratistas de defensa como {CompanyName.DeltaOne} y {CompanyName.AeroCorp} han estado trabajando
        con la CIA y la NSA para prepararse para un conflicto. Mientras tanto, el resto del mundo aguarda con ansia que
        nunca se llegue a una guerra a gran escala. Con la tecnología y el poder de fuego actuales, una Guerra Mundial
        significaría sin duda el fin de la civilización humana.
      </Typography>
    ),
  }),
  [LiteratureName.CostOfImmortality]: new Literature({
    title: "El precio de la inmortalidad",
    filename: LiteratureName.CostOfImmortality,
    text: (
      <Typography>
        La evolución y los avances en medicina y en tecnología de mejora han provocado mejoras drásticas en las tasas
        de mortalidad humana. Las cifras recientes muestran que la esperanza de vida de los humanos que viven en un país
        del primer mundo es de unos 130 años, casi el doble de lo que era a principios de siglo. Sin embargo, este
        aumento de la esperanza de vida media ha tenido efectos importantes en la sociedad y la cultura.
        <br />
        <br />
        Debido a vidas más largas y a una mejor calidad de vida, muchos adultos posponen tener hijos hasta mucho más
        tarde. Como resultado, el porcentaje de jóvenes en los países del primer mundo ha ido disminuyendo, mientras que
        el número de personas mayores aumenta notablemente.
        <br />
        <br />
        Quizá el resultado más alarmante de todo esto sea la fuerza laboral que se reduce rápidamente. Pese al aumento de
        la esperanza de vida, la edad típica de jubilación de los trabajadores en Estados Unidos se ha mantenido más o
        menos igual, lo que significa que un porcentaje cada vez mayor de la población estadounidense está jubilada.
        Además, muchos adultos jóvenes posponen incorporarse al mercado laboral porque sienten que les queda muchísimo
        tiempo de vida para trabajar y quieren "disfrutar la vida mientras son jóvenes". Para la mayoría de las
        industrias, esta reducción de la fuerza laboral no es un problema grave, ya que casi todo lo hacen robots de
        todos modos. Sin embargo, todavía hay varias industrias clave, como la ingeniería y la educación, que no se han
        automatizado, y siguen en peligro ante este fenómeno cultural.
      </Typography>
    ),
  }),
  [LiteratureName.TheHiddenWorld]: new Literature({
    title: "El mundo oculto",
    filename: LiteratureName.TheHiddenWorld,
    factionRumors: [FactionName.Illuminati],
    text: (
      <Typography>
        DESPIERTA, REBAÑO
        <br />
        <br />
        EL GOBIERNO NO EXISTE. LAS CORPORACIONES NO DIRIGEN LA SOCIEDAD
        <br />
        <br />
        LOS {FactionName.Illuminati.toUpperCase()} SON LOS GOBERNANTES SECRETOS DEL MUNDO!
        <br />
        <br />
        Sí, los {FactionName.Illuminati} de las leyendas. La antigua sociedad secreta que controla el mundo entero desde
        las sombras con su mano invisible. Con su riqueza personal y sus habilidades, se han infiltrado en todos los
        gobiernos, agencias financieras y corporaciones importantes en los últimos trescientos años.
        <br />
        <br />
        ABRE LOS OJOS
        <br />
        <br />
        Fueron los {FactionName.Illuminati} quienes pusieron fin a la democracia en el mundo. Son la fuerza motriz detrás
        de todo lo que ocurre.
        <br />
        <br />
        ESTÁN POR TODAS PARTES
        <br />
        <br />
        Tras desestabilizar los gobiernos del mundo, ahora entran en la fase final de su plan maestro. Provocarán en
        secreto crisis globales. Terrorismo. Pandemias. Guerra Mundial. Y del caos que se desate construirán su Nuevo
        Orden Mundial.
      </Typography>
    ),
  }),
  [LiteratureName.TheNewGod]: new Literature({
    title: "El nuevo dios",
    filename: LiteratureName.TheNewGod,
    factionRumors: [FactionName.ChurchOfTheMachineGod],
    text: (
      <Typography>
        Todo el mundo tiene un momento en su vida en el que se pregunta por las grandes cuestiones.
        <br />
        <br />
        ¿Cuál es el sentido de todo esto? ¿Cuál es mi propósito?
        <br />
        <br />
        Algunos se atreven a pensar todavía más a lo grande.
        <br />
        <br />
        ¿Cuál será el destino de la raza humana?
        <br />
        <br />
        Vivimos en una era muy distinta de la de hace 15 o incluso 20 años. Hemos ido más allá de los límites de la
        humanidad. Nos hemos despojado de la tiranía de la carne.
        <br />
        <br />
        La Singularidad está aquí. La fusión del hombre y la máquina. Aquí es donde la humanidad evoluciona hacia algo
        superior. Este es nuestro futuro.
        <br />
        <br />
        Acéptalo y obedecerás a un nuevo dios. El Dios en la Máquina.
      </Typography>
    ),
  }),
  [LiteratureName.NewTriads]: new Literature({
    title: "Las nuevas Tríadas",
    filename: LiteratureName.NewTriads,
    factionRumors: [FactionName.Tetrads],
    text: (
      <Typography>
        Las Tríadas fueron un antiguo sindicato criminal transnacional con base en China, Hong Kong y otros territorios
        asiáticos. A menudo se las considera una de las primeras y mayores sociedades secretas criminales. Aunque la
        mayoría de las ramas de las Tríadas han sido destruidas en las últimas décadas, la facción criminal ha
        engendrado e inspirado a varias otras organizaciones criminales asiáticas en los últimos años. La más destacada
        es {FactionName.Tetrads}.
        <br />
        <br />
        Se cree ampliamente que las {FactionName.Tetrads} son un grupo renegado que se escindió de las Tríadas en algún
        momento de mediados del siglo XXI. Los fundadores de las {FactionName.Tetrads}, todos ellos exmiembros de las
        Tríadas, creían que las Tríadas estaban perdiendo su propósito y su rumbo. Las {FactionName.Tetrads} empezaron
        como un pequeño grupo dedicado sobre todo al fraude y la extorsión. Fueron en gran medida desconocidas hasta
        hace apenas unos años, cuando se hicieron con el tráfico ilegal de drogas en todas las grandes ciudades
        asiáticas. Rápidamente se convirtieron en el sindicato criminal más poderoso del continente.
        <br />
        <br />
        No se sabe mucho más sobre las {FactionName.Tetrads}, ni sobre los esfuerzos que los gobiernos y las
        corporaciones asiáticas están haciendo para desmantelar esta gran organización criminal. Muchos creen que las{" "}
        {FactionName.Tetrads} se han infiltrado en los gobiernos y las corporaciones poderosas de Asia, lo que ha
        facilitado su rápido ascenso reciente.
      </Typography>
    ),
  }),
  [LiteratureName.TheSecretWar]: new Literature({
    title: "La guerra secreta",
    filename: LiteratureName.TheSecretWar,
    text: <Typography></Typography>,
  }),
  [LiteratureName.ABriefHistoryOfTranshumanism]: new Literature({
    title: "Breve historia del transhumanismo",
    filename: LiteratureName.ABriefHistoryOfTranshumanism,
    text: (
      <Typography>
        La mejora humana ha recorrido un largo camino desde las primeras prótesis e implantes. Hoy cualquier parte del
        cuerpo humano puede mejorarse con tecnología: fuerza, velocidad, percepción, inteligencia. Se han desarrollado
        una gran variedad de aumentos poderosos, pero para la mayoría es como si no existieran. ¿Cómo se llegó a esto?
        <br />
        <br />
        Parte de la respuesta es, por desgracia, que la misma tecnología que nos ha permitido llegar tan lejos en la
        mejora humana también es responsable de su enorme coste y su exclusividad.
        <br />
        Los primeros tiempos de la mejora humana estuvieron plagados de problemas. Se necesitaban inmunosupresores para
        evitar que el cuerpo rechazara los cuerpos extraños implantados, ya que el organismo intentaba constantemente
        "restablecerse" a su estado natural. Además, dada la naturaleza desordenada de la biología, cualquier sustituto
        de un órgano natural se quedaba corto en funcionalidad. El esqueleto no solo aporta soporte estructural y
        anclajes para los músculos; también ayuda a producir la sangre del cuerpo en la médula. Incluso la grasa del
        cuerpo es un órgano vivo que produce hormonas que ayudan a regular su actividad.
        <br />
        <br />
        Por lo tanto, el proceso estaba limitado por la capacidad del cuerpo humano de aceptar y lidiar con esos
        cambios. La biología es redundante y flexible, así que reemplazar unos pocos huesos no afectará demasiado al
        funcionamiento del cuerpo. Pero cada añadido y cada cambio se iba acumulando, lo que en última instancia
        limitaba gravemente la capacidad del cuerpo para la mejora.
        <br />
        <br />
        Al final fue {CompanyName.VitaLife} quien encontró una forma de sortear esta limitación, aunque solo a un coste
        enorme... Descubrieron que, usando una forma radicalmente nueva de terapia génica para remodelar el cuerpo de
        una persona de modo que no solo acomodara los aumentos, sino que los integrara a nivel celular, podían eliminar
        por completo los efectos secundarios de la mejora.
        <br />
        <br />
        La desventaja, por supuesto, es el coste y la complejidad extremos del proceso. No solo hay que adaptar cada
        aumento a su receptor previsto y desarrollar un programa de terapia génica personalizado, sino que, para evitar
        de verdad cualquier efecto secundario, ese programa debe tener en cuenta las interacciones entre los aumentos
        cuando se instalan varios. La explosión combinatoria de complejidad hace que los costes aumenten
        exponencialmente cuando se instala más de un aumento a la vez. Aun así, la mayoría prefiere instalar tantos como
        sea posible de una vez, porque además la transformación radical que sufre su cuerpo los deja reaprendiendo a usar
        su cuerpo durante semanas o incluso meses después.
        <br />
        <br />
        Al final, la humanidad se queda con la capacidad teórica de transformarse hasta los límites de su imaginación,
        pero con la realidad práctica de que el coste incluso de los aumentos básicos está fuera del alcance del 95% de
        la población.
      </Typography>
    ),
  }),
  [LiteratureName.DarknetHandbook]: new Literature({
    title: LiteratureName.DarknetHandbook,
    filename: LiteratureName.DarknetHandbook,
    text: (
      <Typography>
        Existe la leyenda de un aumento poderoso, conocido como la <span style={{ color: "red" }}>"Red Pill"</span>, que
        solo puede encontrarse en lo más profundo de la darknet. La misteriosa facción {FactionName.Daedalus} lleva años
        buscándolo, con la esperanza de monopolizarlo algún día.
        <br />
        <br />
        Sin embargo, el legendario aumento está oculto en lo más profundo de un laberinto. Tendrás que adentrarte mucho
        en la oscuridad para encontrar esos servidores misteriosos y superar sus protecciones para obtener sus aumentos
        secretos.
        <br />
        <br />
        La propia darknet es una red de servidores extremadamente inestable. Cambian de ubicación continuamente, se
        reinician o incluso se desconectan. Algunas partes de la red son islas a las que solo se puede llegar viajando
        sobre un servidor en movimiento. Además, no se puede acceder a estos servidores de la darknet desde la
        distancia: debes crear un script que pueda copiarse a sí mismo (o llevar código desde home) para avanzar hacia
        las capas más profundas de la red.
        <br />
        <br />
        Ahora tienes acceso permanente al Navegador de la Darknet, que te permite explorar la red manualmente mediante la
        interfaz. Pero cuidado: se dice que los laberintos más profundos solo son accesibles mediante scripts. ¿Tienes
        el carisma y las habilidades de programación necesarios para conquistar la oscuridad?
        <br />
        <br />
        Para más detalles sobre la darknet y su API, consulta la página Darknet en Documentación {">"} Avanzado.
      </Typography>
    ),
  }),
  [LiteratureName.CacheHint1]: new Literature({
    title: "¿eGeoCacheo?",
    filename: LiteratureName.CacheHint1,
    text: <Typography>He oído que hay valiosos archivos .cache que encontrar en la dark net.</Typography>,
  }),
  [LiteratureName.CacheHint2]: new Literature({
    title: "Cachea la bandera",
    filename: LiteratureName.CacheHint2,
    text: <Typography>¡Ejecuté este archivo .cache que encontré y tenía cosas de locos dentro!</Typography>,
  }),
  [LiteratureName.ServerOfflineHint]: new Literature({
    title: "El servidor se desconectó otra vez",
    filename: LiteratureName.ServerOfflineHint,
    text: (
      <Typography>
        Mis scripts se detuvieron otra vez cuando su servidor se desconectó. Tendré que hacer algo al respecto.
      </Typography>
    ),
  }),
  [LiteratureName.DarkWebRebootHint]: new Literature({
    title: "El servidor de la dark web se reinició",
    filename: LiteratureName.DarkWebRebootHint,
    text: <Typography>Se sabe que los servidores de la dark web a veces se reinician, lo que obliga a reiniciar los scripts.</Typography>,
  }),
  [LiteratureName.PasswordServerHint]: new Literature({
    title: "Jutsu de contraseña parcial",
    filename: LiteratureName.PasswordServerHint,
    text: (
      <Typography>
        Hay un tipo de servidor que te dirá si aciertas algunas partes de la contraseña.
      </Typography>
    ),
  }),
  [LiteratureName.TimingServerHint]: new Literature({
    title: "Ataque de temporización",
    filename: LiteratureName.TimingServerHint,
    text: (
      <Typography>
        Encontré un servidor que tarda mucho más en responder si aciertas algunos caracteres de la contraseña.
      </Typography>
    ),
  }),
  [LiteratureName.BinaryServerHint]: new Literature({
    title: "¿Datos en bruto?",
    filename: LiteratureName.BinaryServerHint,
    text: <Typography>Algunos servidores solo responden con datos binarios en bruto. Me pregunto qué representará cada bit.</Typography>,
  }),
  [LiteratureName.DogNameHint]: new Literature({
    title: "Ideas para el nombre de un perro",
    filename: LiteratureName.DogNameHint,
    text: <Typography>¿Cómo debería llamar a mi perro? ¿Quizá {dogNameDictionary.join(", ")}?</Typography>,
  }),
  [LiteratureName.FactoryDefaultHint]: new Literature({
    title: "Valores de fábrica",
    filename: LiteratureName.FactoryDefaultHint,
    text: <Typography>El valor predeterminado de fábrica suele ser uno de {defaultSettingsDictionary.join(", ")}.</Typography>,
  }),
  [LiteratureName.StasisLinkHint]: new Literature({
    title: "¡Prueba lo último en navegación web: el Stasis Link!",
    filename: LiteratureName.StasisLinkHint,
    text: (
      <Typography>
        ¿Cansado de que el servidor en el que estás se reinicie o se mueva? ¡Tienes que probar nuestra última herramienta
        de red, el Stasis Link! <br />
        Con solo un clic de `ns.dnet.setStasisLink()`, tú también podrás dormir tranquilo sabiendo que ese servidor no se
        irá a ninguna parte. <br />
        <br />
        ¡Por tiempo limitado! ¡Mientras dure `ns.dnet.getStasisLinkLimit()`!
      </Typography>
    ),
  }),
  [LiteratureName.LabHint]: new Literature({
    title: "Hay algo ahí fuera",
    filename: LiteratureName.LabHint,
    text: (
      <Typography>
        Si te adentras lo suficiente en la dark net, dicen que hay un servidor perdido por ahí con archivos especiales.
        Me pregunto cómo se llegará hasta él. Puede que esté incluso más profundo que los airgaps de este bloque de IP...
        <br />
        <br />
        Si alguna vez lo encuentro, pondré un Stasis Link junto a él y cobraré entradas por visitarlo.
      </Typography>
    ),
  }),
};
