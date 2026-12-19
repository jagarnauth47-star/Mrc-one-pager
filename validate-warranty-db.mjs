import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const source = fs.readFileSync(new URL("./warranty-db.js", import.meta.url), "utf8");
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(source, sandbox);

const db = sandbox.window.__MRC_WARRANTY_DB__;
const lookup = sandbox.window.__MRC_WARRANTY_LOOKUP__;
assert(db && typeof lookup === "function", "Database did not initialize");

const ids = new Set();
for (const item of db.rules) {
  assert(!ids.has(item.id), `Duplicate rule id: ${item.id}`);
  ids.add(item.id);
  assert(item.from >= 2012 && item.to <= db.modelYearEnd && item.from <= item.to, `Invalid years: ${item.id}`);
  assert(db.sources[item.sourceId], `Missing source: ${item.id}`);
  assert(/^https:\/\//.test(db.sources[item.sourceId].url), `Non-HTTPS source: ${item.id}`);
  assert((item.basic && item.basic.months > 0) || item.basicText, `Missing basic coverage: ${item.id}`);
  assert(item.powertrain || item.evBattery || item.powertrainText, `Missing powertrain/EV coverage: ${item.id}`);
}

const makes = new Set(db.rules.flatMap((item) => item.makes));
assert(makes.size >= 45, `Expected at least 45 makes, found ${makes.size}`);

const expected = [
  [{ year: 2015, make: "Chevrolet", model: "Malibu" }, "3 years / 36,000 miles", "5 years / 100,000 miles"],
  [{ year: 2016, make: "Chevrolet", model: "Malibu" }, "3 years / 36,000 miles", "5 years / 60,000 miles"],
  [{ year: 2018, make: "Volkswagen", model: "Jetta" }, "6 years / 72,000 miles", "6 years / 72,000 miles"],
  [{ year: 2021, make: "Volkswagen", model: "Tiguan" }, "4 years / 50,000 miles", "4 years / 50,000 miles"],
  [{ year: 2025, make: "Honda", model: "CR-V" }, "3 years / 36,000 miles", "5 years / 60,000 miles"],
  [{ year: 2025, make: "Kia", model: "Telluride" }, "5 years / 60,000 miles", "10 years / 100,000 miles"],
  [{ year: 2024, make: "Tesla", model: "Model 3", trim: "Long Range AWD" }, "4 years / 50,000 miles", "8 years / 120,000 miles"],
  [{ year: 2024, make: "Tesla", model: "Model 3", trim: "Standard Range Rear-Wheel Drive" }, "4 years / 50,000 miles", "8 years / 100,000 miles"],
  [{ year: 2025, make: "Rivian", model: "R1S", trim: "Quad Motor" }, "4 years / 50,000 miles", "Battery/drive configuration verification required"],
];

for (const [vehicle, basic, powertrain] of expected) {
  const result = lookup(vehicle);
  assert(["verified", "reference"].includes(result.status), JSON.stringify(vehicle));
  assert.equal(result.basic, basic, JSON.stringify(vehicle));
  assert.equal(result.powertrain, powertrain, JSON.stringify(vehicle));
  assert(result.sourceUrl && (result.status !== "verified" || result.verifiedOn), `Missing traceability: ${JSON.stringify(vehicle)}`);
  assert(result.secondOwner && result.secondOwnerSourceUrl, `Missing subsequent-owner terms: ${JSON.stringify(vehicle)}`);
}

assert.match(lookup({ year: 2024, make: "Hyundai", model: "Tucson" }).secondOwner, /5-year\/60,000-mile/);
assert.match(lookup({ year: 2024, make: "Kia", model: "Telluride" }).secondOwner, /Certified Pre-Owned/);
assert.equal(lookup({ year: 2024, make: "Toyota", model: "Camry" }).secondOwnerStatus, "transferable");
assert.equal(lookup({ year: 2023, make: "Chevrolet", model: "Corvette", trim: "Z06" }).secondOwnerStatus, "special");
assert.equal(lookup({ year: 2024, make: "GMC", model: "Hummer EV SUV", trim: "Edition 1" }).secondOwnerStatus, "special");
assert.equal(lookup({ year: 2024, make: "Tesla", model: "Model 3", trim: "Long Range" }).secondOwnerStatus, "transferable");

assert.equal(lookup({ year: 2011, make: "Honda", model: "Accord" }).status, "unverified");
assert.equal(lookup({ year: 2025, make: "Unknown Motors", model: "Example" }).status, "unverified");
assert.equal(lookup({ year: 2024, make: "Tesla", model: "Model 3" }).powertrain, "Configuration verification required");

const v = (make, model, year, trim = "", fuelType = "") => lookup({ make, model, year, trim, fuelType });
assert.equal(v("Rivian", "R1S", 2022, "Large Quad").basic, "5 years / 60,000 miles");
assert.equal(v("Rivian", "R1S", 2024, "Dual Motor").basic, "4 years / 50,000 miles");
assert.equal(v("Rivian", "R1S", 2024, "Standard+").basic, "4 years / 50,000 miles");
assert.equal(v("Rivian", "R1S", 2024).status, "configuration_required");
assert.equal(v("Rivian", "R1S", 2024, "Quad Motor").basic, "Configuration required");
assert.match(v("Rivian", "R1S", 2024).sourceUrl, /#page=14$/);
for (const year of [2025, 2026, 2027]) assert.equal(v("Rivian", "R1T", year, "Quad Motor").basic, "4 years / 50,000 miles");
assert.equal(v("Rivian", "R1S", 2028, "Quad Motor").status, "unverified");
assert.match(v("Hyundai", "Tucson", 2024).secondOwner, /spouse/);
assert(!v("Hyundai", "Tucson", 2023).secondOwner.includes("spouse"));
assert.match(v("Chevrolet", "Corvette", 2023).secondOwner, /six months/);
assert.equal(v("Chevrolet", "Corvette", 2023, "Stingray").secondOwnerStatus, "verify");
for (const year of [2018, 2019, 2020]) {
  assert.equal(v("Volkswagen", "e-Golf", year).basic, "3 years / 36,000 miles");
  assert.equal(v("Volkswagen", "e-Golf", year).evBattery, "8 years / 100,000 miles");
}
assert.equal(v("Chevrolet", "Bolt EUV", 2022).powertrain, "8 years / 100,000 miles");
assert.equal(v("Tesla", "Model 3", 2026, "Premium Rear-Wheel Drive").powertrain, "8 years / 120,000 miles");
assert.equal(v("Tesla", "Model 3", 2026, "RWD").powertrain, "Configuration verification required");
assert.equal(v("Mitsubishi", "Lancer", 2012, "Evolution").basic, "3 years / 36,000 miles");
assert.equal(v("Mitsubishi", "Lancer", 2012).basic, "Trim required");
assert.match(v("Ram", "1500", 2026).secondOwner, /does not transfer/);
assert.notEqual(v("Ram", "ProMaster", 2026, "", "Electric").ruleId, "ram-extension-2026");

console.log(`Validated ${db.rules.length} warranty rules across ${makes.size} makes.`);
