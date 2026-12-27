import type { Cell } from "@/components/ui";
export type Mode = {
  name: string; code: string; hero: string; validation: string; cells: Cell[]; world: string; uses: [string, string, string][];
  service: string; table: [string, string][]; others: string[]; othersSub: string; news: string;
};
const flow = "Our platform is designed to integrate seamlessly with existing engineering workflows while ";
export const modes: Record<string, Mode> = {
  thermal: {
    name: "Thermal", code: "FORG",
    hero: "Engineered to eliminate stress concentration and dimensional instability under sustained mechanical load while supporting advanced thermal management solutions.",
    validation: "The FORG specimen exhibits a linear relationship between dynamic load and covalent exchange rates, ensuring structural stability under 10k+ cycles, as validated through advanced material testing services.",
    cells: [
      { title: "Dynamic Reshaping", text: "Intrinsic ability to redistribute stress concentrations through bond-shuffling at the molecular level." },
      { title: "Environmental Resistance", text: "Maintains 98% bond density in aggressive chemical media and high-altitude thermal fluctuations." },
      { title: "Structural Integrity", text: "High strength retention relative to specific gravity, optimized for weight-critical aerospace components." },
      { title: "Cyclic Stability", text: "Validated through ASTM D638 tensile protocols across 10,000 thermal cycling iterations." },
    ],
    world: flow + "providing engineering validation capabilities previously thought impossible for thermoset systems.",
    uses: [
      ["Structural fasteners.", "High-temperature engine compartments.", "Maintains clamp load through thermal cycling."],
      ["Composite tooling.", "Autoclave cure cycles.", "Conforms to part geometry without permanent spring back."],
      ["Load-bearing brackets.", "Vibration and sustained load.", "Maintains clamp load through thermal cycling."],
    ],
    service: "Validated through ASTM D638 tensile testing, stress relaxation protocols, and thermal reliability testing across thermal cycling conditions. Data > claims: All performance data generated through standardised, reproducible test protocols.",
    table: [["Density (g/cm3)", "1.45"], ["Color", "Black"]],
    others: ["mechanical", "chemical"], othersSub: "Engineered solutions for specific failure modes, backed by advanced failure analysis services.",
    news: "Each engagement begins with the failure mode, informed by thermal reliability testing, not the material.",
  },
  chemical: {
    name: "Chemical", code: "NOWE",
    hero: "Exceptional surface hardness paired with intrinsic self-lubrication properties, redefining boundary layer interactions for advanced chemical resistance solutions.",
    validation: "NOWE eliminates kinetic friction and abrasive degradation in high-velocity mechanical systems without external lubrication, supporting environments that require rigorous chemical resistance testing.",
    cells: [
      { title: "Surface Crystalline Density", text: "Nanoscale surface alignment that prevents particulate ingress and abrasive degradation." },
      { title: "Intrinsic Lubrication", text: "Molecular bond networks that provide low-friction interfaces without external lubricants." },
      { title: "Abrasive Mitigation", text: "Self-polishing mechanism that improves surface finish during the initial run-in period." },
      { title: "Thermal Dissipation", text: "High thermal conductivity to prevent localized overheating during high-speed friction events." },
    ],
    world: flow + "supporting industrial chemical resistance capabilities previously thought impossible for thermoset systems.",
    uses: [
      ["Seals and gaskets.", "Continuous fuel and oil exposure.", "No swelling or property loss in hydrocarbon environments."],
      ["Protective coatings.", "Industrial chemical processing.", "Maintains barrier properties under acid and solvent exposure."],
      ["Downhole equipment.", "High temperature with corrosive fluids.", "Structural stability in oil and gas extraction conditions."],
    ],
    service: "Validated through ASTM D638 tensile testing and stress relaxation protocols across thermal cycling conditions. Data > claims: All performance data generated through standardised, reproducible test protocols.",
    table: [["Density (g/cm3)", "1.45"], ["Color", "Black & Red"]],
    others: ["thermal", "mechanical"], othersSub: "Engineered solutions for specific failure modes, supported by expert failure analysis services.",
    news: "Each engagement begins with the failure mode, informed by materials science research, not the material.",
  },
  mechanical: {
    name: "Mechanical", code: "REVN",
    hero: "REVN enables self-healing and damage reversal in components subjected to impact or overload conditions, delivering advanced mechanical durability solutions. Reversible bonding mechanism allows reformation of damaged material structure.",
    validation: "Testing protocols conducted under aerospace environment simulations and mechanical testing services to ensure equilibrium preservation.",
    cells: [
      { title: "Shock Absorption", text: "Advanced visco-elastic response that converts kinetic energy into manageable thermal dissipation." },
      { title: "Stress Pulse Attenuation", text: "Disruption of acoustic waves within the material to prevent internal delamination during impact." },
      { title: "Geometric Recovery", text: "Rapid return to original dimensions after high-deformation impact events without residual stress." },
      { title: "Impact Resilience", text: "Maintains structural load-bearing capacity even after significant regional impact damage." },
    ],
    world: flow + "providing capabilities for impact resistant materials previously thought impossible for thermoset systems.",
    uses: [
      ["Impact-prone housings.", "Drop and shock events.", "Recovers geometry after deformation without replacement."],
      ["Structural adhesive joints.", "Peel and shear fatigue.", "Bond re-forms under thermal activation after partial failure."],
      ["Wearable device frames.", "Repeated flex and impact.", "Restores stiffness profile after damage event."],
    ],
    service: "Impact recovery validated through drop-test, impact testing services, and flexural fatigue protocols per IEC 62368.",
    table: [["Melting Point (°C)", "215"], ["Thermal Conductivity (W/mK)", "0.12"]],
    others: ["thermal", "chemical"], othersSub: "Engineered solutions for specific failure modes, supported by expert failure analysis services.",
    news: "Each engagement begins with the failure mode, informed by materials engineering insights, not the material.",
  },
};
