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
  // if the dataset is empty, throw an error
  // create a Map to store each number and how many times it appears
  // loop through the data
  //   for each number
  //   if it's already in the map, increment its count
  //   otherwise
  //   add it to the map with a count of 1
  // find the highest frequency count in the map
  // return all numbers whose count matches the highest frequency count

// variance
  // if the dataset is empty, throw an error

// std dev
  // if the dataset is empty, throw an error

// percentile
  // if the dataset is empty, throw an error
