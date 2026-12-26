import React from "react";
import { fireEvent, render } from "@testing-library/react";
import { GenericSliderComponent } from "../TestComponents";
import {
  getActiveButton,
  getActiveSlidesText,
  getButtons,
  getCurrentSlideContent
} from "../../test-utils";

function swipe(list, from, to) {
  fireEvent.mouseDown(list, { clientX: from });
  fireEvent.mouseMove(list, { clientX: to });
  fireEvent.mouseUp(list, { clientX: to });
}

describe("Swiping past the end of a finite slider", () => {
  function renderSlider(count, show, rtl = false) {
    const settings = {
      dots: true,
      infinite: false,
      slidesToShow: show,
      slidesToScroll: 2,
      rtl,
      useCSS: false
    };
    const { container } = render(
      <GenericSliderComponent slidesCount={count} settings={settings} />
    );
    return container;
  }

  it("allows the first swipe when RTL starts at the opposite end", () => {
    const container = renderSlider(6, 2, true);
    swipe(container.querySelector(".slick-list"), 300, 50);
    expect(getActiveButton(container)).toEqual(["2"]);
  });

  it.each([
    [6, 2, ["3", "4"]],
    [7, 2, ["5", "6"]],
    [8, 3, ["5", "6", "7"]]
  ])(
    "keeps the last page target with %i slides and %i visible",
    (count, show, previous) => {
      const container = renderSlider(count, show);
      const list = container.querySelector(".slick-list");
      const dots = getButtons(container);
      fireEvent.click(dots[dots.length - 1]);
      const target = getCurrentSlideContent(container);

      swipe(list, 300, 50);
      expect(getActiveButton(container)).toEqual([String(dots.length)]);
      expect(getCurrentSlideContent(container)).toBe(target);

      swipe(list, 50, 300);
      expect(getActiveSlidesText(container)).toEqual(previous);
      expect(getActiveButton(container)).toEqual([String(dots.length - 1)]);
    }
  );
});
