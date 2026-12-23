import ui from "./ui.en.json" with { type: "json" };
import catalog from "./catalog.en.json" with { type: "json" };
import api from "./api.en.json" with { type: "json" };
import examples from "./examples.en.json" with { type: "json" };

export default { ...ui, ...catalog, ...api, ...examples };
