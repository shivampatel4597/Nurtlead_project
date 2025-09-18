export const rolePermissions = {
  admin: { canView: true, canEdit: true, canDelete: true, canImport:true, canAddLead:true, canImportLead:true },
  manager: { canView: true, canEdit: true, canDelete: true,  canImport:true, canAddLead:true },
  employee: { canView: true, canEdit: false, canDelete: false,  canImport:false, canAddLead:false },
};
