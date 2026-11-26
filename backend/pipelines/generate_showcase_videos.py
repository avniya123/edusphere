"""
Generates EduSphere's showcase educational WebM (VP80) videos, PNG thumbnails,
and WebVTT captions directly using the PyTorch CUDA + Pillow + OpenCV pipeline
in `backend/gpu_rag_service.py`.

Run:
    C:\\Users\\admin\\AppData\\Local\\Programs\\Python\\Python311\\python.exe backend/pipelines/generate_showcase_videos.py
"""

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]  # repository root (this file: backend/pipelines/)
sys.path.insert(0, str(ROOT))

from backend.gpu_rag_service import (  # noqa: E402
    VIDEO_OUT_DIR,
    SceneRenderInput,
    SemanticSearchRequest,
    VideoRenderRequest,
    get_status,
    render_webm_video,
    semantic_search,
)


def _s(
    n: int,
    label: str,
    title: str,
    caption: str,
    example: str,
    focus: str,
    start: float,
    end: float,
) -> SceneRenderInput:
    return SceneRenderInput(
        sceneNumber=n,
        conceptLabel=label,
        title=title,
        caption=caption,
        realLifeExample=example,
        visualFocus=focus,
        startSec=start,
        endSec=end,
    )


SHOWCASE_SPECS = [
    VideoRenderRequest(
        slug="water-cycle",
        title="The Water Cycle (Evaporation to Rain)",
        subjectLabel="Class 6 Science",
        theme="science-water-cycle",
        fps=12,
        scenes=[
            _s(
                1,
                "Introduction: Nature's Water Loop",
                "Scene 1 - Intro: Where Does Rain Come From?",
                "Warm sunlight heats rivers and ponds so Earth's water starts a continuous skyward journey.",
                "Ponds shrink in summer and fill again during monsoon rains.",
                "sun-landscape",
                0,
                15,
            ),
            _s(
                2,
                "Evaporation: Liquid to Invisible Vapour",
                "Scene 2 - Evaporation: Rising Water Vapour",
                "Solar heat turns liquid water on lakes and clothes into invisible water vapour rising upward.",
                "Wet clothes drying in bright afternoon sunlight.",
                "evaporation",
                15,
                30,
            ),
            _s(
                3,
                "Condensation: Clouds Form in Cool Air",
                "Scene 3 - Condensation: Cooling into Tiny Droplets",
                "High in the cooler sky, water vapour cools down and condenses into millions of cloud droplets.",
                "Tiny water droplets forming outside an ice-cold glass of water.",
                "condensation",
                30,
                45,
            ),
            _s(
                4,
                "Precipitation: Heavy Clouds Release Rain",
                "Scene 4 - Precipitation: Rain Falls Back to Earth",
                "When droplets merge and grow too heavy for air currents, they fall back as rain.",
                "Like a soaked sponge releasing excess water drops downward.",
                "precipitation",
                45,
                60,
            ),
            _s(
                5,
                "Collection & Cycle Continuity",
                "Scene 5 - Collection: Rivers Refill & Loop Repeats",
                "Rainwater flows across soil into streams, lakes, and oceans ready for the sun to warm again.",
                "Rainwater flowing through street drains into neighborhood lakes.",
                "collection",
                60,
                75,
            ),
            _s(
                6,
                "Quick Check: Name the 4 Stages",
                "Scene 6 - Quick Check: Recap & Concept Question",
                "Which stage forms clouds from cool water vapour? Answer: Condensation!",
                "Check cloud formation vs wet clothes drying before advancing.",
                "check",
                75,
                90,
            ),
        ],
    ),
    VideoRenderRequest(
        slug="ohms-law",
        title="Ohm's Law & Series Resistance",
        subjectLabel="Class 10 Physics",
        theme="physics-ohms-law",
        fps=12,
        scenes=[
            _s(1, "Voltage Push (V)", "Scene 1 - What Drives Current?", "A cell provides potential difference V pushing electric charge through wires.", "AA battery powering a torch bulb.", "concept", 0, 18),
            _s(2, "Current Flow (I)", "Scene 2 - Electrons in Motion", "Current I (amperes) measures how much charge flows per second.", "Brighter LED when current increases.", "concept", 18, 36),
            _s(3, "Resistance (R)", "Scene 3 - Opposition to Flow", "Resistors limit electric current to protect delicate circuit parts.", "Nichrome coil inside an electric heater.", "concept", 36, 54),
            _s(4, "V = I x R Formula", "Scene 4 - Ohm's Law Relation", "At constant temperature, doubling voltage doubles current for fixed R.", "Adjusting a fan regulator changes resistance and speed.", "concept", 54, 72),
            _s(5, "Quick Check", "Scene 5 - Solve V=12V, R=4 Ohm", "Divide voltage by resistance: I = 12 / 4 = 3 Amperes.", "Verify meter reading in Virtual Science Lab.", "check", 72, 90),
        ],
    ),
    VideoRenderRequest(
        slug="curved-mirrors",
        title="Reflection at Curved Mirrors",
        subjectLabel="Class 10 Physics",
        theme="physics-optics",
        fps=12,
        scenes=[
            _s(1, "Concave vs Convex", "Scene 1 - Meet Spherical Mirrors", "Curved mirrors are slices of a hollow reflecting sphere.", "Steel spoon inner side vs outer back side.", "concept", 0, 18),
            _s(2, "Principal Focus F", "Scene 2 - Parallel Rays Converge", "Rays parallel to the principal axis meet at Focus F on a concave mirror.", "Focusing sunlight at one hot bright spot.", "concept", 18, 36),
            _s(3, "Mirror Formula", "Scene 3 - 1/f = 1/v + 1/u", "Calculate image distance v and magnification cleanly using sign convention.", "Dentist mirror enlarges tooth details when held close.", "concept", 36, 54),
            _s(4, "Convex Rear-View", "Scene 4 - Wide Erect Images", "Convex mirrors diverge rays to always produce smaller, upright wide views.", "Scooter side rear-view mirror shows whole road behind.", "concept", 54, 72),
            _s(5, "Quick Check", "Scene 5 - Choose the Right Mirror", "Which mirror always gives a wide upright rear view? Convex mirror!", "Solar cookers use concave dishes to concentrate heat.", "check", 72, 90),
        ],
    ),
    VideoRenderRequest(
        slug="rectangle-area",
        title="Perimeter & Area of Rectangles",
        subjectLabel="Class 6 Mathematics",
        theme="math-geometry",
        fps=12,
        scenes=[
            _s(1, "Length & Breadth", "Scene 1 - Identify Sides l and b", "Opposite sides of a rectangle are equal and every corner is 90 degrees.", "Classroom whiteboard or notebook page.", "concept", 0, 16),
            _s(2, "Perimeter Walk", "Scene 2 - Boundary P = 2(l + b)", "Perimeter traces all four outer edges once around the shape.", "Putting wooden beading around a notice board.", "concept", 16, 32),
            _s(3, "Unit Squares", "Scene 3 - Count Inside Space", "Area counts how many 1 cm x 1 cm tiles cover the interior without gaps.", "Counting square floor tiles in a room.", "concept", 32, 48),
            _s(4, "Area = l x b", "Scene 4 - Multiply Rows x Columns", "For length 8 cm and breadth 5 cm, Area = 8 x 5 = 40 sq cm.", "Calculating wrapping paper needed for a gift box.", "concept", 48, 64),
            _s(5, "Quick Check", "Scene 5 - Practice 9m x 4m Room", "Area = 9 x 4 = 36 sq m; Perimeter = 2(9 + 4) = 26 m.", "Always include sq units for Area!", "check", 64, 80),
        ],
    ),
    VideoRenderRequest(
        slug="solar-system",
        title="The Sun & Eight Planets in Orbit",
        subjectLabel="Class 5-6 Science",
        theme="science-astronomy",
        fps=12,
        scenes=[
            _s(1, "Our Star: The Sun", "Scene 1 - Heart of the Solar System", "The Sun holds 99.8% of the system's mass and warms every planet.", "Sunlight takes ~8 minutes to reach Earth.", "concept", 0, 18),
            _s(2, "Inner Rocky Planets", "Scene 2 - Mercury, Venus, Earth, Mars", "Four rocky worlds orbit closest to the Sun with solid surfaces.", "Earth sits in the habitable liquid-water zone.", "concept", 18, 36),
            _s(3, "Gas & Ice Giants", "Scene 3 - Jupiter, Saturn, Uranus, Neptune", "Giant outer planets have deep atmospheres and icy ring systems.", "Saturn's bright rings are visible through small telescopes.", "concept", 36, 54),
            _s(4, "Rotation vs Revolution", "Scene 4 - Day, Night & Seasons", "Spinning on its axis makes day and night; orbiting makes a year.", "One full Earth orbit around the Sun equals 365.25 days.", "concept", 54, 72),
            _s(5, "Quick Check", "Scene 5 - Planetary Order", "Order from Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.", "Gravity keeps every planet in a stable ellipse.", "check", 72, 90),
        ],
    ),
    VideoRenderRequest(
        slug="plant-growth",
        title="Photosynthesis & Parts of a Plant",
        subjectLabel="Class 3-6 Science",
        theme="science-botany",
        fps=12,
        scenes=[
            _s(1, "Seed Germination", "Scene 1 - Root Down, Shoot Up", "With water, air, and warmth, a seed sprouts roots downward and shoots up.", "Soaked green gram sprouts inside cotton.", "concept", 0, 15),
            _s(2, "Roots & Stem", "Scene 2 - Transport Network", "Roots absorb water and minerals; stems carry sap up to every leaf.", "Coloured water rising through a balsam stem.", "concept", 15, 30),
            _s(3, "Leaves Make Food", "Scene 3 - Green Kitchen Factory", "Chlorophyll captures sunlight to combine water and CO2 into food.", "Broad green leaves facing morning sunlight.", "concept", 30, 45),
            _s(4, "Oxygen Release", "Scene 4 - Clean Air for Earth", "During photosynthesis, plants release fresh oxygen through stomata.", "Air bubbles rising from an underwater hydrilla sprig.", "concept", 45, 60),
            _s(5, "Quick Check", "Scene 5 - Three Key Inputs", "Plants need sunlight, water, and carbon dioxide to make glucose.", "Save trees to keep Earth's oxygen cycle balanced.", "check", 60, 75),
        ],
    ),
    VideoRenderRequest(
        slug="fractions-visual",
        title="Fractions as Parts of a Whole",
        subjectLabel="Class 3-6 Mathematics",
        theme="math-fractions",
        fps=12,
        scenes=[
            _s(1, "Equal Parts Only", "Scene 1 - Fair Sharing Matters", "Fractions require dividing a whole object into strictly equal parts.", "Cutting a round chapati into 4 equal quarters.", "concept", 0, 15),
            _s(2, "Numerator & Denominator", "Scene 2 - Top & Bottom Numbers", "Denominator tells total equal parts; Numerator counts selected parts.", "3 out of 4 pizza slices eaten = 3/4.", "concept", 15, 30),
            _s(3, "Equivalent Fractions", "Scene 3 - 1/2 Equals 2/4 Equals 4/8", "Multiplying numerator and denominator by the same number keeps value equal.", "Half a chocolate bar matches two quarters.", "concept", 30, 45),
            _s(4, "Compare Fractions", "Scene 4 - Visual Bar Comparison", "With the same denominator, the larger numerator is the bigger fraction.", "5/8 of a ribbon is longer than 3/8.", "concept", 45, 60),
            _s(5, "Quick Check", "Scene 5 - Add 2/5 + 1/5", "Same denominator: add numerators 2 + 1 = 3, giving 3/5!", "Check equal slice sizes before combining fractions.", "check", 60, 75),
        ],
    ),
]


def ensure_player_tour_thumb() -> None:
    thumb_path = VIDEO_OUT_DIR / "thumb-player-tour.png"
    if not thumb_path.exists():
        import cv2
        import numpy as np
        from PIL import Image, ImageDraw
        img = Image.new("RGB", (640, 360), (30, 27, 75))
        draw = ImageDraw.Draw(img)
        draw.rounded_rectangle([24, 24, 616, 336], radius=24, outline=(99, 102, 241), width=4)
        draw.text((48, 120), "EduSphere Interactive Player Tour", fill=(255, 255, 255))
        draw.text((48, 165), "Play, speed control, captions & synchronized visual scenes", fill=(165, 180, 252))
        cv2.imwrite(str(thumb_path), cv2.cvtColor(np.array(img), cv2.COLOR_RGB2BGR))


def main() -> None:
    status = get_status()
    print("GPU Status:", status.model_dump())

    ensure_player_tour_thumb()
    for spec in SHOWCASE_SPECS:
        res = render_webm_video(spec)
        print(f"Rendered {res['slug']}: {res['bytes']} bytes in {res['renderTimeMs']} ms (CUDA={res['cudaUsed']})")

    search_res = semantic_search(
        SemanticSearchRequest(
            query="water vapour cools to form clouds",
            documents=[
                "Evaporation turns liquid puddle water into invisible vapour under sunlight.",
                "Condensation happens high in cool air when vapour forms tiny cloud droplets.",
                "Ohm's law relates voltage, electric current, and circuit resistance.",
            ],
            top_k=2,
        )
    )
    print("GPU Semantic Search Test:", json.dumps(search_res))


if __name__ == "__main__":
    main()
