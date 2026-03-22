const {
  eachDayOfInterval,
  eachMonthOfInterval,
  eachHourOfInterval,
  startOfDay,
  endOfDay,
  subDays,
  parseISO,
  differenceInDays,
  format,
} = require('date-fns');

const LeadsRepository = require('../repositories/leadsRepository');
const ManualLeadsRepository = require('../repositories/ManualLeadsRepository')
const SubmissionRepository = require('../repositories/SubmissionRepository');
const CustomerRepository = require('../repositories/customersRepository');
const ManualCustomerRepository = require('../repositories/ManualCustomersRepository')
const UserAuthRepository = require('../repositories/userAuthRepository')
const CompanyRepository = require('../repositories/companyRepository')


const PrimaryDashboardService = {
  async PerformanceMatrices({ startDate, endDate, rangeType, userId }) {

  
    const user = await UserAuthRepository.findById(userId);


    const now = new Date();
    let start, end;

    // 📆 Determine date range based on rangeType
    switch (rangeType) {
      case 'today':
        start = startOfDay(now);
        end = endOfDay(now);
        break;

      case 'yesterday':
        const yesterday = subDays(now, 1);
        start = startOfDay(yesterday);
        end = endOfDay(yesterday);
        break;

      case '7days':
        start = startOfDay(subDays(now, 6));
        end = endOfDay(now);
        break;

      case '15days':
        start = startOfDay(subDays(now, 14));
        end = endOfDay(now);
        break;

      case '30days':
        start = startOfDay(subDays(now, 29));
        end = endOfDay(now);
        break;

          case 'allTime':
        start = user.createdAt;
        end = endOfDay(now);
        break;

      case 'custom':
        if (!startDate || !endDate) throw new Error('Dates required for custom range');
        start = startOfDay(typeof startDate === 'string' ? parseISO(startDate) : startDate);
        end = endOfDay(typeof endDate === 'string' ? parseISO(endDate) : endDate);
        break;

      default:
        throw new Error('Invalid rangeType');
    }


 
    const totalDays = differenceInDays(end, start);
    // console.log("🕒 Range:", rangeType, "→", totalDays, "days");
    // console.log("Start:", start, "End:", end);



    let result = [];

    // console.log("total days are", totalDays)
    // ⏰ HOURLY AGGREGATION (for today or yesterday)
    if (totalDays <= 1) { 
      
      const hours = eachHourOfInterval({ start, end });

      result = await Promise.all(
        hours.map(async (hour) => {
          const hourStart = hour;
          const hourEnd = new Date(hour.getTime() + 59 * 60 * 1000 + 59 * 1000); // end of hour

          const workflowLeads = await LeadsRepository.getAllLeadCount(hourStart, hourEnd, user.companyId);
          const manualLeads = await ManualLeadsRepository.GetAllManualLeadCount(hourStart, hourEnd, user.companyId)
          const workflowSubmissions = await SubmissionRepository.getAllSubmissionsCount(hourStart, hourEnd, user.companyId);
          const worflowCustomers = await CustomerRepository.getAllCustomersCount(hourStart, hourEnd, user.companyId);
          const manualCustomers = await ManualCustomerRepository.GetAll_ManualCustomers_Count(hourStart, hourEnd, user.companyId)

          return {
            label: format(hour, "hh a"), // e.g. "01 PM"
            leads:workflowLeads + manualLeads,
            submissions:workflowSubmissions,
            customers: worflowCustomers + manualCustomers,
          };
        })
      );
    }

    // 🗓️ YEARLY AGGREGATION (if more than 1 year)
    else if (totalDays > 365) {
      const years = [];
      for (let y = start.getFullYear(); y <= end.getFullYear(); y++) {
        years.push(y);
      }

      result = await Promise.all(
        years.map(async (year) => {
          const yearStart = startOfDay(new Date(year, 0, 1));
          const yearEnd = endOfDay(new Date(year, 11, 31));


          const workflowLeads = await LeadsRepository.getAllLeadCount(yearStart,yearEnd, user.companyId);
          const manualLeads = await ManualLeadsRepository.GetAllManualLeadCount(yearStart, yearEnd, user.companyId)
          const workflowSubmissions = await SubmissionRepository.getAllSubmissionsCount(yearStart, yearEnd, user.companyId);
          const worflowCustomers = await CustomerRepository.getAllCustomersCount(yearStart, yearEnd, user.companyId);
          const manualCustomers = await ManualCustomerRepository.GetAll_ManualCustomers_Count(yearStart, yearEnd, user.companyId)

          return {
            label: String(year),
            leads:workflowLeads + manualLeads,
            submissions:workflowSubmissions,
            customers: worflowCustomers + manualCustomers,
          };
        })
      );
    }

    // 📆 MONTHLY AGGREGATION (if between 61–365 days)
    else if (totalDays > 60) {
      const months = eachMonthOfInterval({ start, end });

      result = await Promise.all(
        months.map(async (monthDate) => {
          const monthStart = startOfDay(new Date(monthDate.getFullYear(), monthDate.getMonth(), 1));
          const monthEnd = endOfDay(new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0));


          const workflowLeads = await LeadsRepository.getAllLeadCount(monthStart,monthEnd, user.companyId);
          const manualLeads = await ManualLeadsRepository.GetAllManualLeadCount(monthStart, monthEnd, user.companyId)
          const workflowSubmissions = await SubmissionRepository.getAllSubmissionsCount(monthStart, monthEnd, user.companyId);
          const worflowCustomers = await CustomerRepository.getAllCustomersCount(monthStart, monthEnd, user.companyId);
          const manualCustomers = await ManualCustomerRepository.GetAll_ManualCustomers_Count(monthStart, monthEnd, user.companyId)

          return {
            label: format(monthDate, "MMM yyyy"),
            leads:workflowLeads + manualLeads,
            submissions:workflowSubmissions,
            customers: worflowCustomers + manualCustomers,
          };
        })
      );
    }

    // 📅 DAILY AGGREGATION (≤ 60 days)
    else {
   
      const days = eachDayOfInterval({ start, end });

      result = await Promise.all(
        days.map(async (day) => {
          const dayStart = startOfDay(day);
          const dayEnd = endOfDay(day);

       
    

          const workflowLeads = await LeadsRepository.getAllLeadCount(dayStart, dayEnd, user.companyId);
          const manualLeads = await ManualLeadsRepository.GetAllManualLeadCount(dayStart, dayEnd, user.companyId)
          const workflowSubmissions = await SubmissionRepository.getAllSubmissionsCount(dayStart, dayEnd, user.companyId);
          const worflowCustomers = await CustomerRepository.getAllCustomersCount(dayStart, dayEnd, user.companyId);
          const manualCustomers = await ManualCustomerRepository.GetAll_ManualCustomers_Count(dayStart, dayEnd, user.companyId)

          return {
            label: format(day, "dd MMM"),
            leads:workflowLeads + manualLeads,
            submissions:workflowSubmissions,
            customers: worflowCustomers + manualCustomers,
          };
        })
      );
    }

    return result;
  },

//   async SubmissionMatrices({ startDate, endDate, rangeType, userId }) {
// console.log("hitting submission matrix")
//     const user = await UserAuthRepository.findById(userId);
//     const now = new Date();
//     let start, end;

//     // 📆 Determine date range based on rangeType
//     switch (rangeType) {
//       case 'today':
//         start = startOfDay(now);
//         end = endOfDay(now);
//         break;

//       case 'yesterday':
//         const yesterday = subDays(now, 1);
//         start = startOfDay(yesterday);
//         end = endOfDay(yesterday);
//         break;

//       case '7days':
//         start = startOfDay(subDays(now, 6));
//         end = endOfDay(now);
//         break;

//       case '15days':
//         start = startOfDay(subDays(now, 14));
//         end = endOfDay(now);
//         break;

//       case '30days':
//         start = startOfDay(subDays(now, 29));
//         end = endOfDay(now);
//         break;

//        case 'allTime':
//         start = user.createdAt;
//         end = endOfDay(now);
//         break;

//       case 'custom':
//         if (!startDate || !endDate) throw new Error('Dates required for custom range');
//         start = startOfDay(typeof startDate === 'string' ? parseISO(startDate) : startDate);
//         end = endOfDay(typeof endDate === 'string' ? parseISO(endDate) : endDate);
//         break;

//       default:
//         throw new Error('Invalid rangeType');
//     }


//     console.log(start,end)

//     // 🧩 Fetch all submissions in the given range
//     // console.log('rangeType', rangeType, 'startDate', start, 'endDate', end);

//     const submissions = await SubmissionRepository.getSubmissionsDetail(start, end, user.companyId);

//     // 🧮 Initialize counters
//     let total = submissions.length;
//     let inProgress = 0;
//     let converted = 0;
//     let closed = 0;

//     // 🔢 Count based on status
//     submissions.forEach((s) => {
//       const status = s.status?.toLowerCase();
//       if (status === 'inprogress' || status === 'in progress') inProgress++;
//       else if (status === 'converted') converted++;
//       else if (status === 'closed') closed++;
//     });

//     // 📊 Return in the format your UI expects
//     return {
//       totalSubmissions: total,
//       inProgress,
//       converted,
//       closed,
//     };

//   }
//   ,

  async PrimaryDashboardCards({ userId }) {
    try {

      const user = await UserAuthRepository.findById(userId);


      const company = await CompanyRepository.findCompanyById({ companyId: user.companyId })

      const leadsCount = company.leads.length + company.manualLeads.length
      const submissionsCount = company.submission.length
      const customersCount = company.customers.length + company.manualCustomers.length
      const createdTask = user.createdTask
      const allottedTask = user.assignedTask
     

      return { leadsCount, submissionsCount, customersCount, createdTask, allottedTask }
    } catch (error) {
      throw new Error("getting error while fetching cards data" || error)
    }

  }
};

module.exports = PrimaryDashboardService;
