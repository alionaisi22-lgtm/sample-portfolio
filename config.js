// Client-editable brand, portfolio content, service inventory, and contact links.
// Leaving a contact URL empty keeps its demo placeholder in place.
window.APEX = {
  company: "APEX Automotive", wordmark: "APEX", descriptor: "Automotive", slogan: "Precision in Every Detail.",
  contacts: [
    {label:"Workshop address", value:"[Street, city, country]"},
    {label:"Opening hours", value:"[Working days and hours]"},
    {label:"Phone", value:"[Workshop phone number]", url:""},
    {label:"Email", value:"[Workshop email address]", url:""},
    {label:"Google Maps", value:"[Workshop map link]", url:""},
    {label:"WhatsApp", value:"[Workshop WhatsApp number]", url:""},
    {label:"Instagram", value:"[Instagram profile]", url:""},
    {label:"Facebook", value:"[Facebook page]", url:""}
  ],
  services: [
    {name:"General Maintenance", full:"General vehicle maintenance", icon:"wrench", summary:"Routine inspections and essential upkeep for everyday reliability.", detail:"Start with a review of the vehicle’s service history and the things you’ve noticed on the road.", items:["Fluid levels and visible leaks","Tyre condition and pressure","A maintenance plan for your vehicle"]},
    {name:"Engine Diagnostics", full:"Engine diagnostics and repair", icon:"engine", summary:"Pinpoint engine faults and restore smooth, responsive performance.", detail:"A warning light is a starting point. A technician links fault codes with physical checks before recommending a repair.", items:["Warning light and fault-code review","Targeted engine testing","Repair options explained before work begins"]},
    {name:"Oil & Filter Service", full:"Oil and filter replacement", icon:"oil", summary:"Fresh oil and clean filtration to protect the heart of your vehicle.", detail:"Engine oil and the oil filter work together to lubricate and protect moving parts.", items:["Review the vehicle’s oil specification","Replace engine oil and filter","Check the final oil level and inspect for leaks"]},
    {name:"Brakes & Suspension", full:"Brake and suspension services", icon:"disc", summary:"Confident stopping power and composed handling on every drive.", detail:"Changes in braking feel, vibration, or ride quality help guide a focused inspection.", items:["Pad and rotor condition","Suspension wear and visible damage","A clear explanation of recommended repairs"]},
    {name:"Electrical Diagnostics", full:"Electrical system diagnostics", icon:"battery", summary:"Trace starting, charging, and electrical faults to their source.", detail:"Electrical testing follows the symptom through the relevant circuit.", items:["Battery condition","Charging and starting systems","Wiring and connector checks"]},
    {name:"Air Conditioning", full:"Air conditioning maintenance", icon:"snow", summary:"Keep cabin cooling consistent and airflow comfortable.", detail:"A cooling complaint calls for a check of airflow, controls, and system performance.", items:["Cabin airflow assessment","Cooling performance check","Leak inspection when indicated"]},
    {name:"Transmission Care", full:"Transmission services", icon:"gear", summary:"Investigate shift concerns and maintain smooth power delivery.", detail:"Shift behaviour and the vehicle’s service schedule guide the assessment.", items:["Shift-quality review","Fluid condition where applicable","Vehicle-specific service options"]},
    {name:"Preventive Care", full:"Preventive maintenance", icon:"shield", summary:"Plan service around your mileage, driving habits, and vehicle.", detail:"Turn the manufacturer’s service intervals into an easy-to-follow maintenance plan.", items:["Review upcoming service intervals","Prioritise wear items","Plan the next inspection"]}
  ],
  journey: [
    ["Vehicle inspection","We listen to your concerns and check the vehicle’s condition."],
    ["Advanced diagnostics","Targeted tests help identify what’s causing the symptom."],
    ["Professional maintenance","We explain the options and carry out the work you approve."],
    ["Final quality verification","We recheck the work and walk you through the result."]
  ],
  hotspots: [
    {service:1,label:"Engine",x:29,y:43},
    {service:3,label:"Brakes and suspension",x:21,y:63},
    {service:4,label:"Electrical systems",x:10,y:51},
    {service:5,label:"Cabin cooling",x:46,y:37},
    {service:6,label:"Transmission",x:49,y:62}
  ],
  gallery: [
    {name:"The service bay",file:"workshop",alt:"Red performance car between lifts and tool cabinets in an illustrative service bay"},
    {name:"Hands-on inspection",file:"technician",alt:"Mechanic examining the exposed components of an engine"},
    {name:"Diagnostic equipment",file:"diagnostics",alt:"Technician using a diagnostic tablet beside the engine"}
  ],
  reasons: [
    ["message","Transparent communication","See what needs attention, why it matters, and what the work involves."],
    ["target","Attention to detail","Each visit ends with a check of the work carried out."],
    ["pulse","Modern diagnostics","Electronic readings and physical inspections inform the repair plan."],
    ["user","Customer-focused service","Your observations and priorities shape the conversation."]
  ],
  quotes: [
    ["I came in with a warning light. Seeing the findings and talking through the options made the next step easy.","Engine diagnostic visit"],
    ["I could see which maintenance items needed attention now and which ones could wait.","Preventive maintenance visit"],
    ["The handover made a difference. I understood what had been checked and what to look out for next.","Brake service visit"]
  ]
};
