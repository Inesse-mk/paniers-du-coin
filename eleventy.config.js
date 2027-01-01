// Eleventy assemble les pages : il colle les morceaux de src/_includes
// et remplit les listes avec les fichiers de src/_data.
export default function (config) {
  // Ces dossiers sont copiés tels quels dans dist
  for (const dossier of ["images", "fonts", "js"]) {
    config.addPassthroughCopy(`src/${dossier}`);
  }

  return {
    dir: { input: "src", output: "dist" },
    htmlTemplateEngine: "njk",
  };
}
