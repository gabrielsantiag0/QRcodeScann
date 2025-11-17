export function findItemInUploadedFile(uploadedData, scannedCode) {
  if (!scannedCode || uploadedData.length === 0) return [];

  const code = scannedCode.trim().toLowerCase();
  const results = [];

  for (const row of uploadedData) {
    for (const cell of Object.values(row)) {
      if (cell && String(cell).toLowerCase().includes(code)) {
        results.push(row);
        break;
      }
    }
  }

  return results;
}
