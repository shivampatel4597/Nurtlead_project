const UserAuthRepository = require('../repositories/userAuthRepository')
const CompanyRepository = require('../repositories/companyRepository');
const QueryTicketRepository = require('../repositories/queryTicketRepository');
const submissionRepository = require('../repositories/SubmissionRepository');
const LeadsRepository = require('../repositories/leadsRepository');
const ManualLeadsRepository = require('../repositories/ManualLeadsRepository');
const SuperAdmin_DashboardService = {

    async Superadmin_DashboardCards({ userId }) {
        try {
            const user = await UserAuthRepository.findById(userId);
       if (user.role !== "SUPERADMIN") {
    throw new Error("User not allowed to access info");
}


            const totalcompanies = await CompanyRepository.findAllCompanies();
            const totalTickets = await QueryTicketRepository.findAllTickets()
             const totalSubmissions = await submissionRepository.totalSubmissons()
            const totalWorkflowLeads = await LeadsRepository.Total_Leads()
            const totalManualLeads = await ManualLeadsRepository.Total_Manual_Leads()
        
            const totalActive_companies = totalcompanies.filter(
                (company) => company.status === "ACTIVE"
            );

             const totalOpen_tickets = totalTickets.filter(
                (ticket) => ticket.status === "OPEN"
            );

                      const totalResolved_tickets = totalTickets.filter(
                (ticket) => ticket.status === "RESOLVED"
            );


           
            const totalLeads = totalWorkflowLeads + totalManualLeads  + totalSubmissions;
          
          
            
      
            return {
                totalCompanies: totalcompanies.length,
                totalActive_companies: totalActive_companies.length,
                totalLeads,
                totalTickets:totalTickets.length,
                resolvedTickets:totalResolved_tickets.length,
                openTickets: totalOpen_tickets.length
            };
            

        } catch (error) {
            console.error("Superadmin_DashboardCards Error:", error);  
            throw new Error(error.message || "Error fetching dashboard cards");
        }
    },

    async GetAll_Companies({userId}){
        try{
          const user = await UserAuthRepository.findById(userId);
     
if (user.role !== "SUPERADMIN") {
    throw new Error("User not allowed to access info");
}
            const companies = await CompanyRepository.findAllCompanies();
            return companies

        }catch(error){
 throw new Error(error.message || "Error fetching company details");
        }
    }
};

module.exports = SuperAdmin_DashboardService;
