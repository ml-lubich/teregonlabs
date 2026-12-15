"""Build the Products wireframes in Blender and export ordered polylines."""
import json
from math import cos, sin, pi, exp
from pathlib import Path

import bpy


def surface(name, u, v):
    a, b = 2*pi*u, pi*v
    if name == "terra":
        x, z = 1.38*(u-.5), 1.38*(v-.5)
        return x, z, .65*exp(-6*(x*x+z*z)) + .12*sin(6*x+3*z) - .24
    if name == "aquifer":
        r = .73 + .06*cos(3*a + b)
        h = .55-v + .11*sin(2*a+b)
    elif name == "oasis":
        r = .68 + .22*cos(2*b)
        h = .22*sin(2*b) + .17*sin(3*a)
    elif name == "zephyr":
        a = 3*pi*u + v
        r = .48 + .42*v
        h = 1.14*(u-.5) + .14*sin(2*a)
    elif name == "equinox":
        r = .83*sin(b)
        h = .83*cos(b)
    else:
        r = .6*sin(b)*(1-.65*cos(b))
        h = .9*cos(b)
    return r*cos(a), r*sin(a), h


def build(name):
    mesh = bpy.data.meshes.new(name)
    vertices, edges, paths = [], [], []
    for axis, count in enumerate((14, 11)):
        for i in range(count):
            start = len(vertices)
            for j in range(33):
                u, v = i/(count-1 if axis or name in ("terra", "zephyr") else count), j/32
                vertices.append(surface(name, v, u) if axis else surface(name, u, v))
            paths.append(range(start, len(vertices)))
            edges.extend((k, k+1) for k in range(start, len(vertices)-1))
    mesh.from_pydata(vertices, edges, [])
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    points = [[round(x*1000), round(-z*1000), round(y*1000)] for x,y,z in (p.co for p in mesh.vertices)]
    return [[points[k] for k in path] for path in paths]


names = ("aqua", "oasis", "aquifer", "zephyr", "equinox", "terra")
target = Path(__file__).resolve().parents[1] / "components/pages/product-meshes.json"
target.write_text(json.dumps({name: build(name) for name in names}, separators=(",", ":"))+"\n")
