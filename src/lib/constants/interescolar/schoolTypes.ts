const INTERESCOLAR_SCHOOLTYPE = {
    school: "Colegio",
    highschool: "Instituto"
}

const INTERESCOLAR_SCHOOLTYPE_VALUES = {
    school: "school",
    highschool: "highschool"
}

const INTERESCOLAR_SCHOOLTYPE_LIST = Object.entries(INTERESCOLAR_SCHOOLTYPE).map(([key, value]) => ({
    label: value,
    value: key
}));

export { INTERESCOLAR_SCHOOLTYPE_LIST, INTERESCOLAR_SCHOOLTYPE, INTERESCOLAR_SCHOOLTYPE_VALUES };