// Each line break in the string is considered a key value pair seperated by a colon.
// One exception is line breaks for bullet lists.

// Acid number: 42 mg KOH/g ±5
// Density at 20°C': '0.825 g/ml ±0.01
// Available packaging:
// * 1L HDPE bottle
// * 10L HDPE drum

// Outputs object with key value pairs

export function toDefinitionObject(string: string): Record<string, string> {
  if (!string) {
    return {};
  }

  const lines = string
    .replace(/\r?\n\*\s/g, ';;;')
    .split(/\r?\n/)
    .filter((line) => !!line && line.includes(':'));

  const result: Record<string, string> = {};

  lines.forEach((line) => {
    const key = line.split(':')[0].trim();
    let value = line.split(':')[1].trim();

    if (value.includes(';;;')) {
      value = value
        .split(/;;;/g)
        .filter((x) => !!x)
        .join(', ');
    }

    result[key] = value;
  });

  return result;
}
