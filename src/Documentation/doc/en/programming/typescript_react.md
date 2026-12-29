# Cómo usar TypeScript y React en el juego

Bitburner admite TypeScript y React de forma nativa.

Puedes escribir scripts de TypeScript en archivos `.ts` y usar la sintaxis JSX dentro de archivos `.jsx` y `.tsx`. Puedes ejecutarlos con el CLI `run` como si fueran archivos JS normales. Por ejemplo, puedes ejecutar el archivo `timer.tsx` de la siguiente sección ejecutando `run timer.tsx` en la pestaña de terminal.

## Ejemplo

Usa `ns.printRaw` y `ns.tprintRaw` para renderizar elementos de React en los registros y en la terminal.

```tsx
// timer.tsx
function Timer() {
  const [seconds, setSeconds] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((seconds) => seconds + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return <div>Seconds: {seconds}</div>;
}

export async function main(ns: NS) {
  ns.ui.openTail();
  ns.printRaw(<Timer />);
  await ns.asleep(10000);
}
```
