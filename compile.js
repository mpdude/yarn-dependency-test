// compile.js
import * as sass from "sass";

const result = sass.compile('test.scss', {
    importers: [new sass.NodePackageImporter()]
});
console.log(result.css);
