const _0 = function(md){return(
md`# Week 4 Assignment

Please submit links for **all three tracks**. This is the _last_ week you will need to do all three: starting next week you can pick only one.`
)};

const _4 = function(md,observable_instructions){return(
md`## D3

This weeks assignment is to fork your completed Week 2 assignment with the players_20.csv data file, make a scatterplot using d3 selection + data bind, and encode one additional channel (it can be categorical or quantitative, e.g., color, shape, size of circles).

${observable_instructions}`
)};

const _103 = function data(FileAttachment){return(
FileAttachment("players_20.csv").csv()
)};

const _291 = function(html,width,height,d3,data)
{
  const target = html`<svg id="target" viewBox="0 0 ${width} ${height}">
</svg>`;

  const margin = { left: 60, right: 120, top: 40, bottom: 50 },
    iwidth = width - margin.left - margin.right,
    iheight = height - margin.top - margin.bottom;

  const svg = d3.select(target);

  const gDrawing = svg
    .append("g")
    .attr("transform", `translate(${margin.left}, ${margin.top})`);

  gDrawing
    .append("rect")
    .attr("width", width)
    .attr("height", iheight)
    .attr("fill", "#eee");

  const x = d3
    .scaleLinear()
    .domain([0, d3.max(data, (d) => d.height_cm)])
    .range([0, iwidth])
    .nice();

  const y = d3
    .scaleLinear()
    .domain([0, d3.max(data, (d) => d.weight_kg)])
    .range([iheight, 0])
    .nice();

  const color = d3.scaleOrdinal(d3.schemeAccent);

  gDrawing
    .append("g")
    .attr("class", "x--axis")
    .attr("transform", `translate(0, ${iheight})`)
    .call(d3.axisBottom(x));

  gDrawing.append("g").attr("class", "y--axis").call(d3.axisLeft(y));

  const circles = gDrawing
    .selectAll("circle")
    .data(data)
    .join("circle")
    .attr("cx", (d) => x(d.height_cm))
    .attr("cy", (d) => y(d.weight_kg))
    .attr("r", 5)
    .attr("fill", (d) => color(d.nationality));

  gDrawing
    .append("text")
    .attr("x", iwidth / 2)
    .attr("y", iheight + 40)
    .attr("text-anchor", "middle")
    .style("font-family", "Times New Roman")
    .style("font-size", "12px")
    .text("Height (cm)");

  gDrawing
    .append("text")
    .attr("transform", "rotate(-90)")
    .attr("x", -iheight / 2)
    .attr("y", -35)
    .attr("text-anchor", "middle")
    .style("font-family", "Times New Roman")
    .style("font-size", "12px")
    .text("Weight (kg)");

  gDrawing
    .append("text")
    .attr("x", iwidth / 2)
    .attr("y", -15)
    .attr("text-anchor", "middle")
    .style("font-family", "Times New Roman")
    .style("font-size", "16px")
    .text("Player Height Compared to Weight by Nationality");

  return target;
}
;

const _218 = function height(width){return(
width * 0.5
)};

const _220 = function d3(require){return(
require("d3@6")
)};

const _224 = function attrs(data){return(
Object.keys(data[0])
)};

const _226 = function quants(attrs,data){return(
attrs.filter(
  (a) => typeof Number(data[0][a]) === "number" && !isNaN(data[0][a])
)
)};

const _238 = function categoricals(attrs,data){return(
attrs.filter((a) => isNaN(data[0][a]))
)};

const _244 = (md) => {
return (
md`Note: Asked Microsoft Copilot "How to convert numerical strings to numerical values and separate the categorical values from the numerical strings and add titles and axes labels.`
)
};

const _9 = function(md,altair_instructions){return(
md`## Altair

This week's assignment is to make a copy of your completed Week 2 assignment with the players_20.csv data file, make a scatterplot, and encode one additional channel (it can be categorical or quantitative, e.g., color, shape, size of circles).

${altair_instructions}`
)};

const _11 = function(md,tableau_instructions){return(
md`## Tableau

This weeks assignment is to copy your completed Week 2 assignment with the players_20.csv data file, make a scatterplot, and encode one additional channel (it can be categorical or quantitative, e.g., color, shape, size of circles).

${tableau_instructions}`
)};

const _53 = function(md,peer_review_instructions){return(
md`# Peer Review Prompts

- Which additional encoding was used for scatter plot?
- Did the choice of variables on x and y make sense to include 0 in the domain? Why or why not?
- Did you learn anything suprising or insightful by viewing the charts? If not, what could be done to close the loop from visualization to insight?

${peer_review_instructions}`
)};

const _90 = async (__variable) => {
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
    {name: "players_20.csv", href: "./players_20.csv", mimeType: "text/csv", lastModified: 1779502462974.954, size: 8945067}
  ];
  main.builtin("FileAttachment", runtime.fileAttachments(files));
  main.define("cell 0", ["md"], _0);
  main.define("cell 4", ["md","observable_instructions"], _4);
  main.define("data", ["FileAttachment"], _103);
  main.define("cell 291", ["html","width","height","d3","data"], _291);
  main.define("height", ["width"], _218);
  main.define("d3", ["require"], _220);
  main.define("attrs", ["data"], _224);
  main.define("quants", ["attrs","data"], _226);
  main.define("categoricals", ["attrs","data"], _238);
  main.define("cell 244", ["md"], _244);
  main.define("cell 9", ["md","altair_instructions"], _9);
  main.define("cell 11", ["md","tableau_instructions"], _11);
  main.define("cell 53", ["md","peer_review_instructions"], _53);
  main.define("cell 90", ["@variable"], _90);
  main.define("observable_instructions", ["cell 90"], (_) => _.observable_instructions);
  main.define("altair_instructions", ["cell 90"], (_) => _.altair_instructions);
  main.define("tableau_instructions", ["cell 90"], (_) => _.tableau_instructions);
  main.define("peer_review_instructions", ["cell 90"], (_) => _.peer_review_instructions);
  return main;
}
