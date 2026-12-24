const _0 = function(md){return(
md`# Week 3 Assignment

Please submit links for **all three tracks**.`
)};

const _4 = function(md,observable_instructions){return(
md`## D3

This weeks assignment is to take [this observable](https://observablehq.com/d/339a961a1c087e42?collection=@berkeleyvis/scratchbooks) and change the circle to have radius 50, and be centered in the SVG (hint: use the \`cx\` and \`cy\` attributes).

${observable_instructions}.`
)};

const _76 = function(html,width,height,d3)
{
  const svg = html`<svg viewBox="0 0 ${width} ${height}"></svg>`;

  const selSvg = d3.select(svg);

  selSvg
    .append("circle")
    .attr("r", 50)
    .attr("cx", width / 2)
    .attr("cy", height / 2)
    .attr("fill", "steelblue");

  return svg;
}
;

const _99 = function height(width){return(
width * 0.6
)};

const _101 = function(d3,width,height)
{
  const selSvg = d3.create("svg").attr("viewBox", [0, 0, width, height]);

  selSvg
    .append("circle")
    .attr("r", 50)
    .attr("cx", width / 2)
    .attr("cy", height / 2)
    .attr("fill", "firebrick");

  return selSvg.node();
}
;

const _103 = function d3(require){return(
require("d3-selection@2")
)};

const _9 = function(md,altair_instructions){return(
md`## Altair

This weeks assignment is to take [this notebook](https://drive.google.com/file/d/1ejWQ-6WM3HYrYSkyWMf9TrXh1220ICFU/view?usp=sharing) and change the dataset from \`cars\` to any other dataset in \`vega_datasets\` (see list [here](https://github.com/altair-viz/vega_datasets/tree/master/vega_datasets/_data)) and make a scatterplot.

${altair_instructions}`
)};

const _11 = async function(md,FileAttachment,tableau_instructions){return(
md`## Tableau

This weeks assignment starts with [this workbook](https://observablehq.com/d/5a54f49de003fc8e?collection=@berkeleyvis/scratchbooks). You can download that workbook from the embed in Observable: in the Observable notebook embed there is a download button in the bottom right (second button from the right): 

<img src="${await FileAttachment(
  "Screen Shot 2021-01-12 at 12@1.20.20 AM.png"
).url()}" width="240px">

Click the download button (circled) to download that workbook.

Group by city, sort by count, and color by year of the order date. It should look like this:

<figure>
  <img src="${await FileAttachment("tableau-assignment-3.png").url()}">
  <figcaption>Finished Tableau vis. Photo by Author</figcaption>
</figure>


${tableau_instructions}`
)};

const _48 = function(md,peer_review_instructions){return(
md`# Peer Review Prompts

- Does the D3 vis appear correct?
- What dataset was used for Altair?
- For any of the tracks, were there differences in how you completed the assignment? If so, what did you learn?

${peer_review_instructions}`
)};

const _53 = async (__variable) => {
const {observable_instructions, altair_instructions, tableau_instructions, peer_review_instructions} = await (import("observable:@berkeleyvis/how-to-submit-assignments").then((_) => {
  const module = __variable._module._runtime.module(_.default);
  const outputs = new Map(Array.from(__variable._outputs, (v) => [v._name, v]));
  outputs.get("observable_instructions")?.import("observable_instructions", module);
  outputs.get("altair_instructions")?.import("altair_instructions", module);
  outputs.get("tableau_instructions")?.import("tableau_instructions", module);
  outputs.get("peer_review_instructions")?.import("peer_review_instructions", module);
  return {};
}));

return {observable_instructions,altair_instructions,tableau_instructions,peer_review_instructions};
};

export default function define(runtime) {
  const main = runtime.module();
  const files = [
    {name: "Screen Shot 2021-01-12 at 12@1.20.20 AM.png", href: "./Screen Shot 2021-01-12 at 12@1.20.20 AM.png", mimeType: "image/png", lastModified: 1779003465350.869, size: 58738},
    {name: "tableau-assignment-3.png", href: "./tableau-assignment-3.png", mimeType: "image/png", lastModified: 1779003465350.869, size: 202607}
  ];
  main.builtin("FileAttachment", runtime.fileAttachments(files));
  main.define("cell 0", ["md"], _0);
  main.define("cell 4", ["md","observable_instructions"], _4);
  main.define("cell 76", ["html","width","height","d3"], _76);
  main.define("height", ["width"], _99);
  main.define("cell 101", ["d3","width","height"], _101);
  main.define("d3", ["require"], _103);
  main.define("cell 9", ["md","altair_instructions"], _9);
  main.define("cell 11", ["md","FileAttachment","tableau_instructions"], _11);
  main.define("cell 48", ["md","peer_review_instructions"], _48);
  main.define("cell 53", ["@variable"], _53);
  main.define("observable_instructions", ["cell 53"], (_) => _.observable_instructions);
  main.define("altair_instructions", ["cell 53"], (_) => _.altair_instructions);
  main.define("tableau_instructions", ["cell 53"], (_) => _.tableau_instructions);
  main.define("peer_review_instructions", ["cell 53"], (_) => _.peer_review_instructions);
  return main;
}
