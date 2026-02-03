function generateReport(name, scores) {
  if (!scores || scores.length === 0) {
    return `${name}: No scores available.`;
  }

  const total = scores.reduce((acc, score) => acc + score, 0);
  const average = total / scores.length;
  const status = average >= 10 ? 'Pass' : 'Fail';

  return `Report for ${name}: Average Score = ${average.toFixed(2)}, Status = ${status}`;
}

export default { generateReport };
