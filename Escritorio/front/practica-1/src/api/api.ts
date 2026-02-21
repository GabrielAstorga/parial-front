import axios from  "axios";

export const api = axios.create ({
    baseURL:import.meta.env.VITE_ENLACE
    //baseURL:"https://swapi.dev/api/people"
});

