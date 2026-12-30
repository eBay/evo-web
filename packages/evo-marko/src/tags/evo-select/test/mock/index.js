/* eslint camelcase: "off" */
import { getNItems } from "../../../../common/test-utils/shared";

export const basic0Options = {
  option: [],
};

export const basic3Options = {
  option: getNItems(3, (i) => ({
    value: String(i),
    text: `option ${i}`,
  })),
};

export const basic3OptionsWithBlank = {
  option: getNItems(4, (i) => ({
    value: i === 0 ? "" : String(i),
    text: `option ${i}`,
  })),
};

export const Borderless_3Options = Object.assign({}, basic3Options, {
  borderless: true,
});

export const basic3Options1Selected = {
  option: getNItems(3, (i) => ({
    value: String(i),
    text: `option ${i}`,
    selected: i === 1,
  })),
};
