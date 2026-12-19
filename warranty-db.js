(function () {
  "use strict";

  const CURRENT_MODEL_YEAR = 2027;
  const VERIFIED_ON = "2026-11-17";

  const sources = {
    honda: { title: "Honda warranty booklets", url: "https://owners.honda.com/vehicle-information/warranty" },
    acura: { title: "Acura warranty information", url: "https://owners.acura.com/vehicle-information/warranty" },
    toyota: { title: "Toyota warranty and maintenance guides", url: "https://www.toyota.com/owners/warranty-owners-manuals/" },
    lexus: { title: "Lexus warranty and services guides", url: "https://www.lexus.com/My-Lexus/resources/manuals-warranties" },
    ford: { title: "Ford warranty guides", url: "https://www.ford.com/support/owner-manuals/" },
    gm: { title: "GM manuals, guides, and warranty details", url: "https://experience.gm.com/support/vehicle/manuals-guides" },
    mopar: { title: "Mopar warranty information and owner manuals", url: "https://www.mopar.com/en-us/care/warranty.html" },
    hyundai: { title: "Hyundai new vehicle warranty", url: "https://www.hyundaiusa.com/us/en/assurance/america-best-warranty" },
    kia: { title: "Kia warranty coverage", url: "https://www.kia.com/us/en/warranty" },
    genesis: { title: "Genesis warranty information", url: "https://www.genesis.com/us/en/owners/ownership/warranty.html" },
    nissan: { title: "Nissan warranty information booklets", url: "https://www.nissanusa.com/owners/ownership/warranty.html" },
    infiniti: { title: "INFINITI warranty information", url: "https://www.infinitiusa.com/owners/ownership/warranty.html" },
    mazda: { title: "Mazda warranty information", url: "https://www.mazdausa.com/owners/warranty" },
    subaru: { title: "Subaru warranty and maintenance booklets", url: "https://techinfo.subaru.com/stis/doc/warrantyBooklet.html" },
    mitsubishi: { title: "Mitsubishi warranty information", url: "https://www.mitsubishicars.com/owners/service/warranty" },
    vw: { title: "Volkswagen warranty information", url: "https://www.vw.com/en/owners-and-services/about-my-vehicle/warranty.html" },
    audi: { title: "Audi warranty and owner literature", url: "https://www.audiusa.com/en/support/help/vehicle-warranty/" },
    bmw: { title: "BMW warranty information", url: "https://www.bmwusa.com/explore/bmw-value/bmw-ultimate-service/service-and-warranty-books.html" },
    mercedes: { title: "Mercedes-Benz warranty manuals", url: "https://www.mbusa.com/en/owners/manuals" },
    volvo: { title: "Volvo warranty information", url: "https://volvo.custhelp.com/app/manuals/OwnersManual/" },
    jlr: { title: "Jaguar and Land Rover owner handbooks and warranty guides", url: "https://www.jaguarusa.com/ownership/index.html" },
    porsche: { title: "Porsche warranty information", url: "https://www.porsche.com/usa/accessoriesandservices/porscheservice/vehicleinformation/warranty/" },
    tesla: { title: "Tesla vehicle warranty", url: "https://www.tesla.com/support/vehicle-warranty" },
    polestar: { title: "Polestar warranty", url: "https://www.polestar.com/us/manual/polestar-2/2025/article/2a715148681ea79bc0a801510da10aa5/" },
    rivian: { title: "Rivian U.S. warranty guide, coverage table", url: "https://assets.ctfassets.net/2md5qhoeajym/3jyOsY7odpa35j9Yzb0KXK/edc6d556b122b351117b409a9bb8cf8a/r1t_r1s-new-vehicle-limited-warranty-guide-us-en-us-20260813.pdf#page=14" },
    vwElectric: { title: "Volkswagen U.S. warranty quick reference", url: "https://vwcup-files.track360.com/self-admin/Warranty-QuickReferencesheet_1637688021.pdf#page=1" },
    ram2026: { title: "Mopar 2026 Ram Powertrain Care terms", url: "https://www.mopar.com/ramtrucks/en-us/my-vehicle/powertrain-warranty-extension.html" },
    gmElectric: { title: "Chevrolet U.S. electric propulsion coverage", url: "https://www.chevrolet.com/important-information" },
    mitsubishiTurbo: { title: "Mitsubishi 2012 turbo warranty booklet", url: "https://www.mitsubishicars.com/content/dam/mitsubishi-motors-us/images/siteimages/pdf/what-drives-us/warranty/2012-Mitsubishi-Warranty-Turbos%20.pdf#page=8" },
    lucid: { title: "Lucid new vehicle limited warranty", url: "https://lucidmotors.com/legal/vehicle-warranty" },
    vinfast: { title: "VinFast vehicle warranty", url: "https://vinfastauto.us/ownership/warranty" },
    ineos: { title: "INEOS Grenadier new vehicle warranty", url: "https://ineosgrenadier.com/en/us/vehicle-warranty" },
    karma: { title: "Karma Automotive manufacturer warranty", url: "https://karmaautomotive.com/" },
    suzuki: { title: "Suzuki Auto warranty information", url: "https://www.suzukiauto.com/owners/warranty" },
    maserati: { title: "Maserati new vehicle warranty", url: "https://www.maserati.com/us/en/ownership/warranty" },
    astonMartin: { title: "Aston Martin warranty", url: "https://www.astonmartin.com/en-us/owners/warranty" },
    bentley: { title: "Bentley warranty", url: "https://www.bentleymotors.com/en/your-bentley/service-and-maintenance/warranty.html" },
    ferrari: { title: "Ferrari manufacturer warranty", url: "https://www.ferrari.com/en-US/auto/car-part-services" },
    lamborghini: { title: "Lamborghini warranty", url: "https://www.lamborghini.com/en-en/ownership/warranty" },
    mclaren: { title: "McLaren vehicle warranty", url: "https://cars.mclaren.com/us-en/ownership/service-and-maintenance" },
    lotus: { title: "Lotus warranty", url: "https://www.lotuscars.com/en-US/ownership" }
  };

  const coverage = (months, miles) => ({ months, miles });
  const rule = (id, makes, from, to, basic, powertrain, sourceId, extra = {}) => ({
    id, makes, from, to, basic, powertrain, sourceId, verifiedOn: VERIFIED_ON, ...extra
  });

  // Basic and powertrain coverage are the original U.S. new-vehicle terms.
  // Separate EV/hybrid battery terms are included when a conventional
  // powertrain warranty does not accurately describe the vehicle.
  const rules = [
    rule("honda-2012-plus", ["HONDA"], 2012, CURRENT_MODEL_YEAR, coverage(36, 36000), coverage(60, 60000), "honda"),
    rule("acura-2012-plus", ["ACURA"], 2012, CURRENT_MODEL_YEAR, coverage(48, 50000), coverage(72, 70000), "acura"),
    rule("toyota-2012-plus", ["TOYOTA"], 2012, CURRENT_MODEL_YEAR, coverage(36, 36000), coverage(60, 60000), "toyota"),
    rule("scion-2012-2016", ["SCION"], 2012, 2016, coverage(36, 36000), coverage(60, 60000), "toyota"),
    rule("lexus-2012-plus", ["LEXUS"], 2012, CURRENT_MODEL_YEAR, coverage(48, 50000), coverage(72, 70000), "lexus"),

    rule("ford-2012-plus", ["FORD"], 2012, CURRENT_MODEL_YEAR, coverage(36, 36000), coverage(60, 60000), "ford", { note: "Diesel engine coverage can extend to 5 years/100,000 miles." }),
    rule("lincoln-2012-plus", ["LINCOLN"], 2012, CURRENT_MODEL_YEAR, coverage(48, 50000), coverage(72, 70000), "ford"),

    rule("chevy-bolt-ev-2017-2023", ["CHEVROLET"], 2017, 2023, coverage(36, 36000), null, "gmElectric", { models: ["BOLT EV", "BOLT"], evBattery: coverage(96, 100000), verifiedOn: "2026-12-18", note: "The EV term applies to specified electric propulsion components, not to the full vehicle." }),
    rule("chevy-bolt-euv-2022-2023", ["CHEVROLET"], 2022, 2023, coverage(36, 36000), null, "gmElectric", { models: ["BOLT EUV"], evBattery: coverage(96, 100000), verifiedOn: "2026-12-18", note: "The EV term applies to specified electric propulsion components, not to the full vehicle." }),
    rule("chevy-gmc-2012-2015", ["CHEVROLET", "GMC"], 2012, 2015, coverage(36, 36000), coverage(60, 100000), "gm"),
    rule("chevy-gmc-2016-plus", ["CHEVROLET", "GMC"], 2016, CURRENT_MODEL_YEAR, coverage(36, 36000), coverage(60, 60000), "gm", { note: "Eligible light-duty diesel engines may carry longer engine coverage." }),
    rule("buick-2012-2015", ["BUICK"], 2012, 2015, coverage(48, 50000), coverage(60, 100000), "gm"),
    rule("buick-2016-2019", ["BUICK"], 2016, 2019, coverage(48, 50000), coverage(72, 70000), "gm"),
    rule("buick-2020-plus", ["BUICK"], 2020, CURRENT_MODEL_YEAR, coverage(36, 36000), coverage(60, 60000), "gm"),
    rule("cadillac-2012-2015", ["CADILLAC"], 2012, 2015, coverage(48, 50000), coverage(60, 100000), "gm"),
    rule("cadillac-2016-plus", ["CADILLAC"], 2016, CURRENT_MODEL_YEAR, coverage(48, 50000), coverage(72, 70000), "gm"),

    rule("stellantis-2012-2015", ["CHRYSLER", "DODGE", "JEEP", "RAM"], 2012, 2015, coverage(36, 36000), coverage(60, 100000), "mopar"),
    rule("ram-extension-2026", ["RAM"], 2026, 2026, coverage(36, 36000), null, "ram2026", { models: ["1500", "2500", "3500", "4500", "5500", "PROMASTER", "PROMASTER 1500", "PROMASTER 2500", "PROMASTER 3500"], powertrainText: "10 years / 100,000 miles if eligible", note: "This extension is for qualifying first retail owners. Fully electric vehicles and fleet purchases are excluded." }),
    rule("stellantis-2016-plus", ["CHRYSLER", "DODGE", "JEEP", "RAM"], 2016, CURRENT_MODEL_YEAR, coverage(36, 36000), coverage(60, 60000), "mopar", { note: "Certain diesel engines have separate longer coverage." }),
    rule("fiat-2012-plus", ["FIAT"], 2012, CURRENT_MODEL_YEAR, coverage(48, 50000), coverage(48, 50000), "mopar"),
    rule("alfa-2017-plus", ["ALFA ROMEO"], 2017, CURRENT_MODEL_YEAR, coverage(48, 50000), coverage(48, 50000), "mopar"),

    rule("hyundai-2012-plus", ["HYUNDAI"], 2012, CURRENT_MODEL_YEAR, coverage(60, 60000), coverage(120, 100000), "hyundai", { note: "The 10-year/100,000-mile powertrain warranty is subject to original-owner and usage terms." }),
    rule("kia-2012-plus", ["KIA"], 2012, CURRENT_MODEL_YEAR, coverage(60, 60000), coverage(120, 100000), "kia", { note: "The 10-year/100,000-mile powertrain warranty is subject to original-owner and usage terms." }),
    rule("genesis-2017-plus", ["GENESIS"], 2017, CURRENT_MODEL_YEAR, coverage(60, 60000), coverage(120, 100000), "genesis", { note: "The 10-year/100,000-mile powertrain warranty is subject to original-owner and usage terms." }),
    rule("mitsubishi-2012-lancer-turbo", ["MITSUBISHI"], 2012, 2012, coverage(36, 36000), coverage(60, 60000), "mitsubishiTurbo", { models: ["LANCER EVOLUTION", "LANCER EVO", "LANCER RALLIART"], verifiedOn: "2026-12-18", note: "The 2012 U.S. turbo warranty booklet applies, rather than Mitsubishi’s general terms." }),
    rule("mitsubishi-2012-lancer-turbo-trim", ["MITSUBISHI"], 2012, 2012, coverage(36, 36000), coverage(60, 60000), "mitsubishiTurbo", { models: ["LANCER", "LANCER SPORTBACK"], trimPatterns: ["EVOLUTION", "RALLIART"], verifiedOn: "2026-12-18" }),
    rule("mitsubishi-2012-lancer-unspecified", ["MITSUBISHI"], 2012, 2012, null, null, "mitsubishiTurbo", { models: ["LANCER", "LANCER SPORTBACK"], trimTest: (trim) => !trim, basicText: "Trim required", powertrainText: "Trim required", note: "Confirm whether this Lancer is a turbo model before quoting the original terms." }),
    rule("mitsubishi-2012-plus", ["MITSUBISHI"], 2012, CURRENT_MODEL_YEAR, coverage(60, 60000), coverage(120, 100000), "mitsubishi", { note: "The 10-year/100,000-mile powertrain warranty is subject to original-owner and usage terms." }),

    rule("nissan-2012-plus", ["NISSAN"], 2012, CURRENT_MODEL_YEAR, coverage(36, 36000), coverage(60, 60000), "nissan"),
    rule("infiniti-2012-plus", ["INFINITI"], 2012, CURRENT_MODEL_YEAR, coverage(48, 60000), coverage(72, 70000), "infiniti"),
    rule("mazda-2012-plus", ["MAZDA"], 2012, CURRENT_MODEL_YEAR, coverage(36, 36000), coverage(60, 60000), "mazda"),
    rule("subaru-2012-plus", ["SUBARU"], 2012, CURRENT_MODEL_YEAR, coverage(36, 36000), coverage(60, 60000), "subaru"),

    rule("vw-e-golf-2015-2020", ["VOLKSWAGEN"], 2015, 2020, coverage(36, 36000), coverage(60, 60000), "vwElectric", { models: ["E-GOLF", "EGOLF"], verifiedOn: "2026-12-18", evBattery: coverage(96, 100000), note: "The e-Golf was excluded from the 6-year / 72,000-mile program. Separate high-voltage battery coverage: 8 years / 100,000 miles." }),
    rule("vw-2012-2017", ["VOLKSWAGEN"], 2012, 2017, coverage(36, 36000), coverage(60, 60000), "vw"),
    rule("vw-2018-2019", ["VOLKSWAGEN"], 2018, 2019, coverage(72, 72000), coverage(72, 72000), "vw"),
    rule("vw-2020-plus", ["VOLKSWAGEN"], 2020, CURRENT_MODEL_YEAR, coverage(48, 50000), coverage(48, 50000), "vw"),
    rule("audi-2012-plus", ["AUDI"], 2012, CURRENT_MODEL_YEAR, coverage(48, 50000), coverage(48, 50000), "audi"),
    rule("bmw-2012-plus", ["BMW"], 2012, CURRENT_MODEL_YEAR, coverage(48, 50000), coverage(48, 50000), "bmw"),
    rule("mini-2012-plus", ["MINI"], 2012, CURRENT_MODEL_YEAR, coverage(48, 50000), coverage(48, 50000), "bmw"),
    rule("mercedes-2012-plus", ["MERCEDES-BENZ", "MERCEDES BENZ"], 2012, CURRENT_MODEL_YEAR, coverage(48, 50000), coverage(48, 50000), "mercedes"),
    rule("volvo-2012-plus", ["VOLVO"], 2012, CURRENT_MODEL_YEAR, coverage(48, 50000), coverage(48, 50000), "volvo"),
    rule("land-rover-2012-plus", ["LAND ROVER"], 2012, CURRENT_MODEL_YEAR, coverage(48, 50000), coverage(48, 50000), "jlr"),
    rule("jaguar-2012-2015", ["JAGUAR"], 2012, 2015, coverage(48, 50000), coverage(48, 50000), "jlr"),
    rule("jaguar-2016-plus", ["JAGUAR"], 2016, CURRENT_MODEL_YEAR, coverage(60, 60000), coverage(60, 60000), "jlr"),
    rule("porsche-2012-plus", ["PORSCHE"], 2012, CURRENT_MODEL_YEAR, coverage(48, 50000), coverage(48, 50000), "porsche"),

    rule("tesla-model3y-premium-2026-2027", ["TESLA"], 2026, 2027, coverage(48, 50000), null, "tesla", { models: ["MODEL 3", "MODEL Y", "MODEL Y L"], trimPatterns: ["PREMIUM"], evBattery: coverage(96, 120000), verifiedOn: "2026-12-18" }),
    rule("tesla-model3y-long-range-performance", ["TESLA"], 2017, CURRENT_MODEL_YEAR, coverage(48, 50000), null, "tesla", { models: ["MODEL 3", "MODEL Y"], trimPatterns: ["LONG RANGE", "PERFORMANCE"], evBattery: coverage(96, 120000) }),
    rule("tesla-model3y-standard", ["TESLA"], 2017, CURRENT_MODEL_YEAR, coverage(48, 50000), null, "tesla", { models: ["MODEL 3", "MODEL Y"], trimTest: (trim, year) => /\bSTANDARD\b/.test(trim) || (year <= 2023 && /\b(REAR WHEEL DRIVE|RWD)\b/.test(trim)), evBattery: coverage(96, 100000) }),
    rule("tesla-model3y-configuration-required", ["TESLA"], 2017, CURRENT_MODEL_YEAR, coverage(48, 50000), null, "tesla", { models: ["MODEL 3", "MODEL Y"], powertrainText: "Configuration verification required", note: "Battery/drive-unit coverage is 8 years; the mileage limit varies by configuration. Confirm the exact trim when the VIN decoder does not provide it." }),
    rule("tesla-modelsx-2020-plus", ["TESLA"], 2020, CURRENT_MODEL_YEAR, coverage(48, 50000), null, "tesla", { models: ["MODEL S", "MODEL X"], evBattery: coverage(96, 150000) }),
    rule("tesla-modelsx-2012-2019", ["TESLA"], 2012, 2019, coverage(48, 50000), null, "tesla", { models: ["MODEL S", "MODEL X"], powertrainText: "Battery configuration verification required", note: "Early Model S/X battery warranties varied by model year and battery configuration; the app will not substitute today's 150,000-mile term." }),
    rule("polestar-2", ["POLESTAR"], 2021, CURRENT_MODEL_YEAR, coverage(48, 50000), null, "polestar", { evBattery: coverage(96, 100000) }),
    rule("rivian-r1-early-large-quad", ["RIVIAN"], 2022, 2024, coverage(60, 60000), null, "rivian", { models: ["R1T", "R1S"], verifiedOn: "2026-12-18", powertrainText: "Battery/drive configuration verification required", trimTest: (trim) => /\bLARGE\b/.test(trim) && /\bQUAD\b/.test(trim) && !/\b(DUAL|STANDARD|MAX)\b/.test(trim) }),
    rule("rivian-r1-early-dual-standard", ["RIVIAN"], 2022, 2024, coverage(48, 50000), null, "rivian", { models: ["R1T", "R1S"], verifiedOn: "2026-12-18", powertrainText: "Battery/drive configuration verification required", trimTest: (trim) => /\b(DUAL|STANDARD)\b/.test(trim) && !(/\bDUAL\b/.test(trim) && /\bQUAD\b/.test(trim)) }),
    rule("rivian-r1-early-config-required", ["RIVIAN"], 2022, 2024, null, null, "rivian", { models: ["R1T", "R1S"], verifiedOn: "2026-12-18", powertrainText: "Battery/drive configuration verification required", basicText: "Configuration required", note: "Original comprehensive coverage: 5 years / 60,000 miles for Large battery with Quad motor; 4 years / 50,000 miles for the other configurations listed by Rivian. Confirm the original battery and motor configuration." }),
    rule("rivian-r1-2025-2027", ["RIVIAN"], 2025, 2027, coverage(48, 50000), null, "rivian", { models: ["R1T", "R1S"], verifiedOn: "2026-12-18", powertrainText: "Battery/drive configuration verification required", note: "The listed 2025–2027 R1 configurations have 4 years / 50,000 miles of comprehensive coverage. Battery and drivetrain coverage is separate and varies by configuration." }),
    rule("lucid-air", ["LUCID"], 2022, CURRENT_MODEL_YEAR, coverage(48, 50000), null, "lucid", { models: ["AIR", "GRAVITY"], evBattery: coverage(96, 100000) }),
    rule("vinfast-us", ["VINFAST"], 2023, CURRENT_MODEL_YEAR, coverage(120, 125000), null, "vinfast", { evBattery: coverage(120, null) }),

    rule("smart-2012-2019", ["SMART"], 2012, 2019, coverage(48, 50000), coverage(48, 50000), "mercedes"),
    rule("suzuki-2012-2013", ["SUZUKI"], 2012, 2013, coverage(36, 36000), coverage(84, 100000), "suzuki"),
    rule("maserati-2012-plus", ["MASERATI"], 2012, CURRENT_MODEL_YEAR, coverage(48, 50000), coverage(48, 50000), "maserati"),
    rule("aston-martin-2012-plus", ["ASTON MARTIN"], 2012, CURRENT_MODEL_YEAR, coverage(36, null), coverage(36, null), "astonMartin"),
    rule("bentley-2012-plus", ["BENTLEY"], 2012, CURRENT_MODEL_YEAR, coverage(36, null), coverage(36, null), "bentley"),
    rule("ferrari-2012-plus", ["FERRARI"], 2012, CURRENT_MODEL_YEAR, coverage(36, null), coverage(36, null), "ferrari"),
    rule("lamborghini-2012-plus", ["LAMBORGHINI"], 2012, CURRENT_MODEL_YEAR, coverage(36, null), coverage(36, null), "lamborghini"),
    rule("mclaren-2012-plus", ["MCLAREN"], 2012, CURRENT_MODEL_YEAR, coverage(36, null), coverage(36, null), "mclaren"),
    rule("rolls-royce-2012-plus", ["ROLLS-ROYCE", "ROLLS ROYCE"], 2012, CURRENT_MODEL_YEAR, coverage(48, null), coverage(48, null), "bmw"),
    rule("lotus-2012-plus", ["LOTUS"], 2012, CURRENT_MODEL_YEAR, coverage(36, 36000), coverage(36, 36000), "lotus"),
    rule("ineos-2024-plus", ["INEOS"], 2024, CURRENT_MODEL_YEAR, coverage(60, 60000), coverage(60, 60000), "ineos"),
    rule("karma-new-generation-2025-plus", ["KARMA"], 2025, CURRENT_MODEL_YEAR, coverage(48, null), coverage(48, null), "karma", { note: "Karma's published manufacturer warranty for its current-generation U.S. vehicles." })
  ];

  const normalize = (value) => String(value || "")
    .toUpperCase()
    .replace(/[®™]/g, "")
    .replace(/[^A-Z0-9]+/g, " ")
    .trim();

  const formatCoverage = (item) => {
    if (!item) return null;
    const years = item.months % 12 === 0 ? `${item.months / 12} years` : `${item.months} months`;
    const miles = item.miles == null ? "unlimited miles" : `${item.miles.toLocaleString()} miles`;
    return `${years} / ${miles}`;
  };

  const ownershipPolicies = {
    HYUNDAI: {
      status: "reduced",
      text: "The 10-year/100,000-mile powertrain warranty is original-owner-only. A subsequent owner generally receives powertrain coverage only through the remaining 5-year/60,000-mile New Vehicle Limited Warranty.",
      url: "https://www.hyundaiusa.com/us/en/assurance/america-best-warranty"
    },
    KIA: {
      status: "reduced",
      text: "The 10-year/100,000-mile powertrain warranty generally applies to the original purchaser or a qualifying Kia Certified Pre-Owned purchaser. Other remaining factory coverage is transferable; a non-CPO subsequent owner generally relies on the remaining 5-year/60,000-mile coverage.",
      url: "https://www.kia.com/us/en/warranty"
    },
    GENESIS: {
      status: "reduced",
      text: "The 10-year/100,000-mile powertrain warranty is generally not transferable. Subsequent owners have powertrain components covered through the remaining 5-year/60,000-mile New Vehicle Limited Warranty; limited spouse and lease-buyout exceptions may apply.",
      url: "https://www.genesis.com/us/en/ownership/warranty"
    },
    MITSUBISHI: {
      status: "reduced",
      text: "The 10-year/100,000-mile powertrain warranty applies to the original owner. A subsequent owner receives the balance of the transferable 5-year/60,000-mile New Vehicle Limited Warranty.",
      url: "https://www.mitsubishicars.com/what-drives-us/warranty"
    },
    NISSAN: {
      status: "special",
      text: "The remaining warranty is generally transferable, but Nissan lists restrictions involving transfer during the first six months and registration outside the United States. Confirm the vehicle's warranty region and transfer history.",
      url: "https://www.nissanusa.com/owners/warranty-and-protection.html"
    },
    TESLA: {
      status: "transferable",
      text: "The warranty follows the vehicle after the ownership transfer is completed through Tesla. Salvage, rebuilt, total-loss or Tesla 'unsupported vehicle' status can affect warranty and service support.",
      url: "https://www.tesla.com/support/vehicle-warranty"
    },
    RIVIAN: {
      status: "special",
      text: "Warranty coverage may transfer to a lawful subsequent purchaser. Rivian advises contacting it before purchase to determine whether any coverage has already been voided.",
      url: "https://rivian.com/support/article/what-is-the-new-vehicle-limited-warranty"
    },
    LUCID: {
      status: "special",
      text: "Remaining coverage can transfer after proof of ownership. Branded-title or total-loss status and certain commercial uses can void coverage; review Lucid's complete terms.",
      url: "https://lucidmotors.com/knowledge/ownership/maintenance-and-warranty/lucid-limited-warranty"
    },
    TOYOTA: {
      status: "transferable",
      text: "The remaining New Vehicle Limited Warranty transfers automatically at no cost. The warranty clock continues from the original in-service date.",
      url: "https://support.toyota.com/s/article/Is-the-New-Vehicle-Li-7769"
    },
    SCION: {
      status: "transferable",
      text: "Remaining Toyota/Scion factory coverage follows the vehicle; time and mileage continue from the original in-service date.",
      url: "https://www.toyota.com/owners/warranty-owners-manuals/"
    },
    MAZDA: {
      status: "transferable",
      text: "The remaining New Vehicle and Powertrain Limited Warranties are transferable to subsequent owners during the warranty period.",
      url: "https://www.mazdausa.com/owners/warranty"
    }
  };

  function ownershipPolicy(make, model, trim, year, source) {
    if (make === "HYUNDAI" && year >= 2024) {
      return { ...ownershipPolicies.HYUNDAI, text: "Most subsequent owners receive powertrain coverage only within the remainder of the 5-year/60,000-mile new-vehicle warranty. For model year 2024 and later, the original 10-year/100,000-mile powertrain coverage may remain in effect after a qualifying transfer by the original owner to a spouse not listed on the original purchase." };
    }
    if (make === "CHEVROLET" && (model === "CORVETTE" || model.startsWith("CORVETTE ")) && year === 2023 && (/\bZ06\b/.test(trim + " " + model) || (!trim && model === "CORVETTE"))) {
      return { status: "special", text: "If this is a 2023 Corvette Z06, a transfer within six months of original purchase can void specified factory warranties, including bumper-to-bumper and powertrain. Verify the trim and transfer history.", url: "https://www.chevrolet.com/important-information" };
    }
    if (make === "CHEVROLET" && model === "CORVETTE" && year >= 2023 && (trim.includes("Z06") || trim.includes("E RAY"))) {
      return {
        status: "special",
        text: "Certain Corvette Z06/E-Ray model years have a six-month ownership-retention rule. An early transfer can void bumper-to-bumper, powertrain and other listed factory coverages; verify the exact model-year booklet.",
        url: "https://www.chevrolet.com/owners/warranty"
      };
    }
    if (make === "GMC" && model.includes("HUMMER EV") && year >= 2023 && year <= 2024) {
      return {
        status: "special",
        text: "Certain 2023–2024 HUMMER EV Edition 1 vehicles have a six-month retention rule. An early transfer can void bumper-to-bumper, EV propulsion and other listed coverage.",
        url: "https://www.gmc.com/warranty-protection"
      };
    }
    return ownershipPolicies[make] || {
      status: "verify",
      text: "Remaining factory coverage generally follows the vehicle, but it does not restart for a used buyer. Confirm transferability, original in-service date, title history, commercial use and other exclusions in the official warranty terms.",
      url: source ? source.url : null
    };
  }

  function lookup(input) {
    const make = normalize(input && input.make);
    const model = normalize(input && input.model);
    const trim = normalize(input && input.trim);
    const year = Number(input && input.year);

    const matches = rules.filter((candidate) => {
      if (!candidate.makes.map(normalize).includes(make)) return false;
      if (!Number.isInteger(year) || year < candidate.from || year > candidate.to) return false;
      if (candidate.models && !candidate.models.map(normalize).includes(model)) return false;
      if (candidate.id === "ram-extension-2026" && /\b(ELECTRIC|BEV|EV|REV)\b/.test(normalize(input && input.fuelType) + " " + trim) && !/\bHYBRID\b/.test(normalize(input && input.fuelType))) return false;
      if (candidate.trimTest && !candidate.trimTest(trim, year)) return false;
      if (candidate.trimPatterns && !candidate.trimPatterns.some((pattern) => trim.includes(normalize(pattern)))) return false;
      return true;
    });

    matches.sort((a, b) => {
      const trimSpecificity = Number(Boolean(b.trimPatterns || b.trimTest)) - Number(Boolean(a.trimPatterns || a.trimTest));
      if (trimSpecificity) return trimSpecificity;
      const modelSpecificity = Number(Boolean(b.models)) - Number(Boolean(a.models));
      if (modelSpecificity) return modelSpecificity;
      return (a.to - a.from) - (b.to - b.from);
    });

    const selected = matches[0];
    if (!selected) {
      return {
        status: "unverified",
        basic: "Not verified",
        powertrain: "Not verified",
        note: "No audited factory-warranty record is available for this exact model-year combination.",
        secondOwner: "Subsequent-owner terms are not verified for this exact model-year combination.",
        secondOwnerStatus: "unverified",
        secondOwnerSourceUrl: null
      };
    }

    const source = sources[selected.sourceId];
    const ownership = selected.id === "ram-extension-2026" ? { status: "reduced", text: "The 10-year extension does not transfer. Subsequent owners generally keep only the remaining standard 5-year/60,000-mile powertrain terms (5 years/100,000 miles for qualifying diesel engines).", url: source.url } : selected.sourceId === "mitsubishiTurbo" ? { status: "verify", text: "Verify remaining coverage using the 2012 turbo model warranty booklet, not the brand-wide warranty terms.", url: source.url } : ownershipPolicy(make, model, trim, year, source);
    const evText = formatCoverage(selected.evBattery);
    const audited = selected.verifiedOn !== VERIFIED_ON;
    const note = selected.note || (audited ? "Original U.S. new-vehicle limited warranty terms." : "Typical U.S. factory terms for this make/model year. Verify the exact trim, powertrain and applicable manufacturer booklet before quoting.");
    return {
      status: selected.basicText ? "configuration_required" : audited ? "verified" : "reference",
      ruleId: selected.id,
      basic: selected.basicText || formatCoverage(selected.basic),
      powertrain: selected.powertrainText || formatCoverage(selected.powertrain) || evText || "Not applicable",
      powertrainLabel: selected.powertrain ? "Powertrain" : "EV Battery / Drive Unit",
      evBattery: evText,
      note: !audited && selected.note && !selected.basicText ? `${note} Verify the exact configuration in the applicable manufacturer booklet before quoting.` : note,
      source: source ? source.title : "OEM warranty documentation",
      sourceUrl: source ? source.url : null,
      secondOwner: ownership.text,
      secondOwnerStatus: ownership.status,
      secondOwnerSourceUrl: ownership.url || (source ? source.url : null),
      verifiedOn: audited ? selected.verifiedOn : null
    };
  }

  window.__MRC_WARRANTY_DB__ = Object.freeze({
    version: "2026.12.18-audit-4",
    region: "United States",
    modelYearStart: 2012,
    modelYearEnd: CURRENT_MODEL_YEAR,
    sources,
    rules
  });
  window.__MRC_WARRANTY_LOOKUP__ = lookup;
})();
