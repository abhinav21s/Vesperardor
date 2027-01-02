"""Varkhen of the lower road. One cycle covers 1.20 m."""

import sys
from pathlib import Path
from math import sin, cos, pi, tau

sys.path.insert(0, str(Path(__file__).resolve().parent))
from actors import Skin, move, reset, relief

hide, scute, edge, bone, ink = "41464b", "596269", "78776b", "cfb38a", "16151b"
leather, brass, red = "643527", "d9a760", "862e38"
body = "Barrel"
head = "Crown"
sides = (-1, 1)
legs = [(s, f, str(s) + "_" + str(f)) for s in sides for f in sides]
bones = [
    (body, (0, 0, 1.08), None),
    ("Seat", (0, 0, 1.632), body),
    ("Nape", (0, 0.72, 1.29), body),
    (head, (0, 1.32, 1.74), "Nape"),
]
for s in sides:
    bones.append(("Grip" + str(s), (0.195 * s, 0.377, 1.843), body))
for i in range(5):
    bones.append(
        (
            "Caudal" + str(i),
            (0, -0.91 - i * 0.35, 1.19 - i * 0.134),
            body if not i else "Caudal" + str(i - 1),
        )
    )
for s, f, k in legs:
    for key, z in [("Knee", 0.62), ("Sole", 0.095)]:
        bones.append((key + k, (s * 0.353, 0.73 * f, z), None))


def pose(name, t):
    p = t * tau
    speed = {"Idle": 0, "Walk": 1, "Turn": 0.6, "Start": t, "Stop": 1 - t}[name]
    rise = 0.018 * cos(2 * p) * speed + 0.009 * sin(p) * (1 - speed)
    a = {
        body: move(
            (0.022 * sin(p) * speed, 0, rise),
            (0.013 * sin(2 * p), 0.018 * sin(p) * speed, 0),
        ),
        "Nape": move(r=(0.045 * sin(2 * p - 0.6), 0, 0.053 * sin(p))),
        head: move(
            r=(-0.041 * sin(2 * p), 0.025 * sin(p), 0.145 * sin(p) * (1 - speed))
        ),
    }
    for i in range(5):
        a["Caudal" + str(i)] = move(
            r=(
                0.033 * sin(p - i * 0.6),
                0,
                0.124 * sin(p - i * 0.57) + (0.13 if name == "Turn" else 0),
            )
        )
    for s, f, k in legs:
        u = (t + (0.5 if s > 0 else 0) + (0.25 if f > 0 else 0)) % 1
        w = max(0, (u - 0.625) / 0.375)
        z = 0.139 * sin(pi * w) ** 2 * speed
        y = (0.375 - 1.2 * u + 1.2 * (w * w * (3 - 2 * w))) * speed
        a["Sole" + k] = move(
            (s * z * 0.22, y, z), (0.12 * sin(2 * pi * w) * sin(pi * w) * speed, 0, 0)
        )
        a["Knee" + k] = move(
            (
                s * z * 0.31,
                0.48 * y - f * z * 0.29,
                0.55 * z + rise * 0.4 + y * y * 0.26,
            )
        )
    return a


def build(low):
    reset()
    m = Skin("Varkhen", bones, relief("Hide"), low)
    rings, cord, oval = m.rings, m.cord, m.oval
    m.part = "VarkhenHide"
    rows = [
        (-2.89, 0.61, 0.009, 0.01),
        (-2.67, 0.53, 0.05, 0.06),
        (-2.31, 0.55, 0.087, 0.095),
        (-1.96, 0.69, 0.12, 0.145),
        (-1.62, 0.87, 0.15, 0.19),
        (-1.28, 1.04, 0.23, 0.245),
        (-1.04, 1.1, 0.342, 0.34),
        (-0.76, 1.101, 0.476, 0.448),
        (-0.46, 1.096, 0.43, 0.429),
        (-0.1, 1.097, 0.419, 0.386),
        (0.33, 1.087, 0.47, 0.432),
        (0.68, 1.132, 0.508, 0.521),
        (0.93, 1.217, 0.426, 0.454),
        (1.08, 1.398, 0.337, 0.417),
        (1.205, 1.58, 0.28, 0.358),
        (1.38, 1.746, 0.255, 0.275),
        (1.56, 1.8, 0.21, 0.21),
    ]

    def weight(y):
        if y < -0.91:
            q = min(5, (-y - 0.91) / 0.35)
            i = int(q)
            return (
                {
                    body if i == 0 else "Caudal" + str(i - 1): 1 - q + i,
                    "Caudal" + str(min(4, i)): q - i,
                }
                if i < 5
                else "Caudal4"
            )
        if y > 0.8:
            j = min(1, max(0, (y - 0.8) / 0.32))
            if y > 1.13:
                j = min(1, (y - 1.13) / 0.29)
                return {"Nape": 1 - j, head: j}
            return {body: 1 - j, "Nape": j}
        return body

    rings(hide, [(0, y, z, w, h, weight(y)) for y, z, w, h in rows], body, 24, "y")
    for j, (y, z, w, h) in enumerate(rows[1:-1]):
        if abs(y) < 0.52:
            continue
        b = weight(y)
        if abs(y) > 0.94:
            cord(
                edge,
                [
                    (0, y, z + 0.83 * h, 0.34 * w),
                    (0, y - 0.094, z + h + 0.055, 0.19 * w),
                    (0, y - 0.19, z + h + 0.127, 0.003),
                ],
                0.01,
                b,
            )
        for s in sides:
            # Dorsal plates curve along the skin, with a raised trailing keel.
            for k in range(2 if low else 5):
                a = 0.42 + k * (0.71 if low else 0.328)
                span = 0.32 if low else 0.225
                length = min(0.23, 0.085 + w * 0.37)

                def on_hide(p, angle, station):
                    surface = a + p.x * span
                    return (
                        s * (w + p.z) * sin(surface),
                        p.y,
                        z + (h + p.z) * cos(surface),
                    )

                ridge = min(0.056, w * 0.21)
                rings(
                    [scute, edge, scute, hide, scute][k],
                    [
                        (0, y - length, ridge, 0.035, ridge * 0.055),
                        (0, y - length * 0.51, ridge * 0.37, 0.74, ridge * 0.45),
                        (0, y - length * 0.17, 0, 1, ridge * 0.62),
                        (0, y + length * 0.27, -ridge * 0.18, 0.86, ridge * 0.54),
                        (0, y + length * 0.4, -ridge * 0.43, 0.23, 0.005),
                    ],
                    b,
                    8,
                    "y",
                    warp=on_hide,
                )
    m.part = "Mask"
    rings(
        hide,
        [
            (0, y, z, w, h)
            for y, z, w, h in [
                (1.26, 1.81, 0.142, 0.14),
                (1.42, 1.849, 0.286, 0.25),
                (1.59, 1.859, 0.302, 0.225),
                (1.74, 1.813, 0.252, 0.194),
                (1.925, 1.754, 0.206, 0.135),
                (2.122, 1.706, 0.213, 0.14),
                (2.235, 1.682, 0.154, 0.103),
                (2.26, 1.667, 0.095, 0.059),
            ]
        ],
        head,
        20,
        "y",
    )
    for color, z, h in [(ink, 1.598, 0.038), (scute, 1.551, 0.066)]:
        rings(
            color,
            [
                (0, 1.47, 1.71, 0.228, 0.144),
                (0, 1.69, z + 0.041, 0.231, h * 1.7),
                (0, 1.99, z, 0.18, h),
                (0, 2.187, z + 0.007, 0.149, h * 0.66),
            ],
            head,
            16,
            "y",
        )
    for s in sides:
        for i in range(3):
            h = 2.014 - i * 0.12
            x = s * (0.166 + i * 0.051)
            cord(
                "ad906b",
                [
                    (x, 1.58, h, 0.099),
                    (x * 1.36, 1.418, h + 0.071, 0.083),
                    (x * 1.61, 1.24 + i * 0.04, h + 0.096, 0.059),
                    (x * 1.84, 1.018 + 0.081 * i, h + 0.155, 0.03),
                    (x * 1.9, 0.951 + 0.08 * i, h + 0.228, 0.002),
                ],
                0.01,
                head,
                12,
            )
            cord(
                scute,
                [
                    (s * 0.257, 1.68, h - 0.071, 0.083),
                    (x * 1.57, 1.389, h, 0.058),
                    (x * 1.84, 1.257, h + 0.015, 0.002),
                ],
                0.01,
                head,
            )
        for x, y, z, r, c in [
            (0.253, 1.738, 1.86, (0.037, 0.095, 0.055), ink),
            (0.28, 1.746, 1.857, (0.015, 0.052, 0.034), "e7a237"),
            (0.294, 1.75, 1.857, (0.007, 0.01, 0.032), ink),
            (0.177, 2.148, 1.756, (0.016, 0.041, 0.023), ink),
        ]:
            oval(c, (s * x, y, z), r, head)
        cord(
            edge,
            [
                (s * 0.271, 1.566, 1.956, 0.069),
                (s * 0.276, 1.721, 1.934, 0.045),
                (s * 0.229, 1.853, 1.894, 0.012),
            ],
            0.01,
            head,
        )
        for i in range(4):
            cord(
                scute,
                [
                    (s * (0.09 + 0.028 * i), 1.62, 2.07 - 0.022 * i, 0.031),
                    (s * (0.076 + 0.02 * i), 1.84, 1.936 - 0.015 * i, 0.027),
                    (s * 0.088, 2.09, 1.83, 0.006),
                ],
                0.01,
                head,
            )
    m.part = "Stride"
    for s, f, k in legs:
        x = s * 0.353
        y = f * 0.73
        foot = "Sole" + k
        knee = "Knee" + k
        rings(
            hide,
            [
                (x, y, 0.097, 0.119, 0.139, foot),
                (x, y - 0.041, 0.242, 0.114, 0.121, foot),
                (x, y - f * 0.095, 0.443, 0.121, 0.14, {foot: 0.49, knee: 0.51}),
                (x, y - f * 0.12, 0.617, 0.161, 0.172, knee),
                (x, y - f * 0.101, 0.79, 0.186, 0.218, {knee: 0.68, body: 0.32}),
                (x, y, 1.02, 0.224, 0.285, body),
                (x * 0.92, y, 1.275, 0.18, 0.231, body),
                (x * 0.85, y, 1.462, 0.086, 0.102, body),
            ],
            body,
            16,
        )
        rings(
            scute,
            [
                (x, y + 0.073, 0.002, 0.149, 0.188),
                (x, y + 0.083, 0.063, 0.176, 0.211),
                (x, y + 0.058, 0.136, 0.156, 0.177),
                (x, y, 0.203, 0.115, 0.129),
            ],
            foot,
        )
        for j in range(3):
            q = x + (j - 1) * 0.102
            cord(
                bone,
                [
                    (q, y + 0.176, 0.082, 0.067),
                    (q, y + 0.291, 0.062, 0.056),
                    (q, y + 0.364 - 0.024 * abs(j - 1), 0.008, 0.006),
                ],
                0.01,
                foot,
            )
            if not low:
                oval(
                    scute,
                    (x + 0.159 * s, y - 0.08 * f, 0.605 + 0.125 * j),
                    (0.048, 0.151, 0.126),
                    knee if not j else {body: 0.42, knee: 0.58},
                )
    m.part = "Tack"
    # Fitted woven pad, girth, raised leather cantle and pommel.
    for c, h, w in [(red, 1.526, 0.487), (brass, 1.544, 0.464), (leather, 1.57, 0.452)]:
        rings(
            c,
            [
                (0, y, h + z, w * f, 0.062)
                for y, z, f in [
                    (-0.52, 0.073, 0.71),
                    (-0.39, 0.083, 0.96),
                    (-0.25, 0.021, 1),
                    (0, 0, 1),
                    (0.26, 0.015, 0.93),
                    (0.423, 0.076, 0.8),
                ]
            ],
            body,
            16,
            "y",
        )
    for s in sides:
        for u, c in [(0, red), (0.009, brass), (0.014, red)]:
            rings(
                c,
                [
                    (s * x, 0, z, 0.043, 0.445 - u * 3)
                    for x, z in [
                        (0.488 + u, 0.932 + u * 4),
                        (0.502 + u, 1.09),
                        (0.477 + u, 1.31),
                        (0.386 + u, 1.505),
                    ]
                ],
                body,
            )
        for i in (-1, 1):
            cord(
                leather,
                [
                    (s * 0.33, i * 0.33, 1.566),
                    (s * 0.51, i * 0.34, 1.243),
                    (s * 0.461, i * 0.327, 0.926),
                    (s * 0.293, i * 0.3, 0.757),
                    (0, i * 0.3, 0.677),
                ],
                0.037,
                body,
            )
            oval(brass, (s * 0.531, i * 0.34, 1.235), (0.016, 0.064, 0.069), body)
        cord(
            leather,
            [
                (s * 0.205, 1.979, 1.583),
                (s * 0.217, 1.979, 1.75),
                (s * 0.144, 1.979, 1.86),
                (0, 1.979, 1.885),
            ],
            0.023,
            head,
        )
        oval(brass, (s * 0.226, 1.98, 1.677), (0.026, 0.059, 0.052), head)
        cord(
            leather,
            [
                (s * 0.195, 0.377, 1.843, 0.014, body),
                (s * 0.48, 0.783, 1.649, 0.014, {body: 0.62, "Nape": 0.38}),
                (s * 0.414, 1.26, 1.562, 0.014, {"Nape": 0.68, head: 0.32}),
                (s * 0.344, 1.686, 1.649, 0.014, head),
                (s * 0.226, 1.98, 1.677, 0.014, head),
            ],
            0.014,
            body,
        )
        cord(
            brass,
            [
                (s * 0.40, 0.155, 1.548),
                (s * 0.61, 0.24, 1.063),
                (s * 0.591, 0.26, 0.837),
                (s * 0.403, 0.26, 0.837),
                (s * 0.403, 0.24, 1.003),
            ],
            0.016,
            body,
        )
    m.finish()
    m.animate(dict(Walk=24, Idle=72, Turn=24, Start=24, Stop=24), pose)
    m.save("varkhen" + ("-far" if low else ""), not low)


for lod in [False, True]:
    build(lod)
