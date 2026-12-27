// Problem areas on the waterproofing page's house image (public/waterproof/home-cutaway-waterproofing.jpg).
// Each dot opens a side panel with the area's common problems and the fix we recommend.
// Pictures live in public/waterproof/problems/ (replace them with real site photos, same names).

export type Problem = {
  name: string; // tab label, e.g. "Dampness"
  img: string; // file name in public/waterproof/problems, without ".webp"
  text: string;
  causes: string;
  impact: string;
};

export type Spot = {
  id: string;
  x: number; // dot position on the image, % from the left
  y: number; // % from the top
  title: string; // area name, e.g. "Ceiling"
  short: string; // shown when hovering the dot
  problems: Problem[];
  system: { step: string; text: string }[]; // "Our recommended system"
};

export type Mode = "Interior" | "Exterior";

const img = (name: string) => `/waterproof/problems/${name}.webp`;
export const problemImage = img;

export const SPOTS: Record<Mode, Spot[]> = {
  Interior: [
    {
      id: "ceiling",
      x: 31,
      y: 29,
      title: "Ceiling",
      short: "Damp patches and peeling paint on the ceiling",
      problems: [
        {
          name: "Dampness",
          img: "ceiling-stain",
          text: "Water seeps into the ceiling slab from the terrace, a bathroom or pipes on the floor above.",
          causes: "Cracks in the terrace or slab above, leaking pipes, or worn-out waterproofing.",
          impact: "Brown stains, fungus and falling plaster; over time it can rust the steel inside the slab.",
        },
        {
          name: "Peeling paint",
          img: "peeling-paint",
          text: "Moisture trapped behind the paint pushes it off the ceiling in bubbles and flakes.",
          causes: "Painting over a damp surface, or water still entering from above.",
          impact: "Repainting does not last until the moisture source is fixed.",
        },
      ],
      system: [
        { step: "Inspect", text: "Find the exact source with a moisture meter and a check of the floor above." },
        { step: "Repair", text: "Seal cracks and joints in the slab or terrace above." },
        { step: "Protect", text: "Apply a waterproof coat and damp-proof primer to the ceiling." },
        { step: "Finish", text: "Repaint with a washable, anti-fungal ceiling finish." },
      ],
    },
    {
      id: "walls",
      x: 50,
      y: 38,
      title: "Interior walls",
      short: "Patches, salt marks and fungus on inside walls",
      problems: [
        {
          name: "Efflorescence",
          img: "efflorescence",
          text: "White, powdery salt deposits appear on the wall surface as water dries out of it.",
          causes: "Water moving through bricks and plaster, carrying salts to the surface.",
          impact: "Paint loses its grip and peels; the plaster can turn soft and crumbly.",
        },
        {
          name: "Fungus",
          img: "fungus",
          text: "Black or green spots spread in corners and behind furniture where walls stay damp.",
          causes: "Constant dampness with little air flow or sunlight.",
          impact: "Musty smell, stained walls and an unhealthy room, especially for children.",
        },
        {
          name: "Damp patches",
          img: "wall-damp",
          text: "Darker, wet-looking areas spread across the wall, often with a stained edge.",
          causes: "Rain entering through outside walls, leaking pipes, or rising damp.",
          impact: "Peeling paint, weak plaster and damage to wooden furniture against the wall.",
        },
      ],
      system: [
        { step: "Inspect", text: "Measure moisture and trace where the water comes from." },
        { step: "Treat", text: "Remove salts and fungus; repair weak plaster." },
        { step: "Protect", text: "Apply a damp-proof primer that blocks moisture." },
        { step: "Finish", text: "Repaint with an anti-fungal, washable finish." },
      ],
    },
    {
      id: "bathroom",
      x: 66,
      y: 40,
      title: "Bathroom",
      short: "Water leaking through tiles, joints and pipes",
      problems: [
        {
          name: "Tile joint leakage",
          img: "tile-leak",
          text: "Water gets through cracked or worn tile joints and spreads into the wall behind.",
          causes: "Old or cracked grout, gaps around fittings, and leaking concealed pipes.",
          impact: "Damp patches on walls next door and stains on the ceiling below.",
        },
        {
          name: "Damp walls",
          img: "wall-damp",
          text: "Walls around the bathroom stay damp and the paint keeps blistering.",
          causes: "Moisture moving out from the wet area through the wall.",
          impact: "Fungus, smell and repeated repainting of the rooms nearby.",
        },
      ],
      system: [
        { step: "Inspect", text: "Check tile joints, fittings and pipe pressure for leaks." },
        { step: "Repair", text: "Re-grout joints with waterproof filler and seal pipe points." },
        { step: "Protect", text: "Add a waterproof layer where tiles are replaced." },
        { step: "Finish", text: "Treat and repaint damp walls next to the bathroom." },
      ],
    },
    {
      id: "kitchen",
      x: 26,
      y: 64,
      title: "Kitchen",
      short: "Moisture near the sink and outer walls",
      problems: [
        {
          name: "Damp near sink",
          img: "wall-damp",
          text: "Water from the sink and counter seeps into the wall and the cabinets below.",
          causes: "Gaps around the sink, leaking pipe joints and splash water.",
          impact: "Swollen cabinets, peeling paint and a damp smell.",
        },
        {
          name: "Fungus",
          img: "fungus",
          text: "Mould grows behind cabinets and in corners where steam and damp collect.",
          causes: "Steam from cooking, poor ventilation and hidden leaks.",
          impact: "Stained walls and an unhygienic cooking area.",
        },
      ],
      system: [
        { step: "Inspect", text: "Check pipes, sink edges and the wall behind cabinets." },
        { step: "Repair", text: "Seal gaps around the sink and pipe joints." },
        { step: "Protect", text: "Damp-proof the lower wall." },
        { step: "Finish", text: "Repaint with a moisture-resistant, washable finish." },
      ],
    },
  ],
  Exterior: [
    {
      id: "terrace",
      x: 47,
      y: 18,
      title: "Terrace & roof",
      short: "Rainwater soaking through the roof slab",
      problems: [
        {
          name: "Water ponding",
          img: "terrace-ponding",
          text: "Rainwater stands on the terrace and slowly soaks into the slab.",
          causes: "Poor slope, blocked drains and cracks in the roof surface.",
          impact: "Leaks and stains on the top floor ceiling, especially in the monsoon.",
        },
        {
          name: "Cracks",
          img: "wall-cracks",
          text: "Heat and rain open up cracks in the roof surface and joints.",
          causes: "Daily heating and cooling of the slab, and old waterproofing.",
          impact: "Water finds its way through the cracks into the rooms below.",
        },
      ],
      system: [
        { step: "Inspect", text: "Check slope, drains, cracks and joints on the terrace." },
        { step: "Repair", text: "Clean the surface and fill cracks." },
        { step: "Protect", text: "Apply an elastic, heat-reflective waterproof coating." },
        { step: "Drain", text: "Make sure water flows off the terrace quickly." },
      ],
    },
    {
      id: "walls",
      x: 88,
      y: 38,
      title: "Exterior walls",
      short: "Cracks that let rain into the walls",
      problems: [
        {
          name: "Hairline cracks",
          img: "wall-cracks",
          text: "Thin cracks in the outside plaster let rainwater into the wall.",
          causes: "Settling of the building, heat and moisture movement.",
          impact: "Damp patches inside after rain, and the cracks keep growing.",
        },
        {
          name: "Peeling paint",
          img: "peeling-paint",
          text: "Exterior paint fades, blisters and peels off in patches.",
          causes: "Moisture behind the paint and strong sun and rain.",
          impact: "The wall is left unprotected and absorbs more water.",
        },
      ],
      system: [
        { step: "Inspect", text: "Check cracks, joints and paint condition on all sides." },
        { step: "Repair", text: "Fill cracks with a flexible crack filler." },
        { step: "Protect", text: "Apply a waterproof base coat." },
        { step: "Finish", text: "Paint with a weather-proof exterior finish." },
      ],
    },
    {
      id: "balcony",
      x: 40,
      y: 52,
      title: "Balcony & sunshade",
      short: "Water collecting on the balcony and dripping below",
      problems: [
        {
          name: "Algae & moss",
          img: "algae",
          text: "Green and black streaks grow where water runs off and stays damp.",
          causes: "Water collecting on the balcony and dripping down the walls.",
          impact: "Ugly stains and a surface that keeps absorbing water.",
        },
        {
          name: "Ceiling stains below",
          img: "ceiling-stain",
          text: "The ceiling under the balcony shows wet patches and tide marks.",
          causes: "Water soaking through the balcony floor and joints.",
          impact: "Peeling paint and weakened plaster under the balcony.",
        },
      ],
      system: [
        { step: "Inspect", text: "Check the slope and joints between floor and wall." },
        { step: "Repair", text: "Correct the slope and seal the joints." },
        { step: "Protect", text: "Coat the balcony surface with waterproofing." },
        { step: "Finish", text: "Clean algae and repaint with an anti-algae finish." },
      ],
    },
    {
      id: "boundary",
      x: 9,
      y: 70,
      title: "Boundary walls",
      short: "Rising damp and algae on compound walls",
      problems: [
        {
          name: "Rising damp",
          img: "rising-damp",
          text: "Moisture from the ground climbs up the wall, leaving a damp band and salt line.",
          causes: "No damp barrier at the base of the wall, and wet soil.",
          impact: "Paint and plaster crumble from the bottom up.",
        },
        {
          name: "Algae",
          img: "algae",
          text: "Green and black patches spread over walls that stay damp.",
          causes: "Rain, shade and water splashing from the ground.",
          impact: "Stained walls and faster damage to the plaster.",
        },
      ],
      system: [
        { step: "Inspect", text: "Check how high the damp rises and the plaster condition." },
        { step: "Treat", text: "Clean algae and remove loose plaster." },
        { step: "Protect", text: "Treat the base of the wall against rising damp." },
        { step: "Finish", text: "Repaint with an anti-algae exterior finish." },
      ],
    },
    {
      id: "tank",
      x: 69,
      y: 16,
      title: "Water tank & parapet",
      short: "Leaks around the tank, pipes and parapet walls",
      problems: [
        {
          name: "Parapet cracks",
          img: "wall-cracks",
          text: "Cracks form where the parapet meets the roof slab.",
          causes: "Heat movement and weak joints.",
          impact: "Water runs down inside the walls of the top floor.",
        },
        {
          name: "Damp below tank",
          img: "wall-damp",
          text: "Walls under the water tank and pipes stay damp.",
          causes: "Leaking pipe joints and tank overflow.",
          impact: "Damp patches and fungus on walls below.",
        },
      ],
      system: [
        { step: "Inspect", text: "Check pipe joints, tank base and parapet joints." },
        { step: "Repair", text: "Seal pipe entry points and repair cracks." },
        { step: "Protect", text: "Coat the tank area and parapet with waterproofing." },
        { step: "Finish", text: "Repaint affected walls below." },
      ],
    },
  ],
};
