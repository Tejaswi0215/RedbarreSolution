import puppeteer from "puppeteer";
import { loginPage } from "./redbarreproduct/loginPage.js";
import { profileButton } from "./redbarreproduct/profileButton.js";
import { accountManagementButton } from "./redbarreproduct/accountManagementButton.js";
import { workspaceButton } from "./redbarreproduct/workspaceButton.js";
import { createWorkspaceButton } from "./redbarreproduct/createWorkspaceButton.js";
//import { createWorkspaceForm } from "./redbarreproduct/createworkspaceform.js";
import { clickWorkspaceRoles } from "./redbarreproduct/clickWorkspaceRoles.js"; 
import { homeLogo } from "./redbarreproduct/homeLogo.js";
import { workspaceSettingButton } from "./redbarreproduct/workspaceSettingButton.js";
import { schemaSet } from "./redbarreproduct/schemaSet.js";
import { createSchemaSet} from "./redbarreproduct/createSchemaSet.js";
import { createSchemaSetForm} from "./redbarreproduct/createSchemaSetForm.js";
import { schemaList } from "./redbarreproduct/schemaList.js";
import { schemaAttach} from "./redbarreproduct/schemaAttach.js"
//import { createSchemaAttach} from "./redbarreproduct/createSchemaAttach.js"
import { schemaTransport } from "./redbarreproduct/schemaTransport.js";
import { schemaPublish } from "./redbarreproduct/schemaPublish.js";
import { schemaRoles } from "./redbarreproduct/schemaRoles.js";
import { clickHoweGroup } from "./redbarreproduct/clickHoweGroup.js";
import { schemaSettingButton } from "./redbarreproduct/schemaSettingButton.js";
import { createSolutionButton } from "./redbarreproduct/createSolutionButton.js";
//import { createSolutionForm } from "./redbarreproduct/createSolutionForm.js";
import { clickSchemaUserGroups } from "./redbarreproduct/clickSchemaUserGroups.js";clickSolutionsRoles
import { clickSolutionsRoles } from "./redbarreproduct/clickSolutionsRoles.js";
import { clickSchemaAdminApps } from "./redbarreproduct/clickSchemaAdminApps.js";
import { clickVersioning } from "./redbarreproduct/clickVersioning.js";
import { clickControlUnitLevel } from "./redbarreproduct/clickControlUnitLevel.js";
import { clickControlUnits } from "./redbarreproduct/clickControlUnits.js";
import { clickSchemaEntryPoints } from './redbarreproduct/clickSchemaEntryPoints.js';





const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

try {
  const browser = await puppeteer.launch({
    headless: false,
    defaultViewport: null,
    args: ['--start-maximized']
  });

  const pages = await  browser.pages();
  const page = pages[0];

  await loginPage(page);
  await delay(1000);
  await profileButton(page);
  await accountManagementButton(page);
  await workspaceButton (page);
  await createWorkspaceButton(page);
  //await createWorkspaceForm(page);
  await clickWorkspaceRoles(page);
  await homeLogo(page);
  await workspaceSettingButton(page);
  await schemaSet(page);
  await createSchemaSet(page);
  await createSchemaSetForm(page);
  await schemaList(page);
  await schemaAttach(page);
  //await createSchemaAttach(page);
  await schemaTransport(page);
  await schemaPublish(page);
  await schemaRoles(page);
  await homeLogo(page);
  await clickHoweGroup(page);
  await schemaSettingButton(page);
  await createSolutionButton(page);
  //await createSolutionForm(page);
  await clickSchemaUserGroups(page);
  await clickSolutionsRoles(page);
  await clickSchemaAdminApps(page);
  await clickVersioning(page);
  await clickControlUnitLevel(page);
  await clickControlUnits(page);
  await clickSchemaEntryPoints(page);



  await browser.close();
  console.log("success.");
} catch (err) 
{
  console.error("Error occurred:", err);
}