# 29-console-log-application-started

console.log("Application started");

setTimeout(() => console.log("User data loaded"), 0);

Promise.resolve()
 .then(() => {
  console.log("Authentication completed");

  setTimeout(() => console.log("Dashboard rendered"), 0);

  return Promise.resolve().then(() => {
   console.log("User permissions verified");
  });
 })
 .then(() => {
  console.log("Profile setup completed");
 });

queueMicrotask(() => {
 console.log("Cache initialized");

 Promise.resolve().then(() => {
  console.log("Preferences restored");
 });
});

(async () => {
 console.log("Fetching configuration");
 await null;
 console.log("Configuration loaded");
})();

console.log("Initial setup completed");

function outer(b){
  function inner(){
    console.log(a, b);
  }
  let a =10;
  return inner;
}

var close = outer("Hi Closures");
close();
