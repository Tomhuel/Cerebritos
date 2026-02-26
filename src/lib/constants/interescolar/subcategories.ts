const INTERESCOLAR_SUBCATEGORIES = {
    threeByThree: "3x3",
    pyraminx: "Pyraminx",
    both: "Ambas"
}

const INTERESCOLAR_SUBCATEGORIES_VALUES = {
    threeByThree: "threeByThree",
    pyraminx: "pyraminx", 
    both: "both"
}

const INTERESCOLAR_SUBCATEGORIES_LIST = Object.entries(INTERESCOLAR_SUBCATEGORIES).map(([key, value]) => ({
    label: value,
    value: key
}));

export { INTERESCOLAR_SUBCATEGORIES_LIST, INTERESCOLAR_SUBCATEGORIES, INTERESCOLAR_SUBCATEGORIES_VALUES };