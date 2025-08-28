using System;
using System.Collections.Generic;
using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using System.Text;
using BusinessDataModel.Entities.Security;
using BusinessDataModel.Entities;
using BusinessDataModel.Entities.FairShopManagement;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.SEC_Employee
{
    public partial interface Isec_sa_employeeRepository
    {
        List<fsm_item_select_vm> GetDropDownPayroll(int id = 0);
       Task< string> CreateUpdateAllEmployee(fsm_item_select_vm _dataValue);
       Task<string> ResetSalaryDeduction(int payrollid, int allemp, int userid);
    }
}