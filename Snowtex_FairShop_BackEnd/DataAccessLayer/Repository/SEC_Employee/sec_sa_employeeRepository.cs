using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using DAL.Common;
using BusinessDataModel.Entities.FairShopManagement;
using System.Threading.Tasks;


namespace RepositoryLayer.Repository.SEC_Employee
{
    public partial class sec_sa_employeeRepository : Isec_sa_employeeRepository
    {
        readonly CommonDataService _common = new CommonDataService();
        public List<fsm_item_select_vm> GetDropDownPayroll(int id)
        {
            return _common.GetDropDownPayroll(id);
        }
        public async Task<string> CreateUpdateAllEmployee(fsm_item_select_vm _dataValue)
        {
            return await _common.CreateUpdateAllEmployee(_dataValue);
        }


        public async Task<string> ResetSalaryDeduction(int payrollid, int allemp, int userid)
        {
            payrollid = allemp == 0 ? payrollid : -1;
            string result = await _common.From_FPC_To_Payroll(payrollid, userid);

            result += Environment.NewLine + await _common.From_Payroll_To_FPC(payrollid);

            return result;
        }
    }
}
