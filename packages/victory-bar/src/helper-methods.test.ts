import { scaleLinear } from "victory-vendor/d3-scale";
import { getBarPosition } from "./helper-methods";

describe("getBarPosition", () => {
  const props = {
    domain: { x: [0, 10], y: [0, 10] },
    scale: {
      x: scaleLinear().domain([0, 10]).range([0, 100]),
      y: scaleLinear().domain([0, 10]).range([100, 0]),
    },
  };

  it("gives an exiting bar a number position when its point is outside the domain", () => {
    // formatDataFromDomain sets _x, _y, _y0 and _y1 to null for a point that
    // is outside the domain, and the exit transition still renders it.
    const position = getBarPosition(props, {
      _x: null,
      _x0: null,
      _x1: null,
      _y: null,
      _y0: null,
      _y1: null,
    });
    expect(position.x).toEqual(expect.any(Number));
    expect(position.x0).toEqual(expect.any(Number));
    expect(position.y).toEqual(expect.any(Number));
    expect(position.y0).toEqual(expect.any(Number));
  });
});
