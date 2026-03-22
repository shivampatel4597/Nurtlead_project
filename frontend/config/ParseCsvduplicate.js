
import Papa from "papaparse";


const RequiredHeaders = ["name", "email", "phone"]

const parseAndFilterDuplicates = (file) => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {

   const csvHeader = result.meta.fields?.map(h => h.trim().toLowerCase())
   const missingHeaders = RequiredHeaders.filter((header)=> !csvHeader?.includes(header))

          if (missingHeaders.length > 0) {
            reject({
              type: "INVALID_HEADERS",
              missingHeaders
            });
            return;
          }

        try {
          const emailSet = new Set();
          const phoneSet = new Set();

          const uniqueRows = [];
          const duplicateRows = [];

          result.data.forEach((row) => {
            const email = row.email?.trim().toLowerCase();
            const phone = row.phone?.trim();

            if (!email || !phone) return;

            if (emailSet.has(email) || phoneSet.has(phone)) {
              duplicateRows.push(row);
            } else {
              emailSet.add(email);
              phoneSet.add(phone);
              uniqueRows.push({ ...row, email, phone });
            }
          });

          // 🔹 Convert rows to CSV text
          const uniqueCsvStr = Papa.unparse(uniqueRows);
          const duplicateCsvStr = Papa.unparse(duplicateRows);

          // 🔹 Convert CSV text → File
          const uniqueCsv = new File(
            [uniqueCsvStr],
            "unique-leads.csv",
            { type: "text/csv" }
          );

          const duplicateCsv = new File(
            [duplicateCsvStr],
            "duplicate-leads.csv",
            { type: "text/csv" }
          );

          resolve({
            uniqueRows,
            duplicateRows,
            uniqueCsv,
            duplicateCsv
          });
        } catch (err) {
          reject(err);
        }
      },
      error: reject
    });
  });
};

export default parseAndFilterDuplicates;
