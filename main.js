import { debounce } from "./utils/debounce.js";
import { setState, registerRenderer } from "./state.js";
import { el, render } from "./ui.js";
import { searchVideos, getDefaultVideos } from "./apiService.js";

registerRenderer(render);

const onType = async (e) => {
  const query = e.target.value.trim();
  setState({ phase: "loading", items: [], message: "" });
  console.log(query);
  if (query.length === 0) {
    setState({
      phase: "success",
      items: await getDefaultVideos(),
      message: "Type something to start search",
    });
    return;
  }

  if (query.length < 2) {
    setState({
      phase: "idle",
      items: [],
      message: "Type at least 2 characters",
    });
    return;
  }

  try {
    const docs = await searchVideos(query);
    console.log(docs);
    if (docs === "False") {
      // Custom check for OMDB API only !
      setState({ phase: "empty", items: [], message: "Error Searching" });
    } else if (docs.length === 0) {
      setState({ phase: "empty", items: [], message: "No items found" });
    } else {
      setState({
        phase: "success",
        items: docs,
        message: `${docs.length} items found`,
      });
    }
  } catch (err) {
    console.error("Search Failed:", err);
    setState({
      phase: "error",
      items: [],
      message: "Something Went Wrong. Retry?",
    });
  }
};

el.q.addEventListener("input", debounce(onType, 350));

(async () => {
  await setState({
    phase: "success",
    items: await getDefaultVideos(),
    message: "Type something to start search",
  });
})();
