const INTERESCOLAR_CATEGORIES = {
    individual: "Individual",
    team: "Equipo"
}

const INTERESCOLAR_CATEGORIES_VALUES = {
    individual: "individual",
    team: "team"
}

const INTERESCOLAR_CATEGORIES_LIST = Object.entries(INTERESCOLAR_CATEGORIES).map(([key, value]) => ({
    label: value,
    value: key
}));

export { INTERESCOLAR_CATEGORIES_LIST, INTERESCOLAR_CATEGORIES, INTERESCOLAR_CATEGORIES_VALUES };