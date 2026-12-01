const chapters = [
  {
    title: "Introduction and concepts", icon: "☕", topics: [
      { title: "Thermodynamics in everyday life", lead: "Thermodynamics studies energy and how it changes form or moves between things.", explanation: "Think about boiling water: a burner transfers energy to the pot, the water warms, and some becomes steam. Engineers use the same energy bookkeeping to understand engines, fridges, power plants and many other devices.", analogy: "A kettle turns electrical energy into warmer water and then moving steam.", keys: [["Energy","The ability to cause change or do work."],["Heat","Energy crossing a boundary because temperatures differ."],["Work","Energy transfer caused by a force moving something."]] },
      { title: "What is thermodynamics?", lead: "It connects heat, work, energy and the measurable properties of matter.", explanation: "The notes describe thermodynamics as both physics and an engineering tool. Instead of tracking every tiny particle, we relate useful quantities such as pressure, temperature and volume to predict what a device will do.", analogy: "You can predict a bicycle pump warming up without following every air molecule.", keys: [["Thermodynamics","The study of energy, its transformations and matter properties."],["Engineering use","Predicting how systems behave and designing useful devices."],["Energy conversion","Changing energy from one form to another."]] },
      { title: "Macroscopic and microscopic views", lead: "We can describe matter by its large-scale readings or by the motion of its tiny particles.", explanation: "The macroscopic view uses bulk properties such as temperature and pressure; this is classical thermodynamics. The microscopic view considers molecules and their statistics. For most engineering calculations in these notes, the bulk view is simpler and works very well.", analogy: "A crowd's average speed is a macroscopic description; following every person is microscopic.", keys: [["Macroscopic","Overall measurable behavior of a substance."],["Microscopic","Molecular structure and particle behavior."],["Classical thermodynamics","The bulk-property approach used in engineering."]] },
      { title: "Systems, boundaries and surroundings", lead: "Choose what you are studying; everything else becomes its surroundings.", explanation: "A system is a chosen quantity of matter or region in space. Its boundary separates it from the surroundings and may be fixed or moving. A closed system keeps the same mass, but energy can cross its boundary. An open system lets mass and energy cross. An isolated system exchanges neither mass nor energy.", analogy: "Gas in a sealed moving-piston cylinder is closed; a running turbine is open; a perfectly insulated sealed flask is an ideal isolated system.", keys: [["Closed system","Fixed mass; heat or work may cross."],["Open system","Mass and energy can cross its boundary."],["Isolated system","Neither mass nor energy crosses its boundary."]] },
      { title: "Property, state and process", lead: "Properties describe a system; its state is the snapshot made by those properties.", explanation: "Pressure, temperature and volume are properties. When enough independent properties are known, they identify the state. A process is what happens as the system moves from one state to another; a sequence that returns to the start is a cycle.", analogy: "A dashboard reading is a snapshot (state); the trip between two readings is a process.", keys: [["Property","A measurable characteristic of a system."],["State","The condition described by its properties."],["Process","A change from one state to another."]] },
      { title: "Specific volume and pressure", lead: "Specific volume tells us how much space each kilogram occupies; pressure tells how strongly a fluid pushes.", explanation: "Specific volume is total volume divided by mass, v = V/m. Pressure is force per area, P = F/A. In a gas, compressing it into less space generally raises its pressure. SI units are m³/kg for specific volume and pascals (Pa) for pressure.", analogy: "A tightly squeezed balloon has less space available to its gas and pushes harder on its walls.", keys: [["Specific volume, v","Volume per unit mass: V/m."],["Pressure, P","Force acting per unit area: F/A."],["SI units","m³/kg and Pa (N/m²), respectively."]] },
      { title: "Temperature and the Zeroth Law", lead: "Temperature helps predict which way heat will flow; the Zeroth Law makes thermometers meaningful.", explanation: "If object A is in thermal equilibrium with C, and B is also in equilibrium with C, then A and B have the same temperature. This is the Zeroth Law. If two objects have different temperatures and touch, heat naturally flows from the hotter one to the colder one.", analogy: "A thermometer reaches the same thermal condition as your body, so its reading tells you your temperature.", keys: [["Temperature","A measure used to compare thermal condition."],["Thermal equilibrium","No net heat flow between objects in contact."],["Zeroth Law","Thermal equilibrium is transitive, enabling temperature measurement."]] }
    ]
  },
  {
    title: "Properties of liquids and vapors", icon: "💧", topics: [
      { title: "Liquid, vapor and phase change", lead: "A pure substance can be solid, liquid, vapor, or a mixture of liquid and vapor.", explanation: "A phase is a physically uniform form of matter. Adding heat to water can warm the liquid, boil it into vapor, then warm the vapor. During boiling at a fixed pressure, added energy changes the phase even while the temperature stays at saturation temperature.", analogy: "An ice cube, a glass of water and the steam above a kettle are phases of water.", keys: [["Phase","A physically uniform form of a substance."],["Saturation","The condition at which liquid and vapor coexist."],["Latent heat","Energy used for a phase change rather than temperature rise."]] },
      { title: "Pure substances and mixtures", lead: "A pure substance has the same chemical identity throughout, even when it has more than one phase.", explanation: "Water that is partly liquid and partly steam is still a pure substance because both phases are H₂O. A liquid-vapor mixture has saturated liquid and saturated vapor portions; the vapor quality tells us what fraction of its mass is vapor.", analogy: "A glass containing liquid water and water vapor is still made of one chemical substance.", keys: [["Pure substance","Fixed chemical composition throughout."],["Saturated liquid","Liquid just about to vaporize."],["Quality, x","Vapor mass divided by total mixture mass."]] },
      { title: "Reading a temperature-enthalpy diagram", lead: "A T-h diagram maps how temperature and enthalpy change as a substance is heated.", explanation: "Enthalpy is a useful energy property, h = u + Pv. On a temperature-enthalpy diagram, a dome commonly separates liquid, two-phase mixture and superheated-vapor regions. The saturated-liquid line is the left edge; the saturated-vapor line is the right edge.", analogy: "Like a map, the diagram lets you locate a substance's state and see what heating does to it.", keys: [["Enthalpy, h","Specific internal energy plus pressure-volume energy."],["Saturation dome","Region showing liquid-vapor mixtures."],["Superheated vapor","Vapor hotter than its saturation temperature at that pressure."]] },
      { title: "Steam properties in the mixed region", lead: "Inside the liquid-vapor mixture, quality lets us calculate properties between saturated-liquid and saturated-vapor values.", explanation: "For a mixture, x = mᵥ/(m𝒇+mᵥ). A specific property y (such as v, u or h) is y = y𝒇 + x(y𝒈 − y𝒇), often written y = y𝒇 + xy𝒇𝒈. Here f means saturated liquid and g means saturated vapor. Quality is only defined inside the two-phase region.", analogy: "If 30% of the mixture mass is vapor, its quality is x = 0.30; the remaining 70% is liquid.", keys: [["Quality, x","Mass fraction that is vapor; between 0 and 1."],["y𝒇","Property of saturated liquid."],["y𝒈","Property of saturated vapor."]] },
      { title: "Equations of state", lead: "An equation of state links pressure, temperature and volume for a material.", explanation: "For an ideal gas, PV = mRT, or in specific form Pv = RT. P is absolute pressure, V is volume, m is mass, R is the gas-specific constant, and T must be absolute temperature in kelvin. Real gases may need more accurate equations or property tables, especially near phase change.", analogy: "The equation acts like a rule connecting three dashboard readings: pressure, size and temperature.", keys: [["Ideal gas","A useful simplified model for many gases."],["R","Specific gas constant for the gas."],["Kelvin","Absolute temperature scale used in gas equations."]] }
    ]
  },
  {
    title: "Energy and the First Law", icon: "⚡", topics: [
      { title: "Energy and its forms", lead: "A system can store energy internally, move, or sit at a height in a gravitational field.", explanation: "Total energy includes internal energy, kinetic energy and potential energy. Internal energy represents microscopic energy stored within matter. In many stationary engineering problems, changes in kinetic and potential energy are small, so the main focus is the change in internal energy.", analogy: "A rolling ball has kinetic energy; a ball held above the floor has potential energy.", keys: [["Internal energy, U","Microscopic energy stored in a substance."],["Kinetic energy","Energy of motion: mV²/2."],["Potential energy","Energy due to height: mgz."]] },
      { title: "Mechanical energy", lead: "Mechanical energy is associated with motion, height and pressure-driven flow.", explanation: "For a flowing fluid, engineers often track kinetic energy V²/2, potential energy gz, and flow energy Pv. Flow energy combines with internal energy to make enthalpy, h = u + Pv. These terms help account for energy entering and leaving devices such as turbines and pumps.", analogy: "Water high in a dam has height energy; as it flows, pressure and speed also matter.", keys: [["Flow energy","Pressure-volume energy needed to push fluid across a boundary."],["Enthalpy, h","u + Pv, convenient for flowing fluids."],["Mechanical energy","Energy associated with motion, position and flow pressure."]] },
      { title: "Energy transfer by heat", lead: "Heat is energy crossing a boundary because of a temperature difference.", explanation: "Heat is not a substance stored inside an object; it describes energy in transit. We use Q for the amount transferred. The sign depends on the chosen convention; here, heat entering the system is positive. Heat transfer can happen by conduction, convection or radiation.", analogy: "A warm mug transfers energy to cooler hands; the energy crossing the mug's surface is heat.", keys: [["Q > 0","Heat enters the system in this course's convention."],["Conduction","Transfer through direct microscopic interactions."],["Radiation","Transfer by electromagnetic waves."]] },
      { title: "Energy transfer by work", lead: "Work transfers energy when a force acts through a distance or a device operates.", explanation: "A piston pushing gas transfers work across the boundary. With work done by the system taken as positive, expansion work leaves the gas and compression work is done on it. Electrical work and rotating-shaft work are other examples.", analogy: "Pushing a bicycle pump's piston compresses air and does work on the gas.", keys: [["W > 0","Work done by the system in the convention used here."],["Boundary work","Work associated with a moving system boundary."],["Shaft work","Work transferred by a rotating shaft."]] },
      { title: "Expansion and compression work", lead: "When a boundary moves, pressure acting through a volume change transfers work.", explanation: "For a quasi-equilibrium piston process, boundary work is W = ∫P dV, the area under the pressure-volume curve. Expansion gives positive work by the system; compression gives negative work by the system. If PVⁿ is constant, then for n ≠ 1, W = (P₂V₂ − P₁V₁)/(1 − n).", analogy: "The area under a speed-versus-time graph gives distance; similarly, area under a P-V curve gives boundary work.", keys: [["P-V diagram","Graph of pressure against volume."],["Polytropic path","A process approximated by PVⁿ = constant."],["Work","Area under the process curve on a P-V diagram."]] },
      { title: "The First Law of Thermodynamics", lead: "Energy is conserved: it can cross a boundary or change form, but it does not vanish.", explanation: "For a closed system, Q − W = ΔU + ΔKE + ΔPE when heat in and work out are positive. If speed and height barely change, this simplifies to ΔU = Q − W. Always identify the system and sign convention before substituting numbers.", analogy: "Think of an energy bank account: deposits are heat in, withdrawals are work out, and the balance is stored energy.", keys: [["First Law","Energy conservation applied to a thermodynamic system."],["ΔU","Change in stored internal energy."],["Q − W","Net energy added to a closed system as heat and work."]] },
      { title: "First Law for a closed-system process", lead: "For a fixed mass, compare energy entering and leaving during each process.", explanation: "A closed system has no mass crossing its boundary, though heat and work may. Between states 1 and 2, Q − W = U₂ − U₁ when kinetic and potential changes are negligible. For an ideal gas, internal energy depends mainly on temperature, so ΔU ≈ mcᵥ(T₂ − T₁).", analogy: "A sealed piston-cylinder keeps the same gas mass while its piston moves and heat may enter.", keys: [["Fixed mass","No matter enters or leaves the system."],["State 1 to 2","Use final minus initial properties for changes."],["Ideal-gas ΔU","Often mcᵥΔT for a constant specific heat."]] },
      { title: "Useful consequences of the First Law", lead: "The law gives quick results for cycles, isolated systems and energy devices.", explanation: "Over a complete cycle, the system returns to its starting state, so its net energy change is zero and net heat equals net work. For an isolated system, no heat or work crosses the boundary, so its total energy stays constant. These are practical checks on longer calculations.", analogy: "After a full lap, a runner returns to the starting position; a cycle likewise returns to its starting state.", keys: [["Cycle","A process sequence ending at the starting state."],["Net cycle relation","Qnet = Wnet for a closed cycle."],["Isolated system","No energy crosses its boundary."]] },
      { title: "Specific heat capacities of gases", lead: "Specific heat tells us how much energy changes a gas's temperature.", explanation: "At constant volume, cᵥ relates heat to temperature change; at constant pressure, cₚ does. For an ideal gas, cₚ − cᵥ = R. The ratio γ = cₚ/cᵥ appears in several gas-process relations. Units are usually kJ/(kg·K).", analogy: "Different materials need different amounts of energy to warm by one degree; gases also have heat capacities.", keys: [["cᵥ","Specific heat at constant volume."],["cₚ","Specific heat at constant pressure."],["Ideal gas relation","cₚ − cᵥ = R."]] },
      { title: "Heating a gas at constant volume", lead: "In a rigid container, volume does not change, so there is no boundary work.", explanation: "Since dV = 0, Wboundary = ∫P dV = 0. For an ideal gas with approximately constant heat capacity, Q = ΔU = mcᵥ(T₂ − T₁). Heating a fixed volume raises the gas temperature and, generally, its pressure too.", analogy: "Heating air in a rigid sealed tank makes it hotter and increases its pressure.", keys: [["Rigid tank","Fixed volume boundary."],["Boundary work","Zero when volume stays constant."],["Heat added","Raises internal energy and temperature."]] },
      { title: "Heating a gas at constant pressure", lead: "At fixed pressure, a heated gas usually expands as its temperature rises.", explanation: "The gas does boundary work W = P(V₂ − V₁). For an ideal gas with constant cₚ, heat transfer is Q = mcₚ(T₂ − T₁). Some heat raises internal energy, and some supplies the expansion work.", analogy: "A loosely weighted piston can rise as heated gas expands beneath it.", keys: [["Constant pressure","Pressure stays fixed as volume changes."],["Expansion work","P(V₂ − V₁) for constant pressure."],["Heat added","mcₚΔT for an ideal gas in this process."]] },
      { title: "Polytropic gas processes", lead: "A polytropic rule, PVⁿ = constant, describes many compression and expansion paths.", explanation: "The exponent n tells us how pressure changes as volume changes. For n ≠ 1, work is W = (P₂V₂ − P₁V₁)/(1 − n). Special cases include constant pressure (n = 0), isothermal ideal-gas behavior (n = 1), and reversible adiabatic ideal-gas behavior (n = γ). The process assumptions matter.", analogy: "Changing how quickly a pump is compressed changes how much the gas heats up.", keys: [["n","Polytropic exponent describing the process path."],["n = 0","Constant-pressure special case."],["n = 1","PV = constant; isothermal for an ideal gas."]] },
      { title: "Isothermal process for an ideal gas", lead: "Isothermal means constant temperature; for an ideal gas, internal energy then does not change.", explanation: "With ΔU = 0, the First Law gives Q = W. For a reversible ideal-gas process, W = mRT ln(V₂/V₁). During expansion the gas does work and must receive an equal amount of heat to stay at the same temperature; during compression the signs reverse.", analogy: "A very slow expansion in contact with a warm bath can let heat flow in as the gas does work.", keys: [["Isothermal","Temperature remains constant."],["Ideal-gas ΔU","Zero when temperature is unchanged."],["Reversible work","mRT ln(V₂/V₁)."]] },
      { title: "First Law for open systems", lead: "For flowing equipment, include energy carried in and out by the moving mass.", explanation: "A control volume can have mass entering and leaving. At steady state, stored energy in the control volume does not change with time. The steady-flow energy equation accounts for heat, shaft work, enthalpy, speed and height at each inlet and outlet; turbines, compressors, nozzles and boilers use simplified versions of it.", analogy: "A turbine is like a stream of energy passing through: hot, high-pressure fluid enters and changed fluid leaves while a shaft turns.", keys: [["Control volume","Chosen space through which mass may flow."],["Steady state","Conditions and stored energy stay constant with time."],["Enthalpy","Includes internal energy and flow work for moving fluid."]] }
    ]
  },
  {
    title: "Entropy and the Second Law", icon: "↗", topics: [
      { title: "Second-Law vocabulary", lead: "The Second Law tells us which energy changes can happen naturally and which cannot.", explanation: "A thermal reservoir is a very large body whose temperature barely changes as it exchanges heat. A heat engine takes energy from a hot reservoir, produces work, and rejects some heat to a colder reservoir. A refrigerator uses work to move heat from cold to hot.", analogy: "A lake can absorb heat from a small object without its own temperature changing noticeably.", keys: [["Reservoir","Body with nearly constant temperature during heat transfer."],["Heat engine","Device that converts some heat input into work."],["Refrigerator","Device that uses work to move heat from cold to hot."]] },
      { title: "Thermal energy reservoirs", lead: "A reservoir is large enough that giving or taking heat barely changes its temperature.", explanation: "The ideal reservoir model simplifies heat-engine and refrigeration problems. A hot reservoir supplies heat; a cold reservoir receives rejected heat. Real reservoirs are finite, but the approximation is useful when they are much larger than the device being studied.", analogy: "The ocean can warm a small cup of water without the ocean's temperature measurably changing.", keys: [["High-temperature reservoir","Source supplying heat to an engine."],["Low-temperature reservoir","Sink receiving rejected heat."],["Idealization","Assume reservoir temperature stays constant."]] },
      { title: "Statements of the Second Law", lead: "No real heat engine can turn all the heat it receives into useful work.", explanation: "Kelvin-Planck: no cyclic device can take heat from a single reservoir and convert it entirely into work. Clausius: heat cannot, by itself, flow from a colder body to a hotter one. Refrigerators can move heat uphill in temperature, but they need work supplied from outside.", analogy: "A fridge cools its inside, but its motor uses electricity and warms the room.", keys: [["Kelvin-Planck statement","A cyclic engine cannot convert all input heat into work."],["Clausius statement","Heat does not flow cold-to-hot without external work."],["Second Law","Sets direction and limits of energy conversion."]] },
      { title: "Reversible and irreversible processes", lead: "Real processes have friction, mixing or finite temperature differences, so they cannot be perfectly undone.", explanation: "A reversible process is an ideal limit that can be reversed while leaving both system and surroundings unchanged. Friction, unrestrained expansion, mixing and heat transfer across a finite temperature difference make processes irreversible. Reversible paths are useful benchmarks, not ordinary real events.", analogy: "A sliding book stops because friction spreads its organized motion into less useful thermal energy.", keys: [["Reversible","Ideal process with no net change to system and surroundings after reversal."],["Irreversible","Real process that cannot be perfectly undone."],["Friction","A common source of irreversibility."]] },
      { title: "Entropy", lead: "Entropy tracks how energy is spread and helps identify the natural direction of change.", explanation: "Entropy is a property, written S. For a reversible heat transfer, dS = δQrev/T. The Second Law says total entropy of an isolated system cannot decrease: it stays constant for an ideal reversible process and increases for an irreversible one. Entropy is not simply 'mess'; it is a precise thermodynamic property.", analogy: "Warm coffee cooling spreads its energy into the room; the reverse does not happen on its own.", keys: [["Entropy, S","Thermodynamic property connected to energy dispersal."],["Reversible change","Entropy generation is zero in the ideal limit."],["Isolated system","Total entropy stays the same or increases."]] },
      { title: "Entropy change of an ideal gas", lead: "Changes in gas temperature and volume both affect its entropy.", explanation: "For an ideal gas with constant heat capacities, Δs = cᵥ ln(T₂/T₁) + R ln(v₂/v₁). An equivalent form is Δs = cₚ ln(T₂/T₁) − R ln(P₂/P₁). Use absolute temperatures and consistent units. For a mass m, ΔS = mΔs.", analogy: "A gas becoming hotter or expanding gives its energy more ways to spread among its molecules.", keys: [["Specific entropy, s","Entropy per unit mass."],["Temperature ratio","Use kelvin inside logarithms."],["Ideal gas change","Depends on temperature and volume (or pressure) ratios."]] },
      { title: "Thermodynamic engines and efficiency", lead: "An engine takes in heat, produces some work and rejects the heat it cannot convert.", explanation: "For a complete cycle, Wnet = Qin − Qout. Thermal efficiency is η = Wnet/Qin = 1 − Qout/Qin. Because some energy must be rejected and real devices have losses, efficiency is always below 100%. The Second Law provides a limit beyond the First Law's energy balance.", analogy: "A water wheel uses part of a stream's energy but cannot leave the water with no energy at all.", keys: [["Qin","Heat supplied to the engine."],["Qout","Heat rejected to the cold reservoir."],["Efficiency, η","Useful net work divided by heat supplied."]] },
      { title: "The Carnot engine", lead: "The Carnot cycle is an ideal reversible cycle that sets the best possible engine benchmark.", explanation: "A Carnot engine operates between a hot and a cold reservoir using two isothermal and two adiabatic processes. No engine working between the same two temperatures can be more efficient. Real engines fall short because their processes are irreversible and involve practical losses.", analogy: "A perfect score sets a target; the Carnot engine sets the theoretical efficiency target.", keys: [["Carnot cycle","Ideal reversible engine cycle."],["Hot reservoir, TH","Absolute temperature of the heat source."],["Cold reservoir, TC","Absolute temperature of the heat sink."]] },
      { title: "Carnot efficiency", lead: "The temperature gap between the hot and cold reservoirs sets the ideal efficiency ceiling.", explanation: "For absolute temperatures in kelvin, ηCarnot = 1 − TC/TH. A hotter source or colder sink increases the theoretical limit, but practical and material constraints prevent perfect conversion. This formula is a maximum, not a promise of actual engine performance.", analogy: "A larger temperature drop gives an ideal engine more opportunity to produce work.", keys: [["ηCarnot","1 − TC/TH, with temperatures in kelvin."],["Maximum","No real engine between the same reservoirs can exceed it."],["100% efficiency","Would require TC = 0 K, which is not practically attainable."]] }
    ]
  },
  {
    title: "Vapor power and refrigeration cycles", icon: "⚙", topics: [
      { title: "Power and refrigeration cycles", lead: "Cycles repeat a sequence of processes so a device can keep delivering power or cooling.", explanation: "A power cycle produces net work while returning its working fluid to its starting state. A refrigeration cycle consumes work to move heat from a low-temperature space to warmer surroundings. The working fluid may be steam, air or a refrigerant.", analogy: "An engine repeats its cycle to keep turning; a refrigerator repeats its cycle to keep its inside cool.", keys: [["Power cycle","Net work output over a repeating cycle."],["Refrigeration cycle","Work input used to remove heat from a cold space."],["Working fluid","Substance moving through the cycle."]] },
      { title: "Types of thermodynamic cycle and engine", lead: "Different engines use different working fluids and process sequences to make useful work.", explanation: "A cycle is a path through thermodynamic states that returns to its start. Engines can be grouped by working fluid and heat-addition method: vapor cycles use a liquid-vapor phase change, while gas cycles often keep the working fluid as a gas. The notes focus on steam plants, gas turbines and combined cycles.", analogy: "Different recipes use different ingredients and steps but can produce the same result: useful power.", keys: [["Vapor cycle","Uses evaporation and condensation of a working fluid."],["Gas cycle","Working fluid remains gaseous through the cycle."],["Combined cycle","Pairs gas-turbine and steam-cycle systems."]] },
      { title: "Steam power plant", lead: "A steam plant boils water, expands the steam through a turbine, then condenses it and starts again.", explanation: "A boiler adds heat to water to make high-pressure steam. The steam expands through a turbine and produces shaft work. A condenser removes heat and returns vapor to liquid; a pump sends the liquid back to the boiler. This repeating arrangement is commonly modeled with a Rankine cycle.", analogy: "A closed loop of water is repeatedly heated into steam, used to spin a turbine, and cooled back into water.", keys: [["Boiler","Adds heat and produces steam."],["Turbine","Extracts work as steam expands."],["Condenser and pump","Condense vapor, then raise liquid pressure for return."]] },
      { title: "Gas turbine power plant", lead: "A gas turbine compresses air, burns fuel, then expands hot gas through a turbine.", explanation: "The compressor raises air pressure. Combustion adds heat at high pressure, and hot gases expand through a turbine to produce work. Some turbine work drives the compressor; the remainder is useful output. A simple ideal model is the Brayton cycle.", analogy: "A powerful stream of hot gas spins the turbine blades, much like wind spins a fan in reverse.", keys: [["Compressor","Uses work to raise air pressure."],["Combustor","Adds fuel energy to the compressed air."],["Turbine","Extracts work from expanding hot gas."]] },
      { title: "Combined gas-vapor power cycles", lead: "A combined-cycle plant captures gas-turbine exhaust heat to make steam and extra power.", explanation: "The gas turbine produces electricity first. Its hot exhaust then heats water in a heat-recovery steam generator; the resulting steam drives a second turbine. Reusing exhaust heat improves overall fuel use compared with discarding it immediately.", analogy: "Like using the warm oven after baking to heat another dish, the plant reuses energy that would otherwise escape.", keys: [["Waste heat recovery","Capturing exhaust heat for another useful process."],["Gas topping cycle","The high-temperature gas turbine stage."],["Steam bottoming cycle","The steam plant powered by recovered exhaust heat."]] }
    ]
  }
];

const topicRecords = chapters.flatMap((chapter, chapterIndex) => chapter.topics.map((topic, topicIndex) => ({
  ...topic, chapterIndex, topicIndex, id: `${chapterIndex}-${topicIndex}`, chapterTitle: chapter.title, icon: chapter.icon
})));
const completedTopics = new Set(JSON.parse(localStorage.getItem("thermoQuestCompleted") || "[]"));
let activeChapter = 0;
let activeTopic = 0;

function renderChapters() {
  document.getElementById("chapterList").innerHTML = chapters.map((chapter, index) => {
    const finished = chapter.topics.filter((topic, topicIndex) => completedTopics.has(`${index}-${topicIndex}`)).length;
    return `<button class="module ${index === activeChapter ? "active" : ""}" data-chapter="${index}"><span>${String(index + 1).padStart(2, "0")}</span><div><small>${finished}/${chapter.topics.length} TOPICS</small><strong>${chapter.title}</strong></div><b>→</b></button>`;
  }).join("");
  document.querySelectorAll(".module").forEach(button => button.addEventListener("click", () => {
    activeChapter = Number(button.dataset.chapter);
    activeTopic = 0;
    renderLesson();
  }));
}

function renderLesson() {
  const chapter = chapters[activeChapter];
  const topic = chapter.topics[activeTopic];
  const topicId = `${activeChapter}-${activeTopic}`;
  document.getElementById("lessonNumber").textContent = `CHAPTER ${activeChapter + 1} · TOPIC ${activeTopic + 1} OF ${chapter.topics.length}`;
  document.getElementById("lessonTime").textContent = "3 min read";
  document.getElementById("topicIndex").innerHTML = chapter.topics.map((item, index) =>
    `<button class="topic-chip ${index === activeTopic ? "active" : ""} ${completedTopics.has(`${activeChapter}-${index}`) ? "complete" : ""}" data-topic="${index}">${String(index + 1).padStart(2, "0")} ${item.title}</button>`
  ).join("");
  document.querySelectorAll(".topic-chip").forEach(button => button.addEventListener("click", () => {
    activeTopic = Number(button.dataset.topic);
    renderLesson();
  }));
  document.getElementById("lessonTitle").textContent = topic.title;
  document.getElementById("lessonLead").textContent = topic.lead;
  document.getElementById("lessonExplanation").textContent = topic.explanation;
  document.querySelector(".analogy-icon").textContent = topic.icon;
  document.querySelector(".analogy p").textContent = topic.analogy;
  document.getElementById("keyGrid").innerHTML = topic.keys.map(([term, text]) =>
    `<div class="key-item"><strong>${term}</strong><span>${text}</span></div>`
  ).join("");
  document.getElementById("markComplete").classList.toggle("done", completedTopics.has(topicId));
  document.getElementById("markComplete").innerHTML = completedTopics.has(topicId)
    ? "Learned <span>✓</span>"
    : "Mark as learned <span>✓</span>";
  document.getElementById("previousTopic").disabled = activeChapter === 0 && activeTopic === 0;
  document.getElementById("nextModule").textContent = activeChapter === chapters.length - 1 && activeTopic === chapter.topics.length - 1 ? "Course complete ✓" : "Next topic →";
  renderChapters();
  updateProgress();
}

function updateProgress() {
  const total = topicRecords.length;
  const percent = Math.round((completedTopics.size / total) * 100);
  document.getElementById("progressText").textContent = `${percent}%`;
  document.getElementById("progressBar").style.width = `${percent}%`;
  document.getElementById("moduleCount").textContent = chapters.length;
}

function moveTopic(direction) {
  let next = topicRecords.findIndex(topic => topic.chapterIndex === activeChapter && topic.topicIndex === activeTopic) + direction;
  next = Math.max(0, Math.min(topicRecords.length - 1, next));
  activeChapter = topicRecords[next].chapterIndex;
  activeTopic = topicRecords[next].topicIndex;
  renderLesson();
  document.getElementById("lessonCard").animate([
    { opacity: 0, transform: `translateX(${direction * 12}px)` },
    { opacity: 1, transform: "translateX(0)" }
  ], { duration: 260, easing: "ease-out" });
}

document.getElementById("markComplete").addEventListener("click", () => {
  completedTopics.add(`${activeChapter}-${activeTopic}`);
  localStorage.setItem("thermoQuestCompleted", JSON.stringify([...completedTopics]));
  renderLesson();
});
document.getElementById("previousTopic").addEventListener("click", () => moveTopic(-1));
document.getElementById("nextModule").addEventListener("click", () => moveTopic(1));
renderLesson();

const volumeSlider = document.getElementById("volumeSlider");
const heatSlider = document.getElementById("heatSlider");

function updateLab() {
  const volume = Number(volumeSlider.value) / 100;
  const temperature = Number(heatSlider.value);
  const pressure = (300 * volume === 0) ? 0 : (temperature / 300) / volume;
  document.getElementById("pressureValue").textContent = pressure.toFixed(1);
  document.getElementById("temperatureValue").textContent = temperature;
  document.getElementById("volumeValue").textContent = volume.toFixed(1);
  document.getElementById("labPiston").style.bottom = `${20 + volume * 34}%`;
  document.getElementById("temperatureGlow").style.opacity = String((temperature - 250) / 450);
}
volumeSlider.addEventListener("input", updateLab);
heatSlider.addEventListener("input", updateLab);
updateLab();

const questionBank = [
  { chapter: 0, text: "What makes an open system different from a closed system?", answers: ["It can exchange mass across its boundary", "It cannot exchange energy", "It has no boundary", "It must be at rest"], correct: 0 },
  { chapter: 0, text: "What does specific volume measure?", answers: ["Volume per unit mass", "Force per unit area", "Energy per unit time", "Mass per unit temperature"], correct: 0 },
  { chapter: 0, text: "What does the Zeroth Law make possible?", answers: ["Meaningful temperature measurement", "100% efficient engines", "Heat flowing cold to hot unaided", "Mass crossing a closed system"], correct: 0 },
  { chapter: 0, text: "A system's boundary is:", answers: ["The real or imagined separator from its surroundings", "Always a solid wall", "The system's temperature", "The matter inside the system"], correct: 0 },
  { chapter: 0, text: "Which is a macroscopic property?", answers: ["Pressure", "The path of one molecule", "A single atom's position", "One molecule's speed"], correct: 0 },
  { chapter: 1, text: "What does vapor quality describe?", answers: ["The mass fraction that is vapor in a two-phase mixture", "The temperature of a pure liquid", "The pressure of a superheated gas", "The fraction of heat lost"], correct: 0 },
  { chapter: 1, text: "Inside the saturation dome, a substance is usually:", answers: ["A liquid-vapor mixture", "Only a solid", "A superheated gas only", "A vacuum"], correct: 0 },
  { chapter: 1, text: "Which equation is the ideal-gas equation?", answers: ["PV = mRT", "Q = mcΔT only", "η = 1 − TC/TH", "P = F × A"], correct: 0 },
  { chapter: 1, text: "During boiling at a fixed pressure, added heat can:", answers: ["Change liquid into vapor while temperature stays at saturation", "Make the substance disappear", "Always lower its pressure", "Stop all molecular motion"], correct: 0 },
  { chapter: 1, text: "What does enthalpy combine?", answers: ["Internal energy and flow work", "Pressure and temperature only", "Heat and entropy", "Mass and volume"], correct: 0 },
  { chapter: 2, text: "In the sign convention used in the lesson, heat entering the system is:", answers: ["Positive", "Always zero", "Negative", "Equal to pressure"], correct: 0 },
  { chapter: 2, text: "For a closed system with negligible motion and height changes, the First Law is:", answers: ["ΔU = Q − W", "ΔU = Q + W always", "P = F/A", "Q = 0 always"], correct: 0 },
  { chapter: 2, text: "What is boundary work for a quasi-equilibrium process?", answers: ["The area under its pressure-volume curve", "The area under a temperature-time curve", "Mass multiplied by pressure", "Always zero"], correct: 0 },
  { chapter: 2, text: "At constant volume, boundary work is:", answers: ["Zero", "Always equal to heat", "Negative pressure", "Infinite"], correct: 0 },
  { chapter: 2, text: "For an ideal gas, what is the relation between specific heats?", answers: ["cp − cv = R", "cp + cv = 0", "cp = 0", "cv = R/cp"], correct: 0 },
  { chapter: 2, text: "A steady-flow control volume has:", answers: ["No change in stored energy over time", "No mass crossing its boundary", "No energy transfers", "No inlet or outlet"], correct: 0 },
  { chapter: 2, text: "For an ideal gas in an isothermal process, internal energy change is:", answers: ["Zero", "Always positive", "Equal to pressure", "Always infinite"], correct: 0 },
  { chapter: 2, text: "What does a polytropic process often follow?", answers: ["PVⁿ = constant", "P + V = mass", "Q/T = pressure", "U = 0 at all times"], correct: 0 },
  { chapter: 3, text: "The Clausius statement says heat will not, by itself, flow:", answers: ["From cold to hot", "From hot to cold", "Into a system", "Through a boundary"], correct: 0 },
  { chapter: 3, text: "Entropy generation for an ideal reversible process is:", answers: ["Zero", "Always negative", "Infinite", "Equal to pressure"], correct: 0 },
  { chapter: 3, text: "A refrigerator moves heat from cold to warm by using:", answers: ["External work", "No energy at all", "Only gravity", "An isolated boundary"], correct: 0 },
  { chapter: 3, text: "For a Carnot engine, temperatures in η = 1 − TC/TH must be in:", answers: ["Kelvin", "Celsius only", "Fahrenheit", "Any units without conversion"], correct: 0 },
  { chapter: 3, text: "An irreversible process often involves:", answers: ["Friction or heat transfer across a finite temperature difference", "Perfectly frictionless motion only", "No entropy generation", "A system returning to its start"], correct: 0 },
  { chapter: 3, text: "Why can no real engine reach 100% efficiency?", answers: ["The Second Law requires some heat rejection", "Energy is destroyed", "Pressure cannot change", "Engines have no working fluid"], correct: 0 },
  { chapter: 3, text: "Entropy change of an ideal gas depends on:", answers: ["Temperature and volume (or pressure) ratios", "Color and shape", "Mass alone", "Only the container material"], correct: 0 },
  { chapter: 4, text: "What happens in a steam plant's boiler?", answers: ["Heat is added to produce steam", "Steam is condensed", "The turbine is cooled by ice", "The pump generates fuel"], correct: 0 },
  { chapter: 4, text: "What does a steam turbine do?", answers: ["Extracts work as steam expands", "Raises liquid pressure using a motor", "Condenses all steam", "Adds fuel to the boiler"], correct: 0 },
  { chapter: 4, text: "What is the main sequence in a simple gas turbine?", answers: ["Compress air, add heat, expand gas through a turbine", "Freeze water, pump ice, boil fuel", "Condense steam, then compress liquid only", "Heat a sealed rigid tank"], correct: 0 },
  { chapter: 4, text: "How does a combined-cycle plant improve fuel use?", answers: ["Uses gas-turbine exhaust heat to make steam for another turbine", "Throws away hot exhaust sooner", "Stops the turbine between cycles", "Removes the condenser"], correct: 0 },
  { chapter: 4, text: "A refrigeration cycle primarily:", answers: ["Uses work to remove heat from a cold space", "Produces work from a single heat source", "Converts all heat into work", "Prevents all heat transfer"], correct: 0 }
];

let currentQuestion = 0;
let score = 0;
let seconds = 60;
let timer = null;
let questions = [];
let previousQuizQuestions = new Set();

function openQuiz() {
  document.getElementById("quiz").scrollIntoView({ behavior: "smooth" });
}
document.getElementById("navQuiz").addEventListener("click", openQuiz);
document.getElementById("heroQuiz").addEventListener("click", openQuiz);

document.getElementById("startQuiz").addEventListener("click", startQuiz);
document.getElementById("restartQuiz").addEventListener("click", startQuiz);

function startQuiz() {
  questions = createQuestionSet();
  currentQuestion = 0;
  score = 0;
  seconds = 60;
  document.getElementById("quizStart").hidden = true;
  document.getElementById("quizResult").hidden = true;
  document.getElementById("quizGame").hidden = false;
  document.getElementById("timerText").textContent = seconds;
  document.getElementById("timerRing").classList.remove("warning");
  clearInterval(timer);
  timer = setInterval(() => {
    seconds -= 1;
    document.getElementById("timerText").textContent = seconds;
    if (seconds <= 10) document.getElementById("timerRing").classList.add("warning");
    if (seconds <= 0) finishQuiz();
  }, 1000);
  showQuestion();
}

function showQuestion() {
  const item = questions[currentQuestion];
  document.getElementById("questionNumber").textContent = currentQuestion + 1;
  document.getElementById("questionProgress").style.width = `${((currentQuestion + 1) / 10) * 100}%`;
  document.getElementById("questionText").textContent = item.text;
  document.getElementById("answers").innerHTML = item.answers.map((answer, index) =>
    `<button class="answer" data-index="${index}"><span>${String.fromCharCode(65 + index)}</span>${answer.text}</button>`
  ).join("");
  document.querySelectorAll(".answer").forEach(button => {
    button.addEventListener("click", () => answerQuestion(button));
  });
}

function answerQuestion(button) {
  const chosen = Number(button.dataset.index);
  const correct = questions[currentQuestion].answers.findIndex(answer => answer.correct);
  const buttons = [...document.querySelectorAll(".answer")];
  buttons.forEach(item => item.disabled = true);
  if (chosen === correct) {
    button.classList.add("correct");
    score += 1;
  } else {
    button.classList.add("wrong");
    buttons[correct].classList.add("correct");
  }
  document.getElementById("navStatus").textContent = `${score}/10`;
  setTimeout(() => {
    currentQuestion += 1;
    if (currentQuestion < questions.length) showQuestion();
    else finishQuiz();
  }, 650);
}

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function createQuestionSet() {
  const selected = chapters.flatMap((chapter, chapterIndex) => {
    const unused = questionBank.filter(question => question.chapter === chapterIndex && !previousQuizQuestions.has(question.text));
    const available = unused.length >= 2 ? unused : questionBank.filter(question => question.chapter === chapterIndex);
    return shuffle(available).slice(0, 2);
  });
  previousQuizQuestions = new Set(selected.map(question => question.text));
  return shuffle(selected).map(question => {
    const answers = question.answers.map((text, index) => ({ text, correct: index === question.correct }));
    return { ...question, answers: shuffle(answers) };
  });
}

function finishQuiz() {
  clearInterval(timer);
  document.getElementById("quizGame").hidden = true;
  document.getElementById("quizResult").hidden = false;
  document.getElementById("scoreText").textContent = score;
  document.getElementById("navStatus").textContent = `${score}/10`;
  let title = "Keep exploring.";
  let text = "Review the field notes, then give the challenge another go.";
  if (score >= 8) { title = "Thermo expert!"; text = "Strong understanding: you can explain the core laws and systems."; }
  else if (score >= 5) { title = "Good momentum."; text = "You have the foundations. One more pass through the lessons will help."; }
  document.getElementById("resultTitle").textContent = title;
  document.getElementById("resultText").textContent = text;
}

const assistantPanel = document.getElementById("assistantPanel");
const assistantMessages = document.getElementById("assistantMessages");
const assistantStatus = document.getElementById("assistantStatus");
const assistantHistory = [];
let assistantBusy = false;

function showAssistant() {
  assistantPanel.hidden = false;
  document.getElementById("assistantQuestion").focus();
}

document.getElementById("openAssistant").addEventListener("click", showAssistant);
document.getElementById("assistantLauncher").addEventListener("click", showAssistant);
document.getElementById("closeAssistant").addEventListener("click", () => { assistantPanel.hidden = true; });

if (sessionStorage.getItem("thermoQuestGeminiKey")) {
  assistantStatus.textContent = "AI answers are ready for this browser session.";
}

document.getElementById("saveAssistantKey").addEventListener("click", () => {
  const key = document.getElementById("assistantKey").value.trim();
  if (!key) {
    sessionStorage.removeItem("thermoQuestGeminiKey");
    assistantStatus.textContent = "Key removed. Add one to enable AI answers.";
    return;
  }
  sessionStorage.setItem("thermoQuestGeminiKey", key);
  document.getElementById("assistantKey").value = "";
  assistantStatus.textContent = "AI answers are ready for this browser session.";
});

function addChatMessage(text, kind) {
  const message = document.createElement("div");
  message.className = `chat-message ${kind}-message`;
  message.textContent = text;
  assistantMessages.append(message);
  assistantMessages.scrollTop = assistantMessages.scrollHeight;
}

document.getElementById("assistantForm").addEventListener("submit", async event => {
  event.preventDefault();
  if (assistantBusy) return;
  const questionField = document.getElementById("assistantQuestion");
  const question = questionField.value.trim();
  const apiKey = sessionStorage.getItem("thermoQuestGeminiKey");
  if (!question) return;
  addChatMessage(question, "user");
  questionField.value = "";
  if (!apiKey) {
    addChatMessage("To answer with AI, add a Gemini API key above. You can create one in Google AI Studio. The key is used only from this browser and is not included in the published site.", "assistant");
    assistantStatus.textContent = "AI key needed before I can answer.";
    return;
  }

  assistantBusy = true;
  assistantStatus.textContent = "Thinking through your question…";
  document.querySelector(".assistant-form button").disabled = true;
  const active = chapters[activeChapter].topics[activeTopic];
  const courseOutline = chapters.map((chapter, index) => `Chapter ${index + 1}: ${chapter.title}\n${chapter.topics.map(topic => `- ${topic.title}`).join("\n")}`).join("\n");
  const systemPrompt = `You are Thermo Quest, a patient thermodynamics tutor for a student with little chemistry background. Explain in plain language, define symbols and units, use everyday examples, and break calculations into small steps. Correct misconceptions gently. Stay within applied thermodynamics. Course outline:\n${courseOutline}\nCurrent lesson: ${active.title}\n${active.lead}\n${active.explanation}`;
  const contents = [...assistantHistory, { role: "user", parts: [{ text: question }] }];

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { temperature: 0.6, maxOutputTokens: 700 }
      })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error?.message || "The AI service could not answer this request.");
    const answer = result.candidates?.[0]?.content?.parts?.map(part => part.text || "").join("").trim();
    if (!answer) throw new Error("The AI service returned an empty answer. Try asking in a different way.");
    assistantHistory.push({ role: "user", parts: [{ text: question }] }, { role: "model", parts: [{ text: answer }] });
    if (assistantHistory.length > 12) assistantHistory.splice(0, assistantHistory.length - 12);
    addChatMessage(answer, "assistant");
    assistantStatus.textContent = "Ready for another question.";
  } catch (error) {
    addChatMessage(`I couldn't reach the AI service: ${error.message}`, "assistant");
    assistantStatus.textContent = "Check your key or connection, then try again.";
  } finally {
    assistantBusy = false;
    document.querySelector(".assistant-form button").disabled = false;
    questionField.focus();
  }
});
