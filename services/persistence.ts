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
        console.log("File read successfully. Parsing JSON...");
        const json = JSON.parse(e.target?.result as string);
        let scenarios: any[] = [];

        if (Array.isArray(json)) {
          scenarios = json;
        } else if (typeof json === 'object' && json !== null && Array.isArray((json as any).scenarios)) {
          scenarios = (json as any).scenarios;
        } else {
          console.error("Import failed: JSON is not an array or {scenarios: []}");
          throw new Error("Invalid format. Expected JSON array of scenarios.");
        }

        // Validate basic structure of the first item to ensure it looks like a scenario
        if (scenarios.length > 0) {
          const sample = scenarios[0];
          if (!sample.id || !sample.name || !sample.inputs) {
            console.error("Import validation failed: Missing required fields (id, name, inputs)");
            throw new Error("Invalid scenario data. Missing required fields.");
          }
        }

        resolve(scenarios as Scenario[]);
      } catch (err) {
        console.error("Error parsing/validating JSON:", err);
        reject(err);
      }
    };
    reader.onerror = () => {
      console.error("FileReader error");
      reject(new Error("Failed to read file"));
    };
    reader.readAsText(file);
  });
};
