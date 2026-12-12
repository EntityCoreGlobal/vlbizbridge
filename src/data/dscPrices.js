/* DSC price list — source: "VL BizBridge DSC Price List V1.xlsx".
   Prices are the sheet's "Total Customer Price" and already include GST.
   [withToken, withoutToken] per validity (1, 2, 3 years). */

export const CUSTOMER_TYPES = ["Individual", "Organization"];

export const DSC_PRODUCTS = [
  {
    id: "class3",
    name: "Class 3 General",
    prices: {
      Individual: { 1: [2169, 1699], 2: [2669, 2199], 3: [2869, 2399] },
      Organization: { 1: [2369, 1899], 2: [2869, 2399], 3: [3069, 2599] },
    },
  },
  {
    id: "class3-combo",
    name: "Class 3 General Combo (Signing + Encryption)",
    prices: {
      Individual: { 1: [4169, 3699], 2: [4369, 3899], 3: [4669, 4199] },
      Organization: { 1: [4169, 3699], 2: [4369, 3899], 3: [4669, 4199] },
    },
  },
  {
    id: "foreign-class3",
    name: "Foreign - Class 3 General",
    prices: {
      Individual: { 1: [5769, 5299], 2: [6269, 5799], 3: [7469, 6999] },
      Organization: { 1: [6769, 6299], 2: [7269, 6799], 3: [7769, 7299] },
    },
  },
  {
    id: "foreign-class3-combo",
    name: "Foreign - Class 3 General Combo (Signing + Encryption)",
    prices: {
      Individual: { 1: [8469, 7999], 2: [9269, 8799], 3: [10169, 9699] },
      Organization: { 1: [8369, 7899], 2: [9269, 8799], 3: [10071, 9601] },
    },
  },
  {
    id: "dgft",
    name: "DGFT",
    orgOnly: true,
    prices: {
      Organization: { 1: [5589, 5119] },
    },
  },
];

export const ORG_NOTE = "Organization prices are provisional — we will confirm mandatory charges and GST with you.";
