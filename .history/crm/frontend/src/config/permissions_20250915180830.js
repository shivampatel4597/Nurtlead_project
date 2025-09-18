export const rolePermissions = {
  admin: { canView: true, canEdit: true, canDelete: true, canImport:true, canAddLead:true, canExporttLead:true },
  manager: { canView: true, canEdit: true, canDelete: true,  canImport:true, canAddLead:true },
  employee: { canView: true, canEdit: false, canDelete: false,  canImport:false, canAddLead:false },
};
