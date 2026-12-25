// Coloca o HTML do React dentro do index.html final.
// Assim o conteúdo aparece antes do JavaScript carregar e buscadores conseguem ler.
import { readFile, writeFile, rm } from "node:fs/promises";
import { render } from "../.ssr/entry-server.js";

const file = new URL("../dist/index.html", import.meta.url);
const html = await readFile(file, "utf8");
if (!html.includes("<!--app-->")) throw new Error("Marcador <!--app--> não encontrado");

// O servidor escreve "/assets/..."; aqui vira caminho relativo, igual ao resto do build.
const app = render().replaceAll('src="/assets/', 'src="./assets/');
await writeFile(file, html.replace("<!--app-->", app));
await writeFile(new URL("../dist/.nojekyll", import.meta.url), "");
await rm(new URL("../.ssr", import.meta.url), { recursive: true });
console.log("HTML pronto em dist/index.html");
