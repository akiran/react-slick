import React from "react";
import { act, fireEvent, render } from "@testing-library/react";
import Slider from "../../src/index";

describe("Autoplay when moving between dots and slides", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it.each([
    [".slick-dots button", ".slick-track"],
    [".slick-track", ".slick-dots button"]
  ])("resumes after moving from %s to %s and leaving", (from, to) => {
    const beforeChange = jest.fn();
    const { container } = render(
      <Slider
        dots
        autoplay
        autoplaySpeed={100}
        pauseOnDotsHover
        pauseOnFocus
        pauseOnHover
        beforeChange={beforeChange}
      >
        <div>First</div>
        <div>Second</div>
      </Slider>
    );
    const source = container.querySelector(from);
    const target = container.querySelector(to);

    fireEvent.mouseOver(source);
    // React can batch both events when moving directly between the two.
    act(() => {
      fireEvent.mouseOut(source, { relatedTarget: target });
      fireEvent.mouseOver(target, { relatedTarget: source });
    });
    act(() => jest.advanceTimersByTime(200));
    expect(beforeChange).not.toHaveBeenCalled();

    fireEvent.mouseOut(target);
    act(() => jest.advanceTimersByTime(200));
    expect(beforeChange).toHaveBeenCalledWith(0, 1);
  });
});
