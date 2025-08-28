using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.EntityBase;


namespace RepositoryLayer.Repository.FairShopManagement.Members_Credit
{
    public partial interface Ifsm_members_CreditsRepository
    {
        Task<Input_Output_Vm> MemberCreditAdd(fsm_member_info _addDataValue);
        Task<GridEntity<fsm_member_balance_history_vm>> GetBalanceHistory(GridOptions options, long memberid, int year);

        Task<Input_Output_Vm> AddUpdate(fsm_member_credit_vm _addDataValue);
        Task<Input_Output_Vm> ApprovingUpdated(search_by_pymorm_vm _addDataValue);
       Task< Input_Output_Vm> GetYearClosing(int year, int userid, Guid adloginid);
        Task<GridEntity<fsm_member_credit_vm>> GetGrid(GridOptions options, int payrollid, int year, int month, int userid, Guid adloginid,
            int locked = 0, int isOpening = 1, int balanceType = 1, string membershipno = "", bool yesno = false);
    }
}
