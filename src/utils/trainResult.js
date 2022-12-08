export function getTrainResult(range, trainResult) {
  let result = trainResult.find((o) => o._id === range._id);

  if (result && result.total >= 25) {
    const percentage = Math.floor((result.correct * 100) / result.total);
    return {
      percent: `${percentage}%`,
      color: getTrainResultColor(percentage),
    };
  } else {
    return { percent: '?', color: '#cacbcd' };
  }
}

export function getTrainResultForTable(hand, trainResult) {
  let result = trainResult.find((o) => o._id === hand);

  if (result && result.total >= 1) {
    const percentage = Math.floor((result.correct * 100) / result.total);
    return {
      percent: `${percentage}%`,
      color: getTrainResultColor(percentage),
    };
  } else {
    return { percent: '?', color: '#fefefa' };
  }
}

export function getTrainResultColor(value) {
  let percent = value / 100;
  var hue = (percent * 90).toString(10);
  return ['hsl(', hue, ',100%,50%)'].join('');
}

export const RESULT_LIMIT = [
  { text: '50', value: 50 },
  { text: '100', value: 100 },
  { text: 'All', value: 1000000 },
];

export const RESULT_LIMIT_HAND = [
  { text: '5', value: 5 },
  { text: '25', value: 25 },
  { text: 'All', value: 1000000 },
];

export function getVillains(action, villainSeat, villainSeat2, villains) {
  var returnVillains = [];
  if (action == 'Multiway') {
    returnVillains = villains;
  } else if (action == 'Squeeze') {
    let thisVillainObj = { villainSeat: villainSeat, villainAction: 'Raise' };
    let thisVillainObj2 = { villainSeat: villainSeat2, villainAction: 'Call' };
    returnVillains.push(thisVillainObj, thisVillainObj2);
  } else {
    let thisVillainObj = { villainSeat: villainSeat, villainAction: action };
    returnVillains.push(thisVillainObj);
  }
  //console.log(returnVillains);
  return returnVillains;
}
