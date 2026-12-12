import { scaleLinear } from "victory-vendor/d3-scale";
import { getBarPosition } from "./helper-methods";

const props = {
  domain: { x: [0, 10], y: [0, 10] },
  scale: {
    x: scaleLinear().domain([0, 10]).range([0, 100]),
    y: scaleLinear().domain([0, 10]).range([100, 0]),
  },
};

describe("getBarPosition", () => {
  it("returns finite coordinates for a datum whose animated values are all null", () => {
    const position = getBarPosition(props, {
      _x: null,
      _x0: null,
      _x1: null,
      _y: null,
      _y0: null,
      _y1: null,
    });

    expect(position).toEqual({
      x: expect.any(Number),
      x0: expect.any(Number),
      y: expect.any(Number),
      y0: expect.any(Number),
    });
  });

  it("treats null _x0 and _y0 like undefined ones", () => {
    const datum = { _x: 10, _y: 9.98, _x0: null, _y0: null, _y1: null };

    expect(getBarPosition(props, datum)).toEqual(
      getBarPosition(props, { ...datum, _x0: undefined, _y0: undefined }),
    );
  });
});
