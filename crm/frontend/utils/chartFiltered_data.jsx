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
  rangeType,
  startDate,
  endDate
) => {

  // console.log(rangeType)
  let start;
  let end = new Date();
  let labels = [];
  let counts = [];
  let rawData = [];

  switch (rangeType) {
    case 'today':
      console.log("today matched")
      start = new Date();
      start.setHours(0, 0, 0, 0);

      end = new Date(); // current time
      const nowHour = end.getHours();

      for (let hour = 0; hour <= nowHour; hour++) {
        const hourStart = new Date(start);
        hourStart.setHours(hour, 0, 0, 0);

        const hourEnd = new Date(start);
        hourEnd.setHours(hour, 59, 59, 999);

        labels.push(format(hourStart, 'hh a')); // e.g., 02 PM

        counts.push(
          data.filter((item) => {
            const created = new Date(item.createdAt);
            return created >= hourStart && created <= hourEnd;
          }).length
        );
      }
      break;

case 'yesterday':
  start = subDays(new Date(), 1); // yesterday's date
  start.setHours(0, 0, 0, 0);

  end = new Date(start);
  end.setHours(23, 59, 59, 999);

  for (let hour = 0; hour < 24; hour++) {
    const hourStart = new Date(start);
    hourStart.setHours(hour, 0, 0, 0);

    const hourEnd = new Date(start);
    hourEnd.setHours(hour, 59, 59, 999);

    labels.push(format(hourStart, 'hh a')); // e.g., 02 PM

    counts.push(
      data.filter((item) => {
        const created = new Date(item.createdAt);
        return created >= hourStart && created <= hourEnd;
      }).length
    );
  }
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
      console.log("this matched")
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

      end.setHours(23, 59, 59, 999); // include full end day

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

  // Always filter raw data for entire range
  rawData = data.filter((item) => {
    const createdAt = new Date(item.createdAt);
    return createdAt >= start && createdAt <= end;
  });

  return { labels, counts, rawData };
};
