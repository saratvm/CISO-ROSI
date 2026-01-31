import { Scenario } from '../types';

export const exportToFile = (scenarios: Scenario[]) => {
  const dataStr = JSON.stringify(scenarios, null, 2);
  const blob = new Blob([dataStr], { type: 'application/octet-stream' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `rosi_workspace_${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const importFromFile = (file: File): Promise<Scenario[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        console.log('File read successfully. Parsing JSON...');
        const json = JSON.parse(e.target?.result as string);
        let scenarios: Scenario[] = [];

        if (Array.isArray(json)) {
          scenarios = json as Scenario[];
        } else if (
          typeof json === 'object' &&
          json !== null &&
          'scenarios' in json &&
          Array.isArray((json as { scenarios: unknown[] }).scenarios)
        ) {
          scenarios = (json as { scenarios: Scenario[] }).scenarios;
        } else {
          console.error('Import failed: JSON is not an array or {scenarios: []}');
          throw new Error('Invalid format. Expected JSON array of scenarios.');
        }

        // Validate basic structure of the first item to ensure it looks like a scenario
        if (scenarios.length > 0) {
          const sample = scenarios[0];
          // Robust validation to prevent prototype pollution or invalid data structures
          if (
            typeof sample !== 'object' ||
            sample === null ||
            !Object.prototype.hasOwnProperty.call(sample, 'id') ||
            !Object.prototype.hasOwnProperty.call(sample, 'name') ||
            !Object.prototype.hasOwnProperty.call(sample, 'inputs') ||
            typeof sample.name !== 'string'
          ) {
            console.error('Import validation failed: Invalid scenario structure');
            throw new Error('Invalid scenario data. File may be corrupted or malicious.');
          }
        }

        resolve(scenarios as Scenario[]);
      } catch (err) {
        console.error('Error parsing/validating JSON:', err);
        reject(err);
      }
    };
    reader.onerror = () => {
      console.error('FileReader error');
      reject(new Error('Failed to read file'));
    };
    reader.readAsText(file);
  });
};
