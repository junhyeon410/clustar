// assets/icons/*.svg → src/components/icons/Icon*.tsx, Icon.tsx 생성
// 실행: npm run icons
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const srcDir = path.join(root, "assets/icons");
const outDir = path.join(root, "src/components/icons");

const toPascal = (name) =>
  name
    .split("-")
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join("");

// SVG 속성 → JSX 속성 (fill-rule → fillRule)
const toJsx = (markup) =>
  markup.replace(/ ([a-z]+)-([a-z]+)=/g, (_, a, b) => ` ${a}${b[0].toUpperCase()}${b.slice(1)}=`);

const names = fs
  .readdirSync(srcDir)
  .filter((file) => file.endsWith(".svg"))
  .map((file) => file.replace(/\.svg$/, ""))
  .sort();

for (const file of fs.readdirSync(outDir)) {
  if (/^Icon[A-Z].*\.tsx$/.test(file) && file !== "IconBase.tsx") {
    fs.rmSync(path.join(outDir, file));
  }
}

for (const name of names) {
  const svg = fs.readFileSync(path.join(srcDir, `${name}.svg`), "utf8");
  const body = svg
    .replace(/^[\s\S]*?<svg[^>]*>/, "")
    .replace(/<\/svg>\s*$/, "")
    .trim()
    .split("\n")
    .map((line) => `      ${toJsx(line.trim().replace(/\/>$/, " />"))}`)
    .join("\n");
  const component = `Icon${toPascal(name)}`;
  fs.writeFileSync(
    path.join(outDir, `${component}.tsx`),
    `// 자동 생성 파일 (scripts/build-icons.mjs). assets/icons/${name}.svg를 고치고 npm run icons
import { IconBase, type IconProps } from "./IconBase";

export function ${component}(props: IconProps) {
  return (
    <IconBase {...props}>
${body}
    </IconBase>
  );
}
`,
  );
}

const imports = names.map((name) => `import { Icon${toPascal(name)} } from "./Icon${toPascal(name)}";`);
const entries = names.map((name) => `  "${name}": Icon${toPascal(name)},`);

fs.writeFileSync(
  path.join(outDir, "Icon.tsx"),
  `// 자동 생성 파일 (scripts/build-icons.mjs)
import type { IconProps } from "./IconBase";
${imports.join("\n")}

export const icons = {
${entries.join("\n")}
};

export type IconName = keyof typeof icons;

export const iconNames = Object.keys(icons) as IconName[];

export function Icon({ name, ...props }: IconProps & { name: IconName }) {
  const Component = icons[name];
  return <Component {...props} />;
}
`,
);

console.log(`아이콘 ${names.length}개 생성`);
