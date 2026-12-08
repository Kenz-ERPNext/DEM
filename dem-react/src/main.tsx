// Build entry (dem.js, loaded by dem/www/dem.html with ?v=<build>). It only loads the
// app as a hashed chunk: lazy pages then import that chunk, never dem.js itself, so the
// app cannot load twice (dem.js?v=1 and dem.js are different modules to the browser).

void import("./start");
