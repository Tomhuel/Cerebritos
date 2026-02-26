const CANARY_ISLANDS: { [key: string]: string } = {
    tenerife: "Tenerife",
    granCanaria: "Gran Canaria",
    lanzarote: "Lanzarote",
    fuerteventura: "Fuerteventura",
    laPalma: "La Palma",
    laGomera: "La Gomera",
    elHierro: "El Hierro",
    laGraciosa: "La Graciosa"
}

const CANARY_ISLANDS_LIST = Object.entries(CANARY_ISLANDS).map(([key, value]) => ({
    label: value,
    value: key
}));



export { CANARY_ISLANDS, CANARY_ISLANDS_LIST }