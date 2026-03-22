export const rolePermissions = {
  admin: { canView: true, canEdit: true, canDelete: true, canImport:true, canAddLead:true, canExportLead:true },
  manager: { canView: true, canEdit: true, canDelete: true,  canImport:true, canAddLead:true, canExportLead:true },
  employee: { canView: true, canEdit: false, canDelete: false,  canImport:false, canExportLead:true, canAddLead:false },
};
