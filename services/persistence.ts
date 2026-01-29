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
        console.log("Parsed JSON:", json);
        if (!Array.isArray(json)) {
          console.error("Import failed: Not an array");
          throw new Error("Invalid file format: Expected an array of scenarios.");
        }
        // Basic validation could be added here
        resolve(json as Scenario[]);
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
