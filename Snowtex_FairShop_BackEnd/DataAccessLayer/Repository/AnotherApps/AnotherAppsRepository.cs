using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DAL.Common;
using BusinessDataModel.Entities.FairShopManagement;
using RepositoryLayer.DBConnection;
using BusinessDataModel.EntityBase;
using Dapper;
using BusinessDataModel.Entities.Security;

namespace RepositoryLayer.Repository.AnotherApps
{
    public class AnotherAppsRepository : IAnotherAppsRepository
    {
        readonly CommonDataService _common = new CommonDataService();
        public List<fsm_item_select_vm> GetDropDownPayroll(int id)
        {
            return _common.GetDropDownPayroll(id);
        }
        public async Task<string> CreateUpdateAllEmployee(fsm_item_select_vm _dataValue)
        {
            return await _common.CreateUpdateAllEmployee(_dataValue, 1);
        }
        public async Task<string> GetFPCAutoDeductionToPayroll(int payrollId, int year, int month, int userId)
        {
            return await _common.From_FPC_To_Payroll(payrollId, userId);
        }

        public async Task<string> GetFPCPaidInformationFromPayroll(int payrollId)
        {
            return await _common.From_Payroll_To_FPC(payrollId);
        }
        #region MemberShip Information
        public async Task<int> GetEmployeeShortLeaveStatued(string punchcardno, int punchType)
        {
            int mgsId = 0;
            try
            {
                using (var con = new SqlConnection(RepositoryLayer.DBConnection.Connection.master_con))
                {
                    EmployeeShortLeaveVm empVar = await con.QueryFirstOrDefaultAsync<EmployeeShortLeaveVm>(@"select a.PayrollId Id,b.MainUrl+b.UrlText UrlText
                                                                    from EMP_EmployeeDatas a,SEC_PayRollConnectionDatas b
                                                                    where a.PunchCardNo='" + punchcardno + @"' and b.Active=1
                                                                    and a.PayrollConnectId=b.Id");
                    if (empVar != null)
                    {
                        mgsId = await new ApiConnection().GetPayrollShortLeaveStatued(empVar.UrlText, empVar.Id, punchType);
                    }

                };
            }
            catch (Exception ex)
            {
                mgsId = 0;
                //throw;
            }
            return mgsId;
        }
        #endregion

    }
}
