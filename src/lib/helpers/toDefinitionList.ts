// Each line break in the string is considered a key value pair seperated by a colon.
// One exception is line breaks for bullet lists.

// Acid number: 42 mg KOH/g ±5
// Density at 20°C': '0.825 g/ml ±0.01
// Available packaging:
// * 1L HDPE bottle
// * 10L HDPE drum

// Outputs HTML string

export function toDefinitionList(string: string) {
  if (!string) {
    return '<dl></dl>';
  }

  const lines = string
    .replace(/\r?\n\*\s/g, ';;;')
    .split(/\r?\n/)
    .filter((line) => !!line && line.includes(':'));

  let html = '';

  lines.forEach((line) => {
    const key = line.split(':')[0].trim();
    let value = line.split(':')[1].trim();

    if (value.includes(';;;')) {
      let list = '';
      value
        .split(/;;;/g)
        .filter((x) => !!x)
        .forEach((li) => {
          list += `<li>${li}</li>`;
        });
      value = `<ul>${list}</ul>`;
    }

    html = html + `<dt>${key}</dt><dd>${value}</dd>`;
  });

  html = `<dl>${html}</dl>`;

  return html;
}
