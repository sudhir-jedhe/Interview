# k-nearest-neighbors

```js
Classify data using the K-nearest neighbors algorithm in JavaScript

Definition
The K-nearest neighbors algorithm is a simple, instance-based learning algorithm used for classification and regression tasks. It classifies a data point based on the majority class of its k nearest neighbors in a feature space.

Implementation
This implementation classifies a data point relative to a labelled data set, using the K-nearest neighbors algorithm. The data is expected to be an array of objects, where each object represents a data point with its features. The labels are an array of the corresponding classes for each data point.

Use Array.prototype.map() to map dataset to objects. Each object contains the Euclidean distance of the element from targetPoint, calculated using Math.hypot(), Object.keys() and its label.
Use Array.prototype.sort() and Array.prototype.slice() to get the neighborCount nearest neighbors of targetPoint.
Use Array.prototype.reduce() in combination with Object.keys() and Array.prototype.indexOf() to find the most frequent label among them.
Return the most frequent label as the classification of targetPoint.
const classifyWithKNearestNeighbors = (
  dataset,
  classLabels,
  targetPoint,
  neighborCount = 3
) => {
  const nearestNeighbors = dataset
    .map((dataPoint, pointIndex) => ({
      distance: Math.hypot(
        ...Object.keys(dataPoint).map(
          featureKey => targetPoint[featureKey] - dataPoint[featureKey]
        )
      ),
      label: classLabels[pointIndex]
    }))
    .sort((firstNeighbor, secondNeighbor) => firstNeighbor.distance - secondNeighbor.distance)
    .slice(0, neighborCount);

  return nearestNeighbors.reduce(
    (frequencyTracker, { label }) => {
      frequencyTracker.classCounts[label] =
        Object.keys(frequencyTracker.classCounts).indexOf(label) !== -1
          ? frequencyTracker.classCounts[label] + 1
          : 1;
      if (frequencyTracker.classCounts[label] > frequencyTracker.topClassCount) {
        frequencyTracker.topClassCount = frequencyTracker.classCounts[label];
        frequencyTracker.topClass = label;
      }
      return frequencyTracker;
    },
    {
      classCounts: {},
      topClass: nearestNeighbors[0].label,
      topClassCount: 0
    }
  ).topClass;
};

const trainingPoints = [[0, 0], [0, 1], [1, 3], [2, 0]];
const trainingLabels = [0, 1, 1, 0];

classifyWithKNearestNeighbors(trainingPoints, trainingLabels, [1, 2], 2); // 1
classifyWithKNearestNeighbors(trainingPoints, trainingLabels, [1, 0], 2); // 0
Complexity
The time complexity of this algorithm is O(n) for each classification, where n is the number of data points. The space complexity is O(n) as well, since we are storing the distances and labels for each data point. The algorithm is non-parametric, meaning it does not make any assumptions about the underlying data distribution. It is also lazy, as it does not require a training phase, making it suitable for online learning scenarios.
```
