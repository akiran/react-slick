import React from "react";
import { act, fireEvent, render } from "@testing-library/react";
import Slider from "../../src/slider";

const slides = [<div key="a">A</div>, <div key="b">B</div>];

const fadeTransition = container =>
  container.querySelector(".slick-slide").style.transition;

it("uses the documented easing setting for fade transitions", () => {
  const { container } = render(
    <Slider fade easing="linear">
      {slides}
    </Slider>
  );
  expect(fadeTransition(container)).toBe(
    "opacity 500ms linear, visibility 500ms linear"
  );
});

it("uses the documented easing setting for sliding transitions", () => {
  const { container } = render(<Slider easing="ease-in">{slides}</Slider>);
  fireEvent.click(container.querySelector(".slick-next"));
  expect(container.querySelector(".slick-track").style.transition).toBe(
    "transform 500ms ease-in"
  );
});

it("keeps the default CSS easing when neither setting is provided", () => {
  const { container } = render(<Slider fade>{slides}</Slider>);
  expect(fadeTransition(container)).toBe(
    "opacity 500ms ease, visibility 500ms ease"
  );
});

it("prefers an explicitly provided cssEase over easing", () => {
  const { container } = render(
    <Slider fade easing="linear" cssEase="ease-out">
      {slides}
    </Slider>
  );
  expect(fadeTransition(container)).toBe(
    "opacity 500ms ease-out, visibility 500ms ease-out"
  );
});

it("allows responsive easing to override the base CSS easing", () => {
  const ref = React.createRef();
  const { container } = render(
    <Slider
      ref={ref}
      fade
      cssEase="ease-out"
      responsive={[{ breakpoint: 768, settings: { easing: "linear" } }]}
    >
      {slides}
    </Slider>
  );
  act(() => ref.current.setState({ breakpoint: 768 }));
  expect(fadeTransition(container)).toBe(
    "opacity 500ms linear, visibility 500ms linear"
  );
  act(() => ref.current.setState({ breakpoint: null }));
  expect(fadeTransition(container)).toBe(
    "opacity 500ms ease-out, visibility 500ms ease-out"
  );
});
