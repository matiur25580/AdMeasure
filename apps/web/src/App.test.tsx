import {describe,expect,it} from "vitest";
import {renderToStaticMarkup} from "react-dom/server";
import {App} from "./App";
describe("AdMeasure product foundation",()=>{
 it("communicates campaign planning, performance and attribution",()=>{
  const html=renderToStaticMarkup(<App/>);
  expect(html).toContain("Make every");
  expect(html).toContain("Campaign planning");
  expect(html).toContain("Attribution clarity");
  expect(html).toContain("no live campaign data");
 });
});
