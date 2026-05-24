// mean function takes in a array of numbers and returns a number
export function mean(data: number[]): number {
  // if the dataset is empty, throw an error
  if (!data.length) throw new Error("Dataset is empty!");

  // using the reduce method:
  // add each number to sum (running total, starting at 0)
  // divide by how many numbers there are
  return data.reduce((sum, n) => sum + n, 0) / data.length;
}

// median function takes in an array of numbers and returns a number
export function median(data: number[]): number {
  // if the dataset is empty, throw an error
  if (!data.length) throw new Error("Dataset is empty!");

  // create a sorted copy of the array in ascending order
  const sorted = [...data].sort((a, b) => a - b);

  // find the middle index
  const middle = Math.floor(sorted.length / 2);

  // if the array has an odd number of elements
  if (data.length % 2 !== 0) {
    // return the middle element
    return sorted[middle];
  }
  // otherwise (even number of elements)
  else {
    // return the average of the two middle elements
    return (sorted[middle - 1] + sorted[middle]) / 2;
  }
}

// mode function takes in an array of numbers and returns an array of numbers
export function mode(data: number[]): number[] {
  // if the dataset is empty, throw an error
  if (!data.length) throw new Error("Dataset is empty!");

  // create a Map to store each number and how many times it appears
  const modeMap = new Map();

  // loop through the data
  for (let i = 0; i < data.length; i++) {
    // for each number
    // if it's already in the map, increment its count
    if (modeMap.get(data[i])) {
      modeMap.set(data[i], modeMap.get(data[i]) + 1);
    }
    // otherwise
    else {
      // add it to the map with a count of 1
      modeMap.set(data[i], 1);
    }
  }

  // find the highest frequency count in the map
  const max = Math.max(...modeMap.values());

  // return all numbers whose count matches the highest frequency count
  return Array.from(modeMap.entries())
    .filter(([_, value]) => value === max)
    .map(([key]) => key);
}

// variance function takes in an array of numbers and returns a number
export function variance(data: number[]): number {
  // if the dataset is empty, throw an error
  if (!data.length) throw new Error("Dataset is empty!");

  // calculate the mean of the dataset
  const varMean = mean(data);

  // for each number
  // subtract the mean and square the result
  const result = data.map((n) => (n - varMean) ** 2);

  // return the mean of those squared differences
  return mean(result);
}

// std dev function takes an array of numbers and returns a number
export function stdDev(data: number[]): number {
  // if the dataset is empty, throw an error
  if (!data.length) throw new Error("Dataset is empty!");

  // return the square root of the variance
  return Math.sqrt(variance(data));
}

// percentile function takes an array of numbers and a percentile, and returns a number
export function percentile(data: number[], p: number): number {
  // if the dataset is empty, throw an error
  if (!data.length) throw new Error("Dataset is empty!");

  // if percentile is less than 0 or greater than 100, throw an error
  if (p < 0 || p > 100) throw new Error("Percentile is invalid!");

  // create a sorted copy of the array in ascending order
  const sorted = [...data].sort((a, b) => a - b);

  // calculate the index position
  // using (p / 100) * (length - 1)
  const indexPos = (p / 100) * (sorted.length - 1);

  // find the lower index by flooring that position
  const lowerIndex = Math.floor(indexPos);

  // find the upper index by ceiling that position
  const upperIndex = Math.ceil(indexPos);

  // if lower and upper are the same
  if (lowerIndex === upperIndex) {
    // return that element
    return sorted[lowerIndex];
  }
  // otherwise
  else {
    // interpolate between the two elements and return the result
    return (
      sorted[lowerIndex] +
      (sorted[upperIndex] - sorted[lowerIndex]) * (indexPos - lowerIndex)
    );
  }
}
