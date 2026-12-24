const _0 = function(md){return(
md`# Week 2 Assignment

Please complete and submit links to bCourses for **each of the three tracks**.

For \`D3\` and \`Altair\` sections, we want you to focus on getting familiar with reading and aggregating the data using the APIs. 
You are welcome to create visualizations, but it is only required for the \`Tableau\` section.`
)};

const _4 = function(md,observable_instructions){return(
md`## D3

This weeks assignment is to take the attached dataset here (click on the pin on the right nav in Observable to see the data), **(1) group by nationality, then (2) count the number of players and, separately, the average age**. You can fork this notebook and work here directly.

### Instructions for submitting

${observable_instructions}.

File attachment code, so it will come with the fork:`
)};

const _103 = function data(FileAttachment){return(
FileAttachment("players_20.csv").csv()
)};

const _193 = function datagn(d3,data){return(
Array.from(
  d3.rollup(
    data,
    (v) => ({
      count: v.length,
      avgAge: d3.mean(v, (d) => d.age)
    }),
    (d) => d.nationality
  ),
  ([nationality, stats]) => ({
    nationality,
    count: stats.count,
    avgAge: stats.avgAge
  })
)
)};

const _217 = async (__variable) => {
const {Table} = await (import("observable:@observablehq/inputs").then((_) => {
  const module = __variable._module._runtime.module(_.default);
  const outputs = new Map(Array.from(__variable._outputs, (v) => [v._name, v]));
  outputs.get("Table")?.import("Table", module);
  return {};
}));

return {Table};
};

const _219 = function(Table,datagn){return(
Table(datagn)
)};

const _227 = (md) => {
return (
md`D3 Note:
Completed with the help of Microsoft Copulot, asking "In D3 using JavaScript, show me how to group a dataset by a specific column and perform aggregations based on that column and display the output as a table."`
)
};

const _9 = function(md,altair_instructions){return(
md`## Altair

This weeks assignment is to take the dataset attached above, and using Pandas group by nationality, count the number of players and average age. Submit the link to the Google Collaboratory notebook.
[Here is a notebook to start from](https://drive.google.com/file/d/1QsxyyGwNOlPNr7i4sVtEki813lqju7a_/view?usp=sharing).

You can upload the data (you downloaded from Observable) to your Google Collab workspace by running:

\`\`\`
from google.colab import files
files.upload()
\`\`\`

which will prompt you to upload the data file to your workspace. You can then read in the file:

\`\`\`
df = pd.read_csv("/content/players_20.csv")
df.head()
\`\`\`

The data goes away when the runtime shuts down, but the plots should still be there from altair.

${altair_instructions}`
)};

const _11 = function(md,tableau_instructions){return(
md`## Tableau

This weeks assignment is to take the dataset attached above, and show a table of counts of players by nationality along with average age. Submit the Tableau Public or Observable link to your vis (you can embed Tableau Public into Observable [like this](https://observablehq.com/d/5a54f49de003fc8e?collection=@berkeleyvis/scratchbooks)).

${tableau_instructions}`
)};

const _53 = function(md,peer_review_instructions){return(
md`# Peer Review Prompts

Just one question prompt this week:

- Does the aggregation in each tool appear correct?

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
    {name: "players_20.csv", href: "./players_20.csv", mimeType: "text/csv", lastModified: 1778166945194.062, size: 8945067},
    {name: "Week2AssignmentTableau.png", href: "./Week2AssignmentTableau.png", mimeType: "image/png", lastModified: 1778436873359.035, size: 626055}
  ];
  main.builtin("FileAttachment", runtime.fileAttachments(files));
  main.define("cell 0", ["md"], _0);
  main.define("cell 4", ["md","observable_instructions"], _4);
  main.define("data", ["FileAttachment"], _103);
  main.define("datagn", ["d3","data"], _193);
  main.define("cell 217", ["@variable"], _217);
  main.define("Table", ["cell 217"], (_) => _.Table);
  main.define("cell 219", ["Table","datagn"], _219);
  main.define("cell 227", ["md"], _227);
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
