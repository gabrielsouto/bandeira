"""Build playable street surfaces. Input: IPP 2013 features in WGS84 (GeoJSON)."""
import argparse
import json
import math
from pathlib import Path

from shapely import affinity, make_valid, union_all
from shapely.geometry import LineString, Polygon, Point, box, shape
from shapely.strtree import STRtree

root = Path(__file__).resolve().parents[1] / "data"
parser = argparse.ArgumentParser()
parser.add_argument("ipp", type=Path)
args = parser.parse_args()
geo = json.loads((root / "tijuca.json").read_text(encoding="utf8"))
lon, lat = geo["meta"]["origin"]
sx, sy = 111320 * math.cos(math.radians(lat)), -111320
land = box(-948, -554, 136, 462)


def polygons(g):
    if g.geom_type == "Polygon":
        if not g.is_empty and g.area > .04:
            yield g
    elif hasattr(g, "geoms"):
        for part in g.geoms:
            yield from polygons(part)


def ring(coords):
    return [[round(x, 2), round(y, 2)] for x, y in coords[:-1]]


def outline(p):
    return [ring(p.exterior.coords)] + [ring(h.coords) for h in p.interiors]


roads = union_all([LineString(r["points"]).buffer(r["width"]/2, quad_segs=4)
                   for r in geo["roads"]])
walks = roads.buffer(2.35, quad_segs=3).difference(roads).intersection(land)
walks = [outline(p.simplify(.035)) for p in polygons(walks)]
clearance = roads.buffer(.35, quad_segs=2)
original = [make_valid(Polygon(b["points"])) for b in geo["buildings"]]
index = STRtree(original)
buildings = []


def add_building(poly, height, fid=None):
    # The renderer and collision solver both consume the resulting contours.
    # A mapped driveway through a footprint stays open all the way through.
    for p in polygons(poly.difference(clearance)):
        if p.area < 5:
            continue
        b = {"points": ring(p.exterior.coords), "height": height}
        if p.interiors:
            b["holes"] = [ring(h.coords) for h in p.interiors]
        if fid is not None:
            b["ipp"] = fid
        buildings.append(b)


for b, p in zip(geo["buildings"], original):
    add_building(p, b["height"])

source = json.loads(args.ipp.read_text(encoding="utf8"))
school_yards = [Point(s["addressPoint"]).buffer(40) for s in geo["stops"][1:]]
for f in (source["features"] if isinstance(source, dict) else source):
    props = f["properties"]
    if props["Tipo"].split()[0] not in {"A101", "A121"}:
        continue
    height = props.get("ALTURA")
    if not height or not 2.4 <= height <= 95:
        continue
    p = affinity.affine_transform(shape(f["geometry"]), [sx, 0, 0, sy, -lon*sx, -lat*sy])
    p = make_valid(p).simplify(.16)
    if p.area < 20 or not land.contains(p) or any(p.intersects(s) for s in school_yards):
        continue
    # Prefer the existing survey wherever both datasets describe the same lot.
    if any(p.intersection(original[i]).area > 1 for i in index.query(p)):
        continue
    add_building(p, round(height, 2), props["cod_unico"])

result = {"sidewalks": walks, "buildings": buildings}
(root / "tijuca-ruas.json").write_text(json.dumps(result, separators=(",", ":")), encoding="utf8")
print(f"{len(walks)} sidewalks and {len(buildings)} building footprints")
