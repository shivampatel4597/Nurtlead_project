const Company = require('../../models/companyModel')

const findOrCreateCompany = async ({ company, plan, status,  createdBy }) => {
    console.log('company is', company)
  let companyDoc = await Company.findOne({ company });

  if (!companyDoc) {
    companyDoc = await new Company({ company, plan, status, createdBy }).save();
  }

  console.log(companyDoc)
  return companyDoc;
};

module.exports = findOrCreateCompany;