/*
<div id="parent">
<div id="child">
<h1 id="heading"></h1>
</div>
</div>

*/



const parent =
    React.createElement("div", { id: "parent" },[React.createElement("div", { id: "child1" }),
        [React.createElement("h1", { id: "h1" }, "This is from React child1 codebase H1 Tag"),
        React.createElement("h2", { id: "h2" }, "This is from React child1 codebase H2 Tag"),
        React.createElement("h3", { id: "h3" }, "This is from React child1 codebase H3 Tag")],
        React.createElement("div", { id: "child2" }),
        [React.createElement("h1", { id: "h1" }, "This is from React child2 codebase H1 Tag"),
        React.createElement("h2", { id: "h2" }, "This is from React child2 codebase H2 Tag"),
        React.createElement("h3", { id: "h3" }, "This is from React child2 codebase H3 Tag")]]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);

// console.log(parent);




























