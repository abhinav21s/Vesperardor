"""Shared adult rig, riding pilot and interchangeable citizens."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from actors import Skin, reset, relief, move
from math import exp, sqrt, sin, cos, pi, tau

sides = (-1, 1)
hip, ch, h = "Pelvis", "Chest", "Head"
trim, boot, dark = "dcaf70", "462b26", "281e24"
bones = [
    (hip, (0, 0, 0.89), None),
    (ch, (0, 0, 1.07), hip),
    (h, (0, 0, 1.503), ch),
    ("Blink", (0, 0.083, 1.618), h),
]
for s in sides:
    bones.append(("Forearm" + str(s), (s * 0.26, 0.083, 0.819), None))
    for label, x, y, z in [
        ("Elbow", 0.261, 0.01, 1.109),
        ("Hand", 0.26, 0.083, 0.819),
        ("Knee", 0.11, 0.014, 0.488),
        ("Boot", 0.11, 0, 0.085),
    ]:
        bones.append((label + str(s), (s * x, y, z), None))


def pose(name, t):
    a = t * tau
    swing = sin(a)
    walk = name in ["Walk", "Carry"]
    ride = name == "Ride"
    sit = name == "Sit"
    bend = (
        0.029 * cos(a * 2)
        if ride
        else 0.045 * sin(a)
        if name == "Work"
        else 0.015 * swing
    )
    b = {
        hip: move(
            (
                0.016 * swing if walk else 0,
                0,
                -0.816 if ride else -0.37 if sit else 0.016 * cos(2 * a) if walk else 0,
            )
        ),
        ch: move(
            r=(bend + (0.094 if ride else 0.006), 0.012 * swing, 0.047 * swing),
            s=(1, 1 + 0.009 * cos(a), 1),
        ),
        h: move(r=(-0.55 * bend, 0, 0.085 * sin(a + 0.64))),
        "Blink": move(s=(1, 1 - 0.96 * max(0, 1 - abs(t - 0.5) * 26), 1)),
    }
    for s in sides:
        k = str(s)
        u = (t + (0.5 if s == 1 else 0)) % 1
        w = max(0, (u - 0.5833333) / 0.4166667)
        lift = 0.101 * sin(pi * w) ** 2
        f = (0.292 - u + w * w * (3 - 2 * w)) if walk else 0
        b["Boot" + k] = move(
            (s * 0.386, 0.23, -0.783)
            if ride
            else (0, 0.39, 0)
            if sit
            else (0, f, lift if walk else 0)
        )
        b["Knee" + k] = move(
            (s * 0.399, 0.312, -0.726)
            if ride
            else (0, 0.392, 0.005)
            if sit
            else (0, 0.49 * f + lift, 0.42 * lift + 0.052 * f * f)
            if walk
            else (0, 0, 0)
        )
        elbow = (0, 0, 0)
        hand = (0, 0, 0)
        if ride:
            elbow = (s * 0.026, 0.051, -0.811 + 0.012 * swing)
            hand = (-s * 0.065, 0.294, -0.608)
        elif name in ["Carry", "Work"] or sit:
            v = 0.064 * sin(a + s) if name == "Work" else 0
            elbow = (s * 0.021, 0.072, -0.36 if sit else 0.008)
            hand = (-s * 0.092, 0.272 + v, 0.261 + v if not sit else -0.24)
        elif name == "Talk" and s == 1:
            elbow = (0.059, 0.059, 0.019)
            hand = (0.039, 0.251 + 0.082 * swing, 0.39 + 0.105 * cos(a))
        elif walk:
            elbow = (0, -f * 0.38, 0.014)
            hand = (0, -f * 0.74, 0.038)
        else:
            hand = (s * 0.008, 0.023 * swing, 0.009 * cos(a))
        b["Hand" + k] = move(hand)
        b["Forearm" + k] = move(
            hand,
            (
                -1.76
                if ride
                else -1.64
                if name in ["Carry", "Work"] or sit
                else -2
                if name == "Talk" and s == 1
                else 0,
                0,
                0,
            ),
        )
        b["Elbow" + k] = move(elbow)
    return b


def build(i, low, pilot=False):
    reset()
    m = Skin("Pilot" if pilot else "Citizen", bones, relief("Weave"), low)
    rings, cord, oval = m.rings, m.cord, m.oval

    def line(color, pts, b=h, n=7):
        cord(color, pts, 0.003, b, n)

    woman = i >= 4
    # Individual widths, jaw, chin, nose length, eye spacing, cheek volume.
    width, jaw, chin, nose, eyes, cheek = [
        (1.04, 0.94, 1, 0.99, 0.034, 0.007),
        (1.13, 1.1, 0.9, 0.88, 0.036, 0.011),
        (0.93, 0.81, 1.09, 1.18, 0.031, 0.004),
        (1.02, 1.04, 0.96, 1.1, 0.032, 0.009),
        (0.96, 0.78, 1, 1, 0.032, 0.007),
        (1.04, 0.94, 0.91, 0.88, 0.035, 0.01),
        (0.89, 0.73, 1.064, 1.08, 0.03, 0.006),
        (1, 0.84, 0.95, 0.96, 0.033, 0.009),
    ][i]
    skin = [
        "ad6946",
        "693928",
        "da9771",
        "8e513a",
        "e4ab89",
        "834330",
        "bd7953",
        "633629",
    ][i]
    hair = [
        "271d1c",
        "19191a",
        "bc8746",
        "928881",
        "322124",
        "19161b",
        "c59352",
        "665a55",
    ][i]
    cloth = [
        "653442",
        "364854",
        "82513a",
        "51414d",
        "2e464a",
        "824140",
        "54465c",
        "425464",
    ][i]
    inner = [
        "c59c74",
        "b9986c",
        "ddba86",
        "b1a083",
        "d9ba93",
        "cf9e67",
        "e8c698",
        "9b7155",
    ][i]
    belt = [
        "423031",
        "793738",
        "59382c",
        "934532",
        "90373b",
        "463334",
        "774338",
        "993d33",
    ][i]
    build = [1, 1.108, 0.933, 1.032, 0.87, 1.01, 0.915, 0.963][i]
    m.part = "Portrait"
    rings(
        skin,
        [
            (0, 0, 1.358, 0.069, 0.066),
            (0, 0, 1.493, 0.055, 0.057),
            (0, 0.009, 1.565, 0.056, 0.062),
        ],
        ch,
        16,
    )

    # Curved eye sockets, cheek plane and projecting chin.
    def face(v, a, j):
        x, y, z = v
        v.y += max(0, sin(a)) ** 2 * (
            cheek * exp(-(((abs(x) - 0.045) / 0.025) ** 2) - ((z - 1.591) / 0.018) ** 2)
            - 0.005 * exp(-(((z - 1.62) / 0.012) ** 2))
            + 0.004 * exp(-(((z - 1.641) / 0.01) ** 2))
        )
        return v

    rings(
        skin,
        [
            (0, y, 1.61 + (z - 1.61) * chin if z < 1.58 else z, x * width, d)
            for z, x, d, y in [
                (1.499, 0.019, 0.022, 0.047),
                (1.509, 0.042 * jaw, 0.053, 0.028),
                (1.531, 0.064 * jaw, 0.069, 0.014),
                (1.555, 0.073 * jaw, 0.079, 0.005),
                (1.58, 0.078, 0.086, 0),
                (1.599, 0.085, 0.087, 0),
                (1.618, 0.084, 0.086, 0),
                (1.641, 0.084, 0.089, 0),
                (1.676, 0.085, 0.093, -0.004),
                (1.709, 0.076, 0.08, -0.012),
                (1.736, 0.049, 0.059, -0.013),
                (1.745, 0.022, 0.025, -0.012),
            ]
        ],
        h,
        36,
        warp=face,
    )
    rings(
        skin,
        [
            (0, 0.079, 1.565, 0.008, 0.007),
            (0, 0.087, 1.574, 0.017 * width, 0.016 * nose),
            (0, 0.091, 1.581, 0.014 * width, 0.019 * nose),
            (0, 0.087, 1.595, 0.011, 0.013 * nose),
            (0, 0.081, 1.632, 0.012, 0.009),
            (0, 0.082, 1.645, 0.018, 0.006),
        ],
        h,
        16,
    )
    for s in sides:
        oval(skin, (0.012 * width * s, 0.088, 1.575), (0.008, 0.011, 0.005), h)
        oval("58322b", (s * 0.011, 0.098, 1.572), (0.004, 0.002, 0.0017), h)
        oval(skin, (s * 0.084 * width, 0, 1.585), (0.015, 0.018, 0.031), h)
        oval("97533c", (s * 0.09 * width, 0.014, 1.586), (0.008, 0.004, 0.017), h)
        x = eyes * s
        z = 1.618
        # Curved almond lids follow the cheek tangent. Iris is embedded into the sclera.
        radius = [0.016, 0.015, 0.017, 0.016, 0.017, 0.016, 0.016, 0.017][i]
        opening = [0.0057, 0.006, 0.0063, 0.0054, 0.007, 0.0066, 0.006, 0.0065][i]
        arc = [0.055, -0.018, 0.085, 0.04, 0.12, 0.01, 0.125, 0.055][i]
        base = 0.081 * (1 - (eyes / (width * 0.084)) ** 2) ** 0.5 + 0.0016

        def lid(u):
            return base - 0.36 * u - 0.004 * (u / radius) ** 2

        rings(
            "ebd4bb",
            [
                (
                    x + s * u,
                    lid(u) - 0.001,
                    z + u * arc,
                    0.003,
                    0.0006 + opening * (1 - (u / radius) ** 2),
                )
                for u in [radius * j / 6 for j in range(-6, 7)]
            ],
            "Blink",
            10,
            "x",
        )
        for r, y, col in [
            (0.006, base + 0.001, "603c2b"),
            (0.0041, base + 0.002, "241616"),
        ]:
            rings(
                col,
                [
                    (
                        x + s * u,
                        y - u * 0.32,
                        z + u * arc,
                        0.00135,
                        0.0003 + r * sqrt(max(0, 1 - (u / r) ** 2)),
                    )
                    for u in [r * j / 5 for j in range(-5, 6)]
                ],
                "Blink",
                8,
                "x",
            )
        oval(
            "fff2df",
            (x - 0.001, base + 0.0036, z + 0.002),
            (0.001, 0.0007, 0.001),
            "Blink",
        )
        for sign in [-1, 1]:
            line(
                "3c2320" if sign == 1 else "995f49",
                [
                    (
                        x + s * u,
                        lid(u) + 0.0006,
                        z + sign * opening * (1 - (u / radius) ** 2) + u * arc,
                        0.0014 if sign == 1 else 0.0008,
                    )
                    for u in [radius * j / 7 for j in range(-7, 8)]
                ],
                "Blink",
            )
        line(
            skin,
            [
                (
                    x + s * u,
                    lid(u) - 0.001,
                    z + 0.003 + opening * (1 - (u / radius) ** 2) + u * arc,
                    0.0031,
                )
                for u in [radius * j / 7 for j in range(-7, 8)]
            ],
            h,
        )
        line(
            hair,
            [
                (s * 0.013, 0.089, 1.637 + 0.002 * (i % 3), 0.0015),
                (s * 0.029, 0.086, 1.641 + 0.002 * (i % 3), 0.003 if woman else 0.0048),
                (s * 0.047, 0.078, 1.644 + 0.002 * (i % 4), 0.0027 if woman else 0.004),
                (s * 0.063, 0.063, 1.636, 0.0004),
            ],
            h,
        )
    lip = [0.026, 0.028, 0.022, 0.024, 0.024, 0.029, 0.021, 0.026][i]
    for upper in [True, False]:
        line(
            "994d45" if upper else "b46556",
            [
                (
                    u * lip / 0.026,
                    0.085 - 0.006 * (u / 0.026) ** 2,
                    1.545
                    + 0.003 * (u / 0.026) ** 2
                    + (0.002 + 0.002 * sin(abs(u) * 183) if upper else -0.003),
                    0.0005 + (0.003 + 0.0005 * (i % 3)) * (1 - (u / 0.026) ** 2),
                )
                for u in [-0.026, -0.018, -0.009, 0, 0.009, 0.018, 0.026]
            ],
        )
    line(
        "572b29",
        [
            (-lip, 0.081, 1.549, 0.0004),
            (-0.012, 0.089, 1.546, 0.0008),
            (0, 0.09, 1.545, 0.0008),
            (0.012, 0.089, 1.546, 0.0008),
            (lip, 0.081, 1.549, 0.0004),
        ],
        h,
        6,
    )
    m.part = "Locks"
    rings(
        hair,
        [
            (0, -0.049, 1.555, 0.072, 0.061),
            (0, -0.04, 1.648, 0.092 * width, 0.095),
            (0, -0.008, 1.696, 0.097 * width, 0.104),
            (0, -0.016, 1.735, 0.082 * width, 0.082),
            (0, -0.016, 1.758, 0.045, 0.055),
            (0, -0.014, 1.761, 0.016, 0.021),
        ],
        h,
        24,
        fold=0.035,
    )
    parting = [-0.015, 0.016, -0.034, 0.003, 0.024, -0.018, 0.042, -0.03][i]
    for s in sides:
        for j in range(4 if low else 9):
            a = j * 0.012
            line(
                hair,
                [
                    (parting + s * 0.009, 0.077 - a, 1.702 + 0.009 * sin(j + i), 0.018),
                    (s * 0.05, 0.072 - a, 1.713 + 0.014 * sin(j + i), 0.024),
                    (s * 0.083 * width, 0.052 - a, 1.683, 0.019),
                    (s * 0.091 * width, 0.022 - a, 1.628, 0.012),
                    (s * 0.088 * width, -a, 1.601, 0.003),
                ],
            )
        if not low:
            for j in range(14):
                t = j / 14
                glint = [
                    "483228",
                    "312525",
                    "e5b970",
                    "c3b7aa",
                    "50322a",
                    "392429",
                    "dfbd81",
                    "928982",
                ][i]
                line(
                    glint if j % 3 == 0 else hair,
                    [
                        (parting, 0.091 - 0.025 * t, 1.692 + 0.028 * t, 0.002),
                        (
                            s * 0.038,
                            0.099 - 0.027 * t,
                            1.694 + 0.032 * t + 0.006 * sin(i + j),
                            0.004,
                        ),
                        (s * 0.069, 0.083 - 0.022 * t, 1.685 + 0.031 * t, 0.004),
                        (s * 0.09 * width, 0.056 - 0.021 * t, 1.666 + 0.017 * t, 0.003),
                        (
                            s * 0.095 * width,
                            0.039 - 0.031 * t,
                            1.616 - 0.023 * t,
                            0.0007,
                        ),
                    ],
                    h,
                    5,
                )
        if i in (0, 3, 4, 6, 7):
            for j in range(5 if not low else 2):
                length = [0.21, 0, 0, 0.145, 0.33, 0, 0.21, 0.19][i]
                line(
                    hair,
                    [
                        (
                            s * (0.07 + 0.021 * cos(k + j)),
                            -0.082 + 0.024 * sin(j + k * 0.71),
                            1.659 - k * length / 8,
                            0.024 * (1 - (k / 9) ** 3),
                        )
                        for k in range(9)
                    ],
                )
        if i in (0, 1, 3):
            m.part = "Beard"
            for j in range(11 if not low else 5):
                a = j * pi / (22 if not low else 10)
                x = 0.078 * sin(a) * jaw
                y = 0.085 * cos(a)
                length = [0.125, 0.052, 0, 0.089][i]
                line(
                    hair,
                    [
                        (s * x, y, 1.533 + 0.073 * sin(a) ** 3, 0.012),
                        (s * x, y + 0.008, 1.502 + 0.041 * sin(a) ** 3, 0.018),
                        (s * x * 0.88, y + 0.02, 1.477 + 0.05 * sin(a) ** 2, 0.016),
                        (
                            s * x * 0.55,
                            y + 0.03,
                            1.49 - length + 0.071 * sin(a) ** 2 + 0.011 * cos(j),
                            0.002,
                        ),
                    ],
                )
            line(
                hair,
                [
                    (0, 0.094, 1.56, 0.006),
                    (s * 0.02, 0.091, 1.558, 0.009),
                    (s * 0.04, 0.078, 1.542, 0.009),
                    (s * 0.047, 0.075, 1.516, 0.002),
                ],
            )
            m.part = "Locks"
        if i == 5 or (i == 4 and s == 1):
            for j in range(3):
                line(
                    hair,
                    [
                        (
                            s * (0.099 + 0.011 * sin(k * 1.3 + j * 2.094)),
                            0.045
                            + 0.139 * min(1, k / 7)
                            + 0.009 * cos(k * 1.3 + j * 2.094),
                            1.612 - k * 0.019,
                            0.013 if k < 18 else 0.006,
                        )
                        for k in range(20)
                    ],
                )
    if i in (0, 2, 6, 7):
        oval(hair, (0, -0.107, 1.677), (0.061, 0.059, 0.06), h, 16)
    m.part = "Coat"
    hem = [0.858, 0.72, 0.667, 0.633, 0.605, 0.742, 0.688, 0.57][i]
    rings(
        cloth,
        [
            (0, 0, z, w * build, d, b)
            for z, w, d, b in [
                (hem, 0.258, 0.208, hip),
                (0.89, 0.218, 0.17, hip),
                (1.004, 0.171, 0.129, hip),
                (1.15, 0.164, 0.116, ch),
                (1.299, 0.207, 0.148, ch),
                (1.393, 0.229, 0.125, ch),
                (1.431, 0.193, 0.109, ch),
                (1.468, 0.079, 0.077, ch),
            ]
        ],
        hip,
        36,
        fold=0.044,
    )
    for z, w, d, b in [
        (hem + 0.022, 0.257, 0.211, hip),
        (hem + 0.043, 0.257, 0.211, hip),
        (1.446, 0.15, 0.104, ch),
    ]:
        rings(
            trim, [(0, 0, z + j, w * build, d) for j in [0, 0.008]], b, 32, fold=0.037
        )
    for s in sides:
        # Twin embroidered bands and interleaved diamond stitch.
        if not low:
            for j in range(7):
                x = (j + 0.5) * 0.026 * build
                y = 0.212 * sqrt(1 - (x / (0.253 * build)) ** 2)
                line(
                    trim,
                    [
                        (s * (x + d), y - d * 0.5, hem + 0.063 + z, 0.002)
                        for d, z in [
                            (-0.013, 0),
                            (0, 0.011),
                            (0.013, 0),
                            (0, -0.011),
                            (-0.013, 0),
                        ]
                    ],
                    hip,
                    5,
                )
        line(
            trim,
            [
                (s * 0.067, 0.077, 1.456, 0.009),
                (s * 0.046, 0.132, 1.382, 0.009),
                (s * 0.007, 0.154, 1.306, 0.008),
                (s * 0.005, 0.138, 1.19, 0.006),
            ],
            ch,
        )
        for j in range(5):
            oval(
                trim,
                (s * (0.024 + j * 0.011), 0.152 - j * 0.004, 1.302 + 0.026 * j),
                (0.005, 0.005, 0.011),
                ch,
                6,
            )
    rings(
        belt,
        [
            (0, 0, z, w * build, d)
            for z, w, d in [
                (0.954, 0.194, 0.151),
                (0.982, 0.199, 0.15),
                (1.02, 0.182, 0.149),
                (1.064, 0.184, 0.142),
            ]
        ],
        hip,
        28,
        fold=0.024,
    )
    oval(trim, (0, 0.151, 1.009), (0.046, 0.014, 0.044), hip)
    oval(boot, (0, 0.166, 1.009), (0.029, 0.009, 0.029), hip)
    if i in (3, 4, 7):
        m.part = "Shawl"
        rings(
            inner,
            [
                (0, 0, z, w * build, d)
                for z, w, d in [
                    (1.284, 0.255, 0.174),
                    (1.36, 0.275, 0.173),
                    (1.435, 0.234, 0.152),
                    (1.482, 0.093, 0.098),
                ]
            ],
            ch,
            32,
            fold=0.05,
            warp=lambda p, a, j: (p.x, p.y, p.z + 0.125 * p.x),
        )
    if i in (4, 6, 7):
        m.part = "Skirt"
        rings(
            inner,
            [
                (0, 0, z, w, d)
                for z, w, d in [
                    (0.102, 0.314, 0.281),
                    (0.13, 0.32, 0.277),
                    (0.46, 0.214, 0.168),
                    (0.926, 0.155, 0.117),
                ]
            ],
            hip,
            44,
            fold=0.089,
        )
        rings(
            trim, [(0, 0, z, 0.321, 0.282) for z in [0.142, 0.156]], hip, 40, fold=0.083
        )
    for s in sides:
        k = str(s)
        el, hand, knee, foot = [key + k for key in ("Elbow", "Hand", "Knee", "Boot")]
        m.part = "Sleeves"
        rings(
            inner,
            [
                (s * x, 0, z, r, r, b)
                for x, z, r, b in [
                    (0.265, 1.06, 0.073, el),
                    (0.27, 1.085, 0.081, el),
                    (0.26, 1.113, 0.084, el),
                    (0.248, 1.261, 0.093, {el: 0.51, ch: 0.49}),
                    (0.207 * build, 1.381, 0.091, ch),
                    (0.172 * build, 1.425, 0.052, ch),
                ]
            ],
            ch,
            18,
            fold=0.091,
        )
        fore = "Forearm" + k
        rings(
            skin,
            [
                (s * 0.26, 0.081, 0.825, 0.036, 0.037, fore),
                (s * 0.26, 0.08, 0.909, 0.037, 0.04, fore),
                (s * 0.26, 0.075, 1.01, 0.054, 0.055, {fore: 0.76, el: 0.24}),
                (s * 0.26, 0.03, 1.065, 0.058, 0.059, {fore: 0.34, el: 0.66}),
                (s * 0.26, 0.01, 1.107, 0.061, 0.059, el),
            ],
            el,
            16,
        )
        oval(skin, (s * 0.26, 0.083, 0.818), (0.038, 0.047, 0.061), hand)
        for j in range(4):
            y = 0.052 + j * 0.019
            line(
                skin,
                [
                    (s * 0.262, y, 0.815, 0.012),
                    (s * 0.255, y, 0.76, 0.011),
                    (s * 0.236, y + 0.006, 0.732 + 0.009 * abs(j - 1), 0.007),
                ],
                hand,
            )
        line(
            skin,
            [
                (s * 0.259, 0.111, 0.843, 0.02),
                (s * 0.231, 0.131, 0.806, 0.014),
                (s * 0.222, 0.126, 0.776, 0.009),
            ],
            hand,
        )
        m.part = "Trousers"
        if i not in (4, 6, 7):
            rings(
                "3b3033",
                [
                    (s * 0.102, y, z, r, r * 1.09, b)
                    for z, y, r, b in [
                        (0.139, 0, 0.061, foot),
                        (0.24, 0, 0.094, {foot: 0.8, knee: 0.2}),
                        (0.389, 0.007, 0.108, knee),
                        (0.5, 0.014, 0.098, knee),
                        (0.64, 0.009, 0.093, {knee: 0.68, hip: 0.32}),
                        (0.812, 0, 0.089, hip),
                        (0.91, 0, 0.063, hip),
                    ]
                ],
                hip,
                18,
                fold=0.07,
            )
        rings(
            boot,
            [
                (s * 0.11, y, z, w, d)
                for z, y, w, d in [
                    (0.003, 0.059, 0.078, 0.149),
                    (0.041, 0.061, 0.08, 0.155),
                    (0.081, 0.05, 0.077, 0.142),
                    (0.124, 0, 0.067, 0.077),
                    (0.21, 0, 0.076, 0.082),
                ]
            ],
            foot,
        )
        if i in [1, 4, 5, 7]:
            m.part = "EarDrops"
            line(
                trim,
                [(s * 0.09 * width, 0.012, 1.574), (s * 0.097 * width, 0.028, 1.523)],
            )
            oval(trim, (s * 0.097 * width, 0.028, 1.52), (0.014, 0.005, 0.019), h)
        if i in [2, 4, 6, 7]:
            m.part = "Pendant"
            line(
                trim,
                [
                    (s * 0.067, 0.116, 1.47),
                    (s * 0.055, 0.183, 1.397),
                    (0, 0.193, 1.338),
                ],
                ch,
            )
        if i in [0, 2, 5, 7]:
            m.part = "Bangles"
            rings(
                trim, [(s * 0.26, 0.077, z, 0.043, 0.047) for z in [0.877, 0.901]], fore
            )
    if i in [2, 4, 6, 7]:
        oval(trim, (0, 0.193, 1.337), (0.022, 0.007, 0.023), ch)
    if i in (1, 2, 5, 7):
        m.part = "Sash"
        x = [0, -0.11, 0.118, 0, 0, -0.106, 0, 0.082][i]
        rings(
            belt,
            [
                (x - 0.041, 0.206, hem - 0.082, 0.05, 0.014),
                (x - 0.016, 0.211, hem + 0.065, 0.062, 0.017),
                (x, 0.173, 0.919, 0.051, 0.018),
                (x, 0.131, 1.036, 0.042, 0.014),
            ],
            hip,
            16,
            fold=0.09,
        )
        for j in range(8):
            a = x - 0.083 + 0.012 * j
            line(
                trim,
                [
                    (a, 0.206, hem - 0.078),
                    (a - 0.006, 0.207, hem - 0.117 - 0.007 * cos(j)),
                ],
                hip,
                5,
            )
    if i == 1:
        m.part = "GuardMantle"
        for s in sides:
            for k in range(3):
                oval(
                    ["886440", "674a33", "aa8154"][k],
                    (s * (0.235 + 0.02 * k), 0, 1.404 - k * 0.038),
                    (0.108, 0.13, 0.045),
                    ch,
                    14,
                )
    if i in (4, 7):
        m.part = "CourtTrim"
        for k in range(3):
            rings(
                trim,
                [
                    (0, 0, z, 0.31 - k * 0.008, 0.27 - k * 0.007)
                    for z in [0.177 + 0.027 * k, 0.182 + 0.027 * k]
                ],
                hip,
                44,
                fold=0.09,
            )
    m.finish()
    m.animate(
        {"Ride": 24}
        if pilot
        else dict(Idle=72, Walk=24, Talk=56, Carry=24, Sit=72, Work=40, Ride=24),
        pose,
    )
    m.save(
        ("pilot" if pilot else "citizen" + str(i)) + ("-far" if low else ""), not low
    )


if "--pilot" in sys.argv:
    build(0, False, True)
elif "--samples" in sys.argv:
    for i in [0, 4]:
        build(i, False)
else:
    for i in range(8):
        for low in [False, True]:
            build(i, low)
