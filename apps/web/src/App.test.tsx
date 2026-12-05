import {describe,expect,it} from "vitest";
import {renderToStaticMarkup} from "react-dom/server";
import {App} from "./App";
describe("AdMeasure identity experience",()=>{it("renders account creation and organization access guidance",()=>{const html=renderToStaticMarkup(<App/>);expect(html).toContain("Create your marketing workspace");expect(html).toContain("Organization-scoped roles");expect(html).toContain("IDENTITY &amp; ORGANIZATION TENANCY");});});
