using System;
using System.Collections.Generic;
using System.Text;
using System.Threading.Tasks;
using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.EntityBase;

namespace RepositoryLayer.Repository.AnotherApps
{
    public interface IAnotherAppsRepository
    {
        List<fsm_item_select_vm> GetDropDownPayroll(int id = 0);
        Task<string> CreateUpdateAllEmployee(fsm_item_select_vm _dataValue);
        Task<string> GetFPCAutoDeductionToPayroll(int payrollId, int year, int month, int userId = 0);
        Task<string> GetFPCPaidInformationFromPayroll(int payrollId = -1);
        
        Task<int> GetEmployeeShortLeaveStatued(string punchcardno, int punchType);
    }
}
