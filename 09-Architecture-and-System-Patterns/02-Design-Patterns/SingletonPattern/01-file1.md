# file1

import singletonCounter from "./Counter";
import "./file2";

singletonCounter.incrementCount(); // 2
singletonCounter.incrementCount(); // 3
