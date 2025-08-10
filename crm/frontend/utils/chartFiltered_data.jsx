import {
  eachDayOfInterval,
  eachMonthOfInterval,
  format,
  isSameDay,
  isSameMonth,
  subDays,
  subMonths,
  parseISO,
  differenceInDays,
} from 'date-fns';

export const chartFiltered_data = (
  data,
  rangeType = 'today',
  startDate,
  endDate
) => {
  let start;
  let end = new Date();
  let labels = [];
  let counts = [];
  let rawData = [];

  switch (rangeType) {
    case 'today':
      start = new Date()
      start.setHours(0,0,0,0)

      end = new Date(); // yesterday only
      end.setHours(23, 59, 59, 999);
      labels = [start];
      counts = labels.map((day) =>
        data.filter((item) => isSameDay(new Date(item.createdAt), day)).length
      );
      labels = labels.map((day) => format(day, 'dd MMM'));
      break;


    case 'yesterday':
      start = subDays(end, 1);
      end = new Date(start); // yesterday only
      end.setHours(23, 59, 59, 999);
      labels = [start];
      counts = labels.map((day) =>
        data.filter((item) => isSameDay(new Date(item.createdAt), day)).length
      );
      labels = labels.map((day) => format(day, 'dd MMM'));
      break;

    case '7days':
      start = subDays(end, 6);
      labels = eachDayOfInterval({ start, end });
      counts = labels.map((day) =>
        data.filter((item) => isSameDay(new Date(item.createdAt), day)).length
      );
      labels = labels.map((day) => format(day, 'dd MMM'));
      break;

    case '15days':
      start = subDays(end, 14);
      labels = eachDayOfInterval({ start, end });
      counts = labels.map((day) =>
        data.filter((item) => isSameDay(new Date(item.createdAt), day)).length
      );
      labels = labels.map((day) => format(day, 'dd MMM'));
      break;

    case '30days':
      start = subDays(end, 29);
      labels = eachDayOfInterval({ start, end });
      counts = labels.map((day) =>
        data.filter((item) => isSameDay(new Date(item.createdAt), day)).length
      );
      labels = labels.map((day) => format(day, 'dd MMM'));
      break;

    case '12months':
      start = subMonths(end, 11);
      labels = eachMonthOfInterval({ start, end });
      counts = labels.map((month) =>
        data.filter((item) => isSameMonth(new Date(item.createdAt), month)).length
      );
      labels = labels.map((month) => format(month, 'MMM yyyy'));
      break;

    case 'custom':
      if (!startDate || !endDate) {
        throw new Error("Start and End dates are required for 'custom' range.");
      }
      start = typeof startDate === 'string' ? parseISO(startDate) : startDate;
      end = typeof endDate === 'string' ? parseISO(endDate) : endDate;

      // ensure last day is fully included
      end.setHours(23, 59, 59, 999);

      const isLargeRange = differenceInDays(end, start) > 60;
      if (isLargeRange) {
        labels = eachMonthOfInterval({ start, end });
        counts = labels.map((month) =>
          data.filter((item) =>
            isSameMonth(new Date(item.createdAt), month)
          ).length
        );
        labels = labels.map((month) => format(month, 'MMM yyyy'));
      } else {
        labels = eachDayOfInterval({ start, end });
        counts = labels.map((day) =>
          data.filter((item) =>
            isSameDay(new Date(item.createdAt), day)
          ).length
        );
        labels = labels.map((day) => format(day, 'dd MMM'));
      }
      break;

    default:
      throw new Error("Invalid rangeType provided.");
  }

  // ✅ Always filter rawData according to the start & end range
  rawData = data.filter((item) => {
    console.log("start",start, 'end', end)
    const createdAt = new Date(item.createdAt);
    return createdAt >= start && createdAt <= end;
  });

  return { labels, counts, rawData };
};
