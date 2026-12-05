// @ts-check
import { appRoot } from "@prisma/composer";
import moontvService from "./service.mjs";
import moontvSuwayomiMockService from "./mocks/suwayomi/service.mjs";

export default appRoot("moontvplus", ({ provision }) => {
  provision(moontvService);
  provision(moontvSuwayomiMockService, { id: "moontvsuwayomimock" });
});
