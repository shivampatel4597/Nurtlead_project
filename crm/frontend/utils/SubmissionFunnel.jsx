

const statusOrder = [
  { key: "inprogress", color: "yellow-400", textColor: "text-yellow-500", border: "border-yellow-400" },
  { key: "converted", color: "orange-400", textColor: "text-orange-500", border: "border-orange-400" },
  { key: "closed", color: "green-400", textColor: "text-green-500", border: "border-green-400" },
];

export const SubmissionFunnel = (submissions) => {
  // console.log(submissions)
  if (!Array.isArray(submissions) || submissions.length === 0) return [];

  const totalCount = submissions.length;

  const dynamicDataFunnel = statusOrder.map((stage, index) => {
    const count = submissions.filter((s) => s.status === stage.key).length;
    const percent = totalCount > 0 ? Math.round((count / totalCount) * 100) + "%" : "0%";

  
    return {
      title: stage.key,
      count,
      percent,

      color: stage.color,
      textColor: stage.textColor,
      border: stage.border,
    };
  });

  return dynamicDataFunnel;
};
