#!/usr/bin/env node
/**
 * Genera un hash PBKDF2-SHA256 compatible con src/lib/auth.ts.
 *
 * Uso:
 *   npm run hash-password -- "MiClaveSegura"
 *   npm run hash-password            (pide la clave por consola, sin mostrarla)
 *   echo "MiClaveSegura" | npm run hash-password
 *
 * Formato de salida: pbkdf2-sha256$<iteraciones>$<salt>$<hash> (base64url).
 * Pega el resultado en ADMIN_PASSWORD_HASH, CLIENT_PASSWORD_HASH o CLIENT_USERS.
 */
import { pbkdf2Sync, randomBytes } from "node:crypto";
import { stdin, stdout } from "node:process";

const ITERATIONS = 210_000;
const KEY_BYTES = 32;
const SALT_BYTES = 16;

function base64Url(buffer) {
  return buffer.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function hash(password) {
  const salt = randomBytes(SALT_BYTES);
  const derived = pbkdf2Sync(password, salt, ITERATIONS, KEY_BYTES, "sha256");
  return `pbkdf2-sha256$${ITERATIONS}$${base64Url(salt)}$${base64Url(derived)}`;
}

function readStdin() {
  return new Promise((resolve, reject) => {
    let data = "";
    stdin.setEncoding("utf8");
    stdin.on("data", (chunk) => {
      data += chunk;
    });
    stdin.on("end", () => resolve(data.replace(/\r?\n$/, "")));
    stdin.on("error", reject);
  });
}

function promptHidden(question) {
  return new Promise((resolve, reject) => {
    if (!stdin.isTTY || typeof stdin.setRawMode !== "function") {
      readStdin().then(resolve, reject);
      return;
    }
    stdout.write(question);
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");
    let value = "";
    const finish = (error) => {
      stdin.setRawMode(false);
      stdin.pause();
      stdin.removeListener("data", onData);
      stdout.write("\n");
      if (error) reject(error);
      else resolve(value);
    };
    const onData = (chunk) => {
      for (const char of chunk) {
        if (char === "\u0003") return finish(new Error("Cancelado."));
        if (char === "\r" || char === "\n") return finish();
        if (char === "\u007f" || char === "\b") {
          value = value.slice(0, -1);
          continue;
        }
        if (char >= " ") value += char;
      }
    };
    stdin.on("data", onData);
  });
}

async function main() {
  const args = process.argv.slice(2);
  let password = args.join(" ");
  if (!password) {
    if (stdin.isTTY) password = await promptHidden("Contraseña a hashear (no se mostrará): ");
    else password = await readStdin();
  }
  if (!password) {
    console.error("Error: debes indicar una contraseña no vacía.");
    console.error('Ejemplo: npm run hash-password -- "MiClaveSegura"');
    process.exit(1);
  }
  const result = hash(password);
  console.log(result);
  console.error(`\nLongitud de la contraseña: ${password.length} caracteres.`);
  console.error("Copia el hash en ADMIN_PASSWORD_HASH / CLIENT_PASSWORD_HASH (no guardes la contraseña en el repo).");
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
