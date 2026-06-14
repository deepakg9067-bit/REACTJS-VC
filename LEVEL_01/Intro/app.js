// h1 = document.createElement("h1");

// h1.innerHTML = "Hello World!";

// document.querySelector(".block").appendChild(h1);

let h1 = React.createElement("h1", null, "Hello World! from React!");

// root = ReactDOM.createRoot(document.querySelector(".block"));

ReactDOM.render(h1, document.querySelector(".block"));

// root.render(h1);

// not mainly used in production level code, but just for learning purpose
