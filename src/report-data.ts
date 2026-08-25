export type Chapter = {
  id: string
  slug: string
  eyebrow: string
  title: string
  summary: string
  body: string[]
  reading_minutes: number
  tags: string[]
}

export type Figure = {
  id: string
  chapter_id: string
  title: string
  metric: string
  unit: string
  data: { label: string; value: number; secondary?: number }[]
  source: string
  sourceUrl: string
  confidence: "Historical observation" | "Measured trend" | "Model assumption" | "Forward projection"
}

export const chapters: Chapter[] = [
  { id: "cost", slug: "cost", eyebrow: "01 / CAPITAL", title: "Industrialization made things cheaper by making systems bigger.", summary: "The first industrial revolution was a coordination breakthrough: capital, energy, standards, and repeatable production formed a flywheel.", body: ["The thesis begins with a simple distinction: invention creates possibility, but industrialization creates availability. A machine becomes historically important when its design can be reproduced, financed, staffed, maintained, and sold across many sites.", "Today, the same compression is moving into the factory itself. Modular plants, software-defined controls, and pre-qualified components turn one successful deployment into a template. The unit of progress is no longer a single breakthrough; it is the second, tenth, and hundredth copy."], reading_minutes: 7, tags: ["capital", "learning curves", "industrial systems"] },
  { id: "terraform", slug: "terraform", eyebrow: "02 / MOLECULES", title: "Terraform Industries is a case study in making fuel like software.", summary: "A novel pathway couples cheap electricity, water, and captured carbon into hydrocarbons that can be made near demand instead of extracted from a finite basin.", body: ["Terraform Industries is useful to this thesis because it treats molecules as manufacturable infrastructure. Its solar-to-fuel concept uses electrolysis and thermochemical processing to create syngas and synthetic natural gas from inputs that can be sourced almost anywhere electricity is abundant.", "The important idea is not a single company forecast. It is the architecture: small modules, standardized balance-of-plant, colocated production, and a pathway that can improve through factory learning. If the process works at scale, fuel supply becomes less like discovering a field and more like adding capacity."], reading_minutes: 8, tags: ["Terraform Industries", "hydrogen", "e-fuels"] },
  { id: "time", slug: "time", eyebrow: "03 / VELOCITY", title: "The timeline is compressing.", summary: "Factories, software, and standardized components are turning decades of build-out into a sequence of replicable deployments.", body: ["Deployment time is a hidden price. Interest during construction, permitting risk, custom engineering, and supply-chain uncertainty all compound before a productive asset earns its first dollar.", "A repeatable design changes the distribution of outcomes. The best project may not become dramatically faster; the median project becomes less surprising. That is the industrial advantage of templates, factory acceptance testing, and common interfaces."], reading_minutes: 6, tags: ["deployment", "modularity", "permitting"] },
  { id: "batteries", slug: "batteries", eyebrow: "04 / STORAGE", title: "Sodium-ion batteries widen the map of electrification.", summary: "Sodium-ion chemistry trades some energy density for abundant inputs, cold-weather performance, and a supply chain that does not depend on lithium alone.", body: ["Sodium-ion is not a universal replacement for every lithium-ion application. It is a portfolio chemistry: attractive where cost, safety, cycle life, and material abundance matter more than maximum range or weight.", "The strategic implication is optionality. A second battery family can unlock stationary storage, short-range mobility, and resilient supply chains while lithium chemistries continue to serve high-density use cases. More chemistries mean more specialized factories and more chances for learning-by-doing."], reading_minutes: 8, tags: ["sodium-ion", "lithium-ion", "storage"] },
  { id: "robotics", slug: "robotics", eyebrow: "05 / LABOR", title: "Automation changes the shape of labor before it changes the number of jobs.", summary: "Robotics moves work from scarce, variable tasks toward measured, repeatable flows—and raises the ceiling on output per worker.", body: ["A robot is not a substitute for a whole worker. It is a new allocation of attention. The highest-value deployments remove dangerous, repetitive, or precision-constrained steps while people handle exception management, maintenance, design, and system supervision.", "This changes the labor bottleneck. The scarce resource becomes integration skill: people who can instrument a line, debug a control loop, and redesign a process around machine capability. Productivity rises when the operating model changes with the hardware."], reading_minutes: 7, tags: ["robotics", "labor", "throughput"] },
  { id: "energy", slug: "energy", eyebrow: "06 / ENERGY", title: "Cheap energy is the condition beneath every scale curve.", summary: "Solar learning rates, storage, and grid expansion are making energy infrastructure more modular, distributed, and easier to finance.", body: ["Energy is both an input and a constraint on every physical ambition. Falling module prices matter because they make more locations economically legible, but generation is only one layer: transmission, firming, interconnection, and land remain part of the delivered system.", "The industrial opportunity is to design around abundance where it exists. Electrofuels, desalination, data centers, and materials processing can become flexible loads that follow low-cost electricity instead of assuming every site must look like a legacy grid."], reading_minutes: 7, tags: ["solar", "storage", "grids"] },
  { id: "scale", slug: "scale", eyebrow: "07 / OUTPUT", title: "If capacity compounds, productivity follows.", summary: "The upside case is not magic GDP growth. It is a stack of measured learning curves that must clear their constraints together.", body: ["The output case depends on complements. Automation without power is idle capacity. Power without factories is stranded potential. Factories without trained operators are expensive shells. The thesis therefore treats industrialization as a coupled system rather than a collection of independent forecasts.", "The result is a range, not a promise: a world where more of the built environment is reproducible, inspectable, and upgradeable. The question is whether institutions can move at the speed of the assets they are learning to build."], reading_minutes: 8, tags: ["output", "productivity", "scenarios"] },
]

export const figures: Figure[] = [
  { id: "pv-cost", chapter_id: "energy", title: "Solar module price, 1976–2023", metric: "99%", unit: "decline", confidence: "Measured trend", source: "Our World in Data / IRENA", sourceUrl: "https://ourworldindata.org/grapher/solar-pv-prices", data: [{label:"1976",value:100},{label:"1990",value:38},{label:"2005",value:12},{label:"2015",value:3},{label:"2023",value:1}] },
  { id: "robotics", chapter_id: "robotics", title: "Industrial robots per 10,000 manufacturing workers", metric: "1,012", unit: "Korea, 2022", confidence: "Historical observation", source: "International Federation of Robotics", sourceUrl: "https://ifr.org/ifr-press-releases/news/world-robotics-2023-report-asia-ahead-of-europe-and-the-americas", data: [{label:"World",value:151},{label:"US",value:285},{label:"Germany",value:415},{label:"Japan",value:399},{label:"Korea",value:1012}] },
  { id: "capacity", chapter_id: "scale", title: "Global renewable capacity additions", metric: "473", unit: "GW added in 2023", confidence: "Historical observation", source: "International Energy Agency", sourceUrl: "https://www.iea.org/reports/renewables-2023", data: [{label:"2015",value:154},{label:"2017",value:178},{label:"2019",value:184},{label:"2021",value:295},{label:"2023",value:473}] },
  { id: "build-time", chapter_id: "time", title: "Illustrative deployment cycle", metric: "4×", unit: "faster with repeatability", confidence: "Model assumption", source: "Scenario model; see methodology", sourceUrl: "#methodology", data: [{label:"Bespoke",value:100},{label:"Standardized",value:58},{label:"Modular",value:34},{label:"Factory",value:25}] },
  { id: "battery", chapter_id: "batteries", title: "Indicative chemistry trade-offs", metric: "160", unit: "Wh/kg lithium-ion benchmark", confidence: "Model assumption", source: "IEA / chemistry literature synthesis", sourceUrl: "https://www.iea.org/reports/global-ev-outlook-2024", data: [{label:"LFP",value:160,secondary:100},{label:"NMC",value:220,secondary:65},{label:"Sodium",value:140,secondary:95},{label:"Lead-acid",value:40,secondary:80}] },
  { id: "terraform", chapter_id: "terraform", title: "Synthetic fuel system inputs", metric: "3", unit: "core feedstocks", confidence: "Model assumption", source: "Terraform Industries public technical materials", sourceUrl: "https://terraformindustries.com", data: [{label:"Electricity",value:100},{label:"Water",value:58},{label:"CO₂",value:42},{label:"Heat",value:28}] },
]

export const timeline = [
  ["1760s", "Mechanization", "Steam, power transmission, and interchangeable production begin the first compression."],
  ["1913", "The moving line", "Ford’s assembly line turns a complex product into a repeatable sequence."],
  ["1970s", "Solar learning", "Commercial photovoltaics start a long cost decline through cumulative deployment."],
  ["2020s", "Modular industry", "Factories, robotics, storage, and software converge into replicable systems."],
  ["2040", "The test", "The thesis asks whether output can compound faster than institutional friction."],
] as const

export const glossary = [["Industrial capital", "Machines, buildings, infrastructure, and systems that make future output possible."], ["Learning curve", "The observed relationship between cumulative production and falling unit cost."], ["Sodium-ion", "A rechargeable battery chemistry using sodium-based cathode and electrolyte materials."], ["E-fuel", "A synthetic fuel made using electricity-derived hydrogen and a carbon source."], ["Capacity factor", "Actual output divided by the maximum possible output over a period."], ["Productivity", "Output produced per unit of labor, capital, or another input."], ["GDP", "The market value of final goods and services produced in an economy."]] as const

export const scenarios = [
  { name: "Conservative", automation: 0.8, energy: 1.2, productivity: 1.1, output: 1.6 },
  { name: "Baseline", automation: 1, energy: 1, productivity: 1, output: 2.4 },
  { name: "Accelerated", automation: 1.35, energy: 0.72, productivity: 1.4, output: 3.8 },
]

export const chapterCopy = {
  cost: "Capital becomes powerful when it is not spent once. A standardized plant, a trained commissioning team, and a known supplier network turn a project into an option to build the next project.",
  terraform: "Terraform’s proposition is a physical version of software iteration: use abundant inputs, encode the process into modules, then improve the module rather than reinventing the plant.",
  batteries: "Sodium-ion adds a second route through the storage bottleneck. The value is not only a lower bill of materials; it is a larger set of places where storage can be produced and deployed.",
}
